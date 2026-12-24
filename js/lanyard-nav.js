/* ─────────────────────────────────────────────
   Lanyard Navigation Drawer & Framer 3D Page Transitions
   Uses native GPU @view-transition (1.25s, [0.87, 0, 0.13, 1]) on supported
   browsers over HTTP(S), with CSS 3D fallback for older environments.
   ───────────────────────────────────────────── */

(function initLanyardNav() {
  const menuBtn = document.getElementById('lyMenuBtn');
  const closeBtn = document.getElementById('lyCloseBtn');
  const themeBtn = document.getElementById('lyThemeBtn');
  const drawerThemeBtn = document.getElementById('lyDrawerThemeBtn');
  const drawer = document.getElementById('lyDrawer');
  const backdrop = document.getElementById('lyDrawerBackdrop');
  const stage = document.getElementById('lyPageStage');
  const root = document.documentElement;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsMpaVt = typeof window.CSSViewTransitionRule !== 'undefined' && window.location.protocol !== 'file:';

  // 0. Dark / Light Theme Persistence, Preload & Radial Iris Switch
  const HERO_DARK_SRC = 'assets/rishi-hero-bg.jpg';
  const HERO_LIGHT_SRC = 'assets/rishi-hero-bg-light.jpg';

  [HERO_DARK_SRC, HERO_LIGHT_SRC, 'assets/lanyard-silk-coffee.jpg'].forEach((src) => {
    const preload = new Image();
    preload.src = src;
  });

  function applyTheme(theme) {
    const next = theme === 'light' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('ly_theme', next); } catch (_) {}

    if (themeBtn) {
      themeBtn.setAttribute('aria-checked', next === 'light' ? 'true' : 'false');
      themeBtn.setAttribute('aria-label', next === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
    }
    if (drawerThemeBtn) {
      drawerThemeBtn.textContent = next === 'light' ? 'COFFEE LIGHT · SWITCH DARK' : 'ESPRESSO DARK · SWITCH LIGHT';
    }

    // Swap pixel-aligned dark vs light illustrated backdrop portraits
    const portraitSrc = next === 'light' ? HERO_LIGHT_SRC : HERO_DARK_SRC;
    const decodeJobs = [];
    document.querySelectorAll('.ly-hero__portrait, .ly-work-backdrop__img').forEach((img) => {
      if (img.getAttribute('src') !== portraitSrc) {
        img.src = portraitSrc;
        if (typeof img.decode === 'function') {
          decodeJobs.push(img.decode().catch(() => {}));
        }
      }
    });
    return decodeJobs;
  }

  let initialTheme = 'dark';
  try { initialTheme = localStorage.getItem('ly_theme') || root.dataset.theme || 'dark'; } catch (_) {}
  applyTheme(initialTheme);

  let themeSwitchBusy = false;
  function toggleTheme(event) {
    if (themeSwitchBusy) return;
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    const trigger = (event && event.currentTarget) || themeBtn;

    if (trigger && typeof trigger.getBoundingClientRect === 'function') {
      const rect = trigger.getBoundingClientRect();
      root.style.setProperty('--theme-tx', `${Math.round(rect.left + rect.width / 2)}px`);
      root.style.setProperty('--theme-ty', `${Math.round(rect.top + rect.height / 2)}px`);
    }

    if (typeof document.startViewTransition === 'function' && !prefersReduced) {
      themeSwitchBusy = true;
      root.classList.add('ly-vt-theme');
      try {
        const vt = document.startViewTransition(async () => {
          const jobs = applyTheme(next);
          if (jobs.length) {
            await Promise.race([
              Promise.all(jobs),
              new Promise((resolve) => setTimeout(resolve, 90))
            ]);
          }
        });
        vt.finished.finally(() => {
          root.classList.remove('ly-vt-theme');
          themeSwitchBusy = false;
        });
        return;
      } catch (_) {
        root.classList.remove('ly-vt-theme');
        themeSwitchBusy = false;
      }
    }

    root.classList.add('ly-theme-animating');
    applyTheme(next);
    setTimeout(() => root.classList.remove('ly-theme-animating'), 650);
  }

  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
  if (drawerThemeBtn) drawerThemeBtn.addEventListener('click', toggleTheme);

  // Clear one-shot View Transition flag so normal F5 refreshes still show preloader
  try { sessionStorage.removeItem('ly_nav_vt'); } catch (_) {}

  // 1. Incoming Fallback CSS 3D Page Open Transition (when native MPA VT isn't used)
  if (root.classList.contains('ly-page-entering')) {
    try { sessionStorage.removeItem('ly_page_enter'); } catch (_) {}

    const cleanupEnter = () => {
      root.classList.remove('ly-page-entering', 'ly-page-entering-active');
    };

    if (prefersReduced || !stage) {
      cleanupEnter();
    } else {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          root.classList.add('ly-page-entering-active');
        });
      });

      const onEnd = (e) => {
        if (e.target === stage && e.propertyName === 'transform') {
          stage.removeEventListener('transitionend', onEnd);
          cleanupEnter();
        }
      };
      stage.addEventListener('transitionend', onEnd);
      setTimeout(cleanupEnter, 1320);
    }
  }

  // Ensure drawer hides cleanly right before Chromium snapshots the old page for View Transitions
  window.addEventListener('pageswap', () => {
    if (drawer) {
      drawer.classList.add('ly-drawer--instant');
      drawer.classList.remove('is-open');
    }
    if (backdrop) {
      backdrop.classList.add('ly-drawer--instant');
      backdrop.classList.remove('is-open');
    }
  });

  // Restore clean state if user returns via Back/Forward cache
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      root.classList.remove('ly-page-exiting', 'ly-page-entering', 'ly-page-entering-active');
    }
    if (drawer) drawer.classList.remove('ly-drawer--instant');
    if (backdrop) backdrop.classList.remove('ly-drawer--instant');
  });

  // 2. Slide-Over Navigation Drawer
  function openDrawer() {
    if (!drawer) return;
    drawer.classList.remove('ly-drawer--instant');
    if (backdrop) backdrop.classList.remove('ly-drawer--instant');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (backdrop) backdrop.classList.add('is-open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer(instant) {
    if (!drawer) return;
    if (instant) {
      drawer.classList.add('ly-drawer--instant');
      if (backdrop) backdrop.classList.add('ly-drawer--instant');
    }
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (backdrop) backdrop.classList.remove('is-open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  }

  if (menuBtn) menuBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', () => closeDrawer(false));
  if (backdrop) backdrop.addEventListener('click', () => closeDrawer(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      closeDrawer(false);
    }
  });

  // 3. Internal Page Navigation Links
  let isNavigating = false;
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    const href = link.getAttribute('href');
    if (!href) return;
    if (link.hasAttribute('download') || link.getAttribute('target') === '_blank') return;
    if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return;

    let url;
    try {
      url = new URL(link.href, window.location.href);
    } catch (_) {
      return;
    }
    if (url.origin !== window.location.origin) return;

    const samePath = url.pathname === window.location.pathname;
    if (samePath && url.hash) {
      closeDrawer(false);
      const target = document.querySelector(url.hash);
      if (target) {
        e.preventDefault();
        if (window.lyLenis && typeof window.lyLenis.scrollTo === 'function') {
          window.lyLenis.scrollTo(target, { duration: 1.25 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
      return;
    }

    if (samePath && !url.hash) {
      closeDrawer(false);
      if (href === '#' || href === window.location.pathname.split('/').pop()) {
        e.preventDefault();
        if (window.lyLenis && typeof window.lyLenis.scrollTo === 'function') {
          window.lyLenis.scrollTo(0, { duration: 1.15 });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }
    }

    // Native GPU @view-transition path: let Chromium cross-snapshot both pages smoothly for 1.25s
    if (supportsMpaVt && !prefersReduced) {
      try { sessionStorage.setItem('ly_nav_vt', '1'); } catch (_) {}
      closeDrawer(true);
      return;
    }

    // Fallback JS + CSS 3D route transition
    e.preventDefault();
    closeDrawer(false);

    if (isNavigating) return;
    isNavigating = true;

    try {
      sessionStorage.setItem('ly_page_enter', '1');
      sessionStorage.setItem('ly_nav_vt', '1');
    } catch (_) {}

    if (prefersReduced || !stage) {
      window.location.href = url.href;
      return;
    }

    const viewportCenterY = (window.scrollY || window.pageYOffset || 0) + (window.innerHeight || 800) * 0.5;
    root.style.setProperty('--ly-exit-y', `${Math.round(viewportCenterY)}px`);
    root.classList.add('ly-page-exiting');

    setTimeout(() => {
      window.location.href = url.href;
    }, 460);
  });
})();
