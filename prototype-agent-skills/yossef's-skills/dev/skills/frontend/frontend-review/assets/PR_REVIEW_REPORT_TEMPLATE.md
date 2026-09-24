# Frontend PR Code Review

## 1. Review Scope & Metadata
- **Target**: `[PR # | Branch | Diff Range]`
- **Detected Stack**: `[e.g. Next.js 15 (App Router) + React 19 + Tailwind v4 + TypeScript]`
- **Review Mode**: `[Quick | Standard | Deep]`
- **Merge Verdict**: `[READY TO MERGE | MERGE WITH MINOR FIXES | BLOCKED - CHANGES REQUIRED]`

---

## 2. Executive Summary
[Brief paragraph summarizing the PR intent, architectural impact, and major findings]

---

## 3. High Priority & Blocking Findings (Security / Correctness)

### 🚨 [SEV-1] Title of Vulnerability or Critical Bug
- **Location**: `path/to/file.tsx:L42-L48`
- **Issue**: [Detailed description of the issue]
- **Impact**: [Security or runtime crash impact]
- **Recommendation**:
```tsx
// Proposed fix diff
```

---

## 4. Performance & Core Web Vitals Audit
| Metric / Vector | Finding | Impact Level | Recommended Remediation |
| :--- | :--- | :--- | :--- |
| **LCP** | Missing priority on hero image | High | Add `priority` and `sizes` attributes |
| **INP** | Synchronous heavy map in onChange | Medium | Wrap in `startTransition` or debounce |
| **CLS** | Dynamic banner height unreserved | Medium | Apply `min-h-[120px]` container |
| **Bundle Size** | Full lodash import | Low | Use `lodash-es/debounce` |

---

## 5. Accessibility (WCAG 2.2 AA) Audit
- [ ] **Pass / Fail**: Details on keyboard navigation, ARIA tags, and contrast.

---

## 6. Clean Code & Architecture Notes
- [Maintainability observations, type improvements, code smell refactors]

---

## 7. Automated Check Results
- Type Check (`tsc`): `[PASS / FAIL / SKIPPED]`
- Linter (`eslint`): `[PASS / FAIL / SKIPPED]`
- Tests (`vitest / jest`): `[PASS / FAIL / SKIPPED]`

---

## 8. Final Verdict & Sign-off
- **Decision**: `[APPROVE / REQUEST CHANGES]`
- **Sign-off**: AI Senior Frontend Reviewer (Google Staff Standards)
