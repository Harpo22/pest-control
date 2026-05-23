/* ============================================
   THE RAT BUSTERS NI - MAIN JAVASCRIPT
   ============================================ */

// ============ NAVIGATION ============
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

// Sticky nav scroll effect
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Hamburger toggle
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ============ PAGE ROUTING ============
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('[data-page]');

function showPage(pageId) {
  pages.forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.add('active');
  }

  // Update active nav link
  navLinks.forEach(l => {
    l.classList.remove('active');
    if (l.dataset.page === pageId) l.classList.add('active');
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Trigger animations for new page
  setTimeout(() => {
    initRevealAnimations();
  }, 100);
}

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const page = link.dataset.page;
    showPage(page);
    // Close mobile menu
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ============ SCROLL ANIMATIONS ============
function initRevealAnimations() {
  const reveals = document.querySelectorAll('.page.active .reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  reveals.forEach(el => observer.observe(el));
}

// ============ FAQ ACCORDION ============
document.addEventListener('click', (e) => {
  const question = e.target.closest('.faq-question');
  if (!question) return;

  const item = question.closest('.faq-item');
  const isOpen = item.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));

  // Open clicked (if wasn't open)
  if (!isOpen) item.classList.add('open');
});

// ============ CONTACT FORM ============
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '✅ Message Sent!';
    btn.style.background = '#1a8a1a';
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.background = '';
      contactForm.reset();
    }, 3000);
  });
}

// Same for contact page form
const contactForm2 = document.getElementById('contactForm2');
if (contactForm2) {
  contactForm2.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm2.querySelector('[type="submit"]');
    btn.innerHTML = '✅ Message Sent!';
    btn.style.background = '#1a8a1a';
    setTimeout(() => {
      btn.innerHTML = '📨 Send Message';
      btn.style.background = '';
      contactForm2.reset();
    }, 3000);
  });
}

// ============ PHONE CLICK TRACKING ============
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
  link.addEventListener('click', () => {
    console.log('Phone call initiated');
  });
});

// ============ HERO COUNTER ANIMATION ============
function animateCounter(el, target, duration = 1500) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current) + (el.dataset.suffix || '');
  }, 16);
}

function initCounters() {
  document.querySelectorAll('.page.active .counter').forEach(counter => {
    const target = parseInt(counter.dataset.target);
    animateCounter(counter, target);
  });
}

// ============ SMOOTH PAGE TRANSITIONS ============
function navigateTo(pageId) {
  showPage(pageId);
  initCounters();
}

// Make navigateTo globally accessible
window.navigateTo = navigateTo;

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  showPage('home');
  initRevealAnimations();
  initCounters();
});

// Re-run reveals on scroll
window.addEventListener('scroll', initRevealAnimations);
