var Contacto = (function () {
  var WA_NUMBER = '50682817565';

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function setError(input, msg) {
    input.classList.add('error');
    var err = input.parentElement.querySelector('.form-error');
    if (err) { err.textContent = msg; err.classList.add('show'); }
  }

  function clearError(input) {
    input.classList.remove('error');
    var err = input.parentElement.querySelector('.form-error');
    if (err) err.classList.remove('show');
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var nombre = form.querySelector('#nombre');
      var email = form.querySelector('#email');
      var asunto = form.querySelector('#asunto');
      var mensaje = form.querySelector('#mensaje');
      var valid = true;

      [nombre, email, asunto, mensaje].forEach(clearError);

      if (!nombre.value.trim()) { setError(nombre, 'Por favor ingresa tu nombre'); valid = false; }
      if (!email.value.trim() || !validateEmail(email.value)) { setError(email, 'Ingresa un correo válido'); valid = false; }
      if (!asunto.value) { setError(asunto, 'Selecciona un asunto'); valid = false; }
      if (!mensaje.value.trim() || mensaje.value.trim().length < 10) { setError(mensaje, 'El mensaje debe tener al menos 10 caracteres'); valid = false; }

      if (!valid) return;

      var text = [
        '¡Hola Rewoven! 👋',
        '',
        'Formulario de contacto del sitio web:',
        '*Nombre:* ' + nombre.value.trim(),
        '*Email:* ' + email.value.trim(),
        '*Asunto:* ' + asunto.options[asunto.selectedIndex].text,
        '',
        '*Mensaje:*',
        mensaje.value.trim(),
        '',
        '¡Gracias! 🌿'
      ].join('\n');

      var formEl = document.querySelector('.contact-form-fields');
      var successEl = document.querySelector('.form-success');
      if (formEl) formEl.style.display = 'none';
      if (successEl) successEl.classList.add('show');

      setTimeout(function () {
        window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text), '_blank');
      }, 800);
    });

    form.querySelectorAll('input, textarea, select').forEach(function (field) {
      field.addEventListener('blur', function () {
        if (field.value.trim()) clearError(field);
      });
    });
  }

  return { initContactForm: initContactForm };
})();
