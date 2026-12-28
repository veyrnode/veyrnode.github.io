const mascot = document.querySelector(".mascot");
const frames = mascot.querySelector(".mascot-wave");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
function reset() {
  mascot.classList.remove("is-waving");
  frames.removeAttribute("src");
}

function syncMotion() {
  if (motion.matches) {
    reset();
  } else if (!frames.hasAttribute("src")) {
    frames.src = frames.dataset.src;
  }
}

frames.addEventListener("load", () => {
  if (!motion.matches && frames.hasAttribute("src")) {
    mascot.classList.add("is-waving");
  }
});
frames.addEventListener("error", reset);
motion.addEventListener("change", syncMotion);
syncMotion();
