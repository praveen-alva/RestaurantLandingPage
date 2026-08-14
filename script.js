

const menuIcon = document.querySelector(".menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.addEventListener("click", () => {

    navbar.classList.toggle("active");

});


/* =========================
   CLOSE MOBILE MENU
========================= */

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

    });

});


/* =========================
   HEADER SCROLL EFFECT
========================= */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


/* =========================
   MENU FILTER
========================= */

const filters = document.querySelectorAll(".filter");
const menuCards = document.querySelectorAll(".menu-card");

filters.forEach(filter => {

    filter.addEventListener("click", () => {

        // Remove active class
        filters.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class
        filter.classList.add("active");

        const category = filter.dataset.category;

        menuCards.forEach(card => {

            const cardCategory = card.dataset.category;

            if (
                category === "all" ||
                category === cardCategory
            ) {

                card.style.display = "block";

                setTimeout(() => {
                    card.style.opacity = "1";
                    card.style.transform = "translateY(0)";
                }, 50);

            } else {

                card.style.opacity = "0";
                card.style.transform = "translateY(20px)";

                setTimeout(() => {
                    card.style.display = "none";
                }, 300);

            }

        });

    });

});


/* =========================
   SCROLL REVEAL
========================= */

const revealElements =
    document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);


revealElements.forEach(element => {

    observer.observe(element);

});


/* =========================
   BOOKING FORM
========================= */

const bookingForm =
    document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert(
        "🎉 Your reservation request has been submitted successfully!"
    );

    bookingForm.reset();

});


/* =========================
   CURRENT YEAR
========================= */

const year = new Date().getFullYear();

const copyright =
    document.querySelector(".copyright p");

if (copyright) {

    copyright.innerHTML =
        `© ${year} La Maison. All Rights Reserved.`;

}

