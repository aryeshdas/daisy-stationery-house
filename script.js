const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// Open and close the mobile navigation
menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("open");
});

// Close the menu after clicking a navigation link
navMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("open");
    });
});

// Automatically display the current year in the footer
document.getElementById("year").textContent =
    new Date().getFullYear();
    