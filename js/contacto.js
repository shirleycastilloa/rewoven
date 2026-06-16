const WA_NUMBER = '50682817565';

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setError(input, msg) {
  input.classList.add('error');
  const err = input.parentElement.querySelector('.form-error');
  if (err) { err.textContent = msg; err.classList.add('show'); }
}

function clearError(input) {
  input.classList.remove('error');
  const err = input.parentElement.querySelector('.form-error');
  if (err) err.classList.remove('show');
}

export function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = form.querySelector('#nombre');
    const email = form.querySelector('#email');
    const asunto = form.querySelector('#asunto');
    const mensaje = form.querySelector('#mensaje');

    let valid = true;

    [nombre, email, asunto, mensaje].forEach(clearError);

    if (!nombre.value.trim()) { setError(nombre, 'Por favor ingresa tu nombre'); valid = false; }
    if (!email.value.trim() || !validateEmail(email.value)) { setError(email, 'Ingresa un correo válido'); valid = false; }
    if (!asunto.value) { setError(asunto, 'Selecciona un asunto'); valid = false; }
    if (!mensaje.value.trim() || mensaje.value.trim().length < 10) { setError(mensaje, 'El mensaje debe tener al menos 10 caracteres'); valid = false; }

    if (!valid) return;

    // Build WhatsApp message
    const text = [
      `¡Hola Rewoven! 👋`,
      ``,
      `Formulario de contacto del sitio web:`,
      `*Nombre:* ${nombre.value.trim()}`,
      `*Email:* ${email.value.trim()}`,
      `*Asunto:* ${asunto.options[asunto.selectedIndex].text}`,
      ``,
      `*Mensaje:*`,
      mensaje.value.trim(),
      ``,
      `¡Gracias! 🌿`
    ].join('\n');

    // Show success state
    const formEl = document.querySelector('.contact-form-fields');
    const successEl = document.querySelector('.form-success');
    if (formEl) formEl.style.display = 'none';
    if (successEl) successEl.classList.add('show');

    // Open WhatsApp after brief delay
    setTimeout(() => {
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
    }, 800);
  });

  // Live validation on blur
  form.querySelectorAll('input, textarea, select').forEach(field => {
    field.addEventListener('blur', () => {
      if (field.value.trim()) clearError(field);
    });
  });
}
