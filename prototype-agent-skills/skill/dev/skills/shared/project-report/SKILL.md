---
name: project-report
description: Codebase topography and architectural health mapper. Traverses repository trees, classifies tech stacks, indexes component inventories, identifies architectural layers, and generates a structured PROJECT_REPORT.md.
license: MIT
metadata:
  author: Youssef Ashraf & Google DeepMind / Codex Standards
  version: "2.0.0"
---

# Codebase Topography & Architecture Mapper

Generate an exhaustive, structured architectural map and component inventory of any codebase in `PROJECT_REPORT.md`.

## Workflow:
1. **Directory Tree Scanning**: Scan directory structure while ignoring build artifacts and vendor packages.
2. **Stack & Dependency Indexing**: Extract frameworks, libraries, database drivers, and build tools.
3. **Component & Route Inventory**: Map all routes, pages, controllers, models, and shared UI components.
4. **Architectural Assessment**: Document layering health, state management strategy, and technical debt.
