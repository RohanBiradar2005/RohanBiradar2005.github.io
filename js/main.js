(() => {
  const THEME_STORAGE_KEY = "portfolio-theme";
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeLabel = document.getElementById("theme-label");

  /**
   * Apply and optionally persist the active color theme.
   * @param {"dark" | "light"} theme
   * @param {boolean} persist
   */
  function applyTheme(theme, persist = false) {
    root.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    if (themeIcon && themeLabel && themeToggle) {
      themeIcon.textContent = isDark ? "☀" : "☾";
      themeLabel.textContent = isDark ? "Light" : "Dark";
      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
      );
    }
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch {
        // Ignore storage errors in restricted browsing contexts.
      }
    }
  }

  function initTheme() {
    let savedTheme = null;
    try {
      savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      savedTheme = null;
    }

    if (savedTheme === "dark" || savedTheme === "light") {
      applyTheme(savedTheme);
    } else if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: light)").matches
    ) {
      applyTheme("light");
    } else {
      applyTheme("dark");
    }

    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        const nextTheme =
          root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(nextTheme, true);
      });
    }
  }

  function initMobileNav() {
    const navToggle = document.querySelector(".nav-toggle");
    const primaryNav = document.getElementById("primary-nav");
    if (!navToggle || !primaryNav) return;

    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      primaryNav.classList.toggle("is-open", !expanded);
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("is-open");
      });
    });
  }

  function initProjectFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".project-card");
    if (!buttons.length || !cards.length) return;

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.getAttribute("data-filter") || "all";
        buttons.forEach((btn) => btn.classList.remove("is-active"));
        button.classList.add("is-active");

        cards.forEach((card) => {
          const category = card.getAttribute("data-category");
          const visible = filter === "all" || category === filter;
          card.hidden = !visible;
        });
      });
    });
  }

  function initContactActions() {
    const copyBtn = document.getElementById("copy-email-btn");
    const emailLink = document.getElementById("contact-email-link");
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");

    if (copyBtn && emailLink) {
      copyBtn.addEventListener("click", async () => {
        const emailText = emailLink.textContent?.trim() || "";
        if (!emailText) return;
        try {
          await navigator.clipboard.writeText(emailText);
          copyBtn.textContent = "Copied";
          setTimeout(() => {
            copyBtn.textContent = "Copy";
          }, 2000);
        } catch {
          copyBtn.textContent = "Copy failed";
        }
      });
    }

    if (form && status) {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = document.getElementById("sender-name")?.value.trim() || "";
        const email = document.getElementById("sender-email")?.value.trim() || "";
        const message =
          document.getElementById("sender-message")?.value.trim() || "";

        if (!name || !email || !message) {
          status.textContent = "Please fill in your name, email, and message.";
          return;
        }

        const recipient =
          emailLink?.getAttribute("href")?.replace(/^mailto:/i, "") ||
          "shivajibiradar69@gmail.com";
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\n\n${message}`
        );

        status.textContent = "Opening your email client...";
        window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
      });
    }
  }

  function initYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  initTheme();
  initMobileNav();
  initProjectFilters();
  initContactActions();
  initYear();
})();
