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

/* NEON CURSOR EFFECT */

document.addEventListener("mousemove", function (e) {
    document.body.style.setProperty("--cursor-x", e.clientX + "px");
    document.body.style.setProperty("--cursor-y", e.clientY + "px");

    document.body.classList.add("cursor-active");
});

document.addEventListener("mouseleave", function () {
    document.body.classList.remove("cursor-active");
});
