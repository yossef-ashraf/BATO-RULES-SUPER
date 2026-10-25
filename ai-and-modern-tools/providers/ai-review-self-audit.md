# AI Code Review Self-Audit Checklist

Before publishing any automated or AI-assisted code review, verify every item:

- [ ] **Concrete Hunk Citation:** Every finding cites an exact file path and line range from the current diff.
- [ ] **No Speculative Hallucinations:** Zero generic warnings ("models/developers sometimes forget X") without direct proof in the changed code.
- [ ] **Calibrated Severity:** Blockers are reserved for real bugs, security vulnerabilities, data loss, or contract breaks.
- [ ] **Deduplicated Root Causes:** Repeated instances of the same pattern are grouped into a single actionable finding.
- [ ] **Defects vs. Questions Separated:** Ambiguous product questions are asked separately from proven code defects.
