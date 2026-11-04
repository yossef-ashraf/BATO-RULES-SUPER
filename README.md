# BATO Rules Super

مهارات وقواعد هندسية لوكلاء الذكاء الاصطناعي (Claude Code, Codex, Cursor, Copilot, Windsurf, Gemini, Antigravity).
**كل حاجة بأمر واحد** — مش محتاج تلف في الفولدرات.

## الأوامر

| الأمر | بيعمل إيه |
|---|---|
| `/bato` | يعرض كل الأوامر، أو اكتب المهمة وهو يختار لك المهارات |
| `/md` | ⚠️ يحذرك من الأخطاء اللي بنقع فيها (يفحص خطة، ملف، أو الـ diff الحالي) |
| `/backend` | Laravel/PHP, APIs, Auth, قواعد بيانات, SQL, Queues, Cache, Webhooks, فلوس |
| `/frontend` | React, State, CSS, Performance, Accessibility |
| `/ui` | مكونات 21st.dev الجاهزة (20 مكون) + البحث/التثبيت/التوليد من 21st |
| `/mobile` | Flutter, BLoC/Cubit, Offline sync, Native |
| `/web` | Next.js, SEO, CMS, WordPress/WooCommerce |
| `/design` | UI/UX, Design system, Tokens, Figma, Brand |
| `/arch` | Architecture, System design, ADR, رسومات Archify |
| `/devops` | TDD, Debugging, Verification, Git, CI/CD |
| `/review` | Guards (clean-code/tests/docs), مراجعة PR بنقاش موديلين, babysit PR |
| `/security` | Security audit كامل (طريقة Cloudflare) |
| `/delegate` | تسليم التنفيذ لـ CLI تاني (Codex, Claude, Cursor, Aider, ...) ومراجعة الـ diff |
| `/office` | Word, Excel, PowerPoint, PDF |
| `/comms` | Specs, Tickets, Emails |
| `/ai` | Prompts, LLMs, MCP, Automation |
| `/pro` | تخطيط، قرارات، قيادة، CV |

كل أمر بيقرأ `commands/md.md` الأول، فالـ AI هيقولك **"⚠️ BATO /md: …"** قبل ما يكرر غلطة معروفة.
عندك غلطة بتتكرر؟ ضيفها في جدول **My personal traps** في [`commands/md.md`](commands/md.md).

## التثبيت في مشروعك

```bash
node scripts/sync-to-ide.mjs /path/to/your/project   # مشروع واحد
node scripts/sync-to-ide.mjs --global                # لكل مشاريعك (~/.bato + ~/.claude + ~/.codex + ~/.gemini)
node scripts/sync-to-ide.mjs /path/to/project --dry-run
```

بينسخ كل المهارات في `.bato/` ويضيف الأوامر لـ Claude Code (`.claude/commands`)، Cursor (`.cursor/commands`)، Windsurf (`.windsurf/workflows`)، Copilot (`.github/prompts`)، Gemini CLI (`.gemini/commands`)، Codex (`~/.codex/prompts` مع `--global`).
مش بيكتب فوق أي ملف إنت عامله إلا مع `--force` (وبيعمل نسخة `.bato-backup`).

## شكل الريبو

```
commands/                    الأوامر (/bato /md /backend ...)
21st-dev/                    مهارة 21st.dev: components/<name>/{prompt.md,preview.png} + skills/ (من github.com/21st-dev/skill)
programming/
  backend/ frontend/ mobile/ web/ core-and-devops/
  review-and-security/       guard-skills + review-skills + cloudflare security-audit
design/  ai-and-modern-tools/  documents-and-office/  communication-and-emails/  professional-skills/
scripts/                     bato-lint, sync-to-ide, build-catalog, check-links
```

كل منطقة بنفس الشكل: `skill.md` (فهرس) + `skills/` (خطوات تنفيذ) + `references/` (checklists وقوالب).
الفهرس الكامل لكل ملف: [`catalog.md`](catalog.md) — والراوتر: [`skill.md`](skill.md).

## السكربتات

```bash
node scripts/bato-lint.mjs /path/to/project   # يفحص قواعد Laravel/Flutter/الكومنتات
node scripts/build-catalog.mjs                # يعيد بناء catalog.md
node scripts/check-links.mjs                  # يتأكد إن كل الروابط الداخلية شغالة
```

## مصادر المهارات المستوردة

| المهارة | المصدر |
|---|---|
| `21st-dev/skills/` | [21st-dev/skill](https://github.com/21st-dev/skill) |
| `programming/core-and-devops/skills/archify/` | [tt-a1i/archify](https://github.com/tt-a1i/archify) |
| `ai-and-modern-tools/skills/delegate/` | [amElnagdy/delegate-skills](https://github.com/amElnagdy/delegate-skills) |
| `programming/review-and-security/skills/{clean-code,test,docs,wp,woo}-guard/` | [amElnagdy/guard-skills](https://github.com/amElnagdy/guard-skills) |
| `programming/review-and-security/skills/{debate-review,babysit-pr}/` | [amElnagdy/review-skills](https://github.com/amElnagdy/review-skills) |
| `programming/frontend/skills/ui-review-loop/` | [amElnagdy/ui-review-loop](https://github.com/amElnagdy/ui-review-loop) |
| `programming/review-and-security/skills/security-audit/` | [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) |

كل مهارة مستوردة محتفظة بالـ LICENSE بتاعها. حدّثها من المصدر بدل ما تعدلها بإيدك.
