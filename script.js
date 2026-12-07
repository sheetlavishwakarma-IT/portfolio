// ===== SCROLL PROGRESS BAR =====
const bar = document.getElementById('progress');
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const progress = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  if (bar) bar.style.width = progress + '%';
}, { passive: true });

// ===== MOBILE NAV DRAWER =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
if (navbar && navToggle) {
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = navbar.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navbar.querySelectorAll('nav a').forEach(a => {
    a.addEventListener('click', () => {
      navbar.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ===== ACTIVE NAVIGATION HIGHLIGHT =====
const links = document.querySelectorAll('.nav nav a');
const watchIds = ['home', 'about', 'services', 'projects', 'experience', 'contact'];
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { threshold: 0.35 });

watchIds.forEach(id => {
  const el = document.getElementById(id);
  if (el) navObserver.observe(el);
});

// ===== CLICK SPARK BURST (SLEEK MICRO-INTERACTION) =====
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const triggerSparkBurst = (x, y) => {
  if (prefersReducedMotion) return;
  const sparkCount = 8;
  for (let i = 0; i < sparkCount; i++) {
    const spark = document.createElement('div');
    spark.className = 'click-spark';

    const size = Math.random() * 4 + 3;
    const angle = (Math.PI * 2 / sparkCount) * i + (Math.random() - 0.5) * 0.4;
    const distance = Math.random() * 45 + 20;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;

    spark.style.width = `${size}px`;
    spark.style.height = `${size}px`;
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    spark.style.setProperty('--tx', `${tx}px`);
    spark.style.setProperty('--ty', `${ty}px`);

    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 750);
  }
};

window.addEventListener('click', (e) => {
  triggerSparkBurst(e.clientX, e.clientY);
});

// ===== SCROLL REVEAL (JS ENABLED) =====
document.documentElement.classList.add('js');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.big, .glass, .modern-frame, .statement h2, .statement p, .rows li, .proj, .intern-card, .item, .links a').forEach(el => {
  el.classList.add('rv');
  if (el.matches('.rows li, .item, .links a')) {
    const siblings = [...el.parentNode.children];
    el.style.animationDelay = (siblings.indexOf(el) * 0.08) + 's';
  }
  revealObserver.observe(el);
});

// ===== BIG NAME LETTER ASSEMBLE ANIMATION ("Ek ek karke letters aaye aur collect ho") =====
const bigName = document.getElementById('bigName');
if (bigName) {
  const nameObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        bigName.classList.add('assembled');
        // Trigger celebratory sparks across name when letters finish gathering slowly
        setTimeout(() => {
          const rect = bigName.getBoundingClientRect();
          triggerSparkBurst(rect.left + rect.width * 0.35, rect.top + rect.height * 0.5);
          triggerSparkBurst(rect.left + rect.width * 0.65, rect.top + rect.height * 0.5);
        }, 3600);
        nameObserver.unobserve(bigName);
      }
    });
  }, { threshold: 0.25 });
  nameObserver.observe(bigName);
}

// ===== HERO PARALLAX & 3D INTERACTIVE PHOTO MOVEMENT =====
const heroTitle = document.querySelector('.hero h1');
const heroStage = document.getElementById('heroStage');
const heroPhoto = document.getElementById('heroPhoto');
const heroHalo = document.getElementById('heroHalo');
const badgeLeft = document.getElementById('badgeLeft');
const badgeRight = document.getElementById('badgeRight');

window.addEventListener('scroll', () => {
  if (heroTitle && window.scrollY < window.innerHeight) {
    heroTitle.style.transform = `translateY(${window.scrollY * 0.22}px)`;
  }
}, { passive: true });

// Mouse cursor glow + hero multi-plane parallax + floating orbs
const glow = document.createElement('div');
glow.className = 'glow';
document.body.appendChild(glow);

const drifters = document.querySelectorAll('.float-card, .orb');
const aboutFrame = document.getElementById('aboutFrame');
const aboutGlare = document.getElementById('aboutGlare');

window.addEventListener('mousemove', (e) => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';

  const x = e.clientX / window.innerWidth - 0.5;
  const y = e.clientY / window.innerHeight - 0.5;

  // Hero photo interactive 3D tilt & halo tracking
  if (heroPhoto && window.scrollY < window.innerHeight) {
    const tiltX = -y * 14;
    const tiltY = x * 16;
    heroPhoto.style.transform = `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-4px)`;

    if (heroHalo) {
      heroHalo.style.transform = `translateX(calc(-50% + ${-x * 30}px)) translateY(${-y * 20}px) scale(1.04)`;
    }
    if (badgeLeft) {
      badgeLeft.style.transform = `translate(${x * 18}px, ${y * 12}px)`;
    }
    if (badgeRight) {
      badgeRight.style.transform = `translate(${x * -20}px, ${y * -14}px)`;
    }
  }

  // Floating background cards drift
  drifters.forEach((el, i) => {
    const depth = (i % 3 + 1) * 12;
    el.style.transform = `translate(${-x * depth}px, ${-y * depth}px)`;
  });

  // Intro photo frame interactive 3D tilt & holographic glare tracking
  if (aboutFrame) {
    const rect = aboutFrame.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const frameX = e.clientX - rect.left;
      const frameY = e.clientY - rect.top;

      if (aboutGlare) {
        aboutGlare.style.setProperty('--mouse-x', `${(frameX / rect.width) * 100}%`);
        aboutGlare.style.setProperty('--mouse-y', `${(frameY / rect.height) * 100}%`);
      }

      const tiltX = (frameY - rect.height / 2) / 30;
      const tiltY = -(frameX - rect.width / 2) / 30;
      aboutFrame.style.transform = `perspective(850px) rotateX(${Math.max(Math.min(tiltX, 8), -8)}deg) rotateY(${Math.max(Math.min(tiltY, 8), -8)}deg)`;
    }
  }
});

// Reset tilt when mouse leaves sections
if (aboutFrame) {
  aboutFrame.addEventListener('mouseleave', () => {
    aboutFrame.style.transform = 'perspective(850px) rotateX(0deg) rotateY(0deg)';
  });
}

if (heroStage) {
  heroStage.addEventListener('mouseleave', () => {
    if (heroPhoto) heroPhoto.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    if (heroHalo) heroHalo.style.transform = 'translateX(-50%) translateY(0px)';
  });
}

// ===== PROJECT CARDS 3D INTERACTIVE TILT =====
document.querySelectorAll('.shot-wrapper').forEach(wrapper => {
  const shot = wrapper.querySelector('.shot');
  if (!shot) return;

  wrapper.addEventListener('mousemove', (e) => {
    const rect = wrapper.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const tiltX = (y - rect.height / 2) / 20;
    const tiltY = -(x - rect.width / 2) / 20;
    shot.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.03)`;
  });

  wrapper.addEventListener('mouseleave', () => {
    shot.style.transform = 'perspective(900px) rotateY(-4deg) scale(1)';
  });
});

// ===== MAGNETIC BUTTONS PHYSICS =====
document.querySelectorAll('.pill, .circle, .lime, .enter-btn, .mute, .chat').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    btn.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

// ===== PHOTO LOADING CHECK (HIDES FALLBACK LABELS) =====
document.querySelectorAll('.cutout, .shot').forEach(el => {
  const style = el.getAttribute('style');
  if (!style) return;
  const match = style.match(/url\(['"]?([^'")]+)['"]?\)/);
  if (!match) return;
  const img = new Image();
  img.onload = () => el.classList.add('has-img');
  img.src = match[1];
});

// ===== STUDIO ENTER EFFECT (SHOCKWAVE RINGS + FLOATING CODE GLYPHS + AUDIO TOAST) =====
const CODE_GLYPHS = ['</>', '{ }', '✦', '◆', '()', '=>', '01', '★'];

const spawnAmbientMote = (startBottom = null) => {
  if (prefersReducedMotion) return;
  if (document.querySelectorAll('.ambient-mote').length >= 18) return;

  const mote = document.createElement('div');
  mote.className = Math.random() > 0.45 ? 'ambient-mote' : 'ambient-mote cool';
  mote.textContent = CODE_GLYPHS[Math.floor(Math.random() * CODE_GLYPHS.length)];

  const fontSize = Math.random() * 5 + 11;
  const duration = Math.random() * 6 + 9;
  const drift = (Math.random() - 0.5) * 100;
  const rot = (Math.random() - 0.5) * 35;
  const opacity = (Math.random() * 0.35 + 0.35).toFixed(2);

  mote.style.fontSize = `${fontSize}px`;
  mote.style.left = `${Math.random() * 94 + 3}vw`;
  if (startBottom !== null) {
    mote.style.bottom = `${startBottom}vh`;
  }
  mote.style.setProperty('--mote-drift', `${drift}px`);
  mote.style.setProperty('--mote-rot', `${rot}deg`);
  mote.style.setProperty('--mote-op', opacity);
  mote.style.animationDuration = `${duration}s`;

  document.body.appendChild(mote);
  setTimeout(() => mote.remove(), duration * 1000);
};

let motesStarted = false;
const triggerStudioEntrance = (x, y) => {
  if (!prefersReducedMotion) {
    ['enter-ring', 'enter-ring secondary'].forEach((cls, idx) => {
      setTimeout(() => {
        const ring = document.createElement('div');
        ring.className = cls;
        ring.style.left = `${x}px`;
        ring.style.top = `${y}px`;
        document.body.appendChild(ring);
        setTimeout(() => ring.remove(), 1400);
      }, idx * 140);
    });
  }

  if (!motesStarted) {
    motesStarted = true;
    for (let i = 0; i < 10; i++) {
      setTimeout(() => spawnAmbientMote(Math.random() * 40), i * 180);
    }
    setInterval(() => spawnAmbientMote(), 950);
  }

  const toast = document.createElement('div');
  toast.className = 'audio-toast';
  toast.innerHTML = '<i></i><span>Now Playing · Chill Wave</span>';
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 450);
  }, 4200);
};

// ===== ENTER GATE & BACKGROUND MUSIC =====
const SONG_START = 0;
const MAX_VOLUME = 0.65;
const gate = document.getElementById('gate');
const bgm = document.getElementById('bgm');
const muteBtn = document.getElementById('mute');
const enterBtn = document.getElementById('enterBtn');

if (enterBtn && gate) {
  enterBtn.addEventListener('click', (e) => {
    const cx = e.clientX || window.innerWidth / 2;
    const cy = e.clientY || window.innerHeight / 2;
    triggerSparkBurst(cx, cy);
    triggerStudioEntrance(cx, cy);
    gate.classList.add('out');
    document.body.classList.remove('locked');
    setTimeout(() => gate.remove(), 900);

    if (bgm) {
      bgm.volume = 0;
      bgm.currentTime = SONG_START;
      bgm.play().catch(() => { });

      let vol = 0;
      const fadeInterval = setInterval(() => {
        vol = Math.min(vol + 0.05, MAX_VOLUME);
        bgm.volume = vol;
        if (vol >= MAX_VOLUME) clearInterval(fadeInterval);
      }, 150);
    }
  });
}

if (muteBtn && bgm) {
  muteBtn.addEventListener('click', () => {
    bgm.muted = !bgm.muted;
    muteBtn.textContent = bgm.muted ? '🔇' : '🔊';
  });
}

// ===== PRE-DRAFTED CONTACT EMAIL SYNC & COPY =====
const mailSubject = document.getElementById('mailSubject');
const mailBody = document.getElementById('mailBody');
const sendGmailBtn = document.getElementById('sendGmailBtn');
const sendMailtoBtn = document.getElementById('sendMailtoBtn');
const copyDraftBtn = document.getElementById('copyDraftBtn');
const CONTACT_EMAIL = 'sheetlavishwakarma09@gmail.com';

const syncDraftLinks = () => {
  if (!mailSubject || !mailBody) return;
  const su = encodeURIComponent(mailSubject.value.trim());
  const body = encodeURIComponent(mailBody.value);
  if (sendGmailBtn) {
    sendGmailBtn.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}&su=${su}&body=${body}`;
  }
  if (sendMailtoBtn) {
    sendMailtoBtn.href = `mailto:${CONTACT_EMAIL}?subject=${su}&body=${body}`;
  }
};

if (mailSubject && mailBody) {
  mailSubject.addEventListener('input', syncDraftLinks);
  mailBody.addEventListener('input', syncDraftLinks);
  syncDraftLinks();
}

if (copyDraftBtn && mailSubject && mailBody) {
  copyDraftBtn.addEventListener('click', async () => {
    const text = `To: ${CONTACT_EMAIL}\nSubject: ${mailSubject.value}\n\n${mailBody.value}`;
    try {
      await navigator.clipboard.writeText(text);
      copyDraftBtn.textContent = 'Copied ✓';
      setTimeout(() => { copyDraftBtn.textContent = 'Copy Draft'; }, 2200);
    } catch {
      copyDraftBtn.textContent = CONTACT_EMAIL;
      setTimeout(() => { copyDraftBtn.textContent = 'Copy Draft'; }, 2500);
    }
  });
}
