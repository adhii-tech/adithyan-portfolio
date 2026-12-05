/* ============================================================
   strings.js — hanging Verlet strings for the playground section.
   Separate from the hero portrait so the face is never touched.
   ============================================================ */

(() => {
  "use strict";

  const canvas = document.getElementById("strings");
  if (!canvas) return;
  const stage = canvas.parentElement;
  const ctx = canvas.getContext("2d");
  const TAU = Math.PI * 2;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const GRAVITY = 0.5;
  const FRICTION = 0.985;
  const ITERATIONS = 4;

  let W = 0;
  let H = 0;
  let DPR = 1;
  let strings = [];
  let built = false;
  let visible = false;
  let raf = 0;

  const mouse = { x: -9999, y: -9999, radius: 110, active: false };

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  class Point {
    constructor(x, y, pinned) {
      this.x = x;
      this.y = y;
      this.ox = x;
      this.oy = y;
      this.pinned = !!pinned;
    }

    update() {
      if (this.pinned) return;

      let vx = (this.x - this.ox) * FRICTION;
      let vy = (this.y - this.oy) * FRICTION;
      this.ox = this.x;
      this.oy = this.y;
      vy += GRAVITY;

      if (mouse.active) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        const r = mouse.radius;
        if (d2 < r * r && d2 > 0.0001) {
          const d = Math.sqrt(d2);
          const force = 1 - d / r;
          const push = force * force * 9;
          vx += (dx / d) * push;
          vy += (dy / d) * push;
        }
      }

      this.x += vx;
      this.y += vy;
    }
  }

  function build() {
    const rect = stage.getBoundingClientRect();
    W = Math.max(1, Math.round(rect.width));
    H = Math.max(1, Math.round(rect.height));
    DPR = Math.min(devicePixelRatio || 1, 2);

    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

    mouse.radius = clamp(W * 0.085, 70, 140);

    const spacing = W < 560 ? 30 : W < 900 ? 36 : 42;
    const count = Math.max(8, Math.round(W / spacing));
    const colW = W / count;

    strings = [];
    for (let i = 0; i < count; i++) {
      const x = (i + 0.5) * colW;
      const wave = 0.5 + 0.24 * Math.sin(i * 0.62 + 0.4) + 0.12 * Math.sin(i * 1.7 + 2.1);
      const length = H * (0.34 + 0.5 * clamp(wave, 0, 1));
      const segments = Math.max(6, Math.round(length / 30));
      const segLen = length / segments;
      const pts = [];
      for (let s = 0; s <= segments; s++) {
        pts.push(new Point(x, s * segLen, s === 0));
      }
      strings.push({ pts, segLen });
    }

    built = true;
    draw();
  }

  function simulate() {
    for (let i = 0; i < strings.length; i++) {
      const pts = strings[i].pts;
      for (let j = 0; j < pts.length; j++) pts[j].update();
    }

    for (let k = 0; k < ITERATIONS; k++) {
      for (let i = 0; i < strings.length; i++) {
        const s = strings[i];
        const pts = s.pts;
        for (let j = 0; j < pts.length - 1; j++) {
          const a = pts[j];
          const b = pts[j + 1];
          let dx = b.x - a.x;
          let dy = b.y - a.y;
          let d = Math.sqrt(dx * dx + dy * dy);
          if (d < 0.0001) d = 0.0001;
          const diff = (d - s.segLen) / d;
          const ox = dx * diff;
          const oy = dy * diff;

          if (a.pinned) {
            b.x -= ox;
            b.y -= oy;
          } else if (b.pinned) {
            a.x += ox;
            a.y += oy;
          } else {
            a.x += ox * 0.5;
            a.y += oy * 0.5;
            b.x -= ox * 0.5;
            b.y -= oy * 0.5;
          }
        }
      }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    const lineColor = mouse.active
      ? "rgba(242, 237, 228, 0.32)"
      : "rgba(242, 237, 228, 0.20)";
    const dotColor = mouse.active ? "#E68A5C" : "#D9764A";

    for (let i = 0; i < strings.length; i++) {
      const pts = strings[i].pts;

      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let j = 1; j < pts.length; j++) ctx.lineTo(pts[j].x, pts[j].y);
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;
      ctx.stroke();

      const end = pts[pts.length - 1];

      ctx.beginPath();
      ctx.arc(end.x, end.y, 6, 0, TAU);
      ctx.fillStyle = "rgba(217, 118, 74, 0.14)";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(end.x, end.y, 2.6, 0, TAU);
      ctx.fillStyle = dotColor;
      ctx.fill();
    }
  }

  function frame() {
    if (!visible) {
      raf = 0;
      return;
    }
    simulate();
    draw();
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (raf || reduced || !built) return;
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  function setPointer(e) {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
    mouse.active = true;
  }

  stage.addEventListener("pointermove", setPointer, { passive: true });
  stage.addEventListener("pointerdown", setPointer, { passive: true });
  stage.addEventListener("pointerleave", () => {
    mouse.active = false;
    mouse.x = -9999;
    mouse.y = -9999;
  }, { passive: true });

  const io = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    if (visible) start();
    else stop();
  }, { threshold: 0.05 });
  io.observe(stage);

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(build, 160);
  });

  build();
})();
