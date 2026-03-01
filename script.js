const foods = [
  { name:'Chicken Biryani', emoji:'🍛', resto:'Student Biryani', price:450, cal:520, time:30, rating:4.9, reviews:'3.2k', cat:'biryani', badge:'Best Seller', badgeClass:'gold' },
  { name:'Seekh Kebab', emoji:'🍖', resto:'Bundu Khan', price:380, cal:410, time:20, rating:4.8, reviews:'2.8k', cat:'bbq', badge:'Popular', badgeClass:'' },
  { name:'Halwa Puri', emoji:'🫓', resto:'Café Naan', price:280, cal:480, time:15, rating:4.7, reviews:'1.9k', cat:'breakfast', badge:'Trending', badgeClass:'' },
  { name:'Beef Nihari', emoji:'🥩', resto:'Waris Nihari', price:550, cal:600, time:40, rating:4.9, reviews:'4.1k', cat:'bbq', badge:'Best Seller', badgeClass:'gold' },
  { name:'Zinger Burger', emoji:'🍔', resto:'KFC Pakistan', price:320, cal:350, time:25, rating:4.6, reviews:'5.0k', cat:'burger', badge:'', badgeClass:'' },
  { name:'Chapli Kabab', emoji:'🫔', resto:'Peshawari Hut', price:420, cal:390, time:20, rating:4.8, reviews:'3.5k', cat:'bbq', badge:'Trending', badgeClass:'' },
  { name:'Gulab Jamun', emoji:'🍮', resto:'Mithai Palace', price:180, cal:280, time:10, rating:4.7, reviews:'2.1k', cat:'mithai', badge:'', badgeClass:'' },
  { name:'Mango Lassi', emoji:'🥤', resto:'Lassi Corner', price:150, cal:180, time:5, rating:4.8, reviews:'1.5k', cat:'drinks', badge:'Summer Hit', badgeClass:'' },
  { name:'Mutton Karahi', emoji:'🍲', resto:'Charsi Tikka', price:900, cal:720, time:45, rating:4.9, reviews:'3.8k', cat:'bbq', badge:'Premium', badgeClass:'gold' },
  { name:'Aalo Paratha', emoji:'🫓', resto:'Desi Dhaba', price:120, cal:320, time:12, rating:4.6, reviews:'1.2k', cat:'breakfast', badge:'', badgeClass:'' },
  { name:'Hyderabadi Biryani', emoji:'🍛', resto:'Hyderabad House', price:480, cal:560, time:35, rating:4.7, reviews:'2.6k', cat:'biryani', badge:'', badgeClass:'' },
  { name:'Smash Burger', emoji:'🍔', resto:'Smash Bros PK', price:490, cal:520, time:30, rating:4.8, reviews:'2.9k', cat:'burger', badge:'New', badgeClass:'' },
];

function renderGrid(cat) {
  const filtered = cat === 'all' ? foods : foods.filter(f => f.cat === cat);
  document.getElementById('resultCount').textContent = `Showing ${filtered.length} items`;
  document.getElementById('foodGrid').innerHTML = filtered.map((f,i) => `
    <div class="col-xl-3 col-lg-4 col-md-6 fade-up" style="transition-delay:${i*0.05}s">
      <div class="food-card" onclick="window.location.href='detail.html'">
        <div class="food-img">
          ${f.badge ? `<div class="food-badge ${f.badgeClass}">${f.badge}</div>` : ''}
          <span>${f.emoji}</span>
        </div>
        <div class="food-body">
          <div class="food-name">${f.name}</div>
          <div class="food-resto"><i class="fas fa-store"></i> ${f.resto}</div>
          <div class="food-meta">
            <span class="meta-tag">🔥 ${f.cal} cal</span>
            <span class="meta-tag">⏱ ${f.time} min</span>
            <span class="meta-tag">⭐ ${f.rating}</span>
          </div>
          <div class="food-footer">
            <div class="food-price">Rs. ${f.price} <small>/serving</small></div>
            <button class="add-btn" onclick="event.stopPropagation(); addCart('${f.name}',${f.price},'${f.emoji}','${f.resto}')">+</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
  setTimeout(() => document.querySelectorAll('#foodGrid .fade-up').forEach(el => el.classList.add('visible')), 60);
}

function filterCat(el, cat) {
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  const labels = {all:'(All)',bbq:'(BBQ)',biryani:'(Biryani)',breakfast:'(Breakfast)',burger:'(Burgers)',mithai:'(Mithai)',drinks:'(Drinks)'};
  document.getElementById('catLabel').textContent = labels[cat];
  renderGrid(cat);
}

function addCart(name, price, emoji, resto) {
  let cart = JSON.parse(localStorage.getItem('kg_cart') || '[]');
  const ex = cart.find(i => i.name === name);
  if (ex) ex.qty++; else cart.push({name, price, emoji, resto, qty:1});
  localStorage.setItem('kg_cart', JSON.stringify(cart));
  updateBadge();
  showToast(`✓ ${name} added to cart!`);
}

function updateBadge() {
  const cart = JSON.parse(localStorage.getItem('kg_cart') || '[]');
  document.getElementById('cartCount').textContent = cart.reduce((s,i) => s+i.qty, 0);
}

function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'custom-toast';
  t.innerHTML = `<i class="fas fa-check-circle"></i> ${msg}`;
  document.getElementById('toastCont').appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

const obs = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); }), {threshold:0.1});
document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));

renderGrid('all');
updateBadge();

             // detail
             let qty = 1, basePrice = 450, extras = 120;

function changeQty(d) { qty = Math.max(1, qty+d); document.getElementById('qtyVal').textContent = qty; updateTotal(); }
function selectSize(el, p) {
  document.querySelectorAll('.size-opt').forEach(b=>b.classList.remove('active'));
  el.classList.add('active'); basePrice = p; updateTotal();
}
function toggleExtra(el, cost) {
  el.classList.toggle('selected');
  const ch = el.querySelector('.extra-check');
  if (el.classList.contains('selected')) { ch.textContent = '✓'; } else { ch.textContent = ''; }
  calcExtras(); updateTotal();
}
function calcExtras() {
  extras = 0;
  const costs = [120,40,50,0];
  document.querySelectorAll('.extra-item').forEach((el,i) => { if(el.classList.contains('selected')) extras += costs[i]; });
}
function updateTotal() { document.getElementById('cartTotal').textContent = 'Rs. ' + ((basePrice+extras)*qty); }
function toggleWish() {
  const ic = document.getElementById('wishIcon');
  const btn = document.getElementById('wishBtn');
  ic.className = ic.className.includes('far') ? 'fas fa-heart' : 'far fa-heart';
  btn.classList.toggle('active', ic.className.includes('fas'));
}
function addAndGo() {
  let cart = JSON.parse(localStorage.getItem('kg_cart')||'[]');
  const ex = cart.find(i=>i.name==='Chicken Biryani');
  if(ex) ex.qty+=qty; else cart.push({name:'Chicken Biryani',price:basePrice+extras,emoji:'🍛',resto:'Student Biryani',qty});
  localStorage.setItem('kg_cart', JSON.stringify(cart));
  window.location.href='cart.html';
}
function quickAdd(name,price,emoji,resto) {
  let cart = JSON.parse(localStorage.getItem('kg_cart')||'[]');
  const ex = cart.find(i=>i.name===name);
  if(ex) ex.qty++; else cart.push({name,price,emoji,resto,qty:1});
  localStorage.setItem('kg_cart', JSON.stringify(cart));
  updateBadge();
  showToast(`✓ ${name} added!`);
}
function updateBadge() {
  const cart = JSON.parse(localStorage.getItem('kg_cart')||'[]');
  document.getElementById('cartCount').textContent = cart.reduce((s,i)=>s+i.qty,0);
}
function showToast(msg) {
  const t = document.createElement('div'); t.className='custom-toast';
  t.innerHTML=`<i class="fas fa-check-circle"></i> ${msg}`;
  document.getElementById('toastCont').appendChild(t);
  setTimeout(()=>t.remove(),3000);
}
updateTotal(); updateBadge();


          // cart

          const defaultCart = [
  {name:'Chicken Biryani', emoji:'🍛', resto:'Student Biryani', price:450, qty:1},
  {name:'Seekh Kebab', emoji:'🍖', resto:'Bundu Khan', price:380, qty:1},
  {name:'Zinger Burger', emoji:'🍔', resto:'KFC Pakistan', price:320, qty:1},
];

let discount = 0;
let promoApplied = false;

function getCart() {
  const stored = localStorage.getItem('kg_cart');
  if (stored) { const c = JSON.parse(stored); if (c.length) return c; }
  return JSON.parse(JSON.stringify(defaultCart));
}
function saveCart(cart) { localStorage.setItem('kg_cart', JSON.stringify(cart)); }

function calcSubtotal(cart) { return cart.reduce((s,i) => s + i.price*i.qty, 0); }

function renderCart() {
  const cart = getCart();
  const col = document.getElementById('cartItemsCol');
  const summaryBody = document.getElementById('summaryBody');

  if (!cart.length) {
    col.innerHTML = `<div class="empty-state"><div class="empty-icon">🛒</div><div class="empty-title">Your cart is empty</div><div class="empty-desc">Looks like you haven't added any delicious Pakistani food yet!</div><a href="index.html" class="empty-cta"><i class="fas fa-utensils me-2"></i>Browse Menu</a></div>`;
    summaryBody.innerHTML = '<div style="text-align:center;padding:20px;color:var(--muted)">No items in cart</div>';
    document.getElementById('checkoutTotal').textContent = 'Rs. 0';
    return;
  }

  const subtotal = calcSubtotal(cart);
  const delivery = subtotal >= 600 ? 0 : 80;
  const discountAmt = promoApplied ? Math.round(subtotal * discount) : 0;
  const total = subtotal + delivery - discountAmt;

  // Delivery progress bar
  let deliveryHtml = '';
  if (delivery === 0) {
    deliveryHtml = `<div class="delivery-bar"><i class="fas fa-truck-fast"></i><div>🎉 You got <span>FREE delivery!</span> (Orders above Rs. 600)</div></div>`;
  } else {
    const need = 600 - subtotal;
    deliveryHtml = `<div class="delivery-bar"><i class="fas fa-truck"></i><div>Add <span>Rs. ${need} more</span> for free delivery</div></div>`;
  }

  col.innerHTML = deliveryHtml + cart.map((item,i) => `
    <div class="cart-item-card">
      <div class="ci-emoji">${item.emoji || '🍽️'}</div>
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-resto"><i class="fas fa-store"></i> ${item.resto || 'KhaanaGhar'}</div>
        <div class="ci-price-unit">Rs. ${item.price} per serving</div>
      </div>
      <div class="ci-right">
        <div class="ci-line-total">Rs. ${item.price * item.qty}</div>
        <div class="ci-controls">
          <button class="ctrl minus" onclick="updateQty(${i},-1)">−</button>
          <span class="ctrl-qty">${item.qty}</span>
          <button class="ctrl plus" onclick="updateQty(${i},1)">+</button>
          <button class="remove-btn" onclick="removeItem(${i})" title="Remove"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    </div>
  `).join('');

  summaryBody.innerHTML = `
    <div class="summary-row"><span class="s-label">Subtotal (${cart.reduce((s,i)=>s+i.qty,0)} items)</span><span class="s-val">Rs. ${subtotal}</span></div>
    <div class="summary-row"><span class="s-label">Delivery Fee</span><span class="s-val ${delivery===0?'free':''}">${delivery===0?'FREE 🎉':'Rs. '+delivery}</span></div>
    ${promoApplied ? `<div class="summary-row"><span class="s-label">Promo Discount</span><span class="s-val discount">−Rs. ${discountAmt}</span></div>` : ''}
    <div class="total-row"><span class="total-label">Total to Pay</span><span class="total-val">Rs. ${total}</span></div>
  `;

  document.getElementById('checkoutTotal').textContent = 'Rs. ' + total;
  updateBadge();
}

function updateQty(idx, delta) {
  let cart = getCart();
  cart[idx].qty = Math.max(1, cart[idx].qty + delta);
  saveCart(cart);
  renderCart();
}

function removeItem(idx) {
  let cart = getCart();
  const name = cart[idx].name;
  cart.splice(idx,1);
  saveCart(cart);
  renderCart();
  showToast(`✗ ${name} removed`);
}

function applyPromo() {
  if (promoApplied) return;
  const code = document.getElementById('promoInput').value.toUpperCase().trim();
  if (code === 'EID30') { discount = 0.30; promoApplied = true; }
  else if (code === 'KARACHI10') { discount = 0.10; promoApplied = true; }
  else { showToast('❌ Invalid promo code!'); return; }
  const btn = document.querySelector('.promo-apply');
  btn.textContent = '✓ Applied'; btn.style.background = '#4a6741'; btn.disabled = true;
  renderCart();
  showToast(`✓ Promo code applied!`);
}

function placeOrder() {
  const cart = getCart();
  if (!cart.length) return;
  document.getElementById('successModal').classList.add('show');
  localStorage.removeItem('kg_cart');
}

function goHome() { window.location.href = 'index.html'; }

function updateBadge() {
  const cart = JSON.parse(localStorage.getItem('kg_cart') || '[]');
  document.getElementById('cartCount').textContent = cart.reduce((s,i)=>s+i.qty,0);
}

function showToast(msg) {
  const t = document.createElement('div'); t.className = 'custom-toast';
  t.innerHTML = `<i class="fas fa-check-circle"></i> ${msg}`;
  document.getElementById('toastCont').appendChild(t);
  setTimeout(()=>t.remove(),3000);
}

renderCart();