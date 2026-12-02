// =======================================
// FOOD FLOW - HOME PAGE JAVASCRIPT
// =======================================

document.addEventListener("DOMContentLoaded", function () {

    // Navbar Active Link
    const navLinks = document.querySelectorAll(".nav-link");

    const currentPage = window.location.pathname
        .split("/")
        .pop() || "index.html";

    navLinks.forEach(link => {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }

    });


    // Navbar Scroll Effect
    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", function () {

        if (navbar) {

            if (window.scrollY > 50) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }

        }

    });


    // Order Now Button
    const orderBtn = document.querySelector(".order-btn");

    if (orderBtn) {

        orderBtn.addEventListener("click", function () {
            window.location.href = "menu.html";
        });

    }


    // Explore Menu Button
    const exploreBtn = document.querySelector(".explore-btn");

    if (exploreBtn) {

        exploreBtn.addEventListener("click", function () {
            window.location.href = "menu.html";
        });

    }


    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // Mobile Menu Toggle
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            navMenu.classList.toggle("show");

        });

    }

});
