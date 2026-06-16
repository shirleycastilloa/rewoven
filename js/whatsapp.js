const WA_NUMBER = '50682817565';

export function consultarPorWhatsApp(producto, colorSeleccionado) {
  const color = colorSeleccionado ? ` — Color: ${colorSeleccionado}` : '';
  const precio = producto.precio
    ? ` (₡${producto.precio.toLocaleString('es-CR')})`
    : '';

  const msg = [
    `¡Hola Rewoven! 👋`,
    ``,
    `Me interesa el siguiente producto:`,
    `*${producto.nombre}*${precio}${color}`,
    ``,
    `¿Está disponible? ¿Cuáles son los métodos de pago y opciones de entrega?`,
    ``,
    `¡Gracias! 🌿`
  ].join('\n');

  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

// Wire up all static [data-wa-producto] buttons on page load
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-wa-producto]').forEach(btn => {
    btn.addEventListener('click', () => {
      const nombre = btn.dataset.waProducto;
      const precio = parseInt(btn.dataset.waPrecio || '0', 10);
      consultarPorWhatsApp({ nombre, precio });
    });
  });
});

window.consultarPorWhatsApp = consultarPorWhatsApp;
