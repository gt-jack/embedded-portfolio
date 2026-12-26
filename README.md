# Embedded & Hardware Projects Index
pass:embedded-admin-2026

A zero-build, responsive portfolio website built with pure **HTML, CSS, and JavaScript** for **Giritharan R.** (`@jack_projects`), designed as a bold **Matte Black & Electric Yellow Embedded Index** with floating animated hardware modules (distinct from the green PCB site — no blue, no white, no brown, no green, ready for **GitHub Pages**).

## Features
- **Matte Black & Electric Yellow Design**: Pitch charcoal background (`#09090b`) with Fluke/logic-analyzer inspired electric yellow (`#facc15`) and tungsten white (`#f4f4f5`) accents, hairline rules, and `Instrument Serif` + `DM Sans` + `JetBrains Mono` typography.
- **Floating Hardware Modules Background**: Bold animated ESP32, OLED, MCU, HC-SR04, servo, buck regulator, resistor, capacitor, and gear silhouettes over dashed PCB routing traces with mouse and scroll parallax.
- **Grid & Datasheet Index Views**: Switch between a visual 2-column **Grid** and a compact numbered **Index** table.
- **YouTube Link on Every Project**: Every card, index row, and slide-over spec drawer includes a direct **YouTube** link (`youtubeUrl` + `youtubeLabel`), defaulting to `https://www.youtube.com/@jack_projects`.
- **Right Slide-Over Project Drawer**: Supports **JPG, PNG, WebP, GIF, and MP4/WebM** previews, keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`), full specs, build notes, YouTube button, and GitHub link.
- **Built-in Project Manager**: Click **Manage Projects** in the footer (or open `index.html?admin=1`). Default password: `embedded-admin-2026`. Export `data/projects.js` to save permanently for GitHub Pages.

## Structure
```text
embedded-portfolio/
├── index.html          # Main editorial page, slide-over drawer & manager modal
├── css/
│   └── styles.css      # Warm paper / ink / terracotta / olive design system
├── js/
│   └── app.js          # Grid/Index views, search, drawer, and Project Manager
├── data/
│   └── projects.js     # Profile, skills, and project entries
├── assets/             # Media files (avatar, project GIFs/photos/videos)
└── README.md
```

## Publish to GitHub Pages
```bash
git init
git add .
git commit -m "Deploy embedded projects index"
git branch -M main
git remote add origin https://github.com/gt-jack/YOUR_REPO_NAME.git
git push -u origin main
```
Then in GitHub: **Settings → Pages → Deploy from a branch → `main` / `(root)`**.
