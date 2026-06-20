/* ============================================================
   Mom's Magic Pâtisserie — Main Script
   ============================================================ */

'use strict';

// ---- Navbar scroll effect ----
const navbar = document.getElementById('navbar');
const onScroll = () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
};
window.addEventListener('scroll', onScroll, { passive: true });

// ---- Hamburger / Mobile Nav ----
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', open);
  // Animate bars
  const spans = hamburger.querySelectorAll('span');
  if (open) {
    spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// Close nav on outside click
document.addEventListener('click', e => {
  if (!navbar.contains(e.target)) {
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

// ---- Smooth scroll (offset for fixed nav) ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - 78;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- Scroll Reveal ----
const srObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('vis'), i * 90);
      srObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

// Apply SR classes and observe
const srMap = [
  ['.hero-left',             'sr-l'],
  ['.hero-right',            'sr-r'],
  ['.about-imgs',            'sr-l'],
  ['.about-copy',            'sr-r'],
  ['.sec-header',            'sr'],
  ['.mcard',                 'sr'],
  ['.tcard',                 'sr'],
  ['.wcard',                 'sr'],
  ['.gitem',                 'sr'],
  ['.contact-info',          'sr-l'],
  ['.contact-form-wrap',     'sr-r'],
  ['.cta-left',              'sr-l'],
  ['.cta-right',             'sr-r'],
  ['.ticker-wrap',           'sr'],
];

srMap.forEach(([sel, cls]) => {
  document.querySelectorAll(sel).forEach(el => {
    el.classList.add(cls);
    srObserver.observe(el);
  });
});

// ---- Animated Counters ----
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el     = entry.target;
    const target = parseInt(el.getAttribute('data-target'), 10);
    const dur    = 1800;
    const step   = target / (dur / 16);
    let cur      = 0;

    const tick = () => {
      cur += step;
      if (cur < target) {
        el.textContent = Math.floor(cur);
        requestAnimationFrame(tick);
      } else {
        el.textContent = target;
      }
    };
    tick();
    countObserver.unobserve(el);
  });
}, { threshold: 0.6 });

document.querySelectorAll('.count').forEach(el => countObserver.observe(el));

// ---- Menu Tab Filter ----
const tabs     = document.querySelectorAll('.mtab');
const mcards   = document.querySelectorAll('.mcard');

tabs.forEach(btn => {
  btn.addEventListener('click', () => {
    tabs.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const tab = btn.getAttribute('data-tab');
    mcards.forEach(card => {
      const match = tab === 'all' || card.dataset.cat === tab;
      card.style.display = match ? '' : 'none';
      if (match) {
        card.style.animation = 'none';
        card.offsetHeight; // reflow
        card.style.animation = 'cardFadeIn .4s ease forwards';
      }
    });
  });
});

// ---- Gallery Lightbox ----
const lightbox = document.getElementById('lightbox');
const lbImg    = document.getElementById('lbImg');
const lbCap    = document.getElementById('lbCap');
const lbClose  = document.getElementById('lbClose');

document.querySelectorAll('.gitem').forEach(item => {
  item.addEventListener('click', () => {
    const img     = item.querySelector('img');
    const caption = item.querySelector('.goverlay span').textContent;
    lbImg.src     = img.src;
    lbImg.alt     = caption;
    lbCap.textContent = caption;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

const closeLightbox = () => {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
  lbImg.src = '';
};

lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// ---- Order Form ----
const orderForm = document.getElementById('orderForm');
const submitBtn = document.getElementById('submitBtn');

orderForm.addEventListener('submit', e => {
  e.preventDefault();

  // Basic validation feedback
  let valid = true;
  orderForm.querySelectorAll('[required]').forEach(field => {
    if (!field.value.trim()) {
      field.style.borderColor = '#EF4444';
      valid = false;
      field.addEventListener('input', () => { field.style.borderColor = ''; }, { once: true });
    }
  });
  if (!valid) return;

  // Success state
  const original = submitBtn.innerHTML;
  submitBtn.innerHTML    = '✅ Inquiry Sent! We\'ll contact you shortly.';
  submitBtn.style.background = 'linear-gradient(135deg,#059669,#047857)';
  submitBtn.style.boxShadow  = '0 4px 18px rgba(5,150,105,.4)';
  submitBtn.disabled         = true;

  setTimeout(() => {
    submitBtn.innerHTML    = original;
    submitBtn.style.background = '';
    submitBtn.style.boxShadow  = '';
    submitBtn.disabled         = false;
    orderForm.reset();
  }, 4500);
});

// ---- Active Nav Link on Scroll ----
const sections = document.querySelectorAll('section[id], footer[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.style.color = '';
        a.style.background = '';
        if (a.getAttribute('href') === '#' + entry.target.id) {
          a.style.color      = 'var(--b700)';
          a.style.background = 'var(--b50)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => activeObserver.observe(s));

// ---- Parallax Hero ----
const heroCake = document.getElementById('heroCakeImg');
window.addEventListener('scroll', () => {
  if (!heroCake) return;
  const scrolled = window.scrollY;
  if (scrolled < window.innerHeight) {
    heroCake.style.transform = `translateY(${scrolled * 0.07}px)`;
  }
}, { passive: true });

// ---- Inject card animation keyframe ----
const ks = document.createElement('style');
ks.textContent = `
  @keyframes cardFadeIn {
    from { opacity: 0; transform: translateY(20px) scale(.97); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
`;
document.head.appendChild(ks);

// ---- Set min date for date picker ----
const fdate = document.getElementById('fdate');
if (fdate) {
  const today = new Date();
  const pad   = n => String(n).padStart(2, '0');
  fdate.min   = `${today.getFullYear()}-${pad(today.getMonth()+1)}-${pad(today.getDate())}`;
}

console.log('%c Mom\'s Magic Pâtisserie 🎂 ', 'background:#1D4ED8;color:#fff;font-size:16px;padding:8px 16px;border-radius:8px;');
