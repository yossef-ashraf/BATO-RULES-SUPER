# Pre-Push Security & Secret Leak Detection

---

## 1. High-Entropy & Key Patterns
- AWS: `AKIA[0-9A-Z]{16}`
- GitHub: `ghp_[a-zA-Z0-9]{36}`
- Stripe: `sk_live_[0-9a-zA-Z]{24}`
- Generic Private Keys: `-----BEGIN PRIVATE KEY-----`
- Unquoted database passwords in config files.

---

## 2. Hard Stop Violations (Immediate Push Block)
- Any committed `.env` file containing production credentials.
- Any hardcoded third-party bearer token or private secret.
