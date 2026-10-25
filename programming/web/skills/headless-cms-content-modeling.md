---
name: headless-cms-content-modeling
description: Model content types, fields, relations, and reusable components for headless CMS platforms (Strapi, Contentful, Sanity, Directus, Payload). Use when the user designs a CMS structure, content types, taxonomies, references, or asks how to organize content for web and mobile delivery.
---

# Headless CMS Content Modeling

## Principles
- Model **content meaning**, not page layout. "Article" has `title, summary, body, author, category`, not "left column text".
- Separate **content types** (Article, Author, Category, Page) from **components/blocks** (Hero, CTA, FAQ, Gallery).
- One fact lives in one place; link with references instead of copying.

## Steps
1. Audit content & channels (web, app, email).
2. List types and fields; mark required, unique, localized.
3. Define relations (1:N, N:M) and taxonomies (categories vs free tags).
4. Create reusable blocks via dynamic zones / modular content for flexible pages.
5. Define validation (max length, regex, allowed values) and help text for editors.
6. Plan API shape: avoid deep populate; expose only needed fields; add slugs + stable IDs.

## Field tips
- Rich text: store as structured JSON (Portable Text/Rich text AST) rather than raw HTML when possible.
- Slug: unique, auto-generated from title, kept stable after publish (add redirects on change).
- Media: reference to asset library with alt text required.
- Add SEO component (meta title/description, OG image, canonical, noindex).

## Pitfalls
Over-nesting, giant "page" type with 50 optional fields, using free text for what should be an enum, no localization plan, no preview.

## Deliverable
Table of types/fields/relations + JSON/schema code for the chosen CMS + example API response.
