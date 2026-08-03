/* ALIFY - All Pages GSAP (enhancement only) */
(function() {
  'use strict';
  if (typeof gsap === 'undefined') return;
  if (typeof ScrollTrigger !== 'undefined') {
    try { gsap.registerPlugin(ScrollTrigger); } catch(e) {}
  }
})();
