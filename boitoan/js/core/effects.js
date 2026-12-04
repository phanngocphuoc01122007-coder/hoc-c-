/* ============================================================
   effects.js — sao trời canvas, reveal khi cuộn, router theo hash
   ============================================================ */
const Effects = (function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- sao trời ---------- */
  function initStars() {
    const canvas = $("#stars");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, stars = [], raf = null;
    let shooting = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: 120 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.2,
        a: Math.random() * 0.7 + 0.2,
        vy: Math.random() * 0.12 + 0.03,
        tw: Math.random() * Math.PI * 2,
        ts: Math.random() * 0.02 + 0.004
      }));
      draw();
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.tw += s.ts;
        const alpha = s.a * (0.65 + 0.35 * Math.sin(s.tw));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(246, 227, 176, " + alpha.toFixed(3) + ")";
        ctx.fill();
      }
    }

    function spawnShooting() {
      shooting = {
        x: w * (0.35 + Math.random() * 0.65),
        y: h * (0.02 + Math.random() * 0.35),
        vx: -(1.7 + Math.random() * 1.6),
        vy: 1 + Math.random() * 1.1,
        life: 1
      };
    }

    function drawShooting() {
      if (!shooting) return;
      const s = shooting;
      const tx = s.x - s.vx * 34;
      const ty = s.y - s.vy * 34;
      const grad = ctx.createLinearGradient(s.x, s.y, tx, ty);
      grad.addColorStop(0, "rgba(255, 248, 220, " + s.life.toFixed(2) + ")");
      grad.addColorStop(0.35, "rgba(232, 194, 106, " + (s.life * 0.55).toFixed(2) + ")");
      grad.addColorStop(1, "rgba(232, 194, 106, 0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(s.x, s.y, 1.9, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 250, 230, " + s.life.toFixed(2) + ")";
      ctx.fill();
    }

    function tick() {
      for (const s of stars) {
        s.y += s.vy;
        s.x += 0.02;
        if (s.y > h + 2) { s.y = -2; s.x = Math.random() * w; }
        if (s.x > w + 2) s.x = -2;
      }
      if (!shooting && Math.random() < 0.0028) spawnShooting();
      if (shooting) {
        shooting.x += shooting.vx;
        shooting.y += shooting.vy;
        shooting.life -= 0.013;
        if (shooting.life <= 0 || shooting.y > h || shooting.x < -120) shooting = null;
      }
      draw();
      drawShooting();
      raf = requestAnimationFrame(tick);
    }

    function start() { if (!reduceMotion && !raf) raf = requestAnimationFrame(tick); }
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }

    let rt = null;
    window.addEventListener("resize", () => {
      clearTimeout(rt);
      rt = setTimeout(resize, 150);
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop(); else start();
    });

    resize();
    start();
  }

  /* ---------- reveal khi cuộn ---------- */
  function initReveal() {
    const items = $$("[data-reveal]");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) return;

    items.forEach((node) => node.classList.add("reveal"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((node) => io.observe(node));
  }

  /* ---------- thanh tiến trình cuộn ---------- */
  function initScrollProgress() {
    const bar = $("#scroll-progress");
    if (!bar) return;
    let raf = null;

    function update() {
      raf = null;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      bar.style.transform = "scaleX(" + value.toFixed(4) + ")";
    }

    function onScroll() {
      if (!raf) raf = requestAnimationFrame(update);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  /* ---------- quầng sáng theo chuột trên ảnh ---------- */
  function initPointerGlow() {
    if (reduceMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    $$("[data-glow]").forEach((node) => {
      node.addEventListener("pointermove", (e) => {
        const r = node.getBoundingClientRect();
        node.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
        node.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
        node.classList.add("is-glowing");
      });
      node.addEventListener("pointerleave", () => node.classList.remove("is-glowing"));
    });
  }

  /* ---------- router theo hash ---------- */
  const VIEWS = ["home", "tarot", "zodiac", "numerology", "iching", "love", "career", "congiap"];

  function route() {
    const raw = (location.hash || "").replace("#", "");
    const id = VIEWS.indexOf(raw) >= 0 ? raw : "home";

    VIEWS.forEach((view) => {
      const node = document.getElementById("view-" + view);
      if (node) node.hidden = view !== id;
    });

    $$(".nav-links a").forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + raw);
    });

    document.body.dataset.view = id;

    if (VIEWS.indexOf(raw) >= 0) {
      window.scrollTo(0, 0);
    } else if (raw) {
      const target = document.getElementById(raw);
      if (target) {
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      }
    }
  }

  function initRouter() {
    route();
    window.addEventListener("hashchange", route);
  }

  return { initStars, initReveal, initScrollProgress, initPointerGlow, initRouter, route };
})();
