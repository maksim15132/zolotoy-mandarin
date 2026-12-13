(() => {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const loader = document.querySelector("[data-preloader]");
  if (!loader) return;
  const video = loader.querySelector("video");
  const started = performance.now();
  if (!reducedMotion) {
    root.classList.add("is-preloading");
    video.muted = true;
    video.addEventListener("playing", () => video.parentElement.classList.add("is-playing"), { once: true });
    // The first frame keeps rotating even when autoplay is blocked.
    video.play().catch(() => {});
  }

  function finish() {
    if (loader.classList.contains("is-done")) return;
    root.classList.remove("is-preloading");
    loader.classList.add("is-done");
    loader.setAttribute("aria-busy", "false");
    document.dispatchEvent(new CustomEvent("preloader:done"));
    window.setTimeout(() => {
      video.pause();
      loader.remove();
    }, reducedMotion ? 0 : 600);
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (reducedMotion) finish();
    else window.setTimeout(finish, Math.max(0, 2200 - (performance.now() - started)));
  }, { once: true });

  // A slow deferred module must not keep the page locked.
  window.setTimeout(finish, 4000);
})();
