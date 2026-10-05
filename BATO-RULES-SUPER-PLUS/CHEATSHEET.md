# BATO Engineering Governance & Architectural Cheat Sheet
**Version:** 3.3.0 Enterprise Edition  
**Universal Quick Reference Guide for Developers & AI Assistants**

---

## 1. The 7-Phase Universal Quality Pipeline

```
[ Phase 0: Clarify & Specify ] ──> Zero assumptions. Ambiguity? Ask directly.
               │
               ▼
[ Phase 1: Test-Driven Spec ]  ──> Write failing test BEFORE production code.
               │
               ▼
[ Phase 2: Layered Production ]──> Follow strict layer boundaries (Controller->Req->Service->Repo->Model).
               │
               ▼
[ Phase 3: Systematic Debug ]  ──> Formulate hypothesis, isolate with logs, verify root cause before edit.
               │
               ▼
[ Phase 4: Automated Lint ]    ──> Run `node bato-lint.mjs` (Zero comments, zero layer leaks).
               │
               ▼
[ Phase 5: Terminal Evidence ] ──> Run tests & build commands in terminal. Verify real output.
               │
               ▼
[ Phase 6: Double-Yes Push ]   ──> NEVER push or open PR without 2 explicit confirmations.
```

---

## 2. The 18 BATO Commandments (Dos & Don'ts)

| # | Rule Category | Prohibited (DON'T) ❌ | Mandatory (DO) ✅ |
| :-: | :--- | :--- | :--- |
| **1** | **Assumptions** | Inventing business logic or guessing edge cases | Ask the user directly with specific options |
| **2** | **Documentation** | Inline comments (`//`) or DocBlocks (`/** */`) in code | Write self-explanatory code with descriptive naming |
| **3** | **Git Push / PR** | Pushing or opening PR automatically or with 1 "ok" | Require explicit question + **TWO** affirmative "yes" answers |
| **4** | **Backend Input** | Calling `$request->all()` or `$request->input()` | Validate via dedicated FormRequest with `$request->validated()` |
| **5** | **Backend Services** | Calling `Model::where()` or Eloquent queries in Services | Keep business logic in Services, delegate queries to Repositories |
| **6** | **DB Transactions** | Placing `DB::transaction()` inside Controllers or Services | Encapsulate atomic transactions inside Repositories |
| **7** | **DB Migrations** | Creating multiple migrations modifying the same table in dev | Edit the original migration file directly before release |
| **8** | **Financials** | Using `float` or `double` for currency amounts | Store integers in minor currency units (e.g. cents, halalas) |
| **9** | **Accounting** | Single-sided updates or updating existing ledger rows | Immutable append-only double-entry ledger ($\sum D - \sum C = 0$) |
| **10** | **Webhooks** | Processing webhooks synchronously or trusting raw input | HMAC verification + 300s replay window + Idempotency lock table |
| **11** | **Multi-Tenancy** | Writing queries without `tenant_id` scope | Apply `TenantScope` globally and isolate storage paths |
| **12** | **Mobile State** | Using `setState()` in Flutter applications | Manage all state exclusively via Bloc / Cubit |
| **13** | **Mobile Logging** | Using raw `print()` statements in Flutter code | Use structured logging service (`AppLogger`) |
| **14** | **Mobile Sync** | Blocking UI on network requests for offline flows | Local SQLite/Drift as SSOT + background `mutation_outbox` |
| **15** | **Testing** | Writing code first and tests afterward (or no tests) | TDD: write failing unit/feature test first, verify failure, make pass |
| **16** | **Debugging** | Random guessing or applying speculative code fixes | Formulate hypothesis, isolate with logs, verify root cause first |
| **17** | **Completion** | Declaring task complete without running checks | Run build/tests in terminal and provide real output evidence |
| **18** | **Reviews** | Approving PRs without checking security & performance | Execute strict PR review template with scoring rubric |

---

## 3. Directory Navigation & Blueprints Matrix

| Domain | Governance Document | Path |
| :--- | :--- | :--- |
| **Root Gateway** | Global Index & Process Gates | [`skill.md`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/skill.md) |
| **CLI Linter** | Automated Rule Validator | [`bato-lint.mjs`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/bato-lint.mjs) |
| **IDE Synchronizer**| Multi-IDE Sync (Cursor, Copilot, Claude) | [`sync-to-ide.mjs`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/sync-to-ide.mjs) |
| **Webhooks** | Idempotent Webhook Processing | [`idempotent-webhooks-pipeline.md`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/programming/backend/providers/idempotent-webhooks-pipeline.md) |
| **Multi-Tenancy** | Multi-Tenancy & Data Isolation | [`multi-tenancy-isolation.md`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/programming/backend/providers/multi-tenancy-isolation.md) |
| **Ledger / FinTech**| Double-Entry Accounting Ledger | [`financial-transactions-ledger.md`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/programming/backend/providers/financial-transactions-ledger.md) |
| **Mobile Offline** | Offline-First Sync & Outbox | [`offline-sync-architecture.md`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/programming/mobile/providers/offline-sync-architecture.md) |
| **Component Gallery**| 15 Production UI Components | `programming/frontend/components/` |
| **Bug Blueprints** | SQLi, Leaks, Null, Bounds, Concurrency | `programming/core-and-devops/providers/bug-*.md` |
| **System Guide** | Master Architecture & Operations Guide | [`system-guide.md`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/programming/core-and-devops/providers/system-guide.md) |
| **PR Review Report**| Enterprise PR Review Report Template | [`pr-review-report-template.md`](file:///D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/programming/backend/providers/pr-review-report-template.md) |
| **Code Review** | Review Templates & Security Rubric | `programming/backend/providers/REVIEW-*.md` |
| **Senior Frontend** | Production UI Craft, Arabic & Motion | `programming/frontend/skills/senior-frontend-design.md` |
| **Office & Docs** | Word, Excel, PPTX, PDF, Invoices | `documents-and-office/` |
| **Comms & Spec** | Spec, Tickets, Grill-me, Changelog | `communication-and-emails/` |
| **Design & UI** | Canvas, Theme, Brand, Logo, Contrast | `design/` (`skills/` & `scripts/contrast.*`) |
| **AI Tools & MCP** | MCP Builder, LangSmith, Automation | `ai-and-modern-tools/` |


---

## 4. CLI Commands Quick Reference

### Run Governance Linter
```bash
# Lint the entire current project
node D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/bato-lint.mjs

# Lint a specific project path with strict mode (fails on warnings)
node D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/bato-lint.mjs D:/MyProject --strict
```

### Sync Rules to IDEs
```bash
# Sync to target project (.cursorrules, .cursor/rules/, .github/copilot-instructions.md, .claude/skills/)
node D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/sync-to-ide.mjs D:/MyProject

# Preview sync actions (Dry Run)
node D:/Repository/Codex/sandbox/BATO-RULES-SUPER/BATO-RULES-SUPER-PLUS/sync-to-ide.mjs D:/MyProject --dry-run
```

### Git Double-Yes Push Protocol
```text
Agent Prompt: "All 18 tests passed and bato-lint succeeded. Are you ready to push to remote? (Requires two confirmations)"
User: "Yes"
Agent Prompt: "Confirmed once. Please provide second confirmation to execute `git push`."
User: "Push now"
Agent: [Executes `git push origin main`]
```
