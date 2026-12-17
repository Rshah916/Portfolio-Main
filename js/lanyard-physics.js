/* ─────────────────────────────────────────────
   Real-Time Verlet Rope + Rigid-Body Lanyard Physics
   Fixed-timestep 120Hz simulation:
   - 5-node flexible nylon strap chain (Catmull-Rom SVG spline)
   - Rigid PVC card body (grommet pivot <-> center of mass)
   - True grab-point lever torque, taut strap arc & weighted throw
   - 3D aerodynamic banking tilt + multi-layer studio specular reflections
   ───────────────────────────────────────────── */

(function initLanyardPhysics() {
  const layer = document.getElementById('lyLanyardLayer');
  const cardWrap = document.getElementById('lyLanyardWrap');
  const card = document.getElementById('lyLanyardCard');
  const glints = Array.from(document.querySelectorAll('.ly-lanyard-glint'));
  const strapBack = document.getElementById('lyStrapBack');
  const strapMain = document.getElementById('lyStrapMain');
  const strapText = document.getElementById('lyStrapTextPath');
  const clipGroup = document.getElementById('lyClipGroup');

  if (!layer || !cardWrap || !card) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function getMetrics() {
    const w = layer.clientWidth || window.innerWidth;
    const h = layer.clientHeight || window.innerHeight;
    const pivotY = w <= 640 ? 17 : 21;
    let restCardTop = clamp(h * 0.19, 118, 178);
    if (w <= 640) restCardTop = clamp(h * 0.1, 74, 100);
    else if (w <= 1024) restCardTop = clamp(h * 0.14, 96, 140);

    const ax = w * 0.5;
    const ay = -14;
    const restGrommetY = restCardTop + pivotY;
    const cardW = cardWrap.offsetWidth || 300;
    const cardH = cardWrap.offsetHeight || 432;
    const bodyLen = cardH * 0.48; // Grommet pivot -> center of mass
    const strapLen = Math.max(96, restGrommetY - ay - 26); // Anchor -> top of metal clamp

    return { w, h, ax, ay, pivotY, restGrommetY, cardW, cardH, bodyLen, strapLen };
  }

  let metrics = getMetrics();

  // Verlet chain nodes:
  // nodes[0] = fixed neck anchor (top center)
  // nodes[1..3] = flexible woven strap links
  // nodes[4] = clamp lug top (26px above grommet eyelet along clamp axis)
  // grommet  = nodes[5] (pin eyelet)
  // com      = nodes[6] (card center of mass, rigid distance bodyLen below grommet)
  const STRAP_SEGS = 4; // anchor(0)->1->2->3->clampTop(4)
  const nodes = [];

  function initNodes(withDropSwing) {
    metrics = getMetrics();
    nodes.length = 0;
    const segLen = metrics.strapLen / STRAP_SEGS;
    for (let i = 0; i <= STRAP_SEGS; i++) {
      const x = metrics.ax;
      const y = metrics.ay + i * segLen;
      nodes.push({ x, y, ox: x, oy: y });
    }
    // nodes[5]: grommet hole center
    const gx = metrics.ax;
    const gy = metrics.ay + metrics.strapLen + 26;
    nodes.push({ x: gx, y: gy, ox: gx, oy: gy });
    // nodes[6]: card center of mass
    const cx = gx;
    const cy = gy + metrics.bodyLen;
    nodes.push({ x: cx, y: cy, ox: cx, oy: cy });

    if (withDropSwing && !prefersReduced) {
      // Gentle natural pendulum sway & drop-in on page load
      for (let i = 1; i < nodes.length; i++) {
        nodes[i].y -= 42;
        nodes[i].ox -= 2.2 + i * 0.65;
      }
    }
  }

  initNodes(true);

  let isGrabbing = false;
  let isHovering = false;
  let hoverNorm = { x: 0, y: 0 };
  let pointerPos = { x: metrics.ax, y: metrics.restGrommetY };
  let pointerStart = { x: 0, y: 0 };
  let grabLocal = { x: 0, y: metrics.bodyLen }; // Offset inside card frame relative to grommet
  let maxMoveDist = 0;

  let tiltX = 0;
  let tiltY = 0;
  let liftScale = 1;
  let flipWobble = 0;
  let prevAngle = 0;
  let cardRotVel = 0;

  // Catmull-Rom spline to smooth SVG cubic Beziers for realistic curved nylon ribbon
  function buildRibbonPath(pts) {
    if (pts.length < 2) return '';
    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      const c1x = p1.x + (p2.x - p0.x) / 6;
      const c1y = p1.y + (p2.y - p0.y) / 6;
      const c2x = p2.x - (p3.x - p1.x) / 6;
      const c2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }
    return d;
  }

  function solveDistance(a, b, targetLen, weightA, weightB, compliance) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.hypot(dx, dy) || 0.0001;
    const diff = ((dist - targetLen) / dist) * (1 - compliance);
    const ox = dx * diff;
    const oy = dy * diff;
    if (weightA > 0) {
      a.x += ox * weightA;
      a.y += oy * weightA;
    }
    if (weightB > 0) {
      b.x -= ox * weightB;
      b.y -= oy * weightB;
    }
  }

  function physicsStep() {
    const segLen = metrics.strapLen / STRAP_SEGS;
    const grommet = nodes[5];
    const com = nodes[6];

    // 1. Pin anchor
    nodes[0].x = metrics.ax;
    nodes[0].y = metrics.ay;
    nodes[0].ox = metrics.ax;
    nodes[0].oy = metrics.ay;

    // 2. Verlet integration with realistic air drag & gravity
    for (let i = 1; i < nodes.length; i++) {
      const n = nodes[i];
      const isCardNode = i >= 5;
      const damping = isCardNode ? 0.992 : 0.986;
      const gravity = isCardNode ? 0.52 : 0.22;

      const vx = clamp((n.x - n.ox) * damping, -22, 22);
      const vy = clamp((n.y - n.oy) * damping, -22, 22);
      n.ox = n.x;
      n.oy = n.y;
      n.x += vx;
      n.y += vy + gravity;

      // Subtle lateral air stabilization on card COM when slow
      if (i === 6 && !isGrabbing) {
        n.x += (grommet.x - n.x) * 0.004;
      }
    }

    // 3. Apply pointer grab force directly at grabbed point on card body
    if (isGrabbing) {
      // Compute card local axes from current grommet->com vector
      const bx = com.x - grommet.x;
      const by = com.y - grommet.y;
      const bLen = Math.hypot(bx, by) || metrics.bodyLen;
      const ux = bx / bLen; // Downward card axis X
      const uy = by / bLen; // Downward card axis Y
      const rx = uy;        // Rightward card axis X
      const ry = -ux;       // Rightward card axis Y

      // World position of the exact spot under user's cursor on the card
      const grabWorldX = grommet.x + ux * grabLocal.y + rx * grabLocal.x;
      const grabWorldY = grommet.y + uy * grabLocal.y + ry * grabLocal.x;

      const pullX = pointerPos.x - grabWorldX;
      const pullY = pointerPos.y - grabWorldY;

      // Distribute pull between grommet and COM by grab depth -> creates authentic rotation torque!
      const t = clamp(grabLocal.y / metrics.bodyLen, 0.05, 1.85);
      const comShare = clamp(t * 0.65, 0.15, 0.92);
      const grommetShare = 1 - comShare * 0.55;

      const gain = 0.42;
      grommet.x += pullX * grommetShare * gain;
      grommet.y += pullY * grommetShare * gain;
      com.x += pullX * comShare * gain;
      com.y += pullY * comShare * gain;

      // Lateral lever torque when holding left/right edge of card
      const sideTorque = (pullY * (grabLocal.x / metrics.cardW)) * 0.35;
      com.x += rx * sideTorque;
      com.y += ry * sideTorque;
    }

    // 4. Multi-iteration constraint solver (inextensible card + taut woven strap + hinge lug)
    const clampNode = nodes[4];
    for (let iter = 0; iter < 12; iter++) {
      // Anchor pinned to node[1]
      solveDistance(nodes[0], nodes[1], segLen, 0, 1, 0.02);
      for (let i = 1; i < STRAP_SEGS; i++) {
        solveDistance(nodes[i], nodes[i + 1], segLen, 0.5, 0.5, 0.02);
      }
      // Metal clamp lug (nodes[4]) <-> grommet (nodes[5]) rigid 26px hardware link
      solveDistance(clampNode, grommet, 26, 0.68, 0.32, 0.0);
      // Rigid PVC card body: grommet (nodes[5]) <-> COM (nodes[6])
      solveDistance(grommet, com, metrics.bodyLen, 0.34, 0.66, 0.0);

      // Gentle bending resistance at clamp so ribbon exits smoothly from metal crimp
      if (iter < 4) {
        const prev = nodes[3];
        const dx = grommet.x - prev.x;
        const dy = grommet.y - prev.y;
        const d = Math.hypot(dx, dy) || 1;
        const targetX = prev.x + (dx / d) * segLen;
        const targetY = prev.y + (dy / d) * segLen;
        clampNode.x += (targetX - clampNode.x) * 0.14;
        clampNode.y += (targetY - clampNode.y) * 0.14;
      }

      // Soft upper ceiling so grommet never clips off the top edge
      if (grommet.y < 52) {
        grommet.y = 52;
      }
    }
  }

  const FIXED_DT = 1000 / 120; // 120Hz deterministic physics steps
  let lastTime = performance.now();
  let accumulator = 0;
  let rafId = null;
  let idleFrames = 0;
  let cachedLayerRect = null;

  function wakePhysics() {
    idleFrames = 0;
    if (rafId === null && !prefersReduced) {
      lastTime = performance.now();
      accumulator = 0;
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  function renderFrame(now) {
    rafId = null;
    const scrollY = window.scrollY || window.pageYOffset || 0;

    // Sleep cleanly while hero is scrolled off-screen so page scroll stays 100% fluid
    if (scrollY > metrics.h * 1.15 && !isGrabbing) {
      return;
    }

    const frameDelta = Math.min(40, Math.max(0, now - lastTime));
    lastTime = now;

    if (!prefersReduced) {
      accumulator += frameDelta;
      let steps = 0;
      while (accumulator >= FIXED_DT && steps < 5) {
        physicsStep();
        accumulator -= FIXED_DT;
        steps += 1;
      }
    }

    const grommet = nodes[5];
    const com = nodes[6];
    const clampNode = nodes[4];

    // True card angle in screen coords (CSS rotateZ(+deg) rotates (0, +1) -> (-sin, +cos))
    const bodyDx = com.x - grommet.x;
    const bodyDy = com.y - grommet.y;
    const angleRad = Math.atan2(-bodyDx, bodyDy);
    const deg = (angleRad * 180) / Math.PI;

    let angStep = angleRad - prevAngle;
    if (angStep > Math.PI) angStep -= Math.PI * 2;
    if (angStep < -Math.PI) angStep += Math.PI * 2;
    prevAngle = angleRad;
    cardRotVel = cardRotVel * 0.72 + angStep * 0.28;

    // Velocity of COM & grommet for natural 3D aerodynamic banking
    const comVx = com.x - com.ox;
    const comVy = com.y - com.oy;
    flipWobble *= 0.88;

    const hoverTiltY = isHovering && !isGrabbing ? hoverNorm.x * 16 : 0;
    const hoverTiltX = isHovering && !isGrabbing ? -hoverNorm.y * 12 : 0;

    // Swinging fast right banks the badge around Y axis realistically
    const bankY = clamp(comVx * 2.9 + cardRotVel * 160 + (grommet.x - metrics.ax) * 0.035 + hoverTiltY, -32, 32);
    const pitchX = clamp(-comVy * 2.1 - (isGrabbing ? 7 : 0) + hoverTiltX + flipWobble * 6, -24, 24);

    tiltY += (bankY - tiltY) * 0.2;
    tiltX += (pitchX - tiltX) * 0.2;

    const targetScale = isGrabbing ? 1.032 : (isHovering ? 1.012 : 1);
    liftScale += (targetScale - liftScale) * 0.16;

    // Transform card locked around transform-origin (50%, pivotY)
    const cardLeft = grommet.x - metrics.cardW / 2;
    const cardTop = grommet.y - metrics.pivotY;

    cardWrap.style.transform = `translate3d(${cardLeft.toFixed(2)}px, ${cardTop.toFixed(2)}px, 0) scale(${liftScale.toFixed(4)}) rotateZ(${deg.toFixed(2)}deg) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;

    // Multi-layer studio specular reflection driven by real 3D tilt + hover + velocity
    const isFlipped = card.classList.contains('is-flipped');
    const faceTiltY = isFlipped ? -tiltY : tiltY;
    const tiltEnergy = clamp(Math.hypot(tiltX, faceTiltY, deg * 0.45) / 24, 0, 1);

    const gx = clamp(50 + faceTiltY * 2.2 + (isHovering ? hoverNorm.x * 28 : 0), 6, 94);
    const gy = clamp(16 - tiltX * 1.9 + (isHovering ? hoverNorm.y * 24 : 0), 5, 88);
    const specAngle = 166 + deg * 0.8 + faceTiltY * 1.25;
    const specPos = clamp(30 + faceTiltY * 1.85 + deg * 0.7, 6, 94);
    const specPeak = 0.24 + tiltEnergy * 0.46 + Math.abs(flipWobble) * 0.16;
    const streakAlpha = 0.12 + tiltEnergy * 0.26;
    const spotAlpha = 0.30 + tiltEnergy * 0.44;

    glints.forEach((g) => {
      g.style.setProperty('--gx', `${gx.toFixed(1)}%`);
      g.style.setProperty('--gy', `${gy.toFixed(1)}%`);
      g.style.setProperty('--spec-angle', `${specAngle.toFixed(1)}deg`);
      g.style.setProperty('--spec-pos', `${specPos.toFixed(1)}%`);
      g.style.setProperty('--spec-peak', Math.min(0.8, specPeak).toFixed(3));
      g.style.setProperty('--streak-alpha', Math.min(0.48, streakAlpha).toFixed(3));
      g.style.setProperty('--spot-alpha', Math.min(0.8, spotAlpha).toFixed(3));
    });

    // Clamp & split ring align cleanly along clampNode -> grommet vector
    const clampDx = grommet.x - clampNode.x;
    const clampDy = grommet.y - clampNode.y;
    const clampDeg = (Math.atan2(-clampDx, clampDy) * 180) / Math.PI;

    // Render curved ribbon spline through nodes[0..4] (ending right inside metal clamp!)
    const ribbonPath = buildRibbonPath(nodes.slice(0, 5));
    if (strapBack) strapBack.setAttribute('d', ribbonPath);
    if (strapMain) strapMain.setAttribute('d', ribbonPath);
    if (strapText) strapText.setAttribute('href', '#lyStrapMain');
    if (clipGroup) {
      clipGroup.setAttribute('transform', `translate(${grommet.x.toFixed(1)}, ${grommet.y.toFixed(1)}) rotate(${clampDeg.toFixed(1)})`);
    }

    const activeEnergy = Math.abs(comVx) + Math.abs(comVy) + Math.abs(cardRotVel) + Math.abs(tiltX) + Math.abs(tiltY) + Math.abs(flipWobble);
    if (!isGrabbing && !isHovering && activeEnergy < 0.08) {
      idleFrames += 1;
    } else {
      idleFrames = 0;
    }

    if (!prefersReduced && idleFrames < 30) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  rafId = requestAnimationFrame(renderFrame);

  // Convert screen pointer into card's unrotated local coords relative to grommet pivot
  function updateGrabLocal(clientX, clientY) {
    cachedLayerRect = layer.getBoundingClientRect();
    const px = clientX - cachedLayerRect.left;
    const py = clientY - cachedLayerRect.top;
    const grommet = nodes[5];
    const com = nodes[6];
    const bx = com.x - grommet.x;
    const by = com.y - grommet.y;
    const bLen = Math.hypot(bx, by) || metrics.bodyLen;
    const ux = bx / bLen;
    const uy = by / bLen;
    const rx = uy;
    const ry = -ux;
    const dx = px - grommet.x;
    const dy = py - grommet.y;

    grabLocal = {
      x: clamp(dx * rx + dy * ry, -metrics.cardW * 0.48, metrics.cardW * 0.48),
      y: clamp(dx * ux + dy * uy, 8, metrics.cardH * 0.92)
    };
    pointerPos = { x: px, y: py };
  }

  cardWrap.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    isGrabbing = true;
    maxMoveDist = 0;
    pointerStart = { x: e.clientX, y: e.clientY };
    updateGrabLocal(e.clientX, e.clientY);
    cardWrap.classList.add('is-grabbing');
    cardWrap.setPointerCapture(e.pointerId);
    wakePhysics();
  });

  cardWrap.addEventListener('pointermove', (e) => {
    if (!cachedLayerRect) cachedLayerRect = layer.getBoundingClientRect();
    const px = e.clientX - cachedLayerRect.left;
    const py = e.clientY - cachedLayerRect.top;
    const grommet = nodes[5];
    hoverNorm = {
      x: clamp((px - grommet.x) / (metrics.cardW * 0.5), -1, 1),
      y: clamp((py - (grommet.y + metrics.cardH * 0.45)) / (metrics.cardH * 0.5), -1, 1)
    };

    if (!isGrabbing) {
      wakePhysics();
      return;
    }
    pointerPos = { x: px, y: Math.max(52, py) };
    maxMoveDist = Math.max(maxMoveDist, Math.hypot(e.clientX - pointerStart.x, e.clientY - pointerStart.y));
  });

  cardWrap.addEventListener('pointerenter', () => {
    isHovering = true;
    cachedLayerRect = layer.getBoundingClientRect();
    wakePhysics();
  });

  cardWrap.addEventListener('pointerleave', () => {
    isHovering = false;
    hoverNorm = { x: 0, y: 0 };
    wakePhysics();
  });

  function flipBadge() {
    card.classList.toggle('is-flipped');
    // Tactile tap impulse on card COM + light reflection flash
    const dir = card.classList.contains('is-flipped') ? 1 : -1;
    nodes[6].ox -= dir * 4.5;
    nodes[6].oy -= 2.2;
    flipWobble = 2.4 * dir;
    wakePhysics();
  }

  function releaseGrab(e) {
    if (!isGrabbing) return;
    isGrabbing = false;
    cardWrap.classList.remove('is-grabbing');
    try { cardWrap.releasePointerCapture(e.pointerId); } catch (_) {}

    if (maxMoveDist < 8) {
      flipBadge();
    } else {
      wakePhysics();
    }
  }

  cardWrap.addEventListener('pointerup', releaseGrab);
  cardWrap.addEventListener('pointercancel', releaseGrab);

  cardWrap.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      flipBadge();
    }
  });

  // Gentle breeze impulse when cursor moves across hero canvas
  let prevMouseX = null;
  layer.parentElement.addEventListener('pointermove', (e) => {
    if (isGrabbing || isHovering || prefersReduced) {
      prevMouseX = e.clientX;
      return;
    }
    if (prevMouseX !== null) {
      const dx = clamp(e.clientX - prevMouseX, -24, 24);
      if (Math.abs(dx) > 1.5) {
        nodes[6].x += dx * 0.04;
        nodes[3].x += dx * 0.012;
        wakePhysics();
      }
    }
    prevMouseX = e.clientX;
  });

  // Scroll inertia ripple along strap + card weight (and wake when returning into hero!)
  let lastScrollY = window.scrollY || 0;
  window.addEventListener('scroll', () => {
    const nowY = window.scrollY || 0;
    const delta = nowY - lastScrollY;
    lastScrollY = nowY;
    if (isGrabbing || prefersReduced || nowY > metrics.h * 1.15) return;
    const pushY = clamp(delta * 0.075, -5.5, 5.5);
    const pushX = clamp(delta * 0.03, -4, 4);
    nodes[6].oy += pushY;
    nodes[6].ox -= pushX;
    nodes[5].ox -= pushX * 0.4;
    wakePhysics();
  }, { passive: true });

  window.addEventListener('resize', () => {
    const oldAx = metrics.ax;
    metrics = getMetrics();
    cachedLayerRect = null;
    const shiftX = metrics.ax - oldAx;
    nodes.forEach((n) => {
      n.x += shiftX;
      n.ox += shiftX;
    });
    wakePhysics();
  });
})();
