// FLAVOUR HOUSE — Script

// ── Preloader ──
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
  }, 2000);
});

// ── Header scroll ──
const header = document.getElementById('header');
const btt    = document.getElementById('btt');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 80);
  btt.classList.toggle('show', y > 500);
});

// ── Hamburger ──
const hamburger = document.getElementById('hamburger');
const nav       = document.getElementById('nav');

hamburger.addEventListener('click', e => {
  e.stopPropagation();
  hamburger.classList.toggle('open');
  nav.classList.toggle('open');
});
nav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    nav.classList.remove('open');
  });
});
document.addEventListener('click', e => {
  if (nav.classList.contains('open') && !nav.contains(e.target) && e.target !== hamburger) {
    hamburger.classList.remove('open');
    nav.classList.remove('open');
  }
});

// ── Marquee — clone for seamless loop ──
const track = document.querySelector('.marquee-track');
if (track) {
  track.innerHTML += track.innerHTML;
}

// ── Menu Tabs ──
const tabs    = document.querySelectorAll('.menu-tab');
const cats    = document.querySelectorAll('.menu-cat');

function showCat(cat) {
  tabs.forEach(t => t.classList.toggle('active', t.dataset.cat === cat));
  cats.forEach(c => {
    const show = c.dataset.cat === cat;
    c.style.display = show ? 'grid' : 'none';
    if (show) {
      c.querySelectorAll('.dish-card').forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(16px)';
        setTimeout(() => {
          card.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, i * 80);
      });
    }
  });
}

tabs.forEach(t => t.addEventListener('click', () => showCat(t.dataset.cat)));
showCat('starters');

// ── Reservation min date ──
const dateInput = document.getElementById('reserveDate');
if (dateInput) {
  dateInput.min = new Date().toISOString().split('T')[0];
}

// ── Reservation submit ──
function submitReservation(e) {
  e.preventDefault();
  document.getElementById('reserveForm').style.display    = 'none';
  document.getElementById('formSuccess').style.display = 'block';
  window.scrollTo({ top: document.getElementById('formSuccess').offsetTop - 120, behavior: 'smooth' });
}

// ── Scroll Reveal ──
const revealEls = document.querySelectorAll('.reveal');
const observer  = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

revealEls.forEach(el => observer.observe(el));

// ── Active nav highlight on scroll ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

sections.forEach(s => {
  new IntersectionObserver(entries => {
    if (entries[0].isIntersecting)
      navLinks.forEach(l => {
        l.style.color = l.getAttribute('href') === '#' + s.id ? 'var(--gold)' : '';
      });
  }, { threshold: 0.4 }).observe(s);
});
