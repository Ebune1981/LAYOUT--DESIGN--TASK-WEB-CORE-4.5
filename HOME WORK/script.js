const investorHints = {
  individual: "I am a natural person investing on my own behalf as a sole proprietor or individual.",
  business: "I am investing as a business or organization.",
  ira: "I am investing through an individual retirement account.",
  trust: "I am investing on behalf of a trust or estate."
};

const investorHint = document.querySelector("#investor-hint");
const form = document.querySelector("#signup-form");
const formStatus = document.querySelector("#form-status");

document.querySelectorAll('input[name="investor"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    investorHint.textContent = investorHints[radio.value];
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.classList.remove("error");

  if (!form.checkValidity()) {
    formStatus.textContent = "Please complete the required fields.";
    formStatus.classList.add("error");
    form.reportValidity();
    return;
  }

  formStatus.textContent = "Account details are ready to submit.";
  form.reset();
  investorHint.textContent = investorHints.individual;
});
