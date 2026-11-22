---
name: system-guide
description: Reference/checklist/template: دليل المنظومة الشامل وخارطة الطريق (System Blueprint & Master Guide). Load only when a selected skill references it or the task needs this checklist.
type: reference
category: domains/software/core-and-devops/references
---

# دليل المنظومة الشامل وخارطة الطريق (System Blueprint & Master Guide)

> **المؤلف**: يوسف أشرف (Youssef Ashraf) & معايير هندسة النظم المتقدمة (Staff / Principal Engineering Standards)  
> **تاريخ التوثيق**: أغسطس 2026  
> **الهدف**: توثيق كامل لكل ما طُلب، وما تم إنجازه، وكيف تعمل كل قطعة في المنظومة، والخطوات القادمة.

---

## 1. ما الذي تم طلبه في البداية؟ (The Core Requirements)

تم تكليفنا بإعادة هيكلة وبناء منظومتين متكاملتين على أعلى مستوى من الاحترافية والعمق الهندسي:

### أ) المنظومة الأولى: منصة المهارات البرمجية العامة بالطبقات (`dev/`)
- **المسار المستهدف**: `D:\Repository\Codex\sandbox\skill\dev`
- **المطلوب**: 
  1. إعادة تنظيم سكيلز الذكاء الاصطناعي من سكيلز **مقيدة بأدوات معينة** (مثل Laravel أو Next.js بمفردها) إلى سكيلز **مقسّمة بالطبقات المعمارية** (Frontend / Backend / Design / Shared).
  2. كل سكيل عام ويصلح لأي لغة وأي فريمورك، ويكتشف الستاك تلقائياً عبر فحص المشروع.
  3. دمج فلسفة **أنظمة التصميم العالمية (Design Systems)**:
     - Google Material 3 (`m3.material.io`)
     - Apple Human Interface Guidelines (`developer.apple.com/design`)
     - Stripe Elements (`stripe.com/elements`)
     - IBM Carbon (`carbondesignsystem.com`)
     - Shopify Polaris (`polaris.shopify.com`)
     - Microsoft Fluent UI 2 (`fluent2.microsoft.design`)
     - Uber Base Web (`baseweb.design`)
  4. دمج مفهوم **"Vibe Design"** (الهيكل الرياضي الصارم Skeleton مقابل الجلد والأجواء الجمالية والموشن Skin).
  5. الاستلهام من مشاريع يوسف السابقة وخبراته في مشاريع مثل (`Tharawat Seas`, `Doda`, `Anwar Academy`, `Dash-Codex`, `Atelier Veil`).
  6. **الشرط الحازم**: جميع الملفات في هذه المرحلة تكون بصيغة **Markdown (`.md`) فقط**، وتُكتب بعقلية مهندس Staff بخبرة 10+ سنوات في جوجل.

### ب) المنظومة الثانية: تصميم بروفايل V3 والبرومبت الخارق (`profile-v3/`)
- **المسار المستهدف**: `D:\Repository\Codex-Me\Design-ME\Profile\profile-v3`
- **المطلوب**:
  1. كتابة **Master Prompt** خارق وشامل يوجّه أي نموذج ذكاء اصطناعي (ChatGPT, Claude, Codex) لبناء بروفايل يوسف أشرف V3 باستخدام هذه المهارات والأنظمة.
  2. قراءة واستلهام الأصول والتصاميم السابقة (`profile-v1`, `profile-v2`, `Logos`, `Dash-Codex`, `Profile-Old`).
  3. بناء 3 مخرجات رئيسية حية (HTML/CSS/SVG):
     - **ملف اللوجو (`logo.html`)**: معرض لوجوهات بألوان فاخرة وتدرجات بصرية وتنويعات متعددة.
     - **ملف الباليتة (`palette.html` & `design_tokens.css`)**: نظام توكنز كامل وشبكة مسافات 8pt وفاحص تباين WCAG 2.2 AA.
     - **ملف البروفايل الكامل (`index.html`)**: صفحة بورتفوليو تفاعلية فاخرة تجمع بين قوة المعمارية والـ Vibe Design وإضاءة الماوس التفاعلية وحجز الاستشارات.

---

## 2. ما تم إنجازه بالفعل بالتفصيل (What Was Built)

### أولاً: شجرة المهارات الشاملة داخل `dev/` (47 ملف Markdown)

```
D:\Repository\Codex\sandbox\skill\dev\
├── README.md                                          — ميثاق المنظومة الشامل وطرق التشغيل عبر الموديلات
├── ARCHITECTURE.md                                    — النماذج العقلية السينيور وميزانيات الأداء (Budgets)
├── system-guide.md                                    — هذا الدليل الشامل
│
└── skills/
    │
    ├── frontend/                                      ← قسم الفرونت إند العام
    │   ├── frontend-review/                           — مراجعة أي ستاك فرونت (React/Vue/Svelte/Next/Astro)
    │   │   ├── skill.md                               — بروتوكول الريفيو من الطور 0 حتى التقرير النهائي
    │   │   ├── references/
    │   │   │   ├── SECURITY.md                        — ثغرات XSS، تسريب المفاتيح في الباندل، وهم Auth العميل
    │   │   │   ├── PERFORMANCE.md                     — Core Web Vitals (LCP, INP, CLS) وشلالات الشبكة
    │   │   │   ├── ACCESSIBILITY.md                   — معايير WCAG 2.2 AA، إدارة الفوكس، اختصارات الكيبورد
    │   │   │   └── CLEAN_CODE.md                      — فصل الـ Logic عن العرض، صرامة TypeScript
    │   │   └── assets/
    │   │       └── PR_REVIEW_REPORT_TEMPLATE.md       — قالب التقرير الموحد للريفيو
    │   │
    │   └── technical-seo-geo-audit/                   — تدقيق SEO تقني + GEO لمحركات إجابات الـ AI
    │       ├── skill.md                               — تدقيق الأرشفة التقليدية والـ AI Search
    │       ├── references/
    │       │   ├── SEO_CHECKS.md                      — الميتاداتا، Canonical، Schema.org JSON-LD
    │       │   ├── GEO_CHECKS.md                      — تهيئة المحتوى لـ Perplexity و SearchGPT و Claude
    │       │   └── SEVERITY_RUBRIC.md                 — درجات خطورة مشاكل الأرشفة
    │       └── assets/
    │           └── SEO_GEO_AUDIT_REPORT_TEMPLATE.md   — قالب تقرير تدقيق السيو و الـ GEO
    │
    ├── backend/                                       ← قسم الباك إند العام
    │   └── backend-review/                            — مراجعة أي ستاك باك (Laravel/Node/Python/Go/Rails)
    │       ├── skill.md                               — بروتوكول ريفيو الباك إند الشامل
    │       ├── references/
    │       │   ├── SECURITY.md                        — BOLA/IDOR، حقن SQL، Mass Assignment، SSRF
    │       │   ├── PERFORMANCE.md                     — حل N+1، الفهارس المركبة، منع قفل الجداول
    │       │   ├── API_DESIGN.md                      — عقود RESTful، الـ Idempotency، عدم كسر العملاء
    │       │   └── CLEAN_CODE.md                      — معمارية الطبقات، العمليات الذرية (Transactions)
    │       └── assets/
    │           └── PR_REVIEW_REPORT_TEMPLATE.md       — قالب تقرير ريفيو الباك إند
    │
    ├── design/                                        ← قسم هندسة التصميم والـ Vibe Design
    │   └── design-implement/                          — تحويل أي فكرة/موك-أب إلى كود UI حي وتفاعلي
    │       ├── skill.md                               — مراحل التنفيذ: الاستجواب → التوكنز → المكونات → الفحص
    │       ├── references/
    │       │   ├── DESIGN_SYSTEMS.md                  — التشريح المقارن لأنظمة كبرى الشركات
    │       │   ├── VIBE_DESIGN_FRAMEWORK.md           — معادلة الهيكل (Skeleton) مقابل الجلد والجو (Skin)
    │       │   ├── DESIGNER_INQUIRY_METHODOLOGY.md    — كيف يفكر ويسأل المصمم السينيور (8 أبعاد سقراطية)
    │       │   ├── DESIGN_TOKENS.md                   — الحسابات الرياضية للمسافات 4pt/8pt والتايبوجرافي
    │       │   ├── TOOLS.md                           — مصفوفة أدوات الذكاء الاصطناعي للتصميم
    │       │   ├── VISUAL_REVIEW.md                   — معايير التوازن البصري والحالات الشاذة
    │       │   └── ACCESSIBILITY.md                   — معايير التباين ودعم تقليل الحركة
    │       └── assets/
    │           ├── DESIGN_SPEC_TEMPLATE.md            — مواصفات التصميم المكتوبة قبل الكود
    │           └── DESIGN_REVIEW_TEMPLATE.md          — تقرير الفحص البصري للمكونات
    │
    └── shared/                                        ← الأدوات المشتركة المستقلة
        ├── pre-push-review/                           — البوابة المحلية قبل الـ push لمنع تسريب المفاتيح
        ├── comment-cleanup/                           — تنظيف وتوحيد التعليقات البرمجية in-place
        ├── delegate/                                  — توجيه وتفويض المهام لأي CLI (Claude, Codex, Gemini)
        ├── project-report/                            — مسح وتحليل شجرة ومكونات أي مشروع بالكامل
        └── task-intake/                               — نقطة الدخول واستجواب المتطلبات قبل البدء
```

---

### ثانياً: ملفات بروفايل يوسف أشرف V3 الحية داخل `Profile/profile-v3/`

```
D:\Repository\Codex-Me\Design-ME\Profile\profile-v3\
├── index.html         — صفحة البروفايل الرئيسية الكاملة الحية والتفاعلية (جاهزة للفتح في المتصفح)
├── logo.html          — معرض اللوجو الفيكتور بالألوان الفاخرة و4 تنويعات قابلة للنسخ
├── palette.html       — معرض باليتة الألوان وتوكنز التصميم وفاحص التباين وشبكة المسافات
└── design_tokens.css  — متغيرات التصميم القياسية (CSS Custom Properties)
```

---

## 3. شرح كيف تعمل كل قطعة وكيف تستفيد منها

### 1. كيف تستخدم مهارات المراجعة (`frontend-review` و `backend-review`)؟
- **طريقة العمل**: عند إعطاء أمر مراجعة كود أو Pull Request، يقوم السكيل فوراً بفحص المشروع واكتشاف الفريمورك واللغة دون افتراض مسبق، ثم يطبق الفلاتر الصارمة:
  - **الأمان**: فحص الثغرات الحقيقية القابلة للاستغلال فقط مع توضيح مسار الهجوم.
  - **الأداء**: كشف استعلامات N+1، الفهارس المفقودة في الداتابيز، واستهلاك الذاكرة في الباك؛ وفحص بطء الـ INP والهيدريشن وحجم الباندل في الفرونت.
  - **النقاء المعماري**: التأكد من فصل المهام وعدم كتابة Business Logic داخل الكونترولر أو في قوالب الـ UI.

### 2. كيف يعمل سكيل التصميم (`design-implement`) وفلسفة الـ Vibe؟
- **الهيكل أولاً (Skeleton)**: يعتمد على شبكة مسافات رياضية (4px/8px/16px/24px/32px) ونسب تايبوجرافي modular (1.250)، مما يمنع أي عشوائية في التصميم.
- **إضافة الروح (Vibe & Skin)**: إضافة إضاءة تفاعلية بحركة الماوس، حواف مضيئة مرآتية (1px Specular Border: `rgba(255,255,255,0.12)`)، خلفيات زجاجية معتمة (Frosted Glass)، وحركة فيزيائية طبيعية للزنبرك (Spring Motion: `stiffness: 400, damping: 28`).

### 3. كيف يعمل سكيل الـ GEO و الـ SEO التقني؟
- لا يكتفي بفحص محركات البحث الكلاسيكية (Google/Bing)، بل يقوم بهيكلة الإجابات المباشرة (Inverted Pyramid) وجداول المقارنة ووسوم Schema.org لتمكين محركات الذكاء الاصطناعي (Perplexity, ChatGPT Search, Google SGE) من اقتباس الموقع وتصديره في نتائج الإجابات التوليدية.

---

## 4. ما المفروض فعله بعد ذلك؟ (Next Steps & Roadmap)

1. **معاينة بروفايل V3 محلياً**:
   - افتح الملفات في المتصفح لمشاهدة النتيجة الفورية:
     - `D:\Repository\Codex-Me\Design-ME\Profile\profile-v3\index.html`
     - `D:\Repository\Codex-Me\Design-ME\Profile\profile-v3\logo.html`
     - `D:\Repository\Codex-Me\Design-ME\Profile\profile-v3\palette.html`
2. **استخدام الـ Master Prompt**:
   - إذا رغبت في توليد صفحات فرعية إضافية أو تصدير التصميم إلى Figma أو تحويله إلى تطبيق Next.js 15 كامل، يمكنك استخدام الـ Master Prompt الذي كتبناه لك مسبقاً وتمريره إلى أي نموذج تفضله.
3. **ربط الـ Frontend بالداشبورد (`Dash-Codex`)**:
   - نموذج حجز الاجتماعات والفورم في `index.html` مهيأ بالكامل لإرسال الـ Payloads مباشرة إلى الـ API الموجود في `D:\Repository\Codex-Me\Dash-Codex` على مسار `/api/leads`.
4. **توسيع السكيلز لاحقاً (اختياري)**:
   - عند الحاجة، يمكن في المستقبل إضافة سكربتات أوتوماتيكية (`.sh` / `.py`) للسكيلز في `dev/`، ولكن حالياً كملفات توثيقية ومعمارية `.md` فهي تعمل بكفاءة 100% مع كافة نماذج الـ AI.