/* ─────────────────────────────────────────────
   Home Page Interactions:
   - Loader controller (kept crisp)
   - Services hover crosshair + image switcher
   - Live GitHub repos integration
   - Contact form + Copy email
   ───────────────────────────────────────────── */

/* ── Loader ("Welcome to my world" project-reel counter + curtain lift; bypassed on in-site Framer 3D transitions) ── */
(function initPreloader() {
  const loader = document.querySelector('#siteLoader') || document.querySelector('.loader');
  if (!loader) return;

  if (document.documentElement.classList.contains('ly-page-entering') || document.documentElement.classList.contains('ly-skip-loader')) {
    loader.classList.add('is-finished');
    window.dispatchEvent(new CustomEvent('ly:loader-exit'));
    return;
  }

  const countEl = document.getElementById('loaderCount');
  const fillEl = document.getElementById('loaderTrackFill');
  const reelImg = document.getElementById('loaderReelImg');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const reelSources = [
    'assets/case-nexgrip.png',
    'assets/case-posturx.png',
    'assets/case-saucer.png',
    'assets/case-fitedge.png',
    'assets/landing-tattoo.png',
    'assets/hero-eqt.png',
    'assets/case-pulse.png',
    'assets/landing-02.png',
    'assets/hero-cloche.png',
    'assets/case-fintech.png'
  ];

  // Preload all reel frames so rapid frame switching stays crisp with zero flash
  reelSources.forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  let pageLoaded = document.readyState === 'complete';
  window.addEventListener('load', () => { pageLoaded = true; });
  setTimeout(() => { pageLoaded = true; }, 3200);

  const duration = prefersReduced ? 350 : 2500;
  const start = performance.now();
  let reelIndex = 0;
  let reelTimer = null;
  let finished = false;

  if (reelImg && !prefersReduced) {
    reelTimer = setInterval(() => {
      reelIndex = (reelIndex + 1) % reelSources.length;
      reelImg.src = reelSources[reelIndex];
    }, 200);
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function finishLoader() {
    if (finished) return;
    finished = true;
    if (reelTimer) {
      clearInterval(reelTimer);
      reelTimer = null;
    }

    setTimeout(() => {
      loader.classList.add('is-content-exiting');
      setTimeout(() => {
        loader.classList.add('is-exiting');
        window.dispatchEvent(new CustomEvent('ly:loader-exit'));
        setTimeout(() => {
          loader.classList.add('is-finished');
        }, prefersReduced ? 280 : 940);
      }, prefersReduced ? 60 : 230);
    }, prefersReduced ? 40 : 220);
  }

  function tick(now) {
    const elapsed = now - start;
    const rawProgress = Math.min(elapsed / duration, 1);
    let value = Math.min(100, Math.round(easeOutCubic(rawProgress) * 100));

    if (!pageLoaded && value > 94) value = 94;

    if (countEl) countEl.textContent = String(value).padStart(2, '0');
    if (fillEl) fillEl.style.width = `${value}%`;

    if (value >= 100 && pageLoaded) {
      finishLoader();
    } else {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
})();

/* ── Studio Focus Hover Switcher (Muted at rest, aligned preview + related project links on hover) ── */
(function initServicesHover() {
  const list = document.getElementById('lyServicesList');
  const previewBox = document.getElementById('lyServicesPreview');
  const previewImg = document.getElementById('lyServicePreviewImg');
  const previewTopic = document.getElementById('lyPreviewTopic');
  const previewLinks = document.getElementById('lyPreviewLinks');
  const items = document.querySelectorAll('.ly-service-item');
  if (!list || !previewBox || !previewImg || !items.length) return;

  let hideTimer = null;
  let pinnedBtn = null;

  // Preload focus previews for zero-flicker hover switching
  items.forEach((btn) => {
    const src = btn.getAttribute('data-preview');
    if (src) {
      const preload = new Image();
      preload.src = src;
    }
  });

  function renderRelatedProjects(btn) {
    if (previewTopic) {
      const topic = btn.getAttribute('data-topic') || 'Studio Work';
      previewTopic.textContent = `${topic} · Related`;
    }
    if (!previewLinks) return;
    let related = [];
    try {
      related = JSON.parse(btn.getAttribute('data-projects') || '[]');
    } catch (_) {
      related = [];
    }
    previewLinks.innerHTML = '';
    related.forEach((proj) => {
      const a = document.createElement('a');
      a.className = 'ly-preview-link';
      a.href = proj.url;
      a.target = '_blank';
      a.rel = 'noreferrer';
      a.innerHTML = `${proj.title} <span>${proj.tag} &nearr;</span>`;
      previewLinks.appendChild(a);
    });
  }

  function showItem(btn) {
    if (hideTimer) {
      clearTimeout(hideTimer);
      hideTimer = null;
    }

    items.forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');

    const nextSrc = btn.getAttribute('data-preview');
    if (nextSrc && previewImg.getAttribute('src') !== nextSrc) {
      previewImg.style.opacity = '0.45';
      previewImg.src = nextSrc;
      if (previewImg.complete) {
        requestAnimationFrame(() => { previewImg.style.opacity = '1'; });
      } else {
        previewImg.onload = () => { previewImg.style.opacity = '1'; };
      }
    }

    renderRelatedProjects(btn);

    // Track vertical alignment alongside the active topic row on desktop
    if (window.innerWidth > 1024) {
      const listRect = list.getBoundingClientRect();
      const btnRect = btn.getBoundingClientRect();
      const maxOffset = Math.max(0, listRect.height - previewBox.offsetHeight + 28);
      const rawOffset = (btnRect.top - listRect.top) + (btnRect.height / 2) - (previewBox.offsetHeight / 2);
      const offsetY = Math.max(-28, Math.min(maxOffset, rawOffset));
      previewBox.style.setProperty('--preview-y', `${Math.round(offsetY)}px`);
    } else {
      previewBox.style.setProperty('--preview-y', '0px');
    }

    previewBox.classList.add('is-visible');
  }

  function hidePreview() {
    if (pinnedBtn) return;
    items.forEach((b) => b.classList.remove('is-active'));
    previewBox.classList.remove('is-visible');
  }

  function scheduleHide() {
    if (pinnedBtn) return;
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = setTimeout(hidePreview, 130);
  }

  items.forEach((btn) => {
    btn.addEventListener('mouseenter', () => {
      if (pinnedBtn && pinnedBtn !== btn) pinnedBtn = null;
      showItem(btn);
    });
    btn.addEventListener('mouseleave', scheduleHide);
    btn.addEventListener('focus', () => showItem(btn));
    btn.addEventListener('click', () => {
      if (pinnedBtn === btn) {
        pinnedBtn = null;
        hidePreview();
      } else {
        pinnedBtn = btn;
        showItem(btn);
      }
    });
  });

  // Allow moving cursor over the preview card to click its related project links cleanly
  previewBox.addEventListener('mouseenter', () => {
    if (hideTimer) {
      clearTimeout(hideTimer);
      hideTimer = null;
    }
  });
  previewBox.addEventListener('mouseleave', scheduleHide);

  document.addEventListener('click', (e) => {
    if (pinnedBtn && !list.contains(e.target) && !previewBox.contains(e.target)) {
      pinnedBtn = null;
      hidePreview();
    }
  });
})();

/* ── Contact Form + Copy Email ── */
(function initContactActions() {
  const copyBtn = document.getElementById('lyCopyEmailBtn');
  const form = document.getElementById('lyContactForm');
  const statusEl = document.getElementById('lyFormStatus');

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const email = 'shahrishi2020@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
      copyBtn.textContent = 'COPIED: SHAHRISHI2020@GMAIL.COM';
      setTimeout(() => {
        copyBtn.textContent = 'COPY: SHAHRISHI2020@GMAIL.COM';
      }, 2400);
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('[name="from_name"]').value.trim();
      const email = form.querySelector('[name="reply_to"]').value.trim();
      const message = form.querySelector('[name="message"]').value.trim();
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Visitor'}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      if (statusEl) {
        statusEl.textContent = 'OPENING MAIL CLIENT TO SEND MESSAGE...';
      }
      window.location.href = `mailto:shahrishi2020@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();
