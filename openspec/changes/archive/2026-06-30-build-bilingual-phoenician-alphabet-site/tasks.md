## 1. Project foundation

- [x] 1.1 Select and document the static-first frontend stack for the site, with Cloudflare-compatible build output and GitHub-friendly content workflows
- [x] 1.2 Scaffold the application structure, package configuration, and baseline directories for pages, shared layouts, content, and static assets
- [x] 1.3 Configure the project so production builds can emit crawlable static HTML for public pages

## 2. Bilingual routing and page-type templates

- [x] 2.1 Implement the public routing model for the English default experience and Chinese pages under `/zh-cn/`
- [x] 2.2 Create reusable layout and template primitives for home, overview, chart, history, influence, FAQ, references, and letter-detail pages
- [x] 2.3 Add language-aware navigation and page identity handling without relying on client-side language switching

## 3. Content model and first-wave pages

- [x] 3.1 Define the file-based content model for pillar, cluster, and entity pages, including metadata fields needed by templates
- [x] 3.2 Create the first-wave English pages for home, overview, chart, Greek influence, Latin influence, origins, writing system, FAQ, references, Aleph, Beth, and Gimel
- [x] 3.3 Create the first-wave Chinese core pages for the bilingual launch subset under `/zh-cn/`
- [x] 3.4 Implement the reusable letter-detail page template so future Phoenician letters can be added consistently

## 4. Internal linking and page boundaries

- [x] 4.1 Add intentional internal links between pillar, cluster, and entity pages according to the explored content graph
- [x] 4.2 Verify that each first-wave page preserves a single primary search intent and does not collapse neighboring page roles
- [x] 4.3 Add related-reading sections or equivalent link surfaces for overview, topic, and letter-detail pages

## 5. Search optimization primitives

- [x] 5.1 Implement deterministic page metadata generation for titles, descriptions, headings, and canonical URLs
- [x] 5.2 Implement `hreflang` generation that only emits alternate links for real English/Chinese page pairs
- [x] 5.3 Generate `sitemap.xml` and `robots.txt` from the public page inventory
- [x] 5.4 Add structured data for site identity, breadcrumbs, and FAQ pages where applicable

## 6. Traffic observability

- [x] 6.1 Add the production integration points required for Google Search Console verification and sitemap submission
- [x] 6.2 Add Cloudflare Web Analytics instrumentation for site-level traffic monitoring
- [x] 6.3 Add optional GA4 integration points in a way that does not block launch when GA4 is not configured
- [x] 6.4 Verify that analytics and page paths allow maintainers to distinguish English and `/zh-cn/` traffic after launch

## 7. Cloudflare deployment and launch verification

- [x] 7.1 Configure the GitHub-to-Cloudflare deployment pipeline for preview and production builds
- [x] 7.2 Verify production behavior for crawlable HTML, canonical URLs, alternates, sitemap output, and public page availability
- [x] 7.3 Run a launch checklist covering first-wave page completeness, bilingual routing correctness, internal linking, and analytics readiness
