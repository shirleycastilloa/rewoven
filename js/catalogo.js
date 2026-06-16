var Catalogo = (function () {
  var COLOR_MAP = {
    'Índigo oscuro': '#2C3E6B',
    'Gris desgastado': '#8A8A8A',
    'Mezclilla natural': '#B8C4D4',
    'Azul índigo': '#2C5282',
    'Negro carbón': '#2D2D2D',
    'Terracota': '#C97B4A',
    'Cuadros retro': '#8B6B4A',
    'Rojo granate': '#8B2635',
    'Verde bosque': '#2D5A27',
    'Denim clásico': '#3B4A6B',
    'Beige natural': '#D4C5A9',
    'Negro con parches': '#1A1A2E',
    'Multicolor tierra': '#A3714A',
    'Azules mixtos': '#4A6FA5',
    'Neutros naturales': '#C4B5A0',
    'Mix vintage': '#8B7355',
    'Tonos tierra': '#C4956A',
    'Azul y terracota': '#5B6FA5',
    'Índigo profundo': '#1A2744',
    'Natural parchado': '#CDB99A',
    'Gris urbano': '#696969',
    'Mix colorido': '#D4856A',
    'Tonos pastel': '#E8C4B8',
    'Negro y denim': '#1C2433'
  };

  function formatPrice(n) {
    return '₡' + Number(n).toLocaleString('es-CR');
  }

  function buildProductCard(producto) {
    var colores = producto.colores || [];
    var colorDots = colores.map(function (c) {
      return '<div class="product-card__color-dot" style="background-color:' + (COLOR_MAP[c] || '#888') + '" title="' + c + '" data-color="' + c + '" role="button" tabindex="0" aria-label="Color ' + c + '"></div>';
    }).join('');

    var badge = producto.destacado ? '<span class="product-card__badge">Destacado</span>' : '';
    var coleccion = producto.coleccion ? '<div class="product-card__collection">' + producto.coleccion + '</div>' : '';

    return '<article class="product-card" data-id="' + producto.id + '">' +
      '<div class="product-card__img-wrap">' +
        '<img class="product-card__img" src="' + producto.imagen_principal + '" alt="' + producto.nombre + '" loading="lazy">' +
        badge +
        '<button class="product-card__wishlist" aria-label="Guardar en favoritos">' +
          '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' +
        '</button>' +
      '</div>' +
      '<div class="product-card__body">' +
        coleccion +
        '<h3 class="product-card__name">' + producto.nombre + '</h3>' +
        '<p class="product-card__desc">' + producto.descripcion + '</p>' +
        (colores.length ? '<div class="product-card__colors">' + colorDots + '</div>' : '') +
        '<div class="product-card__price">' + formatPrice(producto.precio) + ' <span>IVA incl.</span></div>' +
        '<div class="product-card__actions">' +
          '<button class="btn btn--sage btn--add-cart" data-id="' + producto.id + '">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>' +
            ' Agregar' +
          '</button>' +
          '<button class="btn btn--whatsapp btn--wa-consulta" data-id="' + producto.id + '">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>' +
            ' Consultar' +
          '</button>' +
        '</div>' +
      '</div>' +
      '</article>';
  }

  function getSelectedColor(card) {
    var sel = card.querySelector('.product-card__color-dot.selected');
    return sel ? sel.dataset.color : null;
  }

  function wireCardEvents(container, allProductos) {
    container.querySelectorAll('.product-card__color-dot').forEach(function (dot) {
      dot.addEventListener('click', function () {
        var card = dot.closest('.product-card');
        card.querySelectorAll('.product-card__color-dot').forEach(function (d) { d.classList.remove('selected'); });
        dot.classList.add('selected');
      });
      dot.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dot.click(); }
      });
    });

    container.querySelectorAll('.btn--add-cart').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var card = btn.closest('.product-card');
        var id = btn.dataset.id;
        var producto = allProductos.find(function (p) { return p.id === id; });
        if (!producto) return;
        Carrito.addToCart(Object.assign({}, producto, {
          color: getSelectedColor(card),
          imagen: producto.imagen_principal
        }));
        var overlay = document.querySelector('.cart-overlay');
        var drawer = document.querySelector('.cart-drawer');
        if (overlay) overlay.classList.add('open');
        if (drawer) drawer.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    container.querySelectorAll('.btn--wa-consulta').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var card = btn.closest('.product-card');
        var id = btn.dataset.id;
        var producto = allProductos.find(function (p) { return p.id === id; });
        if (!producto) return;
        WA.consultar(producto, getSelectedColor(card));
      });
    });
  }

  function flattenProductos(data) {
    var all = [];
    var bolsos = data.bolsos || {};
    Object.keys(bolsos).forEach(function (k) { all = all.concat(bolsos[k]); });
    var accesorios = data.accesorios || {};
    Object.keys(accesorios).forEach(function (k) { all = all.concat(accesorios[k]); });
    return all;
  }

  function renderBolsosSection(bolsos, allProductos) {
    var section = document.getElementById('seccion-bolsos');
    if (!section) return;
    var tabsEl = section.querySelector('.subcategory-tabs');
    var contentEl = section.querySelector('.subcategory-content');
    if (!tabsEl || !contentEl) return;

    var colecciones = [
      { key: 'rewoven', label: 'Colección Rewoven' },
      { key: 'rethread', label: 'Colección Rethread' }
    ];

    tabsEl.innerHTML = colecciones.map(function (c, i) {
      return '<button class="subcategory-tab' + (i === 0 ? ' active' : '') + '" data-tab="' + c.key + '">' + c.label + '</button>';
    }).join('');

    function renderBolsosGrid(key) {
      var productos = bolsos[key] || [];
      contentEl.innerHTML = '<div class="product-grid-section active"><div class="catalog-grid">' +
        productos.map(buildProductCard).join('') +
        '</div></div>';
      wireCardEvents(contentEl, allProductos);
    }

    renderBolsosGrid('rewoven');

    tabsEl.querySelectorAll('.subcategory-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabsEl.querySelectorAll('.subcategory-tab').forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        renderBolsosGrid(tab.dataset.tab);
      });
    });
  }

  function renderAccesoriosSection(accesorios, allProductos) {
    var section = document.getElementById('seccion-accesorios');
    if (!section) return;
    var tabsEl = section.querySelector('.subcategory-tabs');
    var contentEl = section.querySelector('.subcategory-content');
    if (!tabsEl || !contentEl) return;

    var tipos = [
      { key: 'seguridad', label: 'Seguridad' },
      { key: 'extra', label: 'Accesorios Extra' }
    ];

    tabsEl.innerHTML = tipos.map(function (t, i) {
      return '<button class="subcategory-tab' + (i === 0 ? ' active' : '') + '" data-tab="' + t.key + '">' + t.label + '</button>';
    }).join('');

    function renderAccGrid(key) {
      var productos = accesorios[key] || [];
      contentEl.innerHTML = '<div class="product-grid-section active"><div class="catalog-grid catalog-grid--4">' +
        productos.map(buildProductCard).join('') +
        '</div></div>';
      wireCardEvents(contentEl, allProductos);
    }

    renderAccGrid('seguridad');

    tabsEl.querySelectorAll('.subcategory-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabsEl.querySelectorAll('.subcategory-tab').forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        renderAccGrid(tab.dataset.tab);
      });
    });
  }

  function initCatalog() {
    fetch('data/productos.json')
      .then(function (r) {
        if (!r.ok) throw new Error('No se pudo cargar productos.json: ' + r.status);
        return r.json();
      })
      .then(function (data) {
        var allProductos = flattenProductos(data);

        renderBolsosSection(data.bolsos, allProductos);
        renderAccesoriosSection(data.accesorios, allProductos);

        var filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(function (btn) {
          btn.addEventListener('click', function () {
            filterBtns.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');
            var filter = btn.dataset.filter;
            document.querySelectorAll('.category-section').forEach(function (sec) {
              sec.style.display = (filter === 'todo' || sec.dataset.cat === filter) ? '' : 'none';
            });
            var countEl = document.querySelector('.catalog-count strong');
            if (countEl) {
              countEl.textContent = filter === 'todo'
                ? allProductos.length
                : allProductos.filter(function (p) { return p.categoria === filter; }).length;
            }
          });
        });

        var countEl = document.querySelector('.catalog-count strong');
        if (countEl) countEl.textContent = allProductos.length;
      })
      .catch(function (err) {
        console.error('Error cargando catálogo:', err);
      });
  }

  return { initCatalog: initCatalog };
})();
