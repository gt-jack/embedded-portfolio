# Embedded & Hardware Projects Portfolio — Design Doc

**Date:** 2026-12-25  
**Location:** `C:\Users\girid\.gemini\antigravity\scratch\embedded-portfolio`  
**Owner:** Giritharan R. (`gt-jack` / `@jack_projects`)

## Intent & Why
Build a standalone GitHub Pages portfolio showcasing Giritharan R.'s **embedded systems projects** alongside **other hardware/software builds**, modeled after the zero-build workflow of the existing `pcb-portfolio` site, with a fresh visual identity and a **YouTube link on every project**.

## Goals
- Zero-build static site (**pure HTML, CSS, JS**) deployable directly to GitHub Pages (`main` / root).
- **Lab / Oscilloscope Slate visual theme**: deep matte navy-charcoal background (`#0a0f1a`), animated subtle signal-grid/waveform canvas (respects `prefers-reduced-motion`), electric cyan (`#22d3ee`) and warm amber (`#f59e0b`) accents, `Space Grotesk` headings, and `JetBrains Mono` hardware spec tags.
- Clean metadata with zero leftover template placeholders.
- **Per-project YouTube link**: every project card and detail modal shows a clear **YouTube** action button (`youtubeUrl`, editable per project, defaulting to `https://www.youtube.com/@jack_projects`).
- Category filtering (`All`, `Embedded Systems`, `Display & UI`, `Power & PCB`, `Other Projects`) and live search.
- Project detail modal supporting **images, animated GIFs, and MP4 previews**, keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`), zoom/fullscreen, hardware spec badges (platform/MCU, tools/software, status/tags), and optional GitHub link + YouTube link.
- Built-in **Project Manager** (add, edit, delete, reorder projects; edit `youtubeUrl` and `githubUrl`; pick local preview media; export `data/projects.js` for permanent GitHub Pages updates).
- Pre-populated with starter projects from local scratch folders:
  - **ESP32 OLED Bitmap Animation** (`esp32_azhage_oled/azhage_preview.gif`)
  - **ESP32 TFT Intro Display** (`esp32_jack_projects_tft_intro/jack_projects_tft_preview.gif`)
  - **12V to 5V Regulator (KiCad)** (`12v-to-5v-regulator` specs, ready for board photos)

## Non-Goals
- No backend server, database, or Node.js build pipeline.
- No automatic upload/push to GitHub until the user explicitly asks to publish or confirms the repo name.
- No modification to the existing `pcb-portfolio` folder (only copying the profile photo if desired).

## Approaches Considered
1. **Pure HTML / CSS / JS (Selected)** — Zero build step, instant GitHub Pages deploy, preserves the familiar `data/projects.js` + in-browser Project Manager workflow from `pcb-portfolio`.
2. **Astro / Vite Static Site Generator** — Better multi-page templating, but requires Node.js, GitHub Actions for deployment, and drops the simple browser-based Project Manager.

## Technical Calls (Builder's Choices)
- Copy `profile-giritharan.jpg` from `pcb-portfolio/assets/` and the preview GIFs from `esp32_azhage_oled` and `esp32_jack_projects_tft_intro` into `embedded-portfolio/assets/` so the site is completely self-contained and works immediately on GitHub Pages.
- Include a crisp CSS-drawn schematic/regulator placeholder card when a project has no photos yet (so the KiCad 12V-to-5V entry looks polished until screenshots are added).
- Keep the Project Manager gated behind the same discreet toggle pattern as `pcb-portfolio` (or query string / button with optional password) using `localStorage` for local previews and a one-click `Export data/projects.js` download.
- Prepare a clean `README.md` with step-by-step GitHub Pages publishing instructions (and we can run `git init` / push to GitHub once the user shares/confirms the repository name).

## Verification Plan
- Open the site locally and verify zero console errors, responsive layout (desktop & mobile), category filtering, search, modal carousel (images/GIFs), YouTube link on every card and modal, and Project Manager add/edit/export flow.
