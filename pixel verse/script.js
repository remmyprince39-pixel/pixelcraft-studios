
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Mobile navigation
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Automatically update the copyright year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form
const contactForm = document.getElementById("contactForm");

// Uganda WhatsApp number in international format
const WHATSAPP_NUMBER = "256727471107";

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const project = document.getElementById("project").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !project || !message) {
    alert("Please complete all the fields.");
    return;
  }

  const whatsappMessage =
    "Hello PixelCraft Studios!\n\n" +
    "My name is: " + name + "\n" +
    "My email: " + email + "\n" +
    "Project needed: " + project + "\n\n" +
    "Project details:\n" + message;

  const whatsappLink =
    "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(whatsappMessage);

  window.open(whatsappLink, "_blank", "noopener,noreferrer");
});
