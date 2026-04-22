/* ==========================================================================
   MERSI — script.js
   · Auto-advancing fullscreen slider with cross-fade + subtle Ken-Burns
   · Page transition curtain (cream wipe in/out)
   · Nav scroll behaviour
   · Mobile burger menu (clip-path reveal)
   · Project filter on projets.html
   · IntersectionObserver scroll reveal [data-aos]
   ========================================================================== */

(function () {
  'use strict';

  /* ── Page-entry curtain ─────────────────────────────────────────────── */
  (function initPageTransition() {
    const curtain = document.createElement('div');
    curtain.className = 'page-transition';
    document.body.prepend(curtain);

    // Remove after entry animation is done
    curtain.addEventListener('animationend', () => curtain.remove(), { once: true });

    // Attach curtain-out to every internal link
    document.addEventListener('click', function (e) {
      const a = e.target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto')) return;
      e.preventDefault();

      const out = document.createElement('div');
      out.className = 'page-transition out';
      document.body.prepend(out);

      out.addEventListener('animationend', () => {
        window.location.href = href;
      }, { once: true });
    });
  })();


  /* ── Nav scroll behaviour ───────────────────────────────────────────── */
  const navWrap = document.getElementById('nav-wrap');
  if (navWrap) {
    const onScroll = () => {
      navWrap.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // initial
  }


  /* ── Mobile burger menu ─────────────────────────────────────────────── */
  const burger    = document.getElementById('nav-burger');
  const overlay   = document.getElementById('mob-overlay');
  const mobClose  = document.getElementById('mob-close');
  const mobLinks  = document.querySelectorAll('.mob-link');

  function openMenu() {
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    burger.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (burger) burger.addEventListener('click', openMenu);
  if (mobClose) mobClose.addEventListener('click', closeMenu);
  mobLinks.forEach(l => l.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });


  /* ── HERO SLIDER (index.html) ───────────────────────────────────────── */
  const sliderEl   = document.getElementById('slider');
  const dotsWrap   = document.getElementById('slider-dots');
  const prevBtn    = document.getElementById('slider-prev');
  const nextBtn    = document.getElementById('slider-next');

  if (sliderEl && dotsWrap) {
    const slides     = Array.from(sliderEl.querySelectorAll('.slide'));
    const total      = slides.length;
    let   current    = 0;
    let   timer      = null;
    let   isAnimating = false;
    const INTERVAL   = 5000; // ms between auto-advances

    /* Build dots */
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.dataset.i = i;
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });

    const dots = Array.from(dotsWrap.querySelectorAll('.slider-dot'));

    function goTo(next) {
      if (isAnimating || next === current) return;
      isAnimating = true;

      const prevSlide = slides[current];
      const nextSlide = slides[next];

      // Remove active, add prev (for z-index layering)
      prevSlide.classList.remove('active');
      prevSlide.classList.add('prev');
      nextSlide.classList.add('active');

      // Update dots
      dots[current].classList.remove('active');
      dots[next].classList.add('active');

      current = next;

      // After transition, clean up prev class
      setTimeout(() => {
        prevSlide.classList.remove('prev');
        isAnimating = false;
      }, 950);

      resetTimer();
    }

    function advance() {
      goTo((current + 1) % total);
    }

    function resetTimer() {
      clearInterval(timer);
      timer = setInterval(advance, INTERVAL);
    }

    // Arrow buttons
    if (prevBtn) prevBtn.addEventListener('click', () => goTo((current - 1 + total) % total));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo((current + 1) % total));

    // Touch / swipe support
    let touchStartX = 0;
    sliderEl.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    sliderEl.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 50) {
        dx < 0 ? goTo((current + 1) % total) : goTo((current - 1 + total) % total);
      }
    }, { passive: true });

    // Keyboard
    document.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft')  goTo((current - 1 + total) % total);
      if (e.key === 'ArrowRight') goTo((current + 1) % total);
    });

    // Pause on hover
    sliderEl.addEventListener('mouseenter', () => clearInterval(timer));
    sliderEl.addEventListener('mouseleave', resetTimer);

    // Start
    resetTimer();
  }


  /* ── PROJETS FILTER (projets.html) ─────────────────────────────────── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projItems  = document.querySelectorAll('.proj-item');

  if (filterBtns.length && projItems.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('filter-btn--active'));
        this.classList.add('filter-btn--active');

        const cat = this.dataset.filter;

        projItems.forEach(item => {
          const match = cat === 'all' || item.dataset.category === cat;
          if (match) {
            item.classList.remove('hidden');
            // Re-trigger AOS by resetting and re-observing
            item.classList.remove('aos-in');
            void item.offsetWidth; // reflow
            aosObserver.observe(item);
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }


  /* ── IntersectionObserver — scroll reveal ───────────────────────────── */
  const aosEls = document.querySelectorAll('[data-aos]');
  const aosObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-in');
        aosObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  aosEls.forEach(el => aosObserver.observe(el));


  /* ── Smooth anchor scroll ───────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });


  /* ── Detail page: scroll-reveal for .reveal-img elements ───────────── */
  const revealImgs = document.querySelectorAll('.reveal-img');
  if (revealImgs.length) {
    const imgObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          imgObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -60px 0px'
    });
    revealImgs.forEach(el => imgObserver.observe(el));
  }

  /* ── Detail page: scroll-reveal for .reveal-text elements ──────────── */
  const revealTexts = document.querySelectorAll('.reveal-text');
  if (revealTexts.length) {
    const textObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          textObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });
    revealTexts.forEach(el => textObserver.observe(el));
  }

  /* ── Detail page: hero right photo Ken-Burns on load ───────────────── */
  const heroImg = document.querySelector('.det-hero__right-img');
  if (heroImg) {
    // Trigger immediately after page curtain opens
    requestAnimationFrame(() => {
      setTimeout(() => heroImg.classList.add('is-visible'), 100);
    });
  }

  /* ── Detail page: det-next scroll reveal ────────────────────────────── */
  const detNext = document.querySelector('.det-next');
  if (detNext) {
    const nextObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          nextObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    nextObserver.observe(detNext);
  }

})();

/* ── EQUIPMENT Q&A ACCORDION ──────────────────────────────────────────── */
(function () {
  'use strict';
  document.querySelectorAll('.equip-qa__q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement;
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.equip-qa__item.open').forEach(function (el) {
        el.classList.remove('open');
        el.querySelector('.equip-qa__q').setAttribute('aria-expanded', 'false');
        el.querySelector('.equip-qa__a').setAttribute('aria-hidden', 'true');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        item.querySelector('.equip-qa__a').setAttribute('aria-hidden', 'false');
      }
    });
  });
})();
