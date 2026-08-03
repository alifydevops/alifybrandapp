/* ============================================
   ALIFY - Home Page JS (No GSAP dependency)
   Testimonials slider + Team slider + Quick View
   ============================================ */

(function() {
  'use strict';

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    initTestimonialsSlider();
    initTeamSlider();
    initPortfolioQuickView();
  }

  // ---------- Generic Slider Factory ----------
  function createSlider(wrapperId, options) {
    var wrapper = document.getElementById(wrapperId);
    if (!wrapper) return;

    var track = wrapper.querySelector(options.trackSelector);
    if (!track) return;

    var cards = track.children;
    if (!cards.length) return;

    var prevBtn = wrapper.querySelector(options.prevSelector);
    var nextBtn = wrapper.querySelector(options.nextSelector);
    var dotsContainer = wrapper.querySelector(options.dotsSelector);

    var currentIndex = 0;
    var autoInterval;

    function getPerView() {
      var w = window.innerWidth;
      if (w <= 768) return options.mobile;
      if (w <= 1024) return options.tablet;
      return options.desktop;
    }

    function getMaxIndex() {
      return Math.max(0, cards.length - getPerView());
    }

    function updateLayout() {
      var perView = getPerView();
      var gap = window.innerWidth <= 768 ? 0 : 20;
      var wrapperWidth = wrapper.offsetWidth;
      var cardWidth = (wrapperWidth - gap * (perView - 1)) / perView;

      for (var i = 0; i < cards.length; i++) {
        cards[i].style.flex = '0 0 ' + cardWidth + 'px';
        cards[i].style.marginRight = (i < cards.length - 1) ? gap + 'px' : '0';
      }

      return { cardWidth: cardWidth, gap: gap };
    }

    function updateDots() {
      if (!dotsContainer) return;
      var maxIdx = getMaxIndex();
      dotsContainer.innerHTML = '';

      for (var i = 0; i <= maxIdx; i++) {
        var dot = document.createElement('button');
        var isActive = (i === currentIndex);
        dot.style.cssText = 'width:' + (isActive ? '24px' : '8px') +
          ';height:8px;border-radius:4px;border:none;cursor:pointer;' +
          'background:' + (isActive ? 'var(--color-green,#0CDC2A)' : 'var(--color-gray-300,#c8c8c4)') +
          ';transition:all 0.3s ease;padding:0;';
        dot.setAttribute('aria-label', 'Slide ' + (i + 1));
        dot.addEventListener('click', (function(idx) {
          return function() { goTo(idx); resetAuto(); };
        })(i));
        dotsContainer.appendChild(dot);
      }
    }

    function goTo(index) {
      var maxIdx = getMaxIndex();
      if (index < 0) index = maxIdx;
      if (index > maxIdx) index = 0;
      currentIndex = index;

      var layout = updateLayout();
      var offset = currentIndex * (layout.cardWidth + layout.gap);

      track.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
      track.style.transform = 'translateX(-' + offset + 'px)';
      updateDots();
    }

    function startAuto() {
      clearInterval(autoInterval);
      autoInterval = setInterval(function() { goTo(currentIndex + 1); }, 4500);
    }

    function resetAuto() {
      startAuto();
    }

    // Init
    updateLayout();
    goTo(0);
    startAuto();

    // Button events
    if (prevBtn) prevBtn.addEventListener('click', function() { goTo(currentIndex - 1); resetAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', function() { goTo(currentIndex + 1); resetAuto(); });

    // Touch/swipe
    var touchStartX = 0;
    track.addEventListener('touchstart', function(e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    track.addEventListener('touchend', function(e) {
      var diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) goTo(currentIndex + 1);
        else goTo(currentIndex - 1);
        resetAuto();
      }
    }, { passive: true });

    // Pause on hover
    wrapper.addEventListener('mouseenter', function() { clearInterval(autoInterval); });
    wrapper.addEventListener('mouseleave', function() { startAuto(); });

    // Resize handler
    var resizeTimer;
    window.addEventListener('resize', function() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function() {
        updateLayout();
        goTo(Math.min(currentIndex, getMaxIndex()));
      }, 150);
    });
  }

  // ---------- Testimonials Slider ----------
  function initTestimonialsSlider() {
    var slider = document.getElementById('testimonials-slider');
    if (!slider) return;

    createSlider('testimonials-slider', {
      trackSelector: '#testimonials-track',
      prevSelector: '.testimonials-nav__btn--prev',
      nextSelector: '.testimonials-nav__btn--next',
      dotsSelector: '#testimonials-dots',
      desktop: 3,
      tablet: 2,
      mobile: 1
    });
  }

  // ---------- Team Slider ----------
  function initTeamSlider() {
    var wrapper = document.getElementById('team-slider-wrapper');
    if (!wrapper) return;

    // Move nav buttons inside wrapper for the createSlider function
    // Actually they're siblings - let's handle it differently
    var track = document.getElementById('team-slider-track');
    if (!track) return;

    var cards = track.children;
    if (!cards.length) return;

    var prevBtn = document.querySelector('.team-slider-nav__btn--prev');
    var nextBtn = document.querySelector('.team-slider-nav__btn--next');
    var dotsContainer = document.getElementById('team-slider-dots');

    var currentIndex = 0;
    var autoInterval;

    function getPerView() {
      var w = window.innerWidth;
      if (w <= 768) return 1;
      if (w <= 1024) return 2;
      return 3;
    }

    function getMaxIndex() {
      return Math.max(0, cards.length - getPerView());
    }

    function updateLayout() {
      var perView = getPerView();
      var gap = window.innerWidth <= 768 ? 0 : 20;
      var wrapperEl = document.querySelector('.team-slider-wrapper');
      var wrapperWidth = wrapperEl ? wrapperEl.offsetWidth : 800;
      var cardWidth = (wrapperWidth - gap * (perView - 1)) / perView;

      for (var i = 0; i < cards.length; i++) {
        cards[i].style.flex = '0 0 ' + cardWidth + 'px';
        cards[i].style.marginRight = (i < cards.length - 1) ? gap + 'px' : '0';
      }

      return { cardWidth: cardWidth, gap: gap };
    }

    function updateDots() {
      if (!dotsContainer) return;
      var maxIdx = getMaxIndex();
      dotsContainer.innerHTML = '';

      for (var i = 0; i <= maxIdx; i++) {
        var dot = document.createElement('button');
        var isActive = (i === currentIndex);
        dot.style.cssText = 'width:' + (isActive ? '24px' : '8px') +
          ';height:8px;border-radius:4px;border:none;cursor:pointer;' +
          'background:' + (isActive ? 'var(--color-green,#0CDC2A)' : 'var(--color-gray-300,#c8c8c4)') +
          ';transition:all 0.3s ease;padding:0;';
        dot.setAttribute('aria-label', 'Team member group ' + (i + 1));
        dot.addEventListener('click', (function(idx) {
          return function() { goTo(idx); resetAuto(); };
        })(i));
        dotsContainer.appendChild(dot);
      }
    }

    function goTo(index) {
      var maxIdx = getMaxIndex();
      if (index < 0) index = maxIdx;
      if (index > maxIdx) index = 0;
      currentIndex = index;

      var layout = updateLayout();
      var offset = currentIndex * (layout.cardWidth + layout.gap);

      track.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
      track.style.transform = 'translateX(-' + offset + 'px)';
      updateDots();
    }

    function startAuto() {
      clearInterval(autoInterval);
      autoInterval = setInterval(function() { goTo(currentIndex + 1); }, 5000);
    }

    function resetAuto() { startAuto(); }

    // Init
    updateLayout();
    goTo(0);
    startAuto();

    if (prevBtn) prevBtn.addEventListener('click', function() { goTo(currentIndex - 1); resetAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', function() { goTo(currentIndex + 1); resetAuto(); });

    // Touch
    var touchStartX = 0;
    track.addEventListener('touchstart', function(e) { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    track.addEventListener('touchend', function(e) {
      var diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) goTo(currentIndex + 1); else goTo(currentIndex - 1);
        resetAuto();
      }
    }, { passive: true });

    var wrapperEl = document.querySelector('.team-slider-wrapper');
    if (wrapperEl) {
      wrapperEl.addEventListener('mouseenter', function() { clearInterval(autoInterval); });
      wrapperEl.addEventListener('mouseleave', function() { startAuto(); });
    }

    var resizeTimer;
    window.addEventListener('resize', function() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function() {
        updateLayout();
        goTo(Math.min(currentIndex, getMaxIndex()));
      }, 150);
    });
  }

  // ---------- Portfolio Quick View ----------
  function initPortfolioQuickView() {
    var overlay = document.getElementById('portfolio-quickview');
    if (!overlay) return;

    var closeBtn = document.getElementById('quickview-close');
    var cards = document.querySelectorAll('.portfolio-card[data-title]');

    cards.forEach(function(card) {
      card.addEventListener('click', function(e) {
        if (e.target.closest('.portfolio-card__view-btn')) {
          window.location.href = 'portfolio-single.html';
          return;
        }

        var img = document.getElementById('quickview-img');
        var title = document.getElementById('quickview-title');
        var category = document.getElementById('quickview-category');
        var result = document.getElementById('quickview-result');

        if (img) img.src = card.dataset.img || '';
        if (title) title.textContent = card.dataset.title || '';
        if (category) category.textContent = card.dataset.category || '';
        if (result) {
          var span = result.querySelector('span');
          if (span) span.textContent = card.dataset.result || '';
        }

        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function() {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

})();
