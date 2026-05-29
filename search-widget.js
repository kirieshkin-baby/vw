(function () {
  const form = document.querySelector(".header-search");
  const input = form?.querySelector('input[type="search"], input[name="q"]');
  if (!input || !form) return;

  const index = [
    { title: "Главная", url: "index.html", keywords: "главная home" },
    { title: "Модели — Polo", url: "index.html#models", keywords: "polo седан" },
    { title: "Модели — Golf", url: "index.html#models", keywords: "golf хэтчбек" },
    { title: "Модели — Tiguan", url: "index.html#models", keywords: "tiguan кроссовер suv" },
    { title: "Спецпредложения", url: "index.html#offers", keywords: "акции скидки" },
    { title: "Замена масла — сервис", url: "index.html", keywords: "масло сервис обслуживание" },
    { title: "Дилеры", url: "dealers.html", keywords: "дилер салон адрес карта" },
    { title: "Тест-драйв", url: "test-drive.html", keywords: "тест драйв запись" },
    { title: "Volkswagen Finance", url: "index.html", keywords: "кредит лизинг finance" },
    { title: "Авто с пробегом", url: "index.html", keywords: "б у пробег used" },
  ];

  let resultsEl = document.querySelector(".search-results");
  if (!resultsEl) {
    resultsEl = document.createElement("ul");
    resultsEl.className = "search-results";
    resultsEl.setAttribute("role", "listbox");
    form.parentElement.style.position = "relative";
    form.parentElement.appendChild(resultsEl);
  }

  function normalize(str) {
    return str.toLowerCase().trim();
  }

  function search(query) {
    const q = normalize(query);
    if (q.length < 2) return [];
    return index.filter(
      (item) =>
        normalize(item.title).includes(q) ||
        normalize(item.keywords).includes(q) ||
        item.keywords.split(" ").some((w) => w.startsWith(q))
    );
  }

  function render(items) {
    resultsEl.innerHTML = "";
    if (!items.length) {
      resultsEl.innerHTML =
        '<li role="option">Ничего не найдено</li>';
      resultsEl.classList.add("is-open");
      return;
    }
    items.slice(0, 6).forEach((item) => {
      const li = document.createElement("li");
      li.role = "option";
      li.textContent = item.title;
      li.addEventListener("click", () => {
        window.location.href = item.url;
      });
      resultsEl.appendChild(li);
    });
    resultsEl.classList.add("is-open");
  }

  input.addEventListener("input", () => {
    const items = search(input.value);
    if (input.value.length < 2) {
      resultsEl.classList.remove("is-open");
      return;
    }
    render(items);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const items = search(input.value);
    if (items[0]) window.location.href = items[0].url;
  });

  document.addEventListener("click", (e) => {
    if (!form.contains(e.target) && !resultsEl.contains(e.target)) {
      resultsEl.classList.remove("is-open");
    }
  });
})();