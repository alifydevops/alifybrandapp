/* ============================================
   ALIFY - Scroll Animations + Tabs (No GSAP dependency)
   Uses IntersectionObserver for scroll reveals
   ============================================ */

(function() {
  'use strict';

  // ---------- Wait for DOM ----------
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    initScrollAnimations();
    initTabs();
    initCounters();
  }

  // ---------- Scroll Animations (IntersectionObserver) ----------
  function initScrollAnimations() {
    var elements = document.querySelectorAll('.animate-on-scroll');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      // Fallback: show everything immediately
      elements.forEach(function(el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(function(el) {
      observer.observe(el);
    });
  }

  // ---------- Tab System (Blog categories, Pricing tabs) ----------
  function initTabs() {
    // Blog category filter
    var blogBtns = document.querySelectorAll('.blog-category-btn');
    var blogCards = document.querySelectorAll('.blog-list-card');

    if (blogBtns.length) {
      blogBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
          // Update active state
          blogBtns.forEach(function(b) { b.classList.remove('active'); });
          btn.classList.add('active');

          var filter = btn.textContent.trim().toLowerCase();

          blogCards.forEach(function(card) {
            var category = card.querySelector('.blog-list-card__category');
            if (!category) return;
            var catText = category.textContent.trim().toLowerCase();

            if (filter === 'all' || catText === filter) {
              card.closest('.blog-list-card, a, div').style.display = '';
              var wrapper = card.closest('a') || card;
              wrapper.style.opacity = '0';
              wrapper.style.transform = 'translateY(15px)';
              setTimeout(function() {
                wrapper.style.transition = 'all 0.35s ease';
                wrapper.style.opacity = '1';
                wrapper.style.transform = 'translateY(0)';
              }, 50);
            } else {
              var wrapper = card.closest('a') || card;
              wrapper.style.opacity = '0';
              wrapper.style.transform = 'scale(0.95)';
              setTimeout(function() {
                wrapper.style.display = 'none';
              }, 300);
            }
          });
        });
      });
    }

    // Pricing tabs
    var pricingBtns = document.querySelectorAll('.pricing-tab');
    if (pricingBtns.length) {
      pricingBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
          pricingBtns.forEach(function(b) { b.classList.remove('active'); });
          btn.classList.add('active');
          // In a real app, this would switch pricing data
          // For now, just visual feedback
        });
      });
    }

    // FAQ category tabs
    var faqBtns = document.querySelectorAll('.faq-tab');
    var faqGroups = document.querySelectorAll('.faq-group');

    if (faqBtns.length) {
      faqBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
          faqBtns.forEach(function(b) { b.classList.remove('active'); });
          btn.classList.add('active');

          var filter = btn.dataset.category || btn.textContent.trim().toLowerCase();

          faqGroups.forEach(function(group) {
            var cat = group.dataset.category || '';
            if (filter === 'all' || cat === filter) {
              group.style.display = '';
              group.style.opacity = '0';
              setTimeout(function() {
                group.style.transition = 'opacity 0.3s ease';
                group.style.opacity = '1';
              }, 50);
            } else {
              group.style.display = 'none';
            }
          });
        });
      });
    }

    // Filter buttons on portfolio page
    var filterBtns = document.querySelectorAll('.filter-btn');
    var projectCards = document.querySelectorAll('.project-card');

    if (filterBtns.length) {
      filterBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
          filterBtns.forEach(function(b) { b.classList.remove('active'); });
          btn.classList.add('active');

          var filter = btn.dataset.filter;

          projectCards.forEach(function(card) {
            if (filter === 'all' || card.dataset.category === filter) {
              card.style.display = '';
              card.style.opacity = '0';
              card.style.transform = 'translateY(15px)';
              setTimeout(function() {
                card.style.transition = 'all 0.4s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
              }, 50);
            } else {
              card.style.transition = 'all 0.3s ease';
              card.style.opacity = '0';
              card.style.transform = 'scale(0.95)';
              setTimeout(function() {
                card.style.display = 'none';
              }, 300);
            }
          });
        });
      });
    }
  }

  // ---------- Animated Counters ----------
  function initCounters() {
    var counters = document.querySelectorAll('.stat-item__number[data-target]');
    if (!counters.length) return;

    if (!('IntersectionObserver' in window)) {
      counters.forEach(function(el) {
        el.textContent = el.dataset.target + (el.dataset.suffix || '');
      });
      return;
    }

    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function(el) { observer.observe(el); });
  }

  function animateCounter(el) {
    var target = parseInt(el.dataset.target);
    var suffix = el.dataset.suffix || '';
    var duration = 1800;
    var start = performance.now();

    function update(now) {
      var elapsed = now - start;
      var progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.round(target * eased);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target + suffix;
    }

    requestAnimationFrame(update);
  }

})();
