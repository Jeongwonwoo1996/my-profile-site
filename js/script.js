/* ─────────────────────────────────────────────
   Typing effect
───────────────────────────────────────────── */
const ROLES = [
  '풀스택 개발자',
  'Backend Developer',
  'Frontend Developer',
  'Java & Spring Boot',
  'React & Next.js',
];

let roleIdx    = 0;
let charIdx    = 0;
let isDeleting = false;
const typingEl = document.getElementById('typing-text');

function type() {
  const current = ROLES[roleIdx];
  typingEl.textContent = isDeleting
    ? current.slice(0, charIdx--)
    : current.slice(0, charIdx++);

  let delay = isDeleting ? 60 : 100;

  if (!isDeleting && charIdx === current.length + 1) {
    delay      = 1800;
    isDeleting = true;
  }
  if (isDeleting && charIdx === 0) {
    isDeleting = false;
    roleIdx    = (roleIdx + 1) % ROLES.length;
    delay      = 400;
  }

  setTimeout(type, delay);
}

type();

/* ─────────────────────────────────────────────
   Mobile menu
───────────────────────────────────────────── */
const menuBtn    = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const iconOpen   = document.getElementById('icon-open');
const iconClose  = document.getElementById('icon-close');

menuBtn.addEventListener('click', () => {
  const isOpen = !mobileMenu.classList.contains('hidden');
  mobileMenu.classList.toggle('hidden');
  iconOpen.classList.toggle('hidden', !isOpen);
  iconClose.classList.toggle('hidden', isOpen);
});

function closeMobile() {
  mobileMenu.classList.add('hidden');
  iconOpen.classList.remove('hidden');
  iconClose.classList.add('hidden');
}

/* ─────────────────────────────────────────────
   Scroll fade-in  (IntersectionObserver)
───────────────────────────────────────────── */
const fadeObserver = new IntersectionObserver(
  (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.12 }
);

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

/* ─────────────────────────────────────────────
   Navbar  — active link highlight + scroll shadow
───────────────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const navbar   = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  /* Active section */
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });

  /* Scroll shadow (custom CSS class in style.css) */
  navbar.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });
