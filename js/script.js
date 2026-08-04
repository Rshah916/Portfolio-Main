/* ─────────────────────────────────────────────
   Rishi Shah — Portfolio Script
   Animations inspired by juanmora.co
   Stack: Lenis smooth scroll + GSAP ScrollTrigger
───────────────────────────────────────────── */

/* ── Loader ── */
const loader = document.querySelector('.loader');
window.addEventListener('load', () => setTimeout(() => loader.classList.add('done'), 1150));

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

  /* ── 2. Starting 3D angles — outer cards tilt most, centre is flat ── */
  const cardStarts = [
    { rotateX: 58, rotateY: 18, y: 48 },
    { rotateX: 74, rotateY: 5, y: 32 },
    { rotateX: 90, rotateY: 0, y: 18 },
    { rotateX: 74, rotateY: -5, y: 32 },
    { rotateX: 58, rotateY: -18, y: 48 },
  ];

  /* ── 3. Set initial 3D state immediately (before scroll) ── */
  const landingSection = document.querySelector('.landing-pages');
  const cards = landingSection ? Array.from(landingSection.querySelectorAll('.landing-card')) : [];

  cards.forEach((card, i) => {
    const s = cardStarts[i] || cardStarts[2]; // fallback to flat if more than 5 cards
    gsap.set(card, {
      rotateX: s.rotateX,
      rotateY: s.rotateY,
      y: s.y,
      transformOrigin: '50% 100%',
      transformPerspective: 1560,
    });
  });

  /* ── 4. Split the heading words and set initial colour ── */
  const headingEl = landingSection ? landingSection.querySelector('.js-split-heading') : null;
  const words = splitWords(headingEl);
  gsap.set(words, { color: 'var(--rose)' });

  /* ── 5. GSAP timeline scrubbed to scroll ── */
  if (landingSection && cards.length) {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: landingSection,
        start: 'top 55%',   // animation starts when section top hits 55% of viewport
        end: 'top 5%',    // animation completes when section top hits 5% of viewport
        scrub: 1.2,          // smooth tie to scroll position
      }
    });

    // Cards rotate upright
    tl.to(cards, {
      rotateX: 0,
      rotateY: 0,
      y: 0,
      ease: 'power2.inOut',
      duration: 1,
      stagger: 0.05,
    }, 0);

    // Words colour-shift from accent → ink, staggered
    if (words.length) {
      tl.to(words, {
        color: 'var(--ink)',
        ease: 'none',
        stagger: 0.15,
        duration: 0.6,
      }, 0.1);
    }
  }

  /* ── 6. Subtle parallax on the intro heading ── */
  if (headingEl) {
    gsap.to(headingEl, {
      yPercent: -12,
      ease: 'none',
      scrollTrigger: {
        trigger: landingSection,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      }
    });
  }

  const studySection = document.querySelector('.ux-case-studies');
  const studyCards = studySection ? Array.from(studySection.querySelectorAll('.study-card')) : [];
  const studyHeading = studySection ? studySection.querySelector('.js-split-heading') : null;
  const studyWords = splitWords(studyHeading);

  if (studySection && studyCards.length) {
    // Trigger off the CARD RAIL, not the section header —
    // this ensures the animation fires exactly when the cards enter view.
    const studyRail = studySection.querySelector('.case-study-rail') || studySection;

    // Cards start hidden below, tilted back
    gsap.set(studyCards, {
      y: 120,
      rotateX: 28,
      opacity: 0,
      transformOrigin: '50% 100%',
      transformPerspective: 1400,
    });

    gsap.set(studyWords, { color: 'var(--rose)' });

    // Scrub the animation as the card rail scrolls from the viewport bottom to 30% from top.
    // This means the full animation plays while the cards are actually on screen.
    const studyTl = gsap.timeline({
      scrollTrigger: {
        trigger: studyRail,
        start: 'top bottom',   // fires the moment the card rail enters the viewport
        end: 'top 30%',        // completes when the rail is 30% from top (cards well in view)
        scrub: 2,              // smooth lag tied to scroll speed
      }
    });

    // Phase 1: cards rise + rotate upright + fade in, staggered left-to-right
    studyTl.to(studyCards, {
      y: 0,
      rotateX: 0,
      opacity: 1,
      ease: 'power3.out',
      duration: 1,
      stagger: 0.1,
    }, 0);

    // Phase 2: heading words colour-shift from muted → full ink
    if (studyWords.length) {
      studyTl.to(studyWords, {
        color: 'var(--ink)',
        ease: 'none',
        stagger: 0.14,
        duration: 0.7,
      }, 0.05);
    }
  }

  /* ── 7. Pre-footer CTA Banner 3D Scroll Stand Animation ── */
  const ctaBanner = document.querySelector('.cta-banner');
  if (ctaBanner) {
    gsap.set(ctaBanner, {
      rotateX: 18,
      y: 70,
      scale: 0.94,
      transformOrigin: '50% 100%',
      transformPerspective: 1400,
    });

    gsap.to(ctaBanner, {
      rotateX: 0,
      y: 0,
      scale: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.cta-banner-wrapper',
        start: 'top 85%',
        end: 'top 30%',
        scrub: 1.2,
      }
    });
  }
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


