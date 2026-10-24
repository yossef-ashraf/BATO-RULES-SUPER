# Git & Release Hygiene Checklist

- [ ] **Diff & Status Inspected:** `git status` and `git diff` reviewed line-by-line before staging.
- [ ] **Zero Secrets or Artifacts:** No `.env`, credentials, debug logs, or build caches staged.
- [ ] **Atomic Scope:** Only files directly required for the current task are included.
- [ ] **Conventional Commit Message:** Clear imperative subject matching repository history style.
- [ ] **Hooks & Checks Respected:** Never bypass pre-commit/pre-push hooks (`--no-verify`) without explicit user instruction.
- [ ] **Double-Yes Push Gate:** Never run `git push`, tag release, or open a PR without two explicit user confirmations.
- [ ] **Branch Safety:** Never force-push (`--force`) to `main`/`master` or shared branches.
