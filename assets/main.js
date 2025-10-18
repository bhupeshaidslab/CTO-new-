(function(){
  const root = document.documentElement;

  // Theme toggle with localStorage
  const THEME_KEY = 'theme-preference';
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  const getStoredTheme = () => localStorage.getItem(THEME_KEY);
  const applyTheme = (mode) => {
    root.setAttribute('data-theme', mode);
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.setAttribute('aria-pressed', String(mode === 'dark'));
  };
  const initTheme = () => {
    const stored = getStoredTheme();
    const mode = stored || (prefersDark.matches ? 'dark' : 'light');
    applyTheme(mode);
  };
  initTheme();
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
    });
  }

  // Ripple effect for buttons with data-ripple
  function addRipple(e){
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const x = e.clientX - rect.left; const y = e.clientY - rect.top;
    ripple.style.left = x + 'px'; ripple.style.top = y + 'px';
    target.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
  }
  document.querySelectorAll('[data-ripple]').forEach(el => {
    el.addEventListener('click', addRipple);
  });

  // Header shrink on scroll
  const header = document.querySelector('.site-header');
  let last = 0; let ticking = false;
  function onScroll(){
    last = window.scrollY || window.pageYOffset;
    if (!ticking) {
      window.requestAnimationFrame(() => {
        header && header.classList.toggle('is-scrolled', last > 6);
        ticking = false;
      });
      ticking = true;
    }
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Scroll reveal (respects reduced motion)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
  }

  // Smooth scroll for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id && id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        }
      }
    });
  });

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Defer non-critical logs and minor work to idle time
  (window.requestIdleCallback || function(cb){ return setTimeout(cb, 1); })(() => {
    // Analytics placeholder or other non-critical tasks can go here
  });
})();
