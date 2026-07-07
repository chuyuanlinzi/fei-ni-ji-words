## Purpose

Define the bilingual information architecture, routing model, and reusable page patterns for the Phoenician alphabet site.

## Requirements

### Requirement: Bilingual site routing and language identity
The system SHALL provide stable bilingual routing for all public pages, with English as the default site language and Chinese as a secondary language under dedicated language paths.

#### Scenario: English default entry
- **WHEN** a visitor opens the site root
- **THEN** the system presents the English home page as the default entry experience

#### Scenario: Chinese page identity
- **WHEN** a visitor opens a published Chinese page
- **THEN** the page is served under a `/zh-cn/` path with Chinese page identity independent of client-side language switching

### Requirement: Content-first page model
The system SHALL organize the site into explicit page types for home, overview, chart, history, influence, FAQ, references, and letter-detail pages.

#### Scenario: Home page role
- **WHEN** the home page is rendered
- **THEN** it acts as a topic entry page that introduces the Phoenician alphabet and routes readers to the main guides

#### Scenario: Letter-detail page role
- **WHEN** a letter-detail page is rendered
- **THEN** it focuses on a single letter and does not replace the role of overview, chart, or influence pages

### Requirement: First-wave launch information architecture
The system SHALL support a first-wave launch set that includes a coherent network of overview, support, and initial letter-detail pages rather than thin coverage across the entire topic.

#### Scenario: Core launch pages exist
- **WHEN** the first release is prepared
- **THEN** the site includes the English pages for home, overview, chart, Greek influence, Latin influence, origins, writing system, FAQ, references, Aleph, Beth, and Gimel

#### Scenario: Chinese core page coverage
- **WHEN** the first release includes Chinese content
- **THEN** the Chinese version covers the core overview pages before optional expansion to all letter-detail pages

### Requirement: Strong internal linking across content classes
The system SHALL connect pillar, cluster, and entity pages through intentional internal linking so that readers and crawlers can traverse the topic graph.

#### Scenario: Overview to cluster linking
- **WHEN** a visitor reads the overview page
- **THEN** the page links to the chart, history, influence, FAQ, and references pages

#### Scenario: Entity page return path
- **WHEN** a visitor reads a letter-detail page
- **THEN** the page links back to the chart, overview, and relevant influence or history pages

### Requirement: Reusable letter-detail page structure
The system SHALL provide a reusable structure for letter-detail pages so future entries can be added consistently.

#### Scenario: Letter page sections
- **WHEN** a letter-detail page is created
- **THEN** it includes sections for the letter identity, name/form/transliteration, sound or function, later alphabet relationships, historical significance, and references

#### Scenario: Expansion to future letters
- **WHEN** additional Phoenician letters are added after the first release
- **THEN** they reuse the same structural template rather than introducing ad hoc page formats
