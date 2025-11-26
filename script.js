// Simple script for mobile nav + small form demo
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('siteNav');
  const toggle = document.getElementById('navToggle');
  const navLinks = document.querySelectorAll('.nav-link');

  // toggle mobile menu
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  // close menu when clicking link (mobile)
  navLinks.forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
  }));

  // set current year in footers
  const year = new Date().getFullYear();
  document.getElementById('year').textContent = year;
  if (document.getElementById('year2')) document.getElementById('year2').textContent = year;
  if (document.getElementById('year3')) document.getElementById('year3').textContent = year;

  // fake contact form submission
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const status = document.getElementById('formStatus');
      status.textContent = 'გაგზავნილია! (ეს არის დემო — რეალურ გაგზავნაზე საჭიროა backend)';
      form.reset();
      setTimeout(() => status.textContent = '', 4000);
    });
  }
});

function toggleMenu() {
    const menu = document.querySelector('.menu');
    const burger = document.querySelector('.burger');

    menu.classList.toggle('open');
    burger.classList.toggle('active');
}


