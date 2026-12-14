const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Toggle the mobile navigation menu and update its accessibility state.
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", navLinks.classList.contains("active"));
});

// Close the mobile navigation menu when a navigation link is selected.
navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

// Close the mobile navigation menu with Escape and return focus to the menu button.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("active")) {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.focus();
  }
});
