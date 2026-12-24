/* ─────────────────────────────────────────────
   Lanyard Scroll Animations & Smooth Scroll
   Lenis smooth scrolling + IntersectionObserver delayed-batch
   choreography + subtle hero & mosaic scroll parallax
   ───────────────────────────────────────────── */

(function initLanyardScroll() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Lenis Smooth Scrolling (desktop/pointer & non-reduced-motion)
  let lenis = null;
  let parallaxHandler = null;
  if (!prefersReduced && typeof window.Lenis === 'function') {
    lenis = new window.Lenis({
      lerp: 0.072,
      wheelMultiplier: 0.95,
      smoothWheel: true
    });
    window.lyLenis = lenis;

    lenis.on('scroll', ({ scroll }) => {
      if (parallaxHandler) parallaxHandler(scroll);
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Smooth anchor navigation for in-page #links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const hash = anchor.getAttribute('href');
        if (!hash || hash === '#') return;
        const target = document.querySelector(hash);
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { duration: 1.05 });
        }
      });
    });
  }

  // Helper: settle an element after entrance transition so card hover transforms work crisply
  function scheduleSettle(el, delayMs) {
    const totalMs = Math.max(0, delayMs) + 1320;
    let settled = false;
    const settle = () => {
      if (settled) return;
      settled = true;
      el.classList.remove('ly-animating');
      el.style.removeProperty('will-change');
    };
    const onEnd = (e) => {
      if (e.target === el && (e.propertyName === 'transform' || e.propertyName === 'clip-path')) {
        el.removeEventListener('transitionend', onEnd);
        settle();
      }
    };
    el.addEventListener('transitionend', onEnd);
    setTimeout(settle, totalMs);
  }

  // 2. Hero Post-Preloader Staggered Entrance & Zoom Settle (Home & About)
  const heroStageEls = [];
  const heroBackdrop = document.querySelector('.ly-hero__backdrop');
  if (heroBackdrop) {
    heroStageEls.push({ el: heroBackdrop, delay: 0, cls: 'ly-hero-zoom', vars: {} });
  }

  const heroPairs = [
    ['.ly-location-pill', 180, { ry: '32px', rs: '0.94', rblur: '5px' }],
    ['.ly-hero__bio', 280, { ry: '32px', rs: '0.94', rblur: '5px' }],
    ['.ly-hero__first', 340, { ry: '90px', rs: '0.92', rblur: '7px' }],
    ['.ly-hero__last', 440, { ry: '90px', rs: '0.92', rblur: '7px' }]
  ];

  heroPairs.forEach(([sel, delay, vars]) => {
    const el = document.querySelector(sel);
    if (!el) return;
    heroStageEls.push({ el, delay, cls: 'ly-hero-stag', vars });
  });

  // About page hero strips cascade via clip-path without disturbing their staircase translateY
  document.querySelectorAll('.ly-about-hero .ly-strip').forEach((strip, idx) => {
    heroStageEls.push({
      el: strip,
      delay: 70 + idx * 105,
      cls: 'ly-hero-clip',
      vars: {}
    });
  });

  const aboutHeroCopy = document.querySelectorAll('.ly-about-hero .ly-eyebrow, .ly-about-hero__intro, .ly-about-hero__title span, .ly-about-hero__foot > *');
  aboutHeroCopy.forEach((el, idx) => {
    const isTitleSpan = el.closest('.ly-about-hero__title');
    heroStageEls.push({
      el,
      delay: 120 + idx * 95,
      cls: 'ly-hero-stag',
      vars: {
        ry: isTitleSpan ? '68px' : '32px',
        rs: isTitleSpan ? '0.92' : '0.95',
        rblur: '6px'
      }
    });
  });

  if (heroStageEls.length) {
    if (prefersReduced) {
      heroStageEls.forEach(({ el }) => el.classList.add('is-revealed'));
    } else {
      heroStageEls.forEach(({ el, delay, cls, vars }) => {
        el.classList.add(cls, 'ly-animating');
        el.style.setProperty('--ly-delay', `${delay}ms`);
        if (vars.ry) el.style.setProperty('--ly-ry', vars.ry);
        if (vars.rs) el.style.setProperty('--ly-rs', vars.rs);
        if (vars.rblur) el.style.setProperty('--ly-rblur', vars.rblur);
      });

      let heroStarted = false;
      const runHeroEntrance = () => {
        if (heroStarted) return;
        heroStarted = true;
        requestAnimationFrame(() => {
          heroStageEls.forEach(({ el, delay }) => {
            el.classList.add('is-revealed');
            scheduleSettle(el, delay);
          });
        });
      };

      const loader = document.querySelector('#siteLoader') || document.querySelector('.loader');
      if (loader && !loader.classList.contains('is-exiting') && !loader.classList.contains('is-finished')) {
        window.addEventListener('ly:loader-exit', runHeroEntrance, { once: true });
        setTimeout(runHeroEntrance, 3800);
      } else {
        setTimeout(runHeroEntrance, 80);
      }
    }
  }

  // 3. Delayed Zoom-In Scroll-Reveal Targets across Home & About
  const revealConfigs = [
    { sel: '.ly-work-statement', base: 0, selfRevealOnly: true },
    { sel: '.ly-work-statement .ly-eyebrow', base: 0, ry: '22px', rs: '0.94' },
    { sel: '.ly-statement-row', step: 140, ry: '44px', rs: '0.9', rblur: '7px' },
    { sel: '.ly-bento-card', ry: '34px', rs: '0.84', rblur: '6px' },
    { sel: '.ly-work-cta-row', base: 160, ry: '28px', rs: '0.88' },
    { sel: '.ly-about-band .ly-eyebrow', base: 0, ry: '22px', rs: '0.94' },
    { sel: '.ly-about-lead', base: 120, ry: '38px', rs: '0.92', rblur: '7px' },
    { sel: '.ly-crosshair-divider', base: 140, selfRevealOnly: true },
    { sel: '.ly-est-card', base: 100, ry: '30px', rs: '0.88' },
    { sel: '.ly-about-right > *', step: 120, base: 170, ry: '28px', rs: '0.94' },
    { sel: '.ly-services-head > *', step: 115, ry: '28px', rs: '0.92' },
    { sel: '.ly-service-item', ry: '32px', rs: '0.92', rblur: '7px' },
    { sel: '.ly-award-dark-card', base: 70, ry: '34px', rs: '0.88', rblur: '6px' },
    { sel: '.ly-values-sticky > *', step: 120, ry: '32px', rs: '0.92' },
    { sel: '.ly-values-lead', base: 120, ry: '30px', rs: '0.93', rblur: '6px' },
    { sel: '.ly-value-card', ry: '30px', rs: '0.92', rblur: '5px' },
    { sel: '.ly-values-footnote', base: 150, ry: '22px', rs: '0.94' },
    { sel: '.ly-next-banner', base: 80, ry: '36px', rs: '0.88', rblur: '6px' },
    { sel: '.ly-contact-head > *', step: 120, ry: '28px', rs: '0.92' },
    { sel: '.ly-contact-form .ly-field, .ly-contact-submit-row', ry: '26px', rs: '0.94' },
    { sel: '.ly-about-sec .ly-eyebrow', base: 0, ry: '22px', rs: '0.94' },
    { sel: '.ly-note-media', base: 80, ry: '34px', rs: '0.86', rblur: '6px' },
    { sel: '.ly-note-copy > *', step: 115, ry: '28px', rs: '0.94' },
    { sel: '.ly-principle-card', ry: '34px', rs: '0.88', rblur: '5px' },
    { sel: '.ly-skill-pill', ry: '22px', rs: '0.84', rblur: '3px' },
    { sel: '.ly-journey-row', ry: '30px', rs: '0.94', rblur: '5px' },
    { sel: '.ly-award-banner', base: 80, ry: '34px', rs: '0.88', rblur: '6px' },
    { sel: '.ly-whats-next > *', step: 120, ry: '28px', rs: '0.92' },
    { sel: '.ly-footer__col', ry: '28px', rs: '0.92' },
    { sel: '.ly-footer__wordmark', base: 160, ry: '52px', rs: '0.88', rblur: '8px' },
    { sel: '.ly-footer__bottom', base: 240, ry: '22px', rs: '0.95' }
  ];

  const targetMeta = new Map();
  const targets = [];

  revealConfigs.forEach((cfg) => {
    const matched = Array.from(document.querySelectorAll(cfg.sel));
    matched.forEach((el, idx) => {
      if (targetMeta.has(el)) return;
      const baseDelay = (cfg.base || 0) + (cfg.step ? idx * cfg.step : 0);
      targetMeta.set(el, {
        baseDelay,
        selfRevealOnly: Boolean(cfg.selfRevealOnly),
        ry: cfg.ry,
        rs: cfg.rs,
        rblur: cfg.rblur
      });
      targets.push(el);
    });
  });

  if (prefersReduced || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  targets.forEach((el) => {
    const meta = targetMeta.get(el);
    if (meta.selfRevealOnly) return;
    el.classList.add('ly-reveal', 'ly-animating');
    if (meta.ry) el.style.setProperty('--ly-ry', meta.ry);
    if (meta.rs) el.style.setProperty('--ly-rs', meta.rs);
    if (meta.rblur) el.style.setProperty('--ly-rblur', meta.rblur);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      const entering = entries.filter((entry) => entry.isIntersecting);
      if (!entering.length) return;

      // Sort simultaneous entries visually (top-to-bottom, left-to-right) so grids cascade naturally
      entering.sort((a, b) => {
        const ra = a.boundingClientRect;
        const rb = b.boundingClientRect;
        const rowDiff = Math.round(ra.top / 48) - Math.round(rb.top / 48);
        return rowDiff !== 0 ? rowDiff : ra.left - rb.left;
      });

      let batchOrder = 0;
      entering.forEach((entry) => {
        const el = entry.target;
        const meta = targetMeta.get(el) || { baseDelay: 0, selfRevealOnly: false };

        if (!meta.selfRevealOnly) {
          const batchOffset = meta.baseDelay > 0 ? 0 : Math.min(batchOrder * 115, 580);
          const totalDelay = meta.baseDelay > 0 ? meta.baseDelay : 55 + batchOffset;
          el.style.willChange = 'transform, opacity';
          el.style.setProperty('--ly-delay', `${totalDelay}ms`);
          batchOrder += 1;
          scheduleSettle(el, totalDelay);
        }

        requestAnimationFrame(() => {
          el.classList.add('is-revealed');
        });
        observer.unobserve(el);
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -36px 0px' }
  );

  targets.forEach((el) => observer.observe(el));

  // 3b. About Page Award Counter (`03` Rank Roll-Up on Viewport Reveal)
  const awardNum = document.querySelector('.ly-award-num');
  if (awardNum && !prefersReduced && 'IntersectionObserver' in window) {
    const targetVal = parseInt(awardNum.textContent.trim(), 10) || 3;
    const awardObs = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      awardObs.disconnect();
      const start = performance.now();
      const dur = 900;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const cur = Math.round((1 - Math.pow(1 - t, 3)) * targetVal);
        awardNum.textContent = String(cur).padStart(2, '0');
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.25 });
    awardObs.observe(awardNum);
  }

  // 4. Synchronized Zero-Reflow Framer Hero Scroll Transforms + Mosaic & About Strips Parallax
  const hero = document.getElementById('hero');
  const aboutHero = document.querySelector('.ly-about-hero');
  const aboutStrips = Array.from(document.querySelectorAll('.ly-about-hero .ly-strip'));
  const aboutTitle = document.querySelector('.ly-about-hero__title');
  const aboutIntro = document.querySelector('.ly-about-hero__intro');
  const heroPortrait = document.querySelector('.ly-hero__portrait');
  const lanyardLayer = document.getElementById('lyLanyardLayer');
  const wordmark = document.querySelector('.ly-hero__wordmark');
  const heroMid = document.querySelector('.ly-hero__mid');
  const mosaicGrid = document.getElementById('lyMosaicGrid');
  const mosaicCols = mosaicGrid ? Array.from(mosaicGrid.querySelectorAll('.ly-mosaic-col')) : [];

  if (hero || mosaicGrid || aboutHero) {
    let cachedHeroH = hero ? (hero.offsetHeight || window.innerHeight) : (aboutHero ? (aboutHero.offsetHeight || window.innerHeight) : 900);
    let cachedVh = window.innerHeight || 900;
    let cachedMosaicTop = 0;
    let cachedMosaicH = 600;
    let mosaicDesktop = window.innerWidth > 1024;

    function measureParallaxLayout() {
      cachedVh = window.innerHeight || 900;
      mosaicDesktop = window.innerWidth > 1024;
      if (hero) cachedHeroH = hero.offsetHeight || cachedVh;
      else if (aboutHero) cachedHeroH = aboutHero.offsetHeight || cachedVh;
      if (mosaicGrid) {
        const rect = mosaicGrid.getBoundingClientRect();
        cachedMosaicTop = rect.top + (window.scrollY || window.pageYOffset || 0);
        cachedMosaicH = rect.height || 600;
      }
    }

    measureParallaxLayout();
    window.addEventListener('load', measureParallaxLayout);
    setTimeout(measureParallaxLayout, 960);
    window.addEventListener('resize', () => {
      measureParallaxLayout();
      updateParallax(window.scrollY || window.pageYOffset || 0);
    });

    function updateParallax(scrollY) {
      const y = typeof scrollY === 'number' ? scrollY : (window.scrollY || window.pageYOffset || 0);

      if (aboutHero && mosaicDesktop) {
        const p = Math.max(0, Math.min(1, y / Math.max(1, cachedHeroH)));
        aboutStrips.forEach((strip, idx) => {
          if (strip.classList.contains('ly-animating')) return;
          if (y <= 2) {
            strip.style.transform = '';
          } else {
            const dy = p * (28 + idx * 24);
            strip.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0)`;
          }
        });
        if (aboutTitle && !aboutTitle.classList.contains('ly-animating')) {
          aboutTitle.style.transform = y <= 2 ? '' : `translate3d(0, ${(p * 95).toFixed(1)}px, 0)`;
          aboutTitle.style.opacity = y <= 2 ? '' : `${Math.max(0.25, 1 - p * 0.7).toFixed(2)}`;
        }
        if (aboutIntro && !aboutIntro.classList.contains('ly-animating')) {
          aboutIntro.style.transform = y <= 2 ? '' : `translate3d(0, ${(-p * 55).toFixed(1)}px, 0)`;
          aboutIntro.style.opacity = y <= 2 ? '' : `${Math.max(0.2, 1 - p * 0.85).toFixed(2)}`;
        }
      }

      if (hero && y > 2) {
        if (y <= cachedHeroH * 1.2) {
          const p = Math.max(0, Math.min(1, y / cachedHeroH));
          if (heroPortrait) {
            heroPortrait.style.transform = `translate3d(0, ${(p * 64).toFixed(1)}px, 0) scale(${(1 + p * 0.06).toFixed(3)})`;
          }
          if (lanyardLayer) {
            lanyardLayer.style.transform = `translate3d(0, ${(p * 220).toFixed(1)}px, 0) scale(${(1 - p * 0.22).toFixed(3)})`;
            lanyardLayer.style.opacity = `${Math.max(0.25, 1 - p * 0.75).toFixed(2)}`;
          }
          if (wordmark) {
            wordmark.style.transform = `translate3d(0, ${(p * 260).toFixed(1)}px, 0) scale(${(1 + p * 0.12).toFixed(3)})`;
            wordmark.style.opacity = `${Math.max(0.2, 1 - p * 0.8).toFixed(2)}`;
          }
          if (heroMid && !heroMid.classList.contains('ly-animating')) {
            heroMid.style.transform = `translate3d(0, ${(-p * 160).toFixed(1)}px, 0)`;
            heroMid.style.opacity = `${Math.max(0, 1 - p * 1.35).toFixed(2)}`;
          }
        }
      } else if (hero && y <= 2) {
        if (heroPortrait) heroPortrait.style.transform = '';
        if (lanyardLayer) {
          lanyardLayer.style.transform = '';
          lanyardLayer.style.opacity = '';
        }
        if (wordmark) {
          wordmark.style.transform = '';
          wordmark.style.opacity = '';
        }
        if (heroMid && !heroMid.classList.contains('ly-animating')) {
          heroMid.style.transform = '';
          heroMid.style.opacity = '';
        }
      }

      // Multi-column opposing scroll parallax without forced per-frame reflows
      if (mosaicGrid && mosaicCols.length && mosaicDesktop) {
        const mosaicCenterOnScreen = (cachedMosaicTop - y) + cachedMosaicH * 0.5;
        if (mosaicCenterOnScreen > -cachedMosaicH && mosaicCenterOnScreen < cachedVh + cachedMosaicH) {
          const progress = Math.max(-1, Math.min(1, ((cachedVh * 0.5) - mosaicCenterOnScreen) / cachedVh));
          for (let i = 0; i < mosaicCols.length; i++) {
            const col = mosaicCols[i];
            const speed = Number(col.dataset.speed || 0);
            col.style.transform = `translate3d(0, ${(progress * speed).toFixed(1)}px, 0)`;
          }
        }
      } else if (mosaicCols.length) {
        mosaicCols.forEach((col) => { col.style.transform = ''; });
      }
    }

    if (lenis) {
      parallaxHandler = updateParallax;
    } else {
      let ticking = false;
      window.addEventListener(
        'scroll',
        () => {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(() => {
              ticking = false;
              updateParallax();
            });
          }
        },
        { passive: true }
      );
    }
  }
})();
