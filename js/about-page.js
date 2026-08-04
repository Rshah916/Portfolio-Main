const yearEl = document.querySelector('#year'); if (yearEl) yearEl.textContent = new Date().getFullYear();

const navPill = document.querySelector('.jm-pill');
const indicator = navPill?.querySelector('.jm-indicator');
const navLinks = [...(navPill?.querySelectorAll('a') || [])];
function moveIndicator(target) {
  if (!target || !indicator || !navPill) return;
  const pillRect = navPill.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  indicator.style.width = `${targetRect.width}px`;
  indicator.style.transform = `translateX(${targetRect.left - pillRect.left}px)`;
  indicator.style.opacity = '1';
}

function getCurrentLink() {
  if (!navPill) return null;
  let active = navPill.querySelector('.is-current');
  if (!active) {
    const path = window.location.pathname.toLowerCase();
    if (path.includes('about')) {
      active = navPill.querySelector('a[href*="about"]');
    } else if (path.includes('work')) {
      active = navPill.querySelector('a[href*="work"]');
    } else {
      active = navPill.querySelector('.jm-home') || navPill.querySelector('a');
    }
  }
  return active;
}

const settleIndicator = () => moveIndicator(getCurrentLink());

if (navPill && indicator) {
  navLinks.forEach(link => {
    link.addEventListener('mouseenter', () => moveIndicator(link));
    link.addEventListener('focus', () => moveIndicator(link));
  });
  navPill.addEventListener('mouseleave', settleIndicator);
  window.addEventListener('load', settleIndicator);
  window.addEventListener('resize', settleIndicator);
  requestAnimationFrame(settleIndicator);
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));

/* Contact form handling lives in js/emailjs-contact.js */

/* CTA Banner Hover Cursor & Copy Email Pill Badge (Works across all pages) */
(function initCtaBannerCursor() {
  const ctaBanners = document.querySelectorAll('.cta-banner');
  if (!ctaBanners.length) return;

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

    banner.addEventListener('click', () => {
      const email = 'shahrishi2020@gmail.com';
      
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

      dialog.classList.add('is-copied');
      if (dialogText) dialogText.textContent = 'Email Copied! ✦';

      clearTimeout(copyTimeout);
      copyTimeout = setTimeout(() => {
        dialog.classList.remove('is-copied');
        if (dialogText) dialogText.textContent = 'Copy my Email';
      }, 1800);
    });
  });
})();
