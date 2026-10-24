---
name: cms-media-localization
description: Manage media libraries and multilingual content in a CMS (image optimization, alt text, CDN, i18n, translation workflow, Arabic RTL, hreflang). Use when the user needs multi-language sites, translations, RTL support, asset management, or image handling inside Strapi, WordPress, Contentful, Sanity, etc.
---

# CMS Media & Localization

## Media
- Upload originals once; generate responsive variants (AVIF/WebP) via image CDN (Cloudinary, imgix, Next/Image, Sanity images).
- Require **alt text** and optional caption/credit; store focal point for crops.
- Naming and folders by content type; limit upload size/types; scan uploads.
- Serve from CDN with long cache and immutable hashed URLs.
- Track usage to find unused assets before cleanup.

## Localization strategy
1. Choose model: **field-level** localization (one entry, many locales) or **entry-level** (separate entries linked). Field-level suits mostly-shared structure.
2. Define default locale and fallback behavior (fallback vs 404).
3. Localize slugs; keep `hreflang` pairs consistent (`ar`, `en`, `x-default`).
4. Keep non-translatable data (IDs, prices, dates) shared.
5. Translation workflow: export/import XLIFF or integrate TMS; status per locale (missing, in progress, reviewed); native-speaker review for Arabic.

## Arabic / RTL details
- `dir="rtl"` and `lang="ar"` on the page; logical CSS properties.
- Arabic-friendly fonts (Cairo, Tajawal, Noto Naskh); avoid letter-spacing on Arabic.
- Keep numerals, URLs, code and brand names in correct bidi order (`<bdi>`, `unicode-bidi`).
- Format dates/numbers via `Intl.DateTimeFormat`/`Intl.NumberFormat` with the locale.
- Mirror layout and directional icons; don't mirror logos, media controls, or numbers.

## Test
Switch locales, check missing translations, long German/Arabic strings, RTL layout, and sitemap per locale.
