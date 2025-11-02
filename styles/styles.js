document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(
    ".navbar a[data-section], .mobile-nav a[data-section]"
  );

  const contentSections = document.querySelectorAll(".content-section");

  const defaultSectionId = "home";

  const showSection = (sectionId) => {
    contentSections.forEach((section) => {
      section.classList.remove("active");
    });

    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
      targetSection.classList.add("active");
    }
  };

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();

      const sectionId = link.getAttribute("data-section");

      showSection(sectionId);
    });
  });

  showSection(defaultSectionId);
});
