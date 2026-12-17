/* ─────────────────────────────────────────────
   Rishi Shah — Portfolio Script
   Animations inspired by juanmora.co
   Stack: Lenis smooth scroll + GSAP ScrollTrigger
───────────────────────────────────────────── */

/* ── Loader (Kinetic counter + staggered curtain reveal) ── */
(function initPreloader() {
  const loader = document.querySelector('#siteLoader') || document.querySelector('.loader');
  if (!loader) return;

  const countEl = document.getElementById('loaderCount');
  const fillEl = document.getElementById('loaderTrackFill');
  const statusEl = document.getElementById('loaderStatus');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const stages = [
    [0, 'INITIALIZING STUDIO'],
    [28, 'CALIBRATING GRID'],
    [62, 'MOUNTING CASE STUDIES'],
    [88, 'POLISHING INTERACTIONS'],
    [100, 'READY']
  ];

  let pageLoaded = document.readyState === 'complete';
  window.addEventListener('load', () => { pageLoaded = true; });
  // Safety net so slow external images/fonts never stall the loader
  setTimeout(() => { pageLoaded = true; }, 2200);

  const duration = prefersReduced ? 300 : 1450;
  const start = performance.now();

  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  function finishLoader() {
    loader.classList.add('is-ready');
    setTimeout(() => {
      loader.classList.add('is-exiting');
      setTimeout(() => {
        loader.classList.add('is-finished');
      }, prefersReduced ? 300 : 1150);
    }, prefersReduced ? 50 : 180);
  }

  function tick(now) {
    const elapsed = now - start;
    const rawProgress = Math.min(elapsed / duration, 1);
    let value = Math.round(easeOutQuart(rawProgress) * 100);

    // Hold briefly at 94% until page resources finish (or safety timeout fires)
    if (!pageLoaded && value > 94) {
      value = 94;
    }

    if (countEl) countEl.textContent = String(value).padStart(2, '0');
    if (fillEl) fillEl.style.width = `${value}%`;

    if (statusEl) {
      for (let i = stages.length - 1; i >= 0; i--) {
        if (value >= stages[i][0]) {
          statusEl.textContent = stages[i][1];
          break;
        }
      }
    }

    if (value >= 100 && pageLoaded) {
      finishLoader();
    } else {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
})();

/* ── Year ── */
const yearEl2 = document.querySelector('#year'); if (yearEl2) yearEl2.textContent = new Date().getFullYear();

/* ── Juan Mora style nav pill — indicator animation ── */
const pill = document.querySelector('.jm-pill');
const indicator = pill ? pill.querySelector('.jm-indicator') : null;
const pillLinks = pill ? Array.from(pill.querySelectorAll('a')) : [];
const homeLink = pill ? pill.querySelector('.jm-home') : null;

const moveIndicator = (target) => {
  if (!target || !indicator || !pill) return;
  const pillRect = pill.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  indicator.style.width = `${targetRect.width}px`;
  indicator.style.transform = `translateX(${targetRect.left - pillRect.left}px)`;
  indicator.style.opacity = '1';
};

const defaultPillTarget = () => {
  /* On scroll: highlight About or Work if their section is in view, else highlight home RS logo */
  const aboutSec = document.querySelector('#about');
  const workSec = document.querySelector('#work');
  const threshold = window.innerHeight * 0.5;

  if (aboutSec) {
    const rect = aboutSec.getBoundingClientRect();
    if (rect.top < threshold && rect.bottom > 100) {
      return pill.querySelector('a[href="about.html"]') || pill.querySelector('a[href*="about"]');
    }
  }

  if (workSec) {
    const rect = workSec.getBoundingClientRect();
    if (rect.top < threshold && rect.bottom > 100) {
      return pill.querySelector('a[href="work.html"]') || pill.querySelector('a[href*="work"]');
    }
  }

  const current = pill.querySelector('.is-current');
  if (current && current.offsetParent !== null) return current;
  return homeLink && homeLink.offsetParent !== null ? homeLink : pill.querySelector('a:not(.jm-home)');
};

const settleIndicator = () => moveIndicator(defaultPillTarget());

pillLinks.forEach(link => {
  link.addEventListener('mouseenter', () => moveIndicator(link));
  link.addEventListener('focus',      () => moveIndicator(link));
});
if (pill) pill.addEventListener('mouseleave', settleIndicator);
window.addEventListener('scroll', settleIndicator, { passive: true });
window.addEventListener('resize', settleIndicator);
window.addEventListener('load',   settleIndicator);
requestAnimationFrame(settleIndicator);

/* Contact form handling lives in js/emailjs-contact.js */

/* ────────────────────────────────────────────
   GSAP + ScrollTrigger registration
──────────────────────────────────────────── */
gsap.registerPlugin(ScrollTrigger);

/* ────────────────────────────────────────────
   Lenis smooth scroll
   Integrate with GSAP ticker so ScrollTrigger
   reads the Lenis scroll position correctly.
──────────────────────────────────────────── */
let lenis;
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, smoothWheel: true });

  // Bridge Lenis → ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ────────────────────────────────────────────
   Magnetic buttons
──────────────────────────────────────────── */
if (matchMedia('(pointer:fine)').matches) {
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.12}px, ${(e.clientY - r.top - r.height / 2) * 0.12}px)`;
    });
    el.addEventListener('mouseleave', () => el.style.transform = 'translate(0,0)');
  });
}

/* ────────────────────────────────────────────
   Generic scroll reveals (IntersectionObserver)
──────────────────────────────────────────── */
const caseCards = document.querySelectorAll('.case-card');
const cardObserver = new IntersectionObserver((entries) =>
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('in-view'); cardObserver.unobserve(entry.target); }
  }), { threshold: 0.18 });
caseCards.forEach(card => cardObserver.observe(card));
const revealTargets = document.querySelectorAll('.landing-intro,.case-study-intro,.heading,.about-copy,.contact');
const revealObserver = new IntersectionObserver(entries =>
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
  }), { threshold: 0.16 });
revealTargets.forEach(el => { el.classList.add('scroll-reveal'); revealObserver.observe(el); });

/* ── Work-gateway section reveal ── */
const workGateway = document.querySelector('.work-gateway');
if (workGateway) {
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) entry.target.classList.add('in-view');
  }, { threshold: 0.15 }).observe(workGateway);
}

/* ────────────────────────────────────────────
   GitHub repos
──────────────────────────────────────────── */
const repos = document.querySelector('#repos');
fetch('https://api.github.com/users/Rshah916/repos?sort=updated&per_page=6')
  .then(r => r.ok ? r.json() : Promise.reject())
  .then(items => {
    if (!items.length) throw 0;
    repos.innerHTML = items.map((x, i) =>
      `<a class="repo" href="${x.homepage || x.html_url}" target="_blank" rel="noreferrer"><small>0${i + 1}</small><span><h3>${x.name.replaceAll('-', ' ')}</h3><p>${x.description || 'View project on GitHub'}</p></span><b>↗</b></a>`
    ).join('');
  })
  .catch(() => repos.innerHTML = '<a class="repo" href="https://github.com/Rshah916" target="_blank" rel="noreferrer"><small>01</small><span><h3>View GitHub projects</h3><p>Explore the latest work and code.</p></span><b>↗</b></a>');

/* ────────────────────────────────────────────
   JUAN MORA STYLE — 3D Scroll Stand Animation
   Cards start tilted on a 3D "floor" and
   rotate upright as the user scrolls into view.
──────────────────────────────────────────── */

// Only run on desktop — mobile uses swipe layout
if (!matchMedia('(max-width: 700px)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {

  /* ── 1. Vanilla word splitter (no premium plugin needed) ── */
  function splitWords(el) {
    if (!el) return [];
    const raw = el.innerHTML;
    // preserve <br> tags, split everything else by whitespace
    const parts = raw.split(/(<br\s*\/?>)/gi);
    el.innerHTML = parts.map(part => {
      if (/^<br/i.test(part)) return part;
      return part.trim()
        ? part.trim().split(/\s+/)
          .map(w => `<span class="split-word">${w}</span>`)
          .join(' ')
        : part;
    }).join('');
    return Array.from(el.querySelectorAll('.split-word'));
  }

  /* ── 3. Split-heading scroll animations ── */
  document.querySelectorAll('.landing-pages, .hero-explorations, .ux-case-studies').forEach(landingSection => {
    const headingEl = landingSection.querySelector('.js-split-heading');
    if (!headingEl) return;
    const words = splitWords(headingEl);
    gsap.set(words, { color: 'var(--rose)' });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: landingSection,
        start: 'top 65%',
        end: 'top 20%',
        scrub: 1.2,
      }
    });

    if (words.length) {
      tl.to(words, {
        color: 'var(--ink)',
        ease: 'none',
        stagger: 0.15,
        duration: 0.6,
      }, 0);
    }

    gsap.to(headingEl, {
      yPercent: -10,
      ease: 'none',
      scrollTrigger: {
        trigger: landingSection,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      }
    });
  });

  /* ── 4. Live Big Rectangle Box Preview on Click & Marquee Hover Controller ── */
  const liveBox = document.getElementById('live-big-preview-box');
  const liveOverlay = document.getElementById('livePrevOverlay');
  const liveClose = document.getElementById('livePrevClose');
  const liveImg = document.getElementById('livePrevImg');
  const liveVideo = document.getElementById('livePrevVideo');
  const liveTitle = document.getElementById('livePrevTitle');
  const liveUrl = document.getElementById('livePrevUrl');
  const liveBtn = document.getElementById('livePrevBtn');
  const liveBtnText = document.getElementById('livePrevBtnText');

  function openBigPreview(card) {
    if (!liveBox) return;
    const img = card.querySelector('img');
    const titleEl = card.querySelector('b');
    const href = card.getAttribute('href') || '#';
    const videoSrc = card.getAttribute('data-video');

    const title = titleEl ? titleEl.textContent.trim() : (img?.alt || 'Project Preview');
    const isBehance = href.includes('behance');
    const cleanUrl = isBehance ? 'behance.net/gallery/' + title.toLowerCase().replace(/\s+/g, '-') : 'figma.com/proto/' + title.toLowerCase().replace(/\s+/g, '-');
    const btnLabel = isBehance ? 'Open Behance Study' : 'Open Prototype';

    if (videoSrc && liveVideo) {
      if (liveImg) liveImg.style.display = 'none';
      liveVideo.style.display = 'block';
      liveVideo.src = videoSrc;
      liveVideo.currentTime = 0;
      liveVideo.play().catch(() => {});
    } else {
      if (liveVideo) {
        liveVideo.pause();
        liveVideo.style.display = 'none';
        liveVideo.removeAttribute('src');
      }
      if (liveImg && img) {
        liveImg.style.display = 'block';
        liveImg.src = img.src;
      }
    }

    if (liveTitle) liveTitle.textContent = title;
    if (liveUrl) liveUrl.textContent = cleanUrl;
    if (liveBtn) liveBtn.href = href;
    if (liveBtnText) liveBtnText.textContent = btnLabel;

    liveBox.classList.add('is-active');
    liveBox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (window.lenis && typeof window.lenis.stop === 'function') {
      window.lenis.stop();
    }
  }

  function closeBigPreview() {
    if (!liveBox || !liveBox.classList.contains('is-active')) return;

    if (liveVideo) {
      liveVideo.pause();
      liveVideo.currentTime = 0;
    }

    liveBox.classList.remove('is-active');
    liveBox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (window.lenis && typeof window.lenis.start === 'function') {
      window.lenis.start();
    }
  }

  document.querySelectorAll('.landing-card, .study-card').forEach(card => {
    // Hover: pause marquee rail
    card.addEventListener('mouseenter', () => {
      const track = card.closest('.marquee-rail-track');
      if (track) track.classList.add('is-paused');
    });

    card.addEventListener('mouseleave', () => {
      const track = card.closest('.marquee-rail-track');
      if (track) track.classList.remove('is-paused');
    });

    // Click: open Big Rectangle Box Preview
    card.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openBigPreview(card);
    });
  });

  if (liveClose) liveClose.addEventListener('click', closeBigPreview);
  if (liveOverlay) liveOverlay.addEventListener('click', closeBigPreview);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeBigPreview();
  });
}

/* ── 8. Pre-footer CTA Banner Hover & Custom Cursor Dialog (Juan Mora Style) ── */
(function initCtaBannerCursor() {
  const ctaBanners = document.querySelectorAll('.cta-banner');
  if (!ctaBanners.length) return;

  // Create floating cursor dialog pill badge if not already in DOM
  let dialog = document.querySelector('.cta-cursor-dialog');
  if (!dialog) {
    dialog = document.createElement('div');
    dialog.className = 'cta-cursor-dialog';
    dialog.setAttribute('aria-hidden', 'true');
    dialog.innerHTML = `
      <div class="cta-cursor-dialog__box">
        <span class="cta-cursor-dialog__text">Copy my Email</span>
      </div>
    `;
    document.body.appendChild(dialog);
  } else {
    dialog.innerHTML = `
      <div class="cta-cursor-dialog__box">
        <span class="cta-cursor-dialog__text">Copy my Email</span>
      </div>
    `;
  }

  const dialogText = dialog.querySelector('.cta-cursor-dialog__text');
  let copyTimeout = null;

  let targetX = 0, targetY = 0;
  let currentX = 0, currentY = 0;
  let isTracking = false;

  const updateCursorPos = () => {
    if (!isTracking) return;
    currentX += (targetX - currentX) * 0.25;
    currentY += (targetY - currentY) * 0.25;
    dialog.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
    requestAnimationFrame(updateCursorPos);
  };

  ctaBanners.forEach(banner => {
    banner.addEventListener('mouseenter', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      currentX = targetX;
      currentY = targetY;
      dialog.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      dialog.classList.add('is-visible');
      if (!isTracking) {
        isTracking = true;
        requestAnimationFrame(updateCursorPos);
      }
    });

    banner.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    });

    banner.addEventListener('mouseleave', () => {
      dialog.classList.remove('is-visible');
      isTracking = false;
    });

    banner.addEventListener('click', (e) => {
      const email = 'shahrishi2020@gmail.com';
      
      // Copy email to clipboard
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = email;
        document.body.appendChild(textArea);
        textArea.select();
        try { document.execCommand('copy'); } catch(err) {}
        document.body.removeChild(textArea);
      }

      // Visual feedback on the blue pill badge
      dialog.classList.add('is-copied');
      if (dialogText) dialogText.textContent = 'Email Copied! ✉️';

      if (copyTimeout) clearTimeout(copyTimeout);
      copyTimeout = setTimeout(() => {
        dialog.classList.remove('is-copied');
        if (dialogText) dialogText.textContent = 'Copy my Email';
      }, 2400);

      // Open mail client
      setTimeout(() => {
        window.location.href = `mailto:${email}`;
      }, 150);
    });
  });
})();


