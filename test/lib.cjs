const {chromium}=require('/opt/node-tools/node_modules/playwright');const http=require('http'),fs=require('fs'),path=require('path');
const T={html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml',woff2:'font/woff2',pdf:'application/pdf'};
const csp=JSON.parse(fs.readFileSync('firebase.json')).hosting.headers[0].headers[0].value;
exports.serve=(port,cfg)=>new Promise(r=>{const s=http.createServer((q,o)=>{let f=path.join('public',decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/')||f==='public')f='public/index.html';
 // Tests never use the real database.
 if(f.endsWith('firebase-config.js')){o.setHeader('content-type','text/javascript');return o.end('window.FIREBASE_CONFIG='+JSON.stringify(cfg||{}))}
 if(f.endsWith('contact-email.js')&&exports.email!==undefined){o.setHeader('content-type','text/javascript');return o.end('window.CONTACT_EMAIL='+JSON.stringify(exports.email))}
 let st=200;if(!fs.existsSync(f)){f='public/404.html';st=404}o.writeHead(st,{'content-type':T[f.split('.').pop()],'Content-Security-Policy':cfg?csp.replace("connect-src 'self'","connect-src 'self' http://127.0.0.1:*"):csp});o.end(fs.readFileSync(f))}).listen(port,()=>r(s))});
exports.launch=()=>chromium.launch();
