/* ─────────────────────────────────────────────
   GAYATRI TAKALIKAR — PORTFOLIO JS
   Particles · Cursor · Typed · Tilt · Tabs
   Gallery · Timeline · Form
───────────────────────────────────────────── */

'use strict';

/* ══════════════════════════════════
   1. CUSTOM CURSOR
══════════════════════════════════ */
const cursor    = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
let mx = 0, my = 0, cx = 0, cy = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursorDot.style.left = mx + 'px';
  cursorDot.style.top  = my + 'px';
});

(function animCursor() {
  cx += (mx - cx) * 0.12;
  cy += (my - cy) * 0.12;
  cursor.style.left = cx + 'px';
  cursor.style.top  = cy + 'px';
  requestAnimationFrame(animCursor);
})();


/* ══════════════════════════════════
   2. PARTICLE CANVAS
══════════════════════════════════ */
const canvas = document.getElementById('particleCanvas');
const ctx    = canvas.getContext('2d');
let W, H, particles = [];

function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const PARTICLE_COLORS = ['rgba(168,85,247', 'rgba(236,72,153', 'rgba(34,211,238'];

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x  = Math.random() * W;
    this.y  = Math.random() * H;
    this.r  = Math.random() * 2.5 + 0.5;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.alpha = Math.random() * 0.5 + 0.1;
    this.color = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
    this.life  = 0;
    this.maxLife = 200 + Math.random() * 300;
  }
  update() {
    this.x += this.vx; this.y += this.vy; this.life++;
    if (this.life > this.maxLife) this.reset();
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  }
  draw() {
    ctx.save();
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `${this.color},${this.alpha * (1 - this.life / this.maxLife)})`;
    ctx.fill();
    ctx.restore();
  }
}

// init particles
for (let i = 0; i < 120; i++) particles.push(new Particle());

function drawParticles() {
  ctx.clearRect(0, 0, W, H);
  // draw connections
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx   = particles[i].x - particles[j].x;
      const dy   = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(168,85,247,${0.12 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
    particles[i].update();
    particles[i].draw();
  }
  requestAnimationFrame(drawParticles);
}
drawParticles();


/* ══════════════════════════════════
   3. SCROLL PROGRESS
══════════════════════════════════ */
const scrollBar = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  scrollBar.style.width = scrolled + '%';
}, { passive: true });


/* ══════════════════════════════════
   4. NAV SCROLL EFFECT
══════════════════════════════════ */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });


/* ══════════════════════════════════
   5. MOBILE MENU
══════════════════════════════════ */
const navToggle  = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

navToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = navToggle.querySelectorAll('span');
  if (mobileMenu.classList.contains('open')) {
    spans[0].style.cssText = 'transform:rotate(45deg) translate(5px,5px)';
    spans[1].style.cssText = 'opacity:0';
    spans[2].style.cssText = 'transform:rotate(-45deg) translate(5px,-5px)';
  } else {
    spans.forEach(s => s.style.cssText = '');
  }
});
mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    navToggle.querySelectorAll('span').forEach(s => s.style.cssText = '');
  });
});


/* ══════════════════════════════════
   6. TYPING EFFECT
══════════════════════════════════ */
const typedEl = document.getElementById('typedText');
const phrases  = [
  'Web Developer 💻',
  'SQL Enthusiast 🗄️',
  'UI/UX Thinker 🎨',
  'Problem Solver 🧩',
  'Creative Coder ✨'
];
let pIdx = 0, cIdx = 0, deleting = false;

function type() {
  const phrase = phrases[pIdx];
  typedEl.textContent = deleting
    ? phrase.substring(0, cIdx--)
    : phrase.substring(0, cIdx++);

  if (!deleting && cIdx === phrase.length + 1) {
    setTimeout(() => { deleting = true; type(); }, 1800);
    return;
  }
  if (deleting && cIdx === 0) {
    deleting = false;
    pIdx = (pIdx + 1) % phrases.length;
  }
  setTimeout(type, deleting ? 50 : 85);
}
type();


/* ══════════════════════════════════
   7. REVEAL ON SCROLL (IntersectionObserver)
══════════════════════════════════ */
const reveals = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // stagger siblings in the same container
      const siblings = entry.target.parentElement.querySelectorAll('.reveal');
      siblings.forEach((el, idx) => {
        if (el === entry.target) {
          setTimeout(() => el.classList.add('visible'), idx * 80);
        }
      });
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach(el => revealObs.observe(el));


/* ══════════════════════════════════
   8. SKILL BARS (animate on reveal)
══════════════════════════════════ */
function animateSkillBars(panel) {
  const bars = panel.querySelectorAll('.skill-bar-fill');
  bars.forEach((bar, i) => {
    setTimeout(() => {
      bar.style.width = bar.dataset.pct + '%';
    }, i * 150);
  });
}

// Tabs
const skillTabs   = document.querySelectorAll('.skill-tab');
const skillPanels = document.querySelectorAll('.skills-panel');
let barsAnimated  = { frontend: false, database: false, tools: false };

skillTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    skillTabs.forEach(t => t.classList.remove('active'));
    skillPanels.forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    const id = tab.dataset.tab;
    const panel = document.getElementById('tab-' + id);
    panel.classList.add('active');
    if (!barsAnimated[id]) {
      animateSkillBars(panel);
      barsAnimated[id] = true;
    }
  });
});

// Animate active tab bars when section scrolls into view
const skillsSection = document.getElementById('skills');
const skillsObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !barsAnimated.frontend) {
    animateSkillBars(document.getElementById('tab-frontend'));
    barsAnimated.frontend = true;
  }
}, { threshold: 0.3 });
skillsObs.observe(skillsSection);


/* ══════════════════════════════════
   9. 3D TILT EFFECT (project cards)
══════════════════════════════════ */
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect   = card.getBoundingClientRect();
    const cx     = rect.left + rect.width / 2;
    const cy     = rect.top  + rect.height / 2;
    const dx     = (e.clientX - cx) / (rect.width / 2);
    const dy     = (e.clientY - cy) / (rect.height / 2);
    const rotX   = -dy * 8;
    const rotY   =  dx * 8;
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.03)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s cubic-bezier(0.4,0,0.2,1)';
    setTimeout(() => card.style.transition = '', 500);
  });
});


/* ══════════════════════════════════
   10. GALLERY: FILTER + MODAL
══════════════════════════════════ */
const gfilters  = document.querySelectorAll('.gfilter');
const gItems    = document.querySelectorAll('.gallery-item');
const imgModal  = document.getElementById('imgModal');
const imgModalImg   = document.getElementById('imgModalImg');
const imgModalTitle = document.getElementById('imgModalTitle');
const imgModalClose = document.getElementById('imgModalClose');
const imgModalBg    = document.getElementById('imgModalBg');

// Filter
gfilters.forEach(btn => {
  btn.addEventListener('click', () => {
    gfilters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    gItems.forEach(item => {
      if (filter === 'all' || item.dataset.cat === filter) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

// Open modal
gItems.forEach(item => {
  item.addEventListener('click', () => {
    imgModalImg.src   = item.dataset.src;
    imgModalTitle.textContent = item.dataset.title;
    imgModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

function closeModal() {
  imgModal.classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => { imgModalImg.src = ''; }, 400);
}
imgModalClose.addEventListener('click', closeModal);
imgModalBg.addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });


/* ══════════════════════════════════
   11. CONTACT FORM
══════════════════════════════════ */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', e => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = '<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>';
    btn.disabled = false;
    formSuccess.classList.add('show');
    contactForm.reset();
    setTimeout(() => formSuccess.classList.remove('show'), 5000);
  }, 1200);
});

// Add glow ripple on input focus
document.querySelectorAll('.form-group input, .form-group textarea').forEach(el => {
  el.addEventListener('focus', () => {
    el.parentElement.style.transform = 'scale(1.01)';
    el.parentElement.style.transition = '0.2s';
  });
  el.addEventListener('blur', () => {
    el.parentElement.style.transform = '';
  });
});


/* ══════════════════════════════════
   12. CODING MOOD RANDOMIZER
══════════════════════════════════ */
const moods = [
  { emoji: '☕', text: 'Caffeinated & Coding' },
  { emoji: '🔥', text: 'On Fire Today!' },
  { emoji: '🎯', text: 'Deep Focus Mode' },
  { emoji: '🐛', text: 'Squashing Bugs' },
  { emoji: '🚀', text: 'Shipping Features' },
  { emoji: '😴', text: 'Sleep-Deprived but Running' },
  { emoji: '🎨', text: 'UI Perfectionist Mode' },
  { emoji: '💡', text: 'Brain Full of Ideas' },
  { emoji: '🤔', text: 'Overthinking Architecture' },
  { emoji: '🎵', text: 'Lo-Fi & Coding' },
  { emoji: '⚡', text: 'Lightning Fast Today' },
  { emoji: '🍕', text: 'Pizza-Powered Development' },
];

const moodBtn   = document.getElementById('moodBtn');
const moodEmoji = document.getElementById('moodEmoji');
const moodText  = document.getElementById('moodText');

moodBtn.addEventListener('click', () => {
  const mood = moods[Math.floor(Math.random() * moods.length)];
  moodEmoji.style.transform = 'scale(0) rotate(180deg)';
  moodText.style.opacity = '0';
  setTimeout(() => {
    moodEmoji.textContent = mood.emoji;
    moodText.textContent  = mood.text;
    moodEmoji.style.transform = '';
    moodEmoji.style.transition = '0.4s cubic-bezier(0.34,1.56,0.64,1)';
    moodText.style.opacity = '1';
    moodText.style.transition = '0.3s';
  }, 200);
  // bounce the button
  moodBtn.style.transform = 'scale(0.9)';
  setTimeout(() => moodBtn.style.transform = '', 200);
});


/* ══════════════════════════════════
   13. PARALLAX HERO ORBS
══════════════════════════════════ */
window.addEventListener('mousemove', e => {
  const px = (e.clientX / window.innerWidth  - 0.5) * 30;
  const py = (e.clientY / window.innerHeight - 0.5) * 30;
  document.querySelector('.orb-1').style.transform = `translate(${px * 0.8}px, ${py * 0.8}px)`;
  document.querySelector('.orb-2').style.transform = `translate(${-px * 0.5}px, ${-py * 0.5}px)`;
  document.querySelector('.orb-3').style.transform = `translate(${px * 0.3}px, ${py * 0.3}px)`;
}, { passive: true });


/* ══════════════════════════════════
   14. SMOOTH SCROLL FOR ALL ANCHORS
══════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ══════════════════════════════════
   15. BUTTON BOUNCE ON CLICK
══════════════════════════════════ */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mousedown', () => {
    btn.style.transform = 'scale(0.96)';
    btn.style.transition = '0.1s';
  });
  btn.addEventListener('mouseup', () => {
    btn.style.transform = '';
    btn.style.transition = '0.3s';
  });
});


/* ══════════════════════════════════
   16. STAGGER ANIMATE NAV LINKS
══════════════════════════════════ */
document.querySelectorAll('.nav-links a').forEach((link, i) => {
  link.style.animationDelay = `${i * 0.1}s`;
});


/* ══════════════════════════════════
   17. ACTIVE NAV HIGHLIGHT ON SCROLL
══════════════════════════════════ */
const sections    = document.querySelectorAll('section[id]');
const navAnchors  = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
      navAnchors.forEach(a => {
        a.style.color = '';
        if (a.getAttribute('href') === '#' + sec.id) {
          a.style.color = 'var(--purple-1)';
        }
      });
    }
  });
}, { passive: true });


/* ══════════════════════════════════
   18. GALLERY ITEM HOVER GLOW
══════════════════════════════════ */
gItems.forEach(item => {
  item.addEventListener('mouseenter', () => {
    item.style.boxShadow = '0 0 30px rgba(168,85,247,0.35)';
  });
  item.addEventListener('mouseleave', () => {
    item.style.boxShadow = '';
  });
});


/* ══════════════════════════════════
   19. TIMELINE CARD ENTRY ANIMATION
══════════════════════════════════ */
const tlCards = document.querySelectorAll('.timeline-card');
const tlObs   = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateX(0)';
      tlObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

tlCards.forEach((card, i) => {
  const isLeft = card.closest('.left');
  card.style.opacity = '0';
  card.style.transform = isLeft ? 'translateX(-40px)' : 'translateX(40px)';
  card.style.transition = `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`;
  tlObs.observe(card);
});


/* ══════════════════════════════════
   20. SKILL TAGS HOVER SPARKLE
══════════════════════════════════ */
document.querySelectorAll('.stag').forEach(tag => {
  tag.addEventListener('mouseover', () => {
    tag.style.boxShadow = '0 0 20px rgba(168,85,247,0.4)';
  });
  tag.addEventListener('mouseout', () => {
    tag.style.boxShadow = '';
  });
});


/* ══════════════════════════════════
   INIT COMPLETE LOG
══════════════════════════════════ */
console.log(
  '%c👩‍💻 Gayatri Takalikar Portfolio Loaded! %c\n' +
  'Built with HTML + CSS + Vanilla JS 💜\n' +
  'Hey there, fellow developer! 🚀',
  'color: #a855f7; font-size: 16px; font-weight: bold;',
  'color: #c084fc; font-size: 12px;'
);
