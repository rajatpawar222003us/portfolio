# Rajat Pawar · Portfolio

Personal portfolio site built with [Astro](https://astro.build). It's fully static and has no backend.

## Run it

```powershell
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Where things live

| Path | What |
|---|---|
| `src/data/site.ts` | Name, contact links, project cards, Atlas app list, skills. Edit this first. |
| `src/pages/index.astro` | Homepage: hero, projects, about, contact |
| `src/pages/projects/toledo-atlas/` | Flagship case study: overview plus one walkthrough page per app (`src/data/atlas.ts`) |
| `src/pages/projects/pjm-datacenter-load.astro` | Energy case study (`src/data/pjm.ts`) |
| `src/components/Walkthrough.astro`, `Shot.astro` | Chapter and step walkthrough with a progress dock, and framed screenshots that open full size |
| `src/components/Hero.astro` | Dark contour-map header used on every page |
| `src/styles/global.css` | Colors, type and shared components |
| `src/assets/` | Screenshots and figures, which Astro turns into optimized WebP at build time |
| `public/emblems/` | Toledo app icons, copied from `toledo-atlas/design/emblems/` |

## Adding a project

1. Add an entry to `projects` in `src/data/site.ts`.
2. Put screenshots in a folder under `src/assets/` (add it to the glob in `src/lib/shots.ts`) and add a feature card to `src/pages/index.astro`.
3. Copy `src/pages/projects/pjm-datacenter-load.astro` and `src/data/pjm.ts`, then rewrite the chapters and steps.

## Deploying

`npm run build` writes plain HTML to `dist/`, which can be served by Netlify, Vercel, Cloudflare Pages or GitHub Pages.
