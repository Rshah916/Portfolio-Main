/* ─────────────────────────────────────────────
   Work Page — Interactive Draggable 2D Canvas
   Drag, scroll/wheel, or arrow keys to explore 18 projects.
   Click any tile to inspect its case study & links.
   ───────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  const projects = [
    {
      id: 'saucer',
      num: '01',
      filter: 'ux',
      category: 'UX CASE STUDY / MOBILE APP',
      title: 'Saucer — Smarter Cooking',
      year: '2025',
      role: 'User Research, UX Strategy, UI & Flows',
      tools: 'Figma, Design System, Prototyping',
      summary: 'Mobile-first recipe discovery and cooking companion designed to help home cooks find, save, and cook recipes with less friction and more confidence.',
      challenge: 'Modern home cooks face decision fatigue across cluttered recipe blogs, struggle with poor content discoverability, and waste time hunting for quick meal filters.',
      approach: 'Executed the full UX process—user research, IA, user flows, wireframes, and a design system—pairing fast filters (Under 15 min, Vegan) with scalable ingredient notes and dark cooking mode.',
      outcome: 'Created an intuitive end-to-end cooking journey from inspiration to preparation that cuts decision fatigue, streamlines meal planning, and keeps recipes saveable at a glance.',
      img: 'assets/case-saucer.png',
      x: 1750, y: 615, w: 620, h: 525,
      links: [
        { label: 'Behance Case Study ↗', url: 'https://www.behance.net/gallery/251138849/SAUCER-A-Smarter-Cooking-Companion-App', primary: true },
        { label: 'Figma Prototype ↗', url: 'https://www.figma.com/proto/Ri51hD9hvr0TAmnC9CKl79/Saucer--Recipe-App?node-id=9192-3221&viewport=761%2C411%2C0.11&t=XUtixiIDZJPOruR1-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=9262%3A6708&page-id=7020%3A3894' }
      ]
    },
    {
      id: 'fintech',
      num: '02',
      filter: 'ux',
      category: 'UX CASE STUDY / WEBSITE REDESIGN',
      title: 'Great Eastern — Travel Insurance',
      year: '2026',
      role: 'UX Audit, Information Architecture, UI',
      tools: 'Figma, Heuristic Evaluation',
      summary: 'UX/UI website redesign for Great Eastern’s travel insurance purchase journey—simplifying complex plans to improve clarity, usability, and customer trust.',
      challenge: 'Travelers abandoned the flow because of complex insurance terminology, poor information hierarchy, and lack of guidance during policy decision-making.',
      approach: 'Diagnosed key usability blockers and rebuilt Great Eastern’s policy comparison architecture with plain-language coverage tiers, Claims/Help clarity, and step-by-step guidance.',
      outcome: 'Transformed an intimidating insurance funnel into a transparent, confidence-building web journey where travelers compare benefits and reach checkout without confusion.',
      img: 'assets/case-fintech.png',
      x: 2510, y: 605, w: 560, h: 553,
      links: [
        { label: 'Behance Case Study ↗', url: 'https://www.behance.net/gallery/247076405/Fintech-UX-Case-Study-Website-Redesign', primary: true }
      ]
    },
    {
      id: 'tattoo-saloon',
      num: '03',
      filter: 'web',
      category: 'LANDING PAGE / VISUAL DESIGN',
      title: 'Tattoo Saloon',
      year: '2025',
      role: 'Art Direction, Web UI, Motion Prototype',
      tools: 'Figma, Motion Prototyping',
      summary: 'Editorial body-art studio landing page pairing gothic display typography, artist lookbooks, and a direct consultation booking flow.',
      challenge: 'Independent tattoo studios rely on scattered social feeds that fail to showcase artist styles clearly or guide first-time clients into booking.',
      approach: 'Set moody dark textures against crisp editorial hierarchy, featured artist galleries, and an accessible session booking CTA.',
      outcome: 'Unified brand storytelling with clear session inquiry navigation—giving visitors an immediate feel for studio hygiene, style, and consultation booking.',
      img: 'assets/landing-tattoo.png',
      video: 'assets/tattoo-preview.mp4',
      x: 960, y: 660, w: 620, h: 435,
      links: [
        { label: 'Figma Prototype ↗', url: 'https://www.figma.com/proto/RiMATq19voakmx8siSYm0R/Tatoo-Saloon?node-id=5-18357&viewport=103%2C83%2C0.12&t=kiXuIT8lL9qbYs4F-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1', primary: true }
      ]
    },
    {
      id: 'posturx',
      num: '04',
      filter: 'ux',
      category: 'HARDWARE UX / ERGONOMICS',
      title: 'PosturX — Smart Footrest',
      year: '2026',
      role: 'Product Design, Tactile Haptics UX',
      tools: 'Figma, Ergonomic Prototyping',
      summary: 'A responsive hardware footrest that prompts regular posture shifts through subtle vibration and ambient audio cues—built to support focus without interrupting it.',
      challenge: 'Long desk sessions lock users into unhealthy static posture, while noisy screen notifications and phone alarms break deep concentration.',
      approach: 'Designed multi-zone cushioned pads with non-intrusive tactile vibration and soft audio feedback calibrated to prompt subtle leg and ankle movement.',
      outcome: 'Achieved a calm physical–digital interaction model that sustains natural movement habits alongside deep work rather than competing for screen attention.',
      img: 'assets/case-posturx.png',
      x: 3220, y: 1225, w: 620, h: 485,
      links: [
        { label: 'Behance Case Study ↗', url: 'https://www.behance.net/gallery/255732605/PosturX-A-Footrest-That-Prompts-Movement', primary: true }
      ]
    },
    {
      id: 'fitedge',
      num: '05',
      filter: 'ux',
      category: 'FITNESS APP / GAMIFIED UX',
      title: 'FitEdge — Your Own Way to Be Fit',
      year: '2025',
      role: 'UX Research, Gamification, Mobile UI',
      tools: 'Figma, Usability Testing',
      summary: 'Goal-oriented fitness mobile app designed around flexible workout routines and motivating habit loops so beginners stay consistent.',
      challenge: 'Generic workout trackers demotivate newcomers with rigid training schedules, intimidating stats, and high drop-off after week one.',
      approach: 'Structured personalized onboarding, adaptive daily fitness targets, and rewarding streak milestones tailored to each user’s pace.',
      outcome: 'Established an approachable fitness companion experience where daily habits feel achievable and rewarding rather than punitive.',
      img: 'assets/case-fitedge.png',
      x: 960, y: 1835, w: 680, h: 404,
      links: [
        { label: 'Behance Case Study ↗', url: 'https://www.behance.net/gallery/238937095/Your-Own-Way-to-Be-Fit', primary: true },
        { label: 'Figma Prototype ↗', url: 'https://www.figma.com/proto/jUpS8G6kVioR6BzMl6b4cC/Fitness-App?node-id=158-6749&viewport=383%2C215%2C0.04&t=UcfTN67jsjdbZwN2-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=158%3A6777&page-id=0%3A1' }
      ]
    },
    {
      id: 'pulse',
      num: '06',
      filter: 'ux',
      category: 'SMARTWATCH UX / 12 WEEK SPRINT',
      title: 'Pulse Watch',
      year: '2025',
      role: 'UX Research, Interface Design, Prototyping',
      tools: 'Figma, 12-Week Design Sprint',
      summary: 'A 12-week smartwatch UX/UI exploration into the intersection of biometric data and daily human behavior—reimagining health and fitness tracking on the wrist.',
      challenge: 'Wearable devices flood tiny screens with dense biometric telemetry, leaving everyday users overwhelmed instead of informed.',
      approach: 'Over a 12-week UX research, UI, and prototyping sprint, distilled heart-rate, recovery, and fitness metrics into a minimalist, glanceable interface.',
      outcome: 'Created a calm, glanceable smartwatch system that turns raw biometrics into clear, actionable daily cues without visual overwhelm.',
      img: 'assets/case-pulse.png',
      x: 2395, y: 1270, w: 690, h: 386,
      links: [
        { label: 'Behance Case Study ↗', url: 'https://www.behance.net/gallery/244216907/Pulse-Watch-UXUI-Case-Study-Smartwatch-Design', primary: true }
      ]
    },
    {
      id: 'nuccad',
      num: '07',
      filter: 'ux',
      category: 'UX STUDIO / SOCIAL CAUSE',
      title: 'Nuccad — Newcomer Community',
      year: '2025',
      role: 'UX Research, Surveys, Collaborative UX',
      tools: 'Figma, Field Research & Surveys',
      summary: 'Developed in our UX Studio course by Rishi Shah, Riya Pachnure, and Bhoomi Thakkar—helping students and young professionals adjust to life in a new city.',
      challenge: 'Students and young professionals relocating to unfamiliar cities frequently battle loneliness and lack a trustworthy way to discover nearby peer circles.',
      approach: 'Ran user research and newcomer surveys to design local community discovery feeds, interest-based groups, and accessible neighborhood activity sign-ups.',
      outcome: 'Defined a practical social-cause app concept that bridges newcomers into real local communities and makes settling into a new city warmer.',
      img: 'assets/case-nuccad.png',
      x: 1960, y: 150, w: 680, h: 386,
      links: [
        { label: 'Behance Case Study ↗', url: 'https://www.behance.net/gallery/245405945/Nuccad-Connection-is-where-community-begins', primary: true }
      ]
    },
    {
      id: 'shoe-store',
      num: '08',
      filter: 'web',
      category: 'E-COMMERCE / LANDING PAGE',
      title: 'Nike Air Max III — Storefront',
      year: '2025',
      role: 'Visual Design, Web Concept',
      tools: 'Figma',
      summary: 'High-impact footwear landing page ("Boring Shoes? Let us help you fix it") spotlighting the Nike Air Max III with live colorway switching and quick product cards.',
      challenge: 'Conventional sneaker store templates bury flagship silhouettes inside generic category grids without emotional product storytelling.',
      approach: 'Framed the hero around an angled Air Max III display with orbital colorway swatches alongside a scrollable row of quick-add cards (Pegasus 37, 90 FlyEase, 270 React).',
      outcome: 'Delivered a crisp e-commerce landing flow balancing editorial attitude above the fold with direct Add-to-Cart browse velocity below.',
      img: 'assets/landing-shoe.png',
      x: 2820, y: 170, w: 660, h: 412,
      links: [
        { label: 'Figma Prototype ↗', url: 'https://www.figma.com/proto/sW938jrpdM74uezz7LB1J5/Shoe-website?node-id=39-3&viewport=-760%2C341%2C0.31&t=wVZKNzkcyWnaoIVx-1&scaling=min-zoom&content-scaling=fixed&page-id=12%3A2', primary: true }
      ]
    },
    {
      id: 'minimalist',
      num: '09',
      filter: 'web',
      category: 'LANDING PAGE / INTERIORS',
      title: 'More Minimalist Interiors',
      year: '2025',
      role: 'Art Direction, Editorial Grid',
      tools: 'Figma',
      summary: 'Architectural furniture & interior landing concept built around clean spatial rhythm, finishing collections, and effortless room browsing.',
      challenge: 'Home furniture catalogs often feel crowded, overwhelming buyers before they can appreciate textures, materials, and room pairings.',
      approach: 'Structured the page with restrained monochrome cards for core categories (Chair, Table, Bed) paired with curated finishing showcases (Franto, Kamoro, Toro, Roso).',
      outcome: 'Created a serene browsing experience where material finishes and silhouettes stand forward without visual clutter.',
      img: 'assets/landing-02.png',
      x: 200, y: 1255, w: 630, h: 456,
      links: [
        { label: 'Figma Prototype ↗', url: 'https://www.figma.com/proto/lke6ARmaH7IUrKe8hvTm0L/Landing-Page?node-id=47-27&viewport=547%2C81%2C0.11&t=ZmXXO8raAyymu8RP-1&scaling=min-zoom&content-scaling=fixed&page-id=47%3A26', primary: true }
      ]
    },
    {
      id: 'collect-more',
      num: '10',
      filter: 'web',
      category: 'E-COMMERCE / SNEAKER VAULT',
      title: 'Collers — Collect More Sneakers',
      year: '2025',
      role: 'Web Design, Landing Architecture',
      tools: 'Figma',
      summary: 'Sneaker collector platform ("Collect More Sneakers Today") combining drop tickets, community testimonials, and global collector milestones.',
      challenge: 'Sneakerhead platforms often separate drop access from social proof and community discovery, creating fragmented browsing.',
      approach: 'Unpacked curated sneaker cards ("Buy Tickets") alongside collector proof cards (Zoomerr, SHELLS, ArtVenue) and a bold global counter band.',
      outcome: 'Designed a cohesive sneaker culture storefront linking curated drops, community credibility, and global scale in one flow.',
      img: 'assets/landing-03.png',
      x: 3260, y: 660, w: 630, h: 455,
      links: [
        { label: 'Figma Prototype ↗', url: 'https://www.figma.com/proto/lke6ARmaH7IUrKe8hvTm0L/Landing-Page?node-id=1-8222&viewport=331%2C100%2C0.02&t=3TdGT4yowgYHworz-1&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=1%3A10954&page-id=1%3A8219', primary: true }
      ]
    },
    {
      id: 'hero-eqt',
      num: '11',
      filter: 'hero',
      category: 'HERO EXPLORATION / FOOTWEAR',
      title: 'EQT Cushion ADV',
      year: '2025',
      role: 'Visual Exploration, Hero UI',
      tools: 'Figma',
      summary: 'Asymmetric retro-tech footwear hero spotlighting Adidas EQT Cushion ADV with sliced modular photography and cobalt/coral color-blocking.',
      challenge: 'Showcase multiple colorways, pricing callouts, and instant size selection inside one bold above-the-fold product stage.',
      approach: 'Built a stepped R/B/W/G color selector rail slicing dynamically across the shoe silhouette beside a direct Size Guide & Add to Bag panel.',
      outcome: 'An energetic flagship hero layout turning colorway exploration and sizing into an immediate interactive focal point.',
      img: 'assets/hero-eqt.png',
      x: 1080, y: 160, w: 670, h: 391,
      links: [
        { label: 'Figma Prototype ↗', url: 'https://www.figma.com/proto/lke6ARmaH7IUrKe8hvTm0L/Landing-Page?node-id=228-26&page-id=208%3A26&scaling=scale-down-width&content-scaling=fixed&t=bGBQT0EvLo7ADzyk-1', primary: true }
      ]
    },
    {
      id: 'hero-cloche',
      num: '12',
      filter: 'hero',
      category: 'HERO EXPLORATION / INDUSTRIAL',
      title: 'Cloche Lamp — 245 EUR',
      year: '2025',
      role: 'Visual Design, Product Storytelling',
      tools: 'Figma',
      summary: 'Architectural lighting hero featuring the directional Cloche tabletop lamp with color-block shade notes and room category navigation.',
      challenge: 'Present technical pricing, directional lighting info, and six interior room categories cleanly above the fold without cluttering the object.',
      approach: 'Paired editorial monospaced copy against a vertical yellow/coral CTA strip and a clean icon grid covering Bathroom to Dining Room.',
      outcome: 'Achieved an industrial-object storefront hero that respects product silhouette while keeping room discovery one click away.',
      img: 'assets/hero-cloche.png',
      x: 3560, y: 1835, w: 670, h: 391,
      links: [
        { label: 'Figma Prototype ↗', url: 'https://www.figma.com/proto/lke6ARmaH7IUrKe8hvTm0L/Landing-Page?node-id=228-104&page-id=208%3A26&scaling=scale-down-width&content-scaling=fixed&t=bGBQT0EvLo7ADzyk-1', primary: true }
      ]
    },
    {
      id: 'hero-spring',
      num: '13',
      filter: 'hero',
      category: 'HERO EXPLORATION / FASHION',
      title: 'Spring Reunion SS18',
      year: '2025',
      role: 'Art Direction, Editorial Hero',
      tools: 'Figma',
      summary: 'Avant-garde lookbook hero ("02 / Reunion / SS18") splicing brutalist concrete campaign photography with electric cyan duotone geometry.',
      challenge: 'Convey seasonal runway attitude in a static viewport while maintaining legible navigation and shopping entry.',
      approach: 'Positioned stretched S-P-R-I-N-G letterforms cleanly across a high-contrast color split with a crisp crimson Buy Now trigger.',
      outcome: 'Produced a campaign-driven fashion header that feels editorial first while preserving clear commercial action.',
      img: 'assets/hero-spring.png',
      x: 1140, y: 2360, w: 670, h: 391,
      links: [
        { label: 'Figma Prototype ↗', url: 'https://www.figma.com/proto/lke6ARmaH7IUrKe8hvTm0L/Landing-Page?node-id=228-301&page-id=208%3A26&scaling=scale-down-width&content-scaling=fixed&t=bGBQT0EvLo7ADzyk-1', primary: true }
      ]
    },
    {
      id: 'hero-nomos',
      num: '14',
      filter: 'hero',
      category: 'HERO EXPLORATION / HOROLOGY',
      title: 'Nomos Glashütte — Ref 1302',
      year: '2025',
      role: 'Visual Design, Luxury UI',
      tools: 'Figma',
      summary: 'Swiss-inspired horology hero highlighting the Nomos Autobahn Neomatik 41 Date (Midnight Blue) with curved strap/dial color selection.',
      challenge: 'Balance mechanical watch precision, Reference 1302 specs (3,800 EUR), and live dial color switching inside an airy editorial canvas.',
      approach: 'Aligned expanded N-O-M-O-S letterspacing across the dial face beside an arc color switcher and minimalist bracketed [ Add to Bag ] CTA.',
      outcome: 'Refined luxury timepiece presentation uniting Bauhaus dial geometry with intuitive color-variant previewing.',
      img: 'assets/hero-nomos.png',
      x: 840, y: 1270, w: 670, h: 391,
      links: [
        { label: 'Figma Prototype ↗', url: 'https://www.figma.com/proto/lke6ARmaH7IUrKe8hvTm0L/Landing-Page?node-id=228-179&page-id=208%3A26&scaling=scale-down-width&content-scaling=fixed&t=bGBQT0EvLo7ADzyk-1', primary: true }
      ]
    },
    {
      id: 'hero-demobaza',
      num: '15',
      filter: 'hero',
      category: 'HERO EXPLORATION / AVANT-GARDE',
      title: 'Demobaza — Shawl Hood Nomad',
      year: '2025',
      role: 'Art Direction, Web Concept',
      tools: 'Figma',
      summary: 'Limited-edition avant-garde apparel hero showcasing the Demobaza Shawl Hood Nomad with fabric callouts, multi-angle crops, and acid-lime buy module.',
      challenge: 'Communicate silhouette drape from multiple angles alongside size/quantity controls on an ultra-clean white gallery ground.',
      approach: 'Flanked the centered hood portrait with full-length profile silhouettes and sharp neon-yellow spec notes, quantity stepper, and Buy Now (113,53 €) block.',
      outcome: 'Delivered a sculptural luxury apparel stage where silhouette, material detail, and checkout controls coexist cleanly.',
      img: 'assets/hero-demobaza.png',
      x: 2800, y: 2360, w: 670, h: 391,
      links: [
        { label: 'Figma Prototype ↗', url: 'https://www.figma.com/proto/lke6ARmaH7IUrKe8hvTm0L/Landing-Page?node-id=228-529&page-id=208%3A26&scaling=scale-down-width&content-scaling=fixed&t=bGBQT0EvLo7ADzyk-1', primary: true }
      ]
    },
    {
      id: 'parallax',
      num: '16',
      filter: 'web',
      category: 'FIGMA CONCEPT / WEATHER UI',
      title: 'Dark Weather — Forecast UI',
      year: '2024',
      role: 'UI Design, Motion & Filtering',
      tools: 'Figma',
      summary: 'Atmospheric dark-mode weather dashboard exploring tactile 3D weather illustrations, regional temperature cards, and multi-condition filters.',
      challenge: 'Weather web apps often look sterile and pack dense tables that hide quick condition scanning.',
      approach: 'Combined contoured dark topo backgrounds with soft volumetric sun/cloud icons and instant filters for temperature range and precipitation.',
      outcome: 'A calm, visually expressive forecasting UI making regional conditions (temperature, wind speed, rain) scannable at a glance.',
      img: 'assets/landing-01.png',
      x: 1840, y: 1860, w: 690, h: 375,
      links: [
        { label: 'Figma Motion File ↗', url: 'https://www.figma.com/design/0aAbnsCE2XvwowFiwFeeRv/Parallx-Website?node-id=0-1&t=Su7IBi3Ejgdiib8U-1', primary: true }
      ]
    },
    {
      id: 'stream',
      num: '17',
      filter: 'web',
      category: 'WEB STORYTELLING / E-COMMERCE',
      title: 'Meesho — Build for Bharat',
      year: '2024',
      role: 'Web Storytelling, Timeline Design',
      tools: 'Figma',
      summary: 'Interactive brand-story web experience ("Reimagining e-commerce — Build for Bharat") illustrating Meesho’s journey across suppliers, resellers, and 100M+ shoppers.',
      challenge: 'Presenting multi-sided marketplace operations and company milestones (Y Combinator, 100M growth, awards) without turning the page into a dry corporate report.',
      approach: 'Built an illustrated dark canvas uniting interactive ecosystem branches (Suppliers / Customers / Resellers) with a milestone growth timeline.',
      outcome: 'Turned complex marketplace storytelling into an engaging scrollable narrative celebrating social-commerce scale across India.',
      img: 'assets/landing-04.png',
      x: 1960, y: 2350, w: 640, h: 439,
      links: [
        { label: 'Figma Design File ↗', url: 'https://www.figma.com/design/xnyBs0YLnm5MSKDJtUVJGZ/Stream-Redesigned-improved?node-id=0-1&t=XMuy23wHDvshLIqT-1', primary: true }
      ]
    },
    {
      id: 'coffee-case',
      num: '18',
      filter: 'ux',
      category: 'UX CASE STUDY / MOBILE APP REDESIGN',
      title: 'Coffee App UX/UI Redesign',
      year: '2025',
      role: 'UX Redesign, Customization Flow, UI',
      tools: 'Figma, Prototyping',
      summary: 'Redesign of a mobile coffee ordering application focused on usability, ordering speed, and playful drink customization.',
      challenge: 'Existing coffee apps slow morning orders down with buried menus and tedious step-by-step size and blend modifiers.',
      approach: 'Paired a warm coffee-inspired palette and clean hierarchy with visual cup-size selectors (S / M / L) and animated brew/splash micro-interactions.',
      outcome: 'Delivered a delightful, friction-free ordering flow that speeds up drink personalization and turns everyday coffee pickup into an engaging experience.',
      img: 'assets/case-coffee.png',
      x: 2720, y: 1840, w: 680, h: 383,
      links: [
        { label: 'Behance Portfolio ↗', url: 'https://www.behance.net/gallery/245171115/Coffee-App-UXUI-Case-Study-UXUI-Portfolio-Project', primary: true }
      ]
    },
    {
      id: 'nexgrip',
      num: '19',
      filter: 'ux',
      category: 'TANGIBLE UX / ROBOTICS',
      title: 'NexGrip — Robot Movement',
      year: '2026',
      role: 'Tangible Interface, Product & Hardware UX',
      tools: 'Figma, Cardboard & Hardware Prototyping',
      summary: 'A tangible interface design project translating human hand intent intuitively into robotic arm motion—"Your hand. The robot’s movement."',
      challenge: 'Existing joystick-controlled robotic arms split multi-axis arm movement across abstract sticks and switches that disconnect operators from spatial motion.',
      approach: 'Moved through ideation, form exploration, paper & cardboard prototyping, electronics integration, and hardware testing to craft a compact one-handed controller.',
      outcome: 'Created a programmable tangible controller bridging product design, robotics, and human–robot interaction—turning hand gesture into an extension of human capability.',
      img: 'assets/case-nexgrip.png',
      x: 1590, y: 1220, w: 625, h: 489,
      links: [
        { label: 'Behance Case Study ↗', url: 'https://www.behance.net/gallery/259350507/NexGrip-Your-Hand-The-Robots-Movement', primary: true }
      ]
    }
  ];

  const viewport = document.getElementById('lyCanvasViewport');
  const stage = document.getElementById('lyCanvasStage');
  const filterBtns = document.querySelectorAll('.ly-filter-chip');
  const recenterBtn = document.getElementById('lyRecenterBtn');

  // Case study modal elements
  const modal = document.getElementById('lyCaseModal');
  const modalBack = document.getElementById('lyCaseBack');
  const modalClose = document.getElementById('lyCaseClose');
  const modalCategory = document.getElementById('lyCaseCategory');
  const modalTitle = document.getElementById('lyCaseTitle');
  const modalSummary = document.getElementById('lyCaseSummary');
  const modalSpecs = document.getElementById('lyCaseSpecs');
  const modalMedia = document.getElementById('lyCaseMedia');
  const modalChallenge = document.getElementById('lyCaseChallenge');
  const modalApproach = document.getElementById('lyCaseApproach');
  const modalOutcome = document.getElementById('lyCaseOutcome');
  const modalActions = document.getElementById('lyCaseActions');
  const modalNextBtn = document.getElementById('lyCaseNextBtn');

  if (!viewport || !stage) return;

  const STAGE_CONFIGS = {
    all: {
      w: 4360,
      h: 2920,
      cx: 2300,
      cy: 1465,
      subtitle: '19 PROJECTS — 2024–2026',
      pos: null
    },
    ux: {
      w: 2720,
      h: 1960,
      cx: 1350,
      cy: 975,
      subtitle: '8 CASE STUDIES — 2024–2026',
      pos: {
        nuccad:        { x: 220,  y: 160 },
        saucer:        { x: 1060, y: 120 },
        'coffee-case': { x: 1840, y: 170 },
        nexgrip:       { x: 640,  y: 730 },
        pulse:         { x: 1435, y: 780 },
        fitedge:       { x: 200,  y: 1340 },
        fintech:       { x: 1060, y: 1280 },
        posturx:       { x: 1780, y: 1310 }
      }
    },
    web: {
      w: 2580,
      h: 1820,
      cx: 1295,
      cy: 910,
      subtitle: '6 WEBSITES — 2024–2026',
      pos: {
        minimalist:      { x: 580,  y: 140 },
        'collect-more':  { x: 1380, y: 150 },
        'tattoo-saloon': { x: 590,  y: 695 },
        'shoe-store':    { x: 1380, y: 705 },
        parallax:        { x: 540,  y: 1260 },
        stream:          { x: 1390, y: 1230 }
      }
    },
    hero: {
      w: 2560,
      h: 1660,
      cx: 1280,
      cy: 825,
      subtitle: '5 HERO UI CONCEPTS — 2024–2026',
      pos: {
        'hero-spring':   { x: 520,  y: 160 },
        'hero-cloche':   { x: 1360, y: 160 },
        'hero-eqt':      { x: 520,  y: 630 },
        'hero-nomos':    { x: 1370, y: 630 },
        'hero-demobaza': { x: 945,  y: 1110 }
      }
    }
  };

  function thumbSrc(imgPath) {
    const file = imgPath.split('/').pop().replace(/\.png$/i, '.webp');
    return `assets/thumbs/${file}`;
  }

  let vw = window.innerWidth;
  let vh = window.innerHeight;

  function isGridMode() {
    return vw <= 768;
  }

  function getScale() {
    if (vw <= 960) return 0.66;
    if (vw <= 1280) return 0.84;
    return 1;
  }

  let activeFilter = 'all';
  let canvasScale = getScale();
  let activeConfig = STAGE_CONFIGS[activeFilter];
  let stageW = activeConfig.w * canvasScale;
  let stageH = activeConfig.h * canvasScale;

  // Render project tiles with lightweight GPU-friendly WebP thumbnails
  stage.innerHTML = projects.map((p, idx) => `
    <article
      class="ly-project-tile"
      data-index="${idx}"
      data-id="${p.id}"
      data-filter="${p.filter}"
      tabindex="0"
      role="button"
      aria-label="Open ${p.title} case study"
    >
      <img src="${thumbSrc(p.img)}" alt="${p.title}" decoding="async">
      <div class="ly-project-tile__meta">
        <div>
          <small>${p.num} · ${p.category}</small>
          <strong>${p.title}</strong>
        </div>
        <span class="ly-project-tile__arrow" aria-hidden="true">↗</span>
      </div>
    </article>
  `).join('');

  const tiles = Array.from(stage.querySelectorAll('.ly-project-tile'));
  const tileCache = projects.map(() => ({ scale: '', opacity: '', hidden: false, cx: 0, cy: 0 }));
  const cursorDot = document.getElementById('lyWorkCursor');
  const headerSub = document.querySelector('.ly-work-header p');
  const zoomOutBtn = document.getElementById('lyZoomOutBtn');
  const zoomInBtn = document.getElementById('lyZoomInBtn');
  const zoomFitBtn = document.getElementById('lyZoomFitBtn');

  // Reveal tiles fast so zoomed-in page transitions show large cards immediately
  tiles.forEach((tile, idx) => {
    setTimeout(() => tile.classList.add('is-entered'), Math.min(120, idx * 8));
  });

  // Custom trailing cursor dot — wakes on pointermove, sleeps when settled
  if (cursorDot && window.matchMedia('(pointer: fine)').matches) {
    let cx = -100, cy = -100, tx = -100, ty = -100;
    let cursorRaf = 0;

    function moveCursor() {
      cx += (tx - cx) * 0.28;
      cy += (ty - cy) * 0.28;
      cursorDot.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      if (Math.abs(tx - cx) > 0.25 || Math.abs(ty - cy) > 0.25) {
        cursorRaf = requestAnimationFrame(moveCursor);
      } else {
        cursorRaf = 0;
      }
    }

    document.addEventListener('pointermove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      cursorDot.classList.add('is-active');
      const overTile = e.target && e.target.closest ? e.target.closest('.ly-project-tile') : null;
      if (overTile && !overTile.classList.contains('is-filtered-out')) {
        cursorDot.classList.add('is-hovering');
        if (cursorDot.textContent !== 'VIEW') cursorDot.textContent = 'VIEW';
      } else {
        cursorDot.classList.remove('is-hovering');
        if (cursorDot.textContent !== '') cursorDot.textContent = '';
      }
      if (!cursorRaf) cursorRaf = requestAnimationFrame(moveCursor);
    }, { passive: true });
    document.addEventListener('pointerleave', () => cursorDot.classList.remove('is-active'));
  }

  function getTileCoords(p) {
    if (activeFilter !== 'all' && activeConfig.pos && activeConfig.pos[p.id]) {
      return activeConfig.pos[p.id];
    }
    return { x: p.x, y: p.y };
  }

  function applyStageLayout() {
    canvasScale = getScale();
    activeConfig = STAGE_CONFIGS[activeFilter] || STAGE_CONFIGS.all;
    if (headerSub && activeConfig.subtitle) {
      headerSub.textContent = activeConfig.subtitle;
    }

    if (isGridMode()) {
      stage.style.width = '';
      stage.style.height = '';
      stage.style.transform = '';
      tiles.forEach((tile, idx) => {
        const p = projects[idx];
        const matches = activeFilter === 'all' || p.filter === activeFilter;
        tileCache[idx].hidden = !matches;
        tile.classList.toggle('is-filtered-out', !matches);
        tile.style.left = '';
        tile.style.top = '';
        tile.style.width = '';
        tile.style.height = '';
        tile.style.removeProperty('--edge-scale');
        tile.style.removeProperty('--edge-opacity');
        tileCache[idx].scale = '';
        tileCache[idx].opacity = '';
      });
      return;
    }

    stageW = activeConfig.w * canvasScale;
    stageH = activeConfig.h * canvasScale;
    stage.style.width = `${stageW}px`;
    stage.style.height = `${stageH}px`;
    tiles.forEach((tile, idx) => {
      const p = projects[idx];
      const matches = activeFilter === 'all' || p.filter === activeFilter;
      tileCache[idx].hidden = !matches;
      if (!matches) {
        tile.classList.add('is-filtered-out');
        return;
      }
      tile.classList.remove('is-filtered-out');
      const coords = getTileCoords(p);
      tileCache[idx].cx = (coords.x + p.w * 0.5) * canvasScale;
      tileCache[idx].cy = (coords.y + p.h * 0.5) * canvasScale;
      tile.style.left = `${Math.round(coords.x * canvasScale)}px`;
      tile.style.top = `${Math.round(coords.y * canvasScale)}px`;
      tile.style.width = `${Math.round(p.w * canvasScale)}px`;
      tile.style.height = `${Math.round(p.h * canvasScale)}px`;
    });
  }
  applyStageLayout();

  // Panning + Zooming physics state — center view directly on focal duo framing the portrait
  let targetZoom = 1;
  let currentZoom = 1;
  let isFitMode = false;

  function centeredOffset(zoom = targetZoom) {
    return {
      x: window.innerWidth / 2 - activeConfig.cx * canvasScale * zoom,
      y: window.innerHeight / 2 - activeConfig.cy * canvasScale * zoom
    };
  }

  function getFitState() {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (let i = 0; i < projects.length; i++) {
      const p = projects[i];
      if (activeFilter !== 'all' && p.filter !== activeFilter) continue;
      const coords = getTileCoords(p);
      minX = Math.min(minX, coords.x * canvasScale);
      minY = Math.min(minY, coords.y * canvasScale);
      maxX = Math.max(maxX, (coords.x + p.w) * canvasScale);
      maxY = Math.max(maxY, (coords.y + p.h) * canvasScale);
    }
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const padX = vw <= 1024 ? 36 : 72;
    const padTop = 112;
    const padBot = 92;
    const boxW = Math.max(1, maxX - minX);
    const boxH = Math.max(1, maxY - minY);
    const zoom = Math.max(0.2, Math.min(0.95, Math.min((vw - padX * 2) / boxW, (vh - padTop - padBot) / boxH)));
    const centerX = (minX + maxX) * 0.5;
    const centerY = (minY + maxY) * 0.5;
    return {
      zoom,
      x: vw * 0.5 - centerX * zoom,
      y: padTop + (vh - padTop - padBot) * 0.5 - centerY * zoom
    };
  }

  function syncZoomUI() {
    if (!zoomFitBtn) return;
    const pct = Math.round(targetZoom * 100);
    zoomFitBtn.classList.toggle('is-active', isFitMode);
    zoomFitBtn.textContent = isFitMode ? `${pct}% · 100%` : 'FIT ALL';
  }

  let target = centeredOffset(1);
  let current = { ...target };
  let velocity = { x: 0, y: 0 };
  let isDragging = false;
  let dragStart = { x: 0, y: 0 };
  let pointerDownPos = { x: 0, y: 0 };
  let totalDragDist = 0;
  let activeModalIndex = 0;

  function clampTarget() {
    const padX = window.innerWidth <= 600 ? 48 : 120;
    const padY = window.innerWidth <= 600 ? 64 : 120;
    const scaledW = stageW * targetZoom;
    const scaledH = stageH * targetZoom;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    if (scaledW <= vw - 40) {
      const cx = (vw - scaledW) * 0.5;
      target.x = Math.max(cx - 120, Math.min(cx + 120, target.x));
    } else {
      const minX = vw - scaledW - padX;
      target.x = Math.max(minX, Math.min(padX, target.x));
    }

    if (scaledH <= vh - 40) {
      const cy = (vh - scaledH) * 0.5;
      target.y = Math.max(cy - 100, Math.min(cy + 100, target.y));
    } else {
      const minY = vh - scaledH - padY;
      target.y = Math.max(minY, Math.min(padY, target.y));
    }
  }

  function setZoom(nextZoom, anchorX = vw * 0.5, anchorY = vh * 0.5) {
    const minZoom = Math.max(0.2, getFitState().zoom * 0.88);
    const clampedZoom = Math.max(minZoom, Math.min(1.45, nextZoom));
    const ratio = clampedZoom / targetZoom;
    target.x = anchorX - (anchorX - target.x) * ratio;
    target.y = anchorY - (anchorY - target.y) * ratio;
    targetZoom = clampedZoom;
    isFitMode = Math.abs(clampedZoom - getFitState().zoom) < 0.04;
    velocity.x = 0;
    velocity.y = 0;
    clampTarget();
    syncZoomUI();
    wakeAnimate();
  }

  function toggleFitAll(forceState) {
    const nextFit = typeof forceState === 'boolean' ? forceState : !isFitMode;
    velocity.x = 0;
    velocity.y = 0;
    if (nextFit) {
      const fit = getFitState();
      targetZoom = fit.zoom;
      target.x = fit.x;
      target.y = fit.y;
      isFitMode = true;
    } else {
      targetZoom = 1;
      target = centeredOffset(1);
      isFitMode = false;
    }
    syncZoomUI();
    wakeAnimate();
  }

  const keysHeld = new Set();
  let animRaf = 0;
  let forceTileSync = true;

  function wakeAnimate() {
    if (!animRaf) {
      animRaf = requestAnimationFrame(animate);
    }
  }

  function animate() {
    animRaf = 0;
    if (isGridMode()) return;

    if (keysHeld.size > 0 && !(modal && modal.classList.contains('is-open'))) {
      const keySpeed = 18;
      if (keysHeld.has('ArrowLeft')) target.x += keySpeed;
      if (keysHeld.has('ArrowRight')) target.x -= keySpeed;
      if (keysHeld.has('ArrowUp')) target.y += keySpeed;
      if (keysHeld.has('ArrowDown')) target.y -= keySpeed;
      clampTarget();
    }

    if (!isDragging) {
      target.x += velocity.x;
      target.y += velocity.y;
      velocity.x *= 0.91;
      velocity.y *= 0.91;
      if (Math.abs(velocity.x) < 0.05) velocity.x = 0;
      if (Math.abs(velocity.y) < 0.05) velocity.y = 0;
      clampTarget();
    }

    const lerp = isDragging ? 0.42 : 0.16;
    const dxTarget = target.x - current.x;
    const dyTarget = target.y - current.y;
    const dzTarget = targetZoom - currentZoom;

    current.x += dxTarget * lerp;
    current.y += dyTarget * lerp;
    currentZoom += dzTarget * 0.18;

    stage.style.transform = `translate3d(${current.x.toFixed(1)}px, ${current.y.toFixed(1)}px, 0) scale(${currentZoom.toFixed(4)})`;

    // Lightweight GPU compositor falloff — skip DOM writes unless quantized value actually changed
    const maxDist = Math.hypot(vw * 0.65, vh * 0.65);
    const overviewMix = Math.max(0, Math.min(1, (0.78 - currentZoom) / 0.35));

    for (let i = 0; i < tiles.length; i++) {
      const cache = tileCache[i];
      if (cache.hidden) continue;
      const tile = tiles[i];
      const cx = current.x + cache.cx * currentZoom;
      const cy = current.y + cache.cy * currentZoom;
      const dist = Math.hypot(cx - vw * 0.5, cy - vh * 0.5);
      const ratio = Math.min(1, dist / maxDist);
      const edgeScale = (1 - ratio * 0.06 * (1 - overviewMix)).toFixed(2);
      const baseOpacity = Math.max(0.38, 1 - ratio * ratio * 0.6);
      const edgeOpacity = (baseOpacity + (0.96 - baseOpacity) * overviewMix).toFixed(2);

      if (forceTileSync || cache.scale !== edgeScale) {
        cache.scale = edgeScale;
        tile.style.setProperty('--edge-scale', edgeScale);
      }
      if (forceTileSync || cache.opacity !== edgeOpacity) {
        cache.opacity = edgeOpacity;
        tile.style.setProperty('--edge-opacity', edgeOpacity);
      }
    }
    forceTileSync = false;

    const stillMoving =
      isDragging ||
      keysHeld.size > 0 ||
      Math.abs(velocity.x) > 0.05 ||
      Math.abs(velocity.y) > 0.05 ||
      Math.abs(dxTarget) > 0.15 ||
      Math.abs(dyTarget) > 0.15 ||
      Math.abs(dzTarget) > 0.0005;

    if (stillMoving) {
      animRaf = requestAnimationFrame(animate);
    } else {
      current.x = target.x;
      current.y = target.y;
      currentZoom = targetZoom;
      stage.style.transform = `translate3d(${current.x.toFixed(1)}px, ${current.y.toFixed(1)}px, 0) scale(${currentZoom.toFixed(4)})`;
    }
  }
  wakeAnimate();

  // Pointer drag interaction (desktop & tablet canvas mode) + tap-to-open in phone grid mode
  viewport.addEventListener('pointerdown', (e) => {
    if (isGridMode()) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    isDragging = true;
    totalDragDist = 0;
    velocity.x = 0;
    velocity.y = 0;
    dragStart.x = e.clientX - target.x;
    dragStart.y = e.clientY - target.y;
    pointerDownPos = { x: e.clientX, y: e.clientY };
    viewport.classList.add('is-dragging');
    if (cursorDot) cursorDot.classList.add('is-dragging');
    viewport.setPointerCapture(e.pointerId);
    wakeAnimate();
  });

  viewport.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const nextX = e.clientX - dragStart.x;
    const nextY = e.clientY - dragStart.y;
    velocity.x = (nextX - target.x) * 0.55;
    velocity.y = (nextY - target.y) * 0.55;
    target.x = nextX;
    target.y = nextY;
    totalDragDist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    clampTarget();
    wakeAnimate();
  });

  function endDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    viewport.classList.remove('is-dragging');
    if (cursorDot) cursorDot.classList.remove('is-dragging');
    try { viewport.releasePointerCapture(e.pointerId); } catch (_) {}
    wakeAnimate();

    if (totalDragDist < 7) {
      const targetEl = document.elementFromPoint(e.clientX, e.clientY);
      const tile = targetEl ? targetEl.closest('.ly-project-tile') : null;
      if (tile && !tile.classList.contains('is-filtered-out')) {
        openCaseModal(Number(tile.dataset.index));
      }
    }
  }

  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);

  // Wheel / trackpad scrolling & pinch-to-zoom (Ctrl + wheel)
  viewport.addEventListener('wheel', (e) => {
    if (isGridMode() || (modal && modal.classList.contains('is-open'))) return;
    e.preventDefault();
    if (e.ctrlKey || e.metaKey) {
      const zoomFactor = Math.exp(-e.deltaY * 0.0045);
      setZoom(targetZoom * zoomFactor, e.clientX, e.clientY);
      return;
    }
    const dx = e.shiftKey && e.deltaX === 0 ? e.deltaY : e.deltaX;
    const dy = e.shiftKey && e.deltaX === 0 ? 0 : e.deltaY;
    target.x -= dx * 1.1;
    target.y -= dy * 1.1;
    clampTarget();
    wakeAnimate();
  }, { passive: false });

  // Arrow key navigation + keyboard zoom (+ / - / 0)
  document.addEventListener('keydown', (e) => {
    if (modal && modal.classList.contains('is-open')) {
      if (e.key === 'Escape') closeCaseModal();
      return;
    }
    if (isGridMode()) return;
    if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      setZoom(targetZoom * 1.28);
      return;
    }
    if (e.key === '-' || e.key === '_') {
      e.preventDefault();
      setZoom(targetZoom / 1.28);
      return;
    }
    if (e.key === '0') {
      e.preventDefault();
      toggleFitAll();
      return;
    }
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
      keysHeld.add(e.key);
      wakeAnimate();
    }
  });

  document.addEventListener('keyup', (e) => keysHeld.delete(e.key));

  // Keyboard + mobile tap accessibility on tiles
  tiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      if (isGridMode() && !tile.classList.contains('is-filtered-out')) {
        openCaseModal(Number(tile.dataset.index));
      }
    });
    tile.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCaseModal(Number(tile.dataset.index));
      }
    });
  });

  // Filter chips — hide non-matching projects and rearrange remaining tiles cleanly
  let rearrangeTimer = 0;
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextFilter = btn.dataset.filter || 'all';
      if (nextFilter === activeFilter) return;

      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      activeFilter = nextFilter;
      velocity.x = 0;
      velocity.y = 0;
      stage.classList.add('is-rearranging');
      clearTimeout(rearrangeTimer);
      rearrangeTimer = setTimeout(() => stage.classList.remove('is-rearranging'), 620);
      applyStageLayout();
      forceTileSync = true;
      if (!isGridMode()) {
        if (isFitMode) {
          toggleFitAll(true);
        } else {
          target = centeredOffset();
          clampTarget();
        }
        wakeAnimate();
      }
    });
  });

  // Zoom controls (+ / - / FIT ALL)
  if (zoomInBtn) {
    zoomInBtn.addEventListener('click', () => setZoom(targetZoom * 1.32));
  }
  if (zoomOutBtn) {
    zoomOutBtn.addEventListener('click', () => setZoom(targetZoom / 1.32));
  }
  if (zoomFitBtn) {
    zoomFitBtn.addEventListener('click', () => toggleFitAll());
  }

  // Recenter canvas (resets back to 100% centered view)
  if (recenterBtn) {
    recenterBtn.addEventListener('click', () => {
      toggleFitAll(false);
    });
  }

  let prevGrid = isGridMode();
  window.addEventListener('resize', () => {
    vw = window.innerWidth;
    vh = window.innerHeight;
    const prevScale = canvasScale;
    const nowGrid = isGridMode();
    applyStageLayout();
    forceTileSync = true;
    if (!nowGrid && (prevScale !== canvasScale || prevGrid !== nowGrid)) {
      if (isFitMode) {
        const fit = getFitState();
        targetZoom = currentZoom = fit.zoom;
        target = { x: fit.x, y: fit.y };
        current = { ...target };
      } else {
        targetZoom = currentZoom = 1;
        target = centeredOffset(1);
        current = { ...target };
      }
      syncZoomUI();
      wakeAnimate();
    } else if (!nowGrid) {
      clampTarget();
      wakeAnimate();
    }
    prevGrid = nowGrid;
  });

  // Case Study Modal logic
  function openCaseModal(index) {
    const p = projects[index];
    if (!p || !modal) return;
    activeModalIndex = index;

    modalCategory.textContent = p.category;
    modalTitle.textContent = p.title;
    modalSummary.textContent = p.summary;

    modalSpecs.innerHTML = `
      <div class="ly-case-spec"><small>INDEX</small><strong>${p.num} / ${projects.length}</strong></div>
      <div class="ly-case-spec"><small>YEAR</small><strong>${p.year}</strong></div>
      <div class="ly-case-spec"><small>ROLE</small><strong>${p.role}</strong></div>
      <div class="ly-case-spec"><small>TOOLS</small><strong>${p.tools}</strong></div>
    `;

    if (p.video) {
      modalMedia.innerHTML = `<video src="${p.video}" poster="${p.img}" autoplay muted loop playsinline controls></video>`;
    } else {
      modalMedia.innerHTML = `<img src="${p.img}" alt="${p.title}">`;
    }

    modalChallenge.textContent = p.challenge;
    modalApproach.textContent = p.approach;
    modalOutcome.textContent = p.outcome;

    modalActions.innerHTML = p.links.map((l) => `
      <a class="ly-case-btn ${l.primary ? '' : 'ly-case-btn--ghost'}" href="${l.url}" target="_blank" rel="noreferrer">${l.label}</a>
    `).join('');

    const visibleIndices = projects
      .map((proj, idx) => (activeFilter === 'all' || proj.filter === activeFilter ? idx : -1))
      .filter((idx) => idx !== -1);
    const posInVisible = visibleIndices.indexOf(index);
    const nextIndex = visibleIndices.length
      ? visibleIndices[(posInVisible + 1) % visibleIndices.length]
      : (index + 1) % projects.length;
    modalNextBtn.textContent = `${projects[nextIndex].title} →`;
    modalNextBtn.dataset.nextIndex = String(nextIndex);

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    modal.scrollTop = 0;
  }

  function closeCaseModal() {
    if (!modal) return;
    const vid = modalMedia ? modalMedia.querySelector('video') : null;
    if (vid) vid.pause();
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  }

  if (modalBack) modalBack.addEventListener('click', closeCaseModal);
  if (modalClose) modalClose.addEventListener('click', closeCaseModal);
  if (modalNextBtn) {
    modalNextBtn.addEventListener('click', () => {
      openCaseModal(Number(modalNextBtn.dataset.nextIndex || 0));
    });
  }
});
