(function () {
  var hamburger = document.querySelector('.nav__hamburger');
  var mobileNav = document.querySelector('.nav__mobile');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      var isOpen = mobileNav.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
        mobileNav.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  var currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link, .nav__mobile-link').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  function updateCartBadge() {
    var cart = JSON.parse(localStorage.getItem('rewoven_cart') || '[]');
    var total = cart.reduce(function (s, i) { return s + i.cantidad; }, 0);
    document.querySelectorAll('.nav__cart-count').forEach(function (badge) {
      badge.textContent = total;
      badge.classList.toggle('hidden', total === 0);
    });
  }

  updateCartBadge();
  window.addEventListener('rewoven:cart-updated', updateCartBadge);
})();
