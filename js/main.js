/* ============================================
   ALIFY - Main JavaScript (FIXED)
   Stable loader, no blocking animations
   ============================================ */

(function() {
  'use strict';

  document.addEventListener('DOMContentLoaded', function() {
    initLoader();
    initHeader();
    initMobileNav();
    initScrollProgress();
    initCustomCursor();
    initFloatingCTA();
    initCookieConsent();
    initAccordion();
    initSmoothScroll();
  });

  // ---------- Loader (FIXED - always completes) ----------
  function initLoader() {
    var loader = document.querySelector('.loader');
    if (!loader) return;

    var bar = loader.querySelector('.loader__bar-fill');
    var progress = 0;
    
    var interval = setInterval(function() {
      progress += Math.random() * 25 + 10;
      if (progress > 100) progress = 100;
      if (bar) bar.style.width = progress + '%';
      
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(function() {
          loader.style.transition = 'opacity 0.5s ease';
          loader.style.opacity = '0';
          setTimeout(function() {
            loader.style.display = 'none';
            document.body.style.overflow = '';
          }, 500);
        }, 200);
      }
    }, 150);

    // Safety: force hide loader after 3 seconds no matter what
    setTimeout(function() {
      if (loader && loader.style.display !== 'none') {
        loader.style.transition = 'opacity 0.3s ease';
        loader.style.opacity = '0';
        setTimeout(function() {
          loader.style.display = 'none';
          document.body.style.overflow = '';
        }, 300);
      }
    }, 3000);
  }

  // ---------- Header Scroll ----------
  function initHeader() {
    var header = document.querySelector('.header');
    if (!header) return;

    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 80) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // ---------- Mobile Navigation ----------
  function initMobileNav() {
    var toggle = document.querySelector('.header__menu-toggle');
    var mobileNav = document.querySelector('.mobile-nav');
    if (!toggle || !mobileNav) return;

    toggle.addEventListener('click', function() {
      toggle.classList.toggle('active');
      mobileNav.classList.toggle('active');
      document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    });

    // Close on link click
    mobileNav.querySelectorAll('.mobile-nav__link, .btn').forEach(function(link) {
      link.addEventListener('click', function() {
        toggle.classList.remove('active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ---------- Scroll Progress ----------
  function initScrollProgress() {
    var progressBar = document.querySelector('.scroll-progress');
    if (!progressBar) return;

    window.addEventListener('scroll', function() {
      var scrollTop = window.pageYOffset;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = scrollPercent + '%';
    }, { passive: true });
  }

  // ---------- Custom Cursor ----------
  function initCustomCursor() {
    var cursor = document.querySelector('.custom-cursor');
    if (!cursor) return;

    // Only on desktop
    if (window.innerWidth < 1024) {
      cursor.style.display = 'none';
      return;
    }

    document.addEventListener('mousemove', function(e) {
      cursor.style.left = e.clientX - 9 + 'px';
      cursor.style.top = e.clientY - 9 + 'px';
    });

    var interactiveElements = document.querySelectorAll('a, button, input, textarea, select, .portfolio-card, .service-card');
    interactiveElements.forEach(function(el) {
      el.addEventListener('mouseenter', function() { cursor.classList.add('custom-cursor--active'); });
      el.addEventListener('mouseleave', function() { cursor.classList.remove('custom-cursor--active'); });
    });
  }

  // ---------- Floating CTA ----------
  function initFloatingCTA() {
    var floatingCTA = document.querySelector('.floating-cta');
    if (!floatingCTA) return;

    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 500) {
        floatingCTA.classList.add('visible');
      } else {
        floatingCTA.classList.remove('visible');
      }
    }, { passive: true });
  }

  // ---------- Cookie Consent ----------
  function initCookieConsent() {
    var consent = document.querySelector('.cookie-consent');
    if (!consent) return;

    // Check if already accepted
    if (document.cookie.indexOf('cookie-consent=accepted') !== -1) return;

    setTimeout(function() {
      consent.classList.add('visible');
    }, 2000);

    var acceptBtn = consent.querySelector('.cookie-consent__accept');
    if (acceptBtn) {
      acceptBtn.addEventListener('click', function() {
        document.cookie = 'cookie-consent=accepted;expires=' + new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toUTCString() + ';path=/;SameSite=Lax';
        consent.classList.remove('visible');
      });
    }
  }

  // ---------- Accordion ----------
  function initAccordion() {
    var accordions = document.querySelectorAll('.accordion');
    accordions.forEach(function(accordion) {
      var triggers = accordion.querySelectorAll('.accordion__trigger');
      
      triggers.forEach(function(trigger) {
        trigger.addEventListener('click', function() {
          var item = trigger.closest('.accordion__item');
          var content = item.querySelector('.accordion__content');
          var isActive = item.classList.contains('active');

          // Close all items in this accordion
          accordion.querySelectorAll('.accordion__item').forEach(function(otherItem) {
            otherItem.classList.remove('active');
            otherItem.querySelector('.accordion__content').style.maxHeight = '0';
          });

          // Toggle clicked item
          if (!isActive) {
            item.classList.add('active');
            content.style.maxHeight = content.scrollHeight + 'px';
          }
        });
      });
    });
  }

  // ---------- Smooth Scroll ----------
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
      anchor.addEventListener('click', function(e) {
        var targetId = this.getAttribute('href');
        if (targetId === '#') return;
        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // ---------- Popup Management ----------
  window.openPopup = function(popupId) {
    var popup = document.getElementById(popupId);
    if (popup) {
      popup.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  window.closePopup = function(popupId) {
    var popup = document.getElementById(popupId);
    if (popup) {
      popup.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  // Close popup on overlay click
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('popup-overlay')) {
      e.target.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // Close popup on Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.popup-overlay.active, .portfolio-quickview-overlay.active').forEach(function(popup) {
        popup.classList.remove('active');
      });
      document.body.style.overflow = '';
    }
  });

  // ---------- Form Validation Helpers ----------
  window.validateEmail = function(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  window.validatePhone = function(phone) {
    return /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\./0-9]*$/.test(phone);
  };

  window.showFormError = function(field, message) {
    var group = field.closest('.form-group');
    if (group) {
      group.classList.add('error');
      var errorEl = group.querySelector('.error');
      if (errorEl) errorEl.textContent = message;
    }
  };

  window.clearFormErrors = function(form) {
    form.querySelectorAll('.form-group').forEach(function(group) {
      group.classList.remove('error');
    });
  };

})();
