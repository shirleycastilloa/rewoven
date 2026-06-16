var WA = (function () {
  var WA_NUMBER = '50682817565';

  function consultarPorWhatsApp(producto, colorSeleccionado) {
    var color = colorSeleccionado ? ' — Color: ' + colorSeleccionado : '';
    var precio = producto.precio ? ' (₡' + Number(producto.precio).toLocaleString('es-CR') + ')' : '';
    var msg = [
      '¡Hola Rewoven! 👋',
      '',
      'Me interesa el siguiente producto:',
      '*' + producto.nombre + '*' + precio + color,
      '',
      '¿Está disponible? ¿Cuáles son los métodos de pago y opciones de entrega?',
      '',
      '¡Gracias! 🌿'
    ].join('\n');
    window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg), '_blank');
  }

  return { consultar: consultarPorWhatsApp };
})();
