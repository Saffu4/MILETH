/* ============================================
   FORM.JS — Milet Rincón Psicóloga
   ============================================ */
function showError(input, msg) {
  input.classList.add('form-control--error');
  const err = input.parentElement.querySelector('.form-error');
  if (err) err.textContent = msg;
}
function clearError(input) { input.classList.remove('form-control--error'); }
function validateEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }
function validatePhone(p) { return /^[\d\s\+\-\(\)]{7,15}$/.test(p.trim()); }

function initContactForm() {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('contactSuccess');
  if (!form) return;
  form.querySelectorAll('.form-control').forEach(i => i.addEventListener('input', () => clearError(i)));
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    const nombre  = form.querySelector('[name="nombre"]');
    const correo  = form.querySelector('[name="correo"]');
    const asunto  = form.querySelector('[name="asunto"]');
    const mensaje = form.querySelector('[name="mensaje"]');
    if (!nombre.value.trim())           { showError(nombre,  'Ingresa tu nombre.');               valid = false; }
    if (!validateEmail(correo.value))   { showError(correo,  'Correo electrónico inválido.');      valid = false; }
    if (!asunto.value.trim())           { showError(asunto,  'Indica el asunto del mensaje.');     valid = false; }
    if (mensaje.value.trim().length<10) { showError(mensaje, 'El mensaje debe tener al menos 10 caracteres.'); valid = false; }
    if (!valid) return;
    const btn = form.querySelector('[type="submit"]');
    btn.disabled = true; btn.textContent = 'Enviando…';
    setTimeout(() => {
      form.reset(); btn.disabled = false; btn.textContent = 'Enviar mensaje';
      if (success) { success.classList.add('show'); setTimeout(() => success.classList.remove('show'), 5000); }
    }, 1200);
  });
}

function initAgendaForm() {
  const form = document.getElementById('agendaForm');
  const success = document.getElementById('agendaSuccess');
  if (!form) return;
  const fechaInput = form.querySelector('[name="fecha"]');
  if (fechaInput) fechaInput.setAttribute('min', new Date().toISOString().split('T')[0]);
  form.querySelectorAll('.form-control').forEach(i => {
    i.addEventListener('input',  () => clearError(i));
    i.addEventListener('change', () => clearError(i));
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    const nombre   = form.querySelector('[name="nombre"]');
    const correo   = form.querySelector('[name="correo"]');
    const telefono = form.querySelector('[name="telefono"]');
    const servicio = form.querySelector('[name="servicio"]');
    const fecha    = form.querySelector('[name="fecha"]');
    const hora     = form.querySelector('[name="hora"]');
    if (!nombre.value.trim())           { showError(nombre,   'Ingresa tu nombre completo.');    valid = false; }
    if (!validateEmail(correo.value))   { showError(correo,   'Correo inválido.');               valid = false; }
    if (!validatePhone(telefono.value)) { showError(telefono, 'Número de teléfono inválido.');   valid = false; }
    if (!servicio.value)                { showError(servicio, 'Selecciona el tipo de terapia.'); valid = false; }
    if (!fecha.value)                   { showError(fecha,    'Elige una fecha.');               valid = false; }
    if (!hora.value)                    { showError(hora,     'Elige un horario.');              valid = false; }
    if (!valid) return;
    const btn = form.querySelector('[type="submit"]');
    btn.disabled = true; btn.textContent = 'Enviando solicitud…';
    setTimeout(() => {
      form.reset(); btn.disabled = false; btn.textContent = 'Solicitar cita';
      if (success) { success.classList.add('show'); setTimeout(() => success.classList.remove('show'), 6000); }
    }, 1400);
  });
}

function initBlogSearch() {
  const input = document.getElementById('blogSearch');
  const cards = document.querySelectorAll('.blog-card');
  if (!input || !cards.length) return;
  input.addEventListener('input', () => {
    const q = input.value.toLowerCase().trim();
    cards.forEach(c => { c.style.display = (!q || c.textContent.toLowerCase().includes(q)) ? '' : 'none'; });
  });
  document.querySelectorAll('.blog-cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.blog-cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      cards.forEach(c => { c.style.display = (!cat || cat === 'todos' || c.dataset.cat === cat) ? '' : 'none'; });
    });
  });
}
