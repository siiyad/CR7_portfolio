# CR7 — The Standard

A cinematic football documentary about Cristiano Ronaldo, built as a frontend-first React site. Six chapter pages, an archive layer, licensed photography, verified motion and an optional, administrator-only research pipeline.

**Created by [Siyad](https://siiyad.vercel.app/)** · Canonical production origin: https://siiyad-cristiano-ronaldo.vercel.app/

## Stack

- React 19, TypeScript, Vite, React Router
- Framer Motion for editorial reveals and chapter transitions
- React Three Fiber / three.js for the lazy, visibility-gated 3D signature
- Vitest and Playwright
- One optional Vercel serverless function for Gemini research. The public site has no runtime backend dependency.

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

Playwright covers mobile Chrome and desktop Chrome. On a memory-constrained machine run one project at a time:

```sh
npm run test:e2e -- --project=mobile-chrome
npm run test:e2e -- --project=desktop-chrome
```

The scripts also run as `npm run typecheck` = `tsc -b`, with `api/`, `server/` and `scripts/` included in the same program. If Node reports a heap failure, use:

```sh
$env:NODE_OPTIONS='--max-old-space-size=4096'; npm run build
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Opening film, Madeira prologue, chapter index, 3D signature |
| `/portugal` | International career and the 5 November 2026 farewell |
| `/sporting-cp` | The first senior season |
| `/manchester-united` | Two separate acts: 2003–2009 and 2021–2022 |
| `/real-madrid` | The nine seasons and four European titles |
| `/juventus` | The Turin recalibration |
| `/al-nassr` | The active club chapter |
| `/trophy-room` | 36 team honours plus individual awards |
| `/statistics` | Career record with definitions and sources |
| `/timeline` | 1985 to December 2026, filterable |
| `/social` | Verified official channels |
| `/sources` | Photography, data, motion and AI provenance |

`vercel.json` rewrites unknown non-file routes to `index.html`, so every route also works on direct load with a 200.

## Architecture

- `src/config/site.ts` — canonical origin, creator, social image, snapshot. All absolute metadata derives from here.
- `src/data/` — the single source of truth for chapters, statistics, trophies, timeline, social links, media provenance and verified videos.
- `src/components/layout/` — header, mobile index, footer.
- `src/components/career/` — shared chapter hero and chapter navigation.
- `src/components/media/` — responsive attributed images, lightbox, native video player, verified archive cards.
- `src/components/three/` — lazy 3D signature with reduced-motion and off-screen fallback.
- `src/lib/ronaldo-research.ts` — pure research schema and validator.
- `api/ronaldo-research.ts` — protected serverless endpoint.
- `server/ronaldo-research.ts` — server-only Gemini runner.
- `scripts/refresh-ronaldo-data.ts` — local draft generator.
- `scripts/fetch_media.py` — regenerates licensed WebP variants and the media manifest.

## Editorial rules

The record is deliberately conservative:

- 988 senior goals and 1,350 senior appearances at the **10 December 2026** snapshot.
- 234 Portugal caps, 146 Portugal goals.
- 36 official team trophies; individual awards are counted separately.
- Manchester United is always two acts. No trophy from 2021–2022 and no merged era.
- Portugal retired from international football on 5 November 2026. Al Nassr remains the active club chapter, under contract to June 2027. The site never describes this as a club retirement.
- No all-career assist total or disputed all-career hat-trick total is asserted.
- No invented quotes, AI likenesses, fabricated video URLs or stale follower counts.

When a figure changes, edit the central data file and its verification date together, then rerun the tests.

## Photography and motion

Only authentic, licensed photography is used, with creator, source page and licence recorded in `src/data/media.ts`. The `/sources` page lists every photograph, data source and verified film.

- Photography: Wikimedia Commons derivatives served locally as WebP.
- Atmosphere film: generated locally from licensed photography and clearly captioned as derived imagery, not match footage.
- Archive video: verified official channel IDs with privacy-enhanced embeds or watch links. No autoplay archive embeds.

## Optional Gemini research

The research layer keeps career information checkable without giving AI publishing power. It requires a server-side key; the key is never exposed through Vite or the browser.

### Environment

Copy `.env.example` to `.env.local` (already gitignored) and fill in:

```sh
GEMINI_API_KEY=...
GEMINI_MODEL=gemini-3.8-flash
ADMIN_RESEARCH_TOKEN=...   # long random value
```

`ADMIN_RESEARCH_TOKEN` protects the endpoint. `GEMINI_API_KEY` is read only by `server/ronaldo-research.ts`. Never prefix either with `VITE_`.

### Local draft refresh

```sh
npm run data:refresh -- --topics "Al Nassr 2026-27 season,Portugal records"
npm run data:refresh -- --check   # configuration only, no API call
```

Output: `src/data/generated/ronaldo-research-draft.json` (gitignored). The command refuses to overwrite an existing draft without `--force`. It never edits `src/data/stats.ts`, `achievements.ts`, `timeline.ts` or any page.

### Endpoint

`POST /api/ronaldo-research` with `Authorization: Bearer $ADMIN_RESEARCH_TOKEN` and a JSON body such as:

```json
{ "topics": ["Al Nassr 2026-27 season", "Portugal records"] }
```

The endpoint is POST-only, returns 503 when unconfigured, 401 without the token, 429 after five requests per ten minutes per instance, and caches successful drafts for fifteen minutes. Requests are bounded to 4 KB; topics are capped at six; Gemini calls time out after 40 seconds with one retry for transient errors.

Responses are review drafts, not publications: `publishable: false`, every record `verificationStatus: "pending-review"`, `verifiedAt: null`, with source title, URL, publisher and retrieval timestamps. The schema lives in `src/lib/ronaldo-research.ts` and is tested in `src/lib/ronaldo-research.test.ts`.

If Gemini is missing, disabled, slow or returns unusable output, the website is unaffected. It continues to render the verified static snapshot, and the freshness label comes from the stored data date — never a fake "live" claim.

## Deployment

- Framework preset: Vite. Build `npm run build`, output `dist`.
- Set `GEMINI_API_KEY`, `GEMINI_MODEL` and `ADMIN_RESEARCH_TOKEN` in Vercel only if research is wanted.
- Route rewrites, API exclusion, long-lived `/assets`, `/images` and `/media` caching live in `vercel.json`.
- Update `src/config/site.ts`, `index.html`, `public/robots.txt` and `public/sitemap.xml` together if the canonical hostname changes.

This is an independent editorial project. It is not affiliated with Cristiano Ronaldo, any club, FIFA, UEFA or the Portuguese Football Federation.
