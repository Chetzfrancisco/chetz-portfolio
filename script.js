// ACTIVE NAVIGATION

const navLinks = document.querySelectorAll("nav a[href^='#']");

const sections = document.querySelectorAll(
    "#home, #about, #skills, #projects, #services, #contact"
);

function updateActiveNav() {
    let currentSection = "home";

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;

        if (window.scrollY >= sectionTop - 150) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle(
            "active", 
            link.getAttribute("href") === `#${currentSection}`
        );   
    });
}

window.addEventListener("scroll", updateActiveNav);
updateActiveNav();

// SCROLL REVEAL ANIMATION

const revealTargets = document.querySelectorAll(
    ".section-title, .about-text, .skill-card, .project-card, .service-card, .contact-container"
);

revealTargets.forEach(target => {
    target.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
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

revealTargets.forEach(target => {
    revealObserver.observe(target);
});

// SCROLL PROGRESS BAR

const progressBar = document.createElement("div");

progressBar.classList.add("scroll-progress-bar");

document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        (scrollTop / documentHeight) * 100;

    progressBar.style.width = progress + "%";

});

// SMART BACK-TO-TOP BUTTON
const backTOTopButton = document.querySelector(".back-to-top");
window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backTOTopButton.classList.add("show-button");
    } else {
        backTOTopButton.classList.remove("show-button");
    }
});