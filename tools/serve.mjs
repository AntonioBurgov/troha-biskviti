// Локален преглед: node tools/serve.mjs [порт]. Поддържа части от файл, иначе видеото не може да се превърта.
import {createServer} from 'node:http';import {createReadStream,statSync} from 'node:fs';import {join,normalize,extname} from 'node:path';import {fileURLToPath} from 'node:url';
const ROOT=join(fileURLToPath(import.meta.url),'../..'),T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.mp4':'video/mp4','.woff2':'font/woff2'};
export const serve=port=>new Promise((ok,no)=>{const s=createServer((q,r)=>{
  let p=normalize(decodeURIComponent(new URL(q.url,'http://x').pathname));if(p.endsWith('/'))p+='index.html';const f=join(ROOT,p);let n;
  try{if(/node_modules|render|\/\./.test(p))throw 0;const st=statSync(f);if(!st.isFile())throw 0;n=st.size}catch{r.writeHead(404);return r.end('404')}
  const h={'Content-Type':T[extname(f)]||'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':'no-store'},m=/bytes=(\d+)-(\d*)/.exec(q.headers.range||'');
  if(m&&+m[1]<n){const a=+m[1],b=m[2]?Math.min(+m[2],n-1):n-1;r.writeHead(206,{...h,'Content-Range':`bytes ${a}-${b}/${n}`,'Content-Length':b-a+1});return createReadStream(f,{start:a,end:b}).pipe(r)}
  r.writeHead(200,{...h,'Content-Length':n});createReadStream(f).pipe(r)}).on('error',no).listen(port,'127.0.0.1',()=>ok(s))});
if(process.argv[1]===fileURLToPath(import.meta.url)){const p=+process.argv[2]||4330;await serve(p);console.log('http://localhost:'+p)}
