/* ============================================================
   motion.js — site-wide polish + custom mouse cursor.
   Does NOT touch face portrait animation in main.js.
   ============================================================ */

(() => {
  "use strict";

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;
  const root = document.documentElement;

  /* ----- non-face staggered reveal helper (main.js still handles .reveal) ----- */
  function stagger(selector, step = 55) {
    const els = Array.from(document.querySelectorAll(selector));
    els.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i * step, 400)}ms`;
    });
  }

  // Stagger project rows; main.js adds .in via IntersectionObserver.
  stagger(".project-row.reveal", 55);
  stagger(".about__detail", 45);

  /* ----- custom mouse cursor (desktop only) ----- */
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");

  if (!dot || !ring || !finePointer) return;

  root.classList.add("has-custom-cursor");

  let mx = innerWidth / 2;
  let my = innerHeight / 2;
  let dx = mx, dy = my;
  let rx = mx, ry = my;
  let down = false;
  let visible = false;

  const HOVER_SEL = "a, button, .pill, .btn, .project-row, .panel, .topbar, .contact__mail, .socials a, .nav__links a, .logo, .playground__stage";

  function setPos(el, x, y) {
    el.style.left = x + "px";
    el.style.top = y + "px";
  }

  function onMove(e) {
    mx = e.clientX;
    my = e.clientY;
    if (!visible) {
      visible = true;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
      dx = rx = mx;
      dy = ry = my;
    }
    const target = e.target;
    const hover = !!(target && target.closest && target.closest(HOVER_SEL));
    root.classList.toggle("cursor-active", hover);
  }

  function onDown() { down = true; root.classList.add("cursor-down"); }
  function onUp() { down = false; root.classList.remove("cursor-down"); }

  function onLeave() {
    visible = false;
    dot.style.opacity = "0";
    ring.style.opacity = "0";
  }

  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", onDown, { passive: true });
  window.addEventListener("pointerup", onUp, { passive: true });
  window.addEventListener("pointercancel", onUp, { passive: true });
  document.addEventListener("pointerleave", onLeave, { passive: true });

  function loop() {
    // dot fast, ring slower; reduced motion => no smoothing lag
    const dotLerp = reduced ? 1 : 0.45;
    const ringLerp = reduced ? 1 : 0.16;
    dx += (mx - dx) * dotLerp;
    dy += (my - dy) * dotLerp;
    rx += (mx - rx) * ringLerp;
    ry += (my - ry) * ringLerp;
    setPos(dot, dx, dy);
    setPos(ring, rx, ry);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
