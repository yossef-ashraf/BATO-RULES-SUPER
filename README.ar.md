<div dir="rtl">

# BATO Rules Super (النسخة العربية)

مهارات وقواعد هندسية لوكلاء الذكاء الاصطناعي (Claude Code، Codex، Cursor، Copilot، Windsurf، Gemini، Antigravity).
**كل قسم ليه أمر واحد**، ومش هتحتاج تلف في الفولدرات عشان تلاقي مهارة.

القواعد محايدة للأداة ومصدرها الموحد هو [`AGENTS.md`](AGENTS.md). سكربت `sync-to-ide.mjs` بيضيف نقطة الدخول الأصلية للوكلاء المدعومين، وكلها بتستخدم نفس الحزمة والسياسة. أي وكيل تاني يقدر يقرا `AGENTS.md` مباشرة أو يستخدم أمر `bato-<name>`.

> English version: [`README.md`](README.md). النسخة دي ترجمة احتياطي، ولو فيه اختلاف بين النسختين فالإنجليزي هو المرجع.

## البداية السريعة

1. **ثبّت BATO في مشروعك** (أو استخدم `--global` للأدوات المدعومة على مستوى المستخدم):
   ```bash
   node scripts/sync-to-ide.mjs /path/to/your/project
   ```
2. **افتح الـ agent في المشروع واكتب** `/bato`، هيسألك عن المجال؛ ولو اخترت Web هيسألك الشغل Back-end ولا Front-end ولا Full-stack أو مش متأكد.
3. **اشتغل من خلال أمر**، مثلًا `/bato-backend ضيف pagination للـ users API`.
4. **قبل الـ commit اكتب** `/bato-md`، وهو يراجع تعديلاتك على الأخطاء المعروفة.

## إزاي تشغّل مهارة

فيه 3 طرق، والتلاتة في الآخر بيقروا نفس الملفات:

| الطريقة | مثال | إمتى |
|---|---|---|
| **Slash command** | `/bato-backend ضيف endpoint للاسترجاع` | لو الأداة بتدعم أوامر مخصصة (Claude Code، Cursor، Windsurf، Copilot prompts، Gemini CLI، Codex) |
| **قول اسم الأمر** | `use bato-backend: ضيف endpoint للاسترجاع` | لو الأداة مافيهاش slash commands أو إنت في شات عادي |
| **قول اسم الملف** | `اقرا .bato/domains/software/backend/skills/safe-database-migrations.md وضيف العمود` | لو عارف المهارة بالظبط |

اللي بيحصل لما تستخدم `/bato`:

1. `/bato` بيسأل عن مجال التاسك. لو اخترت Web، بيسأل عن الطبقة. ولو الطلب واسع، ممكن يعرض التخصصات المناسبة من التصنيف؛ واختيار «مش متأكد» يخلي الـ agent يستنتجها من التاسك والمشروع. الأسئلة بتكون واحدة واحدة.
2. قبل تنفيذ التاسك المختار، الـ agent بيقرا [`commands/bato-md.md`](commands/bato-md.md) وبيحذرك بـ **`⚠️ /bato-md: #N`** قبل ما يكسر قاعدة مناسبة.
3. بيقرا فهرس التصنيف، ويحدد التخصصات المناسبة، وبعدها يحمّل كل ملفات المهارات المطلوبة للتاسك من غير مهارات ملهاش علاقة. بيجمع أكتر من تخصص لما التاسك يحتاج ده.
4. قبل ما يقول "خلصت" بيشغّل الفحوصات اللي المهارات دي طالباها.

لو كتبت `/bato` من غير تفاصيل، هيبدأ بسؤال المجال وبعدها يسألك عن التاسك. استخدم `/bato list commands` لعرض كل الأوامر. الأمر المتخصص من غير تاسك بيعرض جدوله ويسألك عاوز إيه.

## الأمرين المميزين

### `/bato`: الأسئلة التفاعلية واختيار المهارات تلقائيًا

- `/bato` بيبدأ أسئلة اختيار المجال. `/bato list commands` بيعرض كل الأوامر.
- `/bato <المهمة>` بيسأل عن المجال، ولو اخترت Web بيسأل عن الطبقة. بيسأل عن التخصص بس لو وصف التاسك سايب أكتر من اختيار منطقي.
- BATO بيقرا فهرس التصنيف وبيحمّل كل المهارات اللازمة للتخصصات اللي التاسك محتاجها، من غير تحميل التصنيف كله.
- لو ملقاش أمر مناسب، بيدوّر في [`core/catalog.md`](core/catalog.md) ويقولك استخدم أنهي ملف.

### `/bato-md`: التحذيرات (الأخطاء اللي بنقع فيها)

[`commands/bato-md.md`](commands/bato-md.md) فيه 38 غلطة، متقسمين: **All tasks** و **Backend** و **Database** و **Frontend** و **Mobile** و **Security**.

```text
/bato-md                          ← يفحص الـ git diff الحالي والخطة اللي في الشات
/bato-md plan: add wallet top-up  ← يفحص خطة قبل ما يتكتب أي كود
/bato-md app/Services/Order.php   ← يفحص ملف أو فولدر
```

النتيجة جدول (`# | الغلطة | ❌ اتكسرت / ⚠️ في خطر | فين | التصليح`)، وبعده أول حاجة لازم تتصلح والأمر اللي يتأكد منها. `/bato-md` بيحذر بس، ومش بيصلح حاجة غير لما تطلب منه.
**ضيف أخطاءك اللي بتتكرر** في جدول *My personal traps* في آخر الملف، و`/bato-md` هيفحصها كل مرة.

## الأوامر: كل أمر بيعمل إيه وبيتشغل إزاي

### `/bato-backend`

باك إند Laravel/PHP: APIs، الصلاحيات، تصميم قواعد البيانات، الـ migrations، أداء SQL، الـ transactions، الـ queues، الكاش، الـ webhooks، الـ multi-tenancy والفلوس.

**التشغيل:**

```text
/bato-backend ضيف endpoint لاسترجاع الفلوس في الـ orders API
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| Controllers و Services و Repositories في Laravel/PHP | [`domains/software/backend/skills/coding-standards.md`](domains/software/backend/skills/coding-standards.md) + [`domains/software/backend/skills/backend-development.md`](domains/software/backend/skills/backend-development.md) |
| API endpoints، تصميم REST، الـ status codes، الـ pagination | [`domains/software/backend/skills/api-development.md`](domains/software/backend/skills/api-development.md) + [`domains/software/backend/skills/api-validation-error-handling.md`](domains/software/backend/skills/api-validation-error-handling.md) |
| تسجيل الدخول، الصلاحيات، الـ tokens | [`domains/software/backend/skills/authentication-authorization.md`](domains/software/backend/skills/authentication-authorization.md) |
| تصميم الجداول، الـ normalization، الـ data model | [`domains/software/backend/skills/database-design.md`](domains/software/backend/skills/database-design.md) + [`domains/software/backend/skills/data-modeling.md`](domains/software/backend/skills/data-modeling.md) |
| الـ Migrations | [`domains/software/backend/skills/safe-database-migrations.md`](domains/software/backend/skills/safe-database-migrations.md) |
| SQL بطيء، N+1، الـ indexes | [`domains/software/backend/skills/sql-query-optimization.md`](domains/software/backend/skills/sql-query-optimization.md) + [`domains/software/backend/skills/indexing-strategy.md`](domains/software/backend/skills/indexing-strategy.md) |
| الـ Transactions، الـ locks، الـ race conditions | [`domains/software/backend/skills/transactions-and-concurrency.md`](domains/software/backend/skills/transactions-and-concurrency.md) |
| الـ Queues والـ jobs والـ workers | [`domains/software/backend/skills/background-jobs-queues.md`](domains/software/backend/skills/background-jobs-queues.md) |
| الكاش و Redis | [`domains/software/backend/skills/caching-strategies.md`](domains/software/backend/skills/caching-strategies.md) |
| الـ Webhooks | [`domains/software/backend/references/idempotent-webhooks-pipeline.md`](domains/software/backend/references/idempotent-webhooks-pipeline.md) |
| الـ Multi-tenancy | [`domains/software/backend/references/multi-tenancy-isolation.md`](domains/software/backend/references/multi-tenancy-isolation.md) |
| الفلوس، المحافظ، الـ ledger | [`domains/software/backend/references/financial-transactions-ledger.md`](domains/software/backend/references/financial-transactions-ledger.md) |
| تحليل التاسك/التيكت قبل الكود | [`domains/software/backend/skills/ticket-analysis.md`](domains/software/backend/skills/ticket-analysis.md) |
| مراجعة كود الباك | [`domains/software/backend/skills/code-review.md`](domains/software/backend/skills/code-review.md) + [`domains/software/backend/references/review-template-pr.md`](domains/software/backend/references/review-template-pr.md) |
| تنضيف الكومنتات | [`domains/software/backend/skills/comment-cleanup.md`](domains/software/backend/skills/comment-cleanup.md) |
| أي حاجة تانية في الباك | [`domains/software/backend/skill.md`](domains/software/backend/skill.md) |

### `/bato-frontend`

فرونت إند React: معمارية الكومبوننتس، الـ state، CSS متجاوب، الأداء، الـ accessibility، التشطيب واختبارات المتصفح.

**التشغيل:**

```text
/bato-frontend الداشبورد بيعمل re-render مع كل حرف، صلحه
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| كومبوننت جاهز أو 21st.dev | [`domains/software/ui-21st-dev/SKILL.md`](domains/software/ui-21st-dev/SKILL.md) (or use /bato-ui) |
| معمارية الكومبوننتس ومسار الداتا | [`domains/software/frontend/skills/frontend-development.md`](domains/software/frontend/skills/frontend-development.md) + [`domains/software/frontend/skills/react-component-patterns.md`](domains/software/frontend/skills/react-component-patterns.md) |
| كود فرونت نضيف و custom hooks | [`domains/software/frontend/skills/clean-code-frontend.md`](domains/software/frontend/skills/clean-code-frontend.md) |
| الـ State: Zustand، Redux، React Query | [`domains/software/frontend/skills/frontend-state-management.md`](domains/software/frontend/skills/frontend-state-management.md) |
| تصميم متجاوب، Grid، Flexbox | [`domains/software/frontend/skills/responsive-css-layout.md`](domains/software/frontend/skills/responsive-css-layout.md) |
| صفحة بطيئة، Core Web Vitals، حجم الـ bundle | [`domains/software/frontend/skills/web-performance.md`](domains/software/frontend/skills/web-performance.md) |
| الـ Accessibility (WCAG، ARIA، الكيبورد) | [`domains/software/frontend/skills/web-accessibility-a11y.md`](domains/software/frontend/skills/web-accessibility-a11y.md) |
| التشطيب البصري، الخطوط، RTL، الحركة | [`domains/software/frontend/skills/senior-frontend-design.md`](domains/software/frontend/skills/senior-frontend-design.md) |
| اختبارات المتصفح / E2E بـ Playwright | [`domains/software/frontend/skills/webapp-testing.md`](domains/software/frontend/skills/webapp-testing.md) + [`domains/software/core-and-devops/skills/e2e-testing-playwright.md`](domains/software/core-and-devops/skills/e2e-testing-playwright.md) |
| تسجيل الواجهة والتصليح من ملاحظات اليوزر | [`domains/software/frontend/skills/ui-review-loop/SKILL.md`](domains/software/frontend/skills/ui-review-loop/SKILL.md) |
| React/Tailwind artifact من كذا ملف | [`domains/software/frontend/skills/web-artifacts-builder.md`](domains/software/frontend/skills/web-artifacts-builder.md) |
| أي حاجة تانية في الفرونت | [`domains/software/frontend/skill.md`](domains/software/frontend/skill.md) |

### `/bato-ui`

هات كومبوننت جاهز: اختار من الـ 21 كومبوننت المحفوظين من 21st.dev، أو دوّر/ثبّت من كتالوج 21st.dev، أو ولّد واحد جديد.

**التشغيل:**

```text
/bato-ui عاوز شاشة تأكيد OTP
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| اختار كومبوننت محفوظ (21 كومبوننت جاهز بصورة) | [`domains/software/ui-21st-dev/SKILL.md`](domains/software/ui-21st-dev/SKILL.md) (table "Saved components") |
| دوّر / ثبّت من كتالوج 21st.dev | [`domains/software/ui-21st-dev/skills/21st-cli-use/SKILL.md`](domains/software/ui-21st-dev/skills/21st-cli-use/SKILL.md) |
| ولّد كومبوننت جديد بـ 21st AI | [`domains/software/ui-21st-dev/skills/21st-ai/SKILL.md`](domains/software/ui-21st-dev/skills/21st-ai/SKILL.md) |
| ابني صفحة/سكشن كامل في المشروع | [`domains/software/ui-21st-dev/skills/21st-ui-build/SKILL.md`](domains/software/ui-21st-dev/skills/21st-ui-build/SKILL.md) |
| وريني كذا اتجاه تصميم | [`domains/software/ui-21st-dev/skills/21st-ui-explore/SKILL.md`](domains/software/ui-21st-dev/skills/21st-ui-explore/SKILL.md) |
| راجع واجهة موجودة | [`domains/software/ui-21st-dev/skills/21st-ui-review/SKILL.md`](domains/software/ui-21st-dev/skills/21st-ui-review/SKILL.md) |
| انشر كومبوننت / ثيم | [`domains/software/ui-21st-dev/skills/21st-registry/SKILL.md`](domains/software/ui-21st-dev/skills/21st-registry/SKILL.md) + [`domains/software/ui-21st-dev/skills/21st-design-sync/SKILL.md`](domains/software/ui-21st-dev/skills/21st-design-sync/SKILL.md) |

### `/bato-mobile`

تطبيقات Flutter (BLoC/Cubit، كود نضيف، API pipeline، التنقل، offline sync) وكمان Native iOS/Android و React Native.

**التشغيل:**

```text
/bato-mobile اعمل فيتشر الـ login بـ BLoC
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| فيتشر Flutter جديدة من الأول للآخر | [`domains/software/mobile/skills/feature-development.md`](domains/software/mobile/skills/feature-development.md) + [`domains/software/mobile/skills/feature-prompt.md`](domains/software/mobile/skills/feature-prompt.md) |
| BLoC / Cubit وأماكن الـ providers | [`domains/software/mobile/skills/bloc-patterns.md`](domains/software/mobile/skills/bloc-patterns.md) + [`domains/software/mobile/skills/bloc-provider-scoping.md`](domains/software/mobile/skills/bloc-provider-scoping.md) |
| كود نضيف وقواعد الـ Strict Six | [`domains/software/mobile/skills/clean-code-and-refactoring.md`](domains/software/mobile/skills/clean-code-and-refactoring.md) + [`domains/software/mobile/skills/coding-standards.md`](domains/software/mobile/skills/coding-standards.md) |
| نداءات الـ API، والفورم ← API | [`domains/software/mobile/skills/api-pipeline.md`](domains/software/mobile/skills/api-pipeline.md) + [`domains/software/mobile/skills/form-api-pipeline.md`](domains/software/mobile/skills/form-api-pipeline.md) |
| التنقل والـ flows اللي فيها كذا شاشة | [`domains/software/mobile/skills/navigation-patterns.md`](domains/software/mobile/skills/navigation-patterns.md) + [`domains/software/mobile/skills/multi-screen-flow.md`](domains/software/mobile/skills/multi-screen-flow.md) |
| Offline-first / المزامنة | [`domains/software/mobile/references/offline-sync-architecture.md`](domains/software/mobile/references/offline-sync-architecture.md) |
| الأخطاء، اللوج، الـ debugging | [`domains/software/mobile/skills/error-handling-and-resilience.md`](domains/software/mobile/skills/error-handling-and-resilience.md) + [`domains/software/mobile/skills/logging-and-debugging.md`](domains/software/mobile/skills/logging-and-debugging.md) |
| الأداء والـ widget rebuilds | [`domains/software/mobile/skills/performance-and-memory.md`](domains/software/mobile/skills/performance-and-memory.md) + [`domains/software/mobile/skills/widget-efficiency.md`](domains/software/mobile/skills/widget-efficiency.md) |
| العربي / RTL | [`domains/design/skills/rtl-arabic.md`](domains/design/skills/rtl-arabic.md) |
| Figma ← Flutter | [`domains/design/skills/figma-to-flutter.md`](domains/design/skills/figma-to-flutter.md) + [`domains/design/skills/figma-widget-mapping.md`](domains/design/skills/figma-widget-mapping.md) |
| Native iOS / Android / React Native | [`domains/software/mobile/skills/ios-application-dev.md`](domains/software/mobile/skills/ios-application-dev.md) / [`domains/software/mobile/skills/android-native-dev.md`](domains/software/mobile/skills/android-native-dev.md) / [`domains/software/mobile/skills/react-native-dev.md`](domains/software/mobile/skills/react-native-dev.md) |
| مراجعة بعد ما الفيتشر تخلص | [`domains/software/mobile/skills/post-feature-review.md`](domains/software/mobile/skills/post-feature-review.md) |
| أي حاجة تانية في الموبايل | [`domains/software/mobile/skill.md`](domains/software/mobile/skill.md) |

### `/bato-web`

ويب Fullstack: Next.js، الـ rendering والكاش، مراجعة SEO و GEO، headless CMS، WordPress و WooCommerce.

**التشغيل:**

```text
/bato-web راجع الـ SEO بتاع موقع الماركتنج
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| ويب Fullstack، SSR/SSG، caching headers | [`domains/software/web/skills/web-development.md`](domains/software/web/skills/web-development.md) |
| مراجعة PR في Next.js | [`domains/software/web/skills/nextjs-pr-review.md`](domains/software/web/skills/nextjs-pr-review.md) |
| SEO تقني / AI crawlers (GEO) | [`domains/software/web/skills/technical-seo-geo-audit.md`](domains/software/web/skills/technical-seo-geo-audit.md) + [`domains/software/web/skills/seo-content-optimization.md`](domains/software/web/skills/seo-content-optimization.md) |
| Headless CMS، الـ content model، خطوات التحرير | [`domains/software/web/skills/headless-cms-content-modeling.md`](domains/software/web/skills/headless-cms-content-modeling.md) + [`domains/software/web/skills/editorial-workflow-roles.md`](domains/software/web/skills/editorial-workflow-roles.md) |
| ثيم / بلجن WordPress | [`domains/software/web/skills/wordpress-theme-plugin-development.md`](domains/software/web/skills/wordpress-theme-plugin-development.md) + [`domains/software/review-and-security/skills/wp-guard/SKILL.md`](domains/software/review-and-security/skills/wp-guard/SKILL.md) |
| WooCommerce | [`domains/software/review-and-security/skills/woo-guard/SKILL.md`](domains/software/review-and-security/skills/woo-guard/SKILL.md) |
| أي حاجة تانية في الويب | [`domains/software/web/skill.md`](domains/software/web/skill.md) |

### `/bato-design`

شغل تصميم UI/UX: قواعد التصميم، النقد، الـ design system والـ tokens، الكومبوننتس الذرية، الألوان والخطوط، الـ wireframes، Figma، البراند.

**التشغيل:**

```text
/bato-design اعمل palette ألوان و tokens للتطبيق
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| القواعد الأساسية لأي شغل تصميم | [`domains/design/skills/design-doctrine.md`](domains/design/skills/design-doctrine.md) |
| تصميم UI/UX، الـ heuristics، النقد | [`domains/design/skills/ui-ux-design.md`](domains/design/skills/ui-ux-design.md) + [`domains/design/skills/design-critique.md`](domains/design/skills/design-critique.md) |
| الـ Design system والـ tokens | [`domains/design/skills/design-systems.md`](domains/design/skills/design-systems.md) + [`domains/design/skills/design-tokens.md`](domains/design/skills/design-tokens.md) |
| الكومبوننتس الذرية (atoms ← templates) | [`domains/design/skills/ux-ui-atoms.md`](domains/design/skills/ux-ui-atoms.md) … [`domains/design/skills/ux-ui-templates.md`](domains/design/skills/ux-ui-templates.md) |
| الألوان، الـ contrast، الخطوط | [`domains/design/skills/color-palette-tuning.md`](domains/design/skills/color-palette-tuning.md) + [`domains/design/skills/color-theory.md`](domains/design/skills/color-theory.md) + [`domains/design/skills/typography.md`](domains/design/skills/typography.md) |
| الـ Wireframes والـ user flows | [`domains/design/skills/wireframing.md`](domains/design/skills/wireframing.md) |
| Figma | [`domains/design/skills/figma.md`](domains/design/skills/figma.md) + [`domains/design/skills/figma-mcp-mapping.md`](domains/design/skills/figma-mcp-mapping.md) |
| البراند، اللوجو، البانرات، البوسترات | [`domains/design/skills/brand-theme-guidelines.md`](domains/design/skills/brand-theme-guidelines.md) + [`domains/design/skills/logo-creation.md`](domains/design/skills/logo-creation.md) + [`domains/design/skills/poster-canvas-design.md`](domains/design/skills/poster-canvas-design.md) |
| العربي / RTL | [`domains/design/skills/rtl-arabic.md`](domains/design/skills/rtl-arabic.md) |
| أي حاجة تانية في التصميم | [`domains/design/skill.md`](domains/design/skill.md) |

### `/bato-arch`

المعمارية وتصميم الأنظمة: الحدود والطبقات، الـ scaling، monolith ولا microservices، الـ patterns، الـ ADRs، خرائط Floorplan التفاعلية للكود، ورسومات Archify كـ HTML.

**التشغيل:**

```text
/bato-arch ارسم معمارية الـ payment flow
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| خريطة تفاعلية لبنية الكود والملفات والـ routes | [`domains/software/core-and-devops/skills/floorplan/SKILL.md`](domains/software/core-and-devops/skills/floorplan/SKILL.md) |
| ارسم diagram (architecture، sequence، ERD، workflow، lifecycle، timeline) كـ HTML | [`domains/software/core-and-devops/skills/archify/SKILL.md`](domains/software/core-and-devops/skills/archify/SKILL.md) |
| معمارية السوفتوير، الحدود، الطبقات | [`domains/software/core-and-devops/skills/software-architecture.md`](domains/software/core-and-devops/skills/software-architecture.md) + [`domains/software/core-and-devops/skills/solid-clean-architecture.md`](domains/software/core-and-devops/skills/solid-clean-architecture.md) |
| System design، الـ scaling، الـ capacity | [`domains/software/core-and-devops/skills/system-design.md`](domains/software/core-and-devops/skills/system-design.md) |
| Monolith ولا microservices | [`domains/software/core-and-devops/skills/monolith-vs-microservices.md`](domains/software/core-and-devops/skills/monolith-vs-microservices.md) |
| الـ Design patterns | [`domains/software/core-and-devops/skills/design-patterns.md`](domains/software/core-and-devops/skills/design-patterns.md) |
| سجّل قرار (ADR) | [`domains/software/core-and-devops/skills/architecture-decision-records.md`](domains/software/core-and-devops/skills/architecture-decision-records.md) |
| حالات محلولة (case studies) | [`domains/software/core-and-devops/references/system-design-solutions/`](domains/software/core-and-devops/references/system-design-solutions/) |

### `/bato-devops`

خطوات الشغل الهندسي: TDD، الـ debugging المنظم، التأكد قبل ما تقول "خلصت"، الخطط، git و worktrees، CI/CD، اختبارات integration/load/E2E، الجاهزية للـ production.

**التشغيل:**

```text
/bato-devops التست ده بيفشل على الـ CI بس، هات السبب
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| TDD / كتابة التستات | [`domains/software/core-and-devops/skills/test-driven-development.md`](domains/software/core-and-devops/skills/test-driven-development.md) + [`domains/software/core-and-devops/skills/testing.md`](domains/software/core-and-devops/skills/testing.md) |
| باج / تست فاشل | [`domains/software/core-and-devops/skills/systematic-debugging.md`](domains/software/core-and-devops/skills/systematic-debugging.md) |
| قبل ما تقول خلصت | [`domains/software/core-and-devops/skills/verification-before-completion.md`](domains/software/core-and-devops/skills/verification-before-completion.md) |
| خطط وبعدين نفّذ | [`domains/software/core-and-devops/skills/writing-plans.md`](domains/software/core-and-devops/skills/writing-plans.md) + [`domains/software/core-and-devops/skills/executing-plans.md`](domains/software/core-and-devops/skills/executing-plans.md) |
| Git، الـ commits، الـ worktrees | [`domains/software/core-and-devops/skills/git-version-control.md`](domains/software/core-and-devops/skills/git-version-control.md) + [`domains/software/core-and-devops/skills/using-git-worktrees.md`](domains/software/core-and-devops/skills/using-git-worktrees.md) |
| CI/CD pipelines | [`domains/software/core-and-devops/skills/devops-cicd.md`](domains/software/core-and-devops/skills/devops-cicd.md) |
| اختبارات Integration / load / E2E | [`domains/software/core-and-devops/skills/integration-api-testing.md`](domains/software/core-and-devops/skills/integration-api-testing.md) + [`domains/software/core-and-devops/skills/performance-load-testing.md`](domains/software/core-and-devops/skills/performance-load-testing.md) + [`domains/software/core-and-devops/skills/e2e-testing-playwright.md`](domains/software/core-and-devops/skills/e2e-testing-playwright.md) |
| الجاهزية للـ production | [`domains/software/core-and-devops/skills/production-readiness-review.md`](domains/software/core-and-devops/skills/production-readiness-review.md) |
| كود نضيف | [`domains/software/core-and-devops/skills/clean-code.md`](domains/software/core-and-devops/skills/clean-code.md) |
| أي حاجة تانية | [`domains/software/core-and-devops/skill.md`](domains/software/core-and-devops/skill.md) |

### `/bato-review`

مراجعة الكود بعد ما يتكتب: guards للكود النضيف والتستات والدوكس، مراجعة PR بنقاش بين موديلين، متابعة الـ PR لحد الـ merge، مراجعة Laravel و Next.js.

**التشغيل:**

```text
/bato-review شغّل الـ guards على آخر تعديل
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| لسه كاتب/معدّل كود: مراجعة clean-code | [`domains/software/review-and-security/skills/clean-code-guard/SKILL.md`](domains/software/review-and-security/skills/clean-code-guard/SKILL.md) |
| تستات اتكتبت/اتعدلت | [`domains/software/review-and-security/skills/test-guard/SKILL.md`](domains/software/review-and-security/skills/test-guard/SKILL.md) |
| دوكس اتكتبت/اتعدلت | [`domains/software/review-and-security/skills/docs-guard/SKILL.md`](domains/software/review-and-security/skills/docs-guard/SKILL.md) |
| مراجعة PR عميقة (موديلين بيتناقشوا) | [`domains/software/review-and-security/skills/debate-review/SKILL.md`](domains/software/review-and-security/skills/debate-review/SKILL.md) |
| تابع الـ PR لحد الـ merge | [`domains/software/review-and-security/skills/babysit-pr/SKILL.md`](domains/software/review-and-security/skills/babysit-pr/SKILL.md) |
| تقييم PR في Laravel | [`domains/software/backend/skills/code-review.md`](domains/software/backend/skills/code-review.md) |
| PR في Next.js | [`domains/software/web/skills/nextjs-pr-review.md`](domains/software/web/skills/nextjs-pr-review.md) |
| مراجعة الواجهة | [`domains/software/ui-21st-dev/skills/21st-ui-review/SKILL.md`](domains/software/ui-21st-dev/skills/21st-ui-review/SKILL.md) + [`domains/software/frontend/skills/ui-review-loop/SKILL.md`](domains/software/frontend/skills/ui-review-loop/SKILL.md) |
| استقبال كومنتات المراجعة | [`domains/software/core-and-devops/skills/receiving-code-review.md`](domains/software/core-and-devops/skills/receiving-code-review.md) |
| كل حاجة في القسم ده | [`domains/software/review-and-security/skill.md`](domains/software/review-and-security/skill.md) |

### `/bato-security`

الأمان: audit كامل للكود (طريقة Cloudflare)، فحص الـ injection، مراجعة أمان الباك و Next.js، الصلاحيات، WordPress/WooCommerce.

**التشغيل:**

```text
/bato-security اعمل audit للريبو ده
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| Security audit كامل للكود | [`domains/software/review-and-security/skills/security-audit/SKILL.md`](domains/software/review-and-security/skills/security-audit/SKILL.md) |
| فحص سريع لـ SQLi / XSS / injection | [`domains/software/core-and-devops/references/bug-injection-sql-xss.md`](domains/software/core-and-devops/references/bug-injection-sql-xss.md) |
| مراجعة أمان الباك | [`domains/software/backend/references/review-security.md`](domains/software/backend/references/review-security.md) |
| تسجيل الدخول والصلاحيات | [`domains/software/backend/skills/authentication-authorization.md`](domains/software/backend/skills/authentication-authorization.md) |
| أمان Next.js | [`domains/software/web/references/review-nextjs-security.md`](domains/software/web/references/review-nextjs-security.md) |
| أمان WordPress / WooCommerce | [`domains/software/review-and-security/skills/wp-guard/SKILL.md`](domains/software/review-and-security/skills/wp-guard/SKILL.md) + [`domains/software/review-and-security/skills/woo-guard/SKILL.md`](domains/software/review-and-security/skills/woo-guard/SKILL.md) |

### `/bato-delegate`

سلّم التنفيذ لـ AI CLI تاني (Codex، Claude Code، Cursor، Aider، OpenCode، Copilot، ...) وبعدين راجع الـ diff بنفسك.

**التشغيل:**

```text
/bato-delegate خلي Codex يكتب التستات بتاعة services/billing
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| أول مرة: اختار أنهي CLI يعمل أنهي شغل | [`domains/ai-and-automation/skills/delegate/delegate-setup/SKILL.md`](domains/ai-and-automation/skills/delegate/delegate-setup/SKILL.md) |
| Codex / Claude Code / Cursor / Aider / OpenCode / Antigravity / Copilot / ... | `domains/ai-and-automation/skills/delegate/<cli>-delegate/SKILL.md` (list in domains/ai-and-automation/skills/delegate/README.md) |
| قسّم الشغل على subagents بالتوازي | [`domains/software/core-and-devops/skills/subagent-driven-development.md`](domains/software/core-and-devops/skills/subagent-driven-development.md) |

### `/bato-office`

اعمل أو عدّل ملفات Word و Excel و PowerPoint و PDF، ونظّم الفواتير والملفات.

**التشغيل:**

```text
/bato-office حوّل التقرير ده لبريزنتيشن PowerPoint
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| Word (.docx) | [`domains/content-and-review/documents-and-office/skills/docx.md`](domains/content-and-review/documents-and-office/skills/docx.md) |
| Use Case بصيغة Word (.docx) | [`domains/content-and-review/communication-and-emails/skills/use-case-spec.md`](domains/content-and-review/communication-and-emails/skills/use-case-spec.md) + [`domains/content-and-review/documents-and-office/skills/docx.md`](domains/content-and-review/documents-and-office/skills/docx.md) |
| Excel (.xlsx) | [`domains/content-and-review/documents-and-office/skills/xlsx.md`](domains/content-and-review/documents-and-office/skills/xlsx.md) |
| PowerPoint (.pptx) | [`domains/content-and-review/documents-and-office/skills/pptx.md`](domains/content-and-review/documents-and-office/skills/pptx.md) |
| PDF | [`domains/content-and-review/documents-and-office/skills/pdf.md`](domains/content-and-review/documents-and-office/skills/pdf.md) |
| الفواتير / تنظيم الملفات | [`domains/content-and-review/documents-and-office/skills/invoice-organizer.md`](domains/content-and-review/documents-and-office/skills/invoice-organizer.md) + [`domains/content-and-review/documents-and-office/skills/file-organizer.md`](domains/content-and-review/documents-and-office/skills/file-organizer.md) |

### `/bato-comms`

الـ Use Cases والـ specs والتذاكر، أسئلة "grill me" قبل البدء، إيميلات الإدارة والحوادث، إيميلات العملاء، الكتابة التقنية والـ changelog.

**التشغيل:**

```text
/bato-comms اكتب spec لفيتشر الإشعارات
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| اكتب Use Case (`UC_XXXX` + جدول قصص المستخدمين / الماتريكس) | [`domains/content-and-review/communication-and-emails/skills/use-case-spec.md`](domains/content-and-review/communication-and-emails/skills/use-case-spec.md) |
| اكتب spec / PRD | [`domains/content-and-review/communication-and-emails/skills/to-spec.md`](domains/content-and-review/communication-and-emails/skills/to-spec.md) |
| Spec ← تذاكر | [`domains/content-and-review/communication-and-emails/skills/to-tickets.md`](domains/content-and-review/communication-and-emails/skills/to-tickets.md) |
| اسألني قبل ما تبني (grill me) | [`domains/content-and-review/communication-and-emails/skills/grill-me.md`](domains/content-and-review/communication-and-emails/skills/grill-me.md) |
| إيميل للإدارة / عن حادثة | [`domains/content-and-review/communication-and-emails/skills/executive-tech-email.md`](domains/content-and-review/communication-and-emails/skills/executive-tech-email.md) |
| إيميل لعميل أو إيميل رسمي | [`domains/content-and-review/communication-and-emails/skills/client-communication.md`](domains/content-and-review/communication-and-emails/skills/client-communication.md) + [`domains/content-and-review/communication-and-emails/skills/professional-email-writing.md`](domains/content-and-review/communication-and-emails/skills/professional-email-writing.md) |
| الدوكس، الكتابة التقنية، الـ changelog | [`domains/content-and-review/communication-and-emails/skills/technical-writing.md`](domains/content-and-review/communication-and-emails/skills/technical-writing.md) + [`domains/content-and-review/communication-and-emails/skills/changelog-generator.md`](domains/content-and-review/communication-and-emails/skills/changelog-generator.md) |
| أي حاجة تانية | [`domains/content-and-review/communication-and-emails/skill.md`](domains/content-and-review/communication-and-emails/skill.md) |

### `/bato-ai`

أدوات الـ AI: الـ prompts، دمج LLM في التطبيق، MCP servers، إنشاء أو مراجعة أو تحسين الـ skills ومسارات الوصول ليها، الأتمتة، التعليم والاختبارات، شرح diff.

**التشغيل:**

```text
/bato-ai اعمل MCP server للـ Jira بتاعنا
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| كتابة الـ Prompts | [`domains/ai-and-automation/skills/prompt-engineering.md`](domains/ai-and-automation/skills/prompt-engineering.md) |
| دمج LLM في تطبيق | [`domains/ai-and-automation/skills/llm-integration.md`](domains/ai-and-automation/skills/llm-integration.md) |
| اعمل MCP server | [`domains/ai-and-automation/skills/mcp-builder.md`](domains/ai-and-automation/skills/mcp-builder.md) |
| أنشئ أو راجع أو حسّن skill ومسار الوصول ليها | [`domains/ai-and-automation/skills/skill-creator.md`](domains/ai-and-automation/skills/skill-creator.md) |
| الأتمتة / الـ workflows | [`domains/ai-and-automation/skills/ai-automation.md`](domains/ai-and-automation/skills/ai-automation.md) + [`domains/ai-and-automation/skills/workflow-automation.md`](domains/ai-and-automation/skills/workflow-automation.md) |
| علّمني / امتحني | [`domains/ai-and-automation/skills/mentor.md`](domains/ai-and-automation/skills/mentor.md) |
| اشرح diff | [`domains/ai-and-automation/skills/explain-the-diff.md`](domains/ai-and-automation/skills/explain-the-diff.md) |
| أي حاجة تانية | [`domains/ai-and-automation/skill.md`](domains/ai-and-automation/skill.md) |

### `/bato-pro`

مهارات احترافية: تخطيط المشاريع، إدارة الوقت، القرارات، حل المشاكل، القيادة، العمل الجماعي، CV مخصص.

**التشغيل:**

```text
/bato-pro ساعدني أخطط المشروع ده على مراحل كل أسبوعين
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| خطة المشروع وإدارة الوقت | [`domains/content-and-review/professional-skills/skills/project-management.md`](domains/content-and-review/professional-skills/skills/project-management.md) + [`domains/content-and-review/professional-skills/skills/time-management.md`](domains/content-and-review/professional-skills/skills/time-management.md) |
| اتخاذ القرار، التفكير النقدي، حل المشاكل | [`domains/content-and-review/professional-skills/skills/decision-making.md`](domains/content-and-review/professional-skills/skills/decision-making.md) + [`domains/content-and-review/professional-skills/skills/problem-solving.md`](domains/content-and-review/professional-skills/skills/problem-solving.md) |
| القيادة والعمل الجماعي | [`domains/content-and-review/professional-skills/skills/leadership.md`](domains/content-and-review/professional-skills/skills/leadership.md) + [`domains/content-and-review/professional-skills/skills/teamwork.md`](domains/content-and-review/professional-skills/skills/teamwork.md) |
| الـ CV | [`domains/content-and-review/professional-skills/skills/tailored-resume-generator.md`](domains/content-and-review/professional-skills/skills/tailored-resume-generator.md) |
| أي حاجة تانية | [`domains/content-and-review/professional-skills/skill.md`](domains/content-and-review/professional-skills/skill.md) |

## حزم المهارات المستوردة: إزاي تشغلها

الحزم دي منسوخة من مصدرها زي ما هي. أغلبها مش محتاج تسطب أي حاجة، والحزم اللي فيها سكربتات محتاجة الأدوات المكتوبة تحت.

### 21st.dev (`/bato-ui`): [`domains/software/ui-21st-dev/SKILL.md`](domains/software/ui-21st-dev/SKILL.md)

| المهارة | بتعمل إيه | شغّلها كده | محتاجة |
|---|---|---|---|
| الكومبوننتس المحفوظة (`domains/software/ui-21st-dev/components/<name>/`) | 21 كومبوننت React/shadcn جاهزين. كل واحد ليه `prompt.md` (الكود وخطوات الدمج) و `preview.png` | `/bato-ui ضيف كومبوننت الـ kanban board لصفحة المشاريع` | مشروع shadcn + Tailwind + TypeScript |
| [`21st-cli-use`](domains/software/ui-21st-dev/skills/21st-cli-use/SKILL.md) | تدوّر وتثبّت وتسحب كود من كتالوج 21st.dev | `/bato-ui دوّر في 21st على pricing table وثبّت أحسن واحد` | `npx @21st-dev/cli` |
| [`21st-ai`](domains/software/ui-21st-dev/skills/21st-ai/SKILL.md) | تولّد كومبوننت جديد بـ 21st AI | `/bato-ui ولّد login card بستايل glassmorphism بـ 21st AI` | حساب 21st فيه AI credits |
| [`21st-ui-build`](domains/software/ui-21st-dev/skills/21st-ui-build/SKILL.md) | تبني صفحة/سكشن كامل في مشروعك من قطع 21st | `/bato-ui ابني الـ hero والـ features والـ pricing في الـ landing` | 21st CLI |
| [`21st-ui-explore`](domains/software/ui-21st-dev/skills/21st-ui-explore/SKILL.md) | تعرض كذا اتجاه تصميم قبل البناء | `/bato-ui وريني 3 اتجاهات للداشبورد` | 21st CLI |
| [`21st-ui-review`](domains/software/ui-21st-dev/skills/21st-ui-review/SKILL.md) | تراجع واجهة موجودة وتقترح تصليحات | `/bato-ui راجع صفحة الإعدادات` | — |
| [`21st-registry`](domains/software/ui-21st-dev/skills/21st-registry/SKILL.md) | تنشر الكومبوننت/الثيم/التمبلت بتاعك على 21st | `/bato-ui انشر الـ Button بتاعنا على 21st` | API key من 21st (`API_KEY_21ST`) |
| [`21st-design-sync`](domains/software/ui-21st-dev/skills/21st-design-sync/SKILL.md) | تزامن الـ design tokens والثيم مع 21st | `/bato-ui انشر الثيم بتاعنا على 21st` | API key من 21st |

### Archify (`/bato-arch`): [`domains/software/core-and-devops/skills/archify/SKILL.md`](domains/software/core-and-devops/skills/archify/SKILL.md)

بيرسم diagrams لـ architecture و workflow و sequence و data-flow و lifecycle/state و ERD و class و tree و timeline و waterfall، كملف HTML تفاعلي مستقل، وبيراجع الرسمة قبل ما يسلّمها.
**التشغيل:** `/bato-arch ارسم sequence diagram للـ login flow من الكود`. **محتاج:** Node.js (بيشغّل `node bin/archify.mjs` من فولدر المهارة)، والناتج بيتحط في `.archify/<type>-<slug>-<time>/`.

### Floorplan (`/bato-arch`) — [`domains/software/core-and-devops/skills/floorplan/SKILL.md`](domains/software/core-and-devops/skills/floorplan/SKILL.md)

بيحوّل بنية الكود لـ graph تفاعلي يوضح الأجزاء والملفات والـ routes والروابط بينها. **التشغيل:** `/bato-arch اعمل خريطة للمشروع ده`. **محتاج:** Node.js 18 أو أحدث.

### حزمة الـ Delegate (`/bato-delegate`): [`domains/ai-and-automation/skills/delegate/`](domains/ai-and-automation/skills/delegate/README.md)

الـ agent بتاعك بيفضل هو اللي بيدير الشغل: CLI تاني يكتب الكود، والـ agent بتاعك يراجع الـ diff ويعمل الـ commit.

1. أول مرة بس: `/bato-delegate set up my fleet`. ده بيشغّل [`delegate-setup`](domains/ai-and-automation/skills/delegate/delegate-setup/SKILL.md)، اللي بيلاقي الـ CLIs المتسطبة عندك ويقترح lanes زي `feature` و `tests` و `ui`، ومش بيكتب الـ config غير بعد موافقتك.
2. بعد كده: `/bato-delegate خلي Codex ينفذ الـ refactor في services/billing` (أو `--lane tests`).

فيه مهارة لكل CLI: `agy`، `aider`، `claude`، `cline`، `codex` (و `codex-background`)، `commandcode`، `copilot`، `cursor`، `grok`، `kimi`، `muse`، `omp`، `opencode`، `pi`، `qoder`، `vibe`، `warp`، `zcode` ← `domains/ai-and-automation/skills/delegate/<cli>-delegate/SKILL.md`.
**محتاج:** Node 18+ والـ CLI اللي هتسلّمه الشغل.

### الـ Guards (`/bato-review`): [`domains/software/review-and-security/`](domains/software/review-and-security/skill.md)

دي checklists تعليمات بس، فمفيش حاجة تتسطب. شغّلها بعد ما تكتب الكود.

| المهارة | بتفحص إيه | شغّلها كده |
|---|---|---|
| [`clean-code-guard`](domains/software/review-and-security/skills/clean-code-guard/SKILL.md) | Clean Code، SOLID، DRY/KISS/YAGNI، وأخطاء الـ LLM المعروفة | `/bato-review شغّل clean-code-guard على آخر تعديل` |
| [`test-guard`](domains/software/review-and-security/skills/test-guard/SKILL.md) | جودة التستات (Jest، PHPUnit، pytest، تطبيقات LLM) | `/bato-review شغّل test-guard على tests/Feature` |
| [`docs-guard`](domains/software/review-and-security/skills/docs-guard/SKILL.md) | README، docstrings، API docs، changelog | `/bato-review شغّل docs-guard على README.md` |
| [`wp-guard`](domains/software/review-and-security/skills/wp-guard/SKILL.md) | كود بلجن/ثيم/بلوك WordPress | `/bato-web شغّل wp-guard على البلجن` |
| [`woo-guard`](domains/software/review-and-security/skills/woo-guard/SKILL.md) | أوردرات WooCommerce، الـ checkout، HPOS، الفلوس | `/bato-web شغّل woo-guard على تعديلات الـ checkout` |

### مراجعة الـ PR (`/bato-review`)

| المهارة | بتعمل إيه | شغّلها كده | محتاجة |
|---|---|---|---|
| [`debate-review`](domains/software/review-and-security/skills/debate-review/SKILL.md) | موديلين بيراجعوا الـ PR ويتناقشوا في الملاحظات، وبعدين ينزّلوا اللي اتفقوا عليه بس | `/bato-review debate-review PR #42` | Node 18+، و `gh`/`glab`/`az` عامل login، وحزمة الـ delegate |
| [`babysit-pr`](domains/software/review-and-security/skills/babysit-pr/SKILL.md) | بيقرا كومنتات المراجعة ويصلّح ويرد ويراجع الـ CI لحد ما الـ PR يبقى جاهز للـ merge | `/bato-review تابع PR #42` | `gh` أو `glab` عامل login، و `jq` |

### الـ Security audit (`/bato-security`): [`security-audit`](domains/software/review-and-security/skills/security-audit/SKILL.md)

طريقة Cloudflare: يفهم شكل الكود، يدوّر على الثغرات نوع نوع، يتأكد من كل ثغرة، وبعدين يكتب تقرير. **التشغيل:** `/bato-security اعمل audit للريبو` أو `/bato-security اعمل audit لموديول الـ auth بس`. **محتاج:** مفيش.

### الـ UI review loop (`/bato-frontend`): [`ui-review-loop`](domains/software/frontend/skills/ui-review-loop/SKILL.md)

بيسجّل الـ agent وهو بيجرّب الواجهة في المتصفح (فيديو + DOM timeline + network). إنت تراجع التسجيل وتكتب ملاحظاتك عليه في صفحة محلية، والـ agent يصلّح من ملاحظاتك.
**التشغيل:** `/bato-frontend شغّل ui-review-loop على الـ signup flow`. **محتاج:** Node 22+ و `agent-browser` CLI.

## باقي المهارات

الأوامر بتغطي الحاجات اللي بتتكرر. القايمة الكاملة في [`core/catalog.md`](core/catalog.md): 380 ملف، كل واحد في سطر وليه لينك. تقدر تشغّل أي مهارة منها باسمها، مثلًا `اقرا .bato/domains/design/skills/logo-creation.md واعمل 3 أفكار لوجو`.

كل قسم ليه نفس الشكل:

```
<area>/skill.md       فهرس القسم
<area>/skills/        خطوات تنفيذ (كل ملف لمهمة واحدة)
<area>/references/    checklists وقوالب وشرح مفصّل
```

## شكل الريبو

```
commands/                    الأوامر (/bato /bato-md /bato-backend ...)
domains/software/ui-21st-dev/                    components/<name>/{prompt.md,preview.png} + skills/ (من github.com/21st-dev/skill)
domains/software/
  backend/ frontend/ mobile/ web/ core-and-devops/
  review-and-security/       guard-skills + review-skills + cloudflare security-audit
design/  domains/ai-and-automation/  domains/content-and-review/documents-and-office/  domains/content-and-review/communication-and-emails/  domains/content-and-review/professional-skills/
scripts/                     bato-lint, sync-to-ide, build-catalog, check-links
```

## السكربتات

```bash
node scripts/sync-to-ide.mjs /path/to/project            # تثبيت في مشروع
node scripts/sync-to-ide.mjs --global                    # تثبيت لكل مشاريعك (~/.bato, ~/.claude, ~/.codex, ~/.gemini)
node scripts/sync-to-ide.mjs /path/to/project --dry-run  # معاينة من غير كتابة
node scripts/bato-lint.mjs /path/to/project              # فحص قواعد Laravel/Flutter/الكومنتات (PHP + Dart)
node scripts/build-catalog.mjs                           # إعادة بناء catalog.md بعد إضافة/حذف مهارات
node scripts/check-links.mjs                             # التأكد إن كل اللينكات الداخلية شغالة
```

في تثبيت المشروع، `sync-to-ide.mjs` بينسخ الحزمة إلى `.bato/` ويثبت الأوامر لـClaude Code وCursor وWindsurf وCopilot وGemini CLI، ويضيف نقاط دخول للقواعد المشتركة: `CLAUDE.md` لـClaude Code، و`AGENTS.md` لـCodex/Copilot، و`.cursorrules` لـCursor، و`.windsurfrules` لـWindsurf، و`.github/copilot-instructions.md` لـCopilot، و`GEMINI.md` لـGemini CLI. ومع `--global` يضيف القواعد المشتركة لـClaude Code وCodex وGemini CLI. كل نقاط الدخول بتستخدم نفس السياسة، ومفيش قواعد خاصة بـClaude وحده. الملفات الموجودة بتفضل زي ما هي إلا مع `--force`، وساعتها بيتحفظ منها backup باسم `.bato-backup`.

## إزاي تضيف حاجة

- **مهارة جديدة:** حطها في `<area>/skills/`، وضيف لها صف في `<area>/skill.md` (وفي `commands/bato-<name>.md` لو عاوز توصلها من أمر)، وبعدين شغّل `node scripts/build-catalog.mjs`.
- **كومبوننت 21st.dev جديد:** امشي على خطوات "Adding a new component" في [`domains/software/ui-21st-dev/SKILL.md`](domains/software/ui-21st-dev/SKILL.md).
- **غلطة شخصية جديدة:** ضيف صف في *My personal traps* في [`commands/bato-md.md`](commands/bato-md.md).

## مصادر المهارات المستوردة

| المهارة | المصدر |
|---|---|
| `domains/software/ui-21st-dev/skills/` | [21st-dev/skill](https://github.com/21st-dev/skill) |
| `domains/software/core-and-devops/skills/archify/` | [tt-a1i/archify](https://github.com/tt-a1i/archify) |
| `domains/ai-and-automation/skills/delegate/` | [amElnagdy/delegate-skills](https://github.com/amElnagdy/delegate-skills) |
| `domains/software/review-and-security/skills/{clean-code,test,docs,wp,woo}-guard/` | [amElnagdy/guard-skills](https://github.com/amElnagdy/guard-skills) |
| `domains/software/review-and-security/skills/{debate-review,babysit-pr}/` | [amElnagdy/review-skills](https://github.com/amElnagdy/review-skills) |
| `domains/software/frontend/skills/ui-review-loop/` | [amElnagdy/ui-review-loop](https://github.com/amElnagdy/ui-review-loop) |
| `domains/software/review-and-security/skills/security-audit/` | [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) |

كل حزمة مستوردة محتفظة بالـ LICENSE بتاعها. حدّث الحزم من مصدرها بدل ما تعدلها بإيدك.

</div>
