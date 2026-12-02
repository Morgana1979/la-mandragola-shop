const products = [
 {id:1,name:'Coni d’incenso artigianali',cat:'Incensi e candele',desc:'Coni preparati artigianalmente per accompagnare i tuoi momenti rituali.',price:12.00,symbol:'♨'},
 {id:2,name:'Candela rituale verde',cat:'Incensi e candele',desc:'Candela decorativa per pratiche personali e momenti di raccoglimento.',price:9.00,symbol:'🕯'},
 {id:3,name:'Boccetta di olio di Mandragola',cat:'Oli e preparati',desc:'Preparazione artigianale in boccetta da portare con sé.',price:18.00,symbol:'⚗'},
 {id:4,name:'Olio preparato su richiesta',cat:'Oli e preparati',desc:'Preparazione personalizzata da concordare con la bottega.',price:24.00,symbol:'✧'},
 {id:5,name:'Amuleto della bottega',cat:'Amuleti',desc:'Oggetto simbolico da scegliere e dedicare al proprio percorso.',price:15.00,symbol:'☥'},
 {id:6,name:'Kit rituale guidato',cat:'Rituali',desc:'Kit dimostrativo con strumenti e istruzioni per l’utilizzo autonomo.',price:29.00,symbol:'✦'},
 {id:7,name:'I Grimori della Mandragola — Vol. I',cat:'Libri',desc:'Opera originale in preparazione. Formato e contenuti da definire.',price:16.00,symbol:'✧'},
 {id:8,name:'Guida alle erbe e ai simboli',cat:'Libri',desc:'Esempio di pubblicazione digitale della Biblioteca della Mandragola.',price:11.00,symbol:'❧'}
];
let cart = [];
const euro = n => new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR'}).format(n);
function renderProducts(category='Tutti'){
 const grid=document.getElementById('product-grid');
 const list=category==='Tutti'?products:products.filter(p=>p.cat===category);
 grid.innerHTML=list.map(p=>`<article class="product"><div class="product-art" aria-hidden="true">${p.symbol}</div><small>${p.cat}</small><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="price">${euro(p.price)}</span><button class="add" data-add="${p.id}">Aggiungi +</button></div></article>`).join('');
}
function renderCart(){
 document.getElementById('cart-count').textContent=cart.reduce((n,x)=>n+x.qty,0);
 document.getElementById('cart-items').innerHTML=cart.length?cart.map(x=>`<div class="cart-line"><div><strong>${x.name}</strong><br><small>${x.qty} × ${euro(x.price)}</small></div><div><b>${euro(x.qty*x.price)}</b><br><button data-remove="${x.id}">Rimuovi</button></div></div>`).join(''):'<p class="empty">Il carrello è vuoto.</p>';
 document.getElementById('cart-total').textContent=euro(cart.reduce((n,x)=>n+x.price*x.qty,0));
}
function openCart(){document.getElementById('cart-drawer').classList.add('open');document.getElementById('overlay').classList.add('show')}
function closeCart(){document.getElementById('cart-drawer').classList.remove('open');document.getElementById('overlay').classList.remove('show')}
document.getElementById('filters').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(!b)return;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));renderProducts(b.dataset.category)});
document.getElementById('product-grid').addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;const p=products.find(x=>x.id===Number(b.dataset.add));const item=cart.find(x=>x.id===p.id);item?item.qty++:cart.push({...p,qty:1});renderCart();openCart()});
document.getElementById('cart-items').addEventListener('click',e=>{const b=e.target.closest('[data-remove]');if(!b)return;cart=cart.filter(x=>x.id!==Number(b.dataset.remove));renderCart()});
document.getElementById('cart-open').onclick=openCart;
document.getElementById('cart-close').onclick=closeCart;
document.getElementById('overlay').onclick=closeCart;
document.getElementById('menu-toggle').onclick=()=>document.getElementById('nav').classList.toggle('open');
document.querySelector('[data-library-filter]').onclick=()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.category==='Libri'));renderProducts('Libri')};
document.getElementById('year').textContent=new Date().getFullYear();
renderProducts();renderCart();
