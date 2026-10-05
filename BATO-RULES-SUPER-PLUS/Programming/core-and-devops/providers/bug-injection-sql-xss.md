---
name: bug-injection-sql-xss
description: Prevent, detect, and test injection vulnerabilities (SQL injection, XSS, command injection, NoSQL injection, CSRF). Use when the user builds forms, search, queries from user input, renders user content, runs shell commands, or asks for a security review of input handling.
---

# Common Bug #3: Injection (SQLi, XSS, Command)

## Root cause
Untrusted data is interpreted as code/commands because it was concatenated into a query, HTML, or shell string.

## Prevention
**SQL injection**
- Always **parameterized queries / prepared statements** or ORM bindings. Never string-concatenate input.
```js
db.query('SELECT * FROM users WHERE email = $1', [email]);   // good
```
- Whitelist dynamic identifiers (column names/sort fields); least-privilege DB user.

**XSS**
- Output-encode by context (HTML, attribute, JS, URL); modern frameworks escape by default, so avoid `dangerouslySetInnerHTML`, `v-html`, `innerHTML`; sanitize needed HTML with DOMPurify.
- Content-Security-Policy, `HttpOnly` cookies, `Trusted Types`.

**Command injection**
- Avoid shell; use argument arrays (`execFile`, `subprocess.run([...], shell=False)`), validate against allow-lists.

**NoSQL/other**: validate types (reject objects where strings expected), strip `$` operators.

**CSRF**: SameSite cookies + anti-CSRF tokens for cookie-authenticated state changes.

General: validate input (allow-list), WAF as extra layer not primary defense, dependency updates.

## Detection
Static analysis (Semgrep, CodeQL, Bandit), DAST (OWASP ZAP), dependency scanners, code review for string-built queries.

## Tests
Feed payloads: `' OR 1=1 --`, `"; DROP TABLE users;--`, `<script>alert(1)</script>`, `"><img src=x onerror=alert(1)>`, `; ls`, `$(whoami)`. Assert they are stored/rendered as inert text, queries return no extra rows, and no script runs. Add these as regression tests and run ZAP in CI.
