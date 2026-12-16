# Digital Learning Platform

A mobile-first, Android app-like **Progressive Web App (PWA)** by **Prasiddh Bharat**, designed for browser access, Android Chrome installation, and GitHub Pages hosting under `/digital-learning-platform/`.

## Architecture Overview
- **Single-Page App Shell (`index.html` + `assets/js/app.js`)**: Instant hash-based navigation across **Home**, **Courses**, **My Learning**, **Library**, **Profile**, **Course Detail**, and **Distraction-Free Reader** without full-page reloads.
- **Android-First UX**: Fixed 5-tab Material Design 3 bottom navigation bar with safe-area spacing on mobile (`360px`–`430px`) and a 3-zone top navigation bar on desktop (`>= 900px`).
- **Multilingual UI (`assets/js/i18n.js`)**: Instant switching between **English** (default), **Hindi (हिन्दी)**, and **Marathi (मराठी)**.
- **Google News Mastery (`courses/google-news-mastery/`)**: Preserves the complete **11 Parts, 90 Chapters, and 4 Appendices** Marathi curriculum (`data/course-data.js`) with chapter completion tracking, bookmarks, ToC drawer, reading progress bar, font size controls, and Light/Cream/Dark reading modes.
- **Local Progress Store (`assets/js/store.js`)**: Persists enrolled courses, completed chapters, bookmarks, recently viewed lessons, and preferences in `localStorage` with JSON export/reset and clean adapter boundaries for future authentication and cloud sync.
- **PWA & Offline Support (`manifest.json`, `service-worker.js`, `offline.html`)**: Uses relative `./` paths and `self.registration.scope` so installation, icons (`192x192`, `512x512`, `maskable 512x512`, `180x180` Apple touch icon), and offline caching work seamlessly both at `/` and `/digital-learning-platform/`.

## Project Structure
```
/
├── index.html
├── offline.html
├── manifest.json
├── service-worker.js
├── assets/
│   ├── css/style.css
│   ├── js/
│   │   ├── app.js
│   │   ├── catalog-data.js
│   │   ├── i18n.js
│   │   └── store.js
│   └── images/
│       ├── favicon.svg
│       ├── icon-192.png
│       ├── icon-512.png
│       ├── icon-maskable-512.png
│       └── apple-touch-icon.png
└── courses/
    └── google-news-mastery/
        ├── index.html
        └── data/course-data.js
```

## GitHub Pages Deployment
1. Push the repository to the `main` branch (`rajeshpalshetkar/digital-learning-platform`).
2. The existing `.github/workflows/pages.yml` workflow deploys `.` directly to GitHub Pages.
3. Access at `https://rajeshpalshetkar.github.io/digital-learning-platform/`.
4. All asset links, manifest URLs, and service worker scopes resolve relatively (`./` and `../../`) for full `/digital-learning-platform/` compatibility.

## Local Development Preview
Run `npm install` then `npm run dev` (starts Express static server on port `3000`, serving both `/` and `/digital-learning-platform/`).
