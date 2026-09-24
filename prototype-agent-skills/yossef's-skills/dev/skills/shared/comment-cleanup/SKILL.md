---
name: comment-cleanup
description: Specialized in-place refactoring skill for source code comments. Strips stale comments, commented-out dead code, redundant explanatory chatter, and converts unstructured inline notes into authoritative, standardized documentation (TSDoc, JSDoc, PHPDoc, GoDoc, Python Docstrings) without altering runtime code logic.
license: MIT
metadata:
  author: Youssef Ashraf & Google DeepMind / Codex Standards
  version: "2.0.0"
---

# In-Place Code Comment Refactorer & Standardizer

Refactor, elevate, and clean up source code comments in-place across any programming language.

## Principles:
1. **Preserve Runtime Logic**: Never modify executable code statements or function signatures.
2. **Eliminate Noise**: Remove obvious "what" comments (`// increment i by 1`).
3. **Elevate "Why" & Invariants**: Preserve business rationale, non-obvious algorithmic constraints, and security invariants.
4. **Standardize Docstrings**: Format public interfaces using industry-standard doc blocks (TSDoc, PHPDoc, GoDoc).
