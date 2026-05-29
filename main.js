(function () {
  const navItems = document.querySelectorAll(".nav-primary > li.has-dropdown");

  navItems.forEach((item) => {
    const link = item.querySelector(":scope > a");
    link?.addEventListener("click", (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        const wasOpen = item.classList.contains("is-open");
        navItems.forEach((i) => i.classList.remove("is-open"));
        if (!wasOpen) item.classList.add("is-open");
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-primary")) {
      navItems.forEach((i) => i.classList.remove("is-open"));
    }
  });

  /* ——— Мобильное меню ——— */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav-primary");
  toggle?.addEventListener("click", () => {
    nav?.classList.toggle("is-open");
    toggle.setAttribute(
      "aria-expanded",
      nav?.classList.contains("is-open") ? "true" : "false"
    );
  });

  /* ——— Анимация картинок при появлении в viewport ——— */
  const animated = document.querySelectorAll(".animate-on-scroll");
  if (animated.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    animated.forEach((el) => observer.observe(el));
  } else {
    animated.forEach((el) => el.classList.add("is-visible"));
  }

  /* ——— Параллакс-эффект на баннерах при наведении ——— */
  document.querySelectorAll(".banner-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const img = card.querySelector("img");
      if (img) {
        img.style.transform = `scale(1.08) translate(${x * 12}px, ${y * 12}px)`;
      }
    });
    card.addEventListener("mouseleave", () => {
      const img = card.querySelector("img");
      if (img) img.style.transform = "";
    });
  });

  /* ——— Кнопка «Наверх» ——— */
  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    window.addEventListener(
      "scroll",
      () => {
        backToTop.classList.toggle("is-visible", window.scrollY > 400);
      },
      { passive: true }
    );
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ——— Cookie-уведомление ——— */
  const cookieNotice = document.querySelector(".cookie-notice");
  const cookieBtn = document.querySelector(".cookie-notice__accept");
  if (cookieNotice && !localStorage.getItem("vw-cookie-ok")) {
    setTimeout(() => cookieNotice.classList.add("is-visible"), 800);
    cookieBtn?.addEventListener("click", () => {
      localStorage.setItem("vw-cookie-ok", "1");
      cookieNotice.classList.remove("is-visible");
    });
  }
})();