// Headlight Master — site interactions
// No build step, no dependencies. Plain DOM APIs only.

document.addEventListener('DOMContentLoaded', () => {
  initYear();
  initMobileNav();
  initHeadlightScrollEffect();
  initRevealOnScroll();
  initContactForm();
  initOfferCountdown();
  initReviewForm();
});

// Review form: no database, so the review is emailed to you (mailto).
// You read it and paste it into the "What customers say" section by hand.
function initReviewForm() {
  const form = document.getElementById('reviewForm');
  const note = document.getElementById('reviewNote');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name') || '';
    const details = data.get('details') || '';
    const rating = data.get('rating') || '';
    const review = data.get('review') || '';

    // EDIT ME: same email as the contact form
    const to = 'headlightmaster02@gmail.com';
    const subject = encodeURIComponent(`New review (${rating}/5) from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nSuburb / car: ${details}\nRating: ${rating}/5\n\nReview:\n${review}\n\n` +
      `The customer agreed to have their name and review published.`
    );

    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    if (note) note.textContent = 'Thanks! Your email app should open — just hit send.';
  });
}

// Launch offer: $99 instead of $150 until the end of 30 December.
// EDIT ME: change the date/prices here. +11:00 = Tasmania summer time (AEDT).
const OFFER_END = new Date('2026-12-30T23:59:59+11:00');
const OFFER_PRICE = '$99';
const REGULAR_PRICE = '$150';

function initOfferCountdown() {
  const box = document.getElementById('countdown');
  if (!box) return;

  const units = {};
  box.querySelectorAll('[data-unit]').forEach((el) => { units[el.dataset.unit] = el; });
  const pad = (n) => String(n).padStart(2, '0');

  function endOffer() {
    box.hidden = true;
    const set = (id, fn) => { const el = document.getElementById(id); if (el) fn(el); };
    set('offerPrice', (el) => { el.textContent = REGULAR_PRICE; });
    set('offerOldPrice', (el) => { el.hidden = true; });
    set('offerBadge', (el) => { el.hidden = true; });
    set('offerNote', (el) => { el.textContent = 'Flat price, both headlights.'; });
    const btn = document.querySelector('#offerCard .btn');
    if (btn) btn.textContent = 'Book now';
  }

  function tick() {
    const diff = OFFER_END - Date.now();
    if (diff <= 0) { endOffer(); clearInterval(timer); return; }
    const s = Math.floor(diff / 1000);
    units.d.textContent = Math.floor(s / 86400);
    units.h.textContent = pad(Math.floor((s % 86400) / 3600));
    units.m.textContent = pad(Math.floor((s % 3600) / 60));
    units.s.textContent = pad(s % 60);
  }

  const timer = setInterval(tick, 1000);
  tick();
}

function initYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Drives the "foggy yellow -> clear glossy" headlight effect as the hero
// visual moves through the viewport. Progress (0 -> 1) is written to the
// --p CSS custom property; style.css does the actual filter/shine math.
function initHeadlightScrollEffect() {
  const visual = document.getElementById('headlightVisual');
  if (!visual) return;

  let ticking = false;

  function update() {
    const rect = visual.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;

    // progress 0 = full "before" photo, 1 = full "after" photo.
    // It starts from wherever the photo sits when the page opens (so the
    // before is always shown first, even on desktop where the hero is
    // visible right away) and completes over ~half a screen of scrolling.
    const center = rect.top + rect.height / 2;
    const centerAtTop = center + window.scrollY;
    const start = Math.min(vh * 0.85, centerAtTop);
    const distance = vh * 0.5;

    let progress = (start - center) / distance;
    progress = Math.max(0, Math.min(1, progress));

    visual.style.setProperty('--p', progress.toFixed(3));
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
}

function initRevealOnScroll() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  items.forEach((el) => observer.observe(el));
}

// EDIT ME: this form has no backend yet.
// - Netlify: add data-netlify="true" + a hidden "form-name" input to the
//   <form> in index.html and this submit handler becomes unnecessary
//   (Netlify intercepts the POST automatically).
// - Vercel / anywhere else: point this at Formspree, Getform, or your own
//   serverless function, then swap the mailto fallback below for a fetch().
function initContactForm() {
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const name = data.get('name') || '';
    const contact = data.get('contact') || '';
    const suburb = data.get('suburb') || '';
    const message = data.get('message') || '';

    // EDIT ME: replace with your real email address
    const to = 'headlightmaster02@gmail.com';
    const subject = encodeURIComponent('Quote request from ' + name);
    const body = encodeURIComponent(
      `Name: ${name}\nContact: ${contact}\nSuburb: ${suburb}\n\n${message}`
    );

    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;

    if (note) {
      note.textContent = 'Opening your email app… if nothing happens, email me directly.';
    }
  });
}
