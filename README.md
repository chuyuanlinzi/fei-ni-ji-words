# Phoenician Alphabet Site

Static-first bilingual site about the Phoenician alphabet.

## Chosen Stack

- `Astro`
- Static HTML output
- File-based content stored in GitHub
- Cloudflare-compatible build output
- Vitest for verification

## Current Scope

- English default site entry
- Chinese pages under `/zh-cn/`
- Content-focused page templates for overview, chart, history, influence, FAQ, references, and letter pages
- Second-wave English search entry pages for Hebrew influence, abjad classification, letter order, and letter names
- Third-wave English search entry pages for Phoenician vs Greek, timeline, right-to-left writing, and pronunciation
- Fourth-wave English pages for Dalet, He, Waw, Zayin, Phoenician vs Hebrew, and Phoenician vs Latin
- Deterministic metadata, canonical URLs, `hreflang`, `sitemap.xml`, `robots.txt`, and structured data
- Search Console verification, Cloudflare Web Analytics, and optional GA4 integration points

## Commands

- `npm install`
- `npm run dev`
- `npm run build`
- `npm test`

## Environment Variables

- `PUBLIC_SITE_ORIGIN`: production site origin used for canonical URLs and sitemap generation
- `PUBLIC_GOOGLE_SITE_VERIFICATION`: optional Google Search Console verification token
- `PUBLIC_CF_WEB_ANALYTICS_TOKEN`: optional Cloudflare Web Analytics token
- `PUBLIC_GA_MEASUREMENT_ID`: optional GA4 measurement ID

## Cloudflare Deployment

- `wrangler.toml` sets `pages_build_output_dir = "./dist"` for Cloudflare Pages
- `.github/workflows/cloudflare-pages.yml` runs tests, builds the static site, deploys preview builds for pull requests, and deploys production on pushes to `main`
- Required GitHub secrets:
  - `CLOUDFLARE_API_TOKEN`
  - `CLOUDFLARE_ACCOUNT_ID`
  - `CLOUDFLARE_PAGES_PROJECT_NAME`
  - `PUBLIC_SITE_ORIGIN`
  - `PUBLIC_GOOGLE_SITE_VERIFICATION` (optional)
  - `PUBLIC_CF_WEB_ANALYTICS_TOKEN` (optional)
  - `PUBLIC_GA_MEASUREMENT_ID` (optional)

## Traffic Observation

- Google Search Console:
  - tracks impressions, clicks, CTR, and query-level SEO visibility
  - submit `https://your-domain/sitemap.xml` after verification
- Cloudflare Web Analytics:
  - tracks visits, top pages, referrers, geography, and device mix
  - `/zh-cn/` paths naturally separate Chinese traffic from English traffic
- GA4:
  - optional for engagement-oriented metrics such as sessions and user behavior
  - does not block launch if omitted

## Operations

- Post-launch operations runbook: `docs/operations/post-launch-runbook.md`

## Launch Checklist

- Replace `https://example.com` with the real production domain via `PUBLIC_SITE_ORIGIN`
- Add Search Console verification token if Google verification will use meta-tag mode
- Add Cloudflare Web Analytics token
- Add GA4 measurement ID only if engagement tracking is needed at launch
- Confirm `sitemap.xml`, `robots.txt`, canonical URLs, and bilingual alternates on the deployed domain
- Check that English pages live at root paths and Chinese pages live under `/zh-cn/`
