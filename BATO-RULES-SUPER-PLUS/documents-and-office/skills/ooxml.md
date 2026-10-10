# OOXML Reference Compatibility Guide

Use this file when inspecting or editing DOCX/PPTX package XML.

## Safe workflow

1. Work on a copy of the Office file.
2. Unpack the ZIP package into a temporary directory.
3. Inspect the relevant XML part and its relationships.
4. Preserve namespaces, relationship IDs, content types, and ordering constraints.
5. Validate by repacking and opening the file with an independent parser.
6. Keep a before/after diff and verify that no unrelated parts changed.

## Non-negotiable checks

- Do not delete relationships that are still referenced.
- Escape XML text and preserve UTF-8.
- Keep tracked changes and comments unless the task explicitly removes them.
- Never claim Office compatibility without opening and validating the generated file.

This bundled reference is a self-contained compatibility guide reconstructed for this package; extend it with the exact library API used by the target project when needed.
