# CR7 — The Legacy

A frontend-only, cinematic football-history website dedicated to Cristiano Ronaldo. Built with React, TypeScript, Vite, React Router, Framer Motion and a lazy-loaded React Three Fiber hero.

**Created by Siyad** · https://siiyad.vercel.app/

## Run locally

```sh
npm install
npm run dev
```

## Quality commands

```sh
npm run typecheck
npm run lint
npm run test
npm run build
npm run test:e2e
```

Playwright projects cover mobile Chrome and desktop Chrome. Run them separately on resource-constrained machines:

```sh
npm run test:e2e -- --project=mobile-chrome
npm run test:e2e -- --project=desktop-chrome
```

## Architecture

- `src/components/layout`: header, footer and scroll handling.
- `src/components/career`: shared chapter hero.
- `src/components/media`: responsive images with attribution.
- `src/components/trophies`: filterable trophy room.
- `src/components/stats`: statistics dashboard and methodology.
- `src/components/timeline`: interactive career timeline.
- `src/components/three`: lazy-loaded CR7 legacy mark with a reduced-motion path and fallback.
- `src/data`: typed, centralized football content and media provenance.
- `src/pages`: unique chapter and data pages.
- `scripts/fetch_media.py`: downloads and optimizes authentic Wikimedia Commons photography, preserving provenance.

## Data updates

Current football snapshot: **10 December 2026**.

- Career totals: `src/data/stats.ts`.
- Chapter and current-season figures: `src/data/chapters.ts` and the relevant page.
- Trophies: `src/data/achievements.ts`.
- Timeline: `src/data/timeline.ts`.

The snapshot is deliberately dated. Update changing figures and verification dates together. Do not add all-career assist totals or a disputed hat-trick total without a clear counting methodology.

## Media provenance

Only authentic photography with a creator, source page and license is used. Run:

```sh
python scripts/fetch_media.py
```

This regenerates responsive WebP variants and `src/data/media-manifest.json`. The `/sources` page displays author, license and original source links. Replace the file map in the script if a photo changes.

Large future video or 3D assets should be stored on a public CDN (for example Cloudinary or Cloudflare R2), not bundled into Vercel. The current 3D mark is procedural geometry, not a downloaded model.

## Deployment

The app is Vercel-compatible:

- Framework: Vite.
- Build: `npm run build`.
- Output: `dist`.
- SPA rewrites and cache headers: `vercel.json`.
- No backend, database or secrets.
- Sitemap and robots: `public/sitemap.xml`, `public/robots.txt`.

Set the production hostname in `src/hooks/useSeo.ts`, `index.html`, `public/robots.txt` and `public/sitemap.xml` when deploying a custom domain.
