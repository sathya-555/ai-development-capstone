const settingsForm = document.querySelector("#settings-form");
const formMessage = document.querySelector("#form-message");

settingsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";

  if (!settingsForm.reportValidity()) {
    return;
  }

  formMessage.textContent = "Your settings have been saved.";
});
