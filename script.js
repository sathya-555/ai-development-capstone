function validateSettings({ name, email }) {
  const errors = {};
  const trimmedName = name.trim();
  const trimmedEmail = email.trim();

  if (!trimmedName) {
    errors.name = "Enter your name.";
  }

  if (!trimmedEmail) {
    errors.email = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = "Enter a valid email address, such as name@example.com.";
  }

  return errors;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { validateSettings };
}

if (typeof document !== "undefined") {
  const settingsForm = document.querySelector("#settings-form");
  const formMessage = document.querySelector("#form-message");
  const fields = {
    name: settingsForm.elements.namedItem("name"),
    email: settingsForm.elements.namedItem("email"),
  };
  const errorMessages = {
    name: document.querySelector("#name-error"),
    email: document.querySelector("#email-error"),
  };

  function showFieldError(fieldName, message) {
    const field = fields[fieldName];
    const errorMessage = errorMessages[fieldName];

    field.setAttribute("aria-invalid", String(Boolean(message)));
    errorMessage.textContent = message || "";
    errorMessage.hidden = !message;
  }

  settingsForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.textContent = "";

    const errors = validateSettings({
      name: fields.name.value,
      email: fields.email.value,
    });

    Object.keys(fields).forEach((fieldName) => {
      showFieldError(fieldName, errors[fieldName]);
    });

    const firstInvalidField = Object.keys(errors)[0];
    if (firstInvalidField) {
      fields[firstInvalidField].focus();
      return;
    }

    formMessage.textContent = "Your settings have been saved.";
  });

  Object.keys(fields).forEach((fieldName) => {
    fields[fieldName].addEventListener("input", () => {
      showFieldError(fieldName, "");
      formMessage.textContent = "";
    });
  });
}
