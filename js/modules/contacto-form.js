window.JC = window.JC || {};
(() => {
  'use strict';
// Formulario de contacto: selector «¿Qué necesitas?», validación accesible
// y envío a Web3Forms (o simulación en modo demo).
//
// Estados: inicial · errores de validación (inline + resumen) · enviando ·
// éxito (reemplaza al formulario) · error de envío (datos conservados).
// Parámetros de URL: ?servicio=<slug> preselecciona el servicio,
// ?enviado=1 muestra la confirmación (vuelta del envío sin JavaScript),
// ?demo=error fuerza el error de envío en modo demo.

const ENDPOINT = 'https://api.web3forms.com/submit';
const PLACEHOLDER_KEY = 'TU_ACCESS_KEY';
const DEMO_DELAY = 1200;
const MIN_MESSAGE = 20;
const WHATSAPP = '51949172612';
const NO_SERVICE = 'no-lo-se';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Alias aceptados en ?servicio= (normalizados: minúsculas, sin tildes, con guiones)
const SERVICE_ALIASES = {
  branding: 'branding',
  'branding-e-identidad-visual': 'branding',
  'identidad-visual': 'branding',
  identidad: 'branding',
  'diseno-grafico': 'diseno-grafico',
  grafico: 'diseno-grafico',
  'diseno-digital': 'diseno-digital',
  digital: 'diseno-digital',
  web: 'diseno-digital',
  packaging: 'packaging',
  'packaging-y-aplicaciones': 'packaging',
  aplicaciones: 'packaging',
  'no-lo-se': 'no-lo-se',
  'aun-no-lo-se': 'no-lo-se',
  'no-se': 'no-lo-se',
};

// Mensajes: [inline, resumen]
const MESSAGES = {
  name: { empty: ['Escribe tu nombre', 'Nombre: escribe tu nombre'] },
  email: {
    empty: ['Escribe tu correo electrónico', 'Correo electrónico: escribe tu correo'],
    format: ['Revisa el formato: nombre@dominio.com', 'Correo electrónico: revisa el formato (nombre@dominio.com)'],
  },
  servicio: { empty: ['Elige el servicio que te interesa', 'Servicio de interés: elige una opción'] },
  message: {
    short: ['Cuéntanos un poco más: mínimo 20 caracteres', 'Cuéntanos sobre tu proyecto: mínimo 20 caracteres'],
  },
  privacidad: {
    empty: ['Acepta la política de privacidad para continuar', 'Política de privacidad: acéptala para continuar'],
  },
};

const ORDER = ['name', 'email', 'servicio', 'message', 'privacidad'];

const normalize = (value) =>
  String(value || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function initContactoForm({ accessKey }) {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  const root = document.querySelector('[data-contact]');
  const formBlock = document.querySelector('[data-form-block]');
  const formTitle = document.querySelector('[data-form-title]');
  const summary = document.querySelector('[data-summary]');
  const summaryTitle = summary.querySelector('[data-summary-title]');
  const summaryList = summary.querySelector('[data-summary-list]');
  const sendError = document.querySelector('[data-send-error]');
  const retryBtn = sendError.querySelector('[data-retry]');
  const waPrefill = sendError.querySelector('[data-whatsapp-prefill]');
  const success = document.querySelector('[data-success]');
  const successTitle = success.querySelector('[data-success-title]');
  const successText = success.querySelector('[data-success-text]');
  const submitBtn = form.querySelector('[data-submit]');
  const submitLabel = form.querySelector('[data-submit-label]');
  const status = form.querySelector('[data-status]');
  const select = form.elements.servicio;
  const serviceHelp = form.querySelector('[data-service-help]');
  const message = form.elements.message;
  const counter = form.querySelector('[data-count]');
  const honeypot = form.elements.botcheck;
  const pills = [...document.querySelectorAll('.ct-pill[data-service]')];

  const params = new URLSearchParams(window.location.search);
  const isDemo = !accessKey || accessKey === PLACEHOLDER_KEY;
  const forceError = params.get('demo') === 'error';
  const defaultStatus = status.textContent;
  const defaultLabel = submitLabel.textContent;

  let submitted = false;
  let sending = false;
  let helpWasVisible = false;

  // Valores para el envío sin JavaScript (y la clave única definida en contacto.js)
  form.querySelector('[data-access-key]').value = accessKey;
  form.querySelector('[data-redirect]').value = new URL('contacto.html?enviado=1', window.location.href).href;

  /* ----------------------------------------------------------------------
     Servicio: pastillas ↔ select
     ---------------------------------------------------------------------- */
  const optionBySlug = (slug) => [...select.options].find((o) => o.dataset.slug === slug);
  const currentSlug = () => select.selectedOptions[0]?.dataset.slug || '';

  const syncPills = () => {
    const slug = currentSlug();
    pills.forEach((pill) => pill.setAttribute('aria-pressed', String(pill.dataset.service === slug)));
  };

  const setService = (slug, { fromPicker = false } = {}) => {
    const option = optionBySlug(slug);
    if (!option) return false;
    select.value = option.value;
    syncPills();
    serviceHelp.hidden = !fromPicker;
    if (submitted) validateField('servicio');
    return true;
  };

  pills.forEach((pill) =>
    pill.addEventListener('click', () => {
      if (sending) return;
      setService(pill.dataset.service, { fromPicker: true });
      // Llevar al formulario y anunciar su encabezado
      const target = formBlock.hidden ? success : formBlock;
      target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      (formBlock.hidden ? successTitle : formTitle).focus({ preventScroll: true });
    }),
  );

  select.addEventListener('change', () => {
    syncPills();
    serviceHelp.hidden = true;
  });

  const requested = params.get('servicio');
  if (requested) {
    const key = normalize(requested);
    const slug =
      SERVICE_ALIASES[key] ||
      [...select.options].find((o) => o.value && normalize(o.value) === key)?.dataset.slug;
    if (slug) setService(slug, { fromPicker: true });
  }

  /* ----------------------------------------------------------------------
     Contador de caracteres
     ---------------------------------------------------------------------- */
  const updateCount = () => {
    counter.textContent = String(message.value.length);
  };
  message.addEventListener('input', updateCount);
  updateCount();

  /* ----------------------------------------------------------------------
     Validación
     ---------------------------------------------------------------------- */
  const controlFor = (key) => form.elements[key];
  const wrapperFor = (key) => form.querySelector(`[data-field="${key}"]`);

  const check = (key) => {
    const control = controlFor(key);
    const value = control.type === 'checkbox' ? control.checked : control.value.trim();
    switch (key) {
      case 'name':
        return value ? null : MESSAGES.name.empty;
      case 'email':
        if (!value) return MESSAGES.email.empty;
        return EMAIL_RE.test(value) ? null : MESSAGES.email.format;
      case 'servicio':
        return value ? null : MESSAGES.servicio.empty;
      case 'message':
        return value.length >= MIN_MESSAGE ? null : MESSAGES.message.short;
      case 'privacidad':
        return value ? null : MESSAGES.privacidad.empty;
      default:
        return null;
    }
  };

  const renderError = (key, error) => {
    const control = controlFor(key);
    const wrapper = wrapperFor(key);
    const errorEl = document.getElementById(`${control.id}-error`);
    wrapper.classList.toggle('is-invalid', Boolean(error));
    if (error) control.setAttribute('aria-invalid', 'true');
    else control.removeAttribute('aria-invalid');
    errorEl.replaceChildren();
    if (!error) return;
    const icon = document.createElement('img');
    icon.src = 'img/icons/alert-error.svg';
    icon.alt = '';
    icon.width = 16;
    icon.height = 16;
    const text = document.createElement('span');
    text.textContent = error[0];
    errorEl.append(icon, text);
  };

  function validateField(key) {
    const error = check(key);
    renderError(key, error);
    return error;
  }

  const validateAll = () =>
    ORDER.map((key) => ({ key, error: validateField(key) })).filter((item) => item.error);

  const renderSummary = (errors) => {
    const n = errors.length;
    summaryTitle.textContent = `Revisa ${n} ${n === 1 ? 'campo' : 'campos'} para enviar tu mensaje`;
    summaryList.replaceChildren(
      ...errors.map(({ key, error }) => {
        const li = document.createElement('li');
        const link = document.createElement('a');
        const control = controlFor(key);
        link.href = `#${control.id}`;
        link.textContent = `→ ${error[1]}`;
        link.addEventListener('click', (e) => {
          e.preventDefault();
          control.focus();
        });
        li.append(link);
        return li;
      }),
    );
  };

  // Tras el primer envío, el resumen se mantiene al día mientras se corrige
  const refreshSummary = () => {
    if (summary.hidden) return;
    const errors = ORDER.map((key) => ({ key, error: check(key) })).filter((item) => item.error);
    if (errors.length) renderSummary(errors);
    else summary.hidden = true;
  };

  form.addEventListener('focusout', (e) => {
    if (!submitted || sending) return;
    const key = e.target.name;
    if (!ORDER.includes(key)) return;
    validateField(key);
    refreshSummary();
  });

  // Mientras se corrige un campo con error, se revalida al escribir
  form.addEventListener('input', (e) => {
    const key = e.target.name;
    if (!submitted || !ORDER.includes(key)) return;
    if (!wrapperFor(key).classList.contains('is-invalid') && e.target.type !== 'checkbox' && key !== 'servicio') return;
    validateField(key);
    refreshSummary();
  });

  /* ----------------------------------------------------------------------
     Estados de envío
     ---------------------------------------------------------------------- */
  const collect = () => ({
    name: form.elements.name.value.trim(),
    email: form.elements.email.value.trim(),
    empresa: form.elements.empresa.value.trim(),
    servicio: select.value,
    message: message.value.trim(),
    privacidad: form.elements.privacidad.checked ? 'Aceptada' : '',
  });

  const setSending = (on) => {
    sending = on;
    submitBtn.classList.toggle('is-sending', on);
    submitBtn.setAttribute('aria-disabled', String(on));
    submitBtn.toggleAttribute('aria-busy', on);
    submitLabel.textContent = on ? 'Enviando…' : defaultLabel;
    status.textContent = on ? 'Enviando tu mensaje… no cierres esta página.' : defaultStatus;
    form.classList.toggle('is-sending', on);
    form.querySelectorAll('.ct-field__control:not(select)').forEach((el) => {
      el.readOnly = on;
    });
    select.disabled = on;
    form.elements.privacidad.disabled = on;
    pills.forEach((pill) => {
      pill.disabled = on;
    });
    // La ayuda «Marcado desde…» se oculta mientras se envía y vuelve si falla
    if (on) {
      helpWasVisible = !serviceHelp.hidden;
      serviceHelp.hidden = true;
    } else {
      serviceHelp.hidden = !helpWasVisible;
    }
  };

  const showSuccess = (data) => {
    formBlock.hidden = true;
    success.hidden = false;
    root.classList.add('is-success');
    if (data) {
      const firstName = data.name.split(/\s+/)[0];
      successTitle.textContent = `¡Gracias, ${firstName}!`;
      const slug = [...select.options].find((o) => o.value === data.servicio)?.dataset.slug;
      const about = data.servicio && slug !== NO_SERVICE ? ` sobre ${data.servicio}` : '';
      successText.textContent = `Recibimos tu mensaje${about}. Te escribiremos a ${data.email} en 24–48 h hábiles.`;
    }
    success.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    successTitle.focus({ preventScroll: true });
  };

  const showSendError = (data) => {
    const parts = [`Hola Jhers Creative, soy ${data.name}.`];
    if (data.servicio) parts.push(`Me interesa: ${data.servicio}.`);
    if (data.message) parts.push(data.message);
    waPrefill.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(parts.join(' '))}`;
    sendError.hidden = false;
    sendError.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    sendError.focus({ preventScroll: true });
  };

  const send = async (data) => {
    const payload = {
      access_key: accessKey,
      subject: form.elements.subject.value,
      from_name: form.elements.from_name.value,
      ...data,
      botcheck: honeypot.checked,
    };

    if (isDemo) {
      await wait(DEMO_DELAY);
      console.info(
        '[Contacto] Modo demo: no se envió nada. Pega tu Access Key de Web3Forms en WEB3FORMS_ACCESS_KEY (src/js/pages/contacto.js).',
        forceError ? '(?demo=error: simulando un fallo de envío)' : '',
      );
      if (forceError) throw new Error('Fallo simulado (?demo=error)');
      return;
    }

    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.success) throw new Error(result.message || `HTTP ${response.status}`);
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return;
    submitted = true;
    sendError.hidden = true;

    const errors = validateAll();
    if (errors.length) {
      renderSummary(errors);
      summary.hidden = false;
      summary.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      summary.focus({ preventScroll: true });
      return;
    }
    summary.hidden = true;

    const data = collect();
    setSending(true);
    try {
      await send(data);
      setSending(false);
      showSuccess(data);
    } catch (err) {
      if (!isDemo) console.error('[Contacto] No se pudo enviar el formulario:', err);
      setSending(false);
      showSendError(data);
    }
  });

  retryBtn.addEventListener('click', () => {
    if (typeof form.requestSubmit === 'function') form.requestSubmit(submitBtn);
    else form.dispatchEvent(new Event('submit', { cancelable: true }));
  });

  /* ----------------------------------------------------------------------
     Política de privacidad (diálogo nativo)
     ---------------------------------------------------------------------- */
  const dialog = document.querySelector('[data-privacy-dialog]');
  document.querySelectorAll('[data-privacy-open]').forEach((link) =>
    link.addEventListener('click', (e) => {
      if (!dialog || typeof dialog.showModal !== 'function') return;
      e.preventDefault();
      dialog.showModal();
    }),
  );
  dialog?.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  /* ----------------------------------------------------------------------
     Vuelta del envío sin JavaScript
     ---------------------------------------------------------------------- */
  if (params.get('enviado') === '1') showSuccess(null);
}

  Object.assign(window.JC, { initContactoForm });
})();
