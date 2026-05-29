(function () {
  const slider = document.querySelector(".hero-slider");
  if (!slider) return;

  const slides = slider.querySelectorAll(".hero-slide");
  const prevBtn = slider.querySelector(".hero-arrow--prev");
  const nextBtn = slider.querySelector(".hero-arrow--next");
  const dotsContainer = slider.querySelector(".hero-dots");

  let current = 0;
  let autoplayTimer;
  const AUTOPLAY_MS = 6000;

  function goTo(index) {
    slides[current].classList.remove("is-active");
    const dots = dotsContainer?.querySelectorAll("button");
    dots?.[current]?.classList.remove("is-active");

    current = (index + slides.length) % slides.length;

    slides[current].classList.add("is-active");
    dots?.[current]?.classList.add("is-active");
  }

  function next() {
    goTo(current + 1);
  }

  function prev() {
    goTo(current - 1);
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(next, AUTOPLAY_MS);
  }

  function stopAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
  }

  if (dotsContainer) {
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Слайд ${i + 1}`);
      if (i === 0) dot.classList.add("is-active");
      dot.addEventListener("click", () => {
        goTo(i);
        startAutoplay();
      });
      dotsContainer.appendChild(dot);
    });
  }

  prevBtn?.addEventListener("click", () => {
    prev();
    startAutoplay();
  });

  nextBtn?.addEventListener("click", () => {
    next();
    startAutoplay();
  });

  slider.addEventListener("mouseenter", stopAutoplay);
  slider.addEventListener("mouseleave", startAutoplay);

  document.addEventListener("keydown", (e) => {
    if (!slider.closest(".hero")) return;
    if (e.key === "ArrowLeft") {
      prev();
      startAutoplay();
    }
    if (e.key === "ArrowRight") {
      next();
      startAutoplay();
    }
  });

  startAutoplay();
})();