const CART_KEY = 'rewoven_cart';
const WA_NUMBER = '50682817565';

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  window.dispatchEvent(new Event('rewoven:cart-updated'));
}

export function addToCart(producto) {
  const cart = getCart();
  const key = `${producto.id}__${producto.color || 'default'}`;
  const existing = cart.find(i => i.key === key);

  if (existing) {
    existing.cantidad += 1;
  } else {
    cart.push({
      key,
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      color: producto.color || null,
      imagen: producto.imagen,
      cantidad: 1
    });
  }

  saveCart(cart);
  showToast(`✓ ${producto.nombre} agregado al carrito`);
  renderCart();
}

export function removeFromCart(key) {
  const cart = getCart().filter(i => i.key !== key);
  saveCart(cart);
  renderCart();
}

export function updateQty(key, delta) {
  const cart = getCart();
  const item = cart.find(i => i.key === key);
  if (!item) return;
  item.cantidad = Math.max(1, item.cantidad + delta);
  saveCart(cart);
  renderCart();
}

function formatPrice(n) {
  return `₡${n.toLocaleString('es-CR')}`;
}

function buildWhatsAppMessage(cart) {
  const lines = cart.map(item => {
    const color = item.color ? ` (${item.color})` : '';
    return `• ${item.nombre}${color} x${item.cantidad} — ${formatPrice(item.precio * item.cantidad)}`;
  });

  const total = cart.reduce((s, i) => s + i.precio * i.cantidad, 0);

  const msg = [
    '¡Hola Rewoven! 👋 Me gustaría hacer el siguiente pedido:',
    '',
    ...lines,
    '',
    `*Total estimado: ${formatPrice(total)}*`,
    '',
    '¿Están disponibles? ¿Cuál es el proceso de pago y entrega? 😊'
  ].join('\n');

  return encodeURIComponent(msg);
}

export function renderCart() {
  const cart = getCart();
  const body = document.querySelector('.cart-drawer__body');
  const footerEl = document.querySelector('.cart-drawer__footer');

  if (!body) return;

  if (cart.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        <p>Tu carrito está vacío</p>
        <a href="catalogo.html" class="btn btn--primary btn--sm">Ver catálogo</a>
      </div>`;
    if (footerEl) footerEl.style.display = 'none';
    return;
  }

  if (footerEl) footerEl.style.display = '';

  body.innerHTML = cart.map(item => `
    <div class="cart-item" data-key="${item.key}">
      <img class="cart-item__img" src="${item.imagen}" alt="${item.nombre}" loading="lazy">
      <div class="cart-item__info">
        <div class="cart-item__name">${item.nombre}</div>
        <div class="cart-item__meta">${item.color ? `Color: ${item.color}` : 'Talla única'}</div>
        <div class="cart-item__controls">
          <div class="cart-item__qty">
            <button class="cart-item__qty-btn" data-action="dec" data-key="${item.key}" aria-label="Disminuir">−</button>
            <span class="cart-item__qty-num">${item.cantidad}</span>
            <button class="cart-item__qty-btn" data-action="inc" data-key="${item.key}" aria-label="Aumentar">+</button>
          </div>
          <span class="cart-item__price">${formatPrice(item.precio * item.cantidad)}</span>
        </div>
        <button class="cart-item__remove" data-key="${item.key}">Eliminar</button>
      </div>
    </div>
  `).join('');

  // Total
  const total = cart.reduce((s, i) => s + i.precio * i.cantidad, 0);
  const totalEl = document.querySelector('.cart-total__amount');
  if (totalEl) totalEl.textContent = formatPrice(total);

  // WhatsApp link
  const waBtn = document.querySelector('.cart-wa-btn');
  if (waBtn) {
    waBtn.href = `https://wa.me/${WA_NUMBER}?text=${buildWhatsAppMessage(cart)}`;
  }

  // Events
  body.querySelectorAll('.cart-item__qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const delta = btn.dataset.action === 'inc' ? 1 : -1;
      updateQty(btn.dataset.key, delta);
    });
  });

  body.querySelectorAll('.cart-item__remove').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(btn.dataset.key));
  });
}

export function initCart() {
  const overlay = document.querySelector('.cart-overlay');
  const drawer = document.querySelector('.cart-drawer');
  const closeBtn = document.querySelector('.cart-drawer__close');

  function openCart() {
    overlay?.classList.add('open');
    drawer?.classList.add('open');
    document.body.style.overflow = 'hidden';
    renderCart();
  }

  function closeCart() {
    overlay?.classList.remove('open');
    drawer?.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-cart]').forEach(el => {
    el.addEventListener('click', openCart);
  });

  overlay?.addEventListener('click', closeCart);
  closeBtn?.addEventListener('click', closeCart);

  renderCart();
}

function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// Expose globally for inline onclick usage
window.rewovenCart = { addToCart, removeFromCart, updateQty, initCart, renderCart };
