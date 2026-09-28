# Pre-Push Scoring Rubric

- **Base Score**: 100 points
- **Deductions**:
  - Leaked Secret / Credential: -100 points (Instant Fail / Blocked)
  - Broken Build / Compile Error: -100 points (Instant Fail / Blocked)
  - Failing Automated Test: -30 points
  - Debugger / Dump left in code: -15 points per occurrence
  - Commented-out dead code: -5 points per block
  - Missing type annotations in new code: -5 points

- **Final Verdict**:
  - `90 - 100`: **PASS** -> Safe to `git push`
  - `70 - 89`: **WARN** -> Advised to fix warnings before pushing
  - `< 70`: **FAIL** -> Push blocked
