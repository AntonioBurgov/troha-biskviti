/* Английска версия. Речникът е D (български: английски, {} пази място за число или име).
   Българският сайт не се променя: преводът се пуска само при избран английски.
   Адрес с ?lang=en отваря направо английската версия, ?lang=bg българската. */
(() => {
const KEY = 'lang:troha-biskviti', ANCHORS = [["header.hd > .bag", "before"]], NAME = 'троха', AT = [];
const D = {
"Основно меню":"Main menu",
"Меню":"Menu",
"Вкусове":"Flavours",
"Предишен вкус":"Previous flavour",
"Следващ вкус":"Next flavour",
"Затвори количката":"Close the cart",
"Затвори менюто":"Close the menu",
"Към съдържанието":"Skip to content",
"Въпроси":"Questions",
"Количка":"Cart",
"Добави":"Add",
"Колко струва доставката?":"How much is delivery?",
"Доставка и връщане":"Delivery and returns",
"Примерен проект на Elunex. Марката, съставът и цените са измислени.":"A sample project by Elunex. The brand, the ingredients and the prices are made up.",
"Общо":"Total",
"Към поръчката":"Go to checkout",
"Доставка":"Delivery",
"Примерен проект на Elunex. Условията са примерни.":"A sample project by Elunex. The terms are examples.",
"Плащане":"Payment",
"Плащаш на куриера при получаване, в брой или с карта. Онлайн плащане няма.":"You pay the courier on delivery, in cash or by card. There is no online payment.",
"Връщане":"Returns",
"Съставки":"Ingredients",
"Завърши поръчката си.":"Complete your order.",
"Поръчка":"Order",
"Това е демонстрация. Нищо не се изпраща и не се плаща, а данните остават само в тази страница.":"This is a demo. Nothing is sent and nothing is paid, and your details stay on this page only.",
"За кого е":"Who is it for",
"Име и фамилия":"Full name",
"Телефон":"Phone",
"Куриерът звъни на него.":"The courier will call this number.",
"Къде да пристигне":"Where should it go",
"До офис на куриер":"To a courier office",
"До адрес":"To an address",
"Град или село":"Town or village",
"Офис на куриера":"Courier office",
"Бележка към поръчката (по желание)":"Note for the order (optional)",
"Твоята поръчка":"Your order",
"Поръчай":"Place order",
"С ДДС. Плащаш на куриера, в брой или с карта.":"VAT included. You pay the courier, in cash or by card.",
"Количката е празна.":"Your cart is empty.",
"Избери вкус или си направи микс.":"Pick a flavour or make your own mix.",
"Виж вкусовете":"See the flavours",
"· {} бр.":"· {} pcs",
"безплатна":"free",
"Напиши име и фамилия.":"Enter your full name.",
"Провери номера: 0888 123 456 или +359…":"Check the number: 0888 123 456 or +359…",
"Напиши телефон за куриера.":"Enter a phone number for the courier.",
"Напиши град или село.":"Enter a town or village.",
"Напиши улица и номер.":"Enter a street and number.",
"Напиши кой офис на куриера.":"Enter the courier office.",
"Улица, номер, вход, етаж":"Street, number, entrance, floor",
"Записваме…":"Saving…",
"Номер":"Number",
"Плащаш на куриера":"You pay the courier",
"Демонстрация: истинска поръчка няма и никой няма да ти звънне.":"This is a demo: there is no real order and nobody will call you.",
"Към началото":"Back to the start",
"{}, поръчката ти е записана.":"{}, your order is in.",
"Примерен проект на Elunex":"A sample project by Elunex",
"Микс":"Mix",
"Количка, {} {}":"Cart, {} {}",
"По-малко: {}":"Fewer: {}",
"Повече: {}":"More: {}",
"Махни":"Remove",
"Най-много {} в една поръчка":"{} at most in one order",
"Още е празна.":"Still empty.",
"Направи микс":"Make a mix",
"Още {} и доставката е безплатна.":"{} more for free delivery.",
"Доставката е безплатна.":"Delivery is free.",
"{}, {}: добавено в количката.":"{}, {}: added to the cart.",
"Кутия":"Box",
"Напълни вместо мен":"Fill it for me",
"Цени и срокове за доставка.":"Delivery prices and times.",
"Отвътре":"Inside",
"Празно място":"Empty slot",
"Извади {}":"Take out {}",
"Още {} {}":"{} more {}",
"и":"and",
"Шоколад":"Chocolate",
"Орех":"Walnut",
"за":"with",
"Дебели бисквити с шоколад, орех и цветни пръчици. Поръчай 6 или 12 или си напълни кутия.":"Thick cookies with chocolate, walnut and colourful sprinkles. Order 6 or 12, or fill your own box.",
"Троха: дебели бисквити":"Troha: thick cookies",
"Троха, начало":"Troha, home",
"Отхапи най-горната бисквита":"Bite the top cookie",
"Бисквита, която се чупи на две, а шоколадът се тегли между половинките":"A cookie breaking in two, with chocolate stretching between the halves",
"Колко бисквити Шоколад":"How many Chocolate cookies",
"Добави Шоколад в количката":"Add Chocolate to the cart",
"Колко бисквити Орех":"How many Walnut cookies",
"Добави Орех в количката":"Add Walnut to the cart",
"Колко бисквити Празник":"How many Party cookies",
"Добави Празник в количката":"Add Party to the cart",
"Сложи Шоколад":"Put in Chocolate",
"Сложи Орех":"Put in Walnut",
"Сложи Празник":"Put in Party",
"Кутията":"The box",
"Троха":"Troha",
"Черен шоколад и морска сол":"Dark chocolate and sea salt",
"Трошим го на ръка, затова няма две еднакви парчета.":"We break it by hand, so no two pieces are the same.",
"Печен орех и черен шоколад":"Roasted walnut and dark chocolate",
"Ядките ги печем преди тестото. Иначе само тежат.":"We roast the nuts before the dough. Otherwise they just weigh it down.",
"Празник":"Party",
"Бял шоколад и цветни пръчици":"White chocolate and colourful sprinkles",
"За рожден ден. Или за вторник, който го е заслужил.":"For a birthday. Or for a Tuesday that has earned it.",
"6 броя за 16,80 €":"6 for €16.80",
"Отвън хруска.":"Crunchy outside.",
"Вътре тече.":"Melting inside.",
"Една":"One",
"тежи":"weighs",
"грама":"grams",
"дебела":"thick as",
"два":"two",
"пръста.":"fingers.",
"Излезе":"If one",
"ли":"comes out",
"по‑тънка,":"thinner,",
"остава":"it stays",
"нас.":"us.",
"Черен шоколад и морска сол.":"Dark chocolate and sea salt.",
"6 броя":"6 pieces",
"12 броя":"12 pieces",
"Печен орех и черен шоколад.":"Roasted walnut and dark chocolate.",
"Бял шоколад и цветни пръчици.":"White chocolate and colourful sprinkles.",
"Напълни си кутията":"Fill your box",
"Шест места, три вкуса. Докосни бисквита в кутията, за да я извадиш.":"Six slots, three flavours. Tap a cookie in the box to take it out.",
"Още 6 бисквити":"6 more cookies",
"Питат ни, докато дъвчат":"They ask us while chewing",
"Колко време са пресни?":"How long do they stay fresh?",
"Три дни в кутията. На четвъртия ги притопли за две минути и пак са добре.":"Three days in the box. On the fourth, warm them for two minutes and they’re good again.",
"Как да ги притопля?":"How do I warm them up?",
"Фурна на 160 градуса, четири минути. В микровълнова стават меки, но губят коричката.":"Oven at 160 degrees, four minutes. A microwave makes them soft, but they lose the crust.",
"Има ли алергени?":"Are there allergens?",
"Да: брашно, масло, яйца и мляко. В „Орех“ има и орехи, а всички се пекат в една кухня.":"Yes: flour, butter, eggs and milk. “Walnut” has walnuts too, and they’re all baked in one kitchen.",
"Кога пристига кутията?":"When does the box arrive?",
"Печем сутрин и пращаме същия ден. Куриерът я носи на другия.":"We bake in the morning and ship the same day. The courier brings it the next day.",
"4,50 €. Над 45,00 € е безплатна.":"€4.50. Free over €45.00.",
"© 2026 Троха":"© 2026 Troha",
"Доставка: Троха":"Delivery: Troha",
"До офис на куриер или до адрес струва 4,50 €. Над 45,00 € е безплатна. Поръчките до обяд тръгват същия ден.":"Delivery to a courier office or an address costs €4.50. Free over €45.00. Orders placed before noon leave the same day.",
"Бисквитите са храна с кратък срок и не се връщат. Ако кутията пристигне смачкана, прати ни снимка и получаваш нова.":"Cookies have a short shelf life and can’t be returned. If the box arrives crushed, send us a photo and you’ll get a new one.",
"Печен орех и черен шоколад. Ядките ги печем преди тестото. Иначе само тежат.":"Roasted walnut and dark chocolate. We roast the nuts before the dough. Otherwise they just weigh it down.",
"Орех: Троха":"Walnut: Troha",
"С ДДС. Доставката над 45,00 € е безплатна.":"VAT included. Delivery is free over €45.00.",
"От какво е":"What’s in it",
"Брашно, масло, орехи, черен шоколад, кафява захар, яйца, морска сол.":"Flour, butter, walnuts, dark chocolate, brown sugar, eggs, sea salt.",
"Тегло":"Weight",
"160 г бройката":"160 g each",
"Алергени":"Allergens",
"Глутен, мляко, яйца, орехи":"Gluten, milk, eggs, walnuts",
"Пресни":"Fresh for",
"Три дни в кутията":"Three days in the box",
"Най-вкусни":"At their best",
"Притоплени 4 минути на 160 градуса":"Warmed for 4 minutes at 160 degrees",
"Другите две":"The other two",
"Поръчка: Троха":"Order: Troha",
"Отиваме да печем.":"We’re off to bake.",
"Кутии":"Boxes",
"Бял шоколад и цветни пръчици. За рожден ден. Или за вторник, който го е заслужил.":"White chocolate and colourful sprinkles. For a birthday. Or for a Tuesday that has earned it.",
"Празник: Троха":"Party: Troha",
"Брашно, масло, бял шоколад, захарни пръчици, захар, яйца, ванилия.":"Flour, butter, white chocolate, sugar sprinkles, sugar, eggs, vanilla.",
"Глутен, мляко, яйца. Пече се в кухня с орехи":"Gluten, milk, eggs. Baked in a kitchen with walnuts",
"Черен шоколад и морска сол. Трошим го на ръка, затова няма две еднакви парчета.":"Dark chocolate and sea salt. We break it by hand, so no two pieces are the same.",
"Шоколад: Троха":"Chocolate: Troha",
"Брашно, масло, черен шоколад 70%, кафява захар, яйца, морска сол.":"Flour, butter, dark chocolate 70%, brown sugar, eggs, sea salt.",
"ТР":"TR",
"{} бисквити":"{} cookies",
"бисквита":"cookie",
"бисквити":"cookies",
"Затвори я за 16,80 €":"Close it for €16.80",
"кутия":"box",
"кутии":"boxes",
"януари":"January",
"февруари":"February",
"март":"March",
"април":"April",
"май":"May",
"юни":"Jun",
"юли":"Jul",
"август":"August",
"септември":"September",
"октомври":"October",
"ноември":"November",
"декември":"December",
"яну":"Jan",
"фев":"Feb",
"мар":"Mar",
"апр":"Apr",
"авг":"Aug",
"сеп":"Sep",
"окт":"Oct",
"ное":"Nov",
"дек":"Dec",
"понеделник":"Monday",
"вторник":"Tuesday",
"сряда":"Wednesday",
"четвъртък":"Thursday",
"петък":"Friday",
"събота":"Saturday",
"неделя":"Sunday",
"пн":"Mon",
"вт":"Tue",
"ср":"Wed",
"чт":"Thu",
"пт":"Fri",
"сб":"Sat",
"нд":"Sun",
"пон":"Mon",
"вто":"Tue",
"сря":"Wed",
"чет":"Thu",
"пет":"Fri",
"съб":"Sat",
"нед":"Sun",
"{} януари":"{} January",
"{} февруари":"{} February",
"{} март":"{} March",
"{} април":"{} April",
"{} май":"{} May",
"{} юни":"{} June",
"{} юли":"{} July",
"{} август":"{} August",
"{} септември":"{} September",
"{} октомври":"{} October",
"{} ноември":"{} November",
"{} декември":"{} December",
"изчерпан":"sold out",
"{} часа и {} мин":"{} hours and {} min",
"1 час и {} мин":"1 hour and {} min",
"Махни {}":"Remove {}",
"няма часове":"no free times",
"Гръб, врат и рамене, {} мин":"Back, neck and shoulders, {} min",
"Демо":"Demo",
"е":"is",
", поръчката ти е записана.":", your order is in.",
"По-малко:":"Fewer:",
"Повече:":"More:",
"Извади":"Take out"
};
const html = document.documentElement, q = new URLSearchParams(location.search), want = q.get('lang');
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const write = (v) => { try { localStorage.setItem(KEY, v); return true; } catch { return false; } };
if (want === 'en' || want === 'bg') write(want);
const lang = (want === 'en' || want === 'bg' ? want : read()) === 'en' ? 'en' : 'bg', en = lang === 'en';

function go() {
  const next = en ? 'bg' : 'en', u = new URL(location.href);
  if (write(next)) u.searchParams.delete('lang'); else u.searchParams.set('lang', next);
  if (u.href === location.href || (u.hash && u.pathname + u.search === location.pathname + location.search)) location.reload();
  else location.replace(u.href);
}
// върнат от паметта на браузъра изглед може да е на стария език
addEventListener('pageshow', (e) => { if (e.persisted && read() && read() !== lang) location.reload(); });

/* превод */
const CYR = /[А-Яа-яЁё]/, flat = (s) => s.replace(/[\s\u00a0\u202f]+/g, ' ').trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let pats = null;
const memo = new Map();
const low = new Map(Object.keys(D).map((k) => [k.toLowerCase(), D[k]]));
const euro = (s) => s.replace(/(\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+(?:,\d{3}(?!\d))?)(?:[.,](\d{1,2}))?[ \u00a0\u202f]*€/g, (_, a, b) => '€' + a.replace(/[ \u00a0\u202f]/g, ',') + (b ? '.' + b : '')).replace(/(\d),(\d{1,2})(?!\d)/g, '$1.$2');
function look(s, deep) {
  if (Object.hasOwn(D, s)) return D[s];
  if (!CYR.test(s)) return euro(s);
  const l = low.get(s.toLowerCase());
  if (l) return s === s.toLowerCase() && !/^(January|February|March|April|May|June|July|August|September|October|November|December|(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|BIAB|French)\b/.test(l) && !/^[A-Z][A-Z]/.test(l) ? l[0].toLowerCase() + l.slice(1) : l[0].toUpperCase() + l.slice(1);
  pats ||= Object.keys(D).filter((k) => k.includes('{}')).sort((a, b) => b.length - a.length)
    .map((k) => [new RegExp('^' + k.split('{}').map(esc).join('(.*?)') + '$'), D[k]]);
  if (deep < 4) for (const [re, out] of pats) {
    const m = s.match(re); if (!m) continue;
    const got = m.slice(1).map((c) => (c.trim() ? c.replace(c.trim(), () => look(c.trim(), deep + 1) ?? c.trim()) : c));
    if (got.some((g) => CYR.test(g))) continue;
    let i = 0; return euro(out.replace(/\{\}/g, () => got[i++]));
  }
  // съставен текст: превежда частите между запетаи, точки и тирета
  for (const sep of [/(\. )/, /( · )/, /(: )/, /(, )/, /( [–+×/] )/, /( \()/]) {
    const p = s.split(sep); if (p.length < 3) continue;
    const got = p.map((x, i) => (i % 2 || !x ? x : look(x, deep + 1)));
    if (!got.includes(null)) return got.join('');
  }
  let m = s.match(/^(.*?)([.,:;!?)…]+)$/); if (m && m[1]) { const g = look(m[1], deep + 1); if (g !== null) return g + m[2]; }
  m = s.match(/^([\d.,:–+×%#№ €-]+)(\D.*)$/); if (m && m[2] !== s) { const g = look(m[2].trim(), deep + 1); if (g !== null) return euro(m[1]).trimEnd() + ' ' + g; }
  return null;
}
function tr(s) {
  if (!s || (!CYR.test(s) && !/€|\d,\d{1,2}(?!\d)/.test(s))) return s;
  if (memo.has(s)) return memo.get(s);
  const k = flat(s), r = look(k, 0), lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0];
  const out = r === null ? s : (lead && ' ') + r + (tail && ' ');
  if (memo.size > 4000) memo.clear();
  memo.set(s, out); return out;
}
const ATTR = ['alt', 'aria-label', 'placeholder', 'title', 'aria-valuetext', 'aria-roledescription', 'content', 'label', 'data-label', 'data-n'];
const SKIP = /^(SCRIPT|STYLE|NOSCRIPT)$/;
const wait = new Set();
const unfinished = (n) => { if (document.readyState !== 'loading') return false; for (let x = n; x && x !== html; x = x.parentNode) if (x.nextSibling) return false; return true; };
// останалият български текст (логото) пази българската форма на буквите
function keep(p, v) { if (CYR.test(v) && !p.closest('[lang=bg]')) { p.setAttribute('lang', 'bg'); p.dataset.bgText = 1; } }
function text(n) {
  const p = n.parentNode; if (!p || SKIP.test(p.nodeName) || p.className === 'lang-sw') return;
  if (unfinished(n)) return void wait.add(n);   // текстът още се чете от файла
  const v = n.data, at = AT.find(([s, w]) => w === flat(v) && p.matches(s)), t = at ? at[2] : tr(v); if (t === v) return keep(p, v);
  if (flat(v).toLowerCase() === NAME && p.closest('.logo,.brand,.home,.lg,.tab,.foot-logo,.wordmark')) return keep(p, v);   // логото остава същото
  if (p.nodeName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', flat(v));
  if (p.dataset?.bgText) { delete p.dataset.bgText; p.removeAttribute('lang'); }
  n.data = t;
}
function attrs(e) { for (const a of ATTR) { const v = e.getAttribute?.(a); if (v) { const t = tr(v); if (t !== v) e.setAttribute(a, t); } } }
function walk(n) {
  if (n.nodeType === 3) return text(n);
  if (n.nodeType !== 1 && n.nodeType !== 11) return;
  if (SKIP.test(n.nodeName)) return n.nodeType === 1 && attrs(n);
  attrs(n); if (n.nodeName === 'TEMPLATE') walk(n.content);
  for (let c = n.firstChild; c; c = c.nextSibling) walk(c);
}
if (en) {
  html.lang = 'en';
  const box = HTMLTextAreaElement.prototype, val = Object.getOwnPropertyDescriptor(box, 'value');
  Object.defineProperty(box, 'value', { ...val, set(v) { val.set.call(this, tr(String(v))); } });
  const swap = (l) => (l === undefined || /^bg/i.test(String(l)) ? 'en-GB' : l);
  for (const [C, names] of [[Date, ['toLocaleString', 'toLocaleDateString', 'toLocaleTimeString']], [Number, ['toLocaleString']]])
    for (const k of names) { const f = C.prototype[k]; C.prototype[k] = function (l, o) { return f.call(this, swap(l), o); }; }
  for (const k of ['DateTimeFormat', 'NumberFormat', 'PluralRules']) Intl[k] = new Proxy(Intl[k], { construct: (T, [l, o]) => new T(swap(l), o), apply: (T, _, [l, o]) => T(swap(l), o) });
  // изтеглените файлове (календар, таблица) също са на английски
  const B = window.Blob, cell = (s) => s.split(';').map((c) => tr(c)).join(';');
  const file = (s) => s.replace(/\r?\n[ \t]/g, '').split(/(\r?\n)/).map((l) => { if (!CYR.test(l)) return l; const w = tr(l); if (w !== l) return w; const m = l.match(/^([A-Z-]+(?:;[^:]*)?:)(.*)$/); return m ? m[1] + tr(m[2].replace(/\\([,;])/g, '$1')).replace(/([,;])/g, '\\$1') : cell(l); }).map((l) => (/^[A-Z-]+[:;]/.test(l) ? l.replace(/(.{70})(?=.)/g, '$1\r\n ') : l)).join('');
  window.Blob = new Proxy(B, { construct: (T, [parts, o]) => new T(/calendar|csv/.test(o?.type || '') ? parts.map((x) => (typeof x === 'string' ? file(x) : x)) : parts, o) });
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'characterData') text(m.target);
      else if (m.type === 'attributes') { const v = m.target.getAttribute(m.attributeName); if (v) { const t = tr(v); if (t !== v) m.target.setAttribute(m.attributeName, t); } }
      else for (const n of m.addedNodes) walk(n);
    }
    if (wait.size) { const w = [...wait]; wait.clear(); w.forEach(text); }
  }).observe(document, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
  document.addEventListener('DOMContentLoaded', () => { wait.clear(); walk(html); });
}

/* бутонът в горната лента */
const css = document.createElement('style');
css.textContent = `:root button.lang-sw.lang-sw{all:unset;box-sizing:border-box;position:relative;flex:none;display:inline-grid;place-items:center;min-width:44px;min-height:44px;padding:0 4px;color:inherit;font:inherit;font-size:14px;font-weight:600;line-height:1;letter-spacing:.02em;text-transform:none;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
button.lang-sw.lang-sw::before{content:"";position:absolute;inset:5px 1px;border:1px solid currentColor;border-radius:99px;opacity:.38;transition:opacity .2s}
button.lang-sw.lang-sw:active{transform:scale(.96)}
button.lang-sw.lang-sw:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:99px}
@media (hover:hover) and (pointer:fine){button.lang-sw.lang-sw:hover::before{opacity:1}}
@media (max-width:374px){:root button.lang-sw.lang-sw{min-width:36px;padding:0}button.lang-sw.lang-sw::before{inset:6px 0}button.lang-sw.lang-sw::after{content:"";position:absolute;inset:0 -4px}}
@media (max-width:374px){header.hd{gap:10px}:root button.lang-sw.lang-sw{margin-inline:-4px}}`;
document.head.append(css);
function put() {
  for (const [sel, where] of ANCHORS) for (const a of document.querySelectorAll(sel)) {
    if (a.closest('header,nav')?.querySelector('.lang-sw') || (where === 'prepend' || where === 'append' ? a : a.parentNode).querySelector(':scope > .lang-sw')) continue;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lang-sw'; b.textContent = en ? 'БГ' : 'EN'; b.lang = en ? 'bg' : 'en';
    b.setAttribute('aria-label', en ? 'Български' : 'English'); b.onclick = go;
    a[where](b);
  }
}
new MutationObserver(put).observe(document, { subtree: true, childList: true });
document.addEventListener('DOMContentLoaded', put);
})();
