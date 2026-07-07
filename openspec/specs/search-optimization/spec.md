## Purpose

Define the crawlability, metadata, and structured search signals required for strong organic search performance.

## Requirements

### Requirement: Deterministic page metadata
The system SHALL generate page-specific SEO metadata for each public page, including unique titles, descriptions, and language-appropriate page headings.

#### Scenario: Unique metadata per page
- **WHEN** two different public pages are rendered
- **THEN** each page has its own title and description aligned with its search intent

#### Scenario: Metadata matches page intent
- **WHEN** a page is rendered
- **THEN** its title, main heading, URL, and opening section describe the same primary topic

### Requirement: Canonical and alternate language behavior
The system SHALL emit canonical URLs for all public pages and SHALL emit `hreflang` alternates only for real bilingual page pairs.

#### Scenario: Canonical self-reference
- **WHEN** a public page is rendered
- **THEN** it includes a canonical URL pointing to its official public URL

#### Scenario: Real bilingual pair
- **WHEN** both English and Chinese versions of a page are published
- **THEN** each page emits alternate language references to the other published page

#### Scenario: Missing translation
- **WHEN** a page has no published translation
- **THEN** the page does not emit an alternate language reference to a nonexistent counterpart

### Requirement: Crawl and index artifacts
The system SHALL publish the indexing artifacts required for discovery and crawl control, including `sitemap.xml` and `robots.txt`.

#### Scenario: Sitemap availability
- **WHEN** the production site is deployed
- **THEN** a sitemap is publicly available and lists the canonical public pages

#### Scenario: Robots availability
- **WHEN** the production site is deployed
- **THEN** a `robots.txt` file is publicly available for crawler guidance

### Requirement: Structured data by page type
The system SHALL emit structured data appropriate to the page type so search engines can better understand the site and its content.

#### Scenario: Home and site identity
- **WHEN** the home page is rendered
- **THEN** it includes site-level structured data for website identity

#### Scenario: Breadcrumb visibility
- **WHEN** a content page is rendered
- **THEN** it includes breadcrumb-appropriate structured data for its page hierarchy

#### Scenario: FAQ structured data
- **WHEN** the FAQ page is rendered
- **THEN** it includes FAQ-appropriate structured data that matches the visible content

### Requirement: Static-first crawlable content
The system SHALL deliver primary page content as crawlable HTML without requiring client-side rendering to reveal the main content.

#### Scenario: Main body visibility
- **WHEN** a crawler or visitor requests a public page
- **THEN** the core textual content is present in the initial HTML response

#### Scenario: No client-side dependency for understanding
- **WHEN** JavaScript is delayed or unavailable
- **THEN** the main page topic, headings, and body content remain visible and understandable
