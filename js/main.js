// ===== NAV scroll =====
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ===== Hamburger =====
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileClose = document.querySelector('.mobile-close');

hamburger?.addEventListener('click', () => mobileMenu.classList.add('active'));
mobileClose?.addEventListener('click', () => mobileMenu.classList.remove('active'));
mobileMenu?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('active'));
});

// ===== Reveal on scroll =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== Counter animation =====
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const increment = target / 60;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = (suffix === '%')
      ? current.toFixed(1) + '%'
      : Math.floor(current).toLocaleString() + suffix;
  }, 25);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const val = parseFloat(el.dataset.target);
      const suf = el.dataset.suffix || '';
      animateCounter(el, val, suf);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-number[data-target]').forEach(el => counterObserver.observe(el));

// ===== Video placeholder click =====
document.querySelectorAll('.video-play-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.video-card');
    const video = card.querySelector('video');
    if (video) {
      video.style.display = 'block';
      btn.style.display = 'none';
      card.querySelector('.video-overlay')?.remove();
      video.play();
    } else {
      const info = card.querySelector('.video-info .video-title')?.textContent;
      alert(`Video "${info}" estará disponible próximamente. ¡Mantente al tanto!`);
    }
  });
});

// ===== Smooth active nav highlight =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current
      ? 'var(--text-primary)' : '';
  });
});
