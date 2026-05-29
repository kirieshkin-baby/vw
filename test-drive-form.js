(function () {
  const form = document.getElementById("test-drive-form");
  if (!form) return;

  const successBox = document.querySelector(".form-success");
  const modelSelect = form.elements.model;
  const dealerSelect = form.elements.dealer;
  const picker = document.getElementById("model-picker");

  const params = new URLSearchParams(window.location.search);
  const dealerId = params.get("dealer");
  if (dealerId && dealerSelect) {
    dealerSelect.value = dealerId;
  }

  if (picker && modelSelect) {
    picker.querySelectorAll(".model-picker__item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const value = btn.dataset.model;
        modelSelect.value = value;
        picker.querySelectorAll(".model-picker__item").forEach((b) => b.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        setError("model", null);
      });
    });
    modelSelect.addEventListener("change", () => {
      picker.querySelectorAll(".model-picker__item").forEach((b) => {
        b.classList.toggle("is-selected", b.dataset.model === modelSelect.value);
      });
    });
  }

  const rules = {
    name: (v) => v.trim().length >= 2 || "Введите имя (минимум 2 символа)",
    phone: (v) =>
      /^(\+375|80)\s?\(?\d{2}\)?\s?\d{3}[-\s]?\d{2}[-\s]?\d{2}$/.test(v.replace(/\s/g, "")) ||
      /^\+?[\d\s()-]{9,}$/.test(v) ||
      "Укажите корректный телефон",
    email: (v) =>
      !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Некорректный e-mail",
    model: (v) => v !== "" || "Выберите модель",
    date: (v) => {
      if (!v) return "Выберите дату";
      const d = new Date(v);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return d >= today || "Дата не может быть в прошлом";
    },
    consent: (_, el) => el.checked || "Необходимо согласие на обработку данных",
  };

  function setError(fieldName, message) {
    const row = form.querySelector(`[data-field="${fieldName}"]`);
    if (!row) return;
    const err = row.querySelector(".form-error");
    if (message) {
      row.classList.add("has-error");
      if (err) err.textContent = message;
    } else {
      row.classList.remove("has-error");
      if (err) err.textContent = "";
    }
  }

  function validate() {
    let valid = true;
    Object.keys(rules).forEach((name) => {
      const el = form.elements[name];
      if (!el) return;
      const value = el.type === "checkbox" ? "" : el.value;
      const result = rules[name](value, el);
      if (result !== true) {
        setError(name, result);
        valid = false;
      } else {
        setError(name, null);
      }
    });
    return valid;
  }

  form.querySelectorAll("input, select").forEach((el) => {
    el.addEventListener("blur", () => {
      const name = el.name;
      if (rules[name]) {
        const result = rules[name](el.value, el);
        setError(name, result === true ? null : result);
      }
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate()) return;

    const data = Object.fromEntries(new FormData(form));
    console.log("Заявка на тест-драйв:", data);

    form.reset();
    if (successBox) {
      successBox.classList.add("is-visible");
      successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
})();