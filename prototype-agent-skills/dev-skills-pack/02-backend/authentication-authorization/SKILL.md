---
name: authentication-authorization
description: Implement secure authentication and authorization (sessions, JWT, OAuth2/OIDC, RBAC/ABAC, password storage, MFA). Use when the user asks about login, signup, tokens, refresh tokens, roles/permissions, SSO, "Login with Google", password hashing, or securing endpoints.
---

# Authentication & Authorization

## Authentication
- **Passwords**: hash with Argon2id (or bcrypt cost >= 12). Never encrypt, never MD5/SHA1/plain SHA256. Enforce length over complexity; check against breached-password lists.
- **Sessions vs JWT**: for web apps prefer server sessions in `HttpOnly; Secure; SameSite=Lax` cookies. Use JWT for service-to-service/mobile; keep access tokens short (5-15 min) + rotating refresh tokens stored server-side.
- **JWT rules**: pin the algorithm, validate `exp`, `iss`, `aud`; never put secrets in the payload; support revocation (deny-list or token versioning).
- **OAuth2/OIDC**: use Authorization Code + PKCE. Never use Implicit flow. Validate `state` and `nonce`.
- **MFA**: TOTP or WebAuthn/passkeys; provide recovery codes.
- Rate limit login, add lockout/backoff, return generic errors ("invalid credentials").

## Authorization
- Check on the **server**, on every request, at the resource level (prevents IDOR: verify the user owns `/orders/42`).
- Start with RBAC (roles -> permissions); move to ABAC/policy engine (OPA, Casbin) when rules depend on attributes.
- Deny by default; centralize checks in middleware/policies.

## Checklist
- [ ] HTTPS everywhere, HSTS
- [ ] CSRF protection for cookie auth
- [ ] Secrets in env/secret manager
- [ ] Audit log for login & permission changes
- [ ] Tests for 401 vs 403 and cross-user access
