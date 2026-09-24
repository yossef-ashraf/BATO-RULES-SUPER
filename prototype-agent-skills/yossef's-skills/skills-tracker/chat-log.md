# سجل المحادثة — بناء مجموعة Skills لـ Claude Code

**التاريخ:** 2026-08-09

---

## 1. المستخدم

> انا عندي هدف اعمل مجموعه skilles تساعدك و تساعدني في كتابه الكود و الريفيو و التحليل و التنظيم و عمل ريبورتات هل اقدر اديك ملف تقرا كل ال md ملفات اللي جوا و تقولي في الاخر تصميم شجري للملفات دي و تحط جنبها شرح سريع
>
> لو تقدر فده المسار Base

## 2. المساعد

فحصت مسار `Base/` ولقيت 30 ملف Markdown (5 ملفات عمل خاصة بمشروع WordPress↔OrderBase، و25 ملف جوه مستودع `ai-code-skills-main`). قريت كل الملفات عن طريق sub-agent واستخرجت شرح دقيق لكل واحد، وقدّمت شجرة كاملة:

```
Base/
├── Report.md          — تقرير تحليلي يقارن بيانات WordPress مقابل OrderBase (Titan)
├── Tasks.md            — قائمة مهام مشتقة من التقرير
├── base.md             — سياق/موجه تفصيلي لمتطلبات المشروع
├── code.md             — مثال كود PHP لمزامنة بيانات من Hostaway API
├── comments.md         — ملاحظات مراجعة على أداء وتصميم ملف خدمة
└── ai-code-skills-main/
    ├── README.md / CHANGELOG.md
    └── skills/
        ├── comment-cleanup/        — تنظيف وتوحيد التعليقات
        ├── delegate/                — تفويض مهمة لأداة CLI أخرى
        ├── laravel-pr-review/       — مراجعة PR لـ Laravel/PHP
        ├── nextjs-pr-review/        — مراجعة PR لـ Next.js/React
        ├── pre-push-review/         — مراجعة تغييرات محلية قبل push، أي لغة
        └── technical-seo-geo-audit/ — تدقيق SEO تقني + GEO
```

مع ملاحظة أن كل سكيل بيتبع نفس النمط: `SKILL.md` (نقطة الدخول) + `references/` (تفاصيل تتحمّل عند الحاجة) + `assets/` (قوالب التقارير).

## 3. المستخدم

> طيب انا لو طلبت تتعلم من الكلام و اعمل شجرت ملفات تعملها بس مع اضافه نقطه انا عاوز اقدر استخدمه في اي نقطه و تقدر توريني

## 4. المساعد

سألت المستخدم سؤالين توضيحيين (عبر AskUserQuestion):
- فين تتحط السكيلز؟ → المستخدم رد: "خططلي الأول، معرفش فين هتتحط"
- إيه التقنيات المستهدفة؟ → المستخدم رد: **Laravel/PHP، Next.js/React، WordPress، وأساسيات تتستخدم في أي مكان**.

دخلت **Plan Mode**، فحصت بنية `ai-code-skills-main` (صيغة الـ `SKILL.md` frontmatter، محتوى `pre-push-review`/`laravel-pr-review`/`nextjs-pr-review`)، وكتبت خطة أولى تتضمن:
- تثبيت 4 سكيلز موجودة كما هي (laravel-pr-review, nextjs-pr-review, pre-push-review, comment-cleanup) في `~/.claude/skills/`.
- بناء سكيل جديد `wordpress-pr-review` بنفس نمط Laravel.
- بناء سكيل جديد `project-report` (نسخة قابلة لإعادة الاستخدام من التاسك اللي عملته في الخطوة 2).

استدعيت `ExitPlanMode` لعرض الخطة — **المستخدم رفضها**.

## 5. المستخدم

> ai-code-skills هاتها هنا و ابدا

## 6. المساعد

بدل الخطة المفصّلة، شغّلت الـ installer الجاهز في المستودع مباشرة:

```bash
./install.sh --user --both --all
```

النتيجة: تثبيت **6 سكيلز** (comment-cleanup, delegate, laravel-pr-review, nextjs-pr-review, pre-push-review, technical-seo-geo-audit) في:
- `~/.claude/skills/` (لـ Claude Code)
- `~/.agents/skills/` (لـ Codex)

ونبّهت إن مفيش سكيل جاهز لـ WordPress في المستودع، وعرضت أبنيه لو حابب.

## 7. المستخدم

> ابدا البلان اللي بعتها ليك

## 8. المساعد

نفّذت باقي الخطة الأصلية:

**`wordpress-pr-review`** (سكيل جديد كامل، بنفس نمط laravel-pr-review):
- `SKILL.md` — 10 فياز (resolve inputs → security → performance → clean code → classify findings → merge verdict → inline comments)
- `references/SECURITY.md` — nonces، capability checks، `$wpdb->prepare`، escaping، REST `permission_callback`، `wp_ajax_nopriv_*`، SSRF، ABSPATH guards
- `references/PERFORMANCE.md` — `WP_Query`، transients/object cache، autoloaded options، `wp_cron`
- `references/CLEAN_CODE.md` — تسمية الـ hooks، idempotent activation hooks، WPCS، i18n
- `assets/PR_REVIEW_REPORT_TEMPLATE.md`
- `scripts/detect-stack.sh` (جديد، بيكشف theme/plugin/WordPress core)، `pr-diff.sh` و`validate-report.py` (نسخ مباشر — أدوات عامة مش خاصة بفريمورك معين)

**`project-report`** (سكيل جديد — تحويل التاسك اللي عملته يدوي في الخطوة 2 لسكيل قابل لإعادة الاستخدام):
- `SKILL.md` — يحدد المسار والـ scope، يبني الشجرة، يكتب وصف لكل ملف من محتواه الفعلي (مش تخمين من الاسم)، يبلّغ عن مشاكل تنظيمية لو لقاها
- `references/EXCLUSIONS.md` — قائمة استبعاد افتراضية (`node_modules`, `vendor`, `.git`, ...) وطريقة تمديدها من `.gitignore`
- `assets/PROJECT_REPORT_TEMPLATE.md`
- `scripts/list-tree.sh` (جديد، بورتابل bash)

ثبّتّهم في `~/.claude/skills/` و`~/.agents/skills/`، عملت اختبارات: `validate-report.py --self-test` نجح، `detect-stack.sh` اشتغل صح، `list-tree.sh --ext` اشتغل صح. صلّحت تعليق قديم في `pr-diff.sh` كان لسه شايل اسم "Next.js" من النسخة الأصلية.

**الحصيلة:** 8 سكيلز شغالة عالمياً من أي مشروع (laravel-pr-review, nextjs-pr-review, wordpress-pr-review, pre-push-review, comment-cleanup, technical-seo-geo-audit, delegate, project-report).

## 9. المستخدم

> عدل البلان ان مش عاوز حاجه معينه لل laravel و لا next انا عاوزه تعمل مجموعه اساله اولا عاوز ابدا كود ولا لا عاوز اكتب بلان ولا لا عاوز اعمل md بشكل المطلوب ولا لا عاوز اعمل ريفيو ولا لا و طبعا عاوز ع كل الاساسات البرمجيه الممكنه و تراجع التاسك مشايه مع التغير و لا لا و بعدها تسالني تحب اعمل ملفات تشرح اي التاسك و اي حلها في مسار معين و لا لا اعمل الشجره من اول و جديد يلا

## 10. المساعد

دخلت **Plan Mode** تاني، وسألت سؤالين توضيحيين:
1. السكيلز المثبتة فعلاً (laravel/next/wordpress) — تتعمل فيها إيه؟ → المستخدم رد: اعمل نسختين — `ai-code-skills-all` (كل حاجة، الافتراضي) و`ai-code-skills` (النسخة المُقلّمة من غير الفريموركس المحددة).
2. الأسئلة الأربعة (كود/بلان/MD/ريفيو) — تتسأل إزاي؟ → المستخدم رد: سؤال واحد checklist بيضم الأربعة مع بعض.

كتبت **خطة جديدة** (استبدلت القديمة):

**الجزء أ — باندلين تحت `Base/`:**
- `Base/ai-code-skills-all/` — كل شيء (9 سكيلز: الـ6 الأصليين + wordpress-pr-review + project-report + task-intake الجديد)
- `Base/ai-code-skills/` — نسخة مُقلّمة (6 سكيلز أساسية بس: pre-push-review, comment-cleanup, delegate, technical-seo-geo-audit, project-report, task-intake) — من غير أي حاجة خاصة بـ Laravel/Next/WordPress

**الجزء ب — سكيل جديد `task-intake`:**
- **Phase 0**: سؤال checklist واحد (multi-select): كود / بلان / MD / ريفيو
- **Phase 1** (لو كود): كشف الستاك، والالتزام بمعايير `pre-push-review` العامة (بدون تكرار محتواها)
- **Phase 2** (لو بلان): بنية بلان مختصرة (سياق، طريقة، ملفات، تحقق)
- **Phase 3** (لو MD): معايير تنسيق Markdown عامة
- **Phase 4** (لو ريفيو): يحوّل لسكيل الريفيو المناسب (pre-push-review أو الفريمورك-specific لو موجود) بدل ما يعيد المنطق
- **Phase 5** (دايماً): مراجعة ذاتية — هل الناتج لسه متماشي مع التاسك الأصلي ولا حصل انحراف؟ (references/ALIGNMENT_CHECK.md)
- **Phase 6** (دايماً، آخر حاجة): يسأل المستخدم — يحب يتكتب ملف يشرح التاسك وحله في مسار معين ولا لا؟ (assets/TASK_SOLUTION_TEMPLATE.md)

**الجزء ج — التثبيت العالمي:** يفضل زي ما هو (8 سكيلز حالياً) + إضافة `task-intake` كتاسع سكيل. الباندل المُقلّم `ai-code-skills` بيتعمل كمصدر منفصل، مش بيتنصب عالمي دلوقتي.

استدعيت `ExitPlanMode` — **المستخدم وافق**. عملت todo list وبدأت التنفيذ (لسه في نص الشغل: بناء ملفات `task-intake` لسه مكتملتش، والباندلين لسه معمولتش).

## 11. المستخدم

> اكتب الشات بتاعنا ةه كله في ملف md

## 12. المساعد

كتب هذا الملف — سجل كامل للمحادثة من البداية لحد دلوقتي، محفوظ في:

```
/Users/yossefashraf/Documents/skills/Base/chat-log.md
```

---

## الحالة الحالية / اللي لسه ناقص

- [x] تثبيت 6 سكيلز أصلية عالمياً (`~/.claude/skills`, `~/.agents/skills`)
- [x] بناء وتثبيت `wordpress-pr-review`
- [x] بناء وتثبيت `project-report`
- [ ] بناء سكيل `task-intake` (SKILL.md + references/ALIGNMENT_CHECK.md + assets/TASK_SOLUTION_TEMPLATE.md)
- [ ] تثبيت `task-intake` عالمياً
- [ ] بناء `Base/ai-code-skills-all/` (9 سكيلز)
- [ ] بناء `Base/ai-code-skills/` (6 سكيلز مُقلّمة)
- [ ] التحقق النهائي وعرض الشجرة الكاملة

الخطة الكاملة والمعتمدة موجودة في: `/Users/yossefashraf/.claude/plans/silly-plotting-crane.md`
