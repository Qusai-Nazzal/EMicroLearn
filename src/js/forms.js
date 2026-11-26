function setNote(note, message, type = 'info') {
  if (!note) return;
  note.textContent = message;
  note.classList.remove('hidden', 'is-success', 'is-error');
  if (type === 'success') note.classList.add('is-success');
  if (type === 'error') note.classList.add('is-error');
}

function focusFirstInvalid(form) {
  const invalid = form.querySelector(':invalid');
  if (invalid instanceof HTMLElement) {
    invalid.setAttribute('aria-invalid', 'true');
    invalid.focus();
  }
}

export function initForms() {
  document.querySelectorAll('[data-demo-form]').forEach((form) => {
    form.noValidate = true;
    const note = form.querySelector('[data-form-message]');

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        focusFirstInvalid(form);
        setNote(
          note,
          form.dataset.msgInvalid || 'Please complete the required fields.',
          'error',
        );
        return;
      }

      form
        .querySelectorAll('[aria-invalid]')
        .forEach((field) => field.removeAttribute('aria-invalid'));
      setNote(note, form.dataset.msgSuccess || 'Demo only.', 'success');
      form.reset();
    });

    form.addEventListener('input', (event) => {
      if (event.target instanceof HTMLElement) {
        event.target.removeAttribute('aria-invalid');
      }
    });
  });

  document.querySelectorAll('[data-newsletter-form]').forEach((form) => {
    form.noValidate = true;
    const note = form.querySelector('[data-newsletter-message]');
    const email = form.querySelector('input[type="email"]');

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!email || !email.checkValidity()) {
        email?.setAttribute('aria-invalid', 'true');
        email?.focus();
        setNote(
          note,
          form.dataset.msgInvalid || 'Please enter a valid email address.',
          'error',
        );
        return;
      }

      email.removeAttribute('aria-invalid');
      setNote(note, form.dataset.msgDemo || 'Demo only.', 'info');
    });

    email?.addEventListener('input', () => email.removeAttribute('aria-invalid'));
  });
}
