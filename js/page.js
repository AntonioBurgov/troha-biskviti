import {$,$$} from './shop.js';
import {price,eur} from './data.js';
// избор 6 или 12 кена: сменя цената и бутона
$$('.buy').forEach(b=>b.addEventListener('change',()=>{const id=$('input:checked',b).value;$('.cost',b).textContent=eur(price(id));$('[data-add]',b).dataset.add=id}));
