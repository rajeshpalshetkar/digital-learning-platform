# Digital Learning Platform

A multi-course learning website by **Prasiddh Bharat**, designed for browser access today and future Android WebView packaging.

## Current foundation
- Responsive premium homepage
- Independent course folder architecture
- PWA manifest and service worker foundation
- Shared design system and navigation
- Static hosting compatible with Cloudflare Pages

## Planned structure
```
/
├── index.html
├── assets/
│   ├── css/
│   ├── js/
│   └── images/
├── courses/
│   └── google-news-mastery/
│       ├── index.html
│       ├── chapters/
│       ├── data/
│       └── assets/
├── ebooks/
├── manifest.json
└── service-worker.js
```

## Local preview
Open `index.html` with a local static server. For PWA testing, use localhost or HTTPS.

## Deployment
Connect this public repository to Cloudflare Pages:
- Framework preset: None
- Build command: leave empty
- Build output directory: `/`
- Production branch: `main`

Add the custom domain after the first successful deployment.

## Important
This is a static front-end platform. Do not commit API keys, passwords, private student information or other secrets to this public repository. Authentication, paid access, student accounts and secure progress sync require a separate backend when introduced.

## Branding
- Platform: Digital Learning Academy
- Publisher: Prasiddh Bharat
- Planned domain: `academy.prasiddhbharat.com`
