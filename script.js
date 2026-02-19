const cards = document.querySelectorAll(".card");

// script.js – toggle mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('nav.nav-links');

toggle.addEventListener('click', () => {
  nav.classList.toggle('active');
});


const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.2 });

cards.forEach(card => {
  card.style.opacity = 0;
  card.style.transform = "translateY(40px)";
  card.style.transition = "all 0.8s ease-out";
  observer.observe(card);
});
