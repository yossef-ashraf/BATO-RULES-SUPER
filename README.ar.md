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
| **قول اسم الملف** | `اقرا .bato/programming/backend/skills/safe-database-migrations.md وضيف العمود` | لو عارف المهارة بالظبط |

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
- لو ملقاش أمر مناسب، بيدوّر في [`catalog.md`](catalog.md) ويقولك استخدم أنهي ملف.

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
| Controllers و Services و Repositories في Laravel/PHP | [`programming/backend/skills/coding-standards.md`](programming/backend/skills/coding-standards.md) + [`programming/backend/skills/backend-development.md`](programming/backend/skills/backend-development.md) |
| API endpoints، تصميم REST، الـ status codes، الـ pagination | [`programming/backend/skills/api-development.md`](programming/backend/skills/api-development.md) + [`programming/backend/skills/api-validation-error-handling.md`](programming/backend/skills/api-validation-error-handling.md) |
| تسجيل الدخول، الصلاحيات، الـ tokens | [`programming/backend/skills/authentication-authorization.md`](programming/backend/skills/authentication-authorization.md) |
| تصميم الجداول، الـ normalization، الـ data model | [`programming/backend/skills/database-design.md`](programming/backend/skills/database-design.md) + [`programming/backend/skills/data-modeling.md`](programming/backend/skills/data-modeling.md) |
| الـ Migrations | [`programming/backend/skills/safe-database-migrations.md`](programming/backend/skills/safe-database-migrations.md) |
| SQL بطيء، N+1، الـ indexes | [`programming/backend/skills/sql-query-optimization.md`](programming/backend/skills/sql-query-optimization.md) + [`programming/backend/skills/indexing-strategy.md`](programming/backend/skills/indexing-strategy.md) |
| الـ Transactions، الـ locks، الـ race conditions | [`programming/backend/skills/transactions-and-concurrency.md`](programming/backend/skills/transactions-and-concurrency.md) |
| الـ Queues والـ jobs والـ workers | [`programming/backend/skills/background-jobs-queues.md`](programming/backend/skills/background-jobs-queues.md) |
| الكاش و Redis | [`programming/backend/skills/caching-strategies.md`](programming/backend/skills/caching-strategies.md) |
| الـ Webhooks | [`programming/backend/references/idempotent-webhooks-pipeline.md`](programming/backend/references/idempotent-webhooks-pipeline.md) |
| الـ Multi-tenancy | [`programming/backend/references/multi-tenancy-isolation.md`](programming/backend/references/multi-tenancy-isolation.md) |
| الفلوس، المحافظ، الـ ledger | [`programming/backend/references/financial-transactions-ledger.md`](programming/backend/references/financial-transactions-ledger.md) |
| تحليل التاسك/التيكت قبل الكود | [`programming/backend/skills/ticket-analysis.md`](programming/backend/skills/ticket-analysis.md) |
| مراجعة كود الباك | [`programming/backend/skills/code-review.md`](programming/backend/skills/code-review.md) + [`programming/backend/references/review-template-pr.md`](programming/backend/references/review-template-pr.md) |
| تنضيف الكومنتات | [`programming/backend/skills/comment-cleanup.md`](programming/backend/skills/comment-cleanup.md) |
| أي حاجة تانية في الباك | [`programming/backend/skill.md`](programming/backend/skill.md) |

### `/bato-frontend`

فرونت إند React: معمارية الكومبوننتس، الـ state، CSS متجاوب، الأداء، الـ accessibility، التشطيب واختبارات المتصفح.

**التشغيل:**

```text
/bato-frontend الداشبورد بيعمل re-render مع كل حرف، صلحه
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| كومبوننت جاهز أو 21st.dev | [`21st-dev/SKILL.md`](21st-dev/SKILL.md) (or use /bato-ui) |
| معمارية الكومبوننتس ومسار الداتا | [`programming/frontend/skills/frontend-development.md`](programming/frontend/skills/frontend-development.md) + [`programming/frontend/skills/react-component-patterns.md`](programming/frontend/skills/react-component-patterns.md) |
| كود فرونت نضيف و custom hooks | [`programming/frontend/skills/clean-code-frontend.md`](programming/frontend/skills/clean-code-frontend.md) |
| الـ State: Zustand، Redux، React Query | [`programming/frontend/skills/frontend-state-management.md`](programming/frontend/skills/frontend-state-management.md) |
| تصميم متجاوب، Grid، Flexbox | [`programming/frontend/skills/responsive-css-layout.md`](programming/frontend/skills/responsive-css-layout.md) |
| صفحة بطيئة، Core Web Vitals، حجم الـ bundle | [`programming/frontend/skills/web-performance.md`](programming/frontend/skills/web-performance.md) |
| الـ Accessibility (WCAG، ARIA، الكيبورد) | [`programming/frontend/skills/web-accessibility-a11y.md`](programming/frontend/skills/web-accessibility-a11y.md) |
| التشطيب البصري، الخطوط، RTL، الحركة | [`programming/frontend/skills/senior-frontend-design.md`](programming/frontend/skills/senior-frontend-design.md) |
| اختبارات المتصفح / E2E بـ Playwright | [`programming/frontend/skills/webapp-testing.md`](programming/frontend/skills/webapp-testing.md) + [`programming/core-and-devops/skills/e2e-testing-playwright.md`](programming/core-and-devops/skills/e2e-testing-playwright.md) |
| تسجيل الواجهة والتصليح من ملاحظات اليوزر | [`programming/frontend/skills/ui-review-loop/SKILL.md`](programming/frontend/skills/ui-review-loop/SKILL.md) |
| React/Tailwind artifact من كذا ملف | [`programming/frontend/skills/web-artifacts-builder.md`](programming/frontend/skills/web-artifacts-builder.md) |
| أي حاجة تانية في الفرونت | [`programming/frontend/skill.md`](programming/frontend/skill.md) |

### `/bato-ui`

هات كومبوننت جاهز: اختار من الـ 20 كومبوننت المحفوظين من 21st.dev، أو دوّر/ثبّت من كتالوج 21st.dev، أو ولّد واحد جديد.

**التشغيل:**

```text
/bato-ui عاوز شاشة تأكيد OTP
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| اختار كومبوننت محفوظ (20 كومبوننت جاهز بصورة) | [`21st-dev/SKILL.md`](21st-dev/SKILL.md) (table "Saved components") |
| دوّر / ثبّت من كتالوج 21st.dev | [`21st-dev/skills/21st-cli-use/SKILL.md`](21st-dev/skills/21st-cli-use/SKILL.md) |
| ولّد كومبوننت جديد بـ 21st AI | [`21st-dev/skills/21st-ai/SKILL.md`](21st-dev/skills/21st-ai/SKILL.md) |
| ابني صفحة/سكشن كامل في المشروع | [`21st-dev/skills/21st-ui-build/SKILL.md`](21st-dev/skills/21st-ui-build/SKILL.md) |
| وريني كذا اتجاه تصميم | [`21st-dev/skills/21st-ui-explore/SKILL.md`](21st-dev/skills/21st-ui-explore/SKILL.md) |
| راجع واجهة موجودة | [`21st-dev/skills/21st-ui-review/SKILL.md`](21st-dev/skills/21st-ui-review/SKILL.md) |
| انشر كومبوننت / ثيم | [`21st-dev/skills/21st-registry/SKILL.md`](21st-dev/skills/21st-registry/SKILL.md) + [`21st-dev/skills/21st-design-sync/SKILL.md`](21st-dev/skills/21st-design-sync/SKILL.md) |

### `/bato-mobile`

تطبيقات Flutter (BLoC/Cubit، كود نضيف، API pipeline، التنقل، offline sync) وكمان Native iOS/Android و React Native.

**التشغيل:**

```text
/bato-mobile اعمل فيتشر الـ login بـ BLoC
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| فيتشر Flutter جديدة من الأول للآخر | [`programming/mobile/skills/feature-development.md`](programming/mobile/skills/feature-development.md) + [`programming/mobile/skills/feature-prompt.md`](programming/mobile/skills/feature-prompt.md) |
| BLoC / Cubit وأماكن الـ providers | [`programming/mobile/skills/bloc-patterns.md`](programming/mobile/skills/bloc-patterns.md) + [`programming/mobile/skills/bloc-provider-scoping.md`](programming/mobile/skills/bloc-provider-scoping.md) |
| كود نضيف وقواعد الـ Strict Six | [`programming/mobile/skills/clean-code-and-refactoring.md`](programming/mobile/skills/clean-code-and-refactoring.md) + [`programming/mobile/skills/coding-standards.md`](programming/mobile/skills/coding-standards.md) |
| نداءات الـ API، والفورم ← API | [`programming/mobile/skills/api-pipeline.md`](programming/mobile/skills/api-pipeline.md) + [`programming/mobile/skills/form-api-pipeline.md`](programming/mobile/skills/form-api-pipeline.md) |
| التنقل والـ flows اللي فيها كذا شاشة | [`programming/mobile/skills/navigation-patterns.md`](programming/mobile/skills/navigation-patterns.md) + [`programming/mobile/skills/multi-screen-flow.md`](programming/mobile/skills/multi-screen-flow.md) |
| Offline-first / المزامنة | [`programming/mobile/references/offline-sync-architecture.md`](programming/mobile/references/offline-sync-architecture.md) |
| الأخطاء، اللوج، الـ debugging | [`programming/mobile/skills/error-handling-and-resilience.md`](programming/mobile/skills/error-handling-and-resilience.md) + [`programming/mobile/skills/logging-and-debugging.md`](programming/mobile/skills/logging-and-debugging.md) |
| الأداء والـ widget rebuilds | [`programming/mobile/skills/performance-and-memory.md`](programming/mobile/skills/performance-and-memory.md) + [`programming/mobile/skills/widget-efficiency.md`](programming/mobile/skills/widget-efficiency.md) |
| العربي / RTL | [`design/skills/rtl-arabic.md`](design/skills/rtl-arabic.md) |
| Figma ← Flutter | [`design/skills/figma-to-flutter.md`](design/skills/figma-to-flutter.md) + [`design/skills/figma-widget-mapping.md`](design/skills/figma-widget-mapping.md) |
| Native iOS / Android / React Native | [`programming/mobile/skills/ios-application-dev.md`](programming/mobile/skills/ios-application-dev.md) / [`programming/mobile/skills/android-native-dev.md`](programming/mobile/skills/android-native-dev.md) / [`programming/mobile/skills/react-native-dev.md`](programming/mobile/skills/react-native-dev.md) |
| مراجعة بعد ما الفيتشر تخلص | [`programming/mobile/skills/post-feature-review.md`](programming/mobile/skills/post-feature-review.md) |
| أي حاجة تانية في الموبايل | [`programming/mobile/skill.md`](programming/mobile/skill.md) |

### `/bato-web`

ويب Fullstack: Next.js، الـ rendering والكاش، مراجعة SEO و GEO، headless CMS، WordPress و WooCommerce.

**التشغيل:**

```text
/bato-web راجع الـ SEO بتاع موقع الماركتنج
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| ويب Fullstack، SSR/SSG، caching headers | [`programming/web/skills/web-development.md`](programming/web/skills/web-development.md) |
| مراجعة PR في Next.js | [`programming/web/skills/nextjs-pr-review.md`](programming/web/skills/nextjs-pr-review.md) |
| SEO تقني / AI crawlers (GEO) | [`programming/web/skills/technical-seo-geo-audit.md`](programming/web/skills/technical-seo-geo-audit.md) + [`programming/web/skills/seo-content-optimization.md`](programming/web/skills/seo-content-optimization.md) |
| Headless CMS، الـ content model، خطوات التحرير | [`programming/web/skills/headless-cms-content-modeling.md`](programming/web/skills/headless-cms-content-modeling.md) + [`programming/web/skills/editorial-workflow-roles.md`](programming/web/skills/editorial-workflow-roles.md) |
| ثيم / بلجن WordPress | [`programming/web/skills/wordpress-theme-plugin-development.md`](programming/web/skills/wordpress-theme-plugin-development.md) + [`programming/review-and-security/skills/wp-guard/SKILL.md`](programming/review-and-security/skills/wp-guard/SKILL.md) |
| WooCommerce | [`programming/review-and-security/skills/woo-guard/SKILL.md`](programming/review-and-security/skills/woo-guard/SKILL.md) |
| أي حاجة تانية في الويب | [`programming/web/skill.md`](programming/web/skill.md) |

### `/bato-design`

شغل تصميم UI/UX: قواعد التصميم، النقد، الـ design system والـ tokens، الكومبوننتس الذرية، الألوان والخطوط، الـ wireframes، Figma، البراند.

**التشغيل:**

```text
/bato-design اعمل palette ألوان و tokens للتطبيق
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| القواعد الأساسية لأي شغل تصميم | [`design/skills/design-doctrine.md`](design/skills/design-doctrine.md) |
| تصميم UI/UX، الـ heuristics، النقد | [`design/skills/ui-ux-design.md`](design/skills/ui-ux-design.md) + [`design/skills/design-critique.md`](design/skills/design-critique.md) |
| الـ Design system والـ tokens | [`design/skills/design-systems.md`](design/skills/design-systems.md) + [`design/skills/design-tokens.md`](design/skills/design-tokens.md) |
| الكومبوننتس الذرية (atoms ← templates) | [`design/skills/ux-ui-atoms.md`](design/skills/ux-ui-atoms.md) … [`design/skills/ux-ui-templates.md`](design/skills/ux-ui-templates.md) |
| الألوان، الـ contrast، الخطوط | [`design/skills/color-palette-tuning.md`](design/skills/color-palette-tuning.md) + [`design/skills/color-theory.md`](design/skills/color-theory.md) + [`design/skills/typography.md`](design/skills/typography.md) |
| الـ Wireframes والـ user flows | [`design/skills/wireframing.md`](design/skills/wireframing.md) |
| Figma | [`design/skills/figma.md`](design/skills/figma.md) + [`design/skills/figma-mcp-mapping.md`](design/skills/figma-mcp-mapping.md) |
| البراند، اللوجو، البانرات، البوسترات | [`design/skills/brand-theme-guidelines.md`](design/skills/brand-theme-guidelines.md) + [`design/skills/logo-creation.md`](design/skills/logo-creation.md) + [`design/skills/poster-canvas-design.md`](design/skills/poster-canvas-design.md) |
| العربي / RTL | [`design/skills/rtl-arabic.md`](design/skills/rtl-arabic.md) |
| أي حاجة تانية في التصميم | [`design/skill.md`](design/skill.md) |

### `/bato-arch`

المعمارية وتصميم الأنظمة: الحدود والطبقات، الـ scaling، monolith ولا microservices، الـ patterns، الـ ADRs، خرائط Floorplan التفاعلية للكود، ورسومات Archify كـ HTML.

**التشغيل:**

```text
/bato-arch ارسم معمارية الـ payment flow
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| خريطة تفاعلية لبنية الكود والملفات والـ routes | [`programming/core-and-devops/skills/floorplan/SKILL.md`](programming/core-and-devops/skills/floorplan/SKILL.md) |
| ارسم diagram (architecture، sequence، ERD، workflow، lifecycle، timeline) كـ HTML | [`programming/core-and-devops/skills/archify/SKILL.md`](programming/core-and-devops/skills/archify/SKILL.md) |
| معمارية السوفتوير، الحدود، الطبقات | [`programming/core-and-devops/skills/software-architecture.md`](programming/core-and-devops/skills/software-architecture.md) + [`programming/core-and-devops/skills/solid-clean-architecture.md`](programming/core-and-devops/skills/solid-clean-architecture.md) |
| System design، الـ scaling، الـ capacity | [`programming/core-and-devops/skills/system-design.md`](programming/core-and-devops/skills/system-design.md) |
| Monolith ولا microservices | [`programming/core-and-devops/skills/monolith-vs-microservices.md`](programming/core-and-devops/skills/monolith-vs-microservices.md) |
| الـ Design patterns | [`programming/core-and-devops/skills/design-patterns.md`](programming/core-and-devops/skills/design-patterns.md) |
| سجّل قرار (ADR) | [`programming/core-and-devops/skills/architecture-decision-records.md`](programming/core-and-devops/skills/architecture-decision-records.md) |
| حالات محلولة (case studies) | [`programming/core-and-devops/references/system-design-solutions/`](programming/core-and-devops/references/system-design-solutions/) |

### `/bato-devops`

خطوات الشغل الهندسي: TDD، الـ debugging المنظم، التأكد قبل ما تقول "خلصت"، الخطط، git و worktrees، CI/CD، اختبارات integration/load/E2E، الجاهزية للـ production.

**التشغيل:**

```text
/bato-devops التست ده بيفشل على الـ CI بس، هات السبب
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| TDD / كتابة التستات | [`programming/core-and-devops/skills/test-driven-development.md`](programming/core-and-devops/skills/test-driven-development.md) + [`programming/core-and-devops/skills/testing.md`](programming/core-and-devops/skills/testing.md) |
| باج / تست فاشل | [`programming/core-and-devops/skills/systematic-debugging.md`](programming/core-and-devops/skills/systematic-debugging.md) |
| قبل ما تقول خلصت | [`programming/core-and-devops/skills/verification-before-completion.md`](programming/core-and-devops/skills/verification-before-completion.md) |
| خطط وبعدين نفّذ | [`programming/core-and-devops/skills/writing-plans.md`](programming/core-and-devops/skills/writing-plans.md) + [`programming/core-and-devops/skills/executing-plans.md`](programming/core-and-devops/skills/executing-plans.md) |
| Git، الـ commits، الـ worktrees | [`programming/core-and-devops/skills/git-version-control.md`](programming/core-and-devops/skills/git-version-control.md) + [`programming/core-and-devops/skills/using-git-worktrees.md`](programming/core-and-devops/skills/using-git-worktrees.md) |
| CI/CD pipelines | [`programming/core-and-devops/skills/devops-cicd.md`](programming/core-and-devops/skills/devops-cicd.md) |
| اختبارات Integration / load / E2E | [`programming/core-and-devops/skills/integration-api-testing.md`](programming/core-and-devops/skills/integration-api-testing.md) + [`programming/core-and-devops/skills/performance-load-testing.md`](programming/core-and-devops/skills/performance-load-testing.md) + [`programming/core-and-devops/skills/e2e-testing-playwright.md`](programming/core-and-devops/skills/e2e-testing-playwright.md) |
| الجاهزية للـ production | [`programming/core-and-devops/skills/production-readiness-review.md`](programming/core-and-devops/skills/production-readiness-review.md) |
| كود نضيف | [`programming/core-and-devops/skills/clean-code.md`](programming/core-and-devops/skills/clean-code.md) |
| أي حاجة تانية | [`programming/core-and-devops/skill.md`](programming/core-and-devops/skill.md) |

### `/bato-review`

مراجعة الكود بعد ما يتكتب: guards للكود النضيف والتستات والدوكس، مراجعة PR بنقاش بين موديلين، متابعة الـ PR لحد الـ merge، مراجعة Laravel و Next.js.

**التشغيل:**

```text
/bato-review شغّل الـ guards على آخر تعديل
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| لسه كاتب/معدّل كود: مراجعة clean-code | [`programming/review-and-security/skills/clean-code-guard/SKILL.md`](programming/review-and-security/skills/clean-code-guard/SKILL.md) |
| تستات اتكتبت/اتعدلت | [`programming/review-and-security/skills/test-guard/SKILL.md`](programming/review-and-security/skills/test-guard/SKILL.md) |
| دوكس اتكتبت/اتعدلت | [`programming/review-and-security/skills/docs-guard/SKILL.md`](programming/review-and-security/skills/docs-guard/SKILL.md) |
| مراجعة PR عميقة (موديلين بيتناقشوا) | [`programming/review-and-security/skills/debate-review/SKILL.md`](programming/review-and-security/skills/debate-review/SKILL.md) |
| تابع الـ PR لحد الـ merge | [`programming/review-and-security/skills/babysit-pr/SKILL.md`](programming/review-and-security/skills/babysit-pr/SKILL.md) |
| تقييم PR في Laravel | [`programming/backend/skills/code-review.md`](programming/backend/skills/code-review.md) |
| PR في Next.js | [`programming/web/skills/nextjs-pr-review.md`](programming/web/skills/nextjs-pr-review.md) |
| مراجعة الواجهة | [`21st-dev/skills/21st-ui-review/SKILL.md`](21st-dev/skills/21st-ui-review/SKILL.md) + [`programming/frontend/skills/ui-review-loop/SKILL.md`](programming/frontend/skills/ui-review-loop/SKILL.md) |
| استقبال كومنتات المراجعة | [`programming/core-and-devops/skills/receiving-code-review.md`](programming/core-and-devops/skills/receiving-code-review.md) |
| كل حاجة في القسم ده | [`programming/review-and-security/skill.md`](programming/review-and-security/skill.md) |

### `/bato-security`

الأمان: audit كامل للكود (طريقة Cloudflare)، فحص الـ injection، مراجعة أمان الباك و Next.js، الصلاحيات، WordPress/WooCommerce.

**التشغيل:**

```text
/bato-security اعمل audit للريبو ده
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| Security audit كامل للكود | [`programming/review-and-security/skills/security-audit/SKILL.md`](programming/review-and-security/skills/security-audit/SKILL.md) |
| فحص سريع لـ SQLi / XSS / injection | [`programming/core-and-devops/references/bug-injection-sql-xss.md`](programming/core-and-devops/references/bug-injection-sql-xss.md) |
| مراجعة أمان الباك | [`programming/backend/references/review-security.md`](programming/backend/references/review-security.md) |
| تسجيل الدخول والصلاحيات | [`programming/backend/skills/authentication-authorization.md`](programming/backend/skills/authentication-authorization.md) |
| أمان Next.js | [`programming/web/references/review-nextjs-security.md`](programming/web/references/review-nextjs-security.md) |
| أمان WordPress / WooCommerce | [`programming/review-and-security/skills/wp-guard/SKILL.md`](programming/review-and-security/skills/wp-guard/SKILL.md) + [`programming/review-and-security/skills/woo-guard/SKILL.md`](programming/review-and-security/skills/woo-guard/SKILL.md) |

### `/bato-delegate`

سلّم التنفيذ لـ AI CLI تاني (Codex، Claude Code، Cursor، Aider، OpenCode، Copilot، ...) وبعدين راجع الـ diff بنفسك.

**التشغيل:**

```text
/bato-delegate خلي Codex يكتب التستات بتاعة services/billing
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| أول مرة: اختار أنهي CLI يعمل أنهي شغل | [`ai-and-modern-tools/skills/delegate/delegate-setup/SKILL.md`](ai-and-modern-tools/skills/delegate/delegate-setup/SKILL.md) |
| Codex / Claude Code / Cursor / Aider / OpenCode / Antigravity / Copilot / ... | `ai-and-modern-tools/skills/delegate/<cli>-delegate/SKILL.md` (list in ai-and-modern-tools/skills/delegate/README.md) |
| قسّم الشغل على subagents بالتوازي | [`programming/core-and-devops/skills/subagent-driven-development.md`](programming/core-and-devops/skills/subagent-driven-development.md) |

### `/bato-office`

اعمل أو عدّل ملفات Word و Excel و PowerPoint و PDF، ونظّم الفواتير والملفات.

**التشغيل:**

```text
/bato-office حوّل التقرير ده لبريزنتيشن PowerPoint
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| Word (.docx) | [`documents-and-office/skills/docx.md`](documents-and-office/skills/docx.md) |
| Excel (.xlsx) | [`documents-and-office/skills/xlsx.md`](documents-and-office/skills/xlsx.md) |
| PowerPoint (.pptx) | [`documents-and-office/skills/pptx.md`](documents-and-office/skills/pptx.md) |
| PDF | [`documents-and-office/skills/pdf.md`](documents-and-office/skills/pdf.md) |
| الفواتير / تنظيم الملفات | [`documents-and-office/skills/invoice-organizer.md`](documents-and-office/skills/invoice-organizer.md) + [`documents-and-office/skills/file-organizer.md`](documents-and-office/skills/file-organizer.md) |

### `/bato-comms`

الـ specs والتذاكر، أسئلة "grill me" قبل البدء، إيميلات الإدارة والحوادث، إيميلات العملاء، الكتابة التقنية والـ changelog.

**التشغيل:**

```text
/bato-comms اكتب spec لفيتشر الإشعارات
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| اكتب spec / PRD | [`communication-and-emails/skills/to-spec.md`](communication-and-emails/skills/to-spec.md) |
| Spec ← تذاكر | [`communication-and-emails/skills/to-tickets.md`](communication-and-emails/skills/to-tickets.md) |
| اسألني قبل ما تبني (grill me) | [`communication-and-emails/skills/grill-me.md`](communication-and-emails/skills/grill-me.md) |
| إيميل للإدارة / عن حادثة | [`communication-and-emails/skills/executive-tech-email.md`](communication-and-emails/skills/executive-tech-email.md) |
| إيميل لعميل أو إيميل رسمي | [`communication-and-emails/skills/client-communication.md`](communication-and-emails/skills/client-communication.md) + [`communication-and-emails/skills/professional-email-writing.md`](communication-and-emails/skills/professional-email-writing.md) |
| الدوكس، الكتابة التقنية، الـ changelog | [`communication-and-emails/skills/technical-writing.md`](communication-and-emails/skills/technical-writing.md) + [`communication-and-emails/skills/changelog-generator.md`](communication-and-emails/skills/changelog-generator.md) |
| أي حاجة تانية | [`communication-and-emails/skill.md`](communication-and-emails/skill.md) |

### `/bato-ai`

أدوات الـ AI: الـ prompts، دمج LLM في التطبيق، MCP servers، إنشاء أو مراجعة أو تحسين الـ skills ومسارات الوصول ليها، الأتمتة، التعليم والاختبارات، شرح diff.

**التشغيل:**

```text
/bato-ai اعمل MCP server للـ Jira بتاعنا
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| كتابة الـ Prompts | [`ai-and-modern-tools/skills/prompt-engineering.md`](ai-and-modern-tools/skills/prompt-engineering.md) |
| دمج LLM في تطبيق | [`ai-and-modern-tools/skills/llm-integration.md`](ai-and-modern-tools/skills/llm-integration.md) |
| اعمل MCP server | [`ai-and-modern-tools/skills/mcp-builder.md`](ai-and-modern-tools/skills/mcp-builder.md) |
| أنشئ أو راجع أو حسّن skill ومسار الوصول ليها | [`ai-and-modern-tools/skills/skill-creator.md`](ai-and-modern-tools/skills/skill-creator.md) |
| الأتمتة / الـ workflows | [`ai-and-modern-tools/skills/ai-automation.md`](ai-and-modern-tools/skills/ai-automation.md) + [`ai-and-modern-tools/skills/workflow-automation.md`](ai-and-modern-tools/skills/workflow-automation.md) |
| علّمني / امتحني | [`ai-and-modern-tools/skills/mentor.md`](ai-and-modern-tools/skills/mentor.md) |
| اشرح diff | [`ai-and-modern-tools/skills/explain-the-diff.md`](ai-and-modern-tools/skills/explain-the-diff.md) |
| أي حاجة تانية | [`ai-and-modern-tools/skill.md`](ai-and-modern-tools/skill.md) |

### `/bato-pro`

مهارات احترافية: تخطيط المشاريع، إدارة الوقت، القرارات، حل المشاكل، القيادة، العمل الجماعي، CV مخصص.

**التشغيل:**

```text
/bato-pro ساعدني أخطط المشروع ده على مراحل كل أسبوعين
```

| عاوز | المهارة اللي بتتحمل |
|---|---|
| خطة المشروع وإدارة الوقت | [`professional-skills/skills/project-management.md`](professional-skills/skills/project-management.md) + [`professional-skills/skills/time-management.md`](professional-skills/skills/time-management.md) |
| اتخاذ القرار، التفكير النقدي، حل المشاكل | [`professional-skills/skills/decision-making.md`](professional-skills/skills/decision-making.md) + [`professional-skills/skills/problem-solving.md`](professional-skills/skills/problem-solving.md) |
| القيادة والعمل الجماعي | [`professional-skills/skills/leadership.md`](professional-skills/skills/leadership.md) + [`professional-skills/skills/teamwork.md`](professional-skills/skills/teamwork.md) |
| الـ CV | [`professional-skills/skills/tailored-resume-generator.md`](professional-skills/skills/tailored-resume-generator.md) |
| أي حاجة تانية | [`professional-skills/skill.md`](professional-skills/skill.md) |

## حزم المهارات المستوردة: إزاي تشغلها

الحزم دي منسوخة من مصدرها زي ما هي. أغلبها مش محتاج تسطب أي حاجة، والحزم اللي فيها سكربتات محتاجة الأدوات المكتوبة تحت.

### 21st.dev (`/bato-ui`): [`21st-dev/SKILL.md`](21st-dev/SKILL.md)

| المهارة | بتعمل إيه | شغّلها كده | محتاجة |
|---|---|---|---|
| الكومبوننتس المحفوظة (`21st-dev/components/<name>/`) | 20 كومبوننت React/shadcn جاهزين. كل واحد ليه `prompt.md` (الكود وخطوات الدمج) و `preview.png` | `/bato-ui ضيف كومبوننت الـ kanban board لصفحة المشاريع` | مشروع shadcn + Tailwind + TypeScript |
| [`21st-cli-use`](21st-dev/skills/21st-cli-use/SKILL.md) | تدوّر وتثبّت وتسحب كود من كتالوج 21st.dev | `/bato-ui دوّر في 21st على pricing table وثبّت أحسن واحد` | `npx @21st-dev/cli` |
| [`21st-ai`](21st-dev/skills/21st-ai/SKILL.md) | تولّد كومبوننت جديد بـ 21st AI | `/bato-ui ولّد login card بستايل glassmorphism بـ 21st AI` | حساب 21st فيه AI credits |
| [`21st-ui-build`](21st-dev/skills/21st-ui-build/SKILL.md) | تبني صفحة/سكشن كامل في مشروعك من قطع 21st | `/bato-ui ابني الـ hero والـ features والـ pricing في الـ landing` | 21st CLI |
| [`21st-ui-explore`](21st-dev/skills/21st-ui-explore/SKILL.md) | تعرض كذا اتجاه تصميم قبل البناء | `/bato-ui وريني 3 اتجاهات للداشبورد` | 21st CLI |
| [`21st-ui-review`](21st-dev/skills/21st-ui-review/SKILL.md) | تراجع واجهة موجودة وتقترح تصليحات | `/bato-ui راجع صفحة الإعدادات` | — |
| [`21st-registry`](21st-dev/skills/21st-registry/SKILL.md) | تنشر الكومبوننت/الثيم/التمبلت بتاعك على 21st | `/bato-ui انشر الـ Button بتاعنا على 21st` | API key من 21st (`API_KEY_21ST`) |
| [`21st-design-sync`](21st-dev/skills/21st-design-sync/SKILL.md) | تزامن الـ design tokens والثيم مع 21st | `/bato-ui انشر الثيم بتاعنا على 21st` | API key من 21st |

### Archify (`/bato-arch`): [`programming/core-and-devops/skills/archify/SKILL.md`](programming/core-and-devops/skills/archify/SKILL.md)

بيرسم diagrams لـ architecture و workflow و sequence و data-flow و lifecycle/state و ERD و class و tree و timeline و waterfall، كملف HTML تفاعلي مستقل، وبيراجع الرسمة قبل ما يسلّمها.
**التشغيل:** `/bato-arch ارسم sequence diagram للـ login flow من الكود`. **محتاج:** Node.js (بيشغّل `node bin/archify.mjs` من فولدر المهارة)، والناتج بيتحط في `.archify/<type>-<slug>-<time>/`.

### Floorplan (`/bato-arch`) — [`programming/core-and-devops/skills/floorplan/SKILL.md`](programming/core-and-devops/skills/floorplan/SKILL.md)

بيحوّل بنية الكود لـ graph تفاعلي يوضح الأجزاء والملفات والـ routes والروابط بينها. **التشغيل:** `/bato-arch اعمل خريطة للمشروع ده`. **محتاج:** Node.js 18 أو أحدث.

### حزمة الـ Delegate (`/bato-delegate`): [`ai-and-modern-tools/skills/delegate/`](ai-and-modern-tools/skills/delegate/README.md)

الـ agent بتاعك بيفضل هو اللي بيدير الشغل: CLI تاني يكتب الكود، والـ agent بتاعك يراجع الـ diff ويعمل الـ commit.

1. أول مرة بس: `/bato-delegate set up my fleet`. ده بيشغّل [`delegate-setup`](ai-and-modern-tools/skills/delegate/delegate-setup/SKILL.md)، اللي بيلاقي الـ CLIs المتسطبة عندك ويقترح lanes زي `feature` و `tests` و `ui`، ومش بيكتب الـ config غير بعد موافقتك.
2. بعد كده: `/bato-delegate خلي Codex ينفذ الـ refactor في services/billing` (أو `--lane tests`).

فيه مهارة لكل CLI: `agy`، `aider`، `claude`، `cline`، `codex` (و `codex-background`)، `commandcode`، `copilot`، `cursor`، `grok`، `kimi`، `muse`، `omp`، `opencode`، `pi`، `qoder`، `vibe`، `warp`، `zcode` ← `ai-and-modern-tools/skills/delegate/<cli>-delegate/SKILL.md`.
**محتاج:** Node 18+ والـ CLI اللي هتسلّمه الشغل.

### الـ Guards (`/bato-review`): [`programming/review-and-security/`](programming/review-and-security/skill.md)

دي checklists تعليمات بس، فمفيش حاجة تتسطب. شغّلها بعد ما تكتب الكود.

| المهارة | بتفحص إيه | شغّلها كده |
|---|---|---|
| [`clean-code-guard`](programming/review-and-security/skills/clean-code-guard/SKILL.md) | Clean Code، SOLID، DRY/KISS/YAGNI، وأخطاء الـ LLM المعروفة | `/bato-review شغّل clean-code-guard على آخر تعديل` |
| [`test-guard`](programming/review-and-security/skills/test-guard/SKILL.md) | جودة التستات (Jest، PHPUnit، pytest، تطبيقات LLM) | `/bato-review شغّل test-guard على tests/Feature` |
| [`docs-guard`](programming/review-and-security/skills/docs-guard/SKILL.md) | README، docstrings، API docs، changelog | `/bato-review شغّل docs-guard على README.md` |
| [`wp-guard`](programming/review-and-security/skills/wp-guard/SKILL.md) | كود بلجن/ثيم/بلوك WordPress | `/bato-web شغّل wp-guard على البلجن` |
| [`woo-guard`](programming/review-and-security/skills/woo-guard/SKILL.md) | أوردرات WooCommerce، الـ checkout، HPOS، الفلوس | `/bato-web شغّل woo-guard على تعديلات الـ checkout` |

### مراجعة الـ PR (`/bato-review`)

| المهارة | بتعمل إيه | شغّلها كده | محتاجة |
|---|---|---|---|
| [`debate-review`](programming/review-and-security/skills/debate-review/SKILL.md) | موديلين بيراجعوا الـ PR ويتناقشوا في الملاحظات، وبعدين ينزّلوا اللي اتفقوا عليه بس | `/bato-review debate-review PR #42` | Node 18+، و `gh`/`glab`/`az` عامل login، وحزمة الـ delegate |
| [`babysit-pr`](programming/review-and-security/skills/babysit-pr/SKILL.md) | بيقرا كومنتات المراجعة ويصلّح ويرد ويراجع الـ CI لحد ما الـ PR يبقى جاهز للـ merge | `/bato-review تابع PR #42` | `gh` أو `glab` عامل login، و `jq` |

### الـ Security audit (`/bato-security`): [`security-audit`](programming/review-and-security/skills/security-audit/SKILL.md)

طريقة Cloudflare: يفهم شكل الكود، يدوّر على الثغرات نوع نوع، يتأكد من كل ثغرة، وبعدين يكتب تقرير. **التشغيل:** `/bato-security اعمل audit للريبو` أو `/bato-security اعمل audit لموديول الـ auth بس`. **محتاج:** مفيش.

### الـ UI review loop (`/bato-frontend`): [`ui-review-loop`](programming/frontend/skills/ui-review-loop/SKILL.md)

بيسجّل الـ agent وهو بيجرّب الواجهة في المتصفح (فيديو + DOM timeline + network). إنت تراجع التسجيل وتكتب ملاحظاتك عليه في صفحة محلية، والـ agent يصلّح من ملاحظاتك.
**التشغيل:** `/bato-frontend شغّل ui-review-loop على الـ signup flow`. **محتاج:** Node 22+ و `agent-browser` CLI.

## باقي المهارات

الأوامر بتغطي الحاجات اللي بتتكرر. القايمة الكاملة في [`catalog.md`](catalog.md): 380 ملف، كل واحد في سطر وليه لينك. تقدر تشغّل أي مهارة منها باسمها، مثلًا `اقرا .bato/design/skills/logo-creation.md واعمل 3 أفكار لوجو`.

كل قسم ليه نفس الشكل:

```
<area>/skill.md       فهرس القسم
<area>/skills/        خطوات تنفيذ (كل ملف لمهمة واحدة)
<area>/references/    checklists وقوالب وشرح مفصّل
```

## شكل الريبو

```
commands/                    الأوامر (/bato /bato-md /bato-backend ...)
21st-dev/                    components/<name>/{prompt.md,preview.png} + skills/ (من github.com/21st-dev/skill)
programming/
  backend/ frontend/ mobile/ web/ core-and-devops/
  review-and-security/       guard-skills + review-skills + cloudflare security-audit
design/  ai-and-modern-tools/  documents-and-office/  communication-and-emails/  professional-skills/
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
- **كومبوننت 21st.dev جديد:** امشي على خطوات "Adding a new component" في [`21st-dev/SKILL.md`](21st-dev/SKILL.md).
- **غلطة شخصية جديدة:** ضيف صف في *My personal traps* في [`commands/bato-md.md`](commands/bato-md.md).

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

كل حزمة مستوردة محتفظة بالـ LICENSE بتاعها. حدّث الحزم من مصدرها بدل ما تعدلها بإيدك.

</div>
