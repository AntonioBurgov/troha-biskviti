import {steps} from './steps.js';
import {$,$$,calm} from './shop.js';import './page.js';import {FL,BOX} from './data.js';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),N=FL.length,hero=$('.hero'),fl=$$('.fl'),bt=$('.bite');let cur=0,lock=0;
document.body.style.setProperty('--hd',FL[0].on);
const fresh=()=>{hero.classList.remove('bit');bt.setAttribute('aria-pressed','false')};
function go(d){if(Date.now()<lock)return;lock=Date.now()+900;const a=fl[cur];cur=(cur+d+N)%N;const b=fl[cur],f=FL[cur];fresh();$$('.fl').forEach(e=>e.classList.remove('out'));a.classList.remove('on');a.classList.add('out');b.classList.add('on');
  hero.style.setProperty('--c',f.c);hero.style.setProperty('--on',f.on);document.body.style.setProperty('--hd',f.on);document.body.style.setProperty('--hc',f.c);$('meta[name=theme-color]').content=f.c;$$('.say').forEach((e,i)=>e.classList.toggle('on',i===cur));$('.stamp').dataset.add=f.id+'-6'}
$$('[data-go]').forEach(b=>b.addEventListener('click',()=>go(+b.dataset.go)));
hero.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
let sx=null,sy;hero.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY});addEventListener('pointerup',e=>{if(sx===null)return;const d=e.clientX-sx;if(Math.abs(d)>50&&Math.abs(d)>Math.abs(e.clientY-sy))go(d<0?1:-1);sx=null});
// отхапване: горната бисквита сменя вида си, хвърчат трохи
const cv=$('.crumbs'),x=cv.getContext('2d');let B=[],raf=0,last;
function crumbs(px,py){if(calm)return;const D=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;cv.width=W*D;cv.height=H*D;for(let i=0;i<46;i++){const a=-Math.PI/2+(Math.random()-.5)*2.6,s=120+Math.random()*520;B.push({x:px+(Math.random()-.5)*90,y:py,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:2+Math.random()**2*9,q:Math.random()*6,w:(Math.random()-.5)*12,c:['#d9923f','#b86a24','#efc07a','#3a1a0e'][Math.random()*4|0],k:Array.from({length:6},()=>.6+Math.random()*.6)})}
  const f=n=>{const d=Math.min(.04,(n-last)/1000);last=n;x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);B=B.filter(b=>{b.vy+=1500*d;b.x+=b.vx*d;b.y+=b.vy*d;b.q+=b.w*d;x.fillStyle=b.c;x.beginPath();b.k.forEach((k,i)=>{const a=b.q+i*Math.PI/3;x.lineTo(b.x+Math.cos(a)*b.r*k,b.y+Math.sin(a)*b.r*k)});x.fill();return b.y<H+20});raf=B.length?requestAnimationFrame(f):0};last=performance.now();if(!raf)raf=requestAnimationFrame(f)}
bt.addEventListener('click',()=>{const on=hero.classList.toggle('bit');bt.setAttribute('aria-pressed',on);if(on){const a=hero.getBoundingClientRect(),b=bt.getBoundingClientRect();crumbs(b.left-a.left+b.width/2,b.top-a.top+b.height*.6)}});
// счупването върви със скрола
const br=$('.break'),bc=$('.break canvas'),cx=bc.getContext('2d'),PN=60,P=[],hs=$$('.break h2 span'),ws=$$('.rule span'),rl=$('.rule'),rs=$$('.roll .pic img');let pf=-1,loaded=false;
const draw=k=>{while(k>=0&&!P[k]?.ok)k--;if(k<0||k===pf)return;pf=k;cx.clearRect(0,0,bc.width,bc.height);cx.drawImage(P[k],0,0,bc.width,bc.height)};
const load=()=>{if(loaded)return;loaded=true;for(let i=0;i<PN;i++){const m=P[i]=new Image;m.src=`assets/${innerWidth<900?'bm':'b'}/${String(i).padStart(2,'0')}.webp`;m.onload=()=>{m.ok=true;scroll()}}};
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){load();o.disconnect()}},{rootMargin:'1200px'}).observe(br);
let q=false;function scroll(){q=false;const r=br.getBoundingClientRect(),p=clamp(-r.top/(r.height-innerHeight));if(loaded)draw(calm?PN-1:Math.round(clamp(p*1.12)*(PN-1)));hs.forEach((e,i)=>e.classList.toggle('on',calm||p>=[.02,.42][i]));
  const w=rl.getBoundingClientRect(),k=calm?1:clamp((innerHeight*.82-w.top)/(innerHeight*.62));ws.forEach((e,i)=>e.style.opacity=clamp(k*ws.length-i+.2,.2,1));
  if(!calm)rs.forEach((e,i)=>{const b=e.parentNode.getBoundingClientRect(),t=clamp((innerHeight-b.top)/(innerHeight+b.height));e.style.transform=`translateX(${(i%2?1:-1)*(1-clamp(t*2))*46}%) rotate(${(i%2?-1:1)*(t-.5)*150}deg)`})}
addEventListener('scroll',()=>{if(!q){q=true;requestAnimationFrame(scroll)}},{passive:true});addEventListener('resize',scroll);scroll();
// кутията
const box=[],slots=$$('.crate button'),btn=$('[data-mix]'),cr=$('.crate');
function crate(){cr.classList.remove('shut');slots.forEach((s,i)=>{const f=FL[box[i]],src=f?`assets/img/top-${f.k}-${i%2+1}.webp`:'';if((s.dataset.v||'')!==src){s.dataset.v=src;s.innerHTML=f?`<img src="${src}" alt="" width="1400" height="1400" style="rotate:${i*67}deg">`:''}s.disabled=!f;s.setAttribute('aria-label',f?`Извади ${f.n}`:'Празно място')});
  const m=FL.map((_,i)=>box.filter(x=>x===i).length),left=BOX-box.length;$$('.pick button').forEach((b,i)=>{$('b',b).textContent=m[i];b.setAttribute('aria-disabled',!left)});btn.setAttribute('aria-disabled',!!left);btn.dataset.add=left?'':'mix-'+m.join('.');btn.textContent=left?`Още ${left} ${left===1?'бисквита':'бисквити'}`:'Затвори я за 16,80 €'}
$('.pick').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&box.length<BOX){box.push(+b.dataset.f);crate()}});
cr.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!b.disabled){box.splice(+b.dataset.s,1);crate()}});
$('.fill').addEventListener('click',()=>{while(box.length<BOX){const m=FL.map((_,i)=>box.filter(x=>x===i).length);box.push(m.indexOf(Math.min(...m)))}crate()});
btn.addEventListener('click',()=>{if(btn.dataset.add)cr.classList.add('shut')});$('#cart').addEventListener('close',()=>cr.classList.remove('shut'));
crate();
// един скрол, цялата анимация
steps(br,{ms:2300});
