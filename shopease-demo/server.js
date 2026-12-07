const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const token = process.env.RECONSHIELD_TOKEN || 'rs-verify-14d6af729f8e7d6c5b4a';
const files = {'/':['index.html','text/html; charset=utf-8'],'/style.css':['style.css','text/css; charset=utf-8'],'/app.js':['app.js','text/javascript; charset=utf-8']};
http.createServer((req,res)=>{
 const headers = {'Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'",'Strict-Transport-Security':'max-age=31536000','Referrer-Policy':'strict-origin-when-cross-origin','Cross-Origin-Opener-Policy':'same-origin','Cross-Origin-Resource-Policy':'same-origin','Permissions-Policy':'camera=(), microphone=(), geolocation=()','X-Content-Type-Options':'nosniff','Cache-Control':'no-store'};
 // Deliberate teaching fixture: no X-Frame-Options or frame-ancestors. No sensitive actions or data.
 const url = new URL(req.url,'http://localhost').pathname;
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,headers);return res.end();}
 if(url==='/.well-known/reconshield-verification.txt'||url==='/.well-known/'+token){res.writeHead(200,{...headers,'Content-Type':'text/plain'});return res.end(req.method==='HEAD'?undefined:token);}
 const file=files[url]; if(!file){res.writeHead(404,{...headers,'Content-Type':'text/plain'});return res.end('Not found');}
 res.writeHead(200,{...headers,'Content-Type':file[1]});res.end(req.method==='HEAD'?undefined:fs.readFileSync(path.join(__dirname,'public',file[0])));
}).listen(process.env.PORT||3000,'0.0.0.0',()=>console.log('ShopEase demo ready'));
