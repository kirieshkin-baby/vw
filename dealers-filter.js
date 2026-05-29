(function () {
  const list = document.getElementById("dealer-list");
  if (!list) return;

  const cards = list.querySelectorAll(".dealer-card");
  const citySelect = document.getElementById("filter-city");
  const serviceSelect = document.getElementById("filter-service");
  const searchInput = document.getElementById("filter-search");
  const pins = document.querySelectorAll(".map-pin");
  const countEl = document.getElementById("dealer-count");

  function filterDealers() {
    const city = citySelect?.value || "all";
    const service = serviceSelect?.value || "all";
    const query = (searchInput?.value || "").toLowerCase().trim();
    let visible = 0;

    cards.forEach((card) => {
      const cardCity = card.dataset.city;
      const cardServices = (card.dataset.services || "").split(",");
      const text = card.textContent.toLowerCase();

      const matchCity = city === "all" || cardCity === city;
      const matchService =
        service === "all" || cardServices.includes(service);
      const matchSearch = !query || text.includes(query);

      const show = matchCity && matchService && matchSearch;
      card.classList.toggle("is-hidden", !show);
      if (show) visible++;
    });

    pins.forEach((pin) => {
      const id = pin.dataset.dealerId;
      const card = list.querySelector(`[data-id="${id}"]`);
      pin.style.opacity = card && !card.classList.contains("is-hidden") ? "1" : "0.25";
    });

    if (countEl) {
      countEl.textContent = `Найдено дилеров: ${visible}`;
    }
  }

  citySelect?.addEventListener("change", filterDealers);
  serviceSelect?.addEventListener("change", filterDealers);
  searchInput?.addEventListener("input", filterDealers);

  pins.forEach((pin) => {
    pin.addEventListener("click", () => {
      const id = pin.dataset.dealerId;
      const card = list.querySelector(`[data-id="${id}"]`);
      if (card && !card.classList.contains("is-hidden")) {
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        card.style.outline = "2px solid var(--vw-orange)";
        setTimeout(() => {
          card.style.outline = "";
        }, 2000);
      }
    });
  });

  filterDealers();
})();