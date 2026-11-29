document.addEventListener("DOMContentLoaded", function () {
    // 1. Menu Navigasi HP (Hamburger Menu)
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("active");
            menuToggle.classList.toggle("active");
        });
    }

    // 2. Menandai Menu Aktif Otomatis Berdasarkan URL
    const currentLocation = location.href;
    const menuItem = document.querySelectorAll("nav ul li a");

    for (let i = 0; i < menuItem.length; i++) {
        if (menuItem[i].href === currentLocation) {
            menuItem[i].style.color = "var(--primary)";
        }
    }
});
