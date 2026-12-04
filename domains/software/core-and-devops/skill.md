---
name: bato-programming-core
description: Core programming engineering, methodologies, and DevOps category of BATO Rules Super Plus covering software architecture, distributed system design, test-driven development (TDD), systematic debugging, verification before completion, code review protocols, git worktrees, and CI/CD pipelines.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "3.3.0"
  category: domains/software/core-and-devops
---

# Programming — core-and-devops (الأساسيات والمنهجيات الهندسية)

Foundational engineering disciplines, distributed systems architectures, and mandatory quality gates.

## The Mandatory 4-Phase Quality Gate (إلزامي في كل مهمة)

1. **TDD أولاً:** لا كود تنفيذي دون اختبار فاشل يسبقه (`test-driven-development`).
2. **التشخيص العلمي للأخطاء:** فحص السبب الجذري في 4 خطوات قبل اقتراح أي كود حل (`systematic-debugging`).
3. **التحقق بالأدلة (Verification Before Completion):** تقديم دليل ملموس وأمر تشغيل فعلي يثبت النجاح قبل ادعاء الاكتمال (`verification-before-completion`).
4. **بوابة الـ PR والـ Push (The PR Gate):** ممنوع عمل Push أو فتح PR دون سؤال مباشر وتأكيد صريح مرتين (`git-version-control`).

---

## Specialties & Skills

Load the skills needed for the deliverable; combine specialties when the task crosses them.

### Planning, Debugging & Code Quality

| Skill | Path | Focus |
|-------|------|-------|
| Writing Plans | `skills/writing-plans.md` | صياغة خطط تنفيذية محكمة قبل كتابة الكود |
| Executing Plans | `skills/executing-plans.md` | تنفيذ الخطط خطوة بخطوة مع تدقيق المربعات |
| **Systematic Debugging** | `skills/systematic-debugging.md` | **إلزامي:** التشخيص الجذري قبل اقتراح أي إصلاح |
| Pair-Debugging (Socratic) | `skills/pair-debugging.md` | التشخيص السقراطي الثنائي وتوجيه المطور لاكتشاف السبب الجذري |
| Clean Code | `skills/clean-code.md` | كود نظيف، دوال مركزة، أسماء معبرة، وصفر كومنتات |
| **Receiving Code Review** | `skills/receiving-code-review.md` | **إلزامي:** التدقيق التقني في الملاحظات بدون موافقة عمياء |
| **Requesting Code Review** | `skills/requesting-code-review.md` | الفحص الذاتي وطلب المراجعة المنظمة قبل الدمج |

### Software & System Architecture

| Skill | Path | Focus |
|-------|------|-------|
| **Feature Architecture & Simplicity** | `skills/feature-architecture-and-simplicity.md` | Feature-based folders, Rule of Three, anti-over-engineering, scalable API layer & defensive coding |
| Software Architecture | `skills/software-architecture.md` | فصل الاهتمامات، التماسك، والحدود المعمارية |
| System Design | `skills/system-design.md` | النظم الموزعة، موازنة الحمل، الكاش، والتقسيم |
| Design Patterns | `skills/design-patterns.md` | أنماط GoF والتطبيق العملي دون تعقيد زائد |
| Architecture Decision Records | `skills/architecture-decision-records.md` | توثيق القرارات المعمارية بنظام ADRs (Context, Decision, Consequences) |
| Monolith vs Microservices | `skills/monolith-vs-microservices.md` | تقييم حدود الخدمات، شبكات الاتصال، وتكاليف التعقيد التشغيلي |
| SOLID & Clean Architecture | `skills/solid-clean-architecture.md` | مبادئ SOLID الخمسة، عزل النطاق، وانعكاس التبعيات Dependency Inversion |
| Socratic System Design | `skills/socratic-system-design.md` | تصميم النظم التفاعلي وحسابات السعة والتدرج ونقاط الانهيار |
| **Archify Diagrams** | `skills/archify/SKILL.md` | توليد مخططات معمارية / Sequence / ERD / Workflow كـ HTML تفاعلي (يحتاج Node 18+) |
| **Floorplan** | `skills/floorplan/SKILL.md` | إنشاء خريطة تفاعلية لبنية الكود ومسارات الملفات والـ HTTP routes |
| **UML, ERD & System Diagrams** | `skills/uml-and-system-diagrams.md` | شرح وبناء مخططات UML (Use Case, Activity, Component, Class) وERD وAPI Floorplan |

### Testing, Verification & Readiness

| Skill | Path | Focus |
|-------|------|-------|
| **Test-Driven Development (TDD)** | `skills/test-driven-development.md` | **إلزامي:** كتابة التيست أولاً، دورة Red-Green-Refactor |
| Testing | `skills/testing.md` | تغطية Unit / Integration واختبارات الـ Regression |
| E2E Testing with Playwright | `skills/e2e-testing-playwright.md` | اختبارات المتصفح الشاملة، معالجة الـ Flakiness والانتظار التلقائي |
| Integration & API Testing | `skills/integration-api-testing.md` | اختبار تكامل الخدمات والـ Endpoints وعقود الـ APIs والشبكات |
| Mocking & Test Data | `skills/mocking-test-data.md` | صناعة الفيكستشرز، الـ Stubs، الـ Spies، ومنع تسريب بيانات الإنتاج |
| Performance & Load Testing | `skills/performance-load-testing.md` | اختبارات التحمل (k6/JMeter)، قياس Latency وThroughput وBottlenecks |
| **Verification Before Completion** | `skills/verification-before-completion.md` | **إلزامي:** الأدلة القاطعة قبل ادعاء إنجاز المهمة |
| Production Readiness Review | `skills/production-readiness-review.md` | تدقيق معايير الإنتاج الثمانية (Throughput, Concurrency, Bounds, Idempotency) |

### Git, DevOps & Delivery

| Skill | Path | Focus |
|-------|------|-------|
| **Using Git Worktrees** | `skills/using-git-worktrees.md` | عزل مساحات العمل للفيتشرز لمنع تضارب الفروع |
| Git & Version Control | `skills/git-version-control.md` | بروتوكول الـ Commits وبوابة الـ Double-Yes |
| DevOps & CI/CD | `skills/devops-cicd.md` | خطوط الأنابيب، التخزين المؤقت للـ Builds، والأمان |
| Subagent-Driven Development | `skills/subagent-driven-development.md` | تفويض المهام المستقلة للوكلاء المتوازيين |

### AI-Assisted Engineering

| Skill | Path | Focus |
|-------|------|-------|
| AI-Assisted Development | `skills/ai-assisted-development.md` | ضوابط البرمجة بالـ AI ومنع الهلوسة |

---

## References, Checklists & System Design Solutions

- `references/system-guide.md` — الدليل الشامل لهندسة ونظام التطوير المتقدم.
- `references/developer-utility-tools.md` — Browser dev utilities (JSON, JWT, regex, encoders, CSS units, DNS) vs local equivalents.
- `references/system-design-solutions/` — دراسات حالة معمارية حقيقية (Donne Martin):
  - `references/system-design-solutions/twitter.md` (Twitter timeline, fan-out on write vs read)
  - `references/system-design-solutions/pastebin.md` (URL shortener & hash collision resolution)
  - `references/system-design-solutions/mint.md` (Financial transactions & accounting aggregator)
  - `references/system-design-solutions/web-crawler.md` (Distributed web crawler, deduplication, politeness)
  - `references/system-design-solutions/scaling-aws.md` (Scaling architecture from 1 to 10M+ users)
  - `references/system-design-solutions/query-cache.md` (Relational query caching strategies)
  - `references/system-design-solutions/social-graph.md` (Distributed graph search & friendship connections)
  - `references/system-design-solutions/sales-rank.md` (Category sales ranking by time slices)
- **Common Bug Prevention Blueprints (قواعد تفادي الثغرات والأخطاء الشائعة):**
  - `references/bug-injection-sql-xss.md` — الوقاية التامة من ثغرات SQLi وXSS وCommand Injection.
  - `references/bug-memory-resource-leaks.md` — منع تسريب الذاكرة وإغلاق الـ Streams والـ Connections.
  - `references/bug-null-undefined-errors.md` — الحماية من أخطاء الـ NullPointerException وUndefined.
  - `references/bug-off-by-one-boundary-errors.md` — ضبط حدود المصفوفات والحلقات ومنع Off-by-one.
  - `references/bug-race-conditions.md` — معالجة التنافسية، الـ Mutexes، والعمليات الذرية Atomic.
- `references/software-architecture-checklist.md` — شيك لست المعمارية.
- `references/system-design-template.md` — قالب تصميم النظم الموزعة.
- `references/clean-code-rubric.md` — معايير تقييم الكود النظيف.
- `references/design-patterns-decision.md` — مصفوفة اختيار أنماط التصميم.
- `references/git-version-control-checklist.md` — بروتوكول الكوميت والـ Push.
- `references/testing-cases-template.md` — تصميم حالات الاختبار الشاملة.
- `references/debugging-report.md` — تقرير تشخيص الأعطال الجذري.
- `references/devops-cicd-checklist.md` — تدقيق موثوقية وأمان خطوط الأنابيب.
- `references/ai-assisted-development-checklist.md` — فحص سلامة كود الـ AI.
