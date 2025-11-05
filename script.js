/* ----- Data ----- */
const products = [
  { id:1, title:"Fresh Apples", price:2.99, img:"https://cdn.pixabay.com/photo/2018/12/07/01/53/fruit-3860991_1280.jpg", desc:"Crisp, juicy apples from local orchards."},
  { id:2, title:"Organic Bananas", price:1.79, img:"https://cdn.pixabay.com/photo/2015/03/30/12/43/bananas-698608_1280.jpg", desc:"Sweet, ripe organic bananas."},
  { id:3, title:"Sourdough Bread", price:3.50, img:"https://cdn.pixabay.com/photo/2025/10/01/01/13/sourdough-9865309_1280.jpg", desc:"Handmade sourdough — crusty outside, soft inside."},
  { id:4, title:"Free-range Eggs (6)", price:2.99, img:"https://cdn.pixabay.com/photo/2020/08/01/18/15/eggs-5455962_1280.jpg", desc:"Free-range eggs from trusted farms."},
  { id:5, title:"Greek Yogurt 500g", price:3.99, img:"https://cdn.pixabay.com/photo/2016/06/07/17/15/yogurt-1442034_1280.jpg", desc:"Creamy, protein-rich Greek yogurt."},
  { id:6, title:"Tomatoes (kg)", price:1.69, img:"https://cdn.pixabay.com/photo/2022/09/05/09/50/tomatoes-7433786_1280.jpg", desc:"Juicy tomatoes, ideal for salads."},
  { id:7, title:"Potatoes (kg)", price:1.29, img:"https://cdn.pixabay.com/photo/2021/10/18/09/30/vegetable-6720516_1280.jpg", desc:"Classic potatoes — versatile & filling."},
  { id:8, title:"Basmati Rice 1kg", price:5.99, img:"https://cdn.pixabay.com/photo/2014/10/22/18/43/rice-498688_1280.jpg", desc:"Long-grain fragrant basmati rice."},
  { id:9, title:"Olive Oil 500ml", price:7.49, img:"https://cdn.pixabay.com/photo/2016/11/29/04/06/olive-oil-1867229_1280.jpg", desc:"Extra virgin olive oil, robust flavor."},
  { id:10, title:"Orange Juice 1L", price:2.99, img:"https://cdn.pixabay.com/photo/2020/10/14/19/48/oranges-5655291_1280.jpg", desc:"Freshly squeezed orange juice."},
  { id:11, title:"Whole Milk 1L", price:1.89, img:"https://cdn.pixabay.com/photo/2017/09/22/21/35/milk-2777165_1280.jpg", desc:"Local farm whole milk."},
  { id:12, title:"Cheddar Cheese 200g", price:4.29, img:"https://cdn.pixabay.com/photo/2010/12/16/12/09/keens-cheddar-3514_1280.jpg", desc:"Mature cheddar — rich & savory."},
  { id:13, title:"Chicken Breast 1kg", price:8.99, img:"https://cdn.pixabay.com/photo/2014/03/05/01/20/chicken-breast-279849_1280.jpg", desc:"Fresh boneless chicken — ready to cook."},
  { id:14, title:"Pasta 500g", price:1.49, img:"https://cdn.pixabay.com/photo/2017/09/09/21/55/noodles-2733636_1280.jpg", desc:"Premium durum wheat pasta."},
  { id:15, title:"Coffee Beans 500g", price:9.99, img:"https://cdn.pixabay.com/photo/2021/01/30/09/59/coffee-5963334_1280.jpg", desc:"Single-origin roasted coffee beans."},
  { id:16, title:"Honey 250g", price:5.49, img:"https://cdn.pixabay.com/photo/2017/01/06/17/49/honey-1958464_1280.jpg", desc:"Pure local honey, raw & natural."}
];

/* ---- DOM references ---- */
const productGrid = document.getElementById('productGrid');
const detailDrawer = document.getElementById('detailDrawer');
const detailImage = document.getElementById('detailImage');
const detailTitle = document.getElementById('detailTitle');
const detailDesc = document.getElementById('detailDesc');
const detailPrice = document.getElementById('detailPrice');
const qtyInput = document.getElementById('qtyInput');
const qtyMinus = document.getElementById('qtyMinus');
const qtyPlus = document.getElementById('qtyPlus');
const addToCartBtn = document.getElementById('addToCartBtn');
const buyNowBtn = document.getElementById('buyNowBtn');
const drawerClose = document.getElementById('drawerClose');

const cartButton = document.getElementById('cartButton');
const cartBadge = document.getElementById('cartBadge');
const cartModal = document.getElementById('cartModal');
const cartList = document.getElementById('cartList');
const subtotalEl = document.getElementById('subtotal');
const deliveryEl = document.getElementById('delivery');
const grandTotalEl = document.getElementById('grandTotal');
const closeCart = document.getElementById('closeCart');
const clearCartBtn = document.getElementById('clearCart');
const checkoutBtn = document.getElementById('checkoutBtn');
const toast = document.getElementById('toast');
const searchInput = document.getElementById('search');
const shopFresh = document.getElementById('shopFresh');

let currentProduct = null;

/* Cart state */
let cart = JSON.parse(localStorage.getItem('gg_cart')) || [];

/* Utilities */
const formatEUR = v => '€' + v.toFixed(2);
function persist(){ localStorage.setItem('gg_cart', JSON.stringify(cart)); updateCartUI(); }

/* Render products */
function renderProducts(list = products){
  productGrid.innerHTML = '';
  list.forEach(p=>{
    const el = document.createElement('div');
    el.className = 'card';
    el.innerHTML = `
      <img loading="lazy" src="${p.img}" alt="${p.title}" />
      <div>
        <div class="meta">
          <h4>${p.title}</h4>
          <div class="price">${formatEUR(p.price)}</div>
        </div>
        <div class="desc">${p.desc}</div>
        <div class="card-actions">
          <button class="btn ghost view" data-id="${p.id}">View</button>
          <button class="btn primary add" data-id="${p.id}">Add</button>
        </div>
      </div>
    `;
    productGrid.appendChild(el);
  });
}

/* Open drawer */
function openDrawer(id){
  const p = products.find(x=>x.id===id);
  if(!p) return;
  currentProduct = p;
  detailImage.src = p.img;
  detailTitle.textContent = p.title;
  detailDesc.textContent = p.desc;
  detailPrice.textContent = formatEUR(p.price);
  qtyInput.value = 1;
  detailDrawer.classList.add('open');
  detailDrawer.setAttribute('aria-hidden','false');
}

/* Drawer controls */
drawerClose.addEventListener('click', ()=> { detailDrawer.classList.remove('open'); detailDrawer.setAttribute('aria-hidden','true'); });
qtyMinus.addEventListener('click', ()=> { qtyInput.value = Math.max(1, Number(qtyInput.value)-1); });
qtyPlus.addEventListener('click', ()=> { qtyInput.value = Number(qtyInput.value)+1; });

/* Add to cart from drawer */
addToCartBtn.addEventListener('click', ()=>{
  if(!currentProduct) return;
  const qty = Math.max(1, Number(qtyInput.value));
  addToCart(currentProduct, qty);
  showToast(`${currentProduct.title} added (${qty})`);
  detailDrawer.classList.remove('open');
});

/* Buy now */
buyNowBtn.addEventListener('click', ()=>{
  addToCartBtn.click();
  openCart();
});

/* Product card actions */
productGrid.addEventListener('click', e=>{
  const btn = e.target.closest('button');
  if(!btn) return;
  const id = Number(btn.dataset.id);
  if(btn.classList.contains('view')) openDrawer(id);
  if(btn.classList.contains('add')) {
    const p = products.find(x=>x.id===id);
    addToCart(p,1);
    showToast(`${p.title} added`);
  }
});

/* Add to cart */
function addToCart(product, qty=1){
  const existing = cart.find(i=>i.id===product.id);
  if(existing) existing.qty += qty;
  else cart.push({ ...product, qty });
  persist();
}

/* Update cart UI */
function updateCartUI(){
  cartBadge.textContent = cart.reduce((s,i)=>s+i.qty,0) || 0;
  cartList.innerHTML = '';
  let subtotal = 0;
  cart.forEach(item=>{
    subtotal += item.price * item.qty;
    const row = document.createElement('div');
    row.className = 'item';
    row.innerHTML = `
      <img src="${item.img}" alt="${item.title}" />
      <div class="meta">
        <h4>${item.title}</h4>
        <div class="muted">${formatEUR(item.price)} × ${item.qty}</div>
        <div class="qty-row">
          <button class="small" data-action="dec" data-id="${item.id}">−</button>
          <span style="min-width:28px;text-align:center">${item.qty}</span>
          <button class="small" data-action="inc" data-id="${item.id}">+</button>
          <button style="margin-left:12px;color:#f03" class="small" data-action="rm" data-id="${item.id}">Remove</button>
        </div>
      </div>
    `;
    cartList.appendChild(row);
  });

  const delivery = subtotal >= 50 && subtotal>0 ? 0 : (subtotal>0 ? 4.99 : 0);
  const grand = subtotal + delivery;

  subtotalEl.textContent = formatEUR(subtotal);
  deliveryEl.textContent = formatEUR(delivery);
  grandTotalEl.textContent = formatEUR(grand);
  saveToStorage();
}

/* Cart list controls */
cartList.addEventListener('click', e=>{
  const btn = e.target.closest('button');
  if(!btn) return;
  const id = Number(btn.dataset.id);
  const action = btn.dataset.action;
  if(action==='dec') {
    const it = cart.find(i=>i.id===id);
    if(it){ it.qty = Math.max(1, it.qty-1); persist(); }
  } else if(action==='inc') {
    const it = cart.find(i=>i.id===id);
    if(it){ it.qty++; persist(); }
  } else if(action==='rm') {
    cart = cart.filter(i=>i.id!==id); persist();
  }
});

/* Persist */
function saveToStorage(){ localStorage.setItem('gg_cart', JSON.stringify(cart)); }
function loadFromStorage(){ cart = JSON.parse(localStorage.getItem('gg_cart')) || []; updateCartUI(); }

/* Cart modal */
function openCart(){ cartModal.classList.add('open'); cartModal.setAttribute('aria-hidden','false'); updateCartUI(); }
function closeCartModal(){ cartModal.classList.remove('open'); cartModal.setAttribute('aria-hidden','true'); }
cartButton.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartModal);
clearCartBtn.addEventListener('click', ()=>{ cart = []; persist(); showToast('Cart cleared'); });
checkoutBtn.addEventListener('click', ()=>{
  if(cart.length===0){ showToast('Cart is empty'); return; }
  showToast('Checkout simulated — thank you!');
  cart = []; persist(); closeCartModal();
});

/* Toast */
let toastTimer;
function showToast(text, ms=2000){
  toast.textContent = text;
  toast.style.display='block';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>{ toast.style.display='none'; }, ms);
}

/* Search / Filter */
searchInput.addEventListener('input', (e)=>{
  const q = e.target.value.trim().toLowerCase();
  const filtered = products.filter(p => p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
  renderProducts(filtered);
});

/* Smooth nav & shop fresh behaviour */
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(a=>{
  a.addEventListener('click', (ev)=>{
    ev.preventDefault();
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if(target){
      target.scrollIntoView({behavior:'smooth', block:'start'});
      // small fade-in highlight
      target.animate([{opacity:0.85},{opacity:1}],{duration:420,easing:'ease-out'});
    }
  });
});
shopFresh.addEventListener('click', (ev)=>{
  ev.preventDefault();
  document.getElementById('products').scrollIntoView({behavior:'smooth', block:'start'});
});

/* Save + update */
function persist(){ saveToStorage(); updateCartUI(); }

/* Init */
renderProducts();
loadFromStorage();

/* Close drawer when clicking outside */
document.addEventListener('click', (e)=>{
  if(detailDrawer.classList.contains('open')){
    if(!detailDrawer.contains(e.target) && !e.target.closest('.view')) {
      detailDrawer.classList.remove('open');
      detailDrawer.setAttribute('aria-hidden','true');
    }
  }
});

/* Accessibility: contact form show toast */
document.getElementById('contactForm').addEventListener('submit', e=>{
  e.preventDefault();
  showToast('Message sent — we will contact you shortly!');
  e.target.reset();
});
document.getElementById('callBtn').addEventListener('click', ()=>{
  showToast('Call request sent — we will call you soon.');
});
