# LAHARI — Personal Developer Portfolio

A custom Midnight Lavender portfolio for Vulavala Srilakshmi Lahari, built with semantic HTML, CSS, and vanilla JavaScript.

## Run locally with VS Code Live Server

1. Open the `lahari-portfolio` folder in Visual Studio Code.
2. Install the **Live Server** extension if needed.
3. Open `index.html`, then choose **Go Live** in the status bar (or right-click and choose **Open with Live Server**).
4. The site opens in your browser and refreshes when files are saved.

No build step or package installation is required. You can also open `index.html` directly in a modern browser.

## Publish with GitHub Pages

This repository includes a GitHub Actions workflow at `.github/workflows/deploy-pages.yml`. Push the project to the `main` branch of `sreelakshmilaharivulavala-pixel/PERSONAL-DEVELOPER-PORTFOLIO`, then in the repository open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source if it is not already selected. The workflow deploys the site on each push.

The expected Pages URL is `https://sreelakshmilaharivulavala-pixel.github.io/PERSONAL-DEVELOPER-PORTFOLIO/`. It becomes live after the first successful workflow deployment.

## Structure

```text
lahari-portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/
    │   ├── profile.jpg
    │   ├── about.jpg
    │   └── projects/
    │       ├── mindtrack.jpg
    │       ├── visiontrust.jpg
    │       └── translator.jpg
    ├── certificates/
    └── resume/
        └── Lahari.pdf
```

The JPG files supplied in `assets/images/` are local, original illustration placeholders. Replace `profile.jpg` with a personal portrait and `about.jpg` or the project images with your own photography and screenshots when available. Certificate cards currently show details from the resume; no certificate files or individual project repository URLs were supplied.

The resume download points to the supplied PDF. The contact form performs browser-side validation only; it does not send or store messages. Connect a backend or email service to enable delivery. Google Fonts load when online, with local system-font fallbacks.
