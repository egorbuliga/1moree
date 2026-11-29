document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });
  }
});


/* ATOMIC HEART CURSOR */

(function () {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        return;
    }

    const dot = document.createElement("div");
    dot.id = "atomic-cursor-dot";

    const ring = document.createElement("div");
    ring.id = "atomic-cursor-ring";

    document.body.appendChild(ring);
    document.body.appendChild(dot);

    document.addEventListener("mousemove", function (e) {
        const x = e.clientX;
        const y = e.clientY;

        dot.style.left = x + "px";
        dot.style.top = y + "px";

        ring.style.left = x + "px";
        ring.style.top = y + "px";

        document.body.classList.add("cursor-active");
    });

    document.addEventListener("mouseleave", function () {
        document.body.classList.remove("cursor-active");
    });

    document.addEventListener("mouseenter", function () {
        document.body.classList.add("cursor-active");
    });

    document.addEventListener("mouseover", function (e) {
        if (e.target.closest("a, button, input, textarea, select")) {
            document.body.classList.add("cursor-hover");
        } else {
            document.body.classList.remove("cursor-hover");
        }
    });
})();



/* =================================
   MATRIX RAIN — SUBTLE VERSION
================================= */

(function () {
    const canvas = document.createElement("canvas");
    canvas.id = "matrix-rain";

    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");

    const characters = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const fontSize = 13;

    let columns = 0;
    let drops = [];
    let animationId;

    const reducedMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
        canvas.remove();
        return;
    }

    function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;

        canvas.style.width = window.innerWidth + "px";
        canvas.style.height = window.innerHeight + "px";

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        columns = Math.ceil(window.innerWidth / (fontSize * 2));

        drops = Array.from(
            { length: columns },
            () => Math.random() * -100
        );

        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }

    function draw() {
        // Clear canvas without creating green trails
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        ctx.font = fontSize + "px monospace";
        ctx.shadowBlur = 0;

        for (let i = 0; i < drops.length; i++) {

            // Very low density
            if (i % 5 !== 0) continue;

            if (Math.random() > 0.35) continue;

            const char = characters[
                Math.floor(Math.random() * characters.length)
            ];

            const x = i * fontSize * 2;
            const y = drops[i] * fontSize;

            // Very subtle green characters
            ctx.fillStyle = "rgba(0, 255, 102, 0.35)";

            // Rare slightly brighter characters
            if (Math.random() < 0.025) {
                ctx.fillStyle = "rgba(0, 255, 102, 0.65)";
            }

            ctx.fillText(char, x, y);

            // Slow movement
            drops[i] += 0.20;

            if (y > window.innerHeight && Math.random() > 0.98) {
                drops[i] = 0;
            }
        }

        animationId = requestAnimationFrame(draw);
    }

    resizeCanvas();
    draw();

    window.addEventListener("resize", resizeCanvas);

    document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
            cancelAnimationFrame(animationId);
        } else {
            draw();
        }
    });
})();

