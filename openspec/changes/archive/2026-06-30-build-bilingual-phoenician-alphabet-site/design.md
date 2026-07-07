## Context

The project currently has planning scaffolding but no application code, no deployment pipeline, and no existing content system. The target product is a bilingual knowledge site about the Phoenician alphabet, with English as the default language and Chinese as a secondary language. The site must be maintained in GitHub, deployed on Cloudflare, and intentionally designed for Google Search discoverability from the beginning.

The explored solution space has already converged on several constraints:

- The site is content-heavy rather than feature-heavy.
- Static-first delivery is preferred over SSR complexity.
- English is the default entry language, but Chinese pages must be first-class pages with stable URLs rather than dynamic translation overlays.
- The content model must support pillar pages, cluster pages, and entity pages with strong internal linking.
- Search performance and traffic need to be observable from launch through Search Console and Cloudflare Web Analytics, with optional GA4 for behavior analysis.

Stakeholders are primarily the site owner/content maintainer and future search visitors. There is no current need for user accounts, comments, or server-side personalization.

## Goals / Non-Goals

**Goals:**

- Define a static-first bilingual site architecture that is simple to host on Cloudflare and maintain in GitHub.
- Establish deterministic language routing for English and Chinese pages.
- Define a reusable content model for home, overview, chart, history, influence, FAQ, references, and letter-detail pages.
- Bake in SEO fundamentals, including metadata, canonical URLs, `hreflang`, structured data, sitemap generation, and strong internal linking.
- Provide a minimal but sufficient observability baseline for indexing, search traffic, visits, and engagement.

**Non-Goals:**

- Adding user accounts, comments, search personalization, or any database-backed product features.
- Building a generic CMS or editor UI.
- Requiring SSR, edge rendering, or Workers-based application logic for the first release.
- Completing all 22 letter-detail pages in the first launch wave.
- Adding every possible analytics provider or custom data pipeline at launch.

## Decisions

### 1. Use a static-first architecture with file-based content

Decision:
- The site SHALL be built as a static-first content site with file-based source content stored in GitHub.

Rationale:
- The content is mostly explanatory and reference-oriented, so static HTML gives the best baseline for crawlability, performance, and maintenance simplicity.
- File-based content aligns with the desired GitHub workflow and avoids introducing a CMS before it is needed.

Alternatives considered:
- SSR/edge-rendered app on Cloudflare Workers: rejected because it adds operational complexity without improving the first release's core SEO requirements.
- Pure SPA: rejected because it weakens SEO fundamentals and increases rendering risk.

### 2. Use explicit language paths with English as the default experience

Decision:
- The site SHALL use stable language-specific paths, with English as the default landing experience and Chinese under `/zh-cn/`.
- English pages MAY live at `/` and direct English content paths, while Chinese pages SHALL live under `/zh-cn/`.

Rationale:
- Stable language URLs are the safest model for indexing and `hreflang`.
- English-default aligns with the larger target search market while still supporting Chinese expansion.

Alternatives considered:
- Query-parameter language switching: rejected because it is weaker for SEO and harder to reason about canonicals.
- Client-only locale switching: rejected because it obscures true page identity from crawlers.

### 3. Model content as pillar, cluster, and entity pages

Decision:
- The initial site SHALL be organized around three page classes:
  - pillar pages for top-level understanding,
  - cluster pages for topic-specific explanations,
  - entity pages for letter-detail entries.

Rationale:
- This structure matches the explored keyword strategy and creates a tractable internal-link graph.
- It prevents large overview pages from swallowing every related topic and supports long-tail growth through entity pages.

Alternatives considered:
- Blog-style chronological publishing: rejected because it weakens topical authority and creates poor navigation for a subject-focused site.
- Single encyclopedic page: rejected because it collapses multiple search intents into one target.

### 4. Launch with a constrained but complete first-wave page set

Decision:
- The first implementation wave SHALL prioritize a complete network of overview and supporting pages before expanding all letter-detail pages.
- The launch set SHALL center on:
  - home,
  - overview,
  - alphabet chart,
  - Greek influence,
  - Latin influence,
  - origins,
  - writing system,
  - FAQ,
  - references,
  - and first letter-detail pages for Aleph, Beth, and Gimel.

Rationale:
- A small but coherent network is better for quality than thin coverage across all 22 letters.
- This sequencing matches YAGNI and reduces the risk of low-value placeholder content.

Alternatives considered:
- Publishing all 22 letter pages immediately: rejected because it would likely force thin or repetitive pages at launch.

### 5. Treat SEO as a first-class product behavior, not a post-processing step

Decision:
- Every page type SHALL define its own metadata behavior, canonical behavior, internal-link rules, and structured-data strategy.
- Only real bilingual page pairs SHALL emit `hreflang` alternates.

Rationale:
- The biggest SEO failures for bilingual content sites usually come from weak routing, duplicate content, or invalid alternate mappings.
- Making page-type rules explicit keeps content boundaries and metadata behavior consistent.

Alternatives considered:
- Adding metadata ad hoc per page during implementation: rejected because it creates drift and inconsistent quality.

### 6. Use minimal observability layers with clear responsibilities

Decision:
- Search Console SHALL be the source of truth for search impressions, clicks, CTR, and query visibility.
- Cloudflare Web Analytics SHALL be the source of truth for site-level visits, top pages, referrers, and device/country breakdowns.
- GA4 MAY be added as an optional engagement layer for scroll, engaged sessions, and outbound click behavior.

Rationale:
- This separation keeps the analytics surface small while still covering the full funnel from search result to on-site visit.

Alternatives considered:
- GA4 alone: rejected because it cannot replace Search Console for SEO visibility.
- Heavy custom event instrumentation from day one: rejected because it adds implementation overhead before the content baseline is live.

## Risks / Trade-offs

- [Static-first architecture limits future dynamic features] → Mitigation: keep routing and content abstractions modular so interactive features can be layered later without rewriting content pages.
- [Bilingual coverage can drift if Chinese pages lag too far behind] → Mitigation: emit alternates only for real pairs and prioritize Chinese for core pages first.
- [Thin entity pages can damage perceived quality] → Mitigation: launch only the first three letter pages and expand only when each page meets the content template standard.
- [SEO intent overlap between overview and topic pages] → Mitigation: preserve strict content boundaries and unique page roles per URL.
- [Analytics fragmentation across tools] → Mitigation: define which questions each tool answers and keep the launch dashboard focused on a small core metric set.

## Migration Plan

1. Scaffold the chosen static-capable frontend stack and repository structure.
2. Implement bilingual routing, shared layout primitives, and page-type templates.
3. Add content collections and create the first-wave English pages.
4. Add the first-wave Chinese core pages.
5. Add SEO primitives: metadata, canonicals, `hreflang`, sitemap, robots, and structured data.
6. Configure Cloudflare deployment from GitHub.
7. Configure Search Console and Cloudflare Web Analytics, then verify the production deployment.
8. Roll back by reverting the deployment to the last known good build and disabling analytics snippets if instrumentation causes issues.

## Open Questions

- Which static-capable framework should be selected for implementation, with Astro currently the leading candidate?
- Should English content live at both `/` and `/en/...`, or should `/` resolve only to the English home page while internal English content lives on root-level paths without `/en/`?
- Which initial public sources and references should be treated as the canonical first-wave bibliography for the site?
