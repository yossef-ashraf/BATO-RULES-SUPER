/* Markdown reader + bilingual (EN/AR) line filter for the reference files the Brain shows. */
window.BrainMarkdown = {};
(function () {
/**
 * A small Markdown reader. It returns plain tokens that the app renders as
 * elements, so no file content is ever injected as HTML. It covers what those
 * files use: headings, paragraphs, block quotes, nested lists, tables, fenced
 * code, rules, and inline code, bold, italic, links and <br>.
 */

const FENCE = /^\s*(```|~~~)\s*([\w+-]*)\s*$/;
const HEADING = /^(#{1,6})\s+(.*?)\s*#*\s*$/;
const RULE = /^\s*([-*_])(\s*\1){2,}\s*$/;
const LIST_ITEM = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;
// One dash is enough: GitHub renders "| :-: |" as a table too.
const TABLE_SEPARATOR = /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/;

/** Splits a table row on pipes that are not inside `code` and not escaped. */
function splitTableRow(line) {
  let text = line.trim();
  if (text.startsWith('|')) text = text.slice(1);
  if (text.endsWith('|') && !text.endsWith('\\|')) text = text.slice(0, -1);
  const cells = [];
  let current = '';
  let inCode = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (char === '\\' && text[index + 1] === '|') {
      current += '|';
      index += 1;
    } else if (char === '`') {
      inCode = !inCode;
      current += char;
    } else if (char === '|' && !inCode) {
      cells.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  cells.push(current.trim());
  return cells;
}

function slugifyHeading(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[`*_[\]()]/g, '')
    .replace(/[^\p{L}\p{M}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 80) || 'section';
}

function alignment(cell) {
  const value = cell.trim();
  if (value.startsWith(':') && value.endsWith(':')) return 'center';
  if (value.endsWith(':')) return 'right';
  return 'left';
}

/** Parses Markdown text into block tokens. */
function parseMarkdown(source) {
  const lines = String(source || '').replace(/\r\n?/g, '\n').replace(/<!--[\s\S]*?-->/g, '').split('\n');
  const blocks = [];
  const usedSlugs = new Map();
  let index = 0;

  const isBlank = (line) => !line || !line.trim();
  const startsBlock = (line, next) => FENCE.test(line) || HEADING.test(line) || RULE.test(line)
    || LIST_ITEM.test(line) || /^\s*>/.test(line) || (line.trim().startsWith('|') && TABLE_SEPARATOR.test(next || ''));

  while (index < lines.length) {
    const line = lines[index];
    if (isBlank(line)) { index += 1; continue; }

    const fence = line.match(FENCE);
    if (fence) {
      const body = [];
      index += 1;
      while (index < lines.length && !new RegExp(`^\\s*${fence[1]}\\s*$`).test(lines[index])) {
        body.push(lines[index]);
        index += 1;
      }
      index += 1;
      blocks.push({ type: 'code', lang: fence[2] || '', text: body.join('\n') });
      continue;
    }

    const heading = line.match(HEADING);
    if (heading) {
      const base = slugifyHeading(heading[2]);
      const seen = usedSlugs.get(base) || 0;
      usedSlugs.set(base, seen + 1);
      blocks.push({ type: 'heading', level: heading[1].length, text: heading[2], id: seen ? `${base}-${seen}` : base });
      index += 1;
      continue;
    }

    if (RULE.test(line)) {
      blocks.push({ type: 'rule' });
      index += 1;
      continue;
    }

    if (line.trim().startsWith('|') && TABLE_SEPARATOR.test(lines[index + 1] || '')) {
      const header = splitTableRow(line);
      const align = splitTableRow(lines[index + 1]).map(alignment);
      const rows = [];
      index += 2;
      while (index < lines.length && lines[index].trim().startsWith('|')) {
        rows.push(splitTableRow(lines[index]));
        index += 1;
      }
      blocks.push({ type: 'table', header, align, rows });
      continue;
    }

    if (/^\s*>/.test(line)) {
      const quoted = [];
      while (index < lines.length && /^\s*>/.test(lines[index])) {
        quoted.push(lines[index].replace(/^\s*>\s?/, ''));
        index += 1;
      }
      blocks.push({ type: 'quote', blocks: parseMarkdown(quoted.join('\n')) });
      continue;
    }

    if (LIST_ITEM.test(line)) {
      const items = [];
      while (index < lines.length) {
        const current = lines[index];
        const match = current.match(LIST_ITEM);
        if (match) {
          items.push({ level: Math.floor(match[1].replace(/\t/g, '  ').length / 2), ordered: /\d/.test(match[2]), marker: match[2], text: match[3] });
          index += 1;
        } else if (!isBlank(current) && /^\s{2,}\S/.test(current) && items.length) {
          items[items.length - 1].text += ` ${current.trim()}`;
          index += 1;
        } else {
          break;
        }
      }
      blocks.push({ type: 'list', ordered: items[0].ordered, items });
      continue;
    }

    const paragraph = [];
    while (index < lines.length && !isBlank(lines[index]) && !(paragraph.length && startsBlock(lines[index], lines[index + 1]))) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    blocks.push({ type: 'paragraph', text: paragraph.join(' ') });
  }
  return blocks;
}

/** Index of the next `marker` at or after `from`, skipping `code spans`; -1 if none. */
function findClosing(text, marker, from) {
  let index = from;
  while (index < text.length) {
    if (text[index] === '`') {
      const end = text.indexOf('`', index + 1);
      if (end === -1) return -1;
      index = end + 1;
    } else if (text.startsWith(marker, index) && (marker !== '*' || text[index + 1] !== '*')) {
      return index;
    } else if (marker === '*' && text.startsWith('**', index)) {
      index += 2;
    } else {
      index += 1;
    }
  }
  return -1;
}

/** Splits one line of Markdown into inline tokens (text, code, bold, italic, link, br). */
function tokenizeMarkdownInline(source) {
  const text = String(source || '');
  const tokens = [];
  let buffer = '';
  const flush = () => {
    if (buffer) tokens.push({ type: 'text', text: buffer });
    buffer = '';
  };

  let index = 0;
  while (index < text.length) {
    const rest = text.slice(index);

    const br = rest.match(/^<br\s*\/?>/i);
    if (br) {
      flush();
      tokens.push({ type: 'br' });
      index += br[0].length;
      continue;
    }

    if (rest.startsWith('`')) {
      const end = text.indexOf('`', index + 1);
      if (end > index) {
        flush();
        tokens.push({ type: 'code', text: text.slice(index + 1, end) });
        index = end + 1;
        continue;
      }
    }

    if (rest.startsWith('**')) {
      const end = findClosing(text, '**', index + 2);
      if (end > index + 2) {
        flush();
        tokens.push({ type: 'bold', children: tokenizeMarkdownInline(text.slice(index + 2, end)) });
        index = end + 2;
        continue;
      }
    }

    if (rest.startsWith('[')) {
      const link = rest.match(/^\[((?:[^\]`]|`[^`]*`)*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/);
      if (link) {
        flush();
        tokens.push({ type: 'link', href: link[2], children: tokenizeMarkdownInline(link[1]) });
        index += link[0].length;
        continue;
      }
    }

    if (rest.startsWith('*') && !rest.startsWith('**') && /\S/.test(rest[1] || '')) {
      const end = findClosing(text, '*', index + 1);
      if (end > index + 1 && text[end - 1] !== ' ') {
        flush();
        tokens.push({ type: 'italic', children: tokenizeMarkdownInline(text.slice(index + 1, end)) });
        index = end + 1;
        continue;
      }
    }

    buffer += text[index];
    index += 1;
  }
  flush();
  return tokens;
}

function normalizePath(parts) {
  const out = [];
  for (const part of parts) {
    if (!part || part === '.') continue;
    if (part === '..') out.pop();
    else out.push(part);
  }
  return out.join('/');
}

/**
 * Decides where a link inside a reference file should go.
 * - a published guide (`./guides/<module>/<id>.json`) or another reference file opens in the Brain;
 * - `#heading` stays on the page;
 * - http(s) opens in a new tab;
 * - any other repository path is shown as a path, not a link.
 */
function resolveDocLink(href, { docFile = 'AGENTS.md', guideIds = new Set(), docsByFile = new Map() } = {}) {
  const value = String(href || '').trim();
  if (/^https?:\/\//i.test(value)) return { kind: 'external', href: value };
  if (value.startsWith('#')) return { kind: 'anchor', href: `#${slugifyHeading(decodeURIComponent(value.slice(1)))}` };
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return { kind: 'text', path: value };

  const [pathPart] = value.split('#');
  const base = docFile.split('/').slice(0, -1);
  const resolved = normalizePath(pathPart.startsWith('/') ? pathPart.slice(1).split('/') : [...base, ...pathPart.split('/')]);

  const guide = resolved.match(/^brain\/guides\/([a-z0-9-]+)\.json$/);
  if (guide && guideIds.has(guide[1])) return { kind: 'brain', id: guide[1] };
  if (docsByFile.has(resolved)) return { kind: 'brain', id: docsByFile.get(resolved) };
  return { kind: 'text', path: resolved || value };
}

Object.assign(window.BrainMarkdown, { parseMarkdown, tokenizeMarkdownInline, resolveDocLink, slugifyHeading });
})();
(function () {
/**
 * Shows a bilingual Markdown file in one language only.
 *
 * The reference files mix English and Arabic. Before parsing, each line is
 * reduced to the reader's language with these rules:
 *
 *  1. A line tagged `**EN:**` / `**AR:**` (or `**EN — label:**`) after its
 *     prefix (`>`, `-`, `1.`, `#`) is kept only in that language; the tag is removed.
 *  2. "English / عربي" in a heading, table cell or text, and "English<br>عربي"
 *     in a table cell, keep the side written in the reader's script.
 *  3. In a code block, a tree comment "# عربي — English" keeps one side.
 *  4. Any other line written only in the other language is hidden.
 *
 * Code, paths, URLs and names stay in both languages.
 */

const ARABIC = /[؀-ۿ]/;
const ARABIC_ALL = /[؀-ۿ]/g;
const FENCE = /^\s*(```|~~~)/;
const TABLE_SEPARATOR = /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/;
const TAG = /^(\s*(?:>\s*)*(?:[-*+]\s+|\d+[.)]\s+|#{1,6}\s+)?)\*\*(EN|AR)(?:\s*[—–-]\s*([^*]*?))?\s*:\s*\*\*\s*/;
const TAG_PLAIN = /^(\s*(?:>\s*)*(?:[-*+]\s+|\d+[.)]\s+|#{1,6}\s+)?)(EN|AR)\s*:\s+/;

/** Text with code spans, URLs and Markdown links' targets removed, for script detection. */
function prose(text) {
    return String(text || '')
        .replace(/`[^`]*`/g, ' ')
        .replace(/\]\([^)]*\)/g, ']')
        .replace(/https?:\/\/\S+/g, ' ')
        .replace(/[\w./-]+\.(?:js|jsx|mjs|cjs|ts|tsx|json|md|html|css|yml|env)\b/g, ' ');
}

/** 'ar' when the text has Arabic letters, 'en' when it has English words, '' when neither. */
function scriptOf(text) {
    const clean = prose(text);
    if ((clean.match(ARABIC_ALL) || []).length >= 2) return 'ar';
    return /[A-Za-z]{2,}/.test(clean) ? 'en' : '';
}

/** True when the text reads as English prose (three words in a row), not just names. */
function isEnglishProse(text) {
    const clean = prose(text).replace(/\*\*|__|[*_~]/g, ' ');
    if (ARABIC.test(clean)) return false;
    return /\b[A-Za-z][a-z'’]*\s+[a-z][a-z'’]*\s+[a-z][a-z'’]*\b/.test(clean);
}

/** Picks one side of "English / عربي" or "English<br>عربي" when the two sides differ in script. */
function pickPair(text, lang) {
    let out = String(text);
    // "**AR:** عربي · **EN:** English" or "**AR:** ...<br>**EN:** ..." inside one cell.
    const marker = /(?:\*\*)?\b(AR|EN):(?:\*\*)?\s*/g;
    if ((out.match(marker) || []).length >= 2) {
        const pieces = out.split(marker);
        let kept = pieces[0].replace(/\s*(?:·|<br\s*\/?>)\s*$/i, '');
        for (let i = 1; i < pieces.length; i += 2) {
            if (pieces[i].toLowerCase() === lang) kept += (kept.trim() ? ' ' : '') + pieces[i + 1].replace(/\s*(?:·|<br\s*\/?>)\s*$/i, '').trim();
        }
        out = kept;
    }
    for (const separator of [/\s*<br\s*\/?>\s*/i, /\s+\/\s+/]) {
        const parts = out.split(separator);
        if (parts.length < 2) continue;
        const scripts = parts.map(scriptOf);
        if (!scripts.includes('ar') || !scripts.includes('en')) continue;
        // Keep pieces in the reader's script plus neutral pieces (numbers, icons, code).
        const kept = parts.filter((_part, i) => scripts[i] === lang || scripts[i] === '');
        if (kept.length) out = kept.join(separator.source.includes('br') ? ' ' : ' / ');
    }
    return out;
}

function pickHeadingOrText(line, lang) {
    const match = line.match(/^(\s*(?:>\s*)*(?:[-*+]\s+|\d+[.)]\s+|#{1,6}\s+)?)(.*)$/);
    // A leading number or date ("1. ", "2026-12-04 — ") belongs to both languages.
    const lead = match[2].match(/^(\d[\d.-]*\s*(?:[—–]\s*)?)(.*)$/) || ['', '', match[2]];
    return match[1] + lead[1] + pickPair(lead[2], lang);
}

function pickTableRow(line, lang) {
    if (TABLE_SEPARATOR.test(line)) return line;
    // Split on pipes outside code, pick each cell, rebuild.
    const cells = [];
    let current = '';
    let inCode = false;
    for (const char of line) {
        if (char === '`') inCode = !inCode;
        if (char === '|' && !inCode) { cells.push(current); current = ''; continue; }
        current += char;
    }
    cells.push(current);
    return cells.map((cell, i) => (i === 0 || i === cells.length - 1) && !cell.trim() ? cell : ` ${pickPair(cell.trim(), lang)} `).join('|');
}

function pickTreeComment(line, lang) {
    const hash = line.indexOf('# ');
    if (hash < 0) return line;
    const code = line.slice(0, hash + 2);
    const comment = line.slice(hash + 2);
    const parts = comment.split(/\s+[—–]\s+/);
    if (parts.length >= 2) {
        const scripts = parts.map(scriptOf);
        if (scripts.includes('ar') && scripts.includes('en')) {
            return code + parts.filter((_p, i) => scripts[i] === lang || scripts[i] === '').join(' — ');
        }
    }
    // Paths and names ("# /docs", "# Header, Footer") belong to both languages.
    const script = scriptOf(comment);
    const foreign = lang === 'en' ? script === 'ar' : isEnglishProse(comment);
    if (foreign) return code.replace(/\s*#\s$/, '');
    return line;
}

/** Hidden in this language: a line written only in the other one. */
function isOtherLanguage(line, lang) {
    const script = scriptOf(line);
    if (lang === 'en') return script === 'ar';
    return script === 'en' && isEnglishProse(line);
}

/** Returns the Markdown source with only the reader's language left. */
function localizeMarkdown(source, lang) {
    const target = lang === 'ar' ? 'ar' : 'en';
    const lines = String(source || '').replace(/\r\n?/g, '\n').split('\n');
    const out = [];
    let inFence = false;
    for (const raw of lines) {
        if (FENCE.test(raw)) { inFence = !inFence; out.push(raw); continue; }
        if (inFence) { out.push(pickTreeComment(raw, target)); continue; }
        if (!raw.trim()) { out.push(raw); continue; }

        const tagged = raw.match(TAG) || raw.match(TAG_PLAIN);
        if (tagged) {
            const tagLang = tagged[2].toLowerCase();
            if (tagLang !== target) continue;
            const label = tagged[3] ? `**${tagged[3].trim()}:** ` : '';
            out.push(tagged[1] + label + raw.slice(tagged[0].length));
            continue;
        }

        const line = raw.trim().startsWith('|') ? pickTableRow(raw, target) : pickHeadingOrText(raw, target);
        if (!raw.trim().startsWith('|') && isOtherLanguage(line, target)) continue;
        out.push(line);
    }
    return out.join('\n');
}

/** Lines that would be hidden in a language, to find text that still needs its translation. */
function findUntranslatedLines(source, lang) {
    const target = lang === 'ar' ? 'ar' : 'en';
    const lines = String(source || '').replace(/\r\n?/g, '\n').split('\n');
    const missing = [];
    let inFence = false;
    lines.forEach((raw, index) => {
        if (FENCE.test(raw)) { inFence = !inFence; return; }
        if (!raw.trim() || TABLE_SEPARATOR.test(raw)) return;
        if (inFence) {
            const hash = raw.indexOf('# ');
            if (hash >= 0) {
                const comment = pickTreeComment(raw, target).slice(hash + 2);
                if (!comment.trim()) missing.push({ line: index + 1, text: raw.trim() });
            }
            return;
        }
        if (raw.match(TAG) || raw.match(TAG_PLAIN)) return;
        if (raw.trim().startsWith('|')) {
            const row = pickTableRow(raw, target);
            const bad = row.split('|').some((cell) => isOtherLanguage(cell, target));
            if (bad) missing.push({ line: index + 1, text: raw.trim() });
            return;
        }
        if (isOtherLanguage(pickHeadingOrText(raw, target), target)) missing.push({ line: index + 1, text: raw.trim() });
    });
    return missing;
}

Object.assign(window.BrainMarkdown, { localizeMarkdown });
})();
