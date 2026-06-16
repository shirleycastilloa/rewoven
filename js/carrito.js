var Carrito = (function () {
  var CART_KEY = 'rewoven_cart';
  var WA_NUMBER = '50682817565';

  function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    window.dispatchEvent(new Event('rewoven:cart-updated'));
  }

  function formatPrice(n) {
    return '₡' + Number(n).toLocaleString('es-CR');
  }

  function showToast(msg) {
    var toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(function () { toast.classList.remove('show'); }, 2800);
  }

  function addToCart(producto) {
    var cart = getCart();
    var key = producto.id + '__' + (producto.color || 'default');
    var existing = null;
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].key === key) { existing = cart[i]; break; }
    }
    if (existing) {
      existing.cantidad += 1;
    } else {
      cart.push({
        key: key,
        id: producto.id,
        nombre: producto.nombre,
        precio: producto.precio,
        color: producto.color || null,
        imagen: producto.imagen || producto.imagen_principal,
        cantidad: 1
      });
    }
    saveCart(cart);
    showToast('✓ ' + producto.nombre + ' agregado al carrito');
    renderCart();
  }

  function removeFromCart(key) {
    var cart = getCart().filter(function (i) { return i.key !== key; });
    saveCart(cart);
    renderCart();
  }

  function updateQty(key, delta) {
    var cart = getCart();
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].key === key) {
        cart[i].cantidad = Math.max(1, cart[i].cantidad + delta);
        break;
      }
    }
    saveCart(cart);
    renderCart();
  }

  function buildWAMessage(cart) {
    var total = 0;
    var lines = cart.map(function (item) {
      total += item.precio * item.cantidad;
      var color = item.color ? ' (' + item.color + ')' : '';
      return '• ' + item.nombre + color + ' x' + item.cantidad + ' — ' + formatPrice(item.precio * item.cantidad);
    });
    var msg = [
      '¡Hola Rewoven! 👋 Me gustaría hacer el siguiente pedido:',
      '',
    ].concat(lines).concat([
      '',
      '*Total estimado: ' + formatPrice(total) + '*',
      '',
      '¿Están disponibles? ¿Cuál es el proceso de pago y entrega? 😊'
    ]);
    return encodeURIComponent(msg.join('\n'));
  }

  function renderCart() {
    var cart = getCart();
    var body = document.querySelector('.cart-drawer__body');
    var footerEl = document.querySelector('.cart-drawer__footer');
    if (!body) return;

    if (cart.length === 0) {
      body.innerHTML = '<div class="cart-empty"><svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="#ccc" stroke-width="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg><p>Tu carrito está vacío</p><a href="catalogo.html" class="btn btn--primary btn--sm">Ver catálogo</a></div>';
      if (footerEl) footerEl.style.display = 'none';
      return;
    }

    if (footerEl) footerEl.style.display = '';

    body.innerHTML = cart.map(function (item) {
      return '<div class="cart-item" data-key="' + item.key + '">' +
        '<img class="cart-item__img" src="' + item.imagen + '" alt="' + item.nombre + '" loading="lazy">' +
        '<div class="cart-item__info">' +
          '<div class="cart-item__name">' + item.nombre + '</div>' +
          '<div class="cart-item__meta">' + (item.color ? 'Color: ' + item.color : 'Talla única') + '</div>' +
          '<div class="cart-item__controls">' +
            '<div class="cart-item__qty">' +
              '<button class="cart-item__qty-btn" data-action="dec" data-key="' + item.key + '" aria-label="Disminuir">−</button>' +
              '<span class="cart-item__qty-num">' + item.cantidad + '</span>' +
              '<button class="cart-item__qty-btn" data-action="inc" data-key="' + item.key + '" aria-label="Aumentar">+</button>' +
            '</div>' +
            '<span class="cart-item__price">' + formatPrice(item.precio * item.cantidad) + '</span>' +
          '</div>' +
          '<button class="cart-item__remove" data-key="' + item.key + '">Eliminar</button>' +
        '</div>' +
        '</div>';
    }).join('');

    var total = cart.reduce(function (s, i) { return s + i.precio * i.cantidad; }, 0);
    var totalEl = document.querySelector('.cart-total__amount');
    if (totalEl) totalEl.textContent = formatPrice(total);

    var waBtn = document.querySelector('.cart-wa-btn');
    if (waBtn) waBtn.href = 'https://wa.me/' + WA_NUMBER + '?text=' + buildWAMessage(cart);

    body.querySelectorAll('.cart-item__qty-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        updateQty(btn.dataset.key, btn.dataset.action === 'inc' ? 1 : -1);
      });
    });

    body.querySelectorAll('.cart-item__remove').forEach(function (btn) {
      btn.addEventListener('click', function () { removeFromCart(btn.dataset.key); });
    });
  }

  function initCart() {
    var overlay = document.querySelector('.cart-overlay');
    var drawer = document.querySelector('.cart-drawer');
    var closeBtn = document.querySelector('.cart-drawer__close');

    function openCart() {
      if (overlay) overlay.classList.add('open');
      if (drawer) drawer.classList.add('open');
      document.body.style.overflow = 'hidden';
      renderCart();
    }

    function closeCart() {
      if (overlay) overlay.classList.remove('open');
      if (drawer) drawer.classList.remove('open');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-open-cart]').forEach(function (el) {
      el.addEventListener('click', openCart);
    });

    if (overlay) overlay.addEventListener('click', closeCart);
    if (closeBtn) closeBtn.addEventListener('click', closeCart);

    renderCart();
  }

  return { addToCart: addToCart, removeFromCart: removeFromCart, updateQty: updateQty, renderCart: renderCart, initCart: initCart };
})();
