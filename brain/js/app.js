/* The Brain app shell: guide tree, guide view (stage, timeline, step panel, goals) and Markdown reference view in plain DOM.
   Routing uses the URL hash (#/<id>?step=<stepId>) so the page also works when opened straight from disk. */
(function () {
  const { esc, icon, glyph, pickText, inline } = window.Brain;
  const { layoutScene, expandScene } = window.BrainStageMath;
  const MD = window.BrainMarkdown;
  const DATA = window.BRAIN_DATA;

  const STORE = { lang: 'bato-brain:lang', theme: 'bato-brain:theme', done: 'bato-brain:done' };
  const read = (key, fallback) => { try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, value); } catch { /* storage unavailable: keep in memory */ } };

  const KIND_LABELS = { page: { en: 'Page', ar: 'صفحة' }, concept: { en: 'Concept', ar: 'مفهوم' }, playbook: { en: 'Playbook', ar: 'دليل عمل' } };
  const LEVEL_ICONS = { good: 'circle-check', warn: 'triangle-alert', bad: 'octagon-alert' };
  const CHAPTERS = {
    problem: { cls: 'chapterProblem', en: 'Problem', ar: 'المشكلة' },
    technique: { cls: 'chapterTechnique', en: 'Technique', ar: 'التقنية' },
    solution: { cls: 'chapterSolution', en: 'Solution', ar: 'الحل' },
    tradeoff: { cls: 'chapterTradeoff', en: 'Trade-off', ar: 'الموازنة' },
    insight: { cls: 'chapterInsight', en: 'Insight', ar: 'فكرة مهمة' },
    recap: { cls: 'chapterRecap', en: 'Recap', ar: 'الخلاصة' },
  };
  const CALLOUTS = {
    tip: { cls: 'calloutTip', icon: 'lightbulb', en: 'Good to know', ar: 'معلومة مفيدة' },
    warn: { cls: 'calloutWarn', icon: 'triangle-alert', en: 'Watch out', ar: 'خلي بالك' },
    insight: { cls: 'calloutInsight', icon: 'sparkles', en: 'Key idea', ar: 'الفكرة الأساسية' },
    next: { cls: 'calloutNext', icon: 'arrow-right', en: 'Coming up', ar: 'الجاي' },
  };
  const CHANGE_CLASS = { '+': 'changeAdd', '-': 'changeDel', '~': 'changeMod' };
  const CHANGE_MARK = { '+': '+', '-': '−', '~': '~' };
  const REF_TITLES = {
    routes: { en: 'Routes', ar: 'الروابط' }, files: { en: 'Files', ar: 'الملفات' }, logic: { en: 'Formulas', ar: 'المعادلات' },
    guardrails: { en: 'Guardrails', ar: 'قواعد التعديل' }, issues: { en: 'Open issues', ar: 'مشاكل مفتوحة' },
  };

  const state = {
    lang: read(STORE.lang, 'en') === 'ar' ? 'ar' : 'en',
    theme: read(STORE.theme, window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
    done: new Set(JSON.parse(read(STORE.done, '[]') || '[]')),
    drawerOpen: false,
    openModule: null,
    entryId: null,
    stepIndex: 0,
    direction: 0,
    paused: false,
  };

  const root = document.getElementById('brain');
  let stage = null;

  const tree = DATA.modules;
  const guidesById = new Map(Object.entries(DATA.guides));
  const docsById = new Map(Object.entries(DATA.docs));
  const publishedIds = new Set(tree.flatMap((module) => [...module.guides, ...module.docs]));
  const ctx = () => ({ lang: state.lang, stats: DATA.stats, publishedIds });
  const t = (en, ar) => (state.lang === 'ar' ? ar : en);
  const T = (value) => pickText(value, state.lang);
  const I = (text) => inline(text, ctx());

  function applyTheme() {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
    document.documentElement.style.colorScheme = state.theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', state.theme === 'dark' ? '#211e1a' : '#f4ebe0');
  }

  function markDone(id) {
    if (state.done.has(id)) return;
    state.done.add(id);
    write(STORE.done, JSON.stringify([...state.done]));
    renderTreeProgress();
  }

  /* ---------- routing ---------- */

  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, '');
    const [id, query = ''] = raw.split('?');
    const step = new URLSearchParams(query).get('step');
    return { id: decodeURIComponent(id || ''), step };
  }

  const firstGuide = () => tree.flatMap((module) => module.guides)[0];

  function route() {
    const { id, step } = parseHash();
    const target = id && (guidesById.has(id) || docsById.has(id)) ? id : firstGuide();
    if (target !== id) { history.replaceState(null, '', `#/${target}`); }
    state.entryId = target;
    state.drawerOpen = false;
    const guide = guidesById.get(target);
    state.stepIndex = guide && step ? Math.max(0, guide.steps.findIndex((item) => item.id === step)) : 0;
    state.direction = 0;
    state.openModule = moduleOf(target)?.id || null;
    render();
  }

  const moduleOf = (id) => tree.find((module) => module.guides.includes(id) || module.docs.includes(id));

  /* ---------- topbar ---------- */

  function topbar() {
    const ar = state.lang === 'ar';
    const dark = state.theme === 'dark';
    return `<header class="topbar">
      <button type="button" class="fieldButton menuButton" data-action="menu" aria-label="${t('Open the guide menu', 'افتح قائمة الأدلة')}">${icon('menu', { size: 18, stroke: 2.2 })}</button>
      <a href="#/" class="brand" aria-label="${esc(DATA.title.en)}">
        <span class="brandMark">${icon('brain', { size: 18, stroke: 2 })}</span>
        <span class="brandName">BATO <span>Brain</span></span>
      </a>
      <div class="topActions">
        <a href="${esc(DATA.backHref)}" class="fieldButton" title="${t('Back to BATO', 'ارجع لـ BATO')}">
          ${icon('corner-up-left', { size: 16, cls: 'flip' })}<span class="fieldLabel">${t('Back to BATO', 'ارجع لـ BATO')}</span>
        </a>
        <button type="button" class="fieldButton" data-action="lang" aria-label="${ar ? 'Switch to English' : 'التحويل للعربية'}">${ar ? 'EN' : 'عربي'}</button>
        <button type="button" class="fieldButton" data-action="theme" aria-label="${dark ? t('Switch to light mode', 'الوضع الفاتح') : t('Switch to dark mode', 'الوضع الداكن')}">${icon(dark ? 'sun' : 'moon', { size: 16 })}</button>
      </div>
    </header>`;
  }

  /* ---------- guide tree ---------- */

  const FOLDER_PATH = 'M1 3a2 2 0 0 1 2-2h4.3l2 2.2H17a2 2 0 0 1 2 2V13a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2Z';
  const folder = (tone) => `<svg class="folder" width="20" height="16" viewBox="0 0 20 16" aria-hidden="true"><path d="${FOLDER_PATH}" style="fill:var(--kb-folder-${tone});stroke:var(--kb-folder-${tone}-line)" stroke-width="1.1" stroke-linejoin="round"/></svg>`;
  const totals = () => ({
    total: tree.reduce((sum, module) => sum + module.guides.length + module.pending.length, 0),
    finished: tree.reduce((sum, module) => sum + module.guides.filter((id) => state.done.has(id)).length, 0),
    docs: tree.reduce((sum, module) => sum + module.docs.length, 0),
  });

  function progressCard() {
    const { total, finished } = totals();
    const percent = total ? Math.round((finished / total) * 100) : 0;
    return `<section class="card progress" data-part="progress">
      <div class="progressHead"><span class="eyebrow">${t('Progress', 'التقدم')}</span><span class="progressPct">${finished} / ${total}</span></div>
      <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${finished}"><span class="barFill" style="width:${Math.max(percent, 2)}%"></span></div>
    </section>`;
  }

  function guideTree() {
    const { total, docs } = totals();
    const tabIndex = (open) => (open ? 0 : -1);
    const modules = tree.map((module) => {
      const isOpen = state.openModule === module.id;
      const finished = module.guides.filter((id) => state.done.has(id)).length;
      const count = module.guides.length + module.pending.length;
      const guides = module.guides.map((id) => {
        const guide = guidesById.get(id);
        const isDone = state.done.has(id);
        return `<li class="lesson"><a href="#/${esc(id)}" class="lessonLink" data-close ${id === state.entryId ? 'aria-current="page"' : ''} tabindex="${tabIndex(isOpen)}">
          ${isDone ? icon('circle-check', { size: 16, cls: 'lessonMark lessonMarkDone' }) : icon('file-text', { size: 15, stroke: 1.5, cls: 'lessonMark' })}
          <span class="lessonTitle">${esc(T(guide.title))}</span></a></li>`;
      }).join('');
      const docItems = module.docs.map((id) => {
        const doc = docsById.get(id);
        return `<li class="lesson"><a href="#/${esc(id)}" class="lessonLink" data-close ${id === state.entryId ? 'aria-current="page"' : ''} tabindex="${tabIndex(isOpen)}" title="${esc(doc.file)}">
          ${icon('book-open', { size: 15, stroke: 1.5, cls: 'lessonMark' })}<span class="lessonTitle">${esc(T(doc.title))}</span><em class="docChip">MD</em></a></li>`;
      }).join('');
      const pending = module.pending.map((item) => `<li class="lesson"><span class="lessonSoon" title="${esc(T(item.title))}">
          ${icon('lock', { size: 15, stroke: 1.5, cls: 'lessonMark' })}<span class="lessonTitle">${esc(T(item.title))}</span><em class="soonChip">${t('soon', 'قريباً')}</em></span></li>`).join('');
      return `<section class="mod" data-open="${isOpen}" data-module="${esc(module.id)}">
        <button type="button" class="modHead" aria-expanded="${isOpen}" data-action="module">
          ${icon('chevron-right', { size: 15, stroke: 2.2, cls: 'modChev' })}${folder(module.tone)}
          <span class="modTitle">${esc(module.num)}. ${esc(T(module.title))}</span><span class="modCount">${finished}/${count}</span>
        </button>
        <div class="modBody"><div class="modClip"><ul class="lessons">${guides}${docItems}${pending}</ul></div></div>
      </section>`;
    }).join('');
    return `<div class="treeRoot">
        <svg width="22" height="18" viewBox="0 0 20 16" aria-hidden="true"><path d="${FOLDER_PATH}" fill="currentColor"/></svg>
        <span>${t('Guides', 'الأدلة')}</span>
        <span class="treeMeta">${total} ${t('guides', 'دليل')}${docs ? ` + ${docs} ${t('refs', 'مرجع')}` : ''}</span>
        <button type="button" class="treeClose" data-action="close" aria-label="${t('Close the guide menu', 'اقفل القائمة')}">${icon('x', { size: 18, stroke: 2.2 })}</button>
      </div>
      <nav class="course" aria-label="${t('Guides', 'الأدلة')}">${modules}</nav>
      ${progressCard()}`;
  }

  function renderTreeProgress() {
    const sidebar = root.querySelector('#brain-guides');
    if (!sidebar) return;
    const scroll = sidebar.querySelector('.course')?.scrollTop || 0;
    sidebar.innerHTML = guideTree();
    sidebar.querySelector('.course').scrollTop = scroll;
  }

  /* ---------- guide view ---------- */

  function guideHead(guide) {
    const module = moduleOf(state.entryId);
    const position = module.guides.indexOf(state.entryId) + 1;
    const kind = KIND_LABELS[guide.kind] || KIND_LABELS.concept;
    return `<div class="head">
      <div class="crumb">${esc(module.num)}. ${esc(T(module.title))} <span>/</span> ${t(`Guide ${position} of ${module.guides.length}`, `دليل ${position} من ${module.guides.length}`)}</div>
      <div class="headRow">
        <h1 class="title">${esc(T(guide.title))}</h1>
        <div class="tags">
          <span class="tag tagSand">${icon('clock', { size: 13 })}${guide.minutes} ${t('min', 'دقيقة')}</span>
          <span class="tag tagMint">${icon('signal', { size: 13 })}${esc(T(kind))}</span>
          <span class="tag tagViolet">${icon('list-ordered', { size: 13 })}${guide.steps.length} ${t('steps', 'خطوات')}</span>
        </div>
      </div>
      <p class="subtitle">${I(guide.summary)}</p>
    </div>`;
  }

  function hud(guide) {
    if (!guide.metrics?.length) return '';
    const values = guide.steps.slice(0, state.stepIndex + 1).reduce((acc, step) => ({ ...acc, ...(step.metrics || {}) }), {});
    return guide.metrics.map((metric) => {
      const value = values[metric.id];
      const status = value?.level ? icon(LEVEL_ICONS[value.level], { size: 13, stroke: 2.4, cls: 'chipStatus', label: value.level }) : '';
      return `<div class="chip" data-level="${value?.level || 'none'}">
        <span class="chipLabel">${glyph(metric.icon, { size: 12 })}${esc(T(metric.label))}</span>
        <span class="chipValue">${status}${value ? I(value.value) : '–'}</span>
      </div>`;
    }).join('');
  }

  function legend(flows) {
    const kinds = new Set(flows.map((flow) => flow.kind));
    const dot = (cls, label) => `<span><i class="legendDot ${cls}"></i>${label}</span>`;
    return [
      kinds.has('req') ? dot('legendReq', t('request', 'طلب')) : '',
      kinds.has('req') || kinds.has('ping') ? dot('legendRes', t('response', 'رد')) : '',
      kinds.has('ping') ? dot('legendPing', t('check', 'تحقق')) : '',
      kinds.has('write') ? dot('legendWrite', t('write', 'كتابة')) : '',
    ].join('');
  }

  function timeline(guide) {
    const { steps } = guide;
    const fill = steps.length > 1 ? (state.stepIndex / (steps.length - 1)) * 100 : 0;
    return `<div class="timelineHead">
        <span class="eyebrow">${t('In this guide', 'في الدليل ده')}</span>
        <span class="timelineCount">${t(`Step ${state.stepIndex + 1} of ${steps.length}`, `خطوة ${state.stepIndex + 1} من ${steps.length}`)}</span>
      </div>
      <div class="track" style="--n:${steps.length}">
        <div class="trackRail"><span class="trackFill" style="width:${fill}%"></span></div>
        <ol class="steps">${steps.map((step, index) => {
          const stepState = index === state.stepIndex ? 'current' : index < state.stepIndex ? 'done' : 'next';
          return `<li class="stepItem" data-state="${stepState}"><button type="button" class="stepButton" data-action="step" data-index="${index}" title="${esc(T(step.title))}" ${stepState === 'current' ? 'aria-current="step"' : ''}>
            <span class="dot">${index + 1}</span><span class="stepLabel">${esc(T(step.short))}</span></button></li>`;
        }).join('')}</ol>
      </div>`;
  }

  function body(blocks) {
    return blocks.map((block) => {
      if (block.p) return `<p>${I(block.p)}</p>`;
      if (block.list) return `<ul class="guideList">${block.list.map((item) => `<li>${I(item)}</li>`).join('')}</ul>`;
      return `<pre class="codeBlock"><code>${esc(block.code)}</code></pre>`;
    }).join('');
  }

  function factsTables(guide, refs) {
    if (!refs?.length) return '';
    const sections = {
      files: () => `<div class="refList">${guide.facts.files.map((file) => `<div class="refItem"><strong dir="ltr">${esc(file.path)}</strong><small>${I(file.role)}</small></div>`).join('')}</div>`,
      routes: () => `<div class="refList">${guide.facts.routes.map((item) => `<div class="refItem"><code class="code" dir="ltr">${esc(item)}</code></div>`).join('')}</div>`,
      logic: () => `<div class="refList">${guide.logic.map((rule) => `<div class="refItem"><strong>${esc(T(rule.title))}</strong>${rule.formula ? `<code class="formula">${esc(rule.formula)}</code>` : ''}<small>${I(rule.text)}</small></div>`).join('')}</div>`,
      guardrails: () => `<ul class="takeaways">${guide.guardrails.map((rule) => `<li><span class="takeawayMark">${icon('check', { size: 11, stroke: 3 })}</span>${I(rule)}</li>`).join('')}</ul>`,
      issues: () => `<div class="refList">${guide.issues.map((issue) => `<div class="callout calloutWarn"><div class="calloutIcon">${icon('triangle-alert', { size: 16 })}</div><div><div class="calloutTitle" dir="ltr">${esc(issue.id)}</div><p>${I(issue.problem)}</p><p><b>${t('Fix: ', 'الحل: ')}</b>${I(issue.fix)}</p></div></div>`).join('')}</div>`,
    };
    return `<div class="refs">${refs.filter((ref) => sections[ref]).map((ref) => `<section><div class="refTitle">${esc(T(REF_TITLES[ref]))}</div>${sections[ref]()}</section>`).join('')}</div>`;
  }

  const nextGuideOf = (id) => {
    const order = tree.flatMap((module) => module.guides);
    return order[order.indexOf(id) + 1] || null;
  };

  function guideContent(guide) {
    const step = guide.steps[state.stepIndex];
    const callout = step.callout ? CALLOUTS[step.callout.kind] : null;
    const slide = `${state.direction * (state.lang === 'ar' ? -36 : 36)}px`;
    return `<div class="guideContent" style="--slide:${slide}">
      <h2 class="guideTitle">${I(step.title)}</h2>
      <div class="guideBody">${body(step.body)}</div>
      ${factsTables(guide, step.refs)}
      ${callout ? `<div class="callout ${callout.cls}"><div class="calloutIcon">${icon(callout.icon, { size: 16, cls: step.callout.kind === 'next' ? 'flip' : '' })}</div><div><div class="calloutTitle">${esc(T(callout))}</div><p>${I(step.callout.text)}</p></div></div>` : ''}
      ${step.changes?.length ? `<div class="changes"><div class="changesTitle">${t('What changed', 'إيه اللي اتغير')}</div><ul>${step.changes.map((change) => `<li class="change"><b class="changeOp ${CHANGE_CLASS[change.op]}" aria-hidden="true">${CHANGE_MARK[change.op]}</b><span>${I(change.text)}</span></li>`).join('')}</ul></div>` : ''}
    </div>`;
  }

  function guideNav(guide) {
    const total = guide.steps.length;
    const isLast = state.stepIndex === total - 1;
    const nextGuide = nextGuideOf(state.entryId);
    const nextTitle = nextGuide ? T(guidesById.get(nextGuide).title) : '';
    const label = isLast
      ? (nextGuide ? `${t('Next', 'الجاي')}: ${nextTitle}` : t('Finish guide', 'خلصت الدليل'))
      : `${t('Next', 'الجاي')}: ${T(guide.steps[state.stepIndex + 1].short)}`;
    const back = `<button type="button" class="btnGhost" data-action="back" ${state.stepIndex === 0 ? 'disabled' : ''}>${icon('arrow-left', { size: 15, stroke: 2.2, cls: 'flip' })}${t('Back', 'رجوع')}</button>`;
    const next = isLast && nextGuide
      ? `<a class="btnPop" href="#/${esc(nextGuide)}" data-action="finish-link"><span class="btnLabel">${esc(label)}</span>${icon('arrow-right', { size: 15, stroke: 2.2, cls: 'flip' })}</a>`
      : `<button type="button" class="btnPop" data-action="next"><span class="btnLabel">${esc(label)}</span>${isLast ? icon('check', { size: 15, stroke: 2.2 }) : icon('arrow-right', { size: 15, stroke: 2.2, cls: 'flip' })}</button>`;
    return back + next;
  }

  function goals(guide) {
    if (!guide.goals?.length) return '';
    return `<div class="eyebrow">${t('You will learn', 'هتتعلم')}</div><ul>${guide.goals.map((goal) => {
      const hit = state.stepIndex >= guide.steps.findIndex((step) => step.id === goal.step);
      return `<li class="goal" data-hit="${hit}"><span class="check">${icon('check', { size: 11, stroke: 3 })}</span><span>${I(goal.text)}</span></li>`;
    }).join('')}</ul>`;
  }

  function guideView(guide) {
    return `<div class="body">
      <aside id="brain-guides" class="sidebar" data-open="false" aria-label="${t('Guides', 'الأدلة')}">${guideTree()}</aside>
      <div class="backdrop" data-action="close" aria-hidden="true" hidden></div>
      <main class="sheet">
        ${guideHead(guide)}
        <section class="stage" aria-label="${t('Diagram', 'الرسمة')}">
          <div class="hud" data-part="hud"></div>
          <div class="tools">
            <button type="button" class="tool" data-action="replay" title="${t('Replay this step (R)', 'أعد الخطوة (R)')}">${icon('rotate-ccw', { size: 15 })}<span class="toolLabel">${t('Replay', 'إعادة')}</span></button>
            <button type="button" class="tool" data-action="pause" data-part="pause"></button>
          </div>
          <div class="stageCanvas" data-part="canvas"></div>
          <div class="legend" data-part="legend"></div>
        </section>
        <section class="card timeline" data-part="timeline"></section>
      </main>
      <aside class="rail">
        <section class="card guide" aria-live="polite">
          <div class="guideMeta"><span class="eyebrow" data-part="step-count"></span><span data-part="chapter"></span></div>
          <div data-part="content"></div>
          <div class="guideNav" data-part="nav"></div>
          <div class="hint">${icon('keyboard', { size: 14, stroke: 1.8 })}<span><kbd>←</kbd> <kbd>→</kbd> ${t('step', 'خطوة')} · <kbd>R</kbd> ${t('replay', 'إعادة')} · <kbd>Space</kbd> ${t('pause', 'إيقاف')}</span></div>
        </section>
        <section class="card goals" data-part="goals"></section>
      </aside>
    </div>`;
  }

  let shownChapter = null;

  function currentLayout(guide) {
    const step = guide.steps[state.stepIndex];
    return layoutScene(expandScene(step.scene, guide, state.lang));
  }

  function updateStep({ replay = false } = {}) {
    const guide = guidesById.get(state.entryId);
    const step = guide.steps[state.stepIndex];
    const part = (name) => root.querySelector(`[data-part="${name}"]`);
    const layout = currentLayout(guide);

    part('hud').innerHTML = hud(guide);
    part('legend').innerHTML = legend(layout.flows);
    part('timeline').innerHTML = timeline(guide);
    part('step-count').textContent = t(`Step ${state.stepIndex + 1} / ${guide.steps.length}`, `خطوة ${state.stepIndex + 1} من ${guide.steps.length}`);
    if (shownChapter !== step.chapter) {
      const chapter = CHAPTERS[step.chapter] || CHAPTERS.insight;
      part('chapter').innerHTML = `<span class="chapter ${chapter.cls}" style="--slide:${state.direction * 14}px">${esc(T(chapter))}</span>`;
      shownChapter = step.chapter;
    }
    part('content').innerHTML = guideContent(guide);
    part('nav').innerHTML = guideNav(guide);
    part('goals').innerHTML = goals(guide);
    part('goals').hidden = !guide.goals?.length;
    part('pause').setAttribute('aria-pressed', String(state.paused));
    part('pause').title = t('Pause traffic (Space)', 'أوقف الحركة (Space)');
    part('pause').innerHTML = `${icon(state.paused ? 'play' : 'pause', { size: 15 })}<span class="toolLabel">${state.paused ? t('Play', 'شغّل') : t('Pause', 'إيقاف')}</span>`;

    if (replay) stage.replay(layout, { paused: state.paused, label: T(step.title) });
    else stage.render(layout, { paused: state.paused, label: T(step.title) });
  }

  function goTo(index) {
    const guide = guidesById.get(state.entryId);
    if (!guide) return;
    const next = Math.max(0, Math.min(guide.steps.length - 1, index));
    if (next === state.stepIndex) return;
    state.direction = Math.sign(next - state.stepIndex);
    state.stepIndex = next;
    if (next === guide.steps.length - 1) markDone(state.entryId);
    history.replaceState(null, '', `#/${state.entryId}?step=${guide.steps[next].id}`);
    updateStep();
  }

  function finish() {
    const guide = guidesById.get(state.entryId);
    if (state.stepIndex < guide.steps.length - 1) goTo(state.stepIndex + 1);
    else markDone(state.entryId);
  }

  /* ---------- reference doc view ---------- */

  function mdInline(tokens, links) {
    return tokens.map((token) => {
      switch (token.type) {
        case 'code': return `<code dir="ltr">${esc(token.text)}</code>`;
        case 'bold': return `<strong>${mdInline(token.children, links)}</strong>`;
        case 'italic': return `<em>${mdInline(token.children, links)}</em>`;
        case 'br': return '<br>';
        case 'link': {
          const target = MD.resolveDocLink(token.href, links);
          const children = mdInline(token.children, links);
          if (target.kind === 'brain') return `<a href="#/${esc(target.id)}">${children}</a>`;
          if (target.kind === 'external') return `<a href="${esc(target.href)}" target="_blank" rel="noopener noreferrer">${children}</a>`;
          if (target.kind === 'anchor') return `<a href="${esc(target.href)}" data-anchor="${esc(target.href.slice(1))}">${children}</a>`;
          return `<a href="${esc(DATA.repoRoot + target.path)}" title="${esc(target.path)}">${children}</a>`;
        }
        default: return esc(token.text);
      }
    }).join('');
  }

  function mdBlock(block, links) {
    const inl = (text) => mdInline(MD.tokenizeMarkdownInline(text), links);
    const align = (value) => (value ? ` data-align="${value}"` : '');
    switch (block.type) {
      case 'heading': return `<h${block.level} id="${esc(block.id)}" dir="auto">${inl(block.text)}</h${block.level}>`;
      case 'paragraph': return `<p dir="auto">${inl(block.text)}</p>`;
      case 'rule': return '<hr>';
      case 'quote': return `<blockquote class="docQuote">${block.blocks.map((item) => mdBlock(item, links)).join('')}</blockquote>`;
      case 'code': return `<pre class="docPre" dir="ltr"><code>${esc(block.text)}</code></pre>`;
      case 'list': {
        const tag = block.ordered ? 'ol' : 'ul';
        return `<${tag} dir="auto">${block.items.map((item) => `<li${item.level ? ` data-level="${item.level}"` : ''}>${inl(item.text)}</li>`).join('')}</${tag}>`;
      }
      case 'table': return `<div class="docTableWrap"><table class="docTable" dir="auto">
        <thead><tr>${block.header.map((cell, i) => `<th${align(block.align[i])}>${inl(cell)}</th>`).join('')}</tr></thead>
        <tbody>${block.rows.map((row) => `<tr>${row.map((cell, i) => `<td${align(block.align[i])}>${inl(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      default: return '';
    }
  }

  function docView(doc) {
    const module = moduleOf(state.entryId);
    const links = { docFile: doc.file, guideIds: new Set(guidesById.keys()), docsByFile: new Map(Object.values(DATA.docs).map((item) => [item.file, item.id])) };
    const blocks = MD.parseMarkdown(MD.localizeMarkdown(doc.content, state.lang));
    return `<div class="body" data-doc="true">
      <aside id="brain-guides" class="sidebar" data-open="false" aria-label="${t('Guides', 'الأدلة')}">${guideTree()}</aside>
      <div class="backdrop" data-action="close" aria-hidden="true" hidden></div>
      <main class="sheet docSheet">
        <div class="head">
          <div class="crumb">${module ? `${esc(module.num)}. ${esc(T(module.title))} <span>/</span> ` : ''}${t('Reference file', 'ملف مرجعي')}</div>
          <div class="headRow">
            <h1 class="title">${esc(T(doc.title))}</h1>
            <div class="tags"><span class="tag tagMint">${icon('book-open', { size: 13 })}Markdown</span></div>
          </div>
          <p class="subtitle">${esc(T(doc.summary))}</p>
          <span class="docPath" dir="ltr">${icon('file-code-2', { size: 13, cls: 'docMark' })}<code>${esc(doc.file)}</code></span>
        </div>
        <div class="docScroll"><article class="doc">${blocks.map((block) => mdBlock(block, links)).join('')}</article></div>
      </main>
    </div>`;
  }

  /* ---------- render ---------- */

  function render() {
    applyTheme();
    const ar = state.lang === 'ar';
    const guide = guidesById.get(state.entryId);
    const doc = docsById.get(state.entryId);
    const title = guide ? T(guide.title) : T(doc.title);
    document.title = `${title} · BATO Brain`;
    document.documentElement.lang = state.lang;
    root.className = 'root';
    root.innerHTML = `<div class="window" dir="${ar ? 'rtl' : 'ltr'}" lang="${state.lang}">${topbar()}${guide ? guideView(guide) : docView(doc)}</div>`;
    shownChapter = null;
    if (guide) {
      stage = new window.BrainStage(root.querySelector('[data-part="canvas"]'));
      updateStep();
    } else {
      stage = null;
    }
  }

  function setDrawer(open) {
    state.drawerOpen = open;
    const sidebar = root.querySelector('#brain-guides');
    const backdrop = root.querySelector('.backdrop');
    if (sidebar) sidebar.dataset.open = String(open);
    if (backdrop) backdrop.hidden = !open;
  }

  /* ---------- events ---------- */

  root.addEventListener('click', (event) => {
    const anchor = event.target.closest('[data-anchor]');
    if (anchor) {
      event.preventDefault();
      document.getElementById(anchor.dataset.anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (event.target.closest('[data-close]')) setDrawer(false);
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    if (action === 'menu') setDrawer(true);
    else if (action === 'close') setDrawer(false);
    else if (action === 'lang') { state.lang = state.lang === 'ar' ? 'en' : 'ar'; write(STORE.lang, state.lang); render(); }
    else if (action === 'theme') {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      write(STORE.theme, state.theme);
      applyTheme();
      button.innerHTML = icon(state.theme === 'dark' ? 'sun' : 'moon', { size: 16 });
    } else if (action === 'module') {
      const module = button.closest('.mod');
      const isOpen = module.dataset.open === 'true';
      root.querySelectorAll('.mod').forEach((item) => {
        const open = item === module && !isOpen;
        item.dataset.open = String(open);
        item.querySelector('.modHead').setAttribute('aria-expanded', String(open));
        item.querySelectorAll('.lessonLink').forEach((link) => link.setAttribute('tabindex', open ? '0' : '-1'));
      });
      state.openModule = isOpen ? null : module.dataset.module;
    } else if (action === 'step') goTo(Number(button.dataset.index));
    else if (action === 'back') goTo(state.stepIndex - 1);
    else if (action === 'next') finish();
    else if (action === 'finish-link') markDone(state.entryId);
    else if (action === 'replay') updateStep({ replay: true });
    else if (action === 'pause') { state.paused = !state.paused; updateStep(); }
  });

  window.addEventListener('keydown', (event) => {
    if (event.target.closest?.('input, textarea, [contenteditable="true"]') || event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === 'Escape') { setDrawer(false); return; }
    if (!guidesById.has(state.entryId)) return;
    const forward = state.lang === 'ar' ? 'ArrowLeft' : 'ArrowRight';
    const backward = state.lang === 'ar' ? 'ArrowRight' : 'ArrowLeft';
    if (event.key === forward) goTo(state.stepIndex + 1);
    else if (event.key === backward) goTo(state.stepIndex - 1);
    else if (event.key === 'r' || event.key === 'R') updateStep({ replay: true });
    else if (event.key === ' ' && (event.target === document.body || event.target === document.documentElement)) {
      event.preventDefault();
      state.paused = !state.paused;
      updateStep();
    }
  });

  window.addEventListener('hashchange', () => {
    const { id } = parseHash();
    if (id === state.entryId) return;
    route();
  });
  window.addEventListener('storage', (event) => {
    if (event.key !== STORE.done) return;
    state.done = new Set(JSON.parse(event.newValue || '[]'));
    renderTreeProgress();
  });

  route();
})();
