// Basic JavaScript for Marketplace Ciclismo

document.addEventListener("DOMContentLoaded", function () {
  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Simple alert for card buttons (placeholder for future functionality)
  const cardButtons = document.querySelectorAll(".card .btn");
  cardButtons.forEach((button) => {
    button.addEventListener("click", function () {
      alert(
        "Funcionalidade em desenvolvimento. Em breve você poderá ver detalhes do produto!"
      );
    });
  });
});
