/* detail-hscroll.js — wheel → horizontal scroll on .hpage rail */
(function () {
  'use strict';

  const rail = document.querySelector('.hpage');
  const fill = document.querySelector('.hsl-progress-fill');
  if (!rail) return;

  /* On mobile let native vertical scroll handle it */
  if (window.matchMedia('(max-width:768px)').matches) return;

  let target  = 0;
  let current = 0;
  let rafId   = null;

  /* Linear interpolation for smooth deceleration */
  function lerp(a, b, t) { return a + (b - a) * t; }

  function clamp(v, min, max) { return Math.min(Math.max(v, min), max); }

  function maxScroll() { return rail.scrollWidth - rail.clientWidth; }

  function updateBar() {
    if (!fill) return;
    const pct = maxScroll() > 0 ? (current / maxScroll()) * 100 : 0;
    fill.style.width = pct + '%';
  }

  function animate() {
    current = lerp(current, target, 0.12);

    if (Math.abs(current - target) < 0.5) {
      current = target;
      rafId   = null;
    }

    rail.scrollLeft = current;
    updateBar();

    if (rafId !== null) {
      rafId = requestAnimationFrame(animate);
    }
  }

  function startAnim() {
    if (!rafId) {
      rafId = requestAnimationFrame(animate);
    }
  }

  function scroll(delta) {
    target = clamp(target + delta, 0, maxScroll());
    startAnim();
  }

  /* ── Wheel on the WHOLE document → horizontal ── */
  document.addEventListener('wheel', function (e) {
    e.preventDefault();
    /* Use deltaY (vertical wheel) + deltaX (horizontal trackpad) */
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    scroll(delta * 2);
  }, { passive: false });

  /* ── Native scroll sync (trackpad horizontal swipe) ── */
  rail.addEventListener('scroll', function () {
    if (Math.abs(rail.scrollLeft - current) > 2) {
      /* User scrolled natively; resync */
      current = rail.scrollLeft;
      target  = rail.scrollLeft;
      updateBar();
    }
  }, { passive: true });

  /* ── Arrow keys ── */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      scroll(400);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      scroll(-400);
    }
  });

  /* ── Touch / swipe (desktop tablets) ── */
  let tx0 = 0, base = 0;

  rail.addEventListener('touchstart', function (e) {
    tx0  = e.touches[0].clientX;
    base = rail.scrollLeft;
    target  = rail.scrollLeft;
    current = rail.scrollLeft;
  }, { passive: true });

  rail.addEventListener('touchmove', function (e) {
    const dx = tx0 - e.touches[0].clientX;
    const val = clamp(base + dx, 0, maxScroll());
    rail.scrollLeft = val;
    current = val;
    target  = val;
    updateBar();
  }, { passive: true });

  /* Sync from initial scroll position (e.g. browser back-forward cache) */
  target  = rail.scrollLeft;
  current = rail.scrollLeft;

})();

/* ── LIGHTBOX ────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  /* Build overlay once */
  const overlay = document.createElement('div');
  overlay.id = 'lb-overlay';
  overlay.innerHTML = `
    <button id="lb-close" aria-label="Fermer">&#10005;</button>
    <img id="lb-img" src="" alt="" />
  `;
  document.body.appendChild(overlay);

  const lbImg   = document.getElementById('lb-img');
  const lbClose = document.getElementById('lb-close');

  function open(src, alt) {
    lbImg.src = src;
    lbImg.alt = alt || '';
    overlay.classList.add('lb-visible');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    overlay.classList.remove('lb-visible');
    document.body.style.overflow = '';
    setTimeout(() => { lbImg.src = ''; }, 300);
  }

  /* Click on any hsl-img inside a photo/full/wide panel (not next panel) */
  document.querySelectorAll(
    '.hsl-panel--full .hsl-img, .hsl-panel--wide .hsl-img, .hsl-panel--photo .hsl-img'
  ).forEach(function (img) {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', function () { open(img.src, img.alt); });
  });

  /* Close on button, overlay click, or Escape */
  lbClose.addEventListener('click', close);
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });
})();
