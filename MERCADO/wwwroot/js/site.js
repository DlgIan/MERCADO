const products = [
  { id: 1, name: 'Manzanas rojas', category: 'Frutas y verduras', icon: '', price: 2.49, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500&q=80' },
  { id: 2, name: 'Plátanos', category: 'Frutas y verduras', icon: '', price: 1.69, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&q=80' },
  { id: 3, name: 'Aguacates', category: 'Frutas y verduras', icon: '', price: 3.99, image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500&q=80' },
  { id: 4, name: 'Tomates rama', category: 'Frutas y verduras', icon: '', price: 2.29, image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500&q=80' },
  { id: 5, name: 'Leche entera', category: 'Lácteos', icon: '', price: 1.25, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&q=80' },
  { id: 6, name: 'Yogur natural', category: 'Lácteos', icon: '', price: 2.10, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&q=80' },
  { id: 7, name: 'Queso curado', category: 'Lácteos', icon: '', price: 5.85, image: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=500&q=80' },
  { id: 8, name: 'Huevos camperos', category: 'Lácteos', icon: '', price: 2.75, image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=500&q=80' },
  { id: 9, name: 'Pan rústico', category: 'Panadería', icon: '', price: 1.95, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80' },
  { id: 10, name: 'Croissant de mantequilla', category: 'Panadería', icon: '', price: 1.45, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=80' },
  { id: 11, name: 'Pan de molde', category: 'Panadería', icon: '', price: 1.80, image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=500&q=80' },
  { id: 12, name: 'Galletas de avena', category: 'Panadería', icon: '', price: 2.35, image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&q=80' },
  { id: 13, name: 'Arroz redondo', category: 'Despensa', icon: '', price: 1.55, image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=500&q=80' },
  { id: 14, name: 'Pasta integral', category: 'Despensa', icon: '', price: 1.35, image: 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=500&q=80' },
  { id: 15, name: 'Aceite de oliva', category: 'Despensa', icon: '', price: 7.25, image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&q=80' },
  { id: 16, name: 'Miel de flores', category: 'Despensa', icon: '', price: 4.60, image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=500&q=80' },
  { id: 17, name: 'Agua mineral', category: 'Bebidas', icon: '', price: 2.40, image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&q=80' },
  { id: 18, name: 'Zumo de naranja', category: 'Bebidas', icon: '', price: 2.85, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&q=80' },
  { id: 19, name: 'Café molido', category: 'Bebidas', icon: '', price: 4.95, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&q=80' },
  { id: 20, name: 'Té verde', category: 'Bebidas', icon: '', price: 3.50, image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?w=500&q=80' }
];

const state = { category: 'Todos', cart: {}, streak: 0 };
const categories = ['Todos', ...new Set(products.map(product => product.category))];
const money = value => `${value.toFixed(2).replace('.', ',')} €`;
const $ = selector => document.querySelector(selector);

function renderCategories() {
  $('#category-tabs').innerHTML = categories.map(category => `<button class="${category === state.category ? 'active' : ''}" data-category="${category}" type="button">${category}</button>`).join('');
  document.querySelectorAll('[data-category]').forEach(button => button.addEventListener('click', () => {
    state.category = button.dataset.category;
    renderCategories();
    renderProducts();
  }));
}

function renderProducts() {
  const visible = state.category === 'Todos' ? products : products.filter(product => product.category === state.category);
  $('#product-grid').innerHTML = visible.map(product => `
    <article class="product-card">
      <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.style.display='none'">
      <div class="product-info"><span class="product-category">${product.category}</span><h3>${product.icon} ${product.name}</h3>
        <div class="product-bottom"><span class="product-price">${money(product.price)}</span><button class="add-button" data-add="${product.id}" type="button" aria-label="Añadir ${product.name}">+</button></div>
      </div>
    </article>`).join('');
  document.querySelectorAll('[data-add]').forEach(button => button.addEventListener('click', () => addToCart(Number(button.dataset.add))));
}

function addToCart(id) {
  state.cart[id] = (state.cart[id] || 0) + 1;
  state.streak += 1;
  renderCart();
  showToast(`${products.find(product => product.id === id).name} añadido`);
  if (state.streak === 10) $('#easter-egg').classList.add('visible');
}

function changeQuantity(id, amount) {
  state.cart[id] = (state.cart[id] || 0) + amount;
  if (state.cart[id] <= 0) delete state.cart[id];
  state.streak = 0;
  renderCart();
}

function renderCart() {
  const entries = Object.entries(state.cart);
  const itemCount = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  const subtotal = entries.reduce((sum, [id, quantity]) => sum + products.find(product => product.id === Number(id)).price * quantity, 0);
  $('#cart-count').textContent = itemCount;
  $('#cart-subtotal').textContent = money(subtotal);
  $('#cart-total').textContent = money(subtotal);
  $('#checkout-button').disabled = itemCount === 0;
  $('#cart-items').innerHTML = entries.length ? entries.map(([id, quantity]) => {
    const product = products.find(item => item.id === Number(id));
    return `<div class="cart-line"><div><div class="cart-line-name">${product.icon} ${product.name}</div><div class="quantity"><button data-change="${id},-1" type="button">−</button><span>${quantity}</span><button data-change="${id},1" type="button">+</button><button class="remove-line" data-remove="${id}" type="button">Eliminar</button></div></div><strong class="cart-line-price">${money(product.price * quantity)}</strong></div>`;
  }).join('') : '<div class="empty-cart"><span>🧺</span><p>Tu carrito está vacío</p><small>Añade algo delicioso para empezar.</small></div>';
  document.querySelectorAll('[data-change]').forEach(button => button.addEventListener('click', () => { const [id, amount] = button.dataset.change.split(',').map(Number); changeQuantity(id, amount); }));
  document.querySelectorAll('[data-remove]').forEach(button => button.addEventListener('click', () => changeQuantity(Number(button.dataset.remove), -state.cart[button.dataset.remove])));
}

function showToast(message) {
  const toast = $('#toast-message'); toast.textContent = message; toast.classList.add('show');
  window.clearTimeout(showToast.timeout); showToast.timeout = window.setTimeout(() => toast.classList.remove('show'), 1800);
}

$('#close-egg').addEventListener('click', () => $('#easter-egg').classList.remove('visible'));
$('#checkout-button').addEventListener('click', () => showToast('¡Gracias! Tu pedido está preparado.'));
renderCategories(); renderProducts(); renderCart();