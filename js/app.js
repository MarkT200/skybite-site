// SkyBite — app demo logic (client-side only, no backend / no real auth)

const DELIVERY_FEE = 149;
const DISCOUNT_RATE = 0.2;

let state = {
  cart: JSON.parse(localStorage.getItem('skybite_cart') || '{}'), // { dishId: qty }
  currentRestaurant: null,
  activeCategory: 'all',
  trackingTimer: null
};

// ---------- helpers ----------
function findDish(id){
  for(const r of RESTAURANTS){
    for(const g of r.menu){
      const d = g.items.find(i => i.id === id);
      if(d) return { dish: d, restaurant: r };
    }
  }
  return null;
}
function cartCount(){
  return Object.values(state.cart).reduce((a,b)=>a+b,0);
}
function cartSubtotal(){
  let sum = 0;
  for(const id in state.cart){
    const f = findDish(id);
    if(f) sum += f.dish.price * state.cart[id];
  }
  return sum;
}
function saveCart(){
  localStorage.setItem('skybite_cart', JSON.stringify(state.cart));
  renderCartBadges();
}
function money(n){ return `${n.toLocaleString('ru-RU')} ₽`; }

function showView(id){
  document.querySelectorAll('.app-view').forEach(v => v.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---------- catalog ----------
function renderChips(){
  const row = document.getElementById('chipRow');
  row.innerHTML = CATEGORIES.map(c =>
    `<button class="chip ${c.id === state.activeCategory ? 'active' : ''}" data-cat="${c.id}">${c.name}</button>`
  ).join('');
  row.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      state.activeCategory = chip.dataset.cat;
      renderChips();
      renderRestaurants();
    });
  });
}

function renderRestaurants(){
  const grid = document.getElementById('restaurantGrid');
  const q = (document.getElementById('searchInput').value || '').trim().toLowerCase();
  let list = RESTAURANTS.filter(r => state.activeCategory === 'all' || r.category === state.activeCategory);
  if(q){
    list = list.filter(r =>
      r.name.toLowerCase().includes(q) ||
      r.menu.some(g => g.items.some(i => i.name.toLowerCase().includes(q)))
    );
  }
  document.getElementById('restaurantCount').textContent = `${list.length} мест`;
  grid.innerHTML = list.map(r => `
    <div class="restaurant-card" data-id="${r.id}">
      <div class="thumb"><img src="${r.image}" alt="${r.name}"></div>
      <div class="info">
        <div class="name-row">
          <h3>${r.name}</h3>
          <span class="rating">★ ${r.rating}</span>
        </div>
        <div class="meta">${r.tag} · ${r.time}</div>
      </div>
    </div>
  `).join('') || `<p style="color:var(--ink-soft);font-size:14px;">Ничего не найдено</p>`;

  grid.querySelectorAll('.restaurant-card').forEach(card => {
    card.addEventListener('click', () => openRestaurant(card.dataset.id));
  });
}

// ---------- restaurant detail ----------
function openRestaurant(id){
  const r = RESTAURANTS.find(x => x.id === id);
  if(!r) return;
  state.currentRestaurant = r;
  document.getElementById('restHeroImg').src = r.image;
  document.getElementById('restHeroImg').alt = r.name;
  document.getElementById('restName').textContent = r.name;
  document.getElementById('restMeta').textContent = `${r.tag} · ★ ${r.rating} · ${r.time}`;

  const container = document.getElementById('menuContainer');
  container.innerHTML = r.menu.map(group => `
    <div class="menu-category">
      <h3>${group.group}</h3>
      <div class="dish-grid">
        ${group.items.map(dish => `
          <div class="dish-card" data-id="${dish.id}">
            <div class="thumb"><img src="${dish.img}" alt="${dish.name}"></div>
            <div class="body">
              <h4>${dish.name}</h4>
              <p class="desc">${dish.desc}</p>
              <div class="row">
                <span class="price">${money(dish.price)}</span>
                <div class="dish-controls" data-id="${dish.id}"></div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  r.menu.forEach(g => g.items.forEach(d => renderDishControls(d.id)));
  showView('view-restaurant');
}

function renderDishControls(dishId){
  const el = document.querySelector(`.dish-controls[data-id="${dishId}"]`);
  if(!el) return;
  const qty = state.cart[dishId] || 0;
  if(qty === 0){
    el.innerHTML = `<button class="add-btn">Добавить</button>`;
    el.querySelector('.add-btn').addEventListener('click', () => changeQty(dishId, 1));
  } else {
    el.innerHTML = `
      <div class="qty-stepper">
        <button data-act="minus">−</button>
        <span>${qty}</span>
        <button data-act="plus">+</button>
      </div>`;
    el.querySelector('[data-act="minus"]').addEventListener('click', () => changeQty(dishId, -1));
    el.querySelector('[data-act="plus"]').addEventListener('click', () => changeQty(dishId, 1));
  }
}

function changeQty(dishId, delta){
  const next = (state.cart[dishId] || 0) + delta;
  if(next <= 0){ delete state.cart[dishId]; }
  else { state.cart[dishId] = next; }
  saveCart();
  renderDishControls(dishId);
  renderCartDrawer();
}

// ---------- cart badges / floating bar ----------
function renderCartBadges(){
  const count = cartCount();
  const badge = document.getElementById('cartBadge');
  badge.textContent = count;
  badge.style.display = count > 0 ? 'flex' : 'none';

  const bar = document.getElementById('floatingCartBar');
  document.getElementById('fcCount').textContent = count;
  document.getElementById('fcPrice').textContent = money(cartSubtotal());
  bar.classList.toggle('show', count > 0 && !document.getElementById('cartDrawer').classList.contains('open'));
}

// ---------- cart drawer ----------
function renderCartDrawer(){
  const list = document.getElementById('cartItemsList');
  const ids = Object.keys(state.cart);
  if(ids.length === 0){
    list.innerHTML = `<div class="cart-empty">Корзина пуста.<br>Выберите блюда из ресторана.</div>`;
  } else {
    list.innerHTML = ids.map(id => {
      const f = findDish(id);
      if(!f) return '';
      const qty = state.cart[id];
      return `
        <div class="cart-item">
          <div class="thumb"><img src="${f.dish.img}" alt="${f.dish.name}"></div>
          <div class="body">
            <h4>${f.dish.name}</h4>
            <div class="price">${qty} × ${money(f.dish.price)}</div>
          </div>
          <div class="qty-stepper">
            <button data-act="minus" data-id="${id}">−</button>
            <span>${qty}</span>
            <button data-act="plus" data-id="${id}">+</button>
          </div>
        </div>`;
    }).join('');

    list.querySelectorAll('[data-act]').forEach(btn => {
      btn.addEventListener('click', () => {
        changeQty(btn.dataset.id, btn.dataset.act === 'plus' ? 1 : -1);
        renderCartDrawer();
      });
    });
  }
  const subtotal = cartSubtotal();
  document.getElementById('cartSubtotal').textContent = money(subtotal);
  document.getElementById('cartTotal').textContent = money(subtotal > 0 ? subtotal + DELIVERY_FEE : 0);
  renderCartBadges();
}

function openCart(){
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
  document.getElementById('floatingCartBar').classList.remove('show');
  renderCartDrawer();
}
function closeCart(){
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
  renderCartBadges();
}

// ---------- checkout ----------
function openCheckout(){
  if(cartCount() === 0) return;
  closeCart();
  const list = document.getElementById('checkoutItemsList');
  list.innerHTML = Object.keys(state.cart).map(id => {
    const f = findDish(id);
    const qty = state.cart[id];
    return `<div class="checkout-summary-line"><span>${f.dish.name} × ${qty}</span><span>${money(f.dish.price * qty)}</span></div>`;
  }).join('');

  const subtotal = cartSubtotal();
  const discount = Math.round(subtotal * DISCOUNT_RATE);
  const total = subtotal - discount + DELIVERY_FEE;

  document.getElementById('sumSubtotal').textContent = money(subtotal);
  document.getElementById('sumDelivery').textContent = money(DELIVERY_FEE);
  document.getElementById('sumDiscount').textContent = `− ${money(discount)}`;
  document.getElementById('sumTotal').textContent = money(total);

  showView('view-checkout');
}

function placeOrder(){
  state.cart = {};
  saveCart();
  startTracking();
  showView('view-tracking');
}

// ---------- tracking simulation ----------
function startTracking(){
  clearInterval(state.trackingTimer);
  const drone = document.getElementById('trackingDrone');
  const eta = document.getElementById('trackingEta');
  const status = document.getElementById('trackingStatus');
  const steps = document.querySelectorAll('.tracking-step');
  const newOrderBtn = document.getElementById('newOrderBtn');

  newOrderBtn.style.display = 'none';
  steps.forEach((s,i) => { s.classList.toggle('done', i===0); s.classList.toggle('active', i===1); });
  drone.style.left = '12%';

  const totalSeconds = 45; // compressed demo of "15 минут"
  let elapsed = 0;

  const setStage = (stageIndex) => {
    steps.forEach((s,i) => {
      s.classList.toggle('done', i < stageIndex);
      s.classList.toggle('active', i === stageIndex);
    });
  };

  state.trackingTimer = setInterval(() => {
    elapsed += 1;
    const pct = elapsed / totalSeconds;
    const remaining = Math.max(0, totalSeconds - elapsed);
    const mm = String(Math.floor(remaining / 60)).padStart(2,'0');
    const ss = String(remaining % 60).padStart(2,'0');
    eta.textContent = `${mm}:${ss}`;

    if(pct < 0.25){
      setStage(1); status.textContent = 'Ресторан готовит ваш заказ';
    } else if(pct < 0.9){
      setStage(2); status.textContent = 'Дрон летит к вам';
      const left = 12 + (pct - 0.25) / 0.65 * 76;
      drone.style.left = `${Math.min(left, 88)}%`;
    } else if(pct < 1){
      setStage(2);
      drone.style.left = '88%';
    } else {
      setStage(3);
      status.textContent = 'Заказ доставлен!';
      eta.textContent = '00:00';
      newOrderBtn.style.display = 'inline-flex';
      clearInterval(state.trackingTimer);
    }
  }, 1000);
}

// ---------- init ----------
document.addEventListener('DOMContentLoaded', () => {
  renderChips();
  renderRestaurants();
  renderCartBadges();

  document.getElementById('searchInput').addEventListener('input', renderRestaurants);
  document.getElementById('backToCatalog').addEventListener('click', () => showView('view-catalog'));
  document.getElementById('backToCatalogFromCheckout').addEventListener('click', () => showView('view-catalog'));

  document.getElementById('cartOpenBtn').addEventListener('click', openCart);
  document.getElementById('cartCloseBtn').addEventListener('click', closeCart);
  document.getElementById('cartOverlay').addEventListener('click', closeCart);
  document.getElementById('floatingCartBar').addEventListener('click', openCart);
  document.getElementById('goToCheckoutBtn').addEventListener('click', openCheckout);
  document.getElementById('placeOrderBtn').addEventListener('click', placeOrder);
  document.getElementById('newOrderBtn').addEventListener('click', () => showView('view-catalog'));

  document.getElementById('addressPill').addEventListener('click', () => {
    const val = prompt('Введите адрес доставки:', document.getElementById('addressText').textContent);
    if(val){
      document.getElementById('addressText').textContent = val;
      document.getElementById('checkoutAddress').value = val;
    }
  });
});
