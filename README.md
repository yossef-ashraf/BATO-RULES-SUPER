# BATO Rules Super (V2) — Enterprise AI Engineering Governance

المنظومة الهندسية الشاملة لتوجيه وكلاء الذكاء الاصطناعي (Claude Code, Cursor, GitHub Copilot, Windsurf, Antigravity) عبر معايير البرمجة، التصميم، المستندات، والتواصل التقني.

---

## 📦 هيكل المستودع الأساسي (Root Architecture)

المشروع الآن بالكامل في جذر المستودع لتسهيل الاستيراد والتكامل المباشر:

- [`AGENTS.md`](AGENTS.md) — ميثاق وموجه وكلاء الذكاء الاصطناعي الشامل ومصفوفة التوجيه السريع
- [`skill.md`](skill.md) — البوابة الرئيسية والـ Router الذكي لاختيار المهارات
- [`CLAUDE.md`](CLAUDE.md) — إرشادات التشغيل التلقائي لـ Claude Code CLI
- [`.cursorrules`](.cursorrules) — قواعد بيئة التطوير Cursor AI
- [`catalog.md`](catalog.md) — الفهرس الشامل لكل المهارات والقوالب ومكونات الواجهة
- [`core-rules.md`](core-rules.md) — القواعد الهندسية الإلزامية وبوابات الجودة المشتركة
- [`cheatsheet.md`](cheatsheet.md) — الدليل السريع للأوامر والمعمارية
- [`scripts/bato-lint.mjs`](scripts/bato-lint.mjs) — أداة الفحص المعماري الآلي (Laravel / Flutter / Clean Code)
- [`scripts/sync-to-ide.mjs`](scripts/sync-to-ide.mjs) — أداة مزامنة القواعد مع Cursor / Claude / Copilot / Windsurf
- [`ai-and-modern-tools/`](ai-and-modern-tools/skill.md) — مهارات الذكاء الاصطناعي، الـ Prompts، ووكلاء MCP
- [`communication-and-emails/`](communication-and-emails/skill.md) — التواصل التقني، كتابة المواصفات، وإدارة المهام
- [`design/`](design/skill.md) — مهارات التصميم، UI/UX Pro Max، التصميم الذري (Atomic UX/UI)، وFigma
- [`documents-and-office/`](documents-and-office/skill.md) — معالجة المستندات (Word, Excel, PowerPoint, PDF, OOXML)
- [`professional-skills/`](professional-skills/skill.md) — المهارات الاحترافية والقيادة وحل المشكلات
- [`programming/`](programming/skill.md) — المنظومة البرمجية الشاملة (Backend, Frontend, Mobile, Web, Core & DevOps)
  - [`programming/frontend/components/`](programming/frontend/components/) — معرض مكونات الواجهة الأمامية التفاعلية (20 مكوناً كاملاً مع صور المعاينة `image.png`)
  - [`programming/frontend/skills/21st-dev/`](programming/frontend/skills/21st-dev/) — حزمة مهارات 21st.dev السبعة (CLI, AI Generation, Registry, Build, Explore, Review, Theme Sync)
- [`archive/`](archive/) — أرشيف المخططات والتقارير المرجعية السابقة

---

## 🚀 التشغيل والمزامنة

### 1. مزامنة القواعد مع بيئة التطوير أو المشروع

```bash
node scripts/sync-to-ide.mjs /path/to/your/project
```

### 2. تشغيل الفاحص المعماري الآلي (`bato-lint`)

```bash
node scripts/bato-lint.mjs /path/to/your/project
```
