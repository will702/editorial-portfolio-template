# Editorial Portfolio Template

A minimalist, editorial developer portfolio boilerplate built with **React 19, TypeScript, and Vite** — zero CSS framework bloat, warm light/dark themes, 5 curated accent presets, route-level code splitting, and a standalone **A4 print/PDF portfolio** at `/print`.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fwill702%2Feditorial-portfolio-template)

## Features

- **100% Data-Driven** — Edit files in `src/data/` to customize your name, bio, projects, awards, certifications, experience, GitHub repos, and contact channels without touching component code.
- **Editorial Light & Dark Mode** — Resolves theme before first paint (zero flash) and follows system preference automatically.
- **5 Curated Accent Presets** — Switch `themePreset` in `src/data/site.ts` between `'plum'`, `'forest'`, `'cobalt'`, `'terracotta'`, and `'slate'` (all WCAG AA contrast checked in light & dark modes).
- **Rich Project Case Studies** — Supports poster images, auto-playing videos, YouTube lite embeds, and device frames (`browser`, `mac`, `ipad`, `phone`, `plain`).
- **Live Local Clock** — Displays your real-time local clock on `/contact` using any IANA timezone (`America/Los_Angeles`, `Asia/Jakarta`, `Europe/London`, etc.).
- **Built-in A4 PDF Portfolio (`/print`)** — Clean printable resume/portfolio layout with a headless Chrome export script (`npm run pdf`).
- **Fast & Accessible** — Route-level lazy loading (`React.lazy`), skip-to-content link, keyboard-accessible tabs, `prefers-reduced-motion` support, and per-route SEO `<title>` / `<meta>` tags.
- **Zero-Config Deployment** — Ships with GitHub Actions for GitHub Pages (auto-detects your repo name), `vercel.json` for Vercel, and `public/_redirects` for Cloudflare Pages / Netlify.

---

## Quick Start

1. Click **"Use this template"** at the top of this GitHub repository (or clone it directly):

   ```bash
   git clone https://github.com/will702/editorial-portfolio-template.git my-portfolio
   cd my-portfolio
   ```

2. Install dependencies and start the dev server:

   ```bash
   npm install
   npm run dev
   ```

3. Open `http://localhost:5173`.

---

## 5-Minute Customization Guide

All personal content lives in `src/data/` and `public/`:

| File | What to edit |
| :--- | :--- |
| `src/data/site.ts` | Name, monogram, headline, bio, city, IANA timezone, reply hours, `themePreset`, SEO metadata, and social/contact channels |
| `src/data/projects.ts` | Projects, case study stories (`problem`, `approach`, `result`), tech stacks, metrics, links, and media |
| `src/data/experience.ts` | Work experience timeline and education |
| `src/data/awards.ts` | Awards, hackathon placements, and optional proof certificates |
| `src/data/certifications.ts` | Verified certifications and credential links |
| `src/data/academics.ts` | Academic records, scholarships, and honors |
| `src/data/github.ts` | Highlighted open-source repos shown on the homepage |
| `index.html` | Static `<title>`, OpenGraph meta tags, and favicon path |
| `public/portrait.svg` | Replace with your own photo (e.g. `public/portrait.jpg`) and update `site.portrait` in `src/data/site.ts` |
| `public/favicon.svg` | Customize the monogram letter and color |

> **Tip:** Empty `awards` or `githubRepos` arrays automatically hide their sections on the homepage.

### Changing the Accent Color

In `src/data/site.ts`, change `themePreset`:

```ts
themePreset: 'cobalt', // 'plum' | 'forest' | 'cobalt' | 'terracotta' | 'slate'
```

Or define your own tokens directly in `src/index.css`.

### Exporting the A4 PDF Portfolio

1. Build and start the preview server:
   ```bash
   npm run build
   npm run preview
   ```
2. In another terminal, export `/print` to `public/portfolio.pdf`:
   ```bash
   npm run pdf
   ```
   Set `CHROME_PATH` if Chrome/Chromium is in a custom location, or `PDF_OUT` to customize the output path.

---

## Deployment

### GitHub Pages (Automatic)
1. Push to `main`.
2. In your repository settings, go to **Settings → Pages → Source** and choose **GitHub Actions**.
3. The included `.github/workflows/deploy-pages.yml` automatically sets `VITE_BASE_PATH` to your repository name and deploys `dist/`.

### Vercel / Cloudflare Pages / Netlify
- **Build command:** `npm run build`
- **Output directory:** `dist`
- SPA routing fallbacks are preconfigured via `vercel.json` and `public/_redirects`.

---

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run lint` | Run Oxlint |
| `npm run preview` | Preview the production build locally |
| `npm run pdf` | Export `/print` to an A4 PDF via headless Chrome |

---

## License

MIT © [Gregorius Willson](https://github.com/will702)
