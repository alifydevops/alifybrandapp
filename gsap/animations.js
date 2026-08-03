/* ============================================
   ALIFY - GSAP Animations (SAFE - Enhancement Only)
   Does NOT control content visibility
   Content is always visible via CSS animations
   ============================================ */

(function() {
  'use strict';

  // Check if GSAP is available
  if (typeof gsap === 'undefined') return;

  // Wait for DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  function start() {
    // Only register ScrollTrigger if available
    if (typeof ScrollTrigger !== 'undefined') {
      try { gsap.registerPlugin(ScrollTrigger); } catch(e) {}
    }

    // Hero background circles (subtle float) - enhancement only
    gsap.to('.hero__bg-circle--1', {
      scale: 1.05,
      rotation: 3,
      duration: 8,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1
    });

    gsap.to('.hero__bg-circle--2', {
      scale: 1.08,
      rotation: -3,
      duration: 10,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1
    });

    // Optional: Hero parallax on scroll (only if ScrollTrigger works)
    if (typeof ScrollTrigger !== 'undefined') {
      try {
        gsap.to('.hero__heading', {
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
          },
          y: -40,
          opacity: 0.5,
          ease: 'none'
        });
      } catch(e) {}
    }
  }

})();
