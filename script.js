// ===== PORTFOLIO DATA (SHEETLA VISHWAKARMA) =====
const PROJECTS = [
  {
    num: '01',
    cat: 'SIH 2026 · AI & CYBERSECURITY',
    title: 'Cyber Diode (SIH26145)',
    tagline: 'SIH26145 — AI-Based Detection of Cyber Threats in Unidirectional IP Traffic.',
    problem:
      'In data-diode networks traffic moves strictly one way—active probing and payload decryption are impossible. Built a passive Python + Scapy/Npcap pipeline reconstructing 5-tuple flows across 7 detection layers (DDoS, Port Scan, Exfiltration, DGA/DNS, C2 Beaconing, TLS Fingerprint & scikit-learn Isolation Forest), persisting alerts in MySQL and streaming via FastAPI & WebSocket to React (7/7 validations passed; 590 flows/s DDoS demo; 1.18 ms mean AI inference).',
    desc: 'Passive AI threat detection in unidirectional IP traffic using Scapy, 5-tuple flow reconstruction, Isolation Forest (1.18 ms inference), FastAPI, WebSocket, MySQL & React.',
    img: 'images/project-cyber-diode.webp',
    pills: ['Python', 'Scapy / Npcap', 'Isolation Forest', 'FastAPI', 'MySQL', 'React'],
    github: '',
    live: '#journey',
    liveLabel: "SIH '26 Architecture ↓",
  },
  {
    num: '02',
    cat: 'NLP & FULL-STACK',
    title: 'AI College Chatbot',
    tagline: 'Natural-language campus assistant for GITM Lucknow.',
    problem:
      'Students ask the same admission, fee, hostel, and placement questions in dozens of ways. Built a TF-IDF + Cosine Similarity NLP pipeline backed by Flask and SQLite with voice input and an admin FAQ dashboard.',
    desc: 'Full-stack NLP college assistant for GITM Lucknow built with Flask, scikit-learn (TF-IDF & Cosine Similarity), and SQLite.',
    img: 'images/project-ai-chatbot.webp',
    pills: ['Python', 'Flask', 'scikit-learn', 'SQLite'],
    github: 'https://github.com/sheetlavishwakarma-IT/Ai-chatbot',
    live: 'https://sheetlavishwakarma-it.github.io/Ai-chatbot/',
    liveLabel: 'Live Demo ↗',
  },
  {
    num: '03',
    cat: '2D ARCADE GAME',
    title: 'Desi Tekken',
    tagline: 'Zero-dependency Tekken-style 2D fighting game in the browser.',
    problem:
      'Wanted a responsive, arcade-grade 2D fighter running smoothly on both desktop keyboards and mobile touchscreens without external game engines. Engineered custom fighter sprites, hitboxes, combos, and sound effects.',
    desc: 'Tekken-style 2D arcade fighting game built in pure HTML, CSS, and JavaScript with custom fighters, combos, and mobile controls.',
    img: 'images/project-desi-tekken.webp',
    pills: ['HTML5', 'CSS3', 'JavaScript', 'Canvas'],
    github: 'https://github.com/sheetlavishwakarma-IT/desi-tekken',
    live: 'https://sheetlavishwakarma-it.github.io/desi-tekken/',
    liveLabel: 'Play Live ↗',
  },
  {
    num: '04',
    cat: 'FINANCE & DATA',
    title: 'Stock Portfolio Tracker',
    tagline: 'Automated investment valuation & CSV/TXT summary exporter.',
    problem:
      'Built during my CodeAlpha Python internship to eliminate manual investment math. Looks up stock prices from a structured dictionary, computes per-holding and total valuations, and exports formatted TXT or CSV reports.',
    desc: 'Python investment tool built during the CodeAlpha internship that calculates total portfolio value and exports TXT/CSV reports.',
    img: 'images/project-stock-tracker.webp',
    pills: ['Python 3', 'CSV / TXT Export', 'Finance'],
    github: 'https://github.com/sheetlavishwakarma-IT/CodeAlpha_StockPortfolioTracker',
    live: '',
    liveLabel: '',
  },
  {
    num: '05',
    cat: 'PYTHON INTERNSHIP',
    title: 'Rule-Based Chatbot',
    tagline: 'Modular Python conversational assistant with pattern matching.',
    problem:
      'Designed during my CodeAlpha internship to practice clean control flow, modular functions, and interactive CLI loops. Responds dynamically to greetings, time/date queries, help prompts, and jokes.',
    desc: 'Python chatbot built during my CodeAlpha internship handling greetings, time, date, and jokes via clean rule matching.',
    img: 'images/project-basic-chatbot.webp',
    pills: ['Python 3', 'Rule Engine', 'CLI'],
    github: 'https://github.com/sheetlavishwakarma-IT/CodeAlpha_BasicChatbot',
    live: '',
    liveLabel: '',
  },
  {
    num: '06',
    cat: 'WEB DESIGN',
    title: 'Developer Portfolio',
    tagline: 'Editorial, interactive personal showcase built from scratch.',
    problem:
      'Crafted without heavy frontend frameworks to showcase projects, verified CodeAlpha credentials, physics-based skills, and pre-drafted contact workflows in one fast static site.',
    desc: 'Personal developer portfolio built with vanilla HTML, CSS, and JavaScript featuring interactive galleries and verified credentials.',
    img: 'images/project-portfolio.webp',
    pills: ['HTML5', 'CSS3', 'Vanilla JS'],
    github: 'https://github.com/sheetlavishwakarma-IT/portfolio',
    live: 'https://sheetlavishwakarma-it.github.io/portfolio/',
    liveLabel: 'Live Site ↗',
  },
];

const SKILLS = [
  { label: 'Python', size: 108, tone: 'dark' },
  { label: 'FastAPI', size: 90, tone: 'dark' },
  { label: 'Flask', size: 84, tone: 'dark' },
  { label: 'MySQL', size: 88, tone: 'dark' },
  { label: 'SQLite', size: 82, tone: 'dark' },
  { label: 'scikit-learn', size: 98, tone: 'dark' },
  { label: 'Scapy', size: 82, tone: 'dark' },
  { label: 'SQL', size: 78, tone: 'dark' },
  { label: 'React', size: 92, tone: 'blue' },
  { label: 'JavaScript', size: 102, tone: 'blue' },
  { label: 'HTML5', size: 86, tone: 'blue' },
  { label: 'CSS3', size: 84, tone: 'blue' },
  { label: 'WebSocket', size: 94, tone: 'blue' },
  { label: 'Canvas API', size: 90, tone: 'blue' },
  { label: 'Responsive UI', size: 98, tone: 'blue' },
  { label: 'Isolation Forest', size: 102, tone: 'sand' },
  { label: 'Git & GitHub', size: 92, tone: 'sand' },
  { label: 'NLP / TF-IDF', size: 92, tone: 'sand' },
  { label: 'OOP', size: 78, tone: 'sand' },
  { label: 'Problem Solving', size: 98, tone: 'sand' },
];

const MILESTONES = [
  {
    label: "SIH '26",
    year: '2026',
    meta: 'SMART INDIA HACKATHON 2026 · TEAM CYBER DIODE · SIH26145',
    title: 'Cyber Diode — Unidirectional AI Threat Detector',
    desc: 'Built a passive threat-detection prototype for one-way data-diode networks using Python (Scapy/Npcap), 5-tuple flow reconstruction, 7 detection layers with scikit-learn Isolation Forest (1.18 ms mean inference), FastAPI, WebSocket, MySQL & React—passing 7/7 validations and handling 590 flows/sec in live DDoS testing.',
    showCert: false,
  },
  {
    label: "Aug–Sep '26",
    year: '2026',
    meta: 'CODEALPHA · AUG – SEP 2026 · HYBRID (LUCKNOW)',
    title: 'Python Programming Intern',
    desc: 'Completed a 2-month Python Programming Internship at CodeAlpha (Credential ID: CA/DF1/242408), building a Rule-Based Chatbot and a Stock Portfolio Tracker with TXT/CSV export.',
    showCert: true,
  },
  {
    label: '2026',
    year: '2026',
    meta: 'PROJECTS · FULL-STACK & BROWSER GAMES',
    title: 'AI College Assistant & Desi Tekken',
    desc: 'Engineered an NLP-powered college assistant for GITM Lucknow with Flask, scikit-learn & SQLite, and launched Desi Tekken—a 2D arcade fighting game built in pure JavaScript.',
    showCert: false,
  },
  {
    label: 'B.Tech IT',
    year: '2025+',
    meta: 'EDUCATION · GOEL INSTITUTE OF TECHNOLOGY & MANAGEMENT',
    title: 'B.Tech in Information Technology',
    desc: 'Pursuing B.Tech IT in Lucknow while serving as a Xenon Core Team member—collaborating across tech events, building real software projects, and sharpening full-stack fundamentals.',
    showCert: false,
  },
  {
    label: '2025',
    year: '2025',
    meta: 'FOUNDATIONS · GUIDED BY ANJALI MA\'AM',
    title: 'Started Python & Web Development',
    desc: 'Began programming with Python, HTML, CSS, and JavaScript under the mentorship of Anjali Ma\'am—turning early scripts and web experiments into live GitHub deployments.',
    showCert: false,
  },
];

// ===== HELPERS =====
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const lerp = (a, b, t) => a + (b - a) * t;
const isDesktop = () => window.innerWidth > 960;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.documentElement.classList.add('js');

// ===== NAV, PROGRESS BAR & LIGHT/DARK SWITCH =====
const bar = document.getElementById('progress');
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelectorAll('#navMenu a');
const lightSections = ['about', 'projects', 'skills', 'journey'];
const watchIds = ['home', 'about', 'work', 'projects', 'skills', 'journey', 'contact'];

if (navbar && navToggle) {
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = navbar.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.forEach((a) => {
    a.addEventListener('click', (e) => {
      navbar.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      const href = a.getAttribute('href');
      if (isDesktop() && href && href.startsWith('#')) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const vh = window.innerHeight || 900;
          let top = target.offsetTop;
          if (href === '#about') {
            top = target.offsetTop + (target.offsetHeight - vh) * 0.48;
          } else if (href === '#work') {
            top = target.offsetTop + (target.offsetHeight - vh) * 0.14;
          } else if (href === '#projects') {
            top = target.offsetTop + 40;
          }
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });
}

document.querySelector('.hero-cta')?.addEventListener('click', (e) => {
  const work = document.getElementById('work');
  if (isDesktop() && work) {
    e.preventDefault();
    const vh = window.innerHeight || 900;
    window.scrollTo({ top: work.offsetTop + (work.offsetHeight - vh) * 0.14, behavior: 'smooth' });
  }
});

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      const targetHref = e.target.id === 'home' ? '#about' : `#${e.target.id}`;
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === targetHref));
    }
  });
}, { threshold: 0.25 });

watchIds.forEach((id) => {
  const el = document.getElementById(id);
  if (el) navObserver.observe(el);
});

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.rv').forEach((el) => revealObserver.observe(el));

// ===== HERO PORTRAIT LIVE BLINK + HALKI SMILE RIG (WEBGL) =====
const heroStage = document.getElementById('heroStage');
const heroPortrait = document.getElementById('heroPortrait');
const heroCanvas = document.getElementById('heroCanvas');
const homeSection = document.getElementById('home');

let parallaxRaf = 0;
let targetParallaxX = 0;
let targetParallaxY = 0;
window.addEventListener('mousemove', (e) => {
  if (!heroStage || prefersReducedMotion || window.scrollY > window.innerHeight) return;
  targetParallaxX = (e.clientX / window.innerWidth - 0.5) * 14;
  targetParallaxY = (e.clientY / window.innerHeight - 0.5) * 8;
  if (!parallaxRaf) {
    parallaxRaf = requestAnimationFrame(() => {
      parallaxRaf = 0;
      heroStage.style.transform = `translate3d(${targetParallaxX.toFixed(2)}px, ${targetParallaxY.toFixed(2)}px, 0)`;
    });
  }
}, { passive: true });

function initHeroExpressionRig() {
  if (!heroPortrait || !heroCanvas || prefersReducedMotion) return;

  const gl = heroCanvas.getContext('webgl', { alpha: true, premultipliedAlpha: false, antialias: true });
  if (!gl) return;

  const VS = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      vUv.y = 1.0 - vUv.y;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }`;

  const FS = `
    precision highp float;
    uniform sampler2D uTex;
    uniform vec2 uSize;
    uniform float uBlink;
    uniform float uSmile;
    varying vec2 vUv;

    float gauss(vec2 p, vec2 c, vec2 r) {
      vec2 d = (p - c) / r;
      return exp(-dot(d, d));
    }

    void eyeBounds(float px, float cx, float cy, float rx, float tiltY, out float yTop, out float yBot) {
      float nx = clamp((px - cx) / rx, -1.0, 1.0);
      float arch = sqrt(max(0.0, 1.0 - nx * nx));
      float cornerY = cy + nx * tiltY;
      yTop = cornerY - 8.6 * pow(arch, 0.85);
      yBot = cornerY + 8.6 * pow(arch, 0.90);
    }

    vec4 sampleCleanLidSkin(vec2 p, float safeMinX, float safeMaxX, float yRef, float t) {
      float sx = clamp(p.x, safeMinX, safeMaxX);
      float sy = mix(yRef - 6.5, yRef - 3.6, t);
      vec4 c0 = texture2D(uTex, vec2(sx, sy) / uSize);
      vec4 c1 = texture2D(uTex, vec2(sx - 2.0, sy) / uSize);
      vec4 c2 = texture2D(uTex, vec2(sx + 2.0, sy) / uSize);
      vec4 skin = (c0 * 0.5 + c1 * 0.25 + c2 * 0.25);
      skin.rgb *= (1.0 + 0.04 * sin(t * 3.14159));
      return skin;
    }

    vec4 renderEye(
      vec2 p, float cx, float cy, float rx, float tiltY,
      float safeMinX, float safeMaxX,
      float glareMinX, float glareMaxX,
      float blink, float smile
    ) {
      float nx = (p.x - cx) / rx;
      if (abs(nx) >= 1.0) return vec4(0.0);

      float yTop, yBot;
      eyeBounds(p.x, cx, cy, rx, tiltY, yTop, yBot);
      yBot -= smile * 0.9 * max(0.0, 1.0 - nx * nx);

      if (p.y < yTop - 4.0 || p.y > yBot + 3.0) return vec4(0.0);

      float edgeFade = smoothstep(1.0, 0.80, abs(nx));
      float closeY = mix(yTop, yBot, 0.82);
      float curTop = mix(yTop, closeY, blink);
      float curBot = mix(yBot, closeY, blink);

      vec4 orig = texture2D(uTex, p / uSize);

      if (p.y <= curTop && blink > 0.01) {
        float topStart = yTop - 3.2 * blink;
        if (p.y < topStart) return vec4(0.0);

        float t = clamp((p.y - topStart) / max(0.6, curTop - topStart), 0.0, 1.0);
        vec4 lidCol = sampleCleanLidSkin(p, safeMinX, safeMaxX, yTop, t);
        lidCol.rgb *= (1.0 - smoothstep(0.0, 1.0, abs(nx)) * 0.05);

        if (p.x >= glareMinX && p.x <= glareMaxX && p.y <= yTop + 1.0) {
          float blueExcess = max(0.0, orig.b - max(orig.r, orig.g));
          lidCol.rgb = mix(lidCol.rgb, orig.rgb, clamp(blueExcess * 1.6, 0.0, 0.55));
        }

        float distEdge = abs(p.y - curTop);
        float lash = exp(-pow(distEdge / 1.35, 2.0)) * (0.45 + 0.20 * blink) * edgeFade;
        lidCol.rgb = mix(lidCol.rgb, vec3(0.11, 0.08, 0.07), lash);

        float topBlend = smoothstep(topStart, topStart + 2.2, p.y) * edgeFade;
        return mix(orig, lidCol, topBlend * smoothstep(0.01, 0.12, blink));
      }

      if (p.y >= curBot && blink > 0.01) {
        float botEnd = yBot + 2.0 * blink;
        if (p.y > botEnd) return vec4(0.0);

        float t = clamp((p.y - curBot) / max(0.6, botEnd - curBot), 0.0, 1.0);
        float sy = mix(yBot + 3.0, yBot + 5.5, t);
        vec4 botSkin = texture2D(uTex, vec2(p.x, sy) / uSize);

        float distEdge = abs(p.y - curBot);
        float lash = exp(-pow(distEdge / 1.35, 2.0)) * (0.38 + 0.22 * blink) * edgeFade;
        botSkin.rgb = mix(botSkin.rgb, vec3(0.11, 0.08, 0.07), lash);

        float botBlend = smoothstep(botEnd, botEnd - 2.0, p.y) * edgeFade;
        return mix(orig, botSkin, botBlend * smoothstep(0.01, 0.12, blink));
      }

      if (p.y > curTop && p.y < curBot) {
        vec2 eyeP = vec2(p.x, p.y - blink * 0.4);
        vec4 eyeCol = texture2D(uTex, eyeP / uSize);
        float lidShadow = exp(-max(0.0, p.y - curTop) / 2.2) * (0.14 + 0.22 * blink) * edgeFade;
        eyeCol.rgb *= (1.0 - lidShadow);
        return eyeCol;
      }

      return vec4(0.0);
    }

    void main() {
      vec2 p = vUv * uSize;

      vec2 disp = vec2(0.0);
      disp += vec2(-3.0, -4.6) * gauss(p, vec2(368.0, 362.0), vec2(28.0, 20.0));
      disp += vec2(3.0, -4.6) * gauss(p, vec2(498.0, 360.0), vec2(28.0, 20.0));
      disp += vec2(-0.8, -1.9) * gauss(p, vec2(398.0, 362.0), vec2(24.0, 16.0));
      disp += vec2(0.8, -1.9) * gauss(p, vec2(468.0, 361.0), vec2(24.0, 16.0));
      disp += vec2(0.0, 0.6) * gauss(p, vec2(434.0, 370.0), vec2(24.0, 12.0));
      disp += vec2(-0.7, -2.0) * gauss(p, vec2(348.0, 326.0), vec2(40.0, 34.0));
      disp += vec2(0.7, -2.0) * gauss(p, vec2(518.0, 324.0), vec2(40.0, 34.0));
      disp += vec2(0.0, -0.9) * gauss(p, vec2(335.0, 248.0), vec2(18.0, 14.0));
      disp += vec2(0.0, -0.9) * gauss(p, vec2(532.0, 248.0), vec2(18.0, 14.0));

      vec2 srcP = p - disp * uSmile;
      vec4 col = texture2D(uTex, srcP / uSize);

      float dimpleL = gauss(p, vec2(361.0, 357.0), vec2(8.0, 8.0));
      float dimpleR = gauss(p, vec2(505.0, 355.0), vec2(8.0, 8.0));
      col.rgb *= 1.0 - 0.055 * uSmile * (dimpleL + dimpleR);

      if (uBlink > 0.005 || uSmile > 0.05) {
        vec4 leftEye = renderEye(p, 365.0, 245.5, 31.5, 2.0, 342.0, 362.0, 366.0, 380.0, uBlink, uSmile);
        if (leftEye.a > 0.01) col = leftEye;
        vec4 rightEye = renderEye(p, 500.0, 245.0, 32.0, -2.0, 492.0, 522.0, 472.0, 487.0, uBlink, uSmile);
        if (rightEye.a > 0.01) col = rightEye;
      }

      gl_FragColor = col;
    }`;

  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
    return s;
  };
  const vs = compile(gl.VERTEX_SHADER, VS);
  const fs = compile(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) return;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uSizeLoc = gl.getUniformLocation(prog, 'uSize');
  const uBlinkLoc = gl.getUniformLocation(prog, 'uBlink');
  const uSmileLoc = gl.getUniformLocation(prog, 'uSmile');

  let tex = null;
  let heroVisible = true;
  let rigRaf = 0;
  let hoverBoost = 0;
  let nextBlinkAt = performance.now() + 900;
  let blinkStart = -1;
  let doubleBlinkQueued = false;

  const uploadAndStart = () => {
    const w = heroPortrait.naturalWidth || 903;
    const h = heroPortrait.naturalHeight || 1370;
    heroCanvas.width = w;
    heroCanvas.height = h;
    gl.viewport(0, 0, w, h);

    tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, heroPortrait);

    gl.uniform2f(uSizeLoc, w, h);
    drawFrame(0, 0.25);
    heroCanvas.classList.add('ready');
    heroPortrait.classList.add('is-hidden');
    scheduleRig();
  };

  function drawFrame(blink, smile) {
    gl.uniform1f(uBlinkLoc, blink);
    gl.uniform1f(uSmileLoc, smile);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function computeBlink(now) {
    if (blinkStart < 0 && now >= nextBlinkAt) {
      blinkStart = now;
    }
    if (blinkStart < 0) return 0;

    const elapsed = now - blinkStart;
    const closeDur = 95;
    const holdDur = 45;
    const openDur = 145;
    const total = closeDur + holdDur + openDur;

    if (elapsed < closeDur) {
      const t = elapsed / closeDur;
      return t * t;
    }
    if (elapsed < closeDur + holdDur) {
      return 1;
    }
    if (elapsed < total) {
      const t = (elapsed - closeDur - holdDur) / openDur;
      return 1 - (1 - Math.pow(1 - t, 2.2));
    }

    blinkStart = -1;
    if (!doubleBlinkQueued && Math.random() < 0.22) {
      doubleBlinkQueued = true;
      nextBlinkAt = now + 220;
    } else {
      doubleBlinkQueued = false;
      nextBlinkAt = now + 2800 + Math.random() * 2000;
    }
    return 0;
  }

  let currentSmile = 0.25;
  function tickRig(now) {
    rigRaf = 0;
    if (!heroVisible || document.hidden || !tex) return;

    const blink = computeBlink(now);
    // Gentle warm halki smile breathing cycle + cursor proximity warmth
    const wave = 0.5 + 0.5 * Math.sin(now * 0.00105 - 0.8);
    const targetSmile = clamp(0.28 + wave * 0.64 + hoverBoost * 0.25, 0, 1);
    currentSmile += (targetSmile - currentSmile) * 0.06;

    drawFrame(blink, currentSmile);
    scheduleRig();
  }

  function scheduleRig() {
    if (!rigRaf && heroVisible && !document.hidden && tex) {
      rigRaf = requestAnimationFrame(tickRig);
    }
  }

  if (homeSection) {
    const heroVisObs = new IntersectionObserver((entries) => {
      heroVisible = entries[0].isIntersecting;
      if (heroVisible) {
        nextBlinkAt = performance.now() + 650;
        scheduleRig();
      }
    }, { threshold: 0.05 });
    heroVisObs.observe(homeSection);

    homeSection.addEventListener('pointermove', (e) => {
      const rect = homeSection.getBoundingClientRect();
      const dx = Math.abs(e.clientX / rect.width - 0.5);
      hoverBoost = clamp(1 - dx * 2.2, 0, 1);
    }, { passive: true });
    homeSection.addEventListener('pointerleave', () => { hoverBoost = 0; });
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && heroVisible) scheduleRig();
  });

  if (heroPortrait.complete && heroPortrait.naturalWidth > 0) {
    uploadAndStart();
  } else {
    heroPortrait.addEventListener('load', uploadAndStart, { once: true });
  }
}

initHeroExpressionRig();

// ===== 04 · 3D CURVED COVERFLOW SETUP =====
const cfTrack = document.getElementById('coverflowTrack');
const coverflowIntro = document.getElementById('coverflowIntro');
const wfIndex = document.getElementById('wfIndex');
const wfCat = document.getElementById('wfCat');
const wfTitle = document.getElementById('wfTitle');
const wfDesc = document.getElementById('wfDesc');
const wfGithub = document.getElementById('wfGithub');
const wfLive = document.getElementById('wfLive');
let cfFloat = 0;
let cfTarget = 0;
let cfManualMode = false;

if (cfTrack) {
  PROJECTS.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'cf-card';
    card.innerHTML = `<img src="${p.img}" alt="${p.title}" loading="lazy">`;
    card.addEventListener('click', () => {
      const nearest = Math.round(cfFloat);
      if (nearest === i) {
        const dest = p.live || p.github;
        if (dest && dest.startsWith('#')) {
          document.querySelector(dest)?.scrollIntoView({ behavior: 'smooth' });
        } else if (dest) {
          window.open(dest, '_blank', 'noopener');
        }
      } else {
        jumpToWorkProject(i);
      }
    });
    cfTrack.appendChild(card);
  });
}

function renderCoverflowContinuous(pos) {
  if (!cfTrack) return;
  const cards = cfTrack.querySelectorAll('.cf-card');
  const spread = window.innerWidth < 780 ? 200 : 350;

  cards.forEach((card, i) => {
    const offset = i - pos;
    const abs = Math.abs(offset);
    const tx = offset * spread;
    const tz = -abs * 185;
    const rotY = clamp(-offset * 24, -36, 36);
    const scale = Math.max(0.7, 1 - abs * 0.14);
    const opacity = abs > 2.3 ? 0 : Math.max(0.28, 1 - abs * 0.32);

    card.style.transform = `translate(-50%, -50%) translate3d(${tx}px, 0, ${tz}px) rotateY(${rotY}deg) scale(${scale})`;
    card.style.zIndex = String(20 - Math.round(abs));
    card.style.opacity = String(opacity);
  });

  const activeIdx = clamp(Math.round(pos), 0, PROJECTS.length - 1);
  const p = PROJECTS[activeIdx];
  if (wfIndex) wfIndex.textContent = p.num;
  if (wfCat) wfCat.textContent = p.cat;
  if (wfTitle) wfTitle.textContent = p.title;
  if (wfDesc) wfDesc.textContent = p.desc;
  if (wfGithub) {
    if (p.github) {
      wfGithub.style.display = 'inline-flex';
      wfGithub.href = p.github;
    } else {
      wfGithub.style.display = 'none';
    }
  }
  if (wfLive) {
    if (p.live) {
      wfLive.style.display = 'inline-flex';
      wfLive.href = p.live;
      wfLive.textContent = p.liveLabel;
      if (p.live.startsWith('#')) {
        wfLive.removeAttribute('target');
        wfLive.removeAttribute('rel');
      } else {
        wfLive.target = '_blank';
        wfLive.rel = 'noopener';
      }
    } else {
      wfLive.style.display = 'none';
    }
  }
}

function jumpToWorkProject(idx) {
  const workSec = document.getElementById('work');
  if (isDesktop() && workSec) {
    const scrollable = workSec.offsetHeight - window.innerHeight;
    const targetP = lerp(0.14, 0.92, idx / Math.max(1, PROJECTS.length - 1));
    window.scrollTo({ top: workSec.offsetTop + scrollable * targetP, behavior: 'smooth' });
  } else {
    cfManualMode = true;
    cfTarget = idx;
    scheduleCoverflowTick();
  }
}

document.getElementById('cfPrev')?.addEventListener('click', () => {
  const cur = Math.round(cfFloat);
  jumpToWorkProject((cur - 1 + PROJECTS.length) % PROJECTS.length);
});
document.getElementById('cfNext')?.addEventListener('click', () => {
  const cur = Math.round(cfFloat);
  jumpToWorkProject((cur + 1) % PROJECTS.length);
});
renderCoverflowContinuous(0);

// ===== 05 · SPLIT-SCREEN PROJECT VIEWER =====
const spNum = document.getElementById('spNum');
const spTitle = document.getElementById('spTitle');
const spTagline = document.getElementById('spTagline');
const spProblem = document.getElementById('spProblem');
const spPills = document.getElementById('spPills');
const spGithub = document.getElementById('spGithub');
const spLive = document.getElementById('spLive');
const spImg = document.getElementById('spImg');
const spContent = document.getElementById('spContent');
const spFrame = document.getElementById('spFrame');
const spTabs = document.querySelectorAll('#spTabs button');
let activeSplitIdx = 0;

function setSplitProject(idx, animate = true) {
  if (idx === activeSplitIdx && animate) return;
  const p = PROJECTS[idx];
  if (!p) return;
  activeSplitIdx = idx;
  spTabs.forEach((b, bi) => b.classList.toggle('active', bi === idx));

  const apply = () => {
    if (spNum) spNum.textContent = `${p.num} · ${p.cat}`;
    if (spTitle) spTitle.textContent = p.title;
    if (spTagline) spTagline.textContent = p.tagline;
    if (spProblem) spProblem.textContent = p.problem;
    if (spPills) spPills.innerHTML = p.pills.map((t) => `<span>${t}</span>`).join('');
    if (spGithub) {
      if (p.github) {
        spGithub.style.display = 'inline-block';
        spGithub.href = p.github;
      } else {
        spGithub.style.display = 'none';
      }
    }
    if (spLive) {
      if (p.live) {
        spLive.style.display = 'inline-block';
        spLive.href = p.live;
        spLive.textContent = p.liveLabel;
        if (p.live.startsWith('#')) {
          spLive.removeAttribute('target');
          spLive.removeAttribute('rel');
        } else {
          spLive.target = '_blank';
          spLive.rel = 'noopener';
        }
      } else {
        spLive.style.display = 'none';
      }
    }
    if (spImg) {
      spImg.src = p.img;
      spImg.alt = p.title;
    }
  };

  if (!animate) {
    apply();
    return;
  }

  spContent?.classList.add('switching');
  spFrame?.classList.add('switching');
  setTimeout(() => {
    apply();
    spContent?.classList.remove('switching');
    spFrame?.classList.remove('switching');
  }, 160);
}

spTabs.forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = Number(btn.dataset.idx);
    const splitSec = document.getElementById('projects');
    if (isDesktop() && splitSec) {
      const scrollable = splitSec.offsetHeight - window.innerHeight;
      const targetP = (idx + 0.3) / PROJECTS.length;
      window.scrollTo({ top: splitSec.offsetTop + scrollable * targetP, behavior: 'smooth' });
    } else {
      setSplitProject(idx, true);
    }
  });
});

// ===== 02, 03, 04, 05 · UNIFIED SCROLL-SCRUB CHOREOGRAPHY =====
const impactSec = document.getElementById('impact');
const impactBlueWash = document.getElementById('impactBlueWash');
const blueArch = document.getElementById('blueArch');
const statsLeft = document.getElementById('statsLeft');
const statsRight = document.getElementById('statsRight');

const aboutSec = document.getElementById('about');
const aboutPortal = document.getElementById('aboutPortal');
const workSec = document.getElementById('work');
const splitSec = document.getElementById('projects');

let cfTickRaf = 0;
function scheduleCoverflowTick() {
  if (!cfTickRaf && Math.abs(cfTarget - cfFloat) > 0.001) {
    cfTickRaf = requestAnimationFrame(tickSmooth);
  }
}

function updateScrollChoreography() {
  const vh = window.innerHeight || 900;
  const h = document.documentElement;
  const scrollTop = h.scrollTop;
  const maxScroll = Math.max(1, h.scrollHeight - h.clientHeight);

  // Batch DOM reads first to avoid layout thrashing
  let onLight = false;
  if (navbar) {
    const probeY = 72;
    for (const id of lightSections) {
      const sec = document.getElementById(id);
      if (!sec) continue;
      const r = sec.getBoundingClientRect();
      if (r.top <= probeY && r.bottom > probeY) {
        if (id === 'about' && isDesktop()) {
          const p = clamp(-r.top / Math.max(1, r.height - vh), 0, 1);
          if (p > 0.2 && p < 0.8) onLight = true;
        } else {
          onLight = true;
        }
        break;
      }
    }
  }

  const desktopActive = isDesktop() && !prefersReducedMotion;
  const impactRect = desktopActive && impactSec ? impactSec.getBoundingClientRect() : null;
  const aboutRect = desktopActive && aboutSec ? aboutSec.getBoundingClientRect() : null;
  const workRect = desktopActive && workSec ? workSec.getBoundingClientRect() : null;
  const splitRect = desktopActive && splitSec ? splitSec.getBoundingClientRect() : null;

  // Batch DOM writes
  if (bar) {
    bar.style.width = `${(scrollTop / maxScroll) * 100}%`;
  }
  if (navbar) {
    navbar.classList.toggle('light-nav', onLight);
  }
  if (!desktopActive) return;

  if (impactRect && impactRect.bottom > -vh && impactRect.top < vh * 1.5 && blueArch && statsLeft && statsRight) {
    const p = clamp(-impactRect.top / Math.max(1, impactRect.height - vh), 0, 1);
    const shrinkP = clamp(p / 0.6, 0, 1);
    const ease = 1 - Math.pow(1 - shrinkP, 3);
    blueArch.style.transform = `scale(${lerp(1.18, 1.0, ease)})`;

    if (impactBlueWash) {
      impactBlueWash.style.opacity = String(clamp(1 - shrinkP * 1.45, 0, 1));
    }

    const statP = clamp((p - 0.22) / 0.42, 0, 1);
    statsLeft.style.opacity = String(statP);
    statsLeft.style.transform = `translate3d(${lerp(40, 0, statP)}px, 0, 0)`;
    statsRight.style.opacity = String(statP);
    statsRight.style.transform = `translate3d(${lerp(-40, 0, statP)}px, 0, 0)`;
  }

  if (aboutRect && aboutRect.bottom > -vh && aboutRect.top < vh * 1.5 && aboutPortal) {
    const p = clamp(-aboutRect.top / Math.max(1, aboutRect.height - vh), 0, 1);
    let topInset = 0;
    let sideInset = 0;
    let radius = '0px';

    if (p < 0.42) {
      const t = clamp(p / 0.42, 0, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      topInset = lerp(8, 0, ease);
      sideInset = lerp(22, 0, ease);
      const topR = Math.round(lerp(180, 0, ease));
      const botR = Math.round(lerp(18, 0, ease));
      radius = `${topR}px ${topR}px ${botR}px ${botR}px`;
    } else if (p > 0.68) {
      const t = clamp((p - 0.68) / 0.32, 0, 1);
      const ease = t * t;
      topInset = lerp(0, 10, ease);
      sideInset = lerp(0, 24, ease);
      const rPx = Math.round(lerp(0, 26, ease));
      radius = `${rPx}px`;
    }

    aboutPortal.style.clipPath = `inset(${topInset}% ${sideInset}% ${topInset}% ${sideInset}% round ${radius})`;
  }

  if (workRect && workRect.bottom > -vh && workRect.top < vh * 1.5) {
    const p = clamp(-workRect.top / Math.max(1, workRect.height - vh), 0, 1);
    if (coverflowIntro) {
      coverflowIntro.style.opacity = p < 0.1 ? String(clamp(1 - p / 0.1, 0, 1)) : '0';
    }
    const flowP = clamp((p - 0.1) / 0.85, 0, 1);
    cfTarget = flowP * (PROJECTS.length - 1);
    cfManualMode = false;
    scheduleCoverflowTick();
  }

  if (splitRect && splitRect.top <= 0 && splitRect.bottom >= vh * 0.4) {
    const p = clamp(-splitRect.top / Math.max(1, splitRect.height - vh), 0, 0.999);
    const targetIdx = Math.min(PROJECTS.length - 1, Math.floor(p * PROJECTS.length));
    if (targetIdx !== activeSplitIdx) {
      setSplitProject(targetIdx, true);
    }
  }
}

function tickSmooth() {
  cfTickRaf = 0;
  cfFloat += (cfTarget - cfFloat) * 0.18;
  if (Math.abs(cfTarget - cfFloat) > 0.001) {
    renderCoverflowContinuous(cfFloat);
    cfTickRaf = requestAnimationFrame(tickSmooth);
  } else {
    cfFloat = cfTarget;
    renderCoverflowContinuous(cfFloat);
  }
}

let scrollRafPending = false;
window.addEventListener('scroll', () => {
  if (!scrollRafPending) {
    scrollRafPending = true;
    requestAnimationFrame(() => {
      scrollRafPending = false;
      updateScrollChoreography();
    });
  }
}, { passive: true });
window.addEventListener('resize', () => {
  updateScrollChoreography();
  renderCoverflowContinuous(cfFloat);
}, { passive: true });
updateScrollChoreography();

// Pre-decode project images quietly after initial paint for zero-lag switching
window.addEventListener('load', () => {
  const preloadIdle = window.requestIdleCallback || ((cb) => setTimeout(cb, 250));
  preloadIdle(() => {
    PROJECTS.forEach((p) => {
      const pre = new Image();
      pre.src = p.img;
    });
  });
});

// ===== 06 · INTERACTIVE PHYSICS BUBBLES WITH RISING WAVE =====
const physicsBox = document.getElementById('physicsBox');
const physicsWave = document.getElementById('physicsWave');
let bubbles = [];
let physicsStarted = false;
let physicsVisible = false;
let physicsRaf = 0;
let draggedBubble = null;
let dragOffsetX = 0;
let dragOffsetY = 0;
let lastPointerX = 0;
let lastPointerY = 0;

function wakePhysics() {
  if (!physicsRaf && physicsStarted && physicsVisible) {
    physicsRaf = requestAnimationFrame(stepPhysics);
  }
}

function initBubbles() {
  if (!physicsBox) return;
  physicsBox.querySelectorAll('.skill-bubble').forEach((n) => n.remove());
  const w = physicsBox.clientWidth || 900;
  const scaleFactor = w < 640 ? 0.72 : 1;

  if (physicsWave) {
    physicsWave.classList.remove('risen');
    setTimeout(() => physicsWave.classList.add('risen'), 240);
  }

  bubbles = SKILLS.map((s, idx) => {
    const d = Math.round(s.size * scaleFactor);
    const r = d / 2;
    const cols = Math.max(4, Math.floor((w - 60) / 135));
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = Math.max(r + 16, Math.min(w - r - 16, 70 + col * ((w - 140) / Math.max(1, cols - 1)) + (Math.random() - 0.5) * 24));
    const y = 20 + row * 72 + Math.random() * 14;

    const el = document.createElement('div');
    el.className = `skill-bubble ${s.tone}`;
    el.style.width = `${d}px`;
    el.style.height = `${d}px`;
    el.textContent = s.label;

    const obj = { el, x, y, vx: (Math.random() - 0.5) * 2.4, vy: 0, r };

    el.addEventListener('pointerdown', (e) => {
      draggedBubble = obj;
      const boxRect = physicsBox.getBoundingClientRect();
      const px = e.clientX - boxRect.left;
      const py = e.clientY - boxRect.top;
      dragOffsetX = obj.x - px;
      dragOffsetY = obj.y - py;
      lastPointerX = px;
      lastPointerY = py;
      obj.vx = 0;
      obj.vy = 0;
      el.setPointerCapture(e.pointerId);
      wakePhysics();
    });

    physicsBox.appendChild(el);
    return obj;
  });
  wakePhysics();
}

if (physicsBox) {
  physicsBox.addEventListener('pointermove', (e) => {
    if (!draggedBubble) return;
    const boxRect = physicsBox.getBoundingClientRect();
    const px = e.clientX - boxRect.left;
    const py = e.clientY - boxRect.top;
    draggedBubble.vx = (px - lastPointerX) * 0.55;
    draggedBubble.vy = (py - lastPointerY) * 0.55;
    draggedBubble.x = px + dragOffsetX;
    draggedBubble.y = py + dragOffsetY;
    lastPointerX = px;
    lastPointerY = py;
    wakePhysics();
  });

  const releaseBubble = () => { draggedBubble = null; wakePhysics(); };
  physicsBox.addEventListener('pointerup', releaseBubble);
  physicsBox.addEventListener('pointercancel', releaseBubble);
}

function stepPhysics() {
  physicsRaf = 0;
  if (!physicsBox || !physicsStarted || !physicsVisible) return;

  const w = physicsBox.clientWidth;
  const h = physicsBox.clientHeight;
  const gravity = 0.44;
  const bounce = 0.54;
  let totalMotion = draggedBubble ? 1 : 0;

  for (let i = 0; i < bubbles.length; i++) {
    const b = bubbles[i];
    if (b === draggedBubble) continue;

    b.vy += gravity;
    b.vx *= 0.992;
    b.x += b.vx;
    b.y += b.vy;

    const normX = (b.x / Math.max(1, w)) - 0.5;
    const floorY = h - 122 + (normX * normX) * 145;

    if (b.y + b.r > floorY) {
      b.y = floorY - b.r;
      b.vy *= -bounce;
      if (Math.abs(b.vy) < 0.7) b.vy = 0;
      b.vx *= 0.92;
    }
    if (b.x - b.r < 6) {
      b.x = 6 + b.r;
      b.vx *= -0.7;
    } else if (b.x + b.r > w - 6) {
      b.x = w - 6 - b.r;
      b.vx *= -0.7;
    }
    totalMotion += Math.abs(b.vx) + Math.abs(b.vy);
  }

  for (let i = 0; i < bubbles.length; i++) {
    for (let j = i + 1; j < bubbles.length; j++) {
      const a = bubbles[i];
      const b = bubbles[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy) || 0.01;
      const minDist = a.r + b.r + 3;
      if (dist < minDist) {
        const overlap = (minDist - dist) * 0.5;
        const nx = dx / dist;
        const ny = dy / dist;
        if (a !== draggedBubble) { a.x -= nx * overlap; a.y -= ny * overlap; }
        if (b !== draggedBubble) { b.x += nx * overlap; b.y += ny * overlap; }
        const dvx = b.vx - a.vx;
        const dvy = b.vy - a.vy;
        const rel = dvx * nx + dvy * ny;
        if (rel < 0) {
          const imp = rel * 0.72;
          if (a !== draggedBubble) { a.vx += imp * nx; a.vy += imp * ny; }
          if (b !== draggedBubble) { b.vx -= imp * nx; b.vy -= imp * ny; }
        }
        if (overlap > 0.25) totalMotion += overlap;
      }
    }
  }

  bubbles.forEach((b) => {
    b.el.style.transform = `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0)`;
  });

  if (totalMotion > 0.35) {
    physicsRaf = requestAnimationFrame(stepPhysics);
  }
}

if (physicsBox) {
  const skillsObs = new IntersectionObserver((entries) => {
    physicsVisible = entries[0].isIntersecting;
    if (physicsVisible) {
      if (!physicsStarted) {
        physicsStarted = true;
        initBubbles();
      } else {
        wakePhysics();
      }
    }
  }, { threshold: 0.1 });
  skillsObs.observe(physicsBox);
}

document.getElementById('resetBubbles')?.addEventListener('click', () => {
  physicsStarted = true;
  physicsVisible = true;
  initBubbles();
});

// ===== 07 · ROTATING ORBITAL JOURNEY DIAL =====
const orbitalDial = document.getElementById('orbitalDial');
const orbitalArm = document.getElementById('orbitalArm');
const dialYear = document.getElementById('dialYear');
const dialStep = document.getElementById('dialStep');
const journeyCard = document.getElementById('journeyCard');
const jcMeta = document.getElementById('jcMeta');
const jcTitle = document.getElementById('jcTitle');
const jcDesc = document.getElementById('jcDesc');
const jcCertWrap = document.getElementById('jcCertWrap');
const dialAngles = [-68, -4, 60, 140, 218];
let activeMilestone = 0;

if (orbitalDial) {
  const radius = orbitalDial.clientWidth < 310 ? 117 : 142;
  const cx = (orbitalDial.clientWidth || 340) / 2;
  const cy = (orbitalDial.clientHeight || 340) / 2;

  MILESTONES.forEach((m, i) => {
    const rad = (dialAngles[i] * Math.PI) / 180;
    const node = document.createElement('button');
    node.type = 'button';
    node.className = 'orbit-node';
    node.style.left = `${cx + Math.cos(rad) * radius}px`;
    node.style.top = `${cy + Math.sin(rad) * radius}px`;
    node.innerHTML = `<i></i><span>${m.label}</span>`;
    node.addEventListener('click', () => {
      activeMilestone = i;
      renderMilestone(true);
    });
    orbitalDial.appendChild(node);
  });
}

function renderMilestone(animate = false) {
  const m = MILESTONES[activeMilestone];
  if (orbitalArm) {
    orbitalArm.style.transform = `translateY(-50%) rotate(${dialAngles[activeMilestone]}deg)`;
  }
  if (dialYear) dialYear.textContent = m.year;
  if (dialStep) dialStep.textContent = `0${activeMilestone + 1} / 0${MILESTONES.length}`;

  document.querySelectorAll('.orbit-node').forEach((n, idx) => {
    n.classList.toggle('active', idx === activeMilestone);
  });

  const applyCard = () => {
    if (jcMeta) jcMeta.textContent = m.meta;
    if (jcTitle) jcTitle.textContent = m.title;
    if (jcDesc) jcDesc.textContent = m.desc;
    if (jcCertWrap) jcCertWrap.style.display = m.showCert ? 'grid' : 'none';
  };

  if (!animate || !journeyCard) {
    applyCard();
    return;
  }

  journeyCard.classList.add('switching');
  setTimeout(() => {
    applyCard();
    journeyCard.classList.remove('switching');
  }, 150);
}

document.getElementById('dialPrev')?.addEventListener('click', () => {
  activeMilestone = (activeMilestone - 1 + MILESTONES.length) % MILESTONES.length;
  renderMilestone(true);
});
document.getElementById('dialNext')?.addEventListener('click', () => {
  activeMilestone = (activeMilestone + 1) % MILESTONES.length;
  renderMilestone(true);
});
renderMilestone(false);

// ===== 08 · PROOF COUNTER ROLL-UP & CATEGORY TABS =====
const proofCount = document.getElementById('proofCount');
const proofSubLabel = document.getElementById('proofSubLabel');
const proofBarFill = document.getElementById('proofBarFill');
const proofTabs = document.querySelectorAll('#proofTabs button');
const proofItems = document.querySelectorAll('#proofList li');

const PROOF_META = {
  all: { count: 7, label: 'verified projects & credentials', pct: 100 },
  cert: { count: 1, label: 'verified CodeAlpha internship credential', pct: 22 },
  web: { count: 3, label: 'live deployed web applications', pct: 50 },
  python: { count: 3, label: 'Python, AI & hackathon tools', pct: 50 },
};

function animateCount(target) {
  if (!proofCount) return;
  const start = Number(proofCount.textContent) || 0;
  const startTime = performance.now();
  const dur = 480;
  const step = (now) => {
    const t = clamp((now - startTime) / dur, 0, 1);
    const val = Math.round(lerp(start, target, 1 - Math.pow(1 - t, 3)));
    proofCount.textContent = String(val);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

proofTabs.forEach((btn) => {
  btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    proofTabs.forEach((b) => b.classList.toggle('active', b === btn));
    proofItems.forEach((li) => {
      li.classList.toggle('hidden', f !== 'all' && li.dataset.cat !== f);
    });
    const meta = PROOF_META[f] || PROOF_META.all;
    animateCount(meta.count);
    if (proofSubLabel) proofSubLabel.textContent = meta.label;
    if (proofBarFill) proofBarFill.style.width = `${meta.pct}%`;
  });
});

const proofStage = document.getElementById('proof');
let proofCounted = false;
if (proofStage && proofCount) {
  const proofObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !proofCounted) {
      proofCounted = true;
      proofCount.textContent = '0';
      animateCount(7);
    }
  }, { threshold: 0.25 });
  proofObs.observe(proofStage);
}

// ===== PRE-DRAFTED EMAIL CONTACT SYNC & COPY =====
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

// ===== CONTINUOUS AUTOPLAY BGM (NO BUTTON) =====
const bgm = document.getElementById('bgm');

if (bgm) {
  bgm.volume = 0.55;
  bgm.loop = true;

  const unlockEvents = ['pointerdown', 'touchstart', 'click', 'keydown'];
  const cleanupUnlock = () => {
    unlockEvents.forEach((ev) => window.removeEventListener(ev, tryPlayBgm, true));
  };

  const tryPlayBgm = () => {
    if (!bgm.paused) {
      cleanupUnlock();
      return;
    }
    const p = bgm.play();
    if (p && typeof p.then === 'function') {
      p.then(cleanupUnlock).catch(() => {});
    }
  };

  tryPlayBgm();
  window.addEventListener('load', tryPlayBgm);
  bgm.addEventListener('ended', () => { bgm.currentTime = 0; bgm.play().catch(() => {}); });
  unlockEvents.forEach((ev) => window.addEventListener(ev, tryPlayBgm, { capture: true, passive: true }));
}
