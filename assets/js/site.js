(function () {
    "use strict";

    var root = document.documentElement;
    var header = document.querySelector("[data-site-header]");
    var themeToggle = document.querySelector("[data-theme-toggle]");
    var themeLabel = document.querySelector("[data-theme-label]");
    var themeIcon = document.querySelector("[data-theme-icon]");
    var menuToggle = document.querySelector("[data-menu-toggle]");
    var navLinks = document.querySelectorAll("[data-nav] a");
    var themeMeta = document.querySelector('meta[name="theme-color"]');

    function setTheme(theme, persist) {
        var isDark = theme === "dark";

        root.setAttribute("data-theme", theme);
        if (themeToggle) {
            themeToggle.setAttribute("aria-pressed", String(isDark));
            themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
        }
        if (themeLabel) {
            themeLabel.textContent = isDark ? "Light" : "Dark";
        }
        if (themeIcon) {
            themeIcon.textContent = isDark ? "☀" : "☾";
        }
        if (themeMeta) {
            themeMeta.setAttribute("content", isDark ? "#0b1220" : "#f6f8fc");
        }

        if (persist) {
            try {
                localStorage.setItem("theme", theme);
            } catch (error) {
                // The selected theme still works when storage is unavailable.
            }
        }
    }

    function closeMenu() {
        if (!header || !menuToggle) {
            return;
        }
        header.setAttribute("data-menu-open", "false");
        menuToggle.setAttribute("aria-expanded", "false");
    }

    setTheme(root.getAttribute("data-theme") || "light", false);

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            var nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
            setTheme(nextTheme, true);
        });
    }

    if (menuToggle && header) {
        menuToggle.addEventListener("click", function () {
            var isOpen = header.getAttribute("data-menu-open") === "true";
            header.setAttribute("data-menu-open", String(!isOpen));
            menuToggle.setAttribute("aria-expanded", String(!isOpen));
        });

        navLinks.forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 900) {
                closeMenu();
            }
        });
    }

    document.querySelectorAll("[data-year]").forEach(function (element) {
        element.textContent = String(new Date().getFullYear());
    });
})();
