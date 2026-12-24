/* ===== Vivek Roy — 3D Portfolio interactions ===== */
(function () {
  "use strict";
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- typing animation ---------- */
  var roles = [
    "Video Editor",
    "Fullstack Web Developer",
    "Content Creator",
    "Social Media Manager",
    "Reels & Shorts Specialist"
  ];
  var typedEl = document.getElementById("typed");
  if (typedEl) {
    if (reducedMotion) {
      typedEl.textContent = roles[0];
    } else {
      var roleIndex = 0, charIndex = 0, deleting = false;
      (function type() {
        var word = roles[roleIndex];
        charIndex += deleting ? -1 : 1;
        typedEl.textContent = word.slice(0, charIndex);
        var delay = deleting ? 42 : 82;
        if (!deleting && charIndex === word.length) { delay = 1700; deleting = true; }
        else if (deleting && charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          delay = 380;
        }
        setTimeout(type, delay);
      })();
    }
  }

  /* ---------- scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- 3D tilt on cards & photo ---------- */
  if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".tilt").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var rect = card.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width;
        var y = (e.clientY - rect.top) / rect.height;
        card.style.setProperty("--mx", (x * 100) + "%");
        card.style.setProperty("--my", (y * 100) + "%");
        card.style.transform =
          "rotateY(" + ((x - 0.5) * 13) + "deg) rotateX(" + ((0.5 - y) * 13) + "deg) translateY(-4px)";
      });
      card.addEventListener("pointerleave", function () {
        card.style.transform = "";
      });
    });
  }

  /* ---------- particle wave background ---------- */
  var canvas = document.getElementById("bg-canvas");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var W = 0, H = 0, particles = [], mouse = { x: -9999, y: -9999 };
  var COLORS = ["56,189,248", "129,140,248", "244,114,182", "251,113,133"];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    var count = Math.min(110, Math.floor((W * H) / 16000));
    particles = [];
    for (var i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 2 + 0.7,
        c: COLORS[i % COLORS.length],
        depth: Math.random() * 0.8 + 0.2
      });
    }
  }
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", function (e) {
    mouse.x = e.clientX; mouse.y = e.clientY;
  }, { passive: true });

  var t = 0;
  function draw() {
    t += 0.008;
    ctx.clearRect(0, 0, W, H);

    /* flowing light waves */
    for (var w = 0; w < 3; w++) {
      ctx.beginPath();
      var baseY = H * (0.72 + w * 0.09);
      for (var x = 0; x <= W; x += 14) {
        var y = baseY
          + Math.sin(x * 0.004 + t * (1.6 + w * 0.5) + w * 2.1) * (34 + w * 14)
          + Math.sin(x * 0.011 - t * 2.2) * 12;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(" + COLORS[w % COLORS.length] + "," + (0.16 - w * 0.04) + ")";
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    /* particles + connecting lines */
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.x += p.vx; p.y += p.vy + Math.sin(t * 3 + i) * 0.08;
      if (p.x < -20) p.x = W + 20; if (p.x > W + 20) p.x = -20;
      if (p.y < -20) p.y = H + 20; if (p.y > H + 20) p.y = -20;

      var dxm = p.x - mouse.x, dym = p.y - mouse.y;
      var distM = Math.sqrt(dxm * dxm + dym * dym);
      if (distM < 130 && distM > 0.1) {
        p.x += (dxm / distM) * 0.7;
        p.y += (dym / distM) * 0.7;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * p.depth + 0.4, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(" + p.c + "," + (0.35 + p.depth * 0.5) + ")";
      ctx.fill();

      for (var j = i + 1; j < particles.length; j++) {
        var q = particles[j];
        var dx = p.x - q.x, dy = p.y - q.y;
        var d2 = dx * dx + dy * dy;
        if (d2 < 130 * 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = "rgba(129,140,248," + (0.14 * (1 - Math.sqrt(d2) / 130)) + ")";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    if (!reducedMotion) requestAnimationFrame(draw);
  }
  draw(); /* one static frame if reduced motion, animated otherwise */
})();
