// Един скрол пуска цялата анимация до следващата спирка.
// Секцията е висока, а сцената в нея е залепена (sticky). Спирките са части от пътя: 0 е началото, 1 е краят.
// Едно щракване на мишката, едно плъзгане или една стрелка води до съседната спирка; след последната страницата върви сама.
// steps(section,{stops:[0,.5,1],ms:1500}); при „по-малко движение“ не прави нищо.
export function steps(sec,{stops=[0,1],ms=1500}={}){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const root=document.documentElement,last=stops.length-1,now=()=>performance.now();
  let raf=0,dir=0,held=false,quiet=0,input=-1e9,touch=false,idle=0,was=scrollY,wt=0,ws=0,lz=0,ld=0,ht=0,way0=0,cross=-1;
  const top=()=>sec.getBoundingClientRect().top+scrollY,way=()=>sec.offsetHeight-innerHeight,at=i=>Math.round(top()+way()*stops[i]);
  const busy=()=>document.querySelector('dialog[open],:popover-open')||(window.visualViewport?.scale??1)>1.05;
  // инерцията на тъчпада и пръста се спира, докато върви анимацията
  const hold=()=>{if(!held){held=true;const w=innerWidth-root.clientWidth;root.style.overflow='hidden';if(w)root.style.paddingRight=w+'px'}clearTimeout(ht)};
  const free=()=>{clearTimeout(ht);if(raf||touch||now()-wt<140){ht=setTimeout(free,60);return}if(held){held=false;root.style.overflow=root.style.paddingRight=''}was=scrollY};
  const stop=()=>{cancelAnimationFrame(raf);raf=0;dir=0;free()};
  function glide(i){
    cancelAnimationFrame(raf);const from=scrollY,d=at(i)-from;if(Math.abs(d)<1){raf=0;return free()}
    dir=Math.sign(d);hold();
    // между спирки: цялото време; дотъкмяване до ръба на секцията: кратко
    const inside=from>top()-2&&from<top()+way()+2,gap=way()/last,t=inside?Math.max(420,Math.min(ms,ms*Math.abs(d)/gap)):Math.min(520,260+Math.abs(d)*.6);let t0=0;
    const f=n=>{t0||=n;const k=Math.min(1,(n-t0)/t),e=k<.5?2*k*k:1-(2-2*k)**2/2;scrollTo({top:from+d*e,behavior:'instant'});if(k<1)raf=requestAnimationFrame(f);else{raf=0;dir=0;was=scrollY;quiet=now()+600;free()}};
    raf=requestAnimationFrame(f)}
  // накъде води това движение; -1: страницата се движи сама
  function aim(d,reach=0){
    const y=scrollY,a=at(0),b=at(last);
    if(d>0){if(y<a-2)return a-y<=reach?0:-1;for(let i=0;i<=last;i++)if(at(i)>y+2)return i;return-1}
    if(y>b+2)return y-b<=reach?last:-1;for(let i=last;i>=0;i--)if(at(i)<y-2)return i;return-1}
  addEventListener('wheel',e=>{
    if(e.ctrlKey||e.shiftKey||e.defaultPrevented||Math.abs(e.deltaY)<Math.abs(e.deltaX)||busy())return;
    const t=e.timeStamp,z=Math.abs(e.deltaY)*(e.deltaMode?30:1),d=e.deltaY>0?1:-1;if(!z)return;
    // нов жест: след пауза (къса пауза с отслабващо движение е насечена инерция), в обратна посока или при ясно по-бърз тласък; останалото е затихваща инерция. Мери се скорост, защото
    // натовареният браузър слепва няколко малки движения в едно голямо
    const gap=t-wt,v=z/Math.max(8,Math.min(gap,100)),fresh=gap>400||gap>150&&z>=lz||d!==ld||z>12&&v>ws*1.6+.5&&z>lz*1.6&&now()>quiet-400;wt=input=t;ws=v;const wz=lz;lz=z;ld=d;const eat=()=>e.cancelable&&e.preventDefault();
    if(raf){eat();if(d!==dir&&fresh){const i=aim(d);if(i>=0)glide(i)}return}
    if(!fresh&&(t<quiet||z<30&&z<=wz))return eat();
    const i=aim(d,Math.max(z*1.5,innerHeight*.18));if(i<0){if(held){held=false;root.style.overflow=root.style.paddingRight='';was=scrollY}return}eat();glide(i)},{passive:false});
  let sy=0,mode='';
  addEventListener('touchstart',e=>{touch=true;sy=e.touches[0].clientY;cross=-1;mode=e.touches.length>1||busy()?'free':''},{passive:true});
  sec.addEventListener('touchmove',e=>{if(mode==='free')return;const d=sy-e.touches[0].clientY;if(!mode){if(!d)return;mode=raf||aim(d>0?1:-1)>=0&&scrollY>=at(0)-2&&scrollY<=at(last)+2?'step':'free';if(mode==='free')return}
    if(e.cancelable)e.preventDefault();if(mode==='step'&&Math.abs(d)>14){mode='done';if(!raf){const i=aim(d>0?1:-1);if(i>=0)glide(i)}}},{passive:false});
  for(const n of['touchend','touchcancel'])addEventListener(n,()=>{touch=false;input=now();enter()||rest()},{passive:true});
  addEventListener('keydown',e=>{input=-1e9;if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||busy()||e.target.closest?.('input,select,textarea,[contenteditable]')||e.key===' '&&e.target.closest?.('button,a,summary'))return;
    const d={ArrowDown:1,PageDown:1,' ':e.shiftKey?-1:1,ArrowUp:-1,PageUp:-1}[e.key];if(!d)return;if(raf)return e.preventDefault();const i=aim(d,e.key.startsWith('A')?60:innerHeight*.9);if(i>=0){e.preventDefault();glide(i)}});
  addEventListener('click',e=>{input=-1e9;if(raf&&e.target.closest?.('a[href*="#"]'))stop()},true);addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')input=-1e9},true);
  // бърз скрол, който прелита през ръба, спира на него; връзките от менюто минават свободно
  addEventListener('scroll',()=>{const y=scrollY,p=was;was=y;if(raf||held)return;if(y!==p)way0=y-p;
    const a=at(0),b=at(last);if(y<a-2||y>b+2)cross=-1;
    if((touch||now()-input<2500)&&!busy()){if(p<a-2&&y>=a-2)cross=0;else if(p>b+2&&y<=b+2)cross=last;if(!touch&&enter())return}rest()},{passive:true});
  function enter(){if(cross<0||raf)return false;const c=cross;cross=-1;glide(c);return true}
  // никога не остава по средата
  function rest(){clearTimeout(idle);idle=setTimeout(()=>{const y=scrollY,a=at(0),b=at(last),r=innerHeight*.12;if(raf||held||touch)return;
    // спрял на косъм преди секцията: дотъкмява се
    if(y<a-2)return y>a-r&&way0>0&&now()-input<2500?glide(0):0;if(y>b+2)return y<b+r&&way0<0&&now()-input<2500?glide(last):0;if(y<=a+2||y>=b-2)return;let n=0;stops.forEach((_,i)=>{if(Math.abs(at(i)-y)<Math.abs(at(n)-y))n=i});if(Math.abs(at(n)-y)>2)glide(n)},180)}
  let vw=innerWidth;addEventListener('resize',()=>{if(innerWidth===vw)return;vw=innerWidth;rest()});
}
