function toggleMenu(){
    const menu = document.querySelector("nav ul");
    menu.classList.toggle("show");
}

/* Smooth scroll */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
/* ==============================
   Hilltop Graphic Design Script
   ============================== */

/* Mobile Menu Toggle */
function toggleMenu() {
    const nav = document.querySelector(".nav-links");
    nav.classList.toggle("active");
}

/* Smooth Scroll */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

        // Close mobile menu after click
        document.querySelector(".nav-links").classList.remove("active");
    });
});

/* Navbar Background Change on Scroll */
window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.background = "#000";
        navbar.style.boxShadow = "0 4px 10px rgba(0,0,0,0.4)";
    } else {
        navbar.style.background = "#111";
        navbar.style.boxShadow = "none";
    }
});

/* Simple Fade-In Animation on Scroll */
const revealElements = document.querySelectorAll(".card, .about, .contact");

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.style.opacity = "1";
            element.style.transform = "translateY(0)";
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
/* ==========================
   Hilltop Graphic Design JS
   ========================== */

/* Mobile Menu Toggle */
function toggleMenu() {
    const nav = document.querySelector(".nav-links");
    nav.classList.toggle("active");
}

/* Smooth Scroll */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

/* ==========================
   Portfolio Image Modal
   ========================== */

const portfolioImages = document.querySelectorAll(".portfolio-item img");

/* Create modal dynamically */
const modal = document.createElement("div");
modal.classList.add("image-modal");

const modalImg = document.createElement("img");
modal.appendChild(modalImg);

document.body.appendChild(modal);

/* Open modal */
portfolioImages.forEach(image => {
    image.addEventListener("click", () => {
        modal.style.display = "flex";
        modalImg.src = image.src;
    });
});

/* Close modal when clicking outside */
modal.addEventListener("click", () => {
    modal.style.display = "none";
});

/* Close with ESC key */
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        modal.style.display = "none";
    }
});
