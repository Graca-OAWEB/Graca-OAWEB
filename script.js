/* ============================================================
   GRAÇA SANTOS — Portfolio Script
   ============================================================ */

'use strict';

/* ── NAV: scroll effect ─────────────────────────────────────── */
const header    = document.getElementById('header');
const navToggle = document.getElementById('nav-toggle');
const navList   = document.getElementById('nav-list');

window.addEventListener('scroll', () => {
  header.classList.toggle('is-scrolled', window.scrollY > 40);
}, { passive: true });

/* ── NAV: menu mobile ───────────────────────────────────────── */
function openMenu() {
  navList.classList.add('is-open');
  navToggle.setAttribute('aria-expanded', 'true');
  navToggle.setAttribute('aria-label', 'Fechar menu');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  navList.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Abrir menu');
  document.body.style.overflow = '';
}

navToggle.addEventListener('click', () => {
  navList.classList.contains('is-open') ? closeMenu() : openMenu();
});

navList.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('click', (e) => {
  if (navList.classList.contains('is-open') && !header.contains(e.target)) {
    closeMenu();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navList.classList.contains('is-open')) {
    closeMenu();
    navToggle.focus();
  }
});

/* ── NAV: link ativo ao rolar ───────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link:not(.nav__link--cta)');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => {
      const isActive = link.getAttribute('href') === `#${entry.target.id}`;
      link.classList.toggle('is-active', isActive);
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(section => sectionObserver.observe(section));

/* ── ANIMAÇÕES: fade-up ao entrar na tela ───────────────────── */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  const animatedEls = document.querySelectorAll(
    '.highlight-card, .service-card, .project-card, .skill-category, .stat, .github-stats__img'
  );

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;
      entry.target.setAttribute('data-animate', '');
      entry.target.style.animationDelay = `${(i % 4) * 0.08}s`;
      entry.target.classList.add('is-visible');
      fadeObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  animatedEls.forEach(el => {
    el.setAttribute('data-animate', '');
    fadeObserver.observe(el);
  });
}

/* ── FORMULÁRIO DE CONTATO ──────────────────────────────────── */
const form = document.getElementById('contact-form');

if (form) {
  const successMsg = form.querySelector('.form__success');

  function validateField(input) {
    const group = input.closest('.form-group');
    const error = group.querySelector('.form-group__error');
    let msg = '';

    if (!input.value.trim()) {
      msg = 'Este campo é obrigatório.';
    } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
      msg = 'Informe um e-mail válido.';
    }

    error.textContent = msg;
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }

  form.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') validateField(input);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fields = form.querySelectorAll('input, textarea');
    const allValid = [...fields].every(f => validateField(f));
    if (!allValid) {
      fields[0].focus();
      return;
    }

    const btn = form.querySelector('[type="submit"]');
    const btnText = btn.querySelector('.btn__text');
    const original = btnText.textContent;

    btn.disabled = true;
    btnText.textContent = 'Enviando…';

    /* Simula envio — substitua por fetch() quando integrar um backend */
    setTimeout(() => {
      btnText.textContent = original;
      btn.disabled = false;
      form.reset();
      fields.forEach(f => f.removeAttribute('aria-invalid'));
      successMsg.textContent = 'Mensagem enviada! Em breve entrarei em contato.';
      setTimeout(() => { successMsg.textContent = ''; }, 5000);
    }, 1800);
  });
}

/* ── FOOTER: ano dinâmico ───────────────────────────────────── */
const yearEl = document.getElementById('footer-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
