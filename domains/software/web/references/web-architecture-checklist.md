---
name: web-architecture-checklist
description: Reference/checklist/template: Web Architecture Checklist. Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/software/web/references
---

# Web Architecture Checklist

- [ ] Chosen rendering mode (SSR vs SSG vs ISR) justified by latency and personalization needs
- [ ] Security headers active: CSP, HSTS, X-Frame-Options, Referrer-Policy
- [ ] Cookies configured with `HttpOnly`, `Secure`, and appropriate `SameSite` attribute
- [ ] No server-side secrets or sensitive env keys bundled into client output
- [ ] Cache keys isolate user-specific data from shared edge caches
- [ ] WebSocket connections authenticate on handshake and fail closed
- [ ] Server Actions or API routes enforce object-level authorization (IDOR check)
