/**
 * Rotary Phone Dial Project Selector for Rishi Shah Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
  const projects = [
    {
      id: 'saucer',
      num: '01',
      title: 'Saucer — Smarter Cooking Companion',
      category: 'UX Case Study / Mobile App',
      desc: 'Research-led cooking app designed to streamline meal planning, pantry tracking, and step-by-step guidance.',
      img: 'assets/case-saucer.png',
      links: [
        { label: 'Behance Case Study ↗', url: 'https://www.behance.net/gallery/251138849/SAUCER-A-Smarter-Cooking-Companion-App' },
        { label: 'Figma Prototype ↗', url: 'https://www.figma.com/proto/Ri51hD9hvr0TAmnC9CKl79/Saucer--Recipe-App?node-id=9192-3221&viewport=761%2C411%2C0.11&t=XUtixiIDZJPOruR1-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=9262%3A6708&page-id=7020%3A3894' }
      ]
    },
    {
      id: 'fintech',
      num: '02',
      title: 'Fintech Travel Insurance',
      category: 'UX Case Study / Website Redesign',
      desc: 'Complete website redesign making complex policy options clear, transparent, and effortlessly buyable.',
      img: 'assets/case-fintech.png',
      links: [
        { label: 'Behance Case Study ↗', url: 'https://www.behance.net/gallery/247076405/Fintech-UX-Case-Study-Website-Redesign' }
      ]
    },
    {
      id: 'nuccad',
      num: '03',
      title: 'Nuccad — Community Cause UX',
      category: 'UX Studio Project / Social',
      desc: 'Community connection platform bringing local neighborhoods together through shared social causes.',
      img: 'assets/case-nuccad.png',
      links: [
        { label: 'Behance Case Study ↗', url: 'https://www.behance.net/gallery/245405945/Nuccad-Connection-is-where-community-begins' }
      ]
    },
    {
      id: 'pulse',
      num: '04',
      title: 'Pulse Watch — Smartwatch UX',
      category: 'Smartwatch UX / Health Tech',
      desc: 'Glanceable health metrics and real-time vital tracking UI crafted for small smartwatch screens.',
      img: 'assets/case-pulse.png',
      links: [
        { label: 'Behance Case Study ↗', url: 'https://www.behance.net/gallery/244216907/Pulse-Watch-UXUI-Case-Study-Smartwatch-Design' }
      ]
    },
    {
      id: 'fitedge',
      num: '05',
      title: 'FitEdge — Your Own Way to Be Fit',
      category: 'Fitness App / Gamified UX',
      desc: 'Personalized workout tracking with micro-interactions and habit-building gamification.',
      img: 'assets/case-fitedge.png',
      links: [
        { label: 'Behance Case Study ↗', url: 'https://www.behance.net/gallery/238937095/Your-Own-Way-to-Be-Fit' },
        { label: 'Figma Prototype ↗', url: 'https://www.figma.com/proto/jUpS8G6kVioR6BzMl6b4cC/Fitness-App?node-id=158-6749&viewport=383%2C215%2C0.04&t=UcfTN67jsjdbZwN2-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=158%3A6777&page-id=0%3A1' }
      ]
    },
    {
      id: 'tattoo-saloon',
      num: '06',
      title: 'Tattoo Saloon Interface',
      category: 'Landing Page / Visual Design',
      desc: 'Edgy body art studio storefront featuring dark gothic typography, portfolio showcase, and appointment booking flow.',
      img: 'assets/landing-tattoo.png',
      links: [
        { label: 'Figma Prototype ↗', url: 'https://www.figma.com/proto/RiMATq19voakmx8siSYm0R/Tatoo-Saloon?node-id=5-18357&viewport=103%2C83%2C0.12&t=kiXuIT8lL9qbYs4F-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1' }
      ]
    },
    {
      id: 'plant-haven',
      num: '07',
      title: 'Plant Haven Interface',
      category: 'Landing Page / E-commerce UX',
      desc: 'Botanical e-commerce digital storefront layout exploring smooth green micro-interactions and plant care guidance.',
      img: 'assets/landing-plant.png',
      links: [
        { label: 'Figma Prototype ↗', url: 'https://www.figma.com/proto/Yw2gxfVDNiEwDnZQHgYI2B/Plant-Website?node-id=0-1520&p=f&viewport=45%2C253%2C0.04&t=l11rlNmLF6SeNFye-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1' }
      ]
    },
    {
      id: 'sneakers',
      num: '08',
      title: 'Nike Shoe Store Concept',
      category: 'E-commerce / Landing Page',
      desc: 'Bold footwear storefront experience designed for high-heat sneaker launches and interactive product showcases.',
      img: 'assets/landing-shoe.png',
      links: [
        { label: 'Figma Prototype ↗', url: 'https://www.figma.com/proto/sW938jrpdM74uezz7LB1J5/Shoe-website?node-id=39-3&viewport=-760%2C341%2C0.31&t=wVZKNzkcyWnaoIVx-1&scaling=min-zoom&content-scaling=fixed&page-id=12%3A2' }
      ]
    },
    {
      id: 'minimalist',
      num: '09',
      title: 'More Minimalist Interiors',
      category: 'Landing Page / Visual Design',
      desc: 'Architectural interior design studio landing page with spatial grid hierarchy.',
      img: 'assets/landing-02.png',
      links: [
        { label: 'Figma Prototype ↗', url: 'https://www.figma.com/proto/lke6ARmaH7IUrKe8hvTm0L/Landing-Page?node-id=47-27&viewport=547%2C81%2C0.11&t=ZmXXO8raAyymu8RP-1&scaling=min-zoom&content-scaling=fixed&page-id=47%3A26' }
      ]
    },
    {
      id: 'collect-more',
      num: '10',
      title: 'Collect More — Sneaker Vault',
      category: 'E-commerce / Landing Page',
      desc: 'High-energy footwear drop experience designed for rare sneaker collectors.',
      img: 'assets/landing-03.png',
      links: [
        { label: 'Figma Prototype ↗', url: 'https://www.figma.com/proto/lke6ARmaH7IUrKe8hvTm0L/Landing-Page?node-id=1-8222&viewport=331%2C100%2C0.02&t=3TdGT4yowgYHworz-1&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=1%3A10954&page-id=1%3A8219' }
      ]
    },
    {
      id: 'plant',
      num: '10',
      title: 'Plant Website Exploration',
      category: 'Figma Design / Layout Study',
      desc: 'Organic, botanical digital storefront layout exploring smooth micro-animations.',
      img: 'assets/case-saucer.png',
      links: [
        { label: 'Figma Design ↗', url: 'https://www.figma.com/design/Yw2gxfVDNiEwDnZQHgYI2B/Plant-Website?node-id=0-1&t=hVEab21GTHW6l5WK-1' }
      ]
    },
    {
      id: 'parallax',
      num: '11',
      title: 'Parallax Motion Website',
      category: 'Figma Experiment / Motion',
      desc: 'Multi-layer scroll depth and spatial parallax interaction study.',
      img: 'assets/landing-02.png',
      links: [
        { label: 'Figma Motion File ↗', url: 'https://www.figma.com/design/0aAbnsCE2XvwowFiwFeeRv/Parallx-Website?node-id=0-1&t=Su7IBi3Ejgdiib8U-1' }
      ]
    },
    {
      id: 'stream',
      num: '12',
      title: 'Stream Redesign & Polish',
      category: 'Figma Concept / UI Overhaul',
      desc: 'Video streaming platform interface redesign with refined dark-mode contrast.',
      img: 'assets/case-pulse.png',
      links: [
        { label: 'Figma File ↗', url: 'https://www.figma.com/design/xnyBs0YLnm5MSKDJtUVJGZ/Stream-Redesigned-improved?node-id=0-1&t=XMuy23wHDvshLIqT-1' }
      ]
    }
  ];

  const rotaryWheel = document.getElementById('rotaryWheel');
  const rotaryDisplayHeading = document.getElementById('rotaryDisplayHeading');
  const rotaryDisplaySub = document.getElementById('rotaryDisplaySub');
  const activeCardContainer = document.getElementById('rotaryActiveCard');

  if (!rotaryWheel || !activeCardContainer) return;

  let currentRotation = 0;
  let activeIndex = 0;

  function updateProjectView(index) {
    const proj = projects[index];
    if (!proj) return;

    activeIndex = index;

    // Update central dial screen text
    if (rotaryDisplayHeading) {
      rotaryDisplayHeading.textContent = proj.title;
    }
    if (rotaryDisplaySub) {
      rotaryDisplaySub.textContent = `${proj.num} / ${proj.category}`;
    }

    // Highlight active hole
    const holes = document.querySelectorAll('.rotary-hole');
    holes.forEach((h, i) => {
      if (i === index) {
        h.classList.add('is-active');
      } else {
        h.classList.remove('is-active');
      }
    });

    // Render inspect card below dialer
    activeCardContainer.innerHTML = `
      <div class="rotary-inspect-card">
        <div class="inspect-media">
          <img src="${proj.img}" alt="${proj.title}">
        </div>
        <div class="inspect-body">
          <div class="inspect-meta">
            <span class="inspect-num">${proj.num}</span>
            <span class="inspect-tag">${proj.category}</span>
          </div>
          <h2>${proj.title}</h2>
          <p>${proj.desc}</p>
          <div class="inspect-actions">
            ${proj.links.map(l => `<a href="${l.url}" target="_blank" rel="noreferrer" class="btn-inspect">${l.label}</a>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // Handle dial rotation on clicking a hole
  const holes = document.querySelectorAll('.rotary-hole');
  const totalHoles = projects.length;
  const angleStep = 360 / totalHoles;

  holes.forEach((hole, index) => {
    hole.addEventListener('click', () => {
      // Calculate target angle to rotate selected hole to top position
      const targetAngle = -index * angleStep;
      currentRotation = targetAngle;
      rotaryWheel.style.transform = `rotate(${currentRotation}deg)`;

      // Update active view
      updateProjectView(index);
    });
  });

  // Filter tabs handler for grid below
  const filterBtns = document.querySelectorAll('.filter-tab-btn');
  const projectCards = document.querySelectorAll('.grid-project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const type = card.getAttribute('data-type');
        if (filter === 'all' || type === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Initialize with first project
  updateProjectView(0);
});
