# Akshay Pujeri: IT Support & Network Engineer Portfolio

A single-page portfolio built with Next.js (App Router) and Tailwind CSS. It presents an entry-level IT support and network engineer with a security background: a dark, technical look, a featured IPSec VPN project, and an interactive troubleshooting walkthrough in the hero.

## Features

- Hero with a step-by-step troubleshooting console (you run each check yourself)
- About, Projects, Experience, Skills and Contact sections
- Dark theme by default with a light theme toggle (remembered per browser)
- Responsive layout, visible keyboard focus, reduced-motion support
- No environment variables, no external services, no web font downloads

## Local setup

Requires Node.js 18.17 or newer.

```bash
npm install && npm run dev
```

Open http://localhost:3000.

## Editing content

All text lives in `data/content.js`. The walkthrough steps are in `components/Console.js`. Colors are CSS variables in `app/globals.css`.

## Structure

```
app/          layout, page, global styles
components/   Console (hero walkthrough), ThemeToggle
data/         content.js (all copy)
```
