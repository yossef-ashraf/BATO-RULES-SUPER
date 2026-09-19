# Technical SEO Diagnostic Reference & Checklist

---

## 1. Document Head & Metadata Invariants

- **Title Tag**:
  - Length: 50–60 characters (pixel width < 600px).
  - Structure: `[Primary Keyword / Page Name] — [Brand Name]`.
  - Invariant: Exactly one `<title>` element per document.
- **Meta Description**:
  - Length: 120–160 characters.
  - Action-oriented summary containing secondary intent keywords.
- **Canonical Tag**:
  - `<link rel="canonical" href="https://example.com/canonical-path" />`
  - Invariant: Absolute HTTPS URL, no query tracking parameters, no trailing slash mismatches.
- **OpenGraph & Social Tags**:
  - `og:title`, `og:description`, `og:image` (1200x630px, < 300KB), `og:url`, `og:type`.
  - `twitter:card` (`summary_large_image`), `twitter:title`, `twitter:image`.

---

## 2. Heading Hierarchy & Content Semantics

- **H1 Tag**: Exactly one `<h1>` per page reflecting the primary intent.
- **H2–H6 Nesting**: Strict hierarchical order without skipping levels (e.g. do not jump from `<h2>` directly to `<h4>`).
- **Image Accessibility & SEO**:
  - Descriptive `alt` text for all informative images.
  - `alt=""` for purely decorative images.

---

## 3. Schema.org Structured Data (JSON-LD)

- Embedded via `<script type="application/ld+json">`.
- Essential Schemas:
  - **Organization / WebSite**: Root entity, logo, search action.
  - **BreadcrumbList**: Navigation hierarchy.
  - **Product / Offer**: For e-commerce (price, currency, availability, reviews).
  - **Article / TechArticle**: Author, datePublished, dateModified, publisher.
  - **FAQPage**: Direct Q&A pairs.
