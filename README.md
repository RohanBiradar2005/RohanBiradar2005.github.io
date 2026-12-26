# Developer Portfolio Template

A clean, responsive, zero-dependency personal portfolio website and open-source template built with semantic HTML, modern CSS, and vanilla JavaScript. Designed to work directly in any browser and deploy automatically to GitHub Pages.

## Features

- **Responsive Layout:** Adapts cleanly across desktop, tablet, and mobile viewports.
- **Dark & Light Theme:** Respects `prefers-color-scheme` and persists user selection in `localStorage`.
- **Interactive Project Filtering:** Filter project cards by category (`All`, `Web`, `Backend`, `Tools`).
- **Accessible Markup:** Includes skip-to-content link, keyboard focus indicators, and ARIA controls.
- **Zero Build Step:** Pure static HTML, CSS, and JavaScript—no bundler or runtime dependencies required.
- **GitHub Pages Ready:** Includes a GitHub Actions workflow in `.github/workflows/pages.yml`.

## Project Structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   └── bug_report.md
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── workflows/
│       └── pages.yml
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── CONTRIBUTING.md
├── LICENSE
├── README.md
├── SECURITY.md
└── index.html
```

## Quick Start

1. **Customize your profile and projects:**
   Open `index.html` and replace:
   - Your name, bio, and `profile.json` summary block
   - `https://github.com/your-username` with your GitHub profile URL
   - `you@example.com` with your contact email
   - The sample project cards with your actual repositories and descriptions

2. **Preview locally:**
   Open `index.html` directly in your browser, or run any local static server.

3. **Publish to GitHub & GitHub Pages:**
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
   Then in your GitHub repository go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.

## Contributing

Contributions, bug reports, and accessibility or styling improvements are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

Released under the [MIT License](LICENSE).
