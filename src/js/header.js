const DESKTOP_QUERY = '(min-width: 1024px)';

export function closeMobileMenu() {
  const menu = document.querySelector('[data-mobile-menu]');
  const toggle = document.querySelector('[data-mobile-toggle]');
  if (!menu || !toggle) return;
  menu.classList.add('hidden');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', toggle.dataset.labelMenu || 'Menu');
}

export function closeDropdowns(except = null) {
  document.querySelectorAll('[data-dropdown]').forEach((dropdown) => {
    if (dropdown === except) return;
    const toggle = dropdown.querySelector('[data-dropdown-toggle]');
    const panel = dropdown.querySelector('[data-dropdown-panel]');
    if (!toggle || !panel) return;
    panel.classList.add('hidden');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.querySelector('svg:last-of-type')?.classList.remove('rotate-180');
  });
}

export function closeLangMenus(except = null) {
  document.querySelectorAll('[data-lang-menu]').forEach((menu) => {
    if (menu === except) return;
    const toggle = menu.querySelector('[data-lang-toggle]');
    const panel = menu.querySelector('[data-lang-panel]');
    if (!toggle || !panel) return;
    panel.classList.add('hidden');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.querySelector('svg:last-of-type')?.classList.remove('rotate-180');
  });
}

export function initHeader() {
  const header = document.querySelector('[data-site-header]');
  const mobileToggle = document.querySelector('[data-mobile-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');

  const syncScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  syncScroll();
  window.addEventListener('scroll', syncScroll, { passive: true });

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
      const next = !isOpen;
      mobileToggle.setAttribute('aria-expanded', String(next));
      mobileToggle.setAttribute(
        'aria-label',
        next
          ? mobileToggle.dataset.labelClose || 'Close'
          : mobileToggle.dataset.labelMenu || 'Menu',
      );
      mobileMenu.classList.toggle('hidden', !next);
      if (next) {
        closeDropdowns();
        closeLangMenus();
      }
    });
  }

  document.querySelectorAll('[data-dropdown-toggle]').forEach((toggle) => {
    const dropdown = toggle.closest('[data-dropdown]');
    const panel = dropdown?.querySelector('[data-dropdown-panel]');
    if (!dropdown || !panel) return;
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      closeDropdowns(dropdown);
      closeLangMenus();
      closeMobileMenu();
      const next = !isOpen;
      toggle.setAttribute('aria-expanded', String(next));
      panel.classList.toggle('hidden', !next);
      toggle.querySelector('svg:last-of-type')?.classList.toggle('rotate-180', next);
    });
  });

  document.querySelectorAll('[data-lang-toggle]').forEach((toggle) => {
    const menu = toggle.closest('[data-lang-menu]');
    const panel = menu?.querySelector('[data-lang-panel]');
    if (!menu || !panel) return;
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      closeLangMenus(menu);
      closeDropdowns();
      const next = !isOpen;
      toggle.setAttribute('aria-expanded', String(next));
      panel.classList.toggle('hidden', !next);
      toggle.querySelector('svg:last-of-type')?.classList.toggle('rotate-180', next);
    });
  });

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    if (!event.target.closest('[data-dropdown]')) closeDropdowns();
    if (!event.target.closest('[data-lang-menu]')) closeLangMenus();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    closeDropdowns();
    closeLangMenus();
    closeMobileMenu();
  });

  window.matchMedia(DESKTOP_QUERY).addEventListener('change', (event) => {
    if (event.matches) closeMobileMenu();
  });
}
