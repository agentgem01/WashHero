document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', nav.classList.contains('open'));
    });
  }

  document.querySelectorAll('.site-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      nav?.classList.remove('open');
      if (navToggle) {
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Reveal content with a smooth scroll animation
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach((item) => observer.observe(item));

  // Booking form validation for future backend integration
  const bookingForm = document.querySelector('#booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const fields = {
        name: bookingForm.querySelector('[name="name"]'),
        phone: bookingForm.querySelector('[name="phone"]'),
        vehicle: bookingForm.querySelector('[name="vehicle"]'),
        address: bookingForm.querySelector('[name="address"]'),
        date: bookingForm.querySelector('[name="date"]'),
        time: bookingForm.querySelector('[name="time"]')
      };

      let valid = true;

      Object.entries(fields).forEach(([key, field]) => {
        const errorElement = bookingForm.querySelector(`[data-error-for="${key}"]`);
        if (!field || !field.value.trim()) {
          valid = false;
          errorElement.textContent = 'This field is required.';
        } else {
          errorElement.textContent = '';
        }
      });

      const phoneValue = fields.phone.value.trim();
      if (phoneValue && !/^\+?[0-9\s-]{7,15}$/.test(phoneValue)) {
        valid = false;
        bookingForm.querySelector('[data-error-for="phone"]').textContent = 'Please enter a valid phone number.';
      }

      if (valid) {
        const successMessage = document.querySelector('#form-success');
        if (successMessage) {
          successMessage.textContent = 'Your booking request has been received. We will contact you shortly.';
          successMessage.style.color = '#0c7cd5';
        }
        bookingForm.reset();
      }
    });
  }
});
