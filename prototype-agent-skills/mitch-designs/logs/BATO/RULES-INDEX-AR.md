# BATO-RULES — كل القواعد، قاعدة في كل صف

كل قاعدة في البندل، كل واحدة لوحدها. **الملف · القاعدة · ليه موجودة.**
`SKILLS-recurring-mistakes` اتدمج في `SKILLS-coding` (أول قسم فيه). `SKILLS-review` في Phase 4
بيعيد تطبيق قواعد `SKILLS-coding` كـ checks للريفيو — مش مكرّرينها هنا؛ بس قواعد الريفيو الخاصة بيه.

النسخة الإنجليزية: [RULES-INDEX.md](RULES-INDEX.md)

| # | الملف | القاعدة | ليه موجودة |
|---|------|--------|-----------|
| 1 | SKILL.md | لو مش متأكد — اسأل؛ متخترعش قاعدة أو شرط أو حالة | التخمين الواثق في منطق العمل بيطلّع الفيتشر الغلط. |
| 2 | SKILL.md | أي قاعدة عمل/شرط/حالة مش في التاسك أو الكود بتتأكد من صاحب التاسك قبل التنفيذ | التاسك والكود هما مصدر الحقيقة الوحيد. |
| 3 | SKILL.md | متعملش `git push` من نفسك | الـ push خارجي وصعب يتراجع. |
| 4 | SKILL.md | متعملش `gh pr create` / `gh pr merge` ولا تفتح/تعدّل/تدمج PR من نفسك | صاحب التاسك بيتحكم في اللي بيتنشر. |
| 5 | SKILL.md | عشان تعمل push/PR: اسأل سؤال مباشر yes/no فيه اسم البرانش والـ base والـ PR | الموافقة لازم صريحة مش مستنتجة. |
| 6 | SKILL.md | استنى "أيوه" صريحة من صاحب التاسك | ردّ غامض مش موافقة. |
| 7 | SKILL.md | بعدها اسأل تاني واستنى "أيوه" تانية صريحة | تأكيد مزدوج لفعل مالوش رجعة. |
| 8 | SKILL.md | أي "لا"، سكوت، تردّد، أو ردّ عن حاجة تانية = متكملش | مفيش استفادة من الشك في فعل خطر. |
| 9 | SKILL.md | "الشغل خلص" / "تمام" مش موافقة على push أو فتح PR | الجُمل دي بتتفهم غلط كإذن. |
| 10 | SKILL.md | روح للمهارة اللي بتناسب المرحلة الحالية | بتخلّي التشيك ليست الصح قدامك. |
| 11 | SKILL.md | اتبع ترتيب التاسك لوب: analysis → coding → comment-cleanup → review (self) → review (pre-push) | بيرسّخ تدفّق الشغل المقصود. |
| 12 | SKILL.md | لريفيو رسمي لـ PR بتاع حد تاني، استخدم `SKILLS-review` بهدف PR | الأداة الصح للشغلة دي. |
| 13 | SKILL.md | اعتبر الـ stack سياق — Laravel 9–12، PHP 8.1–8.4، layout عادي أو modular، الطبقات Controller→FormRequest→Service→Repository→Model — وعدّل كل قاعدة للنسخة المثبّتة وأعراف الريبو | التوجيه لازم يطابق الكود؛ عرف الريبو بيكسب عند التعارض. |
| 14 | SKILLS-analysis | اقرأ التاسك كلمة كلمة وأعِد صياغته بالظبط، واقتبس الـ acceptance criteria | التاسك المقروء نص بيطلّع شغل بيفوّت النقطة. |
| 15 | SKILLS-analysis | لو عنوان التاسك والوصف بيتناقضوا، قِف واسأل | تاسك غامض ما ينفعش يتنفّذ صح. |
| 16 | SKILLS-analysis | عدّد الملفات اللي هتعدّلها ومتخرجش عنها من غير سؤال | زحف السكوب والتعديلات الغريبة بيرفض الديف. |
| 17 | SKILLS-analysis | دوّر على Service / Repository / Queries موجودة قبل ما تعمل واحدة | الكلاس المكرر أكتر سبب رفض. |
| 18 | SKILLS-analysis | دوّر على scope أو relation موجودة قبل ما تكتب function جديدة | الـ framework غالبًا بيعمل الشغل أصلًا. |
| 19 | SKILLS-analysis | دوّر على Enum / config value / cron / migration موجودة للجدول المستهدف | التنفيذات الموازية بتنحرف عن بعض. |
| 20 | SKILLS-analysis | دوّر على API أو param موجود قبل ما تضيف واحد موازي | إعادة استخدام الموجود بتخلّي السطح صغير. |
| 21 | SKILLS-analysis | حدّد السكوب المتوقّع من البداية | بيخلّي صاحب التاسك يمسك بلان كبير بدري. |
| 22 | SKILLS-analysis | لو الشغل كبر عن التاسك وانت بتحلل، قِف وأكّد | الـ over-scoping رفض متكرر. |
| 23 | SKILLS-analysis | عدّد كل افتراض عمل مش مكتوب في التاسك أو الكود وأكّده | الافتراضات غير المؤكّدة بتبقى باجز. |
| 24 | SKILLS-analysis | متقدّمش قاعدة مخترعة على إنها حقيقة | بتضلّل المراجع وصاحب التاسك. |
| 25 | SKILLS-analysis | حقّق في الباج بإعادة إنتاجه بمدخلات محددة الأول | مش هتصلّح حاجة مش قادر تعيد إنتاجها. |
| 26 | SKILLS-analysis | اطلّع حالة "قبل" ونفس الحالة "بعد" | الدليل الملموس بيتغلّب على السرد. |
| 27 | SKILLS-analysis | اشرح بأرقام ومسارات كود، مش نظريات | الميكانيزم اللي متعملوش trace تخمين. |
| 28 | SKILLS-analysis | عدّد كل الحالات اللي بتفشل، مش أول واحدة بس | الإصلاح الجزئي بيرجع من الـ QA. |
| 29 | SKILLS-analysis | شوف لو مكان الإصلاح مشترك ولو هيكسر callers تانيين | إصلاح محلي في كود مشترك بيكسر فيتشرز تانية. |
| 30 | SKILLS-analysis | وانت بتحلل داتا، اشتغل من الداتا المحلية بس وقول ملفات المصدر وأعداد السجلات | بيخلّي التحليل قابل للتحقق. |
| 31 | SKILLS-analysis | افصل الفيدباك الفعلي عن الضوضاء وقول الرقم الصادق | الأرقام المضخّمة بتضلّل. |
| 32 | SKILLS-analysis | متعتبرش كومنتات البوت مساوية لفيدباك مراجع بشري | جودة إشارة مختلفة. |
| 33 | SKILLS-analysis | قول إن تصنيف الكلمات المفتاحية تقريبي واحتفظ بالداتا الخام | شفافية عن حدود المنهج. |
| 34 | SKILLS-analysis | متحسبش كومنت واحد في أكتر من تصنيف في الإجمالي | بيمنع الإجماليات المضخّمة. |
| 35 | SKILLS-analysis | البلان بيحتوي: تاسك معاد صياغته + criteria، glossary/افتراضات، قائمة ملفات دقيقة، خطوات (من غير كود)، أسئلة مفتوحة | الصيغة اللي بتخلّي صاحب التاسك يوافق قبل ما الكود يتكتب. |
| 36 | SKILLS-coding | متكتبش أي comment أو docblock في الكود | الكومنتات نص زيادة بتصان وبتنحرف عن الكود. |
| 37 | SKILLS-coding | متعملش file / class / model / Interface / Job / Command / Trait / Resource جديد من غير سؤال | غالبًا فيه واحد موجود بيعمل نفس الشغل. |
| 38 | SKILLS-coding | متعملش migration جديدة لجدول لسه في التطوير — عدّل الملف الأصلي | بيخلّي شكل الجدول في مكان واحد. |
| 39 | SKILLS-coding | حُط كل أعمدة الجدول في ملف migration **واحد** | الـ schema المبعثرة صعبة القراءة والريفيو. |
| 40 | SKILLS-coding | متعملش cron / job / API جديد وفيه واحد موجود بيعمل حاجة قريبة — وسّعه | المسارات الموازية بتنحرف وبتضاعف الصيانة. |
| 41 | SKILLS-coding | متغيّرش شكل response بتاع Resource مشترك — اسأل؛ يمكن Resource منفصل | callers تانيين معتمدين على الشكل الحالي. |
| 42 | SKILLS-coding | قبل ما تلمس Resource مشترك، شيك إنه مش مستخدم في callers تانيين | تغيير الشكل بيكسر APIs تانية بصمت. |
| 43 | SKILLS-coding | متكررش قيمة string/status ثابتة في أكتر من مكان | المجموعة بتنحرف عبر مواضع الاستدعاء. |
| 44 | SKILLS-coding | متكتبش كود معقّد، ولا سلاسل دوال طويلة، ولا دالة بتتنده مرة واحدة | صعب يتقرا وصعب يتصلّح. |
| 45 | SKILLS-coding | ادمج الدوال اللي بتتنده مرة واحدة؛ اتبع أسلوب الكود المحيط | قفزات أقل وانت بتتبّع السلوك. |
| 46 | SKILLS-coding | متلفّش الكود في `try/catch` مالوش لازمة ولا تبتلع استثناء | الخطأ المبتلع بيخبّي فشل حقيقي. |
| 47 | SKILLS-coding | لو مش عارف الاستثناء بيتصرّف فيه إزاي، اسأل | تخمين مسار الخطأ بيدخل باجز صامتة. |
| 48 | SKILLS-coding | متعدّلش كود بره التاسك، حتى لو فيه باج — بس نبّه عليه | التعديلات غير المطلوبة بتلوّث الديف. |
| 49 | SKILLS-coding | كل الـ business logic في الـ Service class — مش Repository ولا Controller ولا Model ولا Resource | مكان واحد متوقّع للّوجيك. |
| 50 | SKILLS-coding | الـ Repository/Queries class لـ DB access بس | بيخلّي طبقة الداتا رفيعة. |
| 51 | SKILLS-coding | `DB::transaction` جوّه الـ Repository، مش الـ Service | الـ transactions مكانها مع الـ DB access. |
| 52 | SKILLS-coding | متستخدمش Model مباشرة (`Model::where(...)`) جوّه Service — عدّي على الـ Repository | بيخلّي الـ DB access بره طبقة اللوجيك. |
| 53 | SKILLS-coding | خلّي عدد الـ Controllers/Services محدود — لا Controller+Service+Repository لكل feature صغيرة | تفتيت class-لكل-سطر بيضر التماسك. |
| 54 | SKILLS-coding | حُط اللوجيك القابل لإعادة الاستخدام في الكلاس اللي بيملك المفهوم | عشان الـ caller الجاي يلاقيه ويستخدمه. |
| 55 | SKILLS-coding | استخدم scope أو relation موجودة بدل ما تكتب function جديدة | بيتجنّب إعادة تنفيذ سلوك الـ framework. |
| 56 | SKILLS-coding | اعرف إن استدعاء الـ relation (`items()`) بيشغّل الـ scopes والـ collection المحمّلة (`items`) لأ | مصدر شائع لباجز "الـ scope مش بيفلتر". |
| 57 | SKILLS-coding | أي مجموعة قيم ثابتة → Enum — حتى لو مستخدمة في مكانين بس | مصدر واحد بيمنع المجموعة من الانحراف. |
| 58 | SKILLS-coding | متكررش نفس مجموعة القيم عبر methods أو ملفات كتير | الـ Enum هو المصدر الوحيد. |
| 59 | SKILLS-coding | خلّي Enum الموديول جنب الكود اللي بيملكه | تماسك؛ بيتحرك مع الموديول. |
| 60 | SKILLS-coding | قيم الـ Enum `snake_case` | ثبات في الكود. |
| 61 | SKILLS-coding | `toArray()` / `values()` على الـ Enum لازم DRY — مشتقّة من الـ cases | الـ list المكتوبة بالإيد بتقع خارج التزامن لما case جديدة تتضاف. |
| 62 | SKILLS-coding | كل الـ validation في الـ FormRequest — مش الـ Service ولا الـ Controller | مكان واحد متوقّع لقواعد المدخلات. |
| 63 | SKILLS-coding | استخدم `$request->validated()`، أبدًا `$request->all()` | `all()` بيسيب مدخلات غير متوقّعة تعدّي. |
| 64 | SKILLS-coding | أي حاجة الباك يحسبها متتقبلش من الفرونت | القيمة اللي بيبعتها العميل خطر تلاعب. |
| 65 | SKILLS-coding | الحقول اللي مش المفروض تتبعت — شيلها من الـ request، متخليهاش `nullable` | `nullable` لسه بيقبلها ويعالجها. |
| 66 | SKILLS-coding | أسماء الـ FormRequest unique ووصفية للأكشن بالظبط | الاسم العام بيتصادم وبيخبّي النية. |
| 67 | SKILLS-coding | تحقّق من كل صيغة صراحة — متعتبرش "مش صيغة A" تلقائيًا "صيغة B" | الافتراضات الرخوة بتقبل مدخلات غير صالحة. |
| 68 | SKILLS-coding | الـ Resource للتمثيل بس — مفيش Service calls، مفيش حسابات؛ اعرض الداتا عن طريق relations | بيخلّي الـ Resource مركّز وقابل للاختبار. |
| 69 | SKILLS-coding | متحسبش قيمة كل مرة لو ممكن تتخزن في الـ DB | الحساب كل قراءة شغل ضايع وممكن يختلف عن الحالة المخزّنة. |
| 70 | SKILLS-coding | مترجّعش مفتاحين بنفس القيمة بأسماء مختلفة | بيلخبط العميل وبيضاعف العقد. |
| 71 | SKILLS-coding | رجّع المفاتيح اللي العميل محتاجها بس | المفاتيح الزيادة payload وعقد لازم تحافظ عليه. |
| 72 | SKILLS-coding | الترجمات لازم تكون بشرط على اللغة الحالية، مش أول واحدة | أخذ `->first()` بيرجّع اللغة الغلط. |
| 73 | SKILLS-coding | اسم الدالة لازم يطابق اللي بترجعه | الاسم المضلّل بيسبّب استخدام غلط. |
| 74 | SKILLS-coding | مفيش N+1 — eager load بـ `with()` قبل اللوب | وصول الـ relationship جوّه لوب بيضاعف الـ queries. |
| 75 | SKILLS-coding | مفيش استدعاء API خارجي جوّه لوب أو في كل record بيتعمل | مشاكل latency و rate-limit. |
| 76 | SKILLS-coding | الـ Observers مفيهاش شغل DB تقيل؛ eager-load الـ relations بـ `with()` قبل ما يشتغل | الـ Observers بتشتغل في كل كتابة وصعب تشوفها. |
| 77 | SKILLS-coding | الإيميلات / النوتيفيكيشن للـ queue، مش instant | بيخلّيها بره مسار الـ request. |
| 78 | SKILLS-coding | مفاتيح الكاش لازم مستقرة وصحيحة — لكل user/tenant لما مخصّصة، مش على قيم متقلّبة | المفتاح الغلط بيقدّم داتا غلط أو ما بيضربش. |
| 79 | SKILLS-coding | في التطوير، عدّل الـ migration الأصلية؛ متعملش ملف جديد | شكل الجدول بيفضل في ملف واحد. |
| 80 | SKILLS-coding | متضيفش عمود جديد لو عمود موجود بيحمل المعلومة | الأعمدة المكررة بتتباعد. |
| 81 | SKILLS-coding | شيل أي عمود مالوش غرض | الأعمدة الميتة بتسبّب لبس بعدين. |
| 82 | SKILLS-coding | استخدم `text` مش `string` للـ paths والقيم اللي ممكن تعدّي 255 حرف | `string` بيقص بصمت. |
| 83 | SKILLS-coding | حالة lifecycle = status في الـ DB، مش قيمة محسوبة عند القراءة | الـ status المخزّن قابل للاستعلام ومتسق. |
| 84 | SKILLS-coding | اتبع naming conventions بتاعت الـ framework (command بينتهي بـ `Command`، service بـ `Service`) | أسماء متوقّعة وtooling شغّال. |
| 85 | SKILLS-coding | أسماء وصفية — الاسم بيقول إيه هي، مش إزاي بتتستخدم | الاسم الغامض بيخلّي الكود مش مقروء. |
| 86 | SKILLS-coding | حُط الملفات في مكانها الصح (mobile routes في ملف الموبايل، admin endpoints في directory الأدمن، feature vs module) | المكان الغلط بيكسر عقد البنية. |
| 87 | SKILLS-coding | استورد الكلاسات فوق (`use ...`)؛ مفيش full paths في نص الكود | الـ paths في النص ضوضاء وسهل تتكتب غلط. |
| 88 | SKILLS-coding | كل خطوة في أي sync / job بتكتب سطر لوج | من غيره الـ sync اللي فشل ما بيسيبش أثر. |
| 89 | SKILLS-coding | اتعامل مع فشل أي حاجة ممكن تفشل (OTP، refund، استدعاء خارجي) | الاستمرار بعد فشل صامت بيفسد الـ state. |
| 90 | SKILLS-coding | اعمل initialize للمتغيّر اللي الـ `catch` ممكن يقراه قبل الـ `try` | غير كده بيبقى undefined في الـ catch. |
| 91 | SKILLS-coding | لو دالة ممكن ترجع من غير مفتاح متوقّع، اتعامل مع ده قبل ما تستخدمه | المفتاح الـ undefined بيكرّش الـ caller. |
| 92 | SKILLS-coding | فضّل الـ spread operator على `array_merge` للـ request arrays | أنضف وبيحوّل لـ array. |
| 93 | SKILLS-coding | فضّل `Auth::user()` على `auth()->user()` | أوضح وأسهل في الاختبار. |
| 94 | SKILLS-coding | استبدل شرط مكتوب بالإيد ومتكرر في أماكن كتير بـ query scope | تعريف واحد بدل نسخ كتير. |
| 95 | SKILLS-coding | تشيك "قبل خلصت": الملفات المتفق عليها بس اتغيّرت | بيمسك زحف السكوب قبل تسليم الشغل. |
| 96 | SKILLS-coding | تشيك: صفر comments / docblocks | بيمسك أشيع regression. |
| 97 | SKILLS-coding | تشيك: صفر files / classes / migrations جديدة (أو سألت) | تاني أشيع regression. |
| 98 | SKILLS-coding | تشيك: كل اللوجيك في الـ Service، الـ transactions في الـ Repository | فحص regression للـ architecture. |
| 99 | SKILLS-coding | تشيك: كل الـ validation في FormRequest | فحص regression للـ validation. |
| 100 | SKILLS-coding | تشيك: كل القيم الثابتة كـ Enum | فحص regression للـ Enum. |
| 101 | SKILLS-coding | تشيك: الـ Resources/الدوال اللي اتلمست اتشيّكت للـ callers التانيين | بيمنع كسر فيتشرز تانية. |
| 102 | SKILLS-coding | تشيك: `php -l` على كل ملف اتغيّر | بيمسك أخطاء الـ syntax قبل الريفيو. |
| 103 | SKILLS-coding | تشيك: السكوب == اللي التاسك طلبه بالظبط | فحص الـ over-scoping. |
| 104 | SKILLS-coding | تشيك: معملتش push ولا فتحت PR | الـ push gate. |
| 105 | SKILLS-coding (guardrail) | جدول الغلطات المتكررة تشيك سريع — لو الشغل الحالي بيطابق صف، صلّحه قبل ما تكمّل | نفس البنود بترجع في الريفيو مرة ورا مرة. |
| 106 | SKILLS-coding (guardrail) | الصفوف 1، 2، 5، 6 (ملفات جديدة، كومنتات، enums، architecture) أعلى العادات قيمة للكسر | هي الأكتر تكرارًا. |
| 107 | SKILLS-coding (guardrail) | كل صف بيشاور على الـ § المفصّل اللي بيغطّيه | عشان الـ guardrail والستاندرد يفضلوا مستند واحد. |
| 108 | SKILLS-review | متبدأش ريفيو قبل ما الهدف (self / PR / pre-push) ومسار التقرير والعمق يتحددوا ويترجّعوا | ريفيو من غير سكوب = ضوضاء. |
| 109 | SKILLS-review | كومنتات الـ PR الـ inline مقفولة افتراضيًا | خارجية وصعب تتراجع. |
| 110 | SKILLS-review | Fix mode مقفول افتراضيًا — متعدّلش كود/deps/config/migrations/tests إلا لو اتطلب منفصل | الريفيو مش تعديل. |
| 111 | SKILLS-review | راجع الـ delta الأول، بعدين اقرأ كود كفاية حواليه للتحقق من الأثر | كفاءة ودقة. |
| 112 | SKILLS-review | بلّغ عن المشاكل اللي التغيير أدخلها أو زوّدها بشكل جوهري بس | متغرقش التقرير بديون الكود القديمة. |
| 113 | SKILLS-review | كل finding لازم قابل لإعادة الإنتاج من كود/config/test output/افتراض معلن | ريفيوهات مبنية على أدلة بس. |
| 114 | SKILLS-review | فضّل عدد قليل من findings عالية الثقة على كتير تحذيرات تخمينية | إشارة مش حجم. |
| 115 | SKILLS-review | اشرح ليه كل finding مهم في الكود ده، مش القاعدة العامة بس | findings قابلة للتنفيذ. |
| 116 | SKILLS-review | خلّي التوصيات محددة ومتناسبة — مفيش rewrites كبيرة لما إصلاح مركّز أأمن | التناسب. |
| 117 | SKILLS-review | اعتبر سلوك الـ framework معتمد على النسخة — اقرأ `composer.json` / `composer.lock` / config الأول | التوجيه لازم يطابق النسخة المثبّتة. |
| 118 | SKILLS-review | متوصّيش بـ caching/queues/repositories/patterns من غير دليل على مشكلة حقيقية | مفيش architecture تقليدي أعمى. |
| 119 | SKILLS-review | مخاطر الـ correctness findings؛ آراء الستايل بس لأ، إلا لو بتكسر convention ثابت في الريبو | بيفصل الباجز عن الذوق. |
| 120 | SKILLS-review | نتيجة static-analysis أو test نضيفة مش بتثبت أمان أو أداء أو صحة | متثقش زيادة في العلامات الخضرا. |
| 121 | SKILLS-review | شغّل checks غير مدمّرة بس — أبدًا `migrate:fresh` / `db:wipe` / `migrate` على DB حقيقي | بيحمي الداتا الحقيقية. |
| 122 | SKILLS-review | سجّل كل أمر validation ونتيجته وسبب تخطّي أي فحص | تقارير صادقة. |
| 123 | SKILLS-review | متقولش إن فحص نجح وهو ماتشغّلش | أمانة عن اللي اتحقّق. |
| 124 | SKILLS-review | Phase 4 بيعيد تطبيق كل قواعد `SKILLS-coding` كـ review check | الـ standards pass هو العدسة الأساسية. |
| 125 | SKILLS-review | طبّق عدسات Security / Performance / Clean-code (من `PROVIDERS/`) لما الـ diff بيلمس المناطق دي | عمق فوق الـ standards pass. |
| 126 | SKILLS-review | كل finding بيحمل ID، severity، confidence، مكان دقيق، دليل، ليه-هنا، إصلاح، تحقق، مرجع | بيخلّي الـ findings قابلة للتنفيذ. |
| 127 | SKILLS-review | متكررش نفس الـ root cause عبر التصنيفات — حُطّه تحت الأثر الأساسي | مفيش عدّ مزدوج. |
| 128 | SKILLS-review | ريفيو الـ PR بينتهي بـ merge verdict واحد، بيتبع الدليل مش عدد الكومنتات | قرار، مش كومة. |
| 129 | SKILLS-review | ريفيو الـ pre-push بيقيّم كل measurement FAIL/WARN/PASS بعدين توصية push واحدة، بشكل ميكانيكي | نفس الـ findings → نفس العلامة. |
| 130 | SKILLS-review | تقرير واحد بس — أبدًا متقسّمش security / performance / clean-code في ملفات منفصلة | شكل ثابت. |
| 131 | SKILLS-review | ضمّن كل قسم تصنيف حتى لو فاضي | بنية متوقّعة. |
| 132 | SKILLS-review | متكررش قيمة secret في التقرير — بلّغ عن المتغيّر والملف والخطر بس | أمان. |
| 133 | SKILLS-review | في الشات رجّع ملخص، الـ verdict/scorecard + الأعداد، ومسار التقرير بس | بيخلّي الشات مقروء. |
| 134 | SKILLS-review | حُط كومنتات inline على الـ PR بس عند طلب صريح، بعد التقرير، مربوطة بـ file:line، مفيش secrets، ريفيو واحد مجمّع | فعل خارجي. |
| 135 | SKILLS-review | متعملش approve أو request changes أو merge لـ PR نيابة عن اليوزر إلا لو اتقالك صراحة | الـ push gate، مطبّق على أفعال الريفيو. |
| 136 | SKILLS-review | مراجعة الـ diff ما بتأذنش بالتصرّف فيه (push / فتح PR) | بيقفل ثغرة "الريفيو عدّى، فعملت push". |
| 137 | SKILLS-comment-cleanup | عدّل الكومنتات بس — أبدًا سطر كود تنفيذي؛ `git diff` لازم يبان صفر تغيير في غير الكومنتات | كنس الكومنتات ما ينفعش يبقى refactor غير مراجَع. |
| 138 | SKILLS-comment-cleanup | ارفض البدء على working tree مش نضيف | اليوزر لازم يقدر يعمل `git diff` / `git checkout .` للنتيجة كلها. |
| 139 | SKILLS-comment-cleanup | اعرض البلان وخُد موافقة قبل تعديل أي ملف | بيعدّل افتراضيًا وبيكنس الريبو كله. |
| 140 | SKILLS-comment-cleanup | متمسحش معلومة مش قابلة للاسترجاع من الكود (licence headers، bug / spec links، مبرر workaround) | المعلومة دي مش موجودة في أي مكان تاني. |
| 141 | SKILLS-comment-cleanup | متمسحش pragma أو tool directive (`@ts-ignore`، `eslint-disable`، `# noqa`، `//go:build`) | الـ pragmas كود لابس زي الكومنت — مسح واحدة بيغيّر السلوك. |
| 142 | SKILLS-comment-cleanup | متخترعش tracking reference لـ `TODO` مالوش صاحب | المهارة ما تقدرش تعمل رقم issue. |
| 143 | SKILLS-comment-cleanup | متكررش secret مشكوك فيه — بلّغ عن الملف والسطر والنوع، مخفي | المسح مش بيعالج credential مسرّب. |
| 144 | SKILLS-comment-cleanup | حافظ على لغة الريبو — متترجمش الكومنتات للإنجليزي | احترام الكود. |
| 145 | SKILLS-comment-cleanup | التزم بإعدادات الـ linter بتاعة الريبو فوق قاعدة البيت | متحاربش قاعدة متكوّنة. |
| 146 | SKILLS-comment-cleanup | بلّغ بأمانة — إيه اتغيّر، إيه اتساب وليه، إيه اتصعّد | مفيش تقارير تعديل مزيّفة. |
| 147 | SKILLS-comment-cleanup | قصير: سطر واحد هو الافتراضي؛ الكومنتات الـ inline محدودة بـ 3 سطور | الكومنت تكلفة؛ السرد بيتبهدل. |
| 148 | SKILLS-comment-cleanup | قصير: سِيب كومنت طويل بس لخوارزمية / بروتوكول / حجة أمان / bug post-mortem حقيقية، في الـ docblock | دول بيستاهلوا طولهم. |
| 149 | SKILLS-comment-cleanup | مرتّب: كل docblock بترتيب tags واحد canonical | ثبات؛ القُرّاء بيعتمدوا عليه. |
| 150 | SKILLS-comment-cleanup | مرتّب: ترتيب `@param` لازم يطابق الـ signature؛ `@throws` بعد `@param` و `@return` | القُرّاء بيستخدموا الـ docblock لتعيين الـ arguments. |
| 151 | SKILLS-comment-cleanup | مرتّب: متخلطش سطور tags وسطور prose؛ امسح tag مش بيضيف حاجة فوق الـ signature | إزالة ضوضاء. |
| 152 | SKILLS-comment-cleanup | مكانه: الـ docblock فوق الـ declaration مباشرة من غير سطر فاضي بينهم | السطر الفاضي بيفصله عن بعض أدوات الدوك. |
| 153 | SKILLS-comment-cleanup | مكانه: الكومنت الـ inline فوق السطر اللي بيشرحه، بنفس الـ indentation | مقروئية. |
| 154 | SKILLS-comment-cleanup | مكانه: مفيش كومنتات طايرة؛ file headers فوق | اربطه أو امسحه. |
| 155 | SKILLS-comment-cleanup | معلّم: `TODO(#issue): <action>` — caps، issue متتبّع، نقطتين، action | العلامات غير المتتبّعة بتتراكم لسنين. |
| 156 | SKILLS-comment-cleanup | معلّم: علامة من غير issue بتتفلاج، متتخترعش؛ `TODO` لشغل خلص بيتفلاج للمسح مع الدليل | المهارة ما تقدرش تعمل أرقام issues. |
| 157 | SKILLS-comment-cleanup | `DUP` — كومنت بيعيد كلام الكود بيتمسح (إلا لو بيضيف *why* → اختصر للـ why) | مبيضيفش حاجة ولازم يتصان. |
| 158 | SKILLS-comment-cleanup | `LEN` — كومنت inline كبير بيتختصر للحقيقة الجوهرية | السرد بيتبهدل؛ الحقيقة هي الدائمة. |
| 159 | SKILLS-comment-cleanup | `ORD` — tags الـ docblock غير مرتّبة بتترتّب للـ canonical | الشغلة الأساسية للـ docblock هي تعيين الـ arguments. |
| 160 | SKILLS-comment-cleanup | `POS` — كومنت مفصول أو trailing-essay بيتنقل للـ declaration بتاعه | أدوات الدوك بتطلب المجاورة. |
| 161 | SKILLS-comment-cleanup | `DEAD` — كود معلّق بيتمسح (إلا لو كومنت جنبه بيقدّمه كمثال موثّق) | الـ version control بيخزّنه أصلًا. |
| 162 | SKILLS-comment-cleanup | `BANNER` — فواصل وفن أقسام بيتمسح | مبيحملش معلومة وبيتبهدل لما الأقسام تتحرك. |
| 163 | SKILLS-comment-cleanup | `CHANGELOG` — تاريخ في الكومنتات بيتمسح، إلا مرجع تيكت | الـ version control بيعمل ده أحسن. |
| 164 | SKILLS-comment-cleanup | `GENERATED` — نسبة للمساعد وحشو بيتمسح | آثار عملية التوليد، مش البرنامج. |
| 165 | SKILLS-comment-cleanup | `EMPTY` — docblock فاضي بيعيد الـ signature بيتمسح | توليد واحد = regression. |
| 166 | SKILLS-comment-cleanup | `STALE` — كومنت بيناقض الكود بيتمسح لو قديم، بيتعاد كتابته لو قابل للتحقق، بيتصعّد لو مش واضح | كومنت غلط أسوأ من مفيش. |
| 167 | SKILLS-comment-cleanup | `CONTAMINATE` — تفصيلة implementation في interface comment بتتنقل لكومنت في الـ body | بيوعد بأكتر من اللازم وبيكسر الـ callers لما الـ internals تتغيّر. |
| 168 | SKILLS-comment-cleanup | `MISSING` — ضيف docblock بسيط للـ public API غير الواضحة (units، sentinel values، معنى الرجوع، throws) | الـ interface المفروض يوفّر على الـ caller قراءة الـ body. |
| 169 | SKILLS-comment-cleanup | `SECRET` — صعّد فورًا، مخفي؛ المسح مش معالجة | الكومنتات بتوصل لأي حد عنده صلاحية على الريبو وبتفضل في git history. |
| 170 | SKILLS-comment-cleanup | ضيف docblock بس للـ public / exported API اللي غيابه بيوجع — أبدًا على getter / setter / wrapper تافه | docblock بيعيد الـ signature هو الضوضاء اللي المهارة بتشيلها. |
| 171 | SKILLS-comment-cleanup | طابق تهجئة الـ docblock بتاعت اللغة (JSDoc، PHPDoc، PEP 257، go doc، rustdoc، Javadoc…) — الترتيب واحد في كل مكان | docblock مش قادر doc generator يقراه أسوأ من مفيش. |
| 172 | SKILLS-comment-cleanup | كومنتات HTML / CSS بتوصل للبراوزر — فلاج الملاحظات الداخلية / التيكتات / الـ credentials، متعيد كتابتها بصمت | دي عامة. |
| 173 | SKILLS-comment-cleanup | كومنتات ملفات الـ config ومفتاح config معلّق بيوثّق خيار بيتساب | غالبًا التوثيق الوحيد لخيار. |
| 174 | SKILLS-delegate | سمِّ الهدف أو قِف — دي مش router؛ متختارش ولا تستبدل موديل | dispatcher صريح. |
| 175 | SKILLS-delegate | لو الهدف المسمّى مش متثبّت، قِف واعطِ تلميح التثبيت — متلجأش لـ CLI تاني | سلوك متوقّع. |
| 176 | SKILLS-delegate | read-only افتراضيًا؛ استخدم edit mode بس لما اليوزر يطلب صراحة ويأكّد | edit mode ممكن يعدّل ملفات. |
| 177 | SKILLS-delegate | متفعّلش flag تجاوز خطير لأداة (`danger-full-access`، `--dangerously-*`) | بيخلّي الـ delegate في الـ sandbox. |
| 178 | SKILLS-delegate | اعرض الأمر المحلول بالظبط وخُد تأكيد صريح قبل التنفيذ | التفويض بيصرف كريدت الهدف. |
| 179 | SKILLS-delegate | حذّر من التفويض الذاتي وأكّد؛ متسلسلش | بيفتح جلسة nested جديدة — تكلفة زيادة، خطر loop. |
| 180 | SKILLS-delegate | متحطش secrets ولا credentials في الـ prompt | بيتبعت حرفيًا لـ CLI طرف تالت على فوترته. |
| 181 | SKILLS-delegate | بلّغ عن الـ target، model، mode، exit code، وقص الـ timeout؛ متقولش نجاح على exit مش صفر | تقارير نتيجة صادقة. |
| 182 | SKILLS-delegate | بعد run في edit mode، قول لليوزر يراجع الـ working tree | المهارة مش بتراجع ولا بتطبّق تغييرات الـ delegate. |
| 183 | SKILLS-data-modeling | متخترعش أسماء executives / موظفين ولا ألقاب شركة خيالية — استخدم placeholders بين أقواس أو handles عامة | أشخاص مزيّفين بيلوّثوا الـ schema. |
| 184 | SKILLS-data-modeling | متعملش ترجمة حرفية أو عامة لمصطلح صناعي | الترجمة الآلية للمصطلح غلط وغير احترافية. |
| 185 | SKILLS-data-modeling | عرّف والتزم بمعجم الـ vertical المستهدف قبل توليد سمات الكيانات | دقة المجال. |
| 186 | SKILLS-data-modeling | متخلطش تعريف الـ DDL / schema بداتا dummy عشوائية | الـ seed data ما ينفعش تشحن كـ production DDL. |
| 187 | SKILLS-data-modeling | علّم الـ seed data كـ mock / test fixtures بأعراف قياسية | داتا اختبار قابلة للتمييز. |
| 188 | SKILLS-data-modeling | كل كيان بيتعيّن على عملية عمل — مين بيعمله/يعدّله (RBAC)، إيه الـ state machine، ليه موجود | جدول مالوش عملية عمل وراه = هواة. |
| 189 | SKILLS-data-modeling | قيّد كل status عن طريق Enum أو lookup table — أبدًا نص حر | سلامة الداتا. |
| 190 | SKILLS-data-modeling | ضمّن audit trails في كل كيان (`created_at`، `updated_at`، `deleted_at` / soft delete) | قابلية التدقيق. |
| 191 | SKILLS-data-modeling | راعِ الـ multi-tenancy / الملكية (`tenant_id` / `user_id` / `organization_id`) | عزل الـ tenant. |
| 192 | SKILLS-data-modeling | وثّق صراحة الحسابات المهمة للعمل (VAT، totals صافية، تحويلات وحدات) | هي مصدر باجز خفية. |
| 193 | SKILLS-data-modeling | خلّي كل سجل mock قابل للتمييز كداتا dummy | بيمنع تسرّب داتا الاختبار لتفكير الـ production. |
| 194 | SKILLS-tech-communication | متحطش اسم مزيّف لـ CEO أو CFO أو partner أو زميل — حُط كل مجهول بين أقواس | اسم مزيّف في إيميل تنفيذي فشل مصداقية. |
| 195 | SKILLS-tech-communication | متفتحش بكليشيه تحية — افتح بمرجع المشروع والتاريخ والهدف | التنفيذيين عايزين النقطة فورًا. |
| 196 | SKILLS-tech-communication | اربط كل تغيير تقني بنتيجة عمل (مبدأ "so what?") | أصحاب المصلحة يهمهم الأثر والـ downtime والتكلفة — مش التغيير نفسه. |
| 197 | SKILLS-tech-communication | راجع مصطلحات مجال العمل | المصطلح الغلط بيضلّل القارئ. |
| 198 | SKILLS-tech-communication | افصل بوضوح اللي خلص، اللي شغّال، واللي محتاج موافقة | بيمنع صاحب مصلحة يتصرّف على الحالة الغلط. |
| 199 | SKILLS-tech-communication | اتبع تخطيط الإيميل: Summary → Key Changes → Business & Operational Impact → Next Steps (بأصحاب وتواريخ) | شكل متوقّع يقدر القارئ يمسحه بسرعة. |
| 200 | SKILLS-tech-communication | كل action item ليه صاحب وتاريخ | عشان الطلب يكون واضح. |
| 201 | PROVIDERS/REVIEW-SECURITY | اعتبر كل route، controller، middleware، Form Request، Gate / Policy، Job، listener، scheduled command، broadcast channel، webhook، OAuth callback، signed URL، وendpoint ملفات كأنها متأثرة بمهاجم | بيعرّف سطح الهجوم للريفيو. |
| 202 | PROVIDERS/REVIEW-SECURITY | اعتبر كل input من الـ request غير موثوق — route params، query string، body، JSON، headers، cookies، metadata الملفات المرفوعة، وردود APIs خارجية | انضباط trust-boundary. |
| 203 | PROVIDERS/REVIEW-SECURITY | تحقّق من الـ authentication AND authorization على المورد المستهدف لكل عملية privileged | broken object-level authorization (IDOR). |
| 204 | PROVIDERS/REVIEW-SECURITY | أكّد إن `authorize()` في Form Request مش بس `return true` | `authorize()` صوري = مفيش authorization. |
| 205 | PROVIDERS/REVIEW-SECURITY | الموديلات بتعلن `$fillable` أو `$guarded` مقصود؛ خُد بالك من `$guarded = []` مع `$request->all()` | Mass assignment. |
| 206 | PROVIDERS/REVIEW-SECURITY | فلاج `create` / `update` / `fill` / `forceFill` المتغذّي من `$request->all()` لما فيه أعمدة حساسة | تصعيد صلاحيات عبر mass assignment. |
| 207 | PROVIDERS/REVIEW-SECURITY | أكّد إن الـ input موثوق في أي مكان فيه `Model::unguard()` أو `forceFill()` | بيتخطّوا حماية mass-assignment. |
| 208 | PROVIDERS/REVIEW-SECURITY | validation في السيرفر بقواعد صريحة وحدود؛ allowlists لـ enums، sort columns، file types، وجهات redirect | ثقة الـ input. |
| 209 | PROVIDERS/REVIEW-SECURITY | راجع `DB::raw`، `whereRaw`، `havingRaw`، `orderByRaw`، `selectRaw`، `DB::statement`، وأي column / table / direction مُدرج | SQL injection. |
| 210 | PROVIDERS/REVIEW-SECURITY | `orderBy($column)` ديناميكي لازم يعمل allowlist للعمود | SQL injection عبر order clause. |
| 211 | PROVIDERS/REVIEW-SECURITY | اعتبر `{!! !!}`، `Js::from`، `HtmlString`، `@php echo` مصارف XSS لما تتغذّى بداتا مستخدم | XSS. |
| 212 | PROVIDERS/REVIEW-SECURITY | راجع `exec`، `shell_exec`، `system`، `passthru`، `proc_open`، Symfony `Process` المبنية من input مستخدم | Command injection. |
| 213 | PROVIDERS/REVIEW-SECURITY | تجنّب `eval` و`unserialize` على داتا غير موثوقة | PHP object injection. |
| 214 | PROVIDERS/REVIEW-SECURITY | تحقّق/طبّع أسماء ومسارات الملفات المتحكّم فيها من المستخدم المستخدمة مع `Storage`، `file_get_contents`، `response()->download()` | Path traversal. |
| 215 | PROVIDERS/REVIEW-SECURITY | شيّك config الـ cookie / session — `HttpOnly`، `Secure`، `SameSite`، encryption، lifetime | أمان الـ session. |
| 216 | PROVIDERS/REVIEW-SECURITY | الـ routes اللي بتغيّر state بتحتاج CSRF protection؛ راجع كل `$except` في `VerifyCsrfToken` | CSRF. |
| 217 | PROVIDERS/REVIEW-SECURITY | tokens الـ API لها scopes / abilities / expiry صح وبتتلغى عند logout / تغيير الباسورد | إساءة استخدام token. |
| 218 | PROVIDERS/REVIEW-SECURITY | الباسوردات hashed بـ `Hash::make` / bcrypt / argon — أبدًا `md5` / `sha1`؛ `Hash::needsRehash` عند login | تخزين credentials. |
| 219 | PROVIDERS/REVIEW-SECURITY | signed URLs للأفعال بدون token، مع التحقق من الـ expiry | حماية من التلاعب. |
| 220 | PROVIDERS/REVIEW-SECURITY | `Http` / `file_get_contents` / cURL من السيرفر لـ URLs من المستخدم بتحتاج allowlists، حدود redirect، timeouts | SSRF. |
| 221 | PROVIDERS/REVIEW-SECURITY | تحقّق من وجهات `redirect()` / `Redirect::to()` ضد allowlist | Open redirect. |
| 222 | PROVIDERS/REVIEW-SECURITY | رفع الملفات بيتحقّق من الحجم، MIME والامتداد (allowlist)، الـ disk الصح، ومش بيتقدّم من مسار قابل للتنفيذ | إساءة رفع / RCE. |
| 223 | PROVIDERS/REVIEW-SECURITY | الـ webhooks بتتحقّق من التوقيعات على الـ raw payload، بتفرض نوافذ timestamp / replay، وبتفشل مقفول | تزوير webhook. |
| 224 | PROVIDERS/REVIEW-SECURITY | `APP_DEBUG` لازم false في الـ production | صفحات الديباج بتسرّب البيئة وstack traces والـ queries. |
| 225 | PROVIDERS/REVIEW-SECURITY | مفيش secrets متعمولها commit؛ `.env` مش متتبّع؛ مفيش API keys / tokens في كود أو logs أو exception context | تسريب secret. |
| 226 | PROVIDERS/REVIEW-SECURITY | شيل `dd()`، `dump()`، `var_dump()`، `ray()`، ولوجينج مطوّل للـ request bodies / PII | تسريب معلومات. |
| 227 | PROVIDERS/REVIEW-SECURITY | راجع config الـ CORS، trusted proxies، وsecurity headers | Misconfiguration. |
| 228 | PROVIDERS/REVIEW-SECURITY | اعتمد على `composer audit` / advisories للثغرات القابلة للوصول — متخترعش حالة CVE | مراجعة dependencies مبنية على أدلة. |
| 229 | PROVIDERS/REVIEW-SECURITY | rate-limit للـ login، password reset، OTP، search، export، queries تقيلة، uploads، وwebhooks | إساءة / brute force. |
| 230 | PROVIDERS/REVIEW-SECURITY | الـ logs وردود الأخطاء مش لازم تحتوي secrets، tokens، PII، SQL، أو تفاصيل بنية تحتية داخلية | تسريب معلومات. |
| 231 | PROVIDERS/REVIEW-SECURITY | أكّد إن الـ queries scoped (global scopes أو `where` صريح) عشان tenant ما يقدرش يقرأ / يكتب داتا حد تاني | وصول cross-tenant. |
| 232 | PROVIDERS/REVIEW-SECURITY | أي security finding لازم يوصف مسار هجوم أو فشل قابل للوصول | إشارة مش ضوضاء. |
| 233 | PROVIDERS/REVIEW-PERFORMANCE | دوّر على وصول relationship جوّه loops أو Blade وصلّح بـ `with()` / `load()` / `withCount()` / `withSum()` | N+1 أشيع regression في Laravel. |
| 234 | PROVIDERS/REVIEW-PERFORMANCE | فكّر في `Model::preventLazyLoading()` في غير الـ production لمسك N+1 | كشف مبكّر. |
| 235 | PROVIDERS/REVIEW-PERFORMANCE | اجمع الـ queries جوّه loops في query واحدة (`whereIn`، batched insert / upsert) أو join | عدد الـ queries. |
| 236 | PROVIDERS/REVIEW-PERFORMANCE | تجنّب `SELECT *` و`all()` / `get()` غير محدودة على جداول كبيرة — اختار الأعمدة المحتاجة وpaginate | Over-fetching. |
| 237 | PROVIDERS/REVIEW-PERFORMANCE | عالج الـ datasets الكبيرة بـ `chunk`، `chunkById`، `cursor`، أو `lazy()` | انفجار الذاكرة. |
| 238 | PROVIDERS/REVIEW-PERFORMANCE | أعمدة الـ `where` / `orderBy` / join / FK الجديدة من التغيير لازم يكون وراها index | queries بطيئة. |
| 239 | PROVIDERS/REVIEW-PERFORMANCE | استخدم `exists()` / `doesntExist()` بدل `count() > 0`، وaggregates على مستوى الـ DB بدل العدّ في PHP | شغل ضايع. |
| 240 | PROVIDERS/REVIEW-PERFORMANCE | اجمع أو كاش الـ queries المكررة / الزائدة جوّه request واحد | عدد الـ queries. |
| 241 | PROVIDERS/REVIEW-PERFORMANCE | كاش القراءات المتكررة الغالية بس لما الـ staleness مقبولة | صحة مقابل سرعة. |
| 242 | PROVIDERS/REVIEW-PERFORMANCE | مفاتيح الكاش بتشمل معرّف المستخدم / الـ tenant لما الداتا مخصّصة | أبدًا ما تقدّم داتا مكاشة لمستخدم لمستخدم تاني. |
| 243 | PROVIDERS/REVIEW-PERFORMANCE | invalidate أو tag الكاش عند الكتابة | داتا قديمة. |
| 244 | PROVIDERS/REVIEW-PERFORMANCE | أبدًا ما تكاش داتا حساسة للـ authorization تحت مفتاح مشترك | تسريب صلاحية. |
| 245 | PROVIDERS/REVIEW-PERFORMANCE | الكود مش لازم يعتمد على `env()` بره ملفات الـ config | بيرجّع null لما الـ config مكاش. |
| 246 | PROVIDERS/REVIEW-PERFORMANCE | ابعت الشغل المتزامن الغالي (email، notifications، API خارجي، image / PDF، exports، reports) لـ queued Job | latency الـ request. |
| 247 | PROVIDERS/REVIEW-PERFORMANCE | الـ Jobs لازم idempotent، ليها `timeout` / `tries`، وبتـ serialize IDs مش موديلات كاملة | أمان retry، حجم الـ payload. |
| 248 | PROVIDERS/REVIEW-PERFORMANCE | batch وchunk الأحمال الخلفية الكبيرة — مفيش job عملاق واحد ماسك worker | تجويع الـ worker. |
| 249 | PROVIDERS/REVIEW-PERFORMANCE | تحت Octane، خُد بالك من تسرّب الـ state — static properties، singletons ماسكة state الـ request، mutation عام | تسريب داتا / نمو ذاكرة. |
| 250 | PROVIDERS/REVIEW-PERFORMANCE | الـ API Resources بتعرض الحقول المحتاجة بس؛ تجنّب رجوع موديلات كاملة بـ relationships محمّلة ومخفية | حجم الـ payload. |
| 251 | PROVIDERS/REVIEW-PERFORMANCE | تجنّب تحميل relationships مش بتتـ serialize؛ تجنّب lazy-loading أثناء الـ serialization | N+1 / over-fetch. |
| 252 | PROVIDERS/REVIEW-PERFORMANCE | paginate وحُدّ ردود القوائم؛ stream الملفات / exports الكبيرة بدل بناءها في الذاكرة | ذاكرة / payload. |
| 253 | PROVIDERS/REVIEW-PERFORMANCE | غياب القياسات بيقلّل الثقة بس مش بيمنع الإبلاغ عن N+1 واضح أو index ناقص أو regression خوارزمي | حاجز أدلة عملي. |
| 254 | PROVIDERS/REVIEW-CLEAN-CODE | الأسماء بتكشف نية المجال وبتتبع أعراف الـ framework (models مفرد، جداول جمع، `PascalCase` classes، `camelCase` methods، `snake_case` config) | مقروئية. |
| 255 | PROVIDERS/REVIEW-CLEAN-CODE | أسماء الـ boolean بتوضّح معنى true / false (`isActive`، `hasAccess`) | مقروئية. |
| 256 | PROVIDERS/REVIEW-CLEAN-CODE | خلّي الـ controllers رفيعة — validate عبر Form Requests، فوّض لـ services / actions / jobs، رجّع Resources / views | فصل الاهتمامات. |
| 257 | PROVIDERS/REVIEW-CLEAN-CODE | حُط query logic قابل لإعادة الاستخدام في model scopes أو query objects؛ قواعد المجال في services / actions؛ repositories بس لما بتقلّل الـ coupling | الطبقة الصح للشغلة الصح. |
| 258 | PROVIDERS/REVIEW-CLEAN-CODE | تجنّب "god" models / services وتفتيت class-لكل-سطر | التماسك. |
| 259 | PROVIDERS/REVIEW-CLEAN-CODE | فضّل تدفّق داتا صريح على mutation خفي، static state، وaction at a distance | القابلية للتنبؤ. |
| 260 | PROVIDERS/REVIEW-CLEAN-CODE | استخدم guard clauses لتقليل الـ nesting؛ خلّي الـ side effects ظاهرة | مقروئية. |
| 261 | PROVIDERS/REVIEW-CLEAN-CODE | استخرج كود لما بيعمل مفهوم ذي معنى، بيشيل تكرار خطر، أو بيسهّل الاختبار — مش بس لتقليل عدد السطور | تجريد هادف. |
| 262 | PROVIDERS/REVIEW-CLEAN-CODE | بلّغ عن التكرار لما اللوجيك المتكرر ممكن ينحرف أو بيرمّز نفس قاعدة العمل بشكل غير متسق | خطر التغيير. |
| 263 | PROVIDERS/REVIEW-CLEAN-CODE | متجبرش كود غير مرتبط في trait / base class مشترك عشان شكله متشابه النهارده | تجريد سابق لأوانه. |
| 264 | PROVIDERS/REVIEW-CLEAN-CODE | استخدم تعريفات type للـ parameter / return / property؛ `enum` للمجموعات الثابتة؛ `readonly` للـ value objects؛ constructor property promotion | أمان الـ type. |
| 265 | PROVIDERS/REVIEW-CLEAN-CODE | فضّل DTO / value object على array associative غير مكتوب متمرّر عبر حدود؛ validate الداتا الخارجية عند الحدود | العقود. |
| 266 | PROVIDERS/REVIEW-CLEAN-CODE | فلاج الـ casts غير الآمنة، قمع الأخطاء بـ `@`، `mixed` واسع، ومعالجة `null` صامتة بتخبّي الأعطال | باجز خفية. |
| 267 | PROVIDERS/REVIEW-CLEAN-CODE | اتعامل مع الأعطال المتوقّعة بـ typed exceptions والـ framework handler؛ متبتلعش استثناءات بـ log-and-continue لما العملية المفروض تفشل | فشل صامت. |
| 268 | PROVIDERS/REVIEW-CLEAN-CODE | لُف الكتابات متعددة الخطوات في `DB::transaction()` عشان الأعطال الجزئية ما تفسدش الـ state | سلامة الداتا. |
| 269 | PROVIDERS/REVIEW-CLEAN-CODE | حافظ على context الخطأ المفيد من غير تسريب secrets / PII؛ تجنّب إشعارات مستخدم مكررة وfallbacks غامضة | مراقبة + أمان. |
| 270 | PROVIDERS/REVIEW-CLEAN-CODE | اتأكد إن الـ file handles، locks، والاتصالات الخارجية بتتحرّر | تسريب موارد. |
| 271 | PROVIDERS/REVIEW-CLEAN-CODE | استخدم relationships، scopes، casts، accessors / mutators، وroute model binding بدل إعادة تنفيذها بالإيد | idiom الـ framework. |
| 272 | PROVIDERS/REVIEW-CLEAN-CODE | خلّي business logic بره Blade templates — مرّر داتا محضّرة (View Models / Resources) | فصل الاهتمامات. |
| 273 | PROVIDERS/REVIEW-CLEAN-CODE | استخدم Form Requests للـ validation / authorization وAPI Resources لتشكيل الـ response — مش بناء array بالإيد | idiom الـ framework. |
| 274 | PROVIDERS/REVIEW-CLEAN-CODE | الـ migrations قابلة للعكس (`down`) وغير مدمّرة حيثما أمكن؛ فلاج خطر فقدان الداتا وتغييرات الـ schema اللي بتقفل طويل على جداول كبيرة | deploys آمنة. |
| 275 | PROVIDERS/REVIEW-CLEAN-CODE | الكومنتات بتشرح ليه / قيود / trade-offs — مش بتعيد كلام الكود؛ شيل الكومنتات القديمة والكود الميت | نظافة الكومنتات. |
| 276 | PROVIDERS/REVIEW-CLEAN-CODE | اختبر السلوك المهم خارجيًا ومسارات الفشل المهمة؛ اللوجيك الجديد للـ authorization / validation / pricing / state-transition / الفلوس محتاج تغطية regression | أمان الـ regression. |
| 277 | PROVIDERS/REVIEW-CLEAN-CODE | تيست ناقص = finding بس لما التغيير بيعمل خطر regression جوهري أو سياسة الريبو بتطلبه | التناسب. |
| 278 | PROVIDERS/REVIEW-SCORING | احسب بس الـ findings اللي ثقتها High أو Medium ناحية العلامة؛ الـ Low بيروح تحت Open Questions | العلامات بتتبع الأدلة مش الإحساس. |
| 279 | PROVIDERS/REVIEW-SCORING | احسب كل root cause مرة واحدة، في تصنيفه الأساسي | مفيش عدّ مزدوج. |
| 280 | PROVIDERS/REVIEW-SCORING | الـ measurement FAIL لو فيه أي finding Critical أو High | rubric ميكانيكي. |
| 281 | PROVIDERS/REVIEW-SCORING | الـ measurement WARN لو مفيش Critical / High بس فيه Medium واحد على الأقل، أو 3 Low أو أكتر | rubric ميكانيكي. |
| 282 | PROVIDERS/REVIEW-SCORING | الـ measurement PASS لو مفيش findings أو على الأكتر 2 Low | rubric ميكانيكي. |
| 283 | PROVIDERS/REVIEW-SCORING | measurement بصفر findings = PASS، أبدًا "N/A" | مفيش انسحاب. |
| 284 | PROVIDERS/REVIEW-SCORING | الإجمالي: "Do not push" لـ FAIL بسبب Critical أو issue High أمان / صحة مؤكّد | بوابة أسوأ حالة. |
| 285 | PROVIDERS/REVIEW-SCORING | الإجمالي: "Fix before push" لـ FAIL بسبب High أو 2+ WARN بـ Medium جوهرية | بوابة متصاعدة. |
| 286 | PROVIDERS/REVIEW-SCORING | الإجمالي: "Push with follow-ups" لما مفيش FAIL، بس WARN / PASS ببنود محدودة | بوابة منخفضة الخطر. |
| 287 | PROVIDERS/REVIEW-SCORING | الإجمالي: "Ready to push" بس لما كل الـ measurements PASS | بوابة نظيفة. |
| 288 | PROVIDERS/REVIEW-SCORING | Critical واحد مؤكّد بيتفوّق على أي عدد من ملاحظات Low | الشدّة فوق الحجم. |
| 289 | PROVIDERS/REVIEW-SCORING | مراجعين بنفس الـ findings لازم يوصلوا لنفس العلامات | الـ rubric ميكانيكي، مش ذاتي. |
| 290 | PROVIDERS/REVIEW-TEMPLATE-PR | ريفيو الـ PR الرسمي تقرير Markdown واحد ببنية ثابتة (Executive Summary، Scope، Findings Overview، Security، Performance، Clean Code، Positive Observations، Open Questions، Validation Performed، Merge Recommendation، References) | تقرير واحد، شكل واحد. |
| 291 | PROVIDERS/REVIEW-TEMPLATE-PR | الـ H1 لازم `# Laravel PR Code Review`؛ متضيفش مدح ماتلاحظش؛ اكتب "None." لما مفيش أسئلة مفتوحة | ثبات وأمانة. |
| 292 | PROVIDERS/REVIEW-TEMPLATE-PRE-PUSH | ريفيو الـ pre-push تقرير Markdown واحد بنفس البنية + جدول Scorecard وPush Recommendation | تقرير واحد، شكل واحد. |
