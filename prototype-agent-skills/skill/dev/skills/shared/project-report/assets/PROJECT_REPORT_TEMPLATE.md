# Codebase Architecture & Topography Report

## 1. Executive Overview
- **Project Name**: `[Name]`
- **Primary Tech Stack**: `[Frontend / Backend / Database / Styling]`
- **Architectural Style**: `[Monolith / Modular Monolith / Microservices / Next.js Fullstack]`

---

## 2. Directory Tree & Layering Map
```
src/
├── components/   # UI Presentational Primitives
├── hooks/        # Reactive Business Logic
├── pages/app/    # Route Handlers & Views
└── lib/          # Utilities & API Clients
```

---

## 3. Component & API Route Inventory
| Route / Component | Type | Responsibility | Key Dependencies |
| :--- | :--- | :--- | :--- |
| `/` | Page | Landing Page | HeroSection, ProductGrid |
| `/api/orders` | API Route | Order CRUD | DB Driver, Auth Middleware |

---

## 4. Architectural Health & Observations
- **Strengths**: [Well-structured tokens, modular hooks]
- **Risks / Debt**: [Missing indexes, large component files]
