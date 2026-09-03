/* ─────────────────────────────────────────────
   Rishi Shah Portfolio — Slide-Over Side Preview Script
   Active ONLY on index.html: Card click → Slide open side preview drawer with image
───────────────────────────────────────────── */

(function () {
  'use strict';

  // Do not run on work.html or about.html
  if (location.pathname.includes('work.html') || document.body.classList.contains('work-launch-body')) {
    return;
  }

  // Rich description mappings for projects
  const PROJECT_DESCRIPTIONS = {
    'tattoo': 'An edgy, high-contrast digital experience crafted for a modern body art studio. Explores dark mode hierarchy, bold serif headings, and smooth vertical layout rhythm.',
    'plant': 'A serene e-commerce landing page exploration celebrating botany, organic color palettes, and intuitive product discovery cards.',
    'shoe': 'A dynamic footwear collection showcase highlighting high-impact product photography, interactive feature callouts, and clean layout grids.',
    'minimalist': 'A sleek interior design agency portfolio layout emphasizing whitespace, architectural grid alignment, and typography-first storytelling.',
    'collect': 'An interactive sneaker collection showcase focusing on vibrant color accents and high-energy ecommerce banners.',
    'eqt': 'High-impact visual hero concept for Adidas EQT Cushion ADV, balancing industrial typography with dynamic footwear framing.',
    'cloche': 'Minimalist lighting hero section exploring soft ambient lighting aesthetics, elegant serif typography, and product focus.',
    'spring': 'SS18 fashion reunion hero section featuring editorial imagery, warm spring tones, and floating navigation accents.',
    'nomos': 'Luxury timepiece hero section showcasing Swiss watchcraft precision, clean monospace detail tags, and dark watch face contrast.',
    'demobaza': 'Futuristic streetwear fashion hero exploration with raw textural overlays, avant-garde typography, and dark aesthetics.',
    'saucer': 'A smarter cooking companion app UX case study detailing recipe personalization, step-by-step interactive guidance, and smart grocery list integration.',
    'fintech': 'A comprehensive travel insurance and fintech app redesign focusing on clear financial metrics, trust building, and frictionless onboarding flows.',
    'nuccad': 'A social impact UX platform connecting local community volunteers, local initiatives, and neighborhood aid networks.',
    'pulse': 'A smartwatch OS and health monitoring companion app designed for real-time biometric tracking, glanceable widgets, and dark OLED UI.',
    'fitedge': 'A personalized fitness and workout tracking app case study with custom progress charts, workout builders, and gamified streak rewards.',
    'fit': 'A personalized fitness and workout tracking app case study with custom progress charts, workout builders, and gamified streak rewards.'
  };

  function getProjectDescription(title, alt) {
    const text = (title + ' ' + (alt || '')).toLowerCase();
    for (const key in PROJECT_DESCRIPTIONS) {
      if (text.includes(key)) {
        return PROJECT_DESCRIPTIONS[key];
      }
    }
    return 'Selected design exploration featuring custom visual hierarchy, interactive UI components, and tailored product presentation.';
  }

  // Inject Side Panel HTML into DOM if not present
  function initModalHTML() {
    if (document.getElementById('project-preview-modal')) return;

    const modalHTML = `
      <div id="project-preview-modal" class="project-preview-modal" aria-hidden="true" role="dialog" aria-modal="true">
        <div class="project-preview-overlay"></div>
        <div class="project-preview-card" id="prevModalCard">
          <div class="project-preview-header">
            <span class="project-preview-tag" id="prevModalTag">01 / SIDE PREVIEW</span>
            <button class="project-preview-close" id="prevModalClose" aria-label="Close side preview">&times;</button>
          </div>
          
          <div class="project-preview-body">
            <div class="project-preview-media">
              <img src="" alt="" id="prevModalImg" class="project-preview-img">
            </div>
            
            <div class="project-preview-info">
              <h3 class="project-preview-title" id="prevModalTitle">Project Title</h3>
              <p class="project-preview-desc" id="prevModalDesc">Detailed description about this project showcase.</p>
              
              <div class="project-preview-meta-grid">
                <div class="preview-meta-item">
                  <small>YEAR & ROLE</small>
                  <span id="prevMetaRole">2026 / UI & UX Design</span>
                </div>
                <div class="preview-meta-item">
                  <small>PLATFORM</small>
                  <span id="prevMetaPlatform">Figma / Behance</span>
                </div>
              </div>
            </div>
          </div>

          <div class="project-preview-footer">
            <div class="project-preview-actions">
              <a href="#" target="_blank" rel="noreferrer" class="project-preview-btn project-preview-btn--primary" id="prevModalLink">
                <span id="prevModalLinkText">Open Prototype</span> &rarr;
              </a>
              <button class="project-preview-btn project-preview-btn--secondary" id="prevModalSecondaryClose">
                Close Preview
              </button>
            </div>
            <span class="project-preview-hint">Press ESC to exit</span>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
  }

  function openPreview(data) {
    const modal = document.getElementById('project-preview-modal');
    if (!modal) return;

    const tagEl = document.getElementById('prevModalTag');
    const imgEl = document.getElementById('prevModalImg');
    const titleEl = document.getElementById('prevModalTitle');
    const descEl = document.getElementById('prevModalDesc');
    const linkEl = document.getElementById('prevModalLink');
    const linkTextEl = document.getElementById('prevModalLinkText');
    const platformEl = document.getElementById('prevMetaPlatform');

    tagEl.textContent = data.tag || '01 / SIDE PREVIEW';
    imgEl.src = data.imgSrc || '';
    imgEl.alt = data.title || 'Project Preview';
    titleEl.textContent = data.title || 'Project Preview';
    descEl.textContent = data.desc || getProjectDescription(data.title, data.alt);

    const isBehance = data.href && data.href.includes('behance');
    platformEl.textContent = isBehance ? 'Behance Case Study' : 'Figma Prototype';

    linkEl.href = data.href || '#';
    linkTextEl.textContent = data.linkText || (isBehance ? 'Open Behance Case Study' : 'Open Prototype');

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Pause Lenis smooth scroll if active
    if (window.lenis && typeof window.lenis.stop === 'function') {
      window.lenis.stop();
    }
  }

  function closePreview() {
    const modal = document.getElementById('project-preview-modal');
    if (!modal || !modal.classList.contains('is-open')) return;

    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    // Resume Lenis smooth scroll if active
    if (window.lenis && typeof window.lenis.start === 'function') {
      window.lenis.start();
    }
  }

  function setupEventListeners() {
    // Intercept project card clicks ONLY on index.html in capture phase
    document.addEventListener('click', function (e) {
      // Allow clicks on links INSIDE the preview modal itself
      if (e.target.closest('#project-preview-modal')) return;

      const card = e.target.closest('.landing-card, .study-card, .case-card, .project');
      if (!card) return;

      // STOP direct tab opening on card click!
      e.preventDefault();
      e.stopPropagation();

      // Extract card information
      const img = card.querySelector('img');
      const num = card.querySelector('small')?.textContent?.trim() || '01';
      const title = card.querySelector('b, h2, h3, .case-overlay b')?.textContent?.replaceAll('\n', ' ')?.trim() ||
                    img?.alt?.replace('landing page', '')?.replace('hero section', '')?.replace('case study', '')?.trim() || 'Project';
      
      let href = card.getAttribute('href');
      if (!href) {
        const linkInCard = card.querySelector('a[href]');
        if (linkInCard) href = linkInCard.getAttribute('href');
      }

      const actionText = card.querySelector('i, .case-actions a')?.textContent?.trim() || '';
      let linkText = 'Open Prototype';
      if (actionText.toLowerCase().includes('behance') || (href && href.includes('behance'))) {
        linkText = 'Open Behance Case Study';
      } else if (actionText.toLowerCase().includes('case study')) {
        linkText = 'View Case Study';
      }

      const category = href && href.includes('behance') ? 'UX CASE STUDY' : 'FIGMA PROTOTYPE';
      const tag = `PROJECT ${num} / ${category}`;

      openPreview({
        tag: tag,
        imgSrc: img ? img.src : '',
        title: title,
        alt: img ? img.alt : '',
        href: href || '#',
        linkText: linkText
      });
    }, true); // Capture phase prevents direct tab navigation

    // Close event listeners
    document.addEventListener('click', function (e) {
      if (e.target.matches('.project-preview-overlay') || e.target.closest('#prevModalClose') || e.target.closest('#prevModalSecondaryClose')) {
        closePreview();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closePreview();
      }
    });
  }

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initModalHTML();
      setupEventListeners();
    });
  } else {
    initModalHTML();
    setupEventListeners();
  }
})();
