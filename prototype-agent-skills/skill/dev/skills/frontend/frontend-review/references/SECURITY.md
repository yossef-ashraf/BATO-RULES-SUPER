# Frontend Security Audit Reference & Attack Vectors

> **Scope**: Client-side execution, browser storage, serialization boundaries, iframe/postMessage, and network protocol vulnerabilities.

---

## 1. Cross-Site Scripting (XSS) Vectors

### A. Raw HTML Injection Sinks
- **React / Preact**: `dangerouslySetInnerHTML={{ __html: dirty }}`
- **Vue / Nuxt**: `v-html="dirty"`
- **Svelte**: `{@html dirty}`
- **Angular**: `[innerHTML]="dirty"` (verify `DomSanitizer.bypassSecurityTrustHtml` is never used on user input)
- **Direct DOM**: `element.innerHTML = dirty`, `element.outerHTML = dirty`, `document.write(dirty)`

**Remediation**: Always sanitize with `DOMPurify.sanitize(dirty, { USE_PROFILES: { html: true } })` or avoid raw HTML injection entirely using structured component trees.

### B. JavaScript Execution Sinks
- Dynamic URL schemas: `<a href={userUrl}>` where `userUrl` can be `javascript:alert(1)`.
  - **Rule**: Validate URL protocols against an explicit allowlist `['http:', 'https:', 'mailto:', 'tel:']`.
- Dynamic code evaluation: `eval()`, `new Function()`, `setTimeout(string)`, `setInterval(string)`.

---

## 2. Secrets Exposure & Client Bundle Leakage

- **Environment Prefix Rule**:
  - In Vite: Only `VITE_*` is embedded in the client build.
  - In Next.js: Only `NEXT_PUBLIC_*` is embedded in the client build.
  - In Nuxt: Only `runtimeConfig.public` is embedded in the client build.
  - In Astro: Only `PUBLIC_*` is embedded.
- **Audit Checklist**:
  - [ ] Search bundle/diff for private API keys (AWS, Stripe Secret Key, Database credentials, OpenAI API keys).
  - [ ] Check `.env.example` vs `.env.local` to ensure secrets are ignored in `.gitignore`.
  - [ ] Ensure server actions or API routes handle secret-bearing 3rd party calls rather than client components.

---

## 3. Client-Side Authorization Fallacy

- **The Fallacy**: Hiding a button (`{user.isAdmin && <AdminDashboard />}`) or redirecting in `useEffect` is a UI affordance, NOT a security control.
- **The Invariant**: Every mutation (Server Action, REST/GraphQL endpoint) must authenticate and authorize the caller independently on the server.

---

## 4. Cross-Origin Communication & Iframe Security

- **`window.postMessage`**:
  - Always verify `event.origin` against an explicit trusted whitelist.
  - Never pass `targetOrigin: '*'` when transmitting sensitive state or authentication tokens.
- **Clickjacking & Framing**:
  - Ensure response headers include `Content-Security-Policy: frame-ancestors 'none'` or `X-Frame-Options: DENY`.

---

## 5. Content Security Policy (CSP) & Subresource Integrity (SRI)

- Ensure external third-party scripts (Google Tag Manager, analytics, payment SDKs) specify `integrity="sha384-..."` and `crossorigin="anonymous"`.
- Reject `'unsafe-inline'` and `'unsafe-eval'` in CSP script-src directives in production environments.
