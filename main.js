/* ============================================================
   Adithyan — portfolio
   A particle bust becomes a 3D cloud of project tiles on scroll.
   ============================================================ */

(() => {
  "use strict";

  /* ----------------------------------------------------------
     Config
     ---------------------------------------------------------- */

  const SITE = {
    name: "Adithyan",
    role: "Designer & Developer",
    currently: "Independent",
    location: "Kerala, India",
    email: "hello@adithyan.com",
    availability: "Open for select projects",
    intro:
      "I design and build brands, interfaces and websites for founders and small teams. Scroll to fly through the work.",
    socials: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Dribbble", href: "https://dribbble.com" },
      { label: "X", href: "https://x.com" },
    ],
  };

  const PROJECTS = [
    { id: "mark-os", title: "Mark OS", category: "AI platform", year: "2026", blurb: "Brand, product and site for an AI platform that checks marketing before it ships. A mark that reads as a stamp of approval.", shape: "arcs", bg: "#0a1030", c1: "#1b2ea8", c2: "#6d8cff", ink: "#eef2ff" },
    { id: "brrr", title: "Brrr", category: "Gallery site", year: "2025", blurb: "The mark for a daily gallery of the best brand work online. The letters and the shape of the sound became the entire identity.", shape: "type", bg: "#0b0b0d", c1: "#141418", c2: "#2a2a36", ink: "#ffffff" },
    { id: "3sixty", title: "3Sixty", category: "Motion identity", year: "2025", blurb: "A motion-first identity for a production studio. One rotation, three states, endless ways to enter and leave a frame.", shape: "rings", bg: "#0a0a0c", c1: "#101014", c2: "#22222a", ink: "#f2f2f2" },
    { id: "northwind", title: "Northwind", category: "Fintech product", year: "2024", blurb: "A treasury product for operators tired of spreadsheets. Calm dashboards, honest numbers, and a brand that behaves like infrastructure.", shape: "bars", bg: "#04170f", c1: "#0b3d24", c2: "#1f9e63", ink: "#eafff4" },
    { id: "fold", title: "Fold", category: "Architecture", year: "2024", blurb: "A portfolio for an architecture practice working in concrete and light. Type does the heavy lifting; photography does the rest.", shape: "stack", bg: "#1a1512", c1: "#3a2a20", c2: "#a8795a", ink: "#fff6ee" },
    { id: "halcyon", title: "Halcyon", category: "Wellness app", year: "2024", blurb: "A sleep and recovery app that avoids the usual pastel clichés. Warm, quiet, deliberately slow — the interface winds down with you.", shape: "blob", bg: "#efe6d8", c1: "#f3e9d9", c2: "#d8c3a5", ink: "#241c14" },
    { id: "vantage", title: "Vantage", category: "Analytics", year: "2023", blurb: "An analytics layer for product teams. Dense data made legible through hierarchy and restraint.", shape: "grid", bg: "#120b22", c1: "#2a1250", c2: "#8b5cf6", ink: "#f3ecff" },
    { id: "atlas", title: "Atlas", category: "Logistics", year: "2023", blurb: "Freight, but human. A logistics platform rebuilt around the dispatcher's day, from the first call to the last mile.", shape: "wave", bg: "#1d0d05", c1: "#5a2408", c2: "#f2762b", ink: "#fff1e6" },
    { id: "monolith", title: "Monolith", category: "Record label", year: "2023", blurb: "Identity and sleeve system for an independent label. One slab, one grid, and a rule every release breaks exactly once.", shape: "type", bg: "#140505", c1: "#2a0808", c2: "#b3202a", ink: "#ffeaea" },
    { id: "field-notes", title: "Field Notes", category: "Editorial", year: "2022", blurb: "An editorial platform for long-form writing about places. Reading-first, ad-free, built to be printed without falling apart.", shape: "grid", bg: "#f2efe6", c1: "#f7f4eb", c2: "#ddd7c5", ink: "#15140f" },
    { id: "kite", title: "Kite", category: "Mobile banking", year: "2022", blurb: "A banking app for freelancers who get paid in six currencies. Everything about it reduces the number of decisions.", shape: "blob", bg: "#04181a", c1: "#0a3f3a", c2: "#37e0b0", ink: "#e6fffa" },
    { id: "aperture", title: "Aperture", category: "Camera hardware", year: "2021", blurb: "Brand and packaging for a small-batch camera maker. Graphite, glass, and a spec sheet that reads like a lens diagram.", shape: "rings", bg: "#0c0c0e", c1: "#1a1a1e", c2: "#4a4a52", ink: "#f0f0f2" },
  ];

  /* ----------------------------------------------------------
     Helpers + text
     ---------------------------------------------------------- */

  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0 || 1), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const rnd = (a, b) => a + Math.random() * (b - a);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ASCII_RAMP = " .,:;-~=+*!?#%@08&$";
  const ASCII_RAMP_LEN = ASCII_RAMP.length;

  const values = {
    initials: SITE.name[0],
    fullName: SITE.name,
    currently: SITE.currently,
    location: SITE.location,
    availability: SITE.availability,
    email: SITE.email,
    intro: SITE.intro,
  };
  document.querySelectorAll("[data-site]").forEach((el) => {
    const key = el.dataset.site;
    if (key !== "emailLink" && values[key] != null) el.textContent = values[key];
  });
  document.querySelector('[data-site="emailLink"]').href = "mailto:" + SITE.email;
  document.getElementById("heroName").textContent = SITE.name;
  document.title = `${SITE.name} — ${SITE.role}`;
  document.getElementById("year").textContent = new Date().getFullYear();

  const socials = document.getElementById("socials");
  SITE.socials.forEach((s) => {
    const a = document.createElement("a");
    a.href = s.href;
    a.textContent = s.label;
    a.target = "_blank";
    a.rel = "noopener";
    socials.appendChild(a);
  });

  function tick() {
    const t = new Date().toLocaleTimeString([], {
      hour: "2-digit", minute: "2-digit", hour12: false,
    });
    document.querySelectorAll(".clock").forEach((el) => (el.textContent = t));
  }
  tick();
  setInterval(tick, 15000);

  const heroName = document.getElementById("heroName");
  const heroMeta = document.querySelector(".hero__meta");

  function fitName() {
    const parent = heroName.parentElement;
    const cs = getComputedStyle(parent);
    const avail = parent.clientWidth - parseFloat(cs.paddingLeft || 0) - parseFloat(cs.paddingRight || 0);
    if (avail <= 0) return;
    heroName.style.fontSize = "100px";
    const r = document.createRange();
    r.selectNodeContents(heroName);
    const w = r.getBoundingClientRect().width;
    if (!w) return;
    heroName.style.fontSize = Math.min(((avail - 14) / w) * 100, innerHeight * 0.42).toFixed(2) + "px";
  }

  /* ----------------------------------------------------------
     Project thumbnails (procedural, no external assets)
     ---------------------------------------------------------- */

  const SPRITE = 512;

  function spaced(g, text, x, y, s) {
    let cx = x;
    for (const ch of text) {
      g.fillText(ch, cx, y);
      cx += g.measureText(ch).width + s;
    }
  }

  function drawShape(g, p, S) {
    switch (p.shape) {
      case "arcs":
        g.lineWidth = S * 0.026;
        for (let i = 0; i < 8; i++) {
          g.beginPath();
          g.arc(S * 0.5, S, S * (0.13 + i * 0.065), Math.PI * 1.05, Math.PI * 1.95);
          g.stroke();
        }
        break;
      case "bars":
        for (let i = 0; i < 10; i++) {
          const bh = S * (0.1 + (((i * 37) % 100) / 100) * 0.46);
          const bw = S / 19;
          g.globalAlpha = 0.35 + (((i * 53) % 100) / 100) * 0.6;
          g.fillRect(S / 11 * (i + 0.5) - bw / 2, S * 0.78 - bh, bw, bh);
        }
        break;
      case "grid":
        for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
          g.globalAlpha = 0.35 + ((x + y) % 5) * 0.13;
          g.beginPath();
          g.arc(S * 0.11 + x * S * 0.111, S * 0.13 + y * S * 0.111,
            Math.max(1.4, S * 0.011 * (1 + Math.sin(x * 0.8 + y * 0.55) * 0.55)), 0, TAU);
          g.fill();
        }
        break;
      case "rings":
        for (let i = 0; i < 6; i++) {
          g.lineWidth = S * 0.0105;
          g.globalAlpha = 0.85 - i * 0.1;
          g.beginPath();
          g.arc(S * 0.5, S * 0.44, S * (0.09 + i * 0.076), 0, TAU);
          g.stroke();
        }
        break;
      case "blob":
        for (let i = 0; i < 5; i++) {
          g.globalAlpha = 0.22 + i * 0.13;
          g.beginPath();
          g.ellipse(S * (0.28 + i * 0.105), S * (0.52 + Math.sin(i * 1.1) * 0.1),
            S * 0.3, S * 0.19, i * 0.35, 0, TAU);
          g.fill();
        }
        break;
      case "wave":
        g.lineWidth = S * 0.011;
        for (let i = 0; i < 11; i++) {
          const y0 = S * (0.12 + i * 0.072);
          g.globalAlpha = 0.35 + (i / 11) * 0.6;
          g.beginPath();
          for (let x = 0; x <= S; x += 6) {
            const y = y0 + Math.sin((x / S) * TAU * 1.1 + i * 0.55) * S * 0.032;
            x === 0 ? g.moveTo(x, y) : g.lineTo(x, y);
          }
          g.stroke();
        }
        break;
      case "stack":
        for (let i = 0; i < 4; i++) {
          g.globalAlpha = 0.28 + i * 0.16;
          g.save();
          g.translate(S * 0.5, S * 0.47);
          g.rotate(i * 0.13 - 0.2);
          g.fillRect(-S * 0.21, -S * 0.095, S * 0.42, S * 0.19);
          g.restore();
        }
        break;
      default:
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.font = `italic ${Math.round(S * 0.6)}px "Instrument Serif", Georgia, serif`;
        g.fillText(p.title[0], S * 0.5, S * 0.44);
    }
  }

  function buildSprite(p) {
    const S = SPRITE;
    const c = document.createElement("canvas");
    c.width = c.height = S;
    const g = c.getContext("2d");
    g.fillStyle = p.bg;
    g.fillRect(0, 0, S, S);
    const lg = g.createLinearGradient(0, 0, S, S);
    lg.addColorStop(0, p.c1);
    lg.addColorStop(1, p.c2);
    g.fillStyle = lg;
    g.fillRect(0, 0, S, S);

    g.save();
    g.globalAlpha = 0.9;
    g.fillStyle = p.ink;
    g.strokeStyle = p.ink;
    g.lineCap = "butt";
    drawShape(g, p, S);
    g.restore();

    g.save();
    g.fillStyle = p.ink;
    g.globalAlpha = 0.95;
    g.textBaseline = "alphabetic";
    g.textAlign = "left";
    g.font = `500 ${Math.round(S * 0.042)}px Inter, Helvetica, Arial, sans-serif`;
    spaced(g, p.title.toUpperCase(), S * 0.068, S * 0.925, S * 0.006);
    g.restore();

    const vg = g.createRadialGradient(S * 0.5, S * 0.45, S * 0.08, S * 0.5, S * 0.5, S * 0.78);
    vg.addColorStop(0, "rgba(0,0,0,0)");
    vg.addColorStop(1, "rgba(0,0,0,0.55)");
    g.fillStyle = vg;
    g.fillRect(0, 0, S, S);

    const sm = document.createElement("canvas");
    sm.width = sm.height = 96;
    sm.getContext("2d").drawImage(c, 0, 0, 96, 96);
    return { big: c, small: sm, url: c.toDataURL("image/jpeg", 0.86), project: p };
  }

  /* ----------------------------------------------------------
     Portrait — sample the cutout, then add shoulders
     ---------------------------------------------------------- */

  const RAMP = [
    [0.0, [96, 56, 40]],
    [0.35, [158, 88, 56]],
    [0.65, [214, 138, 94]],
    [1.0, [250, 244, 232]],
  ];

  function rampAt(t) {
    t = clamp(t, 0, 1);
    for (let i = 1; i < RAMP.length; i++) {
      if (t <= RAMP[i][0]) {
        const a = RAMP[i - 1];
        const b = RAMP[i];
        const f = (t - a[0]) / (b[0] - a[0] || 1);
        return [
          Math.round(lerp(a[1][0], b[1][0], f)),
          Math.round(lerp(a[1][1], b[1][1], f)),
          Math.round(lerp(a[1][2], b[1][2], f)),
        ];
      }
    }
    return RAMP[RAMP.length - 1][1];
  }

  function loadImage(src) {
    return new Promise((res, rej) => {
      const img = new Image();
      img.onload = () => res(img);
      img.onerror = () => rej(new Error("missing"));
      img.src = src;
    });
  }

  async function loadPortrait(sprites) {
    const sources = ["assets/portrait-full.jpg?v=2", "assets/portrait.png", "assets/portrait.jpg", "assets/portrait.webp", "portrait.png"];
    let img = null;
    for (const src of sources) {
      try {
        img = await loadImage(src);
        break;
      } catch (_) {}
    }
    if (!img) return null;

    const max = 200;
    const scale = max / Math.max(img.width, img.height);
    const w = Math.max(2, Math.round(img.width * scale));
    const h = Math.max(2, Math.round(img.height * scale));
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d", { willReadFrequently: true });
    g.drawImage(img, 0, 0, w, h);
    let data;
    try { data = g.getImageData(0, 0, w, h).data; } catch (_) { return null; }

    const total = w * h;

    /* The original asset is a cut-out with a real alpha channel. The new
       full photo is a normal JPG on a black studio backdrop, so key that
       backdrop out while keeping dark interior detail (hair, shirt). */
    let softAlpha = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] < 200) softAlpha++;
    const cutout = softAlpha > total * 0.04;

    const mask = new Uint8Array(total);
    if (cutout) {
      for (let i = 0; i < total; i++) mask[i] = data[i * 4 + 3] > 40 ? 1 : 0;
    } else {
      const DARK = 30;
      const dark = new Uint8Array(total);
      for (let i = 0; i < total; i++) {
        const j = i * 4;
        const l = 0.2126 * data[j] + 0.7152 * data[j + 1] + 0.0722 * data[j + 2];
        dark[i] = l < DARK ? 1 : 0;
      }
      const bg = new Uint8Array(total);
      const queue = new Int32Array(total);
      let qh = 0, qt = 0;
      const seed = (i) => {
        if (dark[i] && !bg[i]) { bg[i] = 1; queue[qt++] = i; }
      };
      for (let x = 0; x < w; x++) seed(x);
      for (let y = 0; y < h - 1; y++) { seed(y * w); seed(y * w + w - 1); }
      while (qh < qt) {
        const i = queue[qh++];
        const x = i % w, y = (i / w) | 0;
        if (x > 0) seed(i - 1);
        if (x < w - 1) seed(i + 1);
        if (y > 0) seed(i - w);
        if (y < h - 1) seed(i + w);
      }
      for (let i = 0; i < total; i++) mask[i] = bg[i] ? 0 : 1;
    }

    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (!mask[y * w + x]) continue;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
    if (x1 < x0) return null;

    const fullPhoto = !cutout;
    const bw = x1 - x0 + 1;
    const bh = y1 - y0 + 1;
    const cxPix = (x0 + x1) / 2;
    const cyPix = (y0 + y1) / 2;
    const unit = fullPhoto
      ? Math.min(1.85 / bh, 2.1 / bw)
      : Math.min(1.16 / bh, 1.8 / bw);
    const lift = fullPhoto ? -0.15 : 0;
    const targetPts = fullPhoto ? 15000 : 9000;
    const step = Math.max(1, Math.round(Math.sqrt((bw * bh) / targetPts)));

    const pts = [];
    for (let y = y0; y <= y1; y += step) {
      for (let x = x0; x <= x1; x += step) {
        if (!mask[y * w + x]) continue;
        const i = (y * w + x) * 4;
        const lum = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
        const t = Math.pow(clamp((lum - 0.06) / 0.88, 0, 1), 0.82);
        const idx = Math.min(ASCII_RAMP_LEN - 1, Math.max(0, Math.floor(t * (ASCII_RAMP_LEN - 1))));
        const v = Math.round(40 + t * 215);
        const pxX = (x - cxPix) * unit;
        const pxY = (cyPix - y) * unit + lift;
        let eye = 0;
        if (fullPhoto) {
          // eye positions measured relative to the photo's subject bounds
          const nx = (x - x0) / bw;
          const ny = (y - y0) / bh;
          const exL = (nx - 0.395) / 0.040, eyL = (ny - 0.345) / 0.028;
          const exR = (nx - 0.610) / 0.040, eyR = (ny - 0.345) / 0.028;
          if (exL * exL + eyL * eyL < 1) eye = 1;
          else if (exR * exR + eyR * eyR < 1) eye = 2;
        } else {
          // rough eye boxes (face-relative)
          const exL = (pxX + 0.17) / 0.12, eyL = (pxY - 0.14) / 0.07;
          const exR = (pxX - 0.17) / 0.12, eyR = (pxY - 0.14) / 0.07;
          if (exL * exL + eyL * eyL < 1) eye = 1;
          else if (exR * exR + eyR * eyR < 1) eye = 2;
        }
        pts.push({
          x: pxX + rnd(-unit * 0.08, unit * 0.08),
          y: pxY + rnd(-unit * 0.08, unit * 0.08),
          z: (t - 0.5) * 0.35 + rnd(-0.02, 0.02),
          color: `rgb(${v},${v},${Math.min(255, v + 8)})`,
          bright: 0.55 + t * 0.45,
          ch: ASCII_RAMP[idx],
          lum: t,
          eye,
        });
      }
    }

    /* The old face-only cut-out needs a synthetic shoulder slab. The full
       photo already contains the neck, shirt and shoulders. */
    if (!fullPhoto) {
      const faceBottom = (cyPix - y1) * unit;
      for (let i = 0; i < 1600; i++) {
        const t = Math.random();
        const y = faceBottom - 0.02 - t * 0.48;
        const halfW = 0.14 + 0.78 * Math.pow(t, 0.72);
        const x = rnd(-halfW, halfW);
        const z = rnd(-0.13, 0.13) * (1 - Math.abs(x) / halfW * 0.6);
        const tt = 0.12 + t * 0.1 + Math.random() * 0.08;
        const idx = Math.min(ASCII_RAMP_LEN - 1, Math.max(0, Math.floor(tt * (ASCII_RAMP_LEN - 1))));
        const v = Math.round(35 + tt * 160);
        pts.push({
          x, y, z,
          color: `rgb(${v},${v},${Math.min(255, v + 6)})`,
          bright: rnd(0.28, 0.5),
          ch: ASCII_RAMP[idx],
          lum: tt,
        });
      }
    }

    return pts;
  }

  /* ----------------------------------------------------------
     Field
     ---------------------------------------------------------- */

  const canvas = document.getElementById("field");
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, S = 1, DPR = 1, stopAt = 0;
  let tiles = [];
  let sprites = [];
  let morph = 0, spin = 0;
  let dragYaw = 0, dragPitch = 0, mouseYaw = 0, mousePitch = 0;
  let yawS = 0, pitchS = 0;
  let dragging = false, dragMoved = false, suppressClick = false;
  let start = { x: 0, y: 0 }, last = { x: 0, y: 0 };
  let introStart = 0;
  const INTRO_REVEAL = 5.0;
  const INTRO_HOLD = 1.5;
  const INTRO_ZOOM = 3.0;
  const INTRO_TOTAL = INTRO_REVEAL + INTRO_HOLD + INTRO_ZOOM;

  function resize() {
    DPR = Math.min(devicePixelRatio || 1, 2);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    S = Math.min(W, H) * 0.5;
    fitName();
    const work = document.getElementById("work");
    stopAt = work ? work.offsetTop + work.offsetHeight : H * 2;
  }

  function buildTiles(portrait) {
    tiles = [];
    const count = portrait ? portrait.length : (W < 760 ? 620 : 1000);

    if (portrait) {
      const projectCount = Math.min(190, Math.round(count * 0.035));
      const flags = new Uint8Array(count);
      let placed = 0;
      while (placed < projectCount) {
        const i = (Math.random() * count) | 0;
        if (!flags[i]) { flags[i] = 1; placed++; }
      }
      portrait.forEach((p, i) => {
        const sprite = sprites[(Math.random() * sprites.length) | 0];
        const revealAt = clamp((0.75 - p.y) / 1.5, 0, 1) * INTRO_REVEAL * 0.85 + rnd(0, 0.6);
        tiles.push({
          sprite, isProject: !!flags[i], dot: p.color, bright: p.bright,
          ch: p.ch || ASCII_RAMP[Math.floor((p.lum || 0.5) * (ASCII_RAMP_LEN - 1))],
          lum: p.lum || 0.5,
          eye: p.eye || 0,
          ax: p.x, ay: p.y, az: p.z,
          bx: rnd(-1.5, 1.5), by: rnd(-1.02, 1.02), bz: rnd(-0.62, 0.62),
          rot: rnd(0, TAU), rv: rnd(-0.0005, 0.0005),
          sz: rnd(0.08, 0.19), sizeMul: 1,
          sx: 0, sy: 0, size: 0, depth: 0, alpha: 0,
          revealAt, fall: rnd(0.4, 1.0),
        });
      });
      return;
    }

    /* fallback: abstract bust */
    for (let i = 0; i < count; i++) {
      const sprite = sprites[(Math.random() * sprites.length) | 0];
      let ax, ay, az;
      const r = Math.random();
      if (r < 0.45) {
        const th = rnd(0, TAU), ph = Math.acos(rnd(-1, 1)), rad = Math.pow(Math.random(), 0.62);
        ax = Math.sin(ph) * Math.cos(th) * 0.22 * rad;
        ay = 0.32 + Math.cos(ph) * 0.3 * rad;
        az = Math.sin(ph) * Math.sin(th) * 0.22 * rad;
      } else if (r < 0.55) {
        const a = rnd(0, TAU), rad = 0.12 * Math.sqrt(Math.random());
        ay = rnd(-0.2, 0.06);
        ax = Math.cos(a) * rad; az = Math.sin(a) * rad;
      } else {
        const t = Math.random();
        ay = -0.9 + t * 0.72;
        const hw = 0.2 + 0.82 * Math.pow(t, 0.75);
        ax = rnd(-hw, hw);
        az = rnd(-0.15, 0.15) * (1 - Math.abs(ax) / hw * 0.6);
      }
      const lum = rnd(0.25, 0.95);
      const revealAt = clamp((0.7 - ay) / 1.4, 0, 1) * INTRO_REVEAL * 0.85 + rnd(0, 0.6);
      tiles.push({
        sprite, isProject: i % 4 === 0, dot: `rgb(${Math.round(40+lum*200)},${Math.round(40+lum*200)},${Math.round(48+lum*200)})`,
        ch: ASCII_RAMP[Math.floor(lum * (ASCII_RAMP_LEN - 1))],
        lum,
        bright: rnd(0.45, 1), ax, ay, az,
        bx: rnd(-1.5, 1.5), by: rnd(-1.02, 1.02), bz: rnd(-0.62, 0.62),
        rot: rnd(0, TAU), rv: rnd(-0.0005, 0.0005),
        sz: rnd(0.08, 0.19), sizeMul: 1,
        sx: 0, sy: 0, size: 0, depth: 0, alpha: 0,
        revealAt, fall: rnd(0.4, 1.0),
      });
    }
  }

  function draw() {
    if (!W || !H) return;
    const y = scrollY || pageYOffset;
    if (y > stopAt) { ctx.clearRect(0, 0, W, H); return; }

    const target = clamp(y / (innerHeight * 0.9), 0, 1);
    morph += (target - morph) * 0.075;
    const m = smoothstep(0, 1, morph);
    const time = performance.now() * 0.001;
    if (!introStart) introStart = time;
    const introT = time - introStart;
    const introZoom = 0.92 + 0.08 * smoothstep(INTRO_REVEAL + INTRO_HOLD * 0.5, INTRO_TOTAL, introT);
    const gazeX = clamp(mouseYaw * 2.2, -0.6, 0.6);
    const gazeY = clamp(-mousePitch * 2.2, -0.4, 0.4);

    if (!reduced) spin += 0.0015;
    yawS += (dragYaw + mouseYaw - yawS) * 0.06;
    pitchS += (dragPitch + mousePitch - pitchS) * 0.06;

    /* front-facing portrait; 3D turn only for the cloud */
    const rotScale = 0.1 + 0.9 * smoothstep(0.12, 0.85, m);
    const yaw = (yawS + (reduced ? 0 : spin)) * rotScale;
    const pitch = clamp(pitchS, -0.5, 0.5) * rotScale;
    const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch), sinP = Math.sin(pitch);

    const camS = S * (1 + (introZoom - 1) * (1 - smoothstep(0, 0.45, m)));
    const focal = camS * 2.2;
    const cx = W / 2;
    const cy = H * 0.47;
    ctx.clearRect(0, 0, W, H);

    if (morph < 0.95) {
      const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, S * 1.1);
      halo.addColorStop(0, `rgba(180,190,210,${0.06 * (1 - morph)})`);
      halo.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, W, H);
    }

    const grow = smoothstep(0.15, 0.92, m);
    const dustFade = 1 - smoothstep(0.2, 0.8, m);
    const dust = camS * 0.009;

    for (let i = 0; i < tiles.length; i++) {
      const t = tiles[i];
      const nx = lerp(t.ax, t.bx, m);
      const ny = lerp(t.ay, t.by, m);
      const nz = lerp(t.az, t.bz, m);
      const x1 = nx * cosY - nz * sinY;
      const z1 = nx * sinY + nz * cosY;
      const y2 = ny * cosP - z1 * sinP;
      const z2 = ny * sinP + z1 * cosP;
      const X = x1 * camS, Y = y2 * camS, Z = z2 * camS;
      const persp = focal / (focal + Z);
      const sx = cx + X * persp;
      let sy = cy - Y * persp;

      let size, alpha;
      if (t.isProject) {
        size = lerp(dust, camS * t.sz, grow) * persp;
        alpha = lerp(1, clamp(persp * 0.95, 0.35, 1), m);
      } else {
        size = dust * (1 - smoothstep(0.15, 0.7, m)) * persp;
        alpha = dustFade * t.bright;
      }
      const rp = smoothstep(0, 1, clamp((introT - (t.revealAt || 0)) / 0.65, 0, 1));
      if (rp < 1) {
        sy -= (1 - rp) * S * 0.28 * (t.fall || 0.7);
        alpha *= rp;
      }
      if (size < 0.7 || sx < -size || sx > W + size || sy < -size || sy > H + size) {
        t.alpha = 0; t.size = 0; continue;
      }
      t.sx = sx; t.sy = sy; t.depth = Z; t.alpha = alpha; t.drawSize = size;
      t.size = t.isProject && m > 0.35 ? size : 0;
    }

    tiles.sort((a, b) => b.depth - a.depth);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const smallFont = Math.max(7, Math.round(S * 0.016));
    const bigFont = Math.max(10, Math.round(S * 0.028));
    let curFont = smallFont;
    ctx.font = `${smallFont}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;

    for (let i = 0; i < tiles.length; i++) {
      const t = tiles[i];
      if (t.alpha <= 0.01) continue;
      const size = t.drawSize;
      const asciiPhase = m < 0.55 || !t.isProject || size < 14;
      if (asciiPhase) {
        const shimmer = reduced ? 1 : 0.92 + 0.08 * Math.sin(time * 1.8 + t.ax * 8 + t.ay * 5);
        ctx.globalAlpha = t.alpha * shimmer;
        let ch = t.ch;
        let col = t.dot;
        if (t.eye && m < 0.45) {
          const lum = clamp((t.lum || 0.5) + gazeY * 0.02, 0, 1);
          const idx = Math.min(ASCII_RAMP_LEN - 1, Math.max(0, Math.floor(lum * (ASCII_RAMP_LEN - 1))));
          ch = ASCII_RAMP[idx];
          const v = Math.round(35 + lum * 210);
          col = `rgb(${v},${v},${Math.min(255, v + 8)})`;
        }
        ctx.fillStyle = col;
        const want = size > S * 0.02 ? bigFont : smallFont;
        if (want !== curFont) { curFont = want; ctx.font = `${curFont}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`; }
        ctx.fillText(ch, t.sx, t.sy);
      } else {
        ctx.globalAlpha = t.alpha;
        const img = size > 26 ? t.sprite.big : t.sprite.small;
        if (size > 14) {
          t.rot += reduced ? 0 : t.rv * 16.7;
          ctx.save();
          ctx.translate(t.sx, t.sy);
          ctx.rotate(t.rot);
          ctx.drawImage(img, -size / 2, -size / 2, size, size);
          ctx.restore();
        } else {
          ctx.drawImage(img, t.sx - size / 2, t.sy - size / 2, size, size);
        }
      }
    }
    ctx.globalAlpha = 1;

    const fade = 1 - smoothstep(0, innerHeight * 0.55, y);
    heroName.style.opacity = fade.toFixed(3);
    heroMeta.style.opacity = fade.toFixed(3);
  }

  function loop() { draw(); requestAnimationFrame(loop); }

  function hitTest(x, y) {
    for (let i = tiles.length - 1; i >= 0; i--) {
      const t = tiles[i];
      if (!t.size) continue;
      const h = t.size / 2;
      if (x >= t.sx - h && x <= t.sx + h && y >= t.sy - h && y <= t.sy + h) return t;
    }
    return null;
  }

  function isUI(el) { return !!(el.closest && el.closest("a, button, .panel, .topbar")); }

  window.addEventListener("pointerdown", (e) => {
    if (isUI(e.target)) return;
    dragging = true; dragMoved = false;
    start = { x: e.clientX, y: e.clientY };
    last = { x: e.clientX, y: e.clientY };
  });
  window.addEventListener("pointermove", (e) => {
    if (dragging) {
      const dx = e.clientX - last.x, dy = e.clientY - last.y;
      if (Math.abs(e.clientX - start.x) + Math.abs(e.clientY - start.y) > 6) dragMoved = true;
      dragYaw += dx * 0.005;
      dragPitch = clamp(dragPitch + dy * 0.0025, -0.45, 0.45);
      last = { x: e.clientX, y: e.clientY };
      document.body.style.cursor = "grabbing";
      return;
    }
    if (isUI(e.target)) { document.body.style.cursor = ""; return; }
    mouseYaw = (e.clientX / Math.max(W, 1) - 0.5) * 0.26;
    mousePitch = (e.clientY / Math.max(H, 1) - 0.5) * -0.12;
    document.body.style.cursor = hitTest(e.clientX, e.clientY) ? "pointer" : "";
  });
  window.addEventListener("pointerup", () => {
    if (dragging && dragMoved) suppressClick = true;
    dragging = false;
    document.body.style.cursor = "";
  });

  /* ----------------------------------------------------------
     Project panel
     ---------------------------------------------------------- */

  const panel = document.getElementById("panel");
  const pMeta = document.getElementById("pMeta");
  const pTitle = document.getElementById("pTitle");
  const pDesc = document.getElementById("pDesc");
  const pImg = document.getElementById("pImg");
  const pStart = document.getElementById("pStart");
  const copyBtn = document.getElementById("panelCopy");
  let current = null, copyTimer = 0;

  function openPanel(p) {
    current = p;
    pMeta.textContent = `${p.category} — ${p.year}`;
    pTitle.textContent = p.title;
    pDesc.textContent = p.blurb;
    pImg.src = p.url;
    pImg.alt = p.title;
    pStart.href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent("Project enquiry — " + p.title);
    panel.classList.add("is-open");
    panel.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("locked");
    panel.querySelector(".panel__scroll").scrollTop = 0;
    try { history.replaceState(null, "", "#" + p.id); } catch (_) {}
  }

  function closePanel() {
    panel.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
    document.documentElement.classList.remove("locked");
    current = null;
    try { history.replaceState(null, "", location.pathname + location.search); } catch (_) {}
  }

  document.getElementById("panelClose").addEventListener("click", closePanel);
  document.getElementById("pStudio").addEventListener("click", () => setTimeout(closePanel, 60));

  copyBtn.addEventListener("click", async () => {
    const url = location.origin + location.pathname + (current ? "#" + current.id : "");
    try { await navigator.clipboard.writeText(url); } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = url; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
    }
    const old = copyBtn.textContent;
    copyBtn.textContent = "Copied";
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => (copyBtn.textContent = old), 1500);
  });

  window.addEventListener("click", (e) => {
    if (suppressClick) { suppressClick = false; return; }
    if (isUI(e.target)) return;
    if (panel.classList.contains("is-open")) { closePanel(); return; }
    const hit = hitTest(e.clientX, e.clientY);
    if (hit) openPanel(hit.sprite.project);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel.classList.contains("is-open")) closePanel();
  });

  /* ----------------------------------------------------------
     Reveal + boot
     ---------------------------------------------------------- */

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  function renderProjects() {
    const list = document.getElementById("projectsList");
    if (!list) return;
    list.innerHTML = "";
    PROJECTS.forEach((p, i) => {
      const row = document.createElement("article");
      row.className = "project-row reveal";
      row.tabIndex = 0;
      row.setAttribute("role", "button");
      row.setAttribute("aria-label", `Open ${p.title}`);
      const img = (sprites[i] && sprites[i].url) || "";
      row.innerHTML = `
        <div class="project-row__media"><img src="${img}" alt="${p.title}" loading="lazy"></div>
        <div class="project-row__body">
          <p class="project-row__meta">${p.category} — ${p.year}</p>
          <h3 class="project-row__title">${p.title}</h3>
          <p class="project-row__desc">${p.blurb}</p>
          <span class="project-row__link">View project</span>
        </div>
      `;
      row.addEventListener("click", () => openPanel(p));
      row.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openPanel(p); } });
      list.appendChild(row);
      io.observe(row);
    });
  }

  async function init() {
    sprites = PROJECTS.map(buildSprite);
    const portrait = await loadPortrait(sprites);
    resize();
    buildTiles(portrait);
    requestAnimationFrame(loop);
    document.getElementById("workTotal").textContent = `${PROJECTS.length} projects`;
    renderProjects();

    const hash = location.hash.replace("#", "");
    if (hash) {
      const p = PROJECTS.find((x) => x.id === hash);
      if (p) setTimeout(() => openPanel(p), 400);
    }
  }

  let rt = 0;
  window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(resize, 120); });
  init();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitName).catch(() => {});
})();
