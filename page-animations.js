(() => {
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    return;
  }

  const revealTargets = document.querySelectorAll(
    "body > header, body > main, body > section:not(.js-about-panel), body > footer.site-footer"
  );

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, {
    threshold: 0.03,
    rootMargin: "0px 0px -24px 0px"
  });

  revealTargets.forEach((element, index) => {
    element.classList.add("page-reveal");
    element.style.setProperty("--reveal-delay", `${Math.min(index * 70, 210)}ms`);
    observer.observe(element);
  });
})();
