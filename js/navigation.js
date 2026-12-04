
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let navigationPending = false;

    const closeNavigationMenu = function () {
        navLinks.classList.remove("show");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
    };

    if (!prefersReducedMotion) {
        document.body.classList.add("page-transition-enter");
    }

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("show");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");

    });

    document.addEventListener("click", function (event) {
        const target = event.target;

        if (!navLinks.contains(target) && !menuToggle.contains(target)) {
            closeNavigationMenu();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && navLinks.classList.contains("show")) {
            closeNavigationMenu();
            menuToggle.focus();
        }
    });

    const links = navLinks.querySelectorAll("a");

    links.forEach(function (link) {

        link.addEventListener("click", function (event) {

            closeNavigationMenu();

            if (
                prefersReducedMotion ||
                event.defaultPrevented ||
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey ||
                link.target
            ) {
                return;
            }

            const destination = new URL(link.href, window.location.href);

            if (
                destination.origin !== window.location.origin ||
                (destination.pathname === window.location.pathname && destination.search === window.location.search)
            ) {
                return;
            }

            event.preventDefault();

            if (navigationPending) {
                return;
            }

            navigationPending = true;
            document.body.classList.remove("page-transition-enter");
            document.body.classList.add("page-transition-exit");

            window.setTimeout(function () {
                window.location.assign(destination.href);
            }, 220);

        });

    });

}
