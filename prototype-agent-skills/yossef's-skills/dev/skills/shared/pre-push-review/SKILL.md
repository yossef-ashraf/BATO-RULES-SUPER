---
name: pre-push-review
description: Autonomous local pre-push gatekeeper. Reviews uncommitted changes, staged diffs, and local branch commits before pushing to remote origin. Enforces zero-leak secret detection, broken build prevention, dead code detection, and assigns a readiness score (Pass / Warn / Fail).
license: MIT
metadata:
  author: Youssef Ashraf & Google DeepMind / Codex Standards
  version: "2.0.0"
---

# Autonomous Pre-Push Code Gatekeeper

Perform an immediate, local pre-push quality and security audit on current uncommitted changes or branch commits, producing `PRE_PUSH_REPORT.md`.

## Phase 0: Scope Resolution
1. **Target**: Working directory unstaged changes, staged index (`git diff --cached`), or local commits ahead of upstream (`git log @{u}..HEAD`).
2. **Default Report**: `PRE_PUSH_REPORT.md` at repository root.

## Phase 1: Zero-Leak Security Gate
- [ ] Scan diff for leaked secrets: API keys, `.env` files mistakenly staged, RSA private keys, hardcoded passwords.
- [ ] Scan for leftover debug commands: `console.log`, `dd()`, `dump()`, `print()`, `debugger`, `var_dump()`.
- [ ] Verify `.gitignore` covers sensitive files.

## Phase 2: Static Analysis & Local Test Gate
- Run local type checks and linters (`tsc`, `eslint`, `phpstan`, `pytest`, etc.).
- Ensure no compilation or build-breaking changes are being pushed.

## Phase 3: Scoring & Verdict
Calculate score according to [references/SCORING.md](references/SCORING.md):
- **PASS (90–100)**: Clean, secure, ready to push.
- **WARN (70–89)**: Minor non-blocking style/comment issues.
- **FAIL (<70 or any SEV-1 Secret/Build Break)**: Push BLOCKED.
