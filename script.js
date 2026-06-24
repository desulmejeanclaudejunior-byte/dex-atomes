document.addEventListener('DOMContentLoaded', function () {
  feather.replace();

  // Hamburger toggle
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', navLinks.classList.contains('open'));
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // IntersectionObserver for fade-in animations
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var delay = entry.target.dataset.delay || 0;
          setTimeout(function () {
            entry.target.classList.add('visible');
          }, parseInt(delay));
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.animate-in').forEach(function (el, i) {
      // Stagger service cards
      if (el.closest('.services-grid')) {
        var cardIndex = Array.from(el.closest('.services-grid').children).indexOf(el);
        el.dataset.delay = cardIndex * 100;
      }
      observer.observe(el);
    });
  }

  // Contact form handler
  document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = this.querySelector('button[type="submit"]');
    btn.textContent = 'Message Sent!';
    btn.style.background = '#27ae60';
    btn.style.borderColor = '#27ae60';
    setTimeout(function () {
      btn.textContent = 'Send Message';
      btn.style.background = '';
      btn.style.borderColor = '';
    }, 3000);
    this.reset();
  });
});
