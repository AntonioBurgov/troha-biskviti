// Картинка за споделяне: node tools/og.mjs  ->  assets/og.jpg (началният екран, 1200x630)
import {serve} from './serve.mjs';import {chrome,wait} from './chrome.mjs';import {join} from 'node:path';import {fileURLToPath} from 'node:url';
const s=await serve(4391),b=await chrome(),g=await b.newPage();await g.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);await g.setViewport({width:1200,height:630});
await g.goto('http://localhost:4391/',{waitUntil:'load'});await wait(900);await g.screenshot({path:join(fileURLToPath(import.meta.url),'../../assets/og.jpg'),type:'jpeg',quality:86});await b.close();s.close();s.closeAllConnections();console.log('assets/og.jpg');
