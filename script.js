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
  filterButtons.forEach(item => item.classList.toggle('is-active', item === button));
  projectCards.forEach(card => {
    const kinds = card.dataset.kind.split(' ');
    card.hidden = filter !== 'all' && !kinds.includes(filter);
  });
}));

const revealItems = document.querySelectorAll('.quick-item, .module-card, .about-main, .numbers, .project-card, .case-row, .creative-layout, .honors-layout, .honor-item, .skill-item, .timeline-item, .resume-card, .contact-card');
revealItems.forEach(item => { item.style.transition = 'transform .45s ease'; item.style.transform = 'translateY(10px)'; });
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => { if (!entry.isIntersecting) return; entry.target.style.transform = 'none'; observer.unobserve(entry.target); });
}, { threshold: 0.08 });
revealItems.forEach(item => revealObserver.observe(item));
