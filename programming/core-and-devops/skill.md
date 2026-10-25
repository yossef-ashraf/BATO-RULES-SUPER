---
name: bato-programming-core
description: Core programming engineering, methodologies, and DevOps category of BATO Rules Super Plus covering software architecture, distributed system design, test-driven development (TDD), systematic debugging, verification before completion, code review protocols, git worktrees, and CI/CD pipelines.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "3.3.0"
  category: programming/core-and-devops
---

# Programming — core-and-devops (الأساسيات والمنهجيات الهندسية)

Foundational engineering disciplines, distributed systems architectures, and mandatory quality gates.

## The Mandatory 4-Phase Quality Gate (إلزامي في كل مهمة)

1. **TDD أولاً:** لا كود تنفيذي دون اختبار فاشل يسبقه (`test-driven-development`).
2. **التشخيص العلمي للأخطاء:** فحص السبب الجذري في 4 خطوات قبل اقتراح أي كود حل (`systematic-debugging`).
3. **التحقق بالأدلة (Verification Before Completion):** تقديم دليل ملموس وأمر تشغيل فعلي يثبت النجاح قبل ادعاء الاكتمال (`verification-before-completion`).
4. **بوابة الـ PR والـ Push (The PR Gate):** ممنوع عمل Push أو فتح PR دون سؤال مباشر وتأكيد صريح مرتين (`git-version-control`).

---

## Skills

| Skill | Path | Focus |
|-------|------|-------|
| **Test-Driven Development (TDD)** | `skills/test-driven-development.md` | **إلزامي:** كتابة التيست أولاً، دورة Red-Green-Refactor |
| **Systematic Debugging** | `skills/systematic-debugging.md` | **إلزامي:** التشخيص الجذري قبل اقتراح أي إصلاح |
| **Verification Before Completion** | `skills/verification-before-completion.md` | **إلزامي:** الأدلة القاطعة قبل ادعاء إنجاز المهمة |
| **Receiving Code Review** | `skills/receiving-code-review.md` | **إلزامي:** التدقيق التقني في الملاحظات بدون موافقة عمياء |
| **Requesting Code Review** | `skills/requesting-code-review.md` | الفحص الذاتي وطلب المراجعة المنظمة قبل الدمج |
| **Using Git Worktrees** | `skills/using-git-worktrees.md` | عزل مساحات العمل للفيتشرز لمنع تضارب الفروع |
| Writing Plans | `skills/writing-plans.md` | صياغة خطط تنفيذية محكمة قبل كتابة الكود |
| Executing Plans | `skills/executing-plans.md` | تنفيذ الخطط خطوة بخطوة مع تدقيق المربعات |
| Subagent-Driven Development | `skills/subagent-driven-development.md` | تفويض المهام المستقلة للوكلاء المتوازيين |
| Software Architecture | `skills/software-architecture.md` | فصل الاهتمامات، التماسك، والحدود المعمارية |
| System Design | `skills/system-design.md` | النظم الموزعة، موازنة الحمل، الكاش، والتقسيم |
| Clean Code | `skills/clean-code.md` | كود نظيف، دوال مركزة، أسماء معبرة، وصفر كومنتات |
| Design Patterns | `skills/design-patterns.md` | أنماط GoF والتطبيق العملي دون تعقيد زائد |
| Git & Version Control | `skills/git-version-control.md` | بروتوكول الـ Commits وبوابة الـ Double-Yes |
| Testing | `skills/testing.md` | تغطية Unit / Integration واختبارات الـ Regression |
| Debugging | `skills/debugging.md` | استراتيجيات البحث الثنائي وحصر الأعطال |
| DevOps & CI/CD | `skills/devops-cicd.md` | خطوط الأنابيب، التخزين المؤقت للـ Builds، والأمان |
| AI-Assisted Development | `skills/ai-assisted-development.md` | ضوابط البرمجة بالـ AI ومنع الهلوسة |
| Architecture Decision Records | `skills/architecture-decision-records.md` | توثيق القرارات المعمارية بنظام ADRs (Context, Decision, Consequences) |
| Design Patterns Selection | `skills/design-patterns-selection.md` | اختيار النمط الأنسب (Factory, Strategy, Observer, Decorator) بلا إفراط |
| Monolith vs Microservices | `skills/monolith-vs-microservices.md` | تقييم حدود الخدمات، شبكات الاتصال، وتكاليف التعقيد التشغيلي |
| Scalability & System Design | `skills/scalability-system-design.md` | التوسع الأفقي، التخزين المؤقت، الطوابير، والتحمل تحت الضغط العالي |
| SOLID & Clean Architecture | `skills/solid-clean-architecture.md` | مبادئ SOLID الخمسة، عزل النطاق، وانعكاس التبعيات Dependency Inversion |
| E2E Testing with Playwright | `skills/e2e-testing-playwright.md` | اختبارات المتصفح الشاملة، معالجة الـ Flakiness والانتظار التلقائي |
| Integration & API Testing | `skills/integration-api-testing.md` | اختبار تكامل الخدمات والـ Endpoints وعقود الـ APIs والشبكات |
| Mocking & Test Data | `skills/mocking-test-data.md` | صناعة الفيكستشرز، الـ Stubs، الـ Spies، ومنع تسريب بيانات الإنتاج |
| Performance & Load Testing | `skills/performance-load-testing.md` | اختبارات التحمل (k6/JMeter)، قياس Latency وThroughput وBottlenecks |
| Unit Testing & TDD Patterns | `skills/unit-testing-tdd.md` | أنماط كتابة الاختبارات الأحادية المعزولة وفق دورة Red-Green-Refactor |
| Pair-Debugging (Socratic) | `skills/pair-debugging.md` | التشخيص السقراطي الثنائي وتوجيه المطور لاكتشاف السبب الجذري |
| Production Readiness Review | `skills/production-readiness-review.md` | تدقيق معايير الإنتاج الثمانية (Throughput, Concurrency, Bounds, Idempotency) |
| Socratic System Design | `skills/socratic-system-design.md` | تصميم النظم التفاعلي وحسابات السعة والتدرج ونقاط الانهيار |

---

## Providers, Checklists & System Design Solutions

- `providers/system-guide.md` — الدليل الشامل لهندسة ونظام التطوير المتقدم.
- `providers/system-design-solutions/` — دراسات حالة معمارية حقيقية (Donne Martin):
  - `providers/system-design-solutions/twitter.md` (Twitter timeline, fan-out on write vs read)
  - `providers/system-design-solutions/pastebin.md` (URL shortener & hash collision resolution)
  - `providers/system-design-solutions/mint.md` (Financial transactions & accounting aggregator)
  - `providers/system-design-solutions/web-crawler.md` (Distributed web crawler, deduplication, politeness)
  - `providers/system-design-solutions/scaling-aws.md` (Scaling architecture from 1 to 10M+ users)
  - `providers/system-design-solutions/query-cache.md` (Relational query caching strategies)
  - `providers/system-design-solutions/social-graph.md` (Distributed graph search & friendship connections)
  - `providers/system-design-solutions/sales-rank.md` (Category sales ranking by time slices)
- **Common Bug Prevention Blueprints (قواعد تفادي الثغرات والأخطاء الشائعة):**
  - `providers/bug-injection-sql-xss.md` — الوقاية التامة من ثغرات SQLi وXSS وCommand Injection.
  - `providers/bug-memory-resource-leaks.md` — منع تسريب الذاكرة وإغلاق الـ Streams والـ Connections.
  - `providers/bug-null-undefined-errors.md` — الحماية من أخطاء الـ NullPointerException وUndefined.
  - `providers/bug-off-by-one-boundary-errors.md` — ضبط حدود المصفوفات والحلقات ومنع Off-by-one.
  - `providers/bug-race-conditions.md` — معالجة التنافسية، الـ Mutexes، والعمليات الذرية Atomic.
- `providers/software-architecture-checklist.md` — شيك لست المعمارية.
- `providers/system-design-template.md` — قالب تصميم النظم الموزعة.
- `providers/clean-code-rubric.md` — معايير تقييم الكود النظيف.
- `providers/design-patterns-decision.md` — مصفوفة اختيار أنماط التصميم.
- `providers/git-version-control-checklist.md` — بروتوكول الكوميت والـ Push.
- `providers/testing-cases-template.md` — تصميم حالات الاختبار الشاملة.
- `providers/debugging-report.md` — تقرير تشخيص الأعطال الجذري.
- `providers/devops-cicd-checklist.md` — تدقيق موثوقية وأمان خطوط الأنابيب.
- `providers/ai-assisted-development-checklist.md` — فحص سلامة كود الـ AI.
