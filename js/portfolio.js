/* ============================================
   ALIFY - Portfolio Page JavaScript
   Filtering, Quick View, Interactions
   ============================================ */

(function() {
  'use strict';

  document.addEventListener('DOMContentLoaded', function() {
    initPortfolioFilter();
    initPortfolioQuickView();
    initPortfolioHoverEffects();
  });

  // ---------- Portfolio Filter ----------
  function initPortfolioFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    if (!filterBtns.length) return;

    filterBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        // Update active state
        filterBtns.forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        
        const filter = btn.dataset.filter;
        
        projectCards.forEach(function(card) {
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = '';
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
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

  // ---------- Portfolio Quick View ----------
  function initPortfolioQuickView() {
    const cards = document.querySelectorAll('.project-card');
    
    cards.forEach(function(card) {
      card.addEventListener('click', function(e) {
        // Don't open quick view if clicking the view button directly
        if (e.target.closest('.project-card__view-btn')) {
          e.stopPropagation();
          // Navigate to case study
          const link = card.dataset.link;
          if (link) window.location.href = link;
          return;
        }
        
        // Open quick view popup
        const quickView = document.getElementById('portfolio-quickview');
        if (quickView) {
          // Populate quick view with card data
          const title = card.querySelector('.project-card__title');
          const category = card.querySelector('.project-card__category-tag');
          const client = card.querySelector('.project-card__client');
          
          if (title) quickView.querySelector('.quickview__title').textContent = title.textContent;
          if (category) quickView.querySelector('.quickview__category').textContent = category.textContent;
          
          openPopup('portfolio-quickview');
        }
      });
    });
  }

  // ---------- Portfolio Hover Effects ----------
  function initPortfolioHoverEffects() {
    const cards = document.querySelectorAll('.project-card');
    
    cards.forEach(function(card) {
      card.addEventListener('mousemove', function(e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
      
      card.addEventListener('mouseleave', function() {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        card.style.transition = 'transform 0.5s ease';
      });
      
      card.addEventListener('mouseenter', function() {
        card.style.transition = 'transform 0.1s ease';
      });
    });
  }

})();
