// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const nav = document.querySelector('.nav');
const navToggle = document.getElementById('navToggle');

navToggle.addEventListener('click', () => {
  nav.classList.toggle('nav--open');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav__links a').forEach((link) => {
  link.addEventListener('click', () => nav.classList.remove('nav--open'));
});

// Make whole project cards clickable — navigates to the case study page,
// but clicking a link inside the card (like "Source") still goes to that
// link's own destination instead of the card's.
document.querySelectorAll('.project-row[data-href]').forEach((card) => {
  card.addEventListener('click', (e) => {
    if (e.target.closest('a')) return; // let inner links behave normally
    window.location.href = card.dataset.href;
  });
});
