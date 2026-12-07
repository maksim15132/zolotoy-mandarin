(() => {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reducedMotion) root.classList.add("is-preloading");

  function finish() {
    const loader = document.querySelector("[data-preloader]");
    if (!loader || loader.classList.contains("is-done")) return;
    root.classList.remove("is-preloading");
    loader.classList.add("is-done");
    loader.setAttribute("aria-busy", "false");
    document.dispatchEvent(new CustomEvent("preloader:done"));
    window.setTimeout(() => loader.remove(), reducedMotion ? 0 : 600);
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (reducedMotion) finish();
    else window.setTimeout(finish, 650);
  }, { once: true });

  // A slow deferred module must not keep the page locked.
  window.setTimeout(() => {
    root.classList.remove("is-preloading");
    finish();
  }, 4000);
})();
