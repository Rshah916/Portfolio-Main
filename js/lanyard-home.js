/* ─────────────────────────────────────────────
   Home Page Interactions:
   - Loader controller (kept crisp)
   - Services hover crosshair + image switcher
   - Live GitHub repos integration
   - Contact form + Copy email
   ───────────────────────────────────────────── */

/* ── Loader (Mila Stone–style rolling 000–100 odometer + hairline collapse + backdrop dissolve; bypassed on in-site transitions) ── */
(function initPreloader() {
  const loader = document.querySelector('#siteLoader') || document.querySelector('.loader');
  if (!loader) return;

  if (document.documentElement.classList.contains('ly-page-entering') || document.documentElement.classList.contains('ly-skip-loader')) {
    loader.classList.add('is-finished');
    window.dispatchEvent(new CustomEvent('ly:loader-exit'));
    return;
  }

  const backdrop = document.getElementById('loaderBackdrop');
  const counterEl = document.getElementById('loaderCounter');
  const fillEl = document.getElementById('loaderTrackFill');
  const fadeEls = Array.from(loader.querySelectorAll('.loader-fade'));
  const digitCols = Array.from(loader.querySelectorAll('.loader-digit-col'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE_OUT_EXPO = 'cubic-bezier(0.19, 1, 0.22, 1)';
  const EASE_IN_EXPO = 'cubic-bezier(0.7, 0, 0.84, 0)';

  let pageLoaded = document.readyState === 'complete';
  window.addEventListener('load', () => { pageLoaded = true; });
  setTimeout(() => { pageLoaded = true; }, 3200);

  if (prefersReduced) {
    fadeEls.forEach((el) => { el.style.opacity = '1'; });
    digitCols.forEach((col, idx) => {
      col.firstElementChild.textContent = idx === 0 ? '1' : '0';
    });
    if (fillEl) fillEl.style.transform = 'scaleX(1)';
    setTimeout(() => {
      loader.classList.add('is-exiting');
      window.dispatchEvent(new CustomEvent('ly:loader-exit'));
      setTimeout(() => loader.classList.add('is-finished'), 220);
    }, 300);
    return;
  }

  const timers = [];
  const anims = [];
  const later = (ms, fn) => timers.push(setTimeout(fn, ms));
  const animate = (el, keyframes, opts) => {
    const a = el.animate(keyframes, { fill: 'forwards', ...opts });
    anims.push(a);
    return a;
  };

  function rollDigit(col, nextChar, delayMs) {
    const prevSpan = col.lastElementChild;
    const nextSpan = document.createElement('span');
    nextSpan.textContent = nextChar;
    nextSpan.style.display = 'block';

    if (prevSpan) {
      Object.assign(prevSpan.style, { position: 'absolute', left: '0px', top: '0px' });
      const outAnim = prevSpan.animate(
        [{ transform: 'translateY(0%)' }, { transform: 'translateY(-110%)' }],
        { duration: 520, delay: delayMs, easing: EASE_OUT_EXPO, fill: 'both' }
      );
      outAnim.onfinish = () => prevSpan.remove();
      anims.push(outAnim);
    }

    col.appendChild(nextSpan);
    animate(
      nextSpan,
      [{ transform: 'translateY(110%)' }, { transform: 'translateY(0%)' }],
      { duration: 520, delay: delayMs, easing: EASE_OUT_EXPO, fill: 'both' }
    );
  }

  let currentValue = 0;
  function setValue(nextValue) {
    const prevStr = String(currentValue).padStart(3, '0');
    const nextStr = String(nextValue).padStart(3, '0');
    digitCols.forEach((col, colIndex) => {
      if (prevStr[colIndex] !== nextStr[colIndex]) {
        rollDigit(col, nextStr[colIndex], (2 - colIndex) * 45);
      }
    });
    if (fillEl) {
      fillEl.style.transform = `scaleX(${nextValue / 100})`;
    }
    currentValue = nextValue;
  }

  function exitLoader() {
    digitCols.forEach((col, idx) => {
      const activeSpan = col.lastElementChild;
      if (activeSpan) {
        animate(
          activeSpan,
          [{ transform: 'translateY(0%)' }, { transform: 'translateY(-110%)' }],
          { duration: 650, delay: idx * 60, easing: EASE_IN_EXPO }
        );
      }
    });

    if (counterEl) {
      animate(counterEl, [{ opacity: 1 }, { opacity: 0 }], {
        duration: 450,
        delay: 250,
        easing: 'ease'
      });
    }

    if (fillEl) {
      fillEl.style.transition = 'none';
      fillEl.style.transformOrigin = 'center';
      animate(
        fillEl,
        [{ transform: fillEl.style.transform || 'scaleX(1)' }, { transform: 'scaleX(0)' }],
        { duration: 650, easing: EASE_OUT_EXPO }
      );
    }

    fadeEls.forEach((el) => {
      animate(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 350, easing: 'ease' });
    });

    later(720, () => {
      loader.classList.add('is-exiting');
      if (backdrop) {
        animate(backdrop, [{ opacity: 1 }, { opacity: 0 }], { duration: 900, easing: 'ease' });
      }
      window.dispatchEvent(new CustomEvent('ly:loader-exit'));
      later(960, () => {
        loader.classList.add('is-finished');
      });
    });
  }

  // Fade in corner captions + metadata
  fadeEls.forEach((el) => {
    animate(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 100, easing: 'ease' });
  });

  // Mila Stone milestone cadence (000 -> 096 over ~2.26s, then smoothly to 100 once loaded)
  const milestones = [
    [300, 7],
    [560, 18],
    [800, 26],
    [1080, 41],
    [1320, 53],
    [1560, 68],
    [1780, 74],
    [2020, 89],
    [2260, 96]
  ];
  milestones.forEach(([ms, val]) => later(ms, () => setValue(val)));

  later(2560, () => {
    let holdVal = 96;
    const checkFinish = () => {
      if (pageLoaded || holdVal >= 99) {
        setValue(100);
        later(480, exitLoader);
        return;
      }
      holdVal += 1;
      setValue(holdVal);
      later(380, checkFinish);
    };
    checkFinish();
  });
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

  // On mobile/tablet touch viewports, keep first Studio Focus topic selected by default so related project cards are immediately visible
  if (window.innerWidth <= 1024 && items.length) {
    pinnedBtn = items[0];
    showItem(items[0]);
  }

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
