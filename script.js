const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.13 });
revealItems.forEach((item) => observer.observe(item));

const glow = document.querySelector('.cursor-glow');
window.addEventListener('pointermove', (event) => {
  if (glow) {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }
});

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('is-open', !open);
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  }));
}

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav a');
const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach((section) => activeObserver.observe(section));

const backToTop = document.querySelector('#backToTop');
if (backToTop) {
  backToTop.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    history.replaceState(null, '', '#top');
  });
}

const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const themeLabel = document.querySelector('.theme-label');
let savedTheme = null;
try {
  savedTheme = window.localStorage.getItem('portfolio-theme');
} catch (error) {
  savedTheme = null;
}
const initialTheme = savedTheme === 'dark' ? 'dark' : 'light';

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  if (themeIcon) themeIcon.textContent = isDark ? '☀' : '☾';
  if (themeLabel) themeLabel.textContent = isDark ? 'Light' : 'Dark';
}

applyTheme(initialTheme);
themeToggle?.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  try {
    window.localStorage.setItem('portfolio-theme', nextTheme);
  } catch (error) {
    // Theme still works for the current session if persistence is unavailable.
  }
  applyTheme(nextTheme);
});

// Modal studi kasus SIMPRES dan pembesar gambar.
const caseModal = document.querySelector('#simpresCase');
const lightbox = document.querySelector('#lightbox');
const lightboxImage = lightbox?.querySelector('img');
let caseTrigger = null;

function lockScroll(lock) {
  document.body.classList.toggle('case-open', lock);
}

function openCase(trigger) {
  if (!caseModal) return;
  caseTrigger = trigger || null;
  caseModal.hidden = false;
  lockScroll(true);
  caseModal.querySelector('.case-close')?.focus();
}

function closeCase() {
  if (!caseModal || caseModal.hidden) return;
  caseModal.hidden = true;
  caseModal.querySelector('.case-scroll').scrollTop = 0;
  if (lightbox?.hidden !== false) lockScroll(false);
  caseTrigger?.focus();
  caseTrigger = null;
}

function openLightbox(image) {
  if (!lightbox || !lightboxImage) return;
  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt;
  lightbox.hidden = false;
  lockScroll(true);
  lightbox.querySelector('.lightbox-close')?.focus();
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  lightboxImage.src = '';
  if (caseModal?.hidden !== false) lockScroll(false);
}

document.querySelectorAll('[data-case-open]').forEach((button) => {
  button.addEventListener('click', () => openCase(button));
});

caseModal?.addEventListener('click', (event) => {
  if (event.target.closest('[data-case-close]')) closeCase();
  const image = event.target.closest('.case-gallery img, .case-team img');
  if (image) openLightbox(image);
});

lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox || event.target.closest('.lightbox-close')) closeLightbox();
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (lightbox?.hidden === false) closeLightbox();
  else closeCase();
});
