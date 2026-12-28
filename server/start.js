import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import { createApi } from './api.js';
import { openDatabase } from './database.js';

const root = resolve('dist');
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || '127.0.0.1';
if (!statSync(resolve(root,'index.html'), {throwIfNoEntry:false})) throw Error('Run npm run build first.');
if (!['127.0.0.1','localhost','::1'].includes(host) && !process.env.SITE_ORIGIN?.startsWith('https://')) {
  throw Error('Configure SITE_ORIGIN with the public HTTPS origin.');
}
const types = {'.js':'text/javascript','.css':'text/css','.html':'text/html','.woff2':'font/woff2',
  '.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp'};
const api = createApi(openDatabase());
createServer((req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('X-Frame-Options','DENY');
  res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
  api(req,res,()=>{
    const path = req.url.split('?')[0];
    const file = resolve(root, path === '/' ? 'index.html' : '.' + path);
    const type = types[extname(file)];
    if (!['GET','HEAD'].includes(req.method) || !/^\/[\w./-]*$/.test(path) || !file.startsWith(root+sep) ||
        !type || !statSync(file,{throwIfNoEntry:false})?.isFile()) {
      res.writeHead(404).end();
      return;
    }
    res.setHeader('Content-Type',type);
    if (req.method === 'HEAD') return res.end();
    createReadStream(file).on('error',()=>res.destroy()).pipe(res);
  });
}).listen(port,host,()=>console.log('Shenron listening at http://' + host + ':' + port));
