## Purpose

Define the minimum production observability needed to measure search visibility and site traffic after launch.

## Requirements

### Requirement: Search performance observability
The system SHALL support search performance monitoring through Google Search Console as the primary source for impressions, clicks, CTR, and query visibility.

#### Scenario: Search Console readiness
- **WHEN** the production site is launched
- **THEN** the site exposes the required public URLs and indexing artifacts needed for Search Console verification and sitemap submission

#### Scenario: Search visibility review
- **WHEN** the maintainer reviews post-launch SEO performance
- **THEN** they can inspect impressions, clicks, CTR, and top queries by page

### Requirement: Site traffic observability
The system SHALL support site-level traffic monitoring through Cloudflare Web Analytics for visits, top pages, referrers, and audience breakdowns.

#### Scenario: Traffic baseline availability
- **WHEN** the site is running in production
- **THEN** the maintainer can inspect visit and pageview-oriented traffic data for the public site

#### Scenario: Entry page visibility
- **WHEN** the maintainer reviews traffic data
- **THEN** they can identify top landing pages and major referrer sources

### Requirement: Optional engagement analytics support
The system SHALL allow optional GA4 instrumentation for engagement-oriented analysis without making GA4 a hard dependency for the first release.

#### Scenario: GA4 not enabled
- **WHEN** GA4 is not configured
- **THEN** the site still retains the required observability baseline through Search Console and Cloudflare Web Analytics

#### Scenario: GA4 enabled
- **WHEN** GA4 is configured later
- **THEN** the site can capture engagement-oriented behavior such as session engagement and scroll-related analysis

### Requirement: Language-aware monitoring
The system SHALL allow maintainers to distinguish English and Chinese traffic patterns after launch.

#### Scenario: Language segment review
- **WHEN** the maintainer reviews analytics data by page path
- **THEN** they can distinguish traffic patterns for English pages and `/zh-cn/` pages

#### Scenario: Content strategy review
- **WHEN** the maintainer compares page groups after launch
- **THEN** they can evaluate which language and which page class are gaining visibility first
