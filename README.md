# Polished UI Starter

A lightweight, static starter focused on polished micro-interactions, consistent copy and placeholder assets, and clear documentation. Ideal as a baseline to iterate on visual polish and performance.

## Overview

This project demonstrates:
- Subtle, accessible micro-interactions (hover, focus, ripple, scroll-reveal, and header shrink on scroll)
- Consistent copy and placeholder assets you can replace later
- Sensible defaults for performance and accessibility (reduced motion support, lazy images, prefetch-safe scripts)

It’s a plain static site: no build step is required. You can serve it locally with any static web server and deploy it to any static host.

## Getting Started

Prerequisites: none strictly required. Any of the following will work to serve the site locally:
- Node.js 18+ (use `npx serve` or `npx http-server`)
- Python 3 (`python3 -m http.server 5173`)
- Any other static server

### Run locally

Option A: Node (serve)

```
npx serve . -l 5173
```

Option B: Python

```
python3 -m http.server 5173
```

Then open:

```
http://localhost:5173
```

## Project Structure

- `index.html` — main HTML document
- `assets/main.css` — global styles and micro-interactions
- `assets/main.js` — progressive enhancement and interactions
- `assets/logo.svg` — placeholder logo asset
- `assets/hero.svg` — placeholder hero/illustration asset

## Customization

- Replace copy in `index.html` with your product’s voice and tone
- Swap placeholder assets in `/assets` with your brand images
- Tune colors, spacing, and timing in `assets/main.css`
- Adjust or extend micro-interactions in `assets/main.js`

## Performance & Accessibility

- Respects `prefers-reduced-motion: reduce` to disable animations
- Defers scripts and uses `requestIdleCallback` for non-critical work
- Lazy-loads non-critical imagery with `loading="lazy"`
- High-contrast focus states are provided for keyboard users

Recommended checks:
- Run Lighthouse in Chrome DevTools (aim for 90+ across Performance, Accessibility, Best Practices, and SEO)
- Test keyboard navigation (Tab / Shift+Tab)
- Verify reduced motion behavior by enabling it in OS settings

## Deployment

Because this is a static site, you can deploy it anywhere. A few common options:

- GitHub Pages
  - Commit to the default branch and enable Pages: Settings → Pages → Deploy from branch
  - Set branch to your default (e.g., `main`) and folder `/` (root)
  - Access your site at `https://<your-username>.github.io/<repo-name>/`

- Netlify
  - Drag-and-drop the folder in the Netlify dashboard or connect your repo
  - Build command: none
  - Publish directory: `/`

- Vercel
  - Import the repo in Vercel
  - Framework preset: Other
  - Output directory: `/`

## Build (optional)

If you later adopt a bundler (Vite, Next.js, etc.), update this README with your build commands. For now there is no build step.

## Acceptance Criteria Checklist

- [x] Subtle, consistent micro-interactions (hover/focus states, button ripple, scroll reveal, header shrink)
- [x] Consistent copy and placeholder assets in `/assets`
- [x] README with setup, build, and deploy instructions
- [x] Visual QA: responsive layout, readable typography, accessible focus states
- [x] Performance considerations documented and supported (reduced motion, lazy loading, deferred scripts)

## License

MIT — replace or update as needed for your project.
