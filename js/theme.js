const themeToggle = document.getElementById("themeToggle");
const rootElement = document.documentElement;

if (themeToggle) {
    const themeLabel = themeToggle.querySelector(".theme-toggle-label");
    const themeIcon = themeToggle.querySelector(".theme-toggle-icon");

    function updateThemeToggle() {
        const nextTheme = rootElement.dataset.theme === "dark" ? "light" : "dark";
        const label = "Switch to " + nextTheme + " mode";

        themeToggle.setAttribute("aria-label", label);
        themeToggle.title = label;

        if (themeLabel) {
            themeLabel.textContent = nextTheme.charAt(0).toUpperCase() + nextTheme.slice(1) + " mode";
        }

        if (themeIcon) {
            themeIcon.textContent = nextTheme === "light" ? "☼" : "☾";
        }
    }

    updateThemeToggle();

    themeToggle.addEventListener("click", function () {
        const nextTheme = rootElement.dataset.theme === "dark" ? "light" : "dark";
        rootElement.dataset.theme = nextTheme;
        updateThemeToggle();

        try {
            localStorage.setItem("codeflow-theme", nextTheme);
        } catch (error) {
            console.warn("Unable to save the theme preference.", error);
        }
    });
}
