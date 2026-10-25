# BATO Rules Super (V2) — Enterprise AI Engineering Governance

المنظومة الهندسية الشاملة لتوجيه وكلاء الذكاء الاصطناعي (Claude Code, Cursor, GitHub Copilot, Windsurf, Antigravity) عبر معايير البرمجة، التصميم، المستندات، والتواصل التقني.

---

## 📦 هيكل المستودع الأساسي (Root Architecture)

المشروع الآن بالكامل في جذر المستودع لتسهيل الاستيراد والتكامل المباشر:

- [`skill.md`](skill.md) — البوابة الرئيسية والـ Router الذكي لاختيار المهارات
- [`catalog.md`](catalog.md) — الفهرس الشامل لكل المهارات والقوالب والمكونات (172 مهارة، 156 مرجع وقالب، 24 مكون واجهة تفاعلي)
- [`core-rules.md`](core-rules.md) — القواعد الهندسية الإلزامية وبوابات الجودة المشتركة
- [`cheatsheet.md`](cheatsheet.md) — الدليل السريع للأوامر والمعمارية
- [`bato-lint.mjs`](bato-lint.mjs) — أداة الفحص المعماري الآلي (Laravel / Flutter / Clean Code)
- [`sync-to-ide.mjs`](sync-to-ide.mjs) — أداة مزامنة القواعد مع Cursor / Claude / Copilot / Windsurf
- [`ai-and-modern-tools/`](ai-and-modern-tools/skill.md) — مهارات الذكاء الاصطناعي، الـ Prompts، ووكلاء MCP
- [`communication-and-emails/`](communication-and-emails/skill.md) — التواصل التقني، كتابة المواصفات، وإدارة المهام
- [`design/`](design/skill.md) — مهارات التصميم، UI/UX Pro Max، رموز التصميم (Tokens)، وFigma
- [`documents-and-office/`](documents-and-office/skill.md) — معالجة المستندات (Word, Excel, PowerPoint, PDF, OOXML)
- [`professional-skills/`](professional-skills/skill.md) — المهارات الاحترافية والقيادة وحل المشكلات
- [`programming/`](programming/skill.md) — المنظومة البرمجية الشاملة (Backend, Frontend, Mobile, Web, Core & DevOps)
  - [`programming/frontend/components/`](programming/frontend/components/) — معرض مكونات وتطبيقات الويب (24 مكوناً تفاعلياً تشمل ST21 وتطبيقات الويب مفتوحة المصدر)
- [`.kiro/`](.kiro/steering/ux-ui-doctrine.md) — عقيدة وتوجيهات واجهات المستخدم (UX/UI Doctrine & Steering)
- [`prototype-agent-skills/`](prototype-agent-skills/readme.md) — مساحة اختبار وتخطيط المهارات الجديدة

---

## 🚀 التشغيل والمزامنة

### 1. مزامنة القواعد مع بيئة التطوير أو المشروع

```bash
node sync-to-ide.mjs /path/to/your/project
```

### 2. تشغيل الفاحص المعماري الآلي (`bato-lint`)

```bash
node bato-lint.mjs /path/to/your/project
```
