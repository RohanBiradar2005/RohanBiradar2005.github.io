# Rohan Shivaji Biradar — Developer Portfolio

Personal portfolio website for **Rohan Shivaji Biradar** (Data Science, Machine Learning & Risk Analytics), built with semantic HTML, modern CSS, and vanilla JavaScript. Designed to work with zero build tools and deploy automatically to GitHub Pages.

## Features

- **Responsive Layout:** Adapts cleanly across desktop, tablet, and mobile viewports.
- **Dark & Light Theme:** Respects `prefers-color-scheme` and persists user selection in `localStorage`.
- **Interactive Project Filtering:** Filter project cards by category (`All`, `Machine Learning`, `SQL & BI`, `Web`).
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

1. **Update links or add new projects:**
   Edit `index.html` to link individual project repositories once published, or adjust sections in `css/styles.css` and `js/main.js`.

2. **Preview locally:**
   Open `index.html` directly in your browser, or run any local static server.

3. **Publish to GitHub & GitHub Pages:**
   ```bash
   git remote add origin https://github.com/RohanBiradar2005/<your-repo>.git
   git push -u origin main
   ```
   Then in your GitHub repository go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.

## Contributing

Contributions, bug reports, and accessibility or styling improvements are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

Released under the [MIT License](LICENSE).
