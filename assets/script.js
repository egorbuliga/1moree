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
