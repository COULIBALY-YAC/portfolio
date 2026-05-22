/* ===========================
   main.js — Portfolio Yacine
=========================== */

// Smooth scroll pour les liens de navigation
document.querySelectorAll('a[href^="#"]').forEach(function(link) {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    var target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Animation d'apparition des cartes expérience au scroll
var cards = document.querySelectorAll('.exp-card');

var observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateX(0)';
    }
  });
}, { threshold: 0.1 });

cards.forEach(function(card) {
  card.style.opacity = '0';
  card.style.transform = 'translateX(-20px)';
  card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(card);
});

// Mise en surbrillance du lien actif dans la nav au scroll
var sections = document.querySelectorAll('section[id]');
var navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', function() {
  var scrollY = window.scrollY;

  sections.forEach(function(section) {
    var sectionTop    = section.offsetTop - 100;
    var sectionHeight = section.offsetHeight;
    var sectionId     = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach(function(link) {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + sectionId) {
          link.style.color = 'var(--text)';
        }
      });
    }
  });
});

var nav = document.querySelector('nav');
var navToggle = document.querySelector('.nav-toggle');

if (navToggle && nav) {
  navToggle.addEventListener('click', function() {
    var isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen.toString());
  });
}

navLinks.forEach(function(link) {
  link.addEventListener('click', function() {
    if (nav && nav.classList.contains('open')) {
      nav.classList.remove('open');
      if (navToggle) {
        navToggle.setAttribute('aria-expanded', 'false');
      }
    }
  });
});