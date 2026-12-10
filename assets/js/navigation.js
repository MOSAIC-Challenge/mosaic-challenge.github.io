(function () {
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.primary-nav');
  const submenuToggles = document.querySelectorAll('.submenu-toggle');

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      const open = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
      document.body.classList.toggle('nav-open', !open);
    });
  }

  submenuToggles.forEach(function (toggle) {
    toggle.addEventListener('click', function () {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      submenuToggles.forEach(function (other) {
        if (other !== toggle) other.setAttribute('aria-expanded', 'false');
      });
      toggle.setAttribute('aria-expanded', String(!open));
    });
  });

  document.addEventListener('click', function (event) {
    if (!event.target.closest('.has-submenu')) {
      submenuToggles.forEach(function (toggle) {
        toggle.setAttribute('aria-expanded', 'false');
      });
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      submenuToggles.forEach(function (toggle) {
        toggle.setAttribute('aria-expanded', 'false');
      });
      if (navToggle && nav) {
        navToggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        document.body.classList.remove('nav-open');
      }
    }
  });
})();
