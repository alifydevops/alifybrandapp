// ===================================
// GSAP Registrations & Setup
// ===================================
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// ===================================
// DOM Ready
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initAnimations();
    initPopups();
    initForms();
    initCookieConsent();
    initExitIntent();
    animateStats();
});

// ===================================
// Navigation
// ===================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    
    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileMenuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('ph-list');
                icon.classList.add('ph-x');
            } else {
                icon.classList.remove('ph-x');
                icon.classList.add('ph-list');
            }
        });
        
        // Close mobile menu on link click
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('ph-x');
                icon.classList.add('ph-list');
            });
        });
    }
}

// ===================================
// GSAP Animations
// ===================================
function initAnimations() {
    // Text Reveal Animation for Eyebrow
    gsap.utils.toArray('.text-reveal').forEach(element => {
        gsap.from(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        });
    });
    
    // Text Split Animation for Headings
    gsap.utils.toArray('.text-split').forEach(element => {
        const lines = element.querySelectorAll('.line');
        if (lines.length > 0) {
            gsap.from(lines, {
                scrollTrigger: {
                    trigger: element,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                y: 100,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: 'power4.out'
            });
        } else {
            gsap.from(element, {
                scrollTrigger: {
                    trigger: element,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out'
            });
        }
    });
    
    // Fade In Animation
    gsap.utils.toArray('.fade-in').forEach(element => {
        gsap.to(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            duration: 1,
            ease: 'power2.out'
        });
    });
    
    // Scroll Reveal Animation
    gsap.utils.toArray('.scroll-reveal').forEach(element => {
        const delay = parseFloat(element.dataset.delay) || 0;
        gsap.to(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: delay * 0.2,
            ease: 'power3.out'
        });
    });
    
    // Floating Shapes Animation
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
        gsap.to(shape, {
            y: index % 2 === 0 ? 30 : -30,
            x: index % 2 === 0 ? 20 : -20,
            rotation: index % 2 === 0 ? 10 : -10,
            duration: 3 + index,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    });
}

// ===================================
// Popups
// ===================================
function initPopups() {
    const popupTriggers = document.querySelectorAll('.popup-trigger');
    const popupCloses = document.querySelectorAll('.popup-close, .popup-close-btn');
    const overlays = document.querySelectorAll('.popup-overlay');
    
    // Open popup
    popupTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const popupType = trigger.dataset.popup;
            const popupId = `${popupType}Popup`;
            const popup = document.getElementById(popupId);
            
            if (popup) {
                popup.classList.add('active');
                document.body.style.overflow = 'hidden';
                
                // If portfolio popup, load project data
                if (popupType === 'portfolio') {
                    loadPortfolioData(trigger.dataset.project);
                }
            }
        });
    });
    
    // Close popup
    const closePopup = (popup) => {
        popup.classList.remove('active');
        document.body.style.overflow = '';
    };
    
    popupCloses.forEach(closeBtn => {
        closeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const popup = closeBtn.closest('.popup');
            closePopup(popup);
        });
    });
    
    // Close on overlay click
    overlays.forEach(overlay => {
        overlay.addEventListener('click', () => {
            const popup = overlay.closest('.popup');
            closePopup(popup);
        });
    });
    
    // Close on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.popup.active').forEach(popup => {
                closePopup(popup);
            });
        }
    });
}

// Load Portfolio Data
function loadPortfolioData(projectId) {
    const projects = {
        '1': {
            title: 'E-Commerce Platform',
            description: 'A comprehensive Shopify store with custom theme development, integrated payment gateways, and advanced inventory management.',
            client: 'Fashion Brand Co.',
            service: 'Shopify Development',
            image: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 600 400\'%3E%3Crect fill=\'%230B735F\' width=\'600\' height=\'400\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' dominant-baseline=\'middle\' text-anchor=\'middle\' font-family=\'sans-serif\' font-size=\'32\' fill=\'%23FFFFFF\'%3EE-Commerce%3C/text%3E%3C/svg%3E'
        },
        '2': {
            title: 'Corporate Website',
            description: 'Modern corporate website built with React, featuring dynamic content management, multi-language support, and SEO optimization.',
            client: 'TechCorp Industries',
            service: 'Web Development',
            image: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 600 400\'%3E%3Crect fill=\'%23384166\' width=\'600\' height=\'400\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' dominant-baseline=\'middle\' text-anchor=\'middle\' font-family=\'sans-serif\' font-size=\'32\' fill=\'%23FFFFFF\'%3ECorporate Site%3C/text%3E%3C/svg%3E'
        },
        '3': {
            title: 'Brand Identity',
            description: 'Complete brand identity package including logo design, color palette, typography guidelines, and marketing collateral.',
            client: 'StartupXYZ',
            service: 'Logo & Graphic Design',
            image: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 600 400\'%3E%3Crect fill=\'%23639D75\' width=\'600\' height=\'400\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' dominant-baseline=\'middle\' text-anchor=\'middle\' font-family=\'sans-serif\' font-size=\'32\' fill=\'%23FFFFFF\'%3EBrand Identity%3C/text%3E%3C/svg%3E'
        }
    };
    
    const project = projects[projectId];
    if (project) {
        document.getElementById('portfolioTitle').textContent = project.title;
        document.getElementById('portfolioDescription').textContent = project.description;
        document.getElementById('portfolioClient').textContent = project.client;
        document.getElementById('portfolioService').textContent = project.service;
        document.getElementById('portfolioPreviewImage').src = project.image;
    }
}

// ===================================
// Forms Handling
// ===================================
function initForms() {
    const forms = [
        { id: 'quoteForm', message: 'Your quote request has been submitted successfully!' },
        { id: 'consultationForm', message: 'Your consultation has been scheduled! We\'ll contact you soon.' },
        { id: 'exitIntentForm', message: 'Thank you for subscribing! Check your email for your discount code.' },
        { id: 'newsletterForm', message: 'Successfully subscribed to our newsletter!' }
    ];
    
    forms.forEach(formConfig => {
        const form = document.getElementById(formConfig.id);
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Simulate form submission
                const submitBtn = form.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Submitting...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    // Show success popup
                    document.getElementById('successMessage').textContent = formConfig.message;
                    document.getElementById('successPopup').classList.add('active');
                    
                    // Reset form
                    form.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    
                    // Close the current popup if it's a popup form
                    const parentPopup = form.closest('.popup');
                    if (parentPopup) {
                        parentPopup.classList.remove('active');
                    }
                }, 1500);
            });
        }
    });
}

// ===================================
// Cookie Consent
// ===================================
function initCookieConsent() {
    const cookieConsent = document.getElementById('cookieConsent');
    const cookieAccept = document.getElementById('cookieAccept');
    const cookieDecline = document.getElementById('cookieDecline');
    
    // Check if user already made a choice
    const cookieChoice = localStorage.getItem('cookieConsent');
    
    if (!cookieChoice) {
        setTimeout(() => {
            cookieConsent.classList.add('active');
        }, 2000);
    }
    
    if (cookieAccept) {
        cookieAccept.addEventListener('click', () => {
            localStorage.setItem('cookieConsent', 'accepted');
            cookieConsent.classList.remove('active');
        });
    }
    
    if (cookieDecline) {
        cookieDecline.addEventListener('click', () => {
            localStorage.setItem('cookieConsent', 'declined');
            cookieConsent.classList.remove('active');
        });
    }
}

// ===================================
// Exit Intent Popup
// ===================================
function initExitIntent() {
    const exitIntentPopup = document.getElementById('exitIntentPopup');
    let shown = false;
    
    // Mouse leave detection (desktop)
    document.addEventListener('mouseleave', (e) => {
        if (e.clientY <= 0 && !shown && window.scrollY > 500) {
            showExitIntent();
        }
    });
    
    // Scroll-based detection (mobile)
    let lastScrollTop = 0;
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop < lastScrollTop && scrollTop > 1000 && !shown) {
            // User scrolling up after going down
            showExitIntent();
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
    
    function showExitIntent() {
        // Check if user already saw it or accepted newsletter
        const exitIntentShown = sessionStorage.getItem('exitIntentShown');
        
        if (!exitIntentShown) {
            shown = true;
            sessionStorage.setItem('exitIntentShown', 'true');
            
            setTimeout(() => {
                exitIntentPopup.classList.add('active');
            }, 500);
        }
    }
}

// ===================================
// Animate Stats Counter
// ===================================
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.dataset.count);
        
        ScrollTrigger.create({
            trigger: stat,
            start: 'top 85%',
            once: true,
            onEnter: () => {
                let count = 0;
                const increment = target / 50;
                const duration = 2000;
                const stepTime = duration / 50;
                
                const timer = setInterval(() => {
                    count += increment;
                    if (count >= target) {
                        count = target;
                        clearInterval(timer);
                    }
                    stat.textContent = Math.floor(count) + '+';
                }, stepTime);
            }
        });
    });
}

// ===================================
// Smooth Scroll for Anchor Links
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href !== '#' && href.length > 1) {
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                gsap.to(window, {
                    duration: 1,
                    scrollTo: {
                        y: target,
                        offsetY: 70
                    },
                    ease: 'power3.inOut'
                });
            }
        }
    });
});

// ===================================
// Parallax Effect (Optional Enhancement)
// ===================================
gsap.utils.toArray('.parallax').forEach(element => {
    gsap.to(element, {
        scrollTrigger: {
            trigger: element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        },
        y: -50,
        ease: 'none'
    });
});

console.log('🚀 EditorialSaaS - All scripts loaded successfully!');
