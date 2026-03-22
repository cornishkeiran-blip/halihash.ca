/* ============================================================
   JOINT ROLLING — SCROLL-TRIGGERED SVG ANIMATION
   ============================================================ */
(function () {
  'use strict';

  const hero = document.getElementById('hero');
  const scene = document.getElementById('jointScene');
  if (!hero || !scene) return;

  /* ----------------------------------------------------------
     EASING HELPERS
     ---------------------------------------------------------- */
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  /** Map a value within a sub-range [start,end] to 0-1, then ease it */
  function phase(progress, start, end) {
    var raw = Math.max(0, Math.min(1, (progress - start) / (end - start)));
    return easeInOutCubic(raw);
  }

  /* ----------------------------------------------------------
     CREATE SVG ELEMENTS
     ---------------------------------------------------------- */
  var ns = 'http://www.w3.org/2000/svg';

  function el(tag, attrs) {
    var e = document.createElementNS(ns, tag);
    for (var k in attrs) {
      e.setAttribute(k, attrs[k]);
    }
    return e;
  }

  // Determine sizing — responsive
  var isMobile = window.innerWidth < 600;
  var W = isMobile ? 340 : 600;
  var H = isMobile ? 180 : 240;
  var jointLen = isMobile ? 240 : 420;
  var jointH = isMobile ? 34 : 48;
  var cx = W / 2;
  var cy = H / 2;
  var x0 = cx - jointLen / 2;
  var x1 = cx + jointLen / 2;

  var svg = el('svg', {
    viewBox: '0 0 ' + W + ' ' + H,
    width: W,
    height: H,
    style: 'will-change: transform; max-width: 90vw; height: auto;'
  });

  // Ambient glow div
  var glow = document.createElement('div');
  glow.className = 'joint-glow';
  glow.style.opacity = '0';
  scene.appendChild(glow);

  /* --- DEFS: filters & gradients --- */
  var defs = el('defs', {});

  // Paper texture gradient
  var paperGrad = el('linearGradient', { id: 'paperGrad', x1: '0', y1: '0', x2: '0', y2: '1' });
  paperGrad.appendChild(el('stop', { offset: '0%', 'stop-color': '#f5f0e0' }));
  paperGrad.appendChild(el('stop', { offset: '50%', 'stop-color': '#ede6d0' }));
  paperGrad.appendChild(el('stop', { offset: '100%', 'stop-color': '#e0d8c0' }));
  defs.appendChild(paperGrad);

  // Rolled joint gradient (darker, wrapped look)
  var rolledGrad = el('linearGradient', { id: 'rolledGrad', x1: '0', y1: '0', x2: '0', y2: '1' });
  rolledGrad.appendChild(el('stop', { offset: '0%', 'stop-color': '#e8e0cc' }));
  rolledGrad.appendChild(el('stop', { offset: '30%', 'stop-color': '#d6cdb5' }));
  rolledGrad.appendChild(el('stop', { offset: '70%', 'stop-color': '#c4b99a' }));
  rolledGrad.appendChild(el('stop', { offset: '100%', 'stop-color': '#d6cdb5' }));
  defs.appendChild(rolledGrad);

  // Weed green gradient
  var weedGrad = el('linearGradient', { id: 'weedGrad', x1: '0', y1: '0', x2: '1', y2: '1' });
  weedGrad.appendChild(el('stop', { offset: '0%', 'stop-color': '#3da85e' }));
  weedGrad.appendChild(el('stop', { offset: '100%', 'stop-color': '#2d8a4e' }));
  defs.appendChild(weedGrad);

  // Flame gradient
  var flameGrad = el('radialGradient', { id: 'flameGrad', cx: '0.5', cy: '0.8', r: '0.6' });
  flameGrad.appendChild(el('stop', { offset: '0%', 'stop-color': '#fff4b0' }));
  flameGrad.appendChild(el('stop', { offset: '30%', 'stop-color': '#ffa040' }));
  flameGrad.appendChild(el('stop', { offset: '70%', 'stop-color': '#ff5500' }));
  flameGrad.appendChild(el('stop', { offset: '100%', 'stop-color': '#cc220088' }));
  defs.appendChild(flameGrad);

  // Smoke filter
  var smokeFilter = el('filter', { id: 'smokeBlur', x: '-50%', y: '-50%', width: '200%', height: '200%' });
  smokeFilter.appendChild(el('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '3' }));
  defs.appendChild(smokeFilter);

  // Shadow filter for paper
  var shadowFilter = el('filter', { id: 'paperShadow', x: '-10%', y: '-10%', width: '120%', height: '140%' });
  shadowFilter.appendChild(el('feDropShadow', { dx: '0', dy: '2', stdDeviation: '4', 'flood-color': 'rgba(0,0,0,0.3)' }));
  defs.appendChild(shadowFilter);

  svg.appendChild(defs);

  /* --- GROUPS for layering --- */
  var gPaper = el('g', { id: 'gPaper', style: 'will-change: transform, opacity;' });
  var gWeed = el('g', { id: 'gWeed', style: 'will-change: transform, opacity;' });
  var gRolled = el('g', { id: 'gRolled', style: 'will-change: transform, opacity;' });
  var gTwist = el('g', { id: 'gTwist', style: 'will-change: transform, opacity;' });
  var gFlame = el('g', { id: 'gFlame', style: 'will-change: transform, opacity;' });
  var gSmoke = el('g', { id: 'gSmoke', style: 'will-change: transform, opacity;' });

  svg.appendChild(gPaper);
  svg.appendChild(gWeed);
  svg.appendChild(gRolled);
  svg.appendChild(gTwist);
  svg.appendChild(gFlame);
  svg.appendChild(gSmoke);

  /* --- ROLLING PAPER --- */
  var paperR = jointH * 0.15;
  var paper = el('rect', {
    x: x0,
    y: cy - jointH / 2,
    width: jointLen,
    height: jointH,
    rx: paperR,
    ry: paperR,
    fill: 'url(#paperGrad)',
    filter: 'url(#paperShadow)',
    stroke: '#c8c0a8',
    'stroke-width': '0.5'
  });
  gPaper.appendChild(paper);

  // Paper crease lines for texture
  for (var i = 0; i < 3; i++) {
    var lx = x0 + jointLen * (0.25 + i * 0.25);
    var crease = el('line', {
      x1: lx, y1: cy - jointH / 2 + 3,
      x2: lx + 4, y2: cy + jointH / 2 - 3,
      stroke: '#d0c8b0',
      'stroke-width': '0.3',
      opacity: '0.5'
    });
    gPaper.appendChild(crease);
  }

  /* --- WEED CLUSTERS --- */
  // Generate organic weed shapes spread across the paper
  var weedShapes = [];
  var numClusters = isMobile ? 18 : 30;
  var weedAreaX0 = x0 + jointLen * 0.08;
  var weedAreaX1 = x1 - jointLen * 0.08;
  var weedAreaY0 = cy - jointH * 0.3;
  var weedAreaY1 = cy + jointH * 0.3;

  // Seeded-ish random for consistent placement
  function seededRandom(i) {
    var x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }

  for (var i = 0; i < numClusters; i++) {
    var wx = weedAreaX0 + (weedAreaX1 - weedAreaX0) * seededRandom(i);
    var wy = weedAreaY0 + (weedAreaY1 - weedAreaY0) * seededRandom(i + 50);
    var wr = (isMobile ? 2.5 : 4) + seededRandom(i + 100) * (isMobile ? 3 : 5);

    // Each cluster = a few overlapping circles for organic look
    var clusterG = el('g', {});
    var numDots = 2 + Math.floor(seededRandom(i + 200) * 3);
    for (var j = 0; j < numDots; j++) {
      var dx = (seededRandom(i * 10 + j * 7) - 0.5) * wr;
      var dy = (seededRandom(i * 10 + j * 13 + 3) - 0.5) * wr * 0.7;
      var dr = wr * 0.4 + seededRandom(i * 10 + j * 17) * wr * 0.4;
      var green = '#' + (
        (0x20 + Math.floor(seededRandom(i + j * 31) * 0x20)).toString(16) +
        (0x70 + Math.floor(seededRandom(i + j * 37) * 0x30)).toString(16) +
        (0x30 + Math.floor(seededRandom(i + j * 41) * 0x25)).toString(16)
      );
      clusterG.appendChild(el('circle', {
        cx: wx + dx,
        cy: wy + dy,
        r: dr,
        fill: green,
        opacity: (0.7 + seededRandom(i + j * 53) * 0.3).toFixed(2)
      }));
    }
    // A few tiny brown/dark specks (stems)
    if (seededRandom(i + 300) > 0.5) {
      clusterG.appendChild(el('line', {
        x1: wx - wr * 0.3,
        y1: wy,
        x2: wx + wr * 0.5,
        y2: wy - wr * 0.4,
        stroke: '#5a4a30',
        'stroke-width': '0.5',
        'stroke-linecap': 'round'
      }));
    }
    gWeed.appendChild(clusterG);
    weedShapes.push(clusterG);
  }

  /* --- ROLLED JOINT (the final cylindrical shape) --- */
  var rolledH = jointH * 0.55;
  var rolledR = rolledH / 2;

  // Main body
  var rolledBody = el('rect', {
    x: x0 + jointLen * 0.02,
    y: cy - rolledH / 2,
    width: jointLen * 0.85,
    height: rolledH,
    rx: rolledR,
    ry: rolledR,
    fill: 'url(#rolledGrad)',
    stroke: '#b0a888',
    'stroke-width': '0.5'
  });
  gRolled.appendChild(rolledBody);

  // Subtle ridge lines on rolled joint
  for (var i = 0; i < 5; i++) {
    var rx = x0 + jointLen * (0.1 + i * 0.15);
    gRolled.appendChild(el('line', {
      x1: rx, y1: cy - rolledH / 2 + 1,
      x2: rx + 1, y2: cy + rolledH / 2 - 1,
      stroke: '#c4b99a',
      'stroke-width': '0.4',
      opacity: '0.4'
    }));
  }

  // Seam line along the middle
  gRolled.appendChild(el('line', {
    x1: x0 + jointLen * 0.05,
    y1: cy + rolledH * 0.15,
    x2: x0 + jointLen * 0.85,
    y2: cy + rolledH * 0.15,
    stroke: '#a89870',
    'stroke-width': '0.4',
    opacity: '0.5',
    'stroke-dasharray': '4,3'
  }));

  /* --- TWISTED TIP --- */
  var twistX = x0 + jointLen * 0.87;
  var twistLen = jointLen * 0.13;

  // Tapered tip shape using a path
  var tipTop = cy - rolledH / 2;
  var tipBot = cy + rolledH / 2;
  var tipEndY = cy;
  var tipEndX = twistX + twistLen;

  var twistPath = el('path', {
    d: 'M' + twistX + ',' + tipTop +
       ' C' + (twistX + twistLen * 0.5) + ',' + tipTop + ' ' +
       (twistX + twistLen * 0.8) + ',' + (cy - 3) + ' ' +
       tipEndX + ',' + tipEndY +
       ' C' + (twistX + twistLen * 0.8) + ',' + (cy + 3) + ' ' +
       (twistX + twistLen * 0.5) + ',' + tipBot + ' ' +
       twistX + ',' + tipBot + ' Z',
    fill: 'url(#rolledGrad)',
    stroke: '#b0a888',
    'stroke-width': '0.5'
  });
  gTwist.appendChild(twistPath);

  // Twist lines
  for (var i = 0; i < 4; i++) {
    var t = 0.15 + i * 0.2;
    var lx = twistX + twistLen * t;
    var narrowFactor = 1 - t * 0.7;
    gTwist.appendChild(el('line', {
      x1: lx,
      y1: cy - rolledH / 2 * narrowFactor,
      x2: lx + 2,
      y2: cy + rolledH / 2 * narrowFactor,
      stroke: '#a89870',
      'stroke-width': '0.4',
      opacity: (0.6 - t * 0.3).toFixed(2)
    }));
  }

  /* --- FLAME (at the opposite end — left side) --- */
  var flameX = x0 + jointLen * 0.02;
  var flameBaseY = cy;

  // Outer flame
  var flameOuter = el('path', {
    d: 'M' + (flameX - 2) + ',' + (flameBaseY + 6) +
       ' Q' + (flameX - 14) + ',' + flameBaseY + ' ' +
       (flameX - 8) + ',' + (flameBaseY - 22) +
       ' Q' + (flameX - 4) + ',' + (flameBaseY - 12) + ' ' +
       (flameX - 2) + ',' + (flameBaseY - 26) +
       ' Q' + (flameX + 2) + ',' + (flameBaseY - 14) + ' ' +
       (flameX + 6) + ',' + (flameBaseY - 18) +
       ' Q' + (flameX + 10) + ',' + (flameBaseY - 4) + ' ' +
       (flameX + 4) + ',' + (flameBaseY + 6) + ' Z',
    fill: 'url(#flameGrad)',
    opacity: '0.9'
  });
  gFlame.appendChild(flameOuter);

  // Inner flame (brighter core)
  var flameInner = el('path', {
    d: 'M' + (flameX - 1) + ',' + (flameBaseY + 2) +
       ' Q' + (flameX - 6) + ',' + (flameBaseY - 2) + ' ' +
       (flameX - 3) + ',' + (flameBaseY - 12) +
       ' Q' + (flameX) + ',' + (flameBaseY - 6) + ' ' +
       (flameX + 1) + ',' + (flameBaseY - 14) +
       ' Q' + (flameX + 4) + ',' + (flameBaseY - 4) + ' ' +
       (flameX + 3) + ',' + (flameBaseY + 2) + ' Z',
    fill: '#ffe870',
    opacity: '0.85'
  });
  gFlame.appendChild(flameInner);

  // Ember glow on the tip
  var ember = el('ellipse', {
    cx: flameX,
    cy: flameBaseY,
    rx: rolledR + 2,
    ry: rolledR,
    fill: '#ff6600',
    opacity: '0.5'
  });
  gFlame.appendChild(ember);

  /* --- SMOKE WISPS --- */
  for (var i = 0; i < 3; i++) {
    var smokeY = flameBaseY - 28 - i * 14;
    var smokeX2 = flameX - 6 + i * 5;
    var wisp = el('ellipse', {
      cx: smokeX2,
      cy: smokeY,
      rx: 6 + i * 3,
      ry: 3 + i * 2,
      fill: '#b388ff',
      opacity: '0',
      filter: 'url(#smokeBlur)'
    });
    gSmoke.appendChild(wisp);
  }

  scene.appendChild(svg);

  /* ----------------------------------------------------------
     SCROLL-LINKED ANIMATION LOOP
     ---------------------------------------------------------- */
  var ticking = false;

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }

  function update() {
    ticking = false;

    var rect = hero.getBoundingClientRect();
    var scrollable = hero.scrollHeight - window.innerHeight;
    if (scrollable <= 0) return;

    var progress = Math.max(0, Math.min(1, -rect.top / scrollable));

    /* Phase 1: Paper appears (0.00 - 0.20) */
    var p1 = phase(progress, 0.0, 0.20);
    gPaper.setAttribute('opacity', p1);
    // Slide-in transform (only applied before rolling phase takes over)
    var slideX = (1 - p1) * 40;
    var slideY = (1 - p1) * 15;

    /* Phase 2: Weed fills in (0.20 - 0.45) */
    var p2 = phase(progress, 0.20, 0.45);
    gWeed.setAttribute('opacity', p2);
    // Weed clusters fade and pop in one by one
    for (var i = 0; i < weedShapes.length; i++) {
      var t = i / weedShapes.length;
      var clusterP = Math.max(0, Math.min(1, (p2 - t * 0.6) / 0.4));
      var s = easeInOutCubic(clusterP);
      weedShapes[i].setAttribute('opacity', s);
    }

    /* Phase 3: Rolling (0.45 - 0.70) */
    var p3 = phase(progress, 0.45, 0.70);
    // Paper curls: clip the paper from bottom up via transform
    // Weed fades out as it gets wrapped
    // Rolled joint fades in
    gWeed.setAttribute('opacity', Math.max(0, 1 - p3 * 2));

    // Combine slide-in and curl transforms
    var paperScaleY = 1 - p3 * 0.6;
    var originY = cy - jointH / 2;
    if (p3 > 0) {
      // Rolling phase: curl the paper
      gPaper.setAttribute('transform',
        'translate(0,' + originY + ') scale(1,' + paperScaleY + ') translate(0,' + (-originY) + ')');
    } else {
      // Pre-roll: just slide in
      gPaper.setAttribute('transform', 'translate(' + slideX + ',' + slideY + ')');
    }

    // As rolling progresses, fade paper out and rolled joint in
    if (p3 > 0.3) {
      var rolledFade = easeInOutCubic((p3 - 0.3) / 0.7);
      gRolled.setAttribute('opacity', rolledFade);
      gPaper.setAttribute('opacity', 1 - rolledFade);
    } else {
      gRolled.setAttribute('opacity', 0);
    }

    /* Phase 4: Twist (0.70 - 0.85) */
    var p4 = phase(progress, 0.70, 0.85);
    gTwist.setAttribute('opacity', p4);
    // Scale twist from the base (transform-origin via translate trick)
    gTwist.setAttribute('transform',
      'translate(' + twistX + ',' + cy + ') scale(' + p4 + ',1) translate(' + (-twistX) + ',' + (-cy) + ')');

    /* Phase 5: Flame (0.85 - 1.00) */
    var p5 = phase(progress, 0.85, 1.0);
    gFlame.setAttribute('opacity', p5);
    // Slight flicker via scale
    var flicker = 1 + Math.sin(Date.now() * 0.008) * 0.06 * p5;
    gFlame.setAttribute('transform', 'translate(' + (flameX) + ',' + (flameBaseY - 10) + ') scale(' + flicker + ') translate(' + (-flameX) + ',' + (-(flameBaseY - 10)) + ')');

    // Smoke
    var smokeEls = gSmoke.childNodes;
    for (var i = 0; i < smokeEls.length; i++) {
      var sDelay = i * 0.08;
      var sP = Math.max(0, Math.min(1, (p5 - sDelay) / (1 - sDelay)));
      smokeEls[i].setAttribute('opacity', (sP * 0.25).toFixed(3));
      var drift = sP * (10 + i * 6);
      smokeEls[i].setAttribute('transform', 'translate(' + (i * 2 - 2) + ',' + (-drift) + ')');
    }

    /* Ambient glow — visible during phases 2-5 */
    var glowP = 0;
    if (progress > 0.15 && progress < 0.95) {
      glowP = Math.min(1, (progress - 0.15) / 0.15) * Math.min(1, (0.95 - progress) / 0.1);
    }
    glow.style.opacity = (glowP * 0.7).toFixed(3);

    // Keep flame flickering
    if (p5 > 0) {
      requestAnimationFrame(update);
    }
  }

  // Init: hide all groups
  gPaper.setAttribute('opacity', '0');
  gWeed.setAttribute('opacity', '0');
  gRolled.setAttribute('opacity', '0');
  gTwist.setAttribute('opacity', '0');
  gFlame.setAttribute('opacity', '0');
  gSmoke.setAttribute('opacity', '1');

  window.addEventListener('scroll', onScroll, { passive: true });
  // Trigger initial
  onScroll();
})();
