// Lightweight, progressive enhancements for the portfolio.
// Content remains visible even if JavaScript is disabled or fails to load.

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    return;
  }

  const animatedItems = document.querySelectorAll(".skill-box, .skill-badge");

  if (!animatedItems.length) return;

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, {
    threshold: 0.12
  });

  animatedItems.forEach((item) => {
    item.classList.add("can-animate");
    observer.observe(item);
  });
});
