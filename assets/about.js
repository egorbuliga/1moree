(() => {
  const dialog = document.getElementById("tablet-boot");
  const replay = document.getElementById("boot-replay");
  const skip = document.getElementById("boot-skip");
  const status = document.getElementById("boot-status");
  const progress = document.getElementById("boot-progress");
  const percent = document.getElementById("boot-percent");
  const cursorParts = document.querySelectorAll("#atomic-cursor-dot, #atomic-cursor-ring");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const duration = 3000;

  let frameId;
  let timerId;

  function renderBoot(fraction) {
    progress.style.transform = `scaleX(${fraction})`;
    percent.textContent = `${Math.floor(fraction * 100)}%`;

    let message = "Running power-on self-test";
    if (fraction >= 0.84) {
      message = "Operator dossier ready";
    } else if (fraction >= 0.48) {
      message = "Reading local dossier";
    } else if (fraction >= 0.22) {
      message = "Calibrating display";
    }

    if (status.textContent !== message) status.textContent = message;
  }

  function endBoot() {
    window.cancelAnimationFrame(frameId);
    window.clearTimeout(timerId);
    if (!dialog.open) return;

    dialog.close();
    document.body.append(...cursorParts);
  }

  function startBoot() {
    if (reducedMotion.matches || dialog.open) return;

    renderBoot(0);
    dialog.showModal();
    // The modal paints above the page, so the site cursor needs to be inside it during boot.
    dialog.append(...cursorParts);
    const started = performance.now();

    function tick(now) {
      renderBoot(Math.min(1, (now - started) / duration));
      frameId = window.requestAnimationFrame(tick);
    }

    frameId = window.requestAnimationFrame(tick);
    timerId = window.setTimeout(endBoot, duration);
  }

  function updateMotionPreference() {
    replay.hidden = reducedMotion.matches;
    if (reducedMotion.matches) endBoot();
  }

  if (typeof dialog.showModal !== "function") return;

  replay.addEventListener("click", startBoot);
  skip.addEventListener("click", endBoot);
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    endBoot();
  });
  reducedMotion.addEventListener("change", updateMotionPreference);
  window.addEventListener("pagehide", endBoot);

  updateMotionPreference();
  startBoot();
})();
