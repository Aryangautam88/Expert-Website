import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createApi } from './api.js';
import { decide, issueReset, openDatabase } from './database.js';
import { advisors, TERMS } from '../src/data/siteData.js';

const credentials = {name:'Reader',email:'reader@example.org',password:'Testing session persistence'};
const review = {broker:'Vantage',account:'12345678',region:'Test region'};
const quote = {planId:'ea-01',period:'monthly',total:124.50};

async function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(),'shenron-test-'));
  const db = openDatabase(dir);
  const server = createServer(createApi(db,'https://example.test'));
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(async()=>{
    await new Promise(resolve=>server.close(resolve));
    db.close();
    rmSync(dir,{recursive:true,force:true});
  });
  function client() {
    let cookie = '';
    return async (endpoint,body,status=200,headers={})=>{
      const response = await fetch('http://127.0.0.1:'+server.address().port+'/api/'+endpoint,{
        method:body?'POST':'GET', body:JSON.stringify(body),
        headers:{origin:'https://example.test','content-type':'application/json',cookie,...headers},
      });
      const data = await response.json();
      assert.equal(response.status,status,endpoint+' '+(data.error||''));
      const set = response.headers.get('set-cookie');
      if (set) {
        for(const part of ['HttpOnly','Secure','SameSite=Lax','Path=/']) assert.ok(set.includes(part));
        cookie = set.split(';')[0];
      }
      return data;
    };
  }
  return {client,db};
}

test('register, login and logout enforce session isolation, origin and expiry',async t=>{
  const {db,client} = await fixture(t);
  const request = client();
  await request('register',credentials,403,{origin:'https://other.test'});
  await request('register',{...credentials,password:'short'},400);
  const {user} = await request('register',credentials);
  assert.equal(user.email,credentials.email);
  assert.ok(!user.password);
  assert.notEqual(db.prepare('SELECT password FROM users').get().password,credentials.password);
  assert.equal((await client()('session')).user,null);
  await request('register',{...credentials,email:'READER@example.org'},409);
  await request('logout',{});
  assert.equal((await request('session')).user,null);
  await request('login',{...credentials,password:'Incorrect credentials'},401);
  await request('login',credentials);
  assert.equal((await request('session')).user.name,'Reader');
  db.exec('UPDATE sessions SET expires=0');
  assert.equal((await request('session')).user,null);
});

test('hosting cannot change the license quote and the saved total survives login',async t=>{
  const {client} = await fixture(t);
  const request = client();
  await request('register',credentials);
  const standard = {...quote,total:249,hostingFee:0.37};
  await request('quotes',{...standard,total:249.37},409);
  const {id} = await request('quotes',standard);
  await request('logout',{});
  const {user} = await request('login',credentials);
  assert.equal(user.quotes.length,1);
  assert.equal(user.quotes[0].id,id);
  assert.equal(user.quotes[0].total,249);
  assert.equal(user.quotes[0].discount,0);
});

test('only staff approval unlocks all nine half prices, including fractional dollars',async t=>{
  const {db,client} = await fixture(t);
  const request = client();
  await request('reviews',review,401);
  await request('quotes',quote,401);
  await request('register',credentials);
  await request('reviews',{...review,broker:'Unknown'},400);
  await request('reviews',{...review,account:'abc'},400);
  await request('quotes',{...quote,period:'weekly'},400);
  await request('quotes',{...quote,planId:'constructor'},400);
  const result = await request('reviews',{...review,status:'approved'});
  const {id,status,suffix} = result.user.review;
  assert.equal(status,'pending');
  assert.equal(suffix,'5678');
  assert.equal(result.user.review.account,undefined);
  await request('reviews',review,409);
  await request('quotes',{...quote,approved:true},409);
  await request('quotes',{...quote,total:249});
  decide(db,id,'approved');
  assert.throws(()=>decide(db,id,'approved'));
  for(const plan of advisors) for(const term of TERMS) {
    const total = plan.prices[term.key]/2;
    const saved = await request('quotes',{planId:plan.id,period:term.key,total});
    assert.equal(saved.user.quotes[0].total,total);
    assert.equal(saved.user.quotes[0].discount,total);
  }
  const other = client();
  const {user} = await other('register',{...credentials,email:'another@example.org'});
  assert.deepEqual(user.quotes,[]);
  await other('quotes',quote,409);
  const duplicate = await other('reviews',review);
  assert.throws(()=>decide(db,duplicate.user.review.id,'approved'));
  decide(db,duplicate.user.review.id,'declined');
  decide(db,id,'revoked');
  await request('quotes',quote,409);
  await request('reviews',review);
});

test('contact and feedback persist only validated messages',async t=>{
  const {db,client} = await fixture(t);
  const request = client();
  const form = {name:'Alice',email:'alice@example.org',interest:'Gold Surge EA',pf:'MT5',wa:'',msg:'Setup question'};
  await request('contact',{...form,email:'test'},400);
  await request('contact',{...form,interest:'Unknown'},400);
  await request('feedback',{message:'  '},400);
  await request('feedback',{message:'a'.repeat(20000)},413);
  const {id} = await request('contact',form);
  assert.equal(id,1);
  await request('feedback',{message:'Great setup guide'});
  const rows = db.prepare('SELECT * FROM requests ORDER BY id').all();
  assert.equal(rows.length,2);
  assert.deepEqual(JSON.parse(rows[0].details),form);
  assert.equal(JSON.parse(rows[1].details).message,'Great setup guide');
});

test('recovery tokens are single-use, expire, and revoke earlier sessions',async t=>{
  const {db,client} = await fixture(t);
  const original = client();
  const request = client();
  await original('register',credentials);
  const data = {email:credentials.email,password:'Replaced password',code:issueReset(db,credentials.email)};
  db.exec('UPDATE recovery SET expires=0');
  await request('reset',data,400);
  data.code = issueReset(db,credentials.email);
  await request('reset',data);
  await request('reset',data,400);
  assert.equal((await original('session')).user,null);
  await original('login',credentials,401);
  await original('login',data);
});

test('guest quotes save a reply address without granting discounts or exposing an account',async t=>{
  const {db,client} = await fixture(t);
  const owner = client();
  await owner('register',credentials);
  const {user} = await owner('reviews',review);
  decide(db,user.review.id,'approved');
  const request = client();
  const guest = {...quote,email:credentials.email,total:249};
  await request('quotes',{...guest,email:'bad'},400);
  await request('quotes',{...guest,total:124.50,approved:true},409);
  const receipt = await request('quotes',guest);
  assert.equal(receipt.user,null);
  const record = db.prepare("SELECT user,details FROM requests WHERE id=?").get(receipt.id);
  assert.equal(record.user,null);
  const details = JSON.parse(record.details);
  assert.equal(details.email,guest.email);
  assert.equal(details.discount,0);
  assert.equal(details.total,249);
  assert.deepEqual((await owner('session')).user.quotes,[]);
});
