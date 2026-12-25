import {$,items,goods,ship,clear,thumb} from './shop.js';
import {BRAND,eur} from './data.js';
const form=$('#f'),co=$('#co'),mode=()=>form.elements.ship.value;let done=false;
function sum(){if(done)return;const it=items();if(!it.length){done=true;co.innerHTML='<div class="ok"><h1>Количката е празна.</h1><p>Избери вкус или си направи микс.</p><a class="btn" href="index.html#vkusove">Виж вкусовете</a></div>';return}
  $('.mini').innerHTML=it.map(x=>`<li>${thumb(x.id)}<span><b>${x.title}</b><small>${x.sub}${x.q>1?` · ${x.q} бр.`:''}</small></span><span>${eur(x.price*x.q)}</span></li>`).join('');$('[data-t=goods]').textContent=eur(goods());$('[data-t=ship]').textContent=ship()?eur(ship()):'безплатна';$('[data-t=all]').textContent=eur(goods()+ship())}
document.addEventListener('cart',sum);sum();
if(!done){
const RULE={name:v=>v.length<3?'Напиши име и фамилия.':'',phone:v=>/^(\+359|00359|0)((8[789]|9[89])\d{7}|(?!8[789]|9[89])[2-9]\d{7})$/.test(v.replace(/[\s\-()]/g,''))?'':v?'Провери номера: 0888 123 456 или +359…':'Напиши телефон за куриера.',city:v=>v.length<2?'Напиши град или село.':'',addr:v=>v.length<3?(mode()==='home'?'Напиши улица и номер.':'Напиши кой офис на куриера.'):''};
const check=n=>{const i=form.elements[n],m=RULE[n](i.value.trim());i.setAttribute('aria-invalid',!!m);$(`#${n}-e`).textContent=m;return !m};
Object.keys(RULE).forEach(n=>{const i=form.elements[n];i.addEventListener('blur',()=>i.value&&check(n));i.addEventListener('input',()=>i.getAttribute('aria-invalid')==='true'&&check(n))});
form.addEventListener('change',e=>{if(e.target.name!=='ship')return;const home=mode()==='home',a=form.elements.addr;$('label[for=addr]').textContent=home?'Улица, номер, вход, етаж':'Офис на куриера';a.autocomplete=home?'street-address':'off';if(a.getAttribute('aria-invalid')==='true')check('addr')});
form.addEventListener('submit',e=>{e.preventDefault();const bad=Object.keys(RULE).filter(n=>!check(n));if(bad.length)return form.elements[bad[0]].focus();const b=$('aside .btn');if(b.disabled)return;b.disabled=true;b.textContent='Записваме…';
  setTimeout(()=>{done=true;const it=items(),all=eur(goods()+ship()),no=BRAND.code+'-'+Math.floor(1e5+Math.random()*9e5),first=form.elements.name.value.trim().split(/\s+/)[0],where=form.elements.addr.value.trim()+', '+form.elements.city.value.trim();
    co.innerHTML=`<div class="ok"><div class="row3">${it.map(x=>thumb(x.id)).join('')}</div><h1 tabindex="-1">${co.dataset.ok}</h1><p class="who"></p><dl><div><dt>Номер</dt><dd>${no}</dd></div><div><dt>Плащаш на куриера</dt><dd>${all}</dd></div><div><dt>Доставка</dt><dd class="wh"></dd></div></dl><p class="demo">Демонстрация: истинска поръчка няма и никой няма да ти звънне.</p><a class="btn" href="index.html">Към началото</a></div>`;
    $('.who').textContent=`${first}, поръчката ти е записана.`;$('.wh').textContent=where;clear();scrollTo(0,0);$('h1',co).focus({preventScroll:true})},800)});
}
