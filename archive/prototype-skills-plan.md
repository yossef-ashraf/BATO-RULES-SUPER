# خطة وهيكلة المهارات الشاملة (BATO Skills Architecture & Migration Map)

جميع المهارات والقوالب المرجعية والمكونات التفاعلية تم توحيدها وتنظيفها بالكامل داخل الحزمة الرئيسية:
[`../`](../skill.md)

---

## 1. الهيكل الشجري الموحد (`bato-rules-super` (Root))

```text

├── skill.md                           # البوابة الرئيسية والـ Router للوكيل الذكي
├── catalog.md                         # الفهرس الشامل لكل المهارات والقوالب والمكونات
├── core-rules.md                      # القواعد الهندسية الإلزامية المشتركة
├── cheatsheet.md                      # الدليل السريع للأوامر والمعمارية
├── missing-files.md                   # تقرير استكمال المراجع الأصلية (0 ملفات ناقصة)
├── bato-lint.mjs                      # أداة الفحص المعماري الآلي (Laravel / Flutter / Clean Code)
├── sync-to-ide.mjs                    # أداة مزامنة القواعد مع Cursor / Claude / Copilot / Windsurf
│
├── ai-and-modern-tools/               # 18 مهارة + 20 مرجع وقالب (Prompting, LLM, MCP, Senior Mentor)
│   ├── skill.md
│   ├── skills/
│   └── providers/
│
├── communication-and-emails/          # 18 مهارة + 6 قوالب (Executive Email, Specs, Tickets, Grill-Me)
│   ├── skill.md
│   ├── skills/
│   └── providers/
│
├── design/                            # 42 مهارة + 9 قوالب + أدوات التباين (UI/UX Pro Max, Tokens, Figma, RTL)
│   ├── skill.md
│   ├── skills/
│   ├── providers/
│   └── scripts/
│
├── documents-and-office/              # 6 مهارات + 6 مراجع تقنية (DOCX, XLSX, PPTX, PDF, OOXML)
│   ├── skill.md
│   ├── skills/
│   └── providers/
│
├── professional-skills/               # 11 مهارة + 7 قوالب (Problem Solving, Leadership, ADRs, Planning)
│   ├── skill.md
│   ├── skills/
│   └── providers/
│
├── programming/                       # المصفوفة الهندسية للبرمجة (5 تخصصات فرعية)
│   ├── skill.md
│   ├── backend/                       # 19 مهارة + 13 قالب ومخطط معماري (Laravel, DB, APIs, Security)
│   ├── frontend/                      # 11 مهارة + 3 قوالب + 20 مكون تفاعلي (components/)
│   ├── mobile/                        # 27 مهارة + 4 قوالب + 27 مرجع أصلي + 37 تقنية Shaders
│   ├── web/                           # 8 مهارات + 9 قوالب (Next.js Review, Technical SEO & GEO, CMS)
│   └── core-and-devops/               # 31 مهارة + 27 مرجع ودراسة حالة (TDD, Debugging, System Design, Git)
│
└── archive/
    └── root-skill-v3.3.0.md           # النسخة الأرشيفية السابقة لبوابة القواعد
```

---

## 2. القواعد القياسية المطبقة على جميع الملفات

1. **صفر تكرار (Zero Duplication):** كل مهارة أو مرجع موجود في مسار قياسي واحد فقط داخل تصنيفه الصحيح.
2. **أسماء موحدة (`kebab-case`):** جميع الملفات والمجلدات بحروف صغيرة `lowercase` وبدون أي مسافات أو رموز خاصة.
3. **جاهزية كاملة للـ AI (100% Frontmatter):** كل ملف مهارة في `skills/*.md` يبدأ بـ YAML Frontmatter يحتوي على `name` و`description` واضحين.
4. **صفر روابط مكسورة (Zero Broken Links):** جميع الروابط المحلية بين المهارات والـ `providers/` تعمل بنسبة 100%.
