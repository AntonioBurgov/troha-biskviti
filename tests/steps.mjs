// Проба на „един скрол, цялата анимация“: node tests/steps.mjs <папка на сайта> <селектор на секцията> <спирки>
import {chrome,wait as W} from '../tools/chrome.mjs';import {spawn} from 'node:child_process';
const [,,D,S,ST]=process.argv,stops=ST.split(',').map(Number),port=4500+Math.floor(Math.random()*400);
const srv=spawn('python3',['-m','http.server',String(port),'-d',D],{stdio:'ignore'});await W(700);const b=await chrome();let bad=0;
const ok=(n,c,x='')=>{if(!c)bad++;console.log(`${c?'✓':'✗'} ${n} ${x}`)};
const near=(a,e)=>a.length===e.length&&a.every((v,i)=>Math.abs(v-e[i])<.02);
for(const [w,h] of [[1440,900],[390,844]]){
  const g=await b.newPage(),err=[];g.on('pageerror',e=>err.push(e.message));await g.setViewport({width:w,height:h,isMobile:w<900,hasTouch:w<900});await g.goto(`http://localhost:${port}/index.html`,{waitUntil:'load'});await W(900);
  const c=await g.createCDPSession(),pos=()=>g.evaluate(s=>{const e=document.querySelector(s),r=e.getBoundingClientRect();return -r.top/(r.height-innerHeight)},S);
  const set=(k,d=0)=>g.evaluate((s,k,d)=>{const e=document.querySelector(s),r=e.getBoundingClientRect();scrollTo({top:r.top+scrollY+(r.height-innerHeight)*k+d,behavior:'instant'})},S,k,d);
  const rest=async()=>{let a=await pos(),n=0;for(let i=0;i<60;i++){await W(100);const v=await pos();n=Math.abs(v-a)<.0005?n+1:0;a=v;if(n>=3)break}return +a.toFixed(3)};
  const L=w+': ';let o;await set(1,w>900?60:40);await W(700);o=await rest();ok(L+'отваряне по-надолу не връща назад',o>1,o);await g.evaluate(()=>{window.G=0;let p=0;addEventListener("wheel",e=>{const d=e.timeStamp-p;p=e.timeStamp;if(d<1000&&d>G)G=d},{passive:true})});
  if(w>900){await g.mouse.move(700,450);const notch=async d=>{await g.mouse.wheel({deltaY:d});return rest()};
    await set(0,-420);await W(400);let a=[];for(let i=0;i<12;i++){const v=await notch(100);if(v>=-.002)a.push(v);if(v>1.001)break}ok(L+'мишка надолу: едно щракване, една спирка',near(a.slice(0,-1),stops)&&a.at(-1)>1,a.join(' '));
    a=[];for(let i=0;i<12;i++){const v=await notch(-100);if(v<=1.002)a.push(v);if(v<-.001)break}ok(L+'мишка нагоре',near(a.slice(0,-1),[...stops].reverse())&&a.at(-1)<0,a.join(' '));
    const swipe=async(d,peak=60)=>{await g.evaluate(()=>{G=0});for(let i=0;i<45;i++){await c.send('Input.dispatchMouseEvent',{type:'mouseWheel',x:700,y:450,deltaX:0,deltaY:d*Math.max(1,Math.round(i<5?peak*(i+1)/5:peak*.9**(i-4)))});await W(12)}return rest()};
    await set(0);await W(400);a=[];for(let i=1;i<stops.length;i++)a.push(await swipe(1));ok(L+'тъчпад с инерция: едно плъзгане, една спирка',near(a,stops.slice(1)),a.join(' '));
    await W(2600);await set(0,-700);await W(400);ok(L+'силно плъзгане отгоре спира в началото',near([o=await swipe(1,160)],[0]),o+" · най-дълга пауза между движенията "+Math.round(await g.evaluate(()=>G))+" ms");
    await set(0);await W(300);for(let i=0;i<90;i++){await g.mouse.wheel({deltaY:100});await W(60)}const z=await rest();ok(L+'въртене без пауза не засяда',z>1,z);await W(2600);
    await set(0);await W(300);a=[];for(let i=1;i<stops.length;i++){await g.keyboard.press('ArrowDown');a.push(await rest())}ok(L+'стрелка надолу',near(a,stops.slice(1)),a.join(' '));
    await set((stops[0]+stops[1])*.5+.05);ok(L+'не остава по средата',near([await rest()],[stops[1]]));
    const nav=await g.evaluate(async s=>{const x=document.querySelector(s),l=[...document.querySelectorAll('a[href*="#"]')].find(a=>{const t=a.pathname===location.pathname&&a.hash&&document.querySelector(a.hash);return t&&t.offsetTop>x.offsetTop+x.offsetHeight-5});scrollTo({top:0,behavior:'instant'});await new Promise(r=>setTimeout(r,300));if(!l)return['няма',0];l.click();await new Promise(r=>setTimeout(r,2500));return[l.hash,Math.round(document.querySelector(l.hash).getBoundingClientRect().top)]},S);ok(L+'връзка от менюто минава през секцията',nav[0]!=='няма'&&Math.abs(nav[1])<130,nav.join(' '));
  }else{const swipe=async(d,v=1400)=>{await c.send('Input.synthesizeScrollGesture',{x:195,y:d>0?600:250,yDistance:-d*260,speed:v,gestureSourceType:'touch',preventFling:false});return rest()};
    await set(0);await W(400);let a=[];for(let i=1;i<stops.length;i++)a.push(await swipe(1));ok(L+'пръст надолу: едно плъзгане, една спирка',near(a,stops.slice(1)),a.join(' '));o=await swipe(1);ok(L+'после страницата продължава',o>1,o);
    await set(1);await W(400);a=[];for(let i=1;i<stops.length;i++)a.push(await swipe(-1));ok(L+'пръст нагоре',near(a,[...stops].reverse().slice(1)),a.join(' '));
    await set(0,-330);await W(400);const e=await swipe(1,3500);ok(L+'бързо плъзгане отгоре спира в началото',near([e],[0]),e)}
  ok(L+'без грешки в кода, скролът е свободен',!err.length&&await g.evaluate(()=>document.documentElement.style.overflow===''),err.join('|'));await g.close()}
await b.close();srv.kill();console.log(bad?`${bad} ГРЕШКИ`:'всичко мина');process.exit(bad?1:0);
