// Всичко за марката на едно място: ползват го и страниците (build.mjs), и магазинът. Цените са в стотинки евро.
export const BRAND={name:'Троха',code:'ТР',credit:'Примерен проект на Elunex',url:'https://antonioburgov.github.io/troha-biskviti/',key:'troha-cart'};
export const MAX=20,FREE=4500,SHIP=450;
export const FL=[
 {id:'shokolad',n:'Шоколад',k:'choc',p:'choc',c:'#bd4412',on:'#fff0e2',l:'Черен шоколад и морска сол',t:'Трошим го на ръка, затова няма две еднакви парчета.',in:'Брашно, масло, черен шоколад 70%, кафява захар, яйца, морска сол.'},
 {id:'oreh',n:'Орех',k:'nut',p:'walnut',c:'#dd9a2b',on:'#2b1608',l:'Печен орех и черен шоколад',t:'Ядките ги печем преди тестото. Иначе само тежат.',in:'Брашно, масло, орехи, черен шоколад, кафява захар, яйца, морска сол.'},
 {id:'praznik',n:'Празник',k:'party',p:'sprinkle',c:'#3f62c2',on:'#eef3ff',l:'Бял шоколад и цветни пръчици',t:'За рожден ден. Или за вторник, който го е заслужил.',in:'Брашно, масло, бял шоколад, захарни пръчици, захар, яйца, ванилия.'}];
FL.forEach(f=>f.img=`assets/img/top-${f.k}-1.webp`);
export const PACK={6:1680,12:3120},BOX=6;
export const fl=id=>FL.find(f=>f.id===id);
// вкус-6, вкус-12 или mix-a.b.c (по колко от всеки вкус, общо BOX)
export const parse=id=>{const [k,v,...r]=String(id).split('-');if(r.length||!v)return null;if(k==='mix'){const m=v.split('.').map(Number);return m.length===FL.length&&/^\d+(\.\d+)*$/.test(v)&&m.reduce((a,x)=>a+x,0)===BOX?{mix:m,n:BOX}:null}return fl(k)&&Object.hasOwn(PACK,v)?{f:fl(k),n:+v}:null};
export const price=id=>PACK[parse(id).n];
export const eur=c=>(c/100).toFixed(2).replace('.',',')+' €';
export const title=id=>{const p=parse(id);return p.f?p.f.n:'Микс'};
export const describe=id=>{const p=parse(id);return p.f?`${p.n} бисквити`:p.mix.map((q,i)=>q?`${q} × ${FL[i].n}`:'').filter(Boolean).join(', ')};
export const canImg=(f,o='')=>`<img src="${f.img}" alt="" width="1400" height="1400" draggable="false" ${o}>`;
export const thumb=id=>{const p=parse(id);return `<span class="th" style="--c:${p.f?p.f.c:'var(--mix)'}">${(p.f?[p.f]:FL.filter((f,i)=>p.mix[i])).map(f=>canImg(f)).join('')}</span>`};
