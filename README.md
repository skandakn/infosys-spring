# Infosys Springboard — Version control with GIT Mobile Web App

Interactive mobile-first web experience replicating the email-to-course-to-certificate flow for **Version control with GIT**, branded as **Infosys Springboard**.

## Quick Start

```bash
npm install
npm run build
npm start
```

Server defaults to port `8091` and prints both `http://127.0.0.1:8091` and your Wi-Fi LAN URL for mobile viewing.

## Routes

- `/` — Website landing flow (Skeleton -> App shell -> Digital Assistant robot intro -> `Version control with GIT` course page)
- `/email` — Simulated email notification view with clickable `here` link
- `/certificate` — Interactive A4 Landscape Certificate Viewer with QR verification link
- `/verify/:id` — Certificate verification page
- `/customize` — Customize recipient name, course title, author, and dates
- `/api/certificate.pdf` — Server-generated A4 Landscape PDF certificate
