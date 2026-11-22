---
name: web-development
description: Fullstack web development standards covering server-side rendering (SSR), static generation (SSG/ISR), edge computing, HTTP caching, API security headers, WebSockets, and real-time state synchronization.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: domains/software/web
---

# Web Development

Modern fullstack web application standards, protocols, and deployment resilience.

## Core Architectural Guardrails

1. **Rendering Strategy Alignment:**
   - *SSG (Static Site Generation):* Marketing pages, blogs, documentation — generate once at build time.
   - *ISR (Incremental Static Regeneration):* Large catalog pages, product listings — update in the background with stale-while-revalidate.
   - *SSR (Server-Side Rendering):* Highly personalized dashboards, real-time authenticated user feeds.
   - *Client-Only:* Interactive canvas tools, heavy client-side analytics.
2. **Data Fetching & Cache Integrity:**
   - Use fine-grained cache tags (`revalidateTag`) rather than broad time-based TTLs for dynamic content.
   - Server data must never leak cross-tenant state into global or shared cache segments.
3. **Web Security & Transport:**
   - Always configure security headers: `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Strict-Transport-Security`.
   - Protect cookies: `HttpOnly`, `Secure`, `SameSite=Lax` (or `Strict` for sensitive actions).
   - Validate incoming WebSockets on handshake and protect against unauthorized message broadcasting.

## References

- Follow `../references/web-architecture-checklist.md`.
- Next.js PR Review: `nextjs-pr-review.md`.
- Technical SEO & GEO: `technical-seo-geo-audit.md`.
