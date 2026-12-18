const navigation = document.querySelector(".site-nav");
const navigationToggle = document.querySelector(".nav-toggle");
const backToTopButton = document.querySelector(".back-to-top");
const yearElement = document.querySelector("#current-year");
const profilePhoto = document.querySelector(".profile-photo");
const portraitFrame = document.querySelector(".hero-portrait");
const navigationLinks = document.querySelectorAll(".site-nav a[href^='#']");
const pageSections = document.querySelectorAll("main section[id]");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

if (profilePhoto && portraitFrame) {
    const showPortrait = () => {
        portraitFrame.classList.toggle("has-image", profilePhoto.naturalWidth > 0);
    };

    profilePhoto.addEventListener("load", showPortrait);
    profilePhoto.addEventListener("error", showPortrait);
    showPortrait();
}

function closeNavigation() {
    if (!navigation || !navigationToggle) {
        return;
    }

    navigation.classList.remove("is-open");
    navigationToggle.setAttribute("aria-expanded", "false");
    navigationToggle.setAttribute("aria-label", "Open navigation menu");
}

if (navigation && navigationToggle) {
    navigationToggle.addEventListener("click", () => {
        const isOpen = navigationToggle.getAttribute("aria-expanded") === "true";
        navigationToggle.setAttribute("aria-expanded", String(!isOpen));
        navigationToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
        navigation.classList.toggle("is-open", !isOpen);
    });

    navigationLinks.forEach((link) => {
        link.addEventListener("click", closeNavigation);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeNavigation();
        }
    });
}

function updateScrollControls() {
    if (backToTopButton) {
        backToTopButton.classList.toggle("is-visible", window.scrollY > 400);
    }
}

window.addEventListener("scroll", updateScrollControls, { passive: true });
updateScrollControls();

if (backToTopButton) {
    backToTopButton.addEventListener("click", () => {
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
}

if ("IntersectionObserver" in window && pageSections.length > 0) {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            navigationLinks.forEach((link) => {
                if (link.hash === `#${entry.target.id}`) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        });
    }, {
        rootMargin: "-30% 0px -55% 0px",
    });

    pageSections.forEach((section) => sectionObserver.observe(section));
}