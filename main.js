const filmChapters = document.querySelectorAll(".film-chapter");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
    document.documentElement.classList.add("film-reveal-ready");
    const chapterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    filmChapters.forEach((chapter) => chapterObserver.observe(chapter));
}

const contactPreviewImage = document.querySelector("#contact-preview-image");
const contactEntries = document.querySelectorAll(".contact-entry");

contactEntries.forEach((entry) => {
    const showContactImage = () => {
        contactPreviewImage.src = entry.dataset.contactImage;
        contactPreviewImage.alt = entry.dataset.contactAlt;
    };

    entry.addEventListener("mouseenter", showContactImage);
    entry.addEventListener("focusin", showContactImage);
});

const seasonSections = [
    { id: "family", season: "summer", link: ".season-link--summer" },
    { id: "moments", season: "spring", link: ".season-link--spring" },
    { id: "inspirations", season: "autumn", link: ".season-link--autumn" },
    { id: "future", season: "winter", link: ".season-link--winter" }
];
const seasonLinks = document.querySelectorAll(".season-link");

const setActiveSeason = (season, linkSelector) => {
    document.body.dataset.season = season;
    seasonLinks.forEach((link) => link.classList.remove("is-active"));
    document.querySelector(linkSelector)?.classList.add("is-active");
};

if ("IntersectionObserver" in window) {
    const seasonObserver = new IntersectionObserver((entries) => {
        const visibleSection = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection) {
            const active = seasonSections.find((item) => item.id === visibleSection.target.id);
            if (active) setActiveSeason(active.season, active.link);
        }
    }, {
        threshold: [0.03, 0.12, 0.35],
        rootMargin: "-72px 0px -48% 0px"
    });

    seasonSections.forEach((item) => {
        const section = document.getElementById(item.id);
        if (section) seasonObserver.observe(section);
    });
}

const scrollToTopLink = document.querySelector(".scroll-to-top");

if (scrollToTopLink) {
    const updateScrollToTopVisibility = () => {
        scrollToTopLink.classList.toggle("is-visible", window.scrollY > 320);
    };

    window.addEventListener("scroll", updateScrollToTopVisibility, { passive: true });
    updateScrollToTopVisibility();
}
