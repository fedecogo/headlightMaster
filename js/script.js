// Headlight Master — site interactions
// No build step, no dependencies. Plain DOM APIs only.

document.addEventListener('DOMContentLoaded', () => {
  initYear();
  initMobileNav();
  initHeadlightScrollEffect();
  initRevealOnScroll();
  initContactForm();
});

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

    // progress 0 when the element's center is at the bottom of the screen,
    // 1 when it has reached roughly the top third of the screen.
    const start = vh * 0.95;
    const end = vh * 0.25;
    const center = rect.top + rect.height / 2;

    let progress = (start - center) / (start - end);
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
    const to = 'hello@headlightmaster.com.au';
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
