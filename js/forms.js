/* ============================================
   ALIFY - Form Handling (AJAX)
   All form submissions with validation
   ============================================ */

(function() {
  'use strict';

  // ---------- Form Submissions ----------
  document.addEventListener('DOMContentLoaded', function() {
    initProjectForm();
    initContactForm();
    initNewsletterForms();
    initQuotePopupForm();
    initServiceMiniForms();
  });

  // ---------- Start a Project Form ----------
  function initProjectForm() {
    const form = document.getElementById('project-form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      clearFormErrors(form);
      
      let isValid = true;
      
      // Validate Name
      const name = form.querySelector('[name="name"]');
      if (!name.value.trim()) {
        showFormError(name, 'Please enter your name');
        isValid = false;
      }
      
      // Validate Email
      const email = form.querySelector('[name="email"]');
      if (!email.value.trim() || !validateEmail(email.value)) {
        showFormError(email, 'Please enter a valid email address');
        isValid = false;
      }
      
      // Validate Phone
      const phone = form.querySelector('[name="phone"]');
      if (phone.value.trim() && !validatePhone(phone.value)) {
        showFormError(phone, 'Please enter a valid phone number');
        isValid = false;
      }
      
      // Validate Service
      const service = form.querySelector('[name="service"]');
      if (!service.value) {
        showFormError(service, 'Please select a service');
        isValid = false;
      }
      
      // Validate Budget
      const budget = form.querySelector('[name="budget"]');
      if (!budget.value) {
        showFormError(budget, 'Please select a budget range');
        isValid = false;
      }
      
      // Validate Details
      const details = form.querySelector('[name="details"]');
      if (!details.value.trim()) {
        showFormError(details, 'Please describe your project');
        isValid = false;
      }
      
      if (!isValid) return;
      
      // Submit via AJAX
      submitForm(form, {
        name: name.value.trim(),
        email: email.value.trim(),
        phone: phone.value.trim(),
        company: form.querySelector('[name="company"]').value.trim(),
        service: service.value,
        budget: budget.value,
        details: details.value.trim()
      });
    });
  }

  // ---------- Contact Form ----------
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      clearFormErrors(form);
      let isValid = true;
      
      const name = form.querySelector('[name="name"]');
      if (!name.value.trim()) {
        showFormError(name, 'Please enter your name');
        isValid = false;
      }
      
      const email = form.querySelector('[name="email"]');
      if (!email.value.trim() || !validateEmail(email.value)) {
        showFormError(email, 'Please enter a valid email');
        isValid = false;
      }
      
      const subject = form.querySelector('[name="subject"]');
      if (!subject.value.trim()) {
        showFormError(subject, 'Please enter a subject');
        isValid = false;
      }
      
      const message = form.querySelector('[name="message"]');
      if (!message.value.trim()) {
        showFormError(message, 'Please enter your message');
        isValid = false;
      }
      
      if (!isValid) return;
      
      submitForm(form, {
        name: name.value.trim(),
        email: email.value.trim(),
        subject: subject.value.trim(),
        message: message.value.trim()
      });
    });
  }

  // ---------- Newsletter Forms ----------
  function initNewsletterForms() {
    const forms = document.querySelectorAll('.newsletter-form');
    
    forms.forEach(function(form) {
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = form.querySelector('[name="email"]');
        if (!email.value.trim() || !validateEmail(email.value)) {
          email.style.borderColor = '#e74c3c';
          return;
        }
        
        email.style.borderColor = '';
        
        // Simulate submission
        submitForm(form, { email: email.value.trim() });
      });
    });
  }

  // ---------- Quote Popup Form ----------
  function initQuotePopupForm() {
    const form = document.getElementById('quote-popup-form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      clearFormErrors(form);
      let isValid = true;
      
      const name = form.querySelector('[name="name"]');
      if (!name.value.trim()) {
        showFormError(name, 'Please enter your name');
        isValid = false;
      }
      
      const email = form.querySelector('[name="email"]');
      if (!email.value.trim() || !validateEmail(email.value)) {
        showFormError(email, 'Please enter a valid email');
        isValid = false;
      }
      
      const service = form.querySelector('[name="service"]');
      if (!service.value) {
        showFormError(service, 'Please select a service');
        isValid = false;
      }
      
      const message = form.querySelector('[name="message"]');
      if (!message.value.trim()) {
        showFormError(message, 'Please enter a message');
        isValid = false;
      }
      
      if (!isValid) return;
      
      submitForm(form, {
        name: name.value.trim(),
        email: email.value.trim(),
        service: service.value,
        message: message.value.trim()
      });
    });
  }

  // ---------- Service Mini Forms ----------
  function initServiceMiniForms() {
    const forms = document.querySelectorAll('.service-mini-form');
    
    forms.forEach(function(form) {
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        clearFormErrors(form);
        let isValid = true;
        
        const name = form.querySelector('[name="name"]');
        if (!name.value.trim()) {
          showFormError(name, 'Required');
          isValid = false;
        }
        
        const email = form.querySelector('[name="email"]');
        if (!email.value.trim() || !validateEmail(email.value)) {
          showFormError(email, 'Valid email required');
          isValid = false;
        }
        
        if (!isValid) return;
        
        submitForm(form, {
          name: name.value.trim(),
          email: email.value.trim(),
          service: form.dataset.service || 'General'
        });
      });
    });
  }

  // ---------- AJAX Form Submission ----------
  function submitForm(form, data) {
    form.classList.add('loading');
    
    // Simulate AJAX request (replace with actual endpoint)
    setTimeout(function() {
      form.classList.remove('loading');
      
      // Show success message
      showFormSuccess(form);
      
      // Reset form
      form.reset();
      
      // Close popup if in popup
      const popup = form.closest('.popup-overlay');
      if (popup) {
        setTimeout(function() {
          popup.classList.remove('active');
          document.body.style.overflow = '';
        }, 2000);
      }
      
      // Redirect to thank you page for project form
      if (form.id === 'project-form') {
        setTimeout(function() {
          window.location.href = 'thank-you.html';
        }, 1500);
      }
    }, 1500);

    /* 
    // Actual AJAX implementation:
    const formData = new FormData();
    Object.keys(data).forEach(function(key) {
      formData.append(key, data[key]);
    });
    formData.append('action', form.dataset.action || 'submit_form');
    formData.append('nonce', alifyData.nonce); // WordPress nonce

    fetch(alifyData.ajaxUrl, {
      method: 'POST',
      body: formData
    })
    .then(function(response) { return response.json(); })
    .then(function(result) {
      form.classList.remove('loading');
      if (result.success) {
        showFormSuccess(form);
        form.reset();
      } else {
        alert(result.data || 'Something went wrong. Please try again.');
      }
    })
    .catch(function(error) {
      form.classList.remove('loading');
      alert('Network error. Please try again.');
      console.error('Form submission error:', error);
    });
    */
  }

  // ---------- Form Success Display ----------
  function showFormSuccess(form) {
    const successEl = form.querySelector('.form-success');
    if (successEl) {
      form.style.display = 'none';
      successEl.classList.add('visible');
      
      setTimeout(function() {
        form.style.display = '';
        successEl.classList.remove('visible');
      }, 5000);
    }
  }

  // ---------- Exit Intent Popup ----------
  let exitIntentShown = false;
  
  document.addEventListener('mouseout', function(e) {
    if (e.clientY < 0 && !exitIntentShown) {
      exitIntentShown = true;
      
      setTimeout(function() {
        openPopup('exit-popup');
      }, 300);
    }
  });

  // ---------- Newsletter Popup (once per session) ----------
  document.addEventListener('DOMContentLoaded', function() {
    if (!sessionStorage.getItem('newsletter-popup-shown')) {
      setTimeout(function() {
        openPopup('newsletter-popup');
        sessionStorage.setItem('newsletter-popup-shown', 'true');
      }, 30000); // 30 seconds
    }
  });

})();
