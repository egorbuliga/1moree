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



/* =================================
   ATOMIC HEART CURSOR
================================= */

(function () {

    function initCursor() {

        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            return;
        }

        // Prevent duplicate cursor elements
        document.getElementById("atomic-cursor-dot")?.remove();
        document.getElementById("atomic-cursor-ring")?.remove();

        const dot = document.createElement("div");
        dot.id = "atomic-cursor-dot";

        const ring = document.createElement("div");
        ring.id = "atomic-cursor-ring";

        document.body.appendChild(ring);
        document.body.appendChild(dot);

        document.addEventListener("pointermove", function (e) {

            dot.style.left = e.clientX + "px";
            dot.style.top = e.clientY + "px";

            ring.style.left = e.clientX + "px";
            ring.style.top = e.clientY + "px";

            document.body.classList.add("cursor-active");
        });

        document.addEventListener("pointerleave", function () {
            document.body.classList.remove("cursor-active");
        });

        document.addEventListener("pointerover", function (e) {

            if (e.target.closest("a, button, input, textarea, select")) {
                document.body.classList.add("cursor-hover");
            } else {
                document.body.classList.remove("cursor-hover");
            }

        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initCursor);
    } else {
        initCursor();
    }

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


/* =========================================
   1MOREE — HACK PROGRESS LOADER
========================================= */

(function () {
    // Avoid duplicate loaders
    if (document.getElementById("hack-loader")) return;

    const loader = document.createElement("div");
    loader.id = "hack-loader";
    loader.setAttribute("role", "status");
    loader.setAttribute("aria-live", "polite");

    loader.innerHTML = `
        <div class="loader-content">

            <div class="loader-top">
                <span class="loader-brand">1MOREE // SYSTEM BOOT</span>
                <span class="loader-status" id="loader-status">INITIALIZING</span>
            </div>

            <div class="loader-percent">
                <span id="loader-number">0</span><span class="loader-percent-symbol">%</span>
            </div>

            <div class="loader-progress-track">
                <div class="loader-progress-bar" id="loader-bar"></div>
            </div>

            <div class="loader-terminal">
                <div class="loader-line current" id="loader-line-1">
                    [PROCESS] INITIALIZING INTERFACE
                </div>
                <div class="loader-line" id="loader-line-2">
                    [WAIT] LOADING SYSTEM MODULES
                </div>
                <div class="loader-line" id="loader-line-3">
                    [WAIT] PREPARING ENVIRONMENT
                </div>
                <div class="loader-line" id="loader-line-4">
                    [WAIT] FINALIZING INTERFACE
                </div>
            </div>

            <div class="loader-bottom">
                <span>SECURE CONNECTION</span>
                <span>1MOREE.SYS</span>
            </div>

        </div>
    `;

    document.body.appendChild(loader);
    document.body.classList.add("hack-loader-active");

    const number = document.getElementById("loader-number");
    const bar = document.getElementById("loader-bar");
    const status = document.getElementById("loader-status");

    const lines = [
        document.getElementById("loader-line-1"),
        document.getElementById("loader-line-2"),
        document.getElementById("loader-line-3"),
        document.getElementById("loader-line-4")
    ];

    let progress = 0;
    let loaded = false;
    let finished = false;

    const startTime = Date.now();
    const minimumDuration = 1500;

    function updateProgress(value) {
        progress = Math.min(100, Math.floor(value));

        number.textContent = progress;
        bar.style.width = progress + "%";

        let activeLine = 0;

        if (progress >= 25) activeLine = 1;
        if (progress >= 50) activeLine = 2;
        if (progress >= 80) activeLine = 3;

        lines.forEach(function (line, index) {
            line.classList.remove("done", "current");

            if (index < activeLine) {
                line.classList.add("done");
                line.textContent = line.textContent.replace("[WAIT]", "[OK]");
                line.textContent = line.textContent.replace("[PROCESS]", "[OK]");
            } else if (index === activeLine) {
                line.classList.add("current");
                line.textContent = line.textContent.replace("[WAIT]", "[PROCESS]");
            }
        });

        if (progress >= 100) {
            status.textContent = "COMPLETE";
        } else if (progress >= 80) {
            status.textContent = "FINALIZING";
        } else if (progress >= 50) {
            status.textContent = "LOADING";
        } else {
            status.textContent = "INITIALIZING";
        }
    }

    // Simulated progress, waiting for the actual page load
    const progressTimer = setInterval(function () {
        if (progress < 92) {
            const increment = Math.random() * 1.2 + 0.35;
            updateProgress(Math.min(92, progress + increment));
        }
    }, 45);

    function finishLoader() {
        if (finished) return;
        finished = true;

        clearInterval(progressTimer);

        updateProgress(100);

        lines.forEach(function (line) {
            line.classList.remove("current");
            line.classList.add("done");
            line.textContent = line.textContent
                .replace("[WAIT]", "[OK]")
                .replace("[PROCESS]", "[OK]");
        });

        status.textContent = "ACCESS READY";

        setTimeout(function () {
            loader.classList.add("loader-hidden");
            document.body.classList.remove("hack-loader-active");

            setTimeout(function () {
                loader.remove();
            }, 400);

        }, 250);
    }

    function onPageLoaded() {
        if (loaded) return;
        loaded = true;

        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, minimumDuration - elapsed);

        setTimeout(finishLoader, remaining);
    }

    window.addEventListener("load", onPageLoaded, { once: true });

    // Handle cases where the page is already loaded
    if (document.readyState === "complete") {
        onPageLoaded();
    }

})();
