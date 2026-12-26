const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card[data-kind]');
filterButtons.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filterButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  projectCards.forEach(card => {
    const kinds = card.dataset.kind.split(' ');
    card.hidden = filter !== 'all' && !kinds.includes(filter);
  });
}));

const progress = document.querySelector('.scroll-progress span');
const toTop = document.querySelector('.to-top');
const updateScrollUI = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
  if (progress) progress.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
  toTop?.classList.toggle('is-visible', window.scrollY > window.innerHeight * .7);
};
window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();
toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => link.classList.toggle('is-current', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-18% 0px -68% 0px', threshold: 0 });
sections.forEach(section => sectionObserver.observe(section));

const revealItems = document.querySelectorAll('.quick-item, .module-card, .about-main, .numbers, .project-card, .case-row, .creative-layout, .honors-layout, .honor-item, .skill-item, .timeline-item, .resume-card, .contact-card');
revealItems.forEach(item => { item.style.transition = 'transform .45s ease'; item.style.transform = 'translateY(10px)'; });
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => { if (!entry.isIntersecting) return; entry.target.style.transform = 'none'; observer.unobserve(entry.target); });
}, { threshold: 0.08 });
revealItems.forEach(item => revealObserver.observe(item));
