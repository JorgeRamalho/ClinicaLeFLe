(() => {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  const feedback = form.querySelector("[data-form-feedback]");
  const fields = Array.from(form.querySelectorAll("[data-field]"));

  const validators = {
    nome: (value) =>
      value.trim().length < 2 ? "Informe seu nome completo." : "",
    email: (value) =>
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
        ? "Digite um e-mail válido."
        : "",
    telefone: (value) => {
      const digits = value.replace(/\D/g, "");
      return digits.length < 10 ? "Informe um telefone com DDD." : "";
    },
    interesse: (value) => (!value ? "Selecione um interesse." : ""),
    mensagem: (value) =>
      value.trim().length < 10
        ? "Conte um pouco mais (mín. 10 caracteres)."
        : "",
  };

  const phoneInput = form.querySelector("#telefone");
  if (phoneInput) {
    phoneInput.addEventListener("input", () => {
      const digits = phoneInput.value.replace(/\D/g, "").slice(0, 11);
      const part1 = digits.slice(0, 2);
      const part2 = digits.length > 10 ? digits.slice(2, 7) : digits.slice(2, 6);
      const part3 = digits.length > 10 ? digits.slice(7) : digits.slice(6);

      let formatted = "";
      if (part1) formatted = `(${part1}`;
      if (part1.length === 2) formatted += ") ";
      if (part2) formatted += part2;
      if (part3) formatted += `-${part3}`;
      phoneInput.value = formatted;
    });
  }

  const setError = (field, message) => {
    const wrap = field.closest(".field");
    const error = wrap?.querySelector(".field-error");
    if (!wrap || !error) return;
    wrap.classList.toggle("is-invalid", Boolean(message));
    error.textContent = message;
  };

  const validateField = (field) => {
    const name = field.name;
    const validate = validators[name];
    const message = validate ? validate(field.value) : "";
    setError(field, message);
    return !message;
  };

  fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.closest(".field")?.classList.contains("is-invalid")) {
        validateField(field);
      }
    });
  });

  const showFeedback = (type, message) => {
    if (!feedback) return;
    feedback.className = `form-feedback is-visible is-${type}`;
    feedback.textContent = message;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const valid = fields.every((field) => validateField(field));
    if (!valid) {
      showFeedback("error", "Revise os campos destacados para continuar.");
      fields.find((field) => field.closest(".field")?.classList.contains("is-invalid"))?.focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    console.info("Lead Clínica LeFle:", data);

    form.reset();
    fields.forEach((field) => setError(field, ""));
    showFeedback(
      "success",
      "Recebemos sua mensagem. Em breve a equipe da LeFle retorna o contato."
    );
  });
})();
