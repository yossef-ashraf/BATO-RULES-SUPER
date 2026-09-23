---
name: bato-programming-core
description: Core programming engineering, methodologies, and DevOps category of BATO Rules Super Plus covering software architecture, distributed system design, test-driven development (TDD), systematic debugging, verification before completion, code review protocols, git worktrees, and CI/CD pipelines.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "3.3.0"
  category: Programming/Core & DevOps
---

# Programming — Core & DevOps (الأساسيات والمنهجيات الهندسية)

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
| **Test-Driven Development (TDD)** | `SKILLS/test-driven-development.md` | **إلزامي:** كتابة التيست أولاً، دورة Red-Green-Refactor |
| **Systematic Debugging** | `SKILLS/systematic-debugging.md` | **إلزامي:** التشخيص الجذري قبل اقتراح أي إصلاح |
| **Verification Before Completion** | `SKILLS/verification-before-completion.md` | **إلزامي:** الأدلة القاطعة قبل ادعاء إنجاز المهمة |
| **Receiving Code Review** | `SKILLS/receiving-code-review.md` | **إلزامي:** التدقيق التقني في الملاحظات بدون موافقة عمياء |
| **Requesting Code Review** | `SKILLS/requesting-code-review.md` | الفحص الذاتي وطلب المراجعة المنظمة قبل الدمج |
| **Using Git Worktrees** | `SKILLS/using-git-worktrees.md` | عزل مساحات العمل للفيتشرز لمنع تضارب الفروع |
| Writing Plans | `SKILLS/writing-plans.md` | صياغة خطط تنفيذية محكمة قبل كتابة الكود |
| Executing Plans | `SKILLS/executing-plans.md` | تنفيذ الخطط خطوة بخطوة مع تدقيق المربعات |
| Subagent-Driven Development | `SKILLS/subagent-driven-development.md` | تفويض المهام المستقلة للوكلاء المتوازيين |
| Software Architecture | `SKILLS/software-architecture.md` | فصل الاهتمامات، التماسك، والحدود المعمارية |
| System Design | `SKILLS/system-design.md` | النظم الموزعة، موازنة الحمل، الكاش، والتقسيم |
| Clean Code | `SKILLS/clean-code.md` | كود نظيف، دوال مركزة، أسماء معبرة، وصفر كومنتات |
| Design Patterns | `SKILLS/design-patterns.md` | أنماط GoF والتطبيق العملي دون تعقيد زائد |
| Git & Version Control | `SKILLS/git-version-control.md` | بروتوكول الـ Commits وبوابة الـ Double-Yes |
| Testing | `SKILLS/testing.md` | تغطية Unit / Integration واختبارات الـ Regression |
| Debugging | `SKILLS/debugging.md` | استراتيجيات البحث الثنائي وحصر الأعطال |
| DevOps & CI/CD | `SKILLS/devops-cicd.md` | خطوط الأنابيب، التخزين المؤقت للـ Builds، والأمان |
| AI-Assisted Development | `SKILLS/ai-assisted-development.md` | ضوابط البرمجة بالـ AI ومنع الهلوسة |

---

## Providers, Checklists & System Design Solutions

- `PROVIDERS/SYSTEM-DESIGN-SOLUTIONS/` — دراسات حالة معمارية حقيقية (Donne Martin):
  - `twitter.md` (Twitter timeline, fan-out on write vs read)
  - `pastebin.md` (URL shortener & hash collision resolution)
  - `mint.md` (Financial transactions & accounting aggregator)
  - `web_crawler.md` (Distributed web crawler, deduplication, politeness)
  - `scaling_aws.md` (Scaling architecture from 1 to 10M+ users)
  - `query_cache.md` (Relational query caching strategies)
  - `social_graph.md` (Distributed graph search & friendship connections)
  - `sales_rank.md` (Category sales ranking by time slices)
- `PROVIDERS/SOFTWARE-ARCHITECTURE-CHECKLIST.md` — شيك لست المعمارية.
- `PROVIDERS/SYSTEM-DESIGN-TEMPLATE.md` — قالب تصميم النظم الموزعة.
- `PROVIDERS/CLEAN-CODE-RUBRIC.md` — معايير تقييم الكود النظيف.
- `PROVIDERS/DESIGN-PATTERNS-DECISION.md` — مصفوفة اختيار أنماط التصميم.
- `PROVIDERS/GIT-VERSION-CONTROL-CHECKLIST.md` — بروتوكول الكوميت والـ Push.
- `PROVIDERS/TESTING-CASES-TEMPLATE.md` — تصميم حالات الاختبار الشاملة.
- `PROVIDERS/DEBUGGING-REPORT.md` — تقرير تشخيص الأعطال الجذري.
- `PROVIDERS/DEVOPS-CICD-CHECKLIST.md` — تدقيق موثوقية وأمان خطوط الأنابيب.
- `PROVIDERS/AI-ASSISTED-DEVELOPMENT-CHECKLIST.md` — فحص سلامة كود الـ AI.
