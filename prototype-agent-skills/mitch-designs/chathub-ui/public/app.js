const translations = {
  ar: {
    brandTag: 'مصادر شغلك في مكان واحد', workspace: 'WORKSPACE', overview: 'نظرة عامة', newImport: 'سحب جديد', conversations: 'المحادثات', pullRequests: 'Pull Requests', localMode: 'وضع محلي وآمن', localModeHint: 'المسارات تُقرأ من جهازك. لا يتم حفظ مفاتيح GitHub.', settings: 'الإعدادات', builtFor: 'للمطورين', serverOnline: 'الخادم متصل', commandCenter: 'COMMAND CENTER', heroTitle: 'مركز بياناتك البرمجية.', heroCopy: 'اسحب محادثات Claude وCodex ومراجعات GitHub من المسارات التي تختارها، واحفظها في أرشيف منظم.', startImport: 'ابدأ سحب جديد', totalItems: 'إجمالي العناصر', messages: 'الرسائل', sourceCount: 'المصادر النشطة', lastSync: 'آخر سحب', afterFirstImport: 'سيظهر بعد أول سحب', fromAllSources: 'من كل المصادر', connectAtLeastOne: 'ابدأ بمصدر واحد', waitingForImport: 'في انتظار أول عملية', yourSources: 'مصادرك', sourcesHint: 'اختَر مصدرًا لتحديد مساره وبدء السحب.', manageSources: 'إدارة المصادر', notConfigured: 'غير محدد', claudeDescription: 'جلسات Claude المحلية', codexDescription: 'جلسات وملفات Codex المحلية', githubDescription: 'PRs والمراجعات والكومنتات', recentActivity: 'آخر النشاط', activityHint: 'هنا ستظهر عمليات السحب ونتائجها.', live: 'مباشر', noActivity: 'لا يوجد نشاط بعد', noActivityHint: 'حدّد مسارًا ثم ابدأ أول عملية سحب لتظهر النتائج هنا.', configureSource: 'تحديد مصدر', dataIngestion: 'DATA INGESTION', importTitle: 'سحب البيانات', importCopy: 'أدخل المسار الذي ستقرأ منه والمسار الذي ستحفظ فيه. كل شيء يتم على جهازك.', localOnly: 'محلي فقط', chooseSource: '1. اختر المصدر', chooseSourceHint: 'كل مصدر له صيغة بيانات ومسار مختلف.', setPaths: '2. حدّد المسارات', setPathsHint: 'يمكنك استخدام ~ للمجلد الرئيسي.', sourcePath: 'مسار المصدر', destinationPath: 'مسار الحفظ', sourceHint: 'مجلد يحتوي على ملفات JSONL الخاصة بالمصدر.', destinationHint: 'سيتم إنشاء مجلد فرعي باسم المصدر تلقائيًا.', githubOptions: 'إعدادات GitHub', githubLogin: 'اسم المستخدم', githubRepo: 'المستودع', githubSince: 'من تاريخ', githubToken: 'GitHub token', optional: 'اختياري', tokenNote: 'يُستخدم أثناء العملية فقط ولا يتم حفظه في الملفات أو الواجهة.', inspectPath: 'فحص المسار', runImport: 'ابدأ السحب', pathPreview: 'معاينة المسار', pathPreviewHint: 'افحص المصدر قبل الكتابة.', pathNotChecked: 'لم يتم فحص أي مسار', pathNotCheckedHint: 'اكتب المسار ثم اضغط «فحص المسار».', outputPreview: 'ما سيتم إنشاؤه', outputPreviewHint: 'شكل المخرجات داخل مسار الحفظ.', treeCaption: 'ملفات منظمة وقابلة للبحث', tipTitle: 'نصيحة سريعة', tipCopy: 'ابدأ بمجلد صغير للتأكد من صيغة الملفات، ثم وسّع المسار بعد نجاح أول عملية.', conversationArchive: 'CONVERSATION ARCHIVE', conversationCopy: 'جلسات Claude وCodex التي تم سحبها إلى مسار الحفظ.', searchConversations: 'ابحث في الجلسات...', allSources: 'كل المصادر', itemName: 'الاسم', source: 'المصدر', messageCount: 'الرسائل', savedAt: 'المسار', noConversations: 'لا توجد محادثات', noConversationsHint: 'ابدأ عملية سحب من Claude أو Codex.', githubArchive: 'GITHUB ARCHIVE', pullsCopy: 'مراجعات الكود والكومنتات التي تم حفظها من GitHub.', searchPulls: 'ابحث في الـPRs...', pullFromGithub: 'سحب من GitHub', pullRequest: 'Pull Request', reviewers: 'المراجعون', comments: 'التعليقات', state: 'الحالة', noPulls: 'لا توجد Pull Requests', noPullsHint: 'أدخل بيانات GitHub وابدأ السحب.', configuration: 'CONFIGURATION', settingsCopy: 'خيارات الواجهة والخصوصية المحلية.', languageSetting: 'لغة الواجهة', languageSettingHint: 'بدّل بين العربية والإنجليزية من أعلى الشاشة.', switchLanguage: 'تبديل اللغة', localStorageSetting: 'التخزين المحلي', localStorageHint: 'الملفات تُحفظ في المسار الذي تدخله فقط. لا توجد قاعدة بيانات.', enabled: 'مفعل', securitySetting: 'أمان GitHub token', securityHint: 'يُرسل مؤقتًا إلى الخادم المحلي أثناء طلب GitHub ولا يُحفظ.', sessionOnly: 'جلسة فقط', quickGuide: 'QUICK GUIDE', helpTitle: 'كيف تستخدم ChatHub؟', helpCopy: 'اختَر المصدر، اكتب مسار القراءة ومسار الحفظ، افحص المسار، ثم ابدأ السحب. يعمل Claude وCodex من ملفات جهازك، بينما GitHub يستخدم API.', gotIt: 'فهمت'
  },
  en: {
    brandTag: 'Your sources in one place', workspace: 'WORKSPACE', overview: 'Overview', newImport: 'New import', conversations: 'Conversations', pullRequests: 'Pull Requests', localMode: 'Local & secure', localModeHint: 'Paths are read from your device. GitHub keys are not saved.', settings: 'Settings', builtFor: 'For developers', serverOnline: 'Server online', commandCenter: 'COMMAND CENTER', heroTitle: 'Your code data center.', heroCopy: 'Pull Claude and Codex conversations plus GitHub reviews from paths you choose, and save them into a structured archive.', startImport: 'Start new import', totalItems: 'Total items', messages: 'Messages', sourceCount: 'Active sources', lastSync: 'Last import', afterFirstImport: 'Appears after first import', fromAllSources: 'Across all sources', connectAtLeastOne: 'Start with one source', waitingForImport: 'Waiting for first run', yourSources: 'Your sources', sourcesHint: 'Pick a source to set its path and start importing.', manageSources: 'Manage sources', notConfigured: 'Not set', claudeDescription: 'Local Claude sessions', codexDescription: 'Local Codex sessions and files', githubDescription: 'PRs, reviews and comments', recentActivity: 'Recent activity', activityHint: 'Import runs and their results will appear here.', live: 'Live', noActivity: 'No activity yet', noActivityHint: 'Set a path and run your first import to see results here.', configureSource: 'Set a source', dataIngestion: 'DATA INGESTION', importTitle: 'Import data', importCopy: 'Enter the path to read from and the path to save into. Everything runs on your device.', localOnly: 'Local only', chooseSource: '1. Choose source', chooseSourceHint: 'Each source has its own format and path.', setPaths: '2. Set paths', setPathsHint: 'You can use ~ for your home folder.', sourcePath: 'Source path', destinationPath: 'Destination path', sourceHint: 'A folder containing the source JSONL files.', destinationHint: 'A source subfolder will be created automatically.', githubOptions: 'GitHub options', githubLogin: 'Username', githubRepo: 'Repository', githubSince: 'From date', githubToken: 'GitHub token', optional: 'Optional', tokenNote: 'Used during this run only. It is not saved to files or the interface.', inspectPath: 'Inspect path', runImport: 'Start import', pathPreview: 'Path preview', pathPreviewHint: 'Inspect the source before writing.', pathNotChecked: 'No path inspected', pathNotCheckedHint: 'Enter a path then click “Inspect path”.', outputPreview: 'What will be created', outputPreviewHint: 'Output shape inside the destination.', treeCaption: 'Structured and searchable files', tipTitle: 'Quick tip', tipCopy: 'Start with a small folder to validate the format, then expand the path after your first successful run.', conversationArchive: 'CONVERSATION ARCHIVE', conversationCopy: 'Claude and Codex sessions imported into your destination.', searchConversations: 'Search sessions...', allSources: 'All sources', itemName: 'Name', source: 'Source', messageCount: 'Messages', savedAt: 'Path', noConversations: 'No conversations', noConversationsHint: 'Run an import from Claude or Codex.', githubArchive: 'GITHUB ARCHIVE', pullsCopy: 'Code reviews and comments saved from GitHub.', searchPulls: 'Search PRs...', pullFromGithub: 'Import from GitHub', pullRequest: 'Pull Request', reviewers: 'Reviewers', comments: 'Comments', state: 'State', noPulls: 'No Pull Requests', noPullsHint: 'Enter GitHub details and start importing.', configuration: 'CONFIGURATION', settingsCopy: 'Interface and local privacy options.', languageSetting: 'Interface language', languageSettingHint: 'Switch between Arabic and English from the top bar.', switchLanguage: 'Switch language', localStorageSetting: 'Local storage', localStorageHint: 'Files are saved only to the path you enter. There is no database.', enabled: 'Enabled', securitySetting: 'GitHub token safety', securityHint: 'Sent temporarily to the local server during a GitHub request and never saved.', sessionOnly: 'Session only', quickGuide: 'QUICK GUIDE', helpTitle: 'How to use ChatHub', helpCopy: 'Choose a source, enter the read and save paths, inspect the path, then start the import. Claude and Codex read device files, while GitHub uses its API.', gotIt: 'Got it'
  }
};

const state = { lang: localStorage.getItem('chathub-lang') || 'ar', provider: 'claude', activeView: 'overview', results: { claude: [], codex: [], github: [] }, activities: [], running: false };
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const t = (key) => translations[state.lang][key] || key;

function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach((node) => { node.textContent = t(node.dataset.i18n); });
  $$('[data-i18n-placeholder]').forEach((node) => { node.placeholder = t(node.dataset.i18nPlaceholder); });
  $('#pageTitle').textContent = t({ overview: 'overview', import: 'newImport', conversations: 'conversations', pulls: 'pullRequests', settings: 'settings' }[state.activeView]);
  localStorage.setItem('chathub-lang', state.lang);
  renderConversations(); renderPulls(); renderActivities();
}

function showView(view) {
  state.activeView = view;
  $$('.view').forEach((node) => node.classList.toggle('active', node.id === `${view}View`));
  $$('.nav-item[data-view]').forEach((node) => node.classList.toggle('active', node.dataset.view === view));
  $('#pageTitle').textContent = t({ overview: 'overview', import: 'newImport', conversations: 'conversations', pulls: 'pullRequests', settings: 'settings' }[view]);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setProvider(provider) {
  state.provider = provider;
  $$('.provider-tab').forEach((node) => node.classList.toggle('selected', node.dataset.provider === provider));
  $('#githubFields').classList.toggle('hidden', provider !== 'github');
  const source = $('#sourcePath');
  source.placeholder = provider === 'claude' ? '~/.claude/projects' : provider === 'codex' ? '~/.codex/sessions' : 'اتركه فارغًا لـ GitHub API';
  source.disabled = provider === 'github';
  source.value = provider === 'github' ? '' : source.value;
  $('#sourceHint').querySelector('span:last-child').textContent = provider === 'github' ? (state.lang === 'ar' ? 'GitHub يستخدم API بدل مسار محلي.' : 'GitHub uses its API instead of a local path.') : t('sourceHint');
  $('#treeProvider').textContent = provider;
  $('#treeProvider2').textContent = provider === 'github' ? 'owner_repo__pr*.json' : provider === 'claude' ? 'session-*.json' : 'export-*.json';
  if (provider === 'github') $('#inspectButton').classList.add('hidden'); else $('#inspectButton').classList.remove('hidden');
}

function showToast(message, error = false) {
  const toast = $('#toast'); toast.classList.toggle('error', error); $('#toastText').textContent = message; toast.classList.add('show');
  clearTimeout(showToast.timer); showToast.timer = setTimeout(() => toast.classList.remove('show'), 4200);
}

function formatNumber(number) { return new Intl.NumberFormat(state.lang === 'ar' ? 'ar-EG' : 'en-US').format(number || 0); }
function formatTime(date = new Date()) { return new Intl.DateTimeFormat(state.lang === 'ar' ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit' }).format(date); }
function providerLabel(provider) { return provider === 'github' ? 'GitHub' : provider[0].toUpperCase() + provider.slice(1); }
function shortPath(path) { return path ? path.split('/').slice(-2).join('/') : '—'; }

function setPathResult(kind, title, detail, meta = '') {
  const node = $('#pathResult'); node.className = `path-result ${kind}`; node.innerHTML = `<div class="result-symbol">${kind === 'valid' ? '✓' : kind === 'invalid' ? '!' : '⌁'}</div><strong></strong><span></span>${meta ? '<small></small>' : ''}`;
  node.querySelector('strong').textContent = title; node.querySelector('span').textContent = detail; if (meta) node.querySelector('small').textContent = meta;
}

async function inspectPath() {
  const path = $('#sourcePath').value.trim();
  if (!path) return setPathResult('invalid', state.lang === 'ar' ? 'أدخل مسار المصدر' : 'Enter a source path', state.lang === 'ar' ? 'لا يمكن الفحص بدون مسار.' : 'A path is required.');
  setPathResult('', state.lang === 'ar' ? 'جاري الفحص...' : 'Inspecting...', state.lang === 'ar' ? 'يتم التحقق من المسار محليًا.' : 'Checking the local path.');
  try {
    const response = await fetch('/api/inspect-path', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ path }) });
    const result = await response.json();
    if (!result.exists) return setPathResult('invalid', state.lang === 'ar' ? 'المسار غير متاح' : 'Path unavailable', result.error || (state.lang === 'ar' ? 'تعذر الوصول للمسار.' : 'Could not access this path.'));
    const entries = result.kind === 'directory' ? `${result.entries.length} ${state.lang === 'ar' ? 'عنصر ظاهر' : 'visible entries'}` : `${formatNumber(result.size)} bytes`;
    setPathResult('valid', state.lang === 'ar' ? 'المسار جاهز' : 'Path is ready', `${result.kind === 'directory' ? (state.lang === 'ar' ? 'مجلد' : 'Directory') : (state.lang === 'ar' ? 'ملف' : 'File')} · ${entries}`, result.path);
    showToast(state.lang === 'ar' ? 'تم العثور على المسار.' : 'Path found.');
  } catch (error) { setPathResult('invalid', state.lang === 'ar' ? 'الخادم غير متاح' : 'Server unavailable', error.message); }
}

function resultMessage(result) { return `${formatNumber(result.records)} ${state.lang === 'ar' ? 'عنصر' : 'items'} · ${formatNumber(result.messages)} ${state.lang === 'ar' ? 'رسالة' : 'messages'}`; }

async function runCollect(event) {
  event.preventDefault();
  if (state.running) return;
  const provider = state.provider;
  const payload = { provider, sourcePath: $('#sourcePath').value.trim(), destinationPath: $('#destinationPath').value.trim(), login: $('#githubLogin').value.trim(), repo: $('#githubRepo').value.trim(), since: $('#githubSince').value, token: $('#githubToken').value };
  if (!payload.destinationPath) { showToast(state.lang === 'ar' ? 'أدخل مسار الحفظ أولًا.' : 'Enter a destination path first.', true); return; }
  if (provider !== 'github' && !payload.sourcePath) { showToast(state.lang === 'ar' ? 'أدخل مسار المصدر أولًا.' : 'Enter a source path first.', true); return; }
  state.running = true;
  const button = $('#collectButton'); const original = button.innerHTML; button.disabled = true; button.innerHTML = `<span class="spinner"></span><span>${state.lang === 'ar' ? 'جاري السحب...' : 'Importing...'}</span>`;
  setPathResult('', state.lang === 'ar' ? 'جاري تنفيذ السحب...' : 'Import running...', state.lang === 'ar' ? 'لا تغلق الصفحة أثناء العملية.' : 'Keep this page open while it runs.');
  try {
    const response = await fetch('/api/collect', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error(result.error || 'Import failed');
    state.results[provider] = [...state.results[provider], ...(result.items || [])];
    state.activities.unshift({ provider, time: new Date(), result, destination: result.output });
    updateDashboard(provider, result, payload);
    setPathResult('valid', state.lang === 'ar' ? 'اكتمل السحب بنجاح' : 'Import completed', resultMessage(result), result.output);
    showToast(state.lang === 'ar' ? `تم حفظ ${result.records} عنصر في المسار المحدد.` : `${result.records} items saved to your destination.`);
    $('#githubToken').value = '';
  } catch (error) {
    setPathResult('invalid', state.lang === 'ar' ? 'تعذر إكمال السحب' : 'Import failed', error.message || String(error)); showToast(error.message || String(error), true);
  } finally { state.running = false; button.disabled = false; button.innerHTML = original; }
}

function updateDashboard(provider, result, payload) {
  const card = document.querySelector(`.source-card.${provider}`); if (card) { const status = card.querySelector('.source-status'); status.textContent = state.lang === 'ar' ? 'جاهز' : 'Ready'; status.classList.remove('pending'); status.classList.add('ready'); card.querySelector('.source-path').textContent = shortPath(provider === 'github' ? payload.destinationPath : payload.sourcePath); }
  $(`#${provider}Summary`).textContent = shortPath(provider === 'github' ? payload.destinationPath : payload.sourcePath);
  const allItems = Object.values(state.results).flat(); const totalMessages = allItems.reduce((sum, item) => sum + (item.messages || 0), 0);
  $('#statItems').textContent = formatNumber(allItems.length); $('#statMessages').textContent = formatNumber(totalMessages); $('#statSources').innerHTML = `${Object.entries(state.results).filter(([, items]) => items.length).length}<span class="muted-total"> / 3</span>`; $('#statLast').textContent = formatTime(); $('#statLastHint').textContent = state.lang === 'ar' ? providerLabel(provider) : `${providerLabel(provider)} import`;
  $('#overviewEmpty').classList.add('hidden'); $('#activityList').classList.remove('hidden'); renderConversations(); renderPulls(); renderActivities();
}

function renderActivities() {
  const list = $('#activityList'); if (!list) return;
  list.innerHTML = state.activities.map((activity) => `<div class="activity-item"><div class="activity-icon ${activity.provider}"><span class="source-logo">${activity.provider === 'github' ? 'GH' : activity.provider === 'claude' ? 'C' : 'X'}</span></div><div><strong>${providerLabel(activity.provider)} ${state.lang === 'ar' ? 'سحب بيانات' : 'data import'}</strong><small>${formatTime(activity.time)} · ${shortPath(activity.destination)}</small></div><span class="activity-result">${resultMessage(activity.result)}</span></div>`).join('');
}

function renderConversations() {
  const row = $('#conversationRows'); if (!row) return;
  const search = ($('#conversationSearch')?.value || '').toLowerCase(); const filter = $('#conversationFilter')?.value || 'all';
  const all = [...state.results.claude.map((item) => ({ ...item, provider: 'claude' })), ...state.results.codex.map((item) => ({ ...item, provider: 'codex' }))].filter((item) => (filter === 'all' || item.provider === filter) && `${item.name} ${item.source}`.toLowerCase().includes(search));
  if (!all.length) { row.innerHTML = `<div class="table-empty"><div class="empty-mark">◌</div><strong>${t('noConversations')}</strong><span>${t('noConversationsHint')}</span></div>`; return; }
  row.innerHTML = all.map((item) => `<div class="table-row"><div><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.source)}</small></div><div><span class="source-chip ${item.provider}-chip">${providerLabel(item.provider)}</span></div><div>${formatNumber(item.messages)}</div><div title="${escapeHtml(item.file)}"><small>${escapeHtml(item.file)}</small></div></div>`).join('');
}

function renderPulls() {
  const row = $('#pullRows'); if (!row) return;
  const search = ($('#pullSearch')?.value || '').toLowerCase(); const all = state.results.github.filter((item) => `${item.name} ${item.source}`.toLowerCase().includes(search));
  if (!all.length) { row.innerHTML = `<div class="table-empty"><div class="empty-mark">⑂</div><strong>${t('noPulls')}</strong><span>${t('noPullsHint')}</span></div>`; return; }
  row.innerHTML = all.map((item) => `<div class="table-row"><div><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.source)}</small></div><div><span class="source-chip github-chip">GitHub</span></div><div>${formatNumber(item.messages)}</div><div><span class="state-pill">${item.state || 'open'}</span></div></div>`).join('');
}

function escapeHtml(value) { return String(value ?? '').replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char])); }

$$('.nav-item[data-view]').forEach((node) => node.addEventListener('click', () => showView(node.dataset.view)));
$$('[data-view-target]').forEach((node) => node.addEventListener('click', () => { if (node.dataset.provider) setProvider(node.dataset.provider); showView(node.dataset.viewTarget); }));
$$('.provider-tab').forEach((node) => node.addEventListener('click', () => setProvider(node.dataset.provider)));
$$('.source-card').forEach((node) => node.addEventListener('click', () => { setProvider(node.dataset.provider); showView('import'); }));
$('#languageToggle').addEventListener('click', () => { state.lang = state.lang === 'ar' ? 'en' : 'ar'; applyLanguage(); setProvider(state.provider); });
$('#settingsLanguage').addEventListener('click', () => { state.lang = state.lang === 'ar' ? 'en' : 'ar'; applyLanguage(); setProvider(state.provider); });
$('#collectForm').addEventListener('submit', runCollect);
$('#inspectButton').addEventListener('click', inspectPath);
$$('[data-clear]').forEach((node) => node.addEventListener('click', () => { $(`#${node.dataset.clear}`).value = ''; }));
$('#conversationSearch').addEventListener('input', renderConversations); $('#conversationFilter').addEventListener('change', renderConversations); $('#pullSearch').addEventListener('input', renderPulls);
$('#helpButton').addEventListener('click', () => $('#helpModal').classList.remove('hidden')); $('#closeHelp').addEventListener('click', () => $('#helpModal').classList.add('hidden')); $('#helpDone').addEventListener('click', () => $('#helpModal').classList.add('hidden')); $('#helpModal').addEventListener('click', (event) => { if (event.target.id === 'helpModal') $('#helpModal').classList.add('hidden'); });

applyLanguage(); setProvider('claude');
