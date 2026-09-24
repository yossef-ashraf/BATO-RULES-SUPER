---
name: technical-seo-geo-audit
description: Advanced Technical SEO and Generative Engine Optimization (GEO) auditor for web applications. Evaluates crawlability, SSR/SSG rendering, Schema.org JSON-LD structured data, metadata integrity, and machine-readability by AI search engines (Perplexity, ChatGPT Search, Google SGE, Claude AI crawlers). Generates an actionable SEO_GEO_AUDIT_REPORT.md.
license: MIT
metadata:
  author: Youssef Ashraf & Google DeepMind / Codex Standards
  version: "2.0.0"
---

# Technical SEO & Generative Engine Optimization (GEO) Audit

Perform an in-depth audit of web application pages to ensure maximum indexability by classical search engines (Google, Bing) and optimal semantic citation by AI Answer Engines (Perplexity, ChatGPT Search, Claude, Google SGE).

## Phase 0: Audit Scope Definition

1. **Target URL / Path**: Specific domain, sitemap, or codebase route directory (e.g. Next.js `app/`, Nuxt `pages/`).
2. **Audit Mode**:
   - **On-Page & Meta**: Title, description, OpenGraph, Twitter cards, canonical tags.
   - **Schema & Structured Data**: JSON-LD entities (Organization, Product, Article, FAQ, BreadcrumbList).
   - **GEO & AI Extractability**: Direct answerability, citation hooks, semantic density, table structures.
   - **Full Technical Audit**: Combines all modes + robots.txt, sitemap XML, hreflang, and crawl budgets.

---

## Phase 1: Stack & Rendering Analysis

Inspect how content is rendered:
- **Server-Side Rendered (SSR)** / **Static Site Generated (SSG)**: Verify HTML contains full semantic text in initial response without requiring client JS execution.
- **Client-Side Rendered (CSR / SPA)**: Flag indexing risk if critical text and meta tags are only populated after hydration.
- **Dynamic Metadata**: Verify framework metadata generators (e.g., Next.js `generateMetadata`, Nuxt `useSeoMeta`, Astro `<SEO>`).

---

## Phase 2: Technical SEO Audit (See references/SEO_CHECKS.md)

1. **Metadata & Status Codes**: Unique `<title>` (50–60 chars), `<meta name="description">` (120–160 chars), self-referential canonical URLs.
2. **Robots & Sitemaps**: Verify `robots.txt` does not accidentally block critical assets (CSS, JS, images) or pages. Check `sitemap.xml` validity.
3. **Structured Data Validation**: Verify Schema.org syntax in `<script type="application/ld+json">`. Ensure required fields exist.
4. **Internationalization (i18n)**: Verify `hreflang` tags match valid ISO language/region codes and provide reciprocal links.

---

## Phase 3: Generative Engine Optimization (GEO) Audit (See references/GEO_CHECKS.md)

AI Answer Engines (Perplexity, SearchGPT, SGE) parse content differently than keyword algorithms:
1. **Direct Answer Architecture**: Are definitions and key questions answered concisely in the first 40–60 words of a section?
2. **Data & Table Density**: Are key comparisons formatted as clean HTML tables (`<table>`) and definition lists (`<dl>`) rather than unstructured text?
3. **Attribution & Quotability**: Are statistics, quotes, and authoritative facts highlighted with clear authorship, dates, and primary source links?
4. **AI Crawler Permissions**: Check `robots.txt` for crawler permissions for `GPTBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`.

---

## Phase 4: Scoring & Report Generation

Evaluate findings against [references/SEVERITY_RUBRIC.md](references/SEVERITY_RUBRIC.md) and generate `SEO_GEO_AUDIT_REPORT.md` using [assets/SEO_GEO_AUDIT_REPORT_TEMPLATE.md](assets/SEO_GEO_AUDIT_REPORT_TEMPLATE.md).
