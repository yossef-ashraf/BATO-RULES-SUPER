---
name: reverse-api-engineering
description: Turn a website's network traffic (HAR capture) into a typed API client — capture, reuse earlier runs, verify, iterate, hand over. Use when the user wants a script or SDK for a site that has no public API, or wants to wrap the requests a web app makes.
source: kalil0321/reverse-api-engineer (MIT)
---

# Reverse API Engineering

A browser performs the task while traffic is recorded to a **HAR**; a model reads the HAR and writes the client (Python, TS/JS, Go, Java, C#, PHP, Ruby…). Tool: `reverse-api-engineer` (`uv tool install reverse-api-engineer`). The same workflow applies by hand with DevTools → Network → "Save all as HAR".

## Boundaries (non-negotiable)
- Only capture sites the user is allowed to access; respect their terms and rate limits.
- HARs contain cookies and tokens: never paste HAR contents into chats, issues or commits; add `*.har` to `.gitignore`.
- Captcha, 2FA or unusual logins → the user captures manually; you continue from the HAR.
- **Ask before** installing anything, before `--auto-install`, and before switching away from the user's real browser when a login is needed.

## Workflow
1. **Check install:** `reverse-api-engineer --version` (agent mode needs Node 20.19+). Missing → ask first.
2. **Reuse:** `list --search "<site>" --json` → `show <run_id> --json`. `file_count > 0` = a client exists (verify it). `har_entries > 0` = re-engineer from the HAR instead of browsing again.
3. **Preflight:** `agent -p "<goal>" -u "<url>" --dry-run`; fix every error. Public data → `--headless`. Logged-in data → the user's real Chrome (no HAR saved, so it cannot be re-engineered later).
4. **Capture:** run in the background (minutes); never two captures at once. Tell the user before a tab opens in their browser.
5. **Verify:** read the generated client and its README **before** running it (model-written code). Then `run <id> --ls` and `run <id> --file <client> --json`. Success = real site data, not just HTTP 200.
6. **Iterate:** `engineer <run_id> -p "add pagination and a typed Job model"` (layered) or `--fresh` (regenerate from the HAR).
7. **Hand over:** say which endpoints the client wraps and how auth works (cookies, bearer, CSRF) and that captured credentials expire. Report the run cost.

## Writing the goal
Describe the **data**, not the clicks: "fetch open roles with title, location and team from the careers page, including pagination".

## Manual HAR → client checklist
- Filter the HAR to XHR/fetch; drop analytics, fonts, images.
- For each endpoint: method, path, query/body shape, required headers, auth source, pagination style, rate-limit headers.
- Generate a typed model per response; centralize auth/session refresh; add retries with backoff on 429/5xx; never hardcode captured tokens — read them from env.
- Exit codes: `0` ok, `1` capture/engineering failure, `2` misuse.
