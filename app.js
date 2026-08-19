const products=[
 {id:1,type:'all',badge:'Хит',name:'Дрель-шуруповерт бесщеточная',sku:'KDJZ2060i (TYPE AM)',spec:['18 В','60 Нм','2×2.0 А·ч'],price:15990,shape:'drill'},
 {id:2,type:'grinder',badge:'−12%',name:'УШМ аккумуляторная 125 мм',sku:'KDSM03-125 (TYPE EK)',spec:['18 В','8500 об/мин','125 мм'],price:19490,shape:'grinder'},
 {id:3,type:'hammer',badge:'Новинка',name:'Перфоратор бесщеточный SDS+',sku:'KDCZ04-28 (TYPE EM)',spec:['18 В','3.2 Дж','2×4.0 А·ч'],price:28990,shape:'hammer'},
 {id:4,type:'saw',badge:'Хит',name:'Пила дисковая аккумуляторная',sku:'KDMY02-185 (TYPE Z)',spec:['18 В','185 мм','5500 об/мин'],price:22490,shape:'saw'}
];
let cart=[{...products[0],qty:1},{...products[1],qty:1}];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function toolSvg(shape){const ids={drill:'drillIcon',grinder:'grinderIcon',hammer:'hammerIcon',saw:'sawIcon'};return `<svg viewBox="0 0 160 100"><use href="#${ids[shape]}"/><path class="accent" d="M50 56h38"/></svg>`}
function money(n){return n.toLocaleString('ru-RU')+' ₽'}
function renderProducts(list=products){$('#productGrid').innerHTML=list.map(p=>`<article class="product-card"><span class="badge">${p.badge}</span><div class="product-visual">${toolSvg(p.shape)}</div><div class="stock">В наличии</div><h3>${p.name}</h3><div class="sku">${p.sku}</div><div class="specs">${p.spec.map(x=>`<span>${x}</span>`).join('')}</div><div class="price-row"><strong>${money(p.price)}</strong><button class="add" data-id="${p.id}" aria-label="Добавить в корзину">+</button></div></article>`).join('');$$('.add').forEach(b=>b.onclick=()=>addToCart(+b.dataset.id))}
function addToCart(id){const found=cart.find(x=>x.id===id);found?found.qty++:cart.push({...products.find(x=>x.id===id),qty:1});updateCart();toast('Товар добавлен в корзину')}
function updateCart(){const qty=cart.reduce((a,x)=>a+x.qty,0),sum=cart.reduce((a,x)=>a+x.price*x.qty,0);$('#cartCount').textContent=qty;$('#drawerCount').textContent=`${qty} товара`;$('#subtotal').textContent=$('#total').textContent=money(sum);$('#cartItems').innerHTML=cart.map(x=>`<div class="cart-item"><div class="thumb">${x.shape.toUpperCase()}</div><div><h4>${x.name}</h4><small>${x.sku}</small><div class="qty"><button data-q="-1" data-id="${x.id}">−</button><span>${x.qty}</span><button data-q="1" data-id="${x.id}">+</button></div></div><div class="cart-price">${money(x.price*x.qty)}</div></div>`).join('');$$('[data-q]').forEach(b=>b.onclick=()=>{const x=cart.find(i=>i.id===+b.dataset.id);x.qty+=+b.dataset.q;if(x.qty<1)cart=cart.filter(i=>i.id!==x.id);updateCart()})}
function drawer(open=true){$('#drawer').classList.toggle('open',open);$('#backdrop').classList.toggle('open',open);document.body.style.overflow=open?'hidden':''}
function toast(text){$('#toastText').textContent=text;$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),2300)}
function setCheckout(mode){$$('[data-checkout]').forEach(x=>x.classList.toggle('active',x.dataset.checkout===mode));$('#businessFields').hidden=mode!=='business';$('#personFields').hidden=mode==='business';$('#checkoutSubmit').innerHTML=mode==='business'?'Сформировать счёт PDF <span>→</span>':'Перейти к оплате <span>→</span>'}
renderProducts();updateCart();
$('#cartBtn').onclick=()=>drawer();$('#closeDrawer').onclick=()=>drawer(false);$('#backdrop').onclick=()=>drawer(false);$('#invoiceCta').onclick=()=>{drawer();setCheckout('business')};
$$('[data-checkout]').forEach(b=>b.onclick=()=>setCheckout(b.dataset.checkout));$$('.buyer-card').forEach(b=>b.onclick=()=>{$$('.buyer-card').forEach(x=>x.classList.remove('active'));b.classList.add('active');drawer();setCheckout(b.dataset.mode)});
$$('.category').forEach(b=>b.onclick=()=>{$$('.category').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderProducts(b.dataset.filter==='all'?products:products.filter(p=>p.type===b.dataset.filter));$('#products').scrollIntoView()});
$('#search').oninput=e=>{const q=e.target.value.toLowerCase();renderProducts(products.filter(p=>(p.name+p.sku+p.type).toLowerCase().includes(q)))};
$('#catalogBtn').onclick=()=>$('#catalog').scrollIntoView();
$('#checkoutForm').onsubmit=e=>{e.preventDefault();const biz=!$('#businessFields').hidden;if(biz&&!/^\d{10}(\d{2})?$/.test($('#inn').value)){toast('Проверьте ИНН: нужно 10 или 12 цифр');$('#inn').focus();return}toast(biz?'Счёт сформирован и готов к скачиванию':'Переходим к безопасной оплате');setTimeout(()=>drawer(false),1400)};
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#search').focus()}if(e.key==='Escape')drawer(false)});
