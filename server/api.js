import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { digest } from './database.js';
import { CONTACT_TOPICS } from '../src/data/siteData.js';
import { brokers, estimate } from '../src/data/partners.js';

const derive = promisify(scrypt);
const hash = (password, salt) => derive(password, salt, 64, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 });
const lifetime = 7 * 86400;
const fail = (status, message) => { throw Object.assign(Error(message), { status }); };

function field(value, max = 100, required = true) {
  if (typeof value !== 'string' || (required && !value.trim()) || value.length > max || value.includes('\0')) {
    fail(400, 'Check the required fields and their lengths.');
  }
  return value.trim();
}

function emailAddress(value) {
  const email = field(value,254).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail(400, 'Enter a valid email address.');
  return email;
}

async function readBody(req) {
  if (req.headers['content-type']?.split(';')[0] !== 'application/json') fail(415,'Expected JSON.');
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 16384) fail(413,'Message too long.');
    chunks.push(chunk);
  }
  let data;
  try { data = JSON.parse(Buffer.concat(chunks).toString()); } catch { fail(400,'Invalid JSON.'); }
  if (!data || typeof data !== 'object' || Array.isArray(data)) fail(400,'Invalid request.');
  return data;
}

export function createApi(db, origin = process.env.SITE_ORIGIN) {
  const secure = origin?.startsWith('https://');
  const cookie = secure ? '__Host-shenron' : 'shenron';
  const limits = new Map();
  let concurrent = 0;
  function limit(key, maximum) {
    const now = Date.now();
    if (limits.size >= 5000) {
      for (const [id, entry] of limits) if (entry.until <= now) limits.delete(id);
      if (limits.size >= 5000) fail(429, 'Please try again later.');
    }
    if (!limits.has(key) || limits.get(key).until <= now) limits.set(key, { count: 0, until: now + 600000 });
    if (++limits.get(key).count > maximum) fail(429,'Too many attempts. Try again in 10 minutes.');
  }

  function profile(user) {
    if (!user) return null;
    const review = db.prepare('SELECT id,broker,substr(account,-4) AS suffix,status FROM reviews WHERE user=? ORDER BY id DESC LIMIT 1').get(user.id);
    const quotes = db.prepare("SELECT id,created,details FROM requests WHERE user=? AND kind='quote' ORDER BY id DESC LIMIT 10")
      .all(user.id).map(row => ({ id:row.id, created:row.created, ...JSON.parse(row.details) }));
    return { name:user.name, email:user.email, review, quotes };
  }

  async function handle(req,res) {
    const path = req.url.split('?')[0];
    const session = req.headers.cookie?.split(/;\s*/).find(part => part.startsWith(cookie + '='))?.slice(cookie.length + 1);
    const key = digest(session || '');
    const current = db.prepare('SELECT u.id, u.name, u.email FROM sessions s JOIN users u ON s.user=u.id WHERE digest=? AND expires>?')
      .get(key,Date.now());
    if (req.method === 'GET' && path === '/api/session') return { user:profile(current) };
    if (req.method !== 'POST') fail(405,'Method unavailable.');
    const expected = origin || 'http://' + req.headers.host;
    if (req.headers.origin !== expected || req.headers['sec-fetch-site'] === 'cross-site') fail(403,'Invalid request origin.');
    const ip = process.env.TRUST_PROXY === '1' ? req.headers['x-real-ip'] || req.socket.remoteAddress : req.socket.remoteAddress;
    limit('post:' + ip, 60);
    const data = await readBody(req);
    const setCookie = token => res.setHeader('Set-Cookie',cookie + '=' + token + '; Path=/; HttpOnly; SameSite=Lax; Max-Age=' + (token ? lifetime : 0) + (secure ? '; Secure' : ''));
    if (path === '/api/logout') {
      db.prepare('DELETE FROM sessions WHERE digest=?').run(key);
      setCookie('');
      return {user:null};
    }
    if (['/api/login','/api/register','/api/reset'].includes(path)) {
      const reset = path === '/api/reset';
      const register = path === '/api/register';
      const email = emailAddress(data.email);
      const name = register ? field(data.name,80) : '';
      if (typeof data.password !== 'string' || data.password.length < 12 || data.password.length > 128) {
        fail(400,'Use 12 to 128 characters for your password.');
      }
      limit('auth:' + ip, 20);
      limit('email:' + email, 10);
      if (concurrent >= 4) fail(503,'Please retry in a moment.');
      let user = db.prepare('SELECT * FROM users WHERE email=?').get(email);
      const code = reset && digest(field(data.code,64));
      if (reset && (!user || !db.prepare('SELECT 1 FROM recovery WHERE user=? AND digest=? AND expires>?').get(user.id,code,Date.now()))) {
        fail(400,'Invalid or expired reset code.');
      }
      const [salt, stored] = !register && !reset && user ? user.password.split(':') : [randomBytes(16).toString('hex')];
      concurrent++;
      let derived;
      try { derived = await hash(data.password,salt); } finally { concurrent--; }
      if (reset) {
        db.exec('BEGIN IMMEDIATE');
        try {
          const removed = db.prepare('DELETE FROM recovery WHERE user=? AND digest=? AND expires>?').run(user.id,code,Date.now());
          if (!removed.changes) fail(400,'Invalid or expired reset code.');
          db.prepare('UPDATE users SET password=? WHERE id=?').run(salt + ':' + derived.toString('hex'),user.id);
          db.prepare('DELETE FROM sessions WHERE user=?').run(user.id);
          db.exec('COMMIT');
        } catch(error) { db.exec('ROLLBACK'); throw error; }
      } else if (register) {
        const result = db.prepare('INSERT INTO users(name,email,password) VALUES(?,?,?) ON CONFLICT(email) DO NOTHING')
          .run(name,email,salt + ':' + derived.toString('hex'));
        if (!result.changes) fail(409,'Unable to register this email. Try logging in.');
        user = {id:result.lastInsertRowid, name,email};
      } else if (!stored || !timingSafeEqual(derived,Buffer.from(stored,'hex')) ||
          !db.prepare('SELECT 1 FROM users WHERE id=? AND password=?').get(user.id,user.password)) {
        fail(401,'Email or password is incorrect.');
      }
      const token = randomBytes(32).toString('hex');
      db.prepare('DELETE FROM sessions WHERE digest=? OR expires<=?').run(key,Date.now());
      db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(digest(token),user.id,Date.now() + lifetime*1000);
      setCookie(token);
      return {user:profile(user)};
    }

    function save(kind, details) {
      const result = db.prepare('INSERT INTO requests(kind,user,details) VALUES(?,?,?)').run(kind,current?.id ?? null,JSON.stringify(details));
      return {id:result.lastInsertRowid};
    }
    if (path === '/api/contact' || path === '/api/feedback') {
      limit('public:' + ip, 12);
      if (path === '/api/feedback') return save('feedback',{message:field(data.message,1400)});
      if (!Object.values(CONTACT_TOPICS).includes(data.interest) || !['MT4','MT5','Not sure'].includes(data.pf)) fail(400,'Choose a topic and platform.');
      return save('contact',{name:field(data.name,80),email:emailAddress(data.email),wa:field(data.wa,80,false),
        interest:data.interest,pf:data.pf,msg:field(data.msg,2000,false)});
    }
    if (path === '/api/reviews') {
      if (!current) fail(401,'Log in to continue.');
      if (!brokers.some(([name])=>name === data.broker)) fail(400,'Choose a partner broker.');
      const account = field(data.account,20);
      if (!/^[0-9]{4,20}$/.test(account)) fail(400,'Enter your numeric trading account ID.');
      const result = db.prepare('INSERT INTO reviews(user,broker,account,region) VALUES(?,?,?,?) ON CONFLICT DO NOTHING')
        .run(current.id,data.broker,account,field(data.region,80));
      if (!result.changes) fail(409,'An application is already active. Refresh to see its status.');
      return {user:profile(current)};
    }
    if (path === '/api/quotes') {
      // A guest email is only a reply address. Never use it to link or discount a quote.
      if (!current) {
        if (!data.email) fail(401,'Enter your email to request a quote.');
        limit('public:' + ip, 12);
      }
      const guest = current ? {} : {email:emailAddress(data.email)};
      db.exec('BEGIN IMMEDIATE');
      try {
        const review = current && db.prepare("SELECT id FROM reviews WHERE user=? AND status='approved'").get(current.id);
        const quote = estimate(data.planId,data.period,Boolean(review));
        if (!quote) fail(400,'Choose an advisor and billing period.');
        if (quote.total !== data.total) fail(409,'Your price changed. Refresh before requesting a quote.');
        const saved = save('quote',{...guest, ...quote, reviewId:quote.discount ? review.id : null});
        db.exec('COMMIT');
        return {...saved, user:profile(current)};
      } catch (error) { db.exec('ROLLBACK'); throw error; }
    }
    fail(404,'Unknown endpoint.');
  }

  return async (req,res,next) => {
    if (!req.url.startsWith('/api/')) return next();
    res.setHeader('Content-Type','application/json; charset=utf-8');
    res.setHeader('Cache-Control','no-store');
    try { res.end(JSON.stringify(await handle(req,res))); }
    catch (error) {
      if (!error.status) console.error('API request failed',error.code);
      res.statusCode = error.status || 500;
      res.end(JSON.stringify({error:error.status ? error.message : 'Request failed. Please try again.'}));
    }
  };
}
