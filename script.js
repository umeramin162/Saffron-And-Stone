// Saffron & Stone — Lab 14 JavaScript interactions

// Mobile navigation: toggle the menu and update its accessibility state.
const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");

menuToggle.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

// Close the mobile menu after a navigation link is selected.
primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

// Menu filtering: show only cards matching the selected category.
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });

    menuCards.forEach((card) => {
      card.hidden = selectedCategory !== "all" &&
        card.dataset.category !== selectedCategory;
    });
  });
});

// Contact form validation using the DOM and browser events.
// This demo validates locally; connect a backend or form service to receive messages.
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

const validationFields = [
  { input: document.getElementById("fullName"), error: document.getElementById("nameError"), message: "Please enter at least 2 characters." },
  { input: document.getElementById("email"), error: document.getElementById("emailError"), message: "Please enter a valid email address." },
  { input: document.getElementById("message"), error: document.getElementById("messageError"), message: "Please enter at least 10 characters." }
];

function validateField(field) {
  const value = field.input.value.trim();
  let valid = field.input.checkValidity() && value.length > 0;

  if (field.input.id === "fullName") valid = value.length >= 2;
  if (field.input.id === "message") valid = value.length >= 10;
  if (field.input.id === "email") valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  field.input.classList.toggle("invalid", !valid);
  field.input.setAttribute("aria-invalid", String(!valid));
  field.error.textContent = valid ? "" : field.message;
  return valid;
}

validationFields.forEach((field) => {
  field.input.addEventListener("input", () => {
    validateField(field);
    formStatus.textContent = "";
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const allValid = validationFields.map(validateField).every(Boolean);

  if (!allValid) {
    formStatus.style.color = "#b64b42";
    formStatus.textContent = "Please correct the highlighted fields and try again.";
    const firstInvalid = contactForm.querySelector(".invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const guestName = document.getElementById("fullName").value.trim();
  formStatus.style.color = "#28704b";
  formStatus.textContent = `Thank you, ${guestName}! Your message passed validation. (Demo only — not sent.)`;
  contactForm.reset();
  validationFields.forEach((field) => {
    field.input.classList.remove("invalid");
    field.input.setAttribute("aria-invalid", "false");
    field.error.textContent = "";
  });
});

// Keep the footer year current.
document.getElementById("year").textContent = new Date().getFullYear();
