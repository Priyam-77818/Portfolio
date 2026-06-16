// ===== THEME TOGGLE =====
const themeBtn = document.getElementById('theme-btn');
const themeIcon = document.getElementById('theme-icon');
const html = document.documentElement;

const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
themeIcon.className = savedTheme === 'dark' ? 'ri-moon-line' : 'ri-sun-line';

themeBtn.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  themeIcon.className = next === 'dark' ? 'ri-moon-line' : 'ri-sun-line';
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('active'));
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.padding = window.scrollY > 50 ? '0.6rem 2rem' : '1rem 2rem';
});

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  links.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--accent)' : '';
  });
});

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.skill-card, .project-card, .timeline-item, .achievement-card, .contact-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// ===== TYPING EFFECT =====
const roles = ['Full Stack Developer', 'MERN Stack Developer', 'Problem Solver', 'IT Student @ IIIT Una'];
let roleIndex = 0, charIndex = 0, isDeleting = false;
const roleEl = document.querySelector('.hero-role');

function typeRole() {
  const current = roles[roleIndex];
  const display = isDeleting ? current.slice(0, charIndex--) : current.slice(0, charIndex++);
  roleEl.innerHTML = display + '<span class="cursor">|</span>';

  let delay = isDeleting ? 60 : 100;
  if (!isDeleting && charIndex > current.length) { isDeleting = true; delay = 1800; }
  else if (isDeleting && charIndex < 0) { isDeleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 400; }

  setTimeout(typeRole, delay);
}

typeRole();

// ===== CONTACT FORM =====
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.innerHTML = '<i class="ri-check-line"></i> Message Sent!';
  btn.style.background = 'linear-gradient(135deg, #34d399, #059669)';
  setTimeout(() => {
    btn.innerHTML = '<i class="ri-send-plane-line"></i> Send Message';
    btn.style.background = '';
    e.target.reset();
  }, 3000);
});
