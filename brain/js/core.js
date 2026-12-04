/* Shared helpers for the static Brain: escaping, lucide icons, bilingual text and the guide inline tokenizer. */
(function () {
  const NODES = window.BRAIN_ICON_NODES || {};
  const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ENTITIES[char]);

  const GLYPHS = {
    server: 'server', database: 'database', globe: 'globe', shield: 'shield', route: 'route', cpu: 'cpu', file: 'file-text',
    layout: 'layout-dashboard', code: 'code', timer: 'timer', brain: 'brain', git: 'git-branch', terminal: 'terminal',
    check: 'check', alert: 'triangle-alert', bot: 'bot', book: 'book-open', layers: 'layers', gauge: 'gauge', key: 'key-round',
    lock: 'lock', user: 'user', users: 'users', zap: 'zap', refresh: 'refresh-cw', box: 'box', network: 'network', clock: 'clock',
    wallet: 'wallet', settings: 'settings', list: 'list', hourglass: 'hourglass', search: 'search', pencil: 'pencil',
    flask: 'flask-conical', palette: 'palette', folder: 'folder', sparkles: 'sparkles',
  };

  function iconInner(name) {
    const node = NODES[name];
    if (!node) return '';
    return node.map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).map(([key, value]) => `${key}="${esc(value)}"`).join(' ')}/>`).join('');
  }

  /** A lucide icon as an inline SVG string, with the same defaults lucide-react uses. */
  function icon(name, { size = 16, stroke = 2, cls = '', label = '' } = {}) {
    const a11y = label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"';
    return `<svg class="icon lucide ${cls}" xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" ${a11y}>${iconInner(name)}</svg>`;
  }

  /** A glyph centred on (x, y) inside the stage SVG. */
  function svgGlyph(name, x, y, size = 24, strokeWidth = 1.9, color = 'var(--kb-stroke)') {
    const lucide = GLYPHS[name];
    if (!lucide || !NODES[lucide]) return '';
    return `<svg x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" style="color:${color}" aria-hidden="true">${iconInner(lucide)}</svg>`;
  }

  function pickText(value, lang) {
    if (value === undefined || value === null) return '';
    if (typeof value === 'string') return value;
    return value[lang] || value.en || '';
  }

  const GUIDE_ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

  function readDelimited(text, start, open, close) {
    const end = text.indexOf(close, start + open.length);
    if (end === -1 || end === start + open.length) return null;
    return { inner: text.slice(start + open.length, end), next: end + close.length };
  }

  function readLink(text, start) {
    const match = readDelimited(text, start, '[[', ']]');
    if (!match) return null;
    const [rawId, ...labelParts] = match.inner.split('|');
    const id = rawId.trim();
    if (!GUIDE_ID_PATTERN.test(id)) return null;
    return { token: { type: 'link', id, label: labelParts.join('|').trim() || id }, next: match.next };
  }

  /** Only **bold**, `code`, [[guide-id|label]] and {{stat.key}} are recognised; everything else stays literal text. */
  function tokenizeInline(text) {
    const tokens = [];
    const source = String(text ?? '');
    let buffer = '';
    let index = 0;
    const flush = () => { if (buffer) tokens.push({ type: 'text', text: buffer }); buffer = ''; };
    while (index < source.length) {
      let parsed = null;
      if (source[index] === '`') {
        const match = readDelimited(source, index, '`', '`');
        if (match) parsed = { token: { type: 'code', text: match.inner }, next: match.next };
      } else if (source.startsWith('**', index)) {
        const match = readDelimited(source, index, '**', '**');
        if (match && match.inner.trim() === match.inner) parsed = { token: { type: 'bold', text: match.inner }, next: match.next };
      } else if (source.startsWith('[[', index)) {
        parsed = readLink(source, index);
      } else if (source.startsWith('{{', index)) {
        const match = readDelimited(source, index, '{{', '}}');
        const key = match && /^stat\.([a-zA-Z]+)$/.exec(match.inner.trim())?.[1];
        if (key) parsed = { token: { type: 'stat', key }, next: match.next };
      }
      if (parsed) { flush(); tokens.push(parsed.token); index = parsed.next; } else { buffer += source[index]; index += 1; }
    }
    flush();
    return tokens;
  }

  /** Guide text as safe HTML: tokens become elements, nothing from the data is injected as markup. */
  function inline(text, ctx) {
    return tokenizeInline(pickText(text, ctx.lang)).map((token) => {
      if (token.type === 'bold') return `<b>${esc(token.text)}</b>`;
      if (token.type === 'code') return `<code class="code" dir="ltr">${esc(token.text)}</code>`;
      if (token.type === 'stat') return `<span>${esc(ctx.stats[token.key] ?? '–')}</span>`;
      if (token.type === 'link') {
        if (ctx.publishedIds.has(token.id)) return `<a class="guideLink" href="#/${esc(token.id)}">${esc(token.label)}</a>`;
        const note = ctx.lang === 'ar' ? 'لسه بيتنقل' : 'not moved yet';
        return `<span class="soonLink" title="${esc(note)}">${esc(token.label)}</span>`;
      }
      return esc(token.text);
    }).join('');
  }

  const glyph = (name, options) => (GLYPHS[name] ? icon(GLYPHS[name], options) : '');

  window.Brain = { esc, icon, glyph, svgGlyph, pickText, inline, tokenizeInline };
})();
