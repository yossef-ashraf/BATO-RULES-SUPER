#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const MARK = 'managed by BATO sync-to-ide';
const sourceDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const isDryRun = args.includes('--dry-run');
const isForce = args.includes('--force');
const isGlobal = args.includes('--global');

if (args.includes('--help') || args.includes('-h')) {
  console.log(`Usage: node scripts/sync-to-ide.mjs [target-project] [options]

Installs BATO into a project (default: current directory):
  .bato/                         full skill bundle (every skill, reference, component)
  .claude/commands/*.md          /bato /bato-md /bato-backend ... for Claude Code
  .claude/skills/bato-rules/     router skill for Claude Code
  .cursor/commands/*.md          slash commands for Cursor
  .windsurf/workflows/*.md       slash workflows for Windsurf
  .github/prompts/*.prompt.md    prompt files for GitHub Copilot
  .gemini/commands/*.toml        slash commands for Gemini CLI
  AGENTS.md, CLAUDE.md, GEMINI.md, .cursorrules, .windsurfrules,
  .github/copilot-instructions.md shared instruction blocks

Options:
  --global     Install for supported user-level targets: ~/.bato, ~/.claude, ~/.codex/prompts, ~/.gemini
  --dry-run    Print what would change, write nothing
  --force      Also overwrite files BATO did not create (a .bato-backup copy is kept)
  -h, --help   Show this help`);
  process.exit(0);
}

const targetDir = isGlobal ? os.homedir() : path.resolve(args.find((a) => !a.startsWith('--')) || process.cwd());
const bundleDir = path.join(targetDir, '.bato');
const bundleRef = isGlobal ? bundleDir.split(path.sep).join('/') : '.bato';
const bundleEntries = ['AGENTS.md', 'skill.md', 'core', 'domains', 'commands', 'scripts'];
const rootDirs = bundleEntries.filter((e) => !e.includes('.'));
const counts = { written: 0, skipped: 0 };

function log(msg) {
  console.log(`  ${msg}`);
}

function rel(p) {
  return path.relative(targetDir, p) || '.';
}

function prefixPaths(text) {
  const dirs = rootDirs.join('|');
  return text
    .replace(/the BATO root \(the folder that contains `AGENTS\.md`; in a project installed with `scripts\/sync-to-ide\.mjs` it is `\.bato\/`\)/g, `the BATO root (\`${bundleRef}/\`)`)
    .replace(new RegExp(`(\`|\\]\\()(?:\\.\\./)?((?:${dirs})/)`, 'g'), `$1${bundleRef}/$2`)
    .replace(/\]\(bato-md\.md\)/g, `](${bundleRef}/commands/bato-md.md)`)
    .replace(/\]\(\.\.\/core\/catalog\.md\)/g, `](${bundleRef}/core/catalog.md)`);
}

function write(file, content, { managed = true } = {}) {
  const exists = fs.existsSync(file);
  if (exists) {
    const current = fs.readFileSync(file, 'utf8');
    if (current === content) return;
    if (managed && !current.includes(MARK) && !isForce) {
      log(`skip  ${rel(file)} (exists and was not created by BATO; use --force)`);
      counts.skipped++;
      return;
    }
  }
  if (!isDryRun) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    if (exists && managed && isForce && !fs.readFileSync(file, 'utf8').includes(MARK)) fs.copyFileSync(file, `${file}.bato-backup`);
    fs.writeFileSync(file, content);
  }
  log(`${isDryRun ? 'would write' : 'write'}  ${rel(file)}`);
  counts.written++;
}

function copyBundle() {
  const files = [];
  const visit = (src) => {
    const stat = fs.statSync(src);
    if (stat.isDirectory()) {
      for (const name of fs.readdirSync(src)) if (name !== '.git' && name !== 'node_modules') visit(path.join(src, name));
    } else {
      files.push(src);
    }
  };
  for (const entry of bundleEntries) visit(path.join(sourceDir, entry));
  if (isDryRun) {
    log(`would copy  ${files.length} files -> ${rel(bundleDir)}/`);
    return;
  }
  fs.rmSync(bundleDir, { recursive: true, force: true });
  for (const src of files) {
    const dest = path.join(bundleDir, path.relative(sourceDir, src));
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
  fs.writeFileSync(path.join(bundleDir, '.bato-version'), `${MARK}\nsource: ${sourceDir}\n`);
  log(`copy  ${files.length} files -> ${rel(bundleDir)}/`);
}

function readCommands() {
  const dir = path.join(sourceDir, 'commands');
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort().map((f) => {
    const raw = fs.readFileSync(path.join(dir, f), 'utf8');
    const front = raw.match(/^---\n([\s\S]*?)\n---\n/);
    const description = (front?.[1].match(/^description:\s*(.*)$/m) || [, ''])[1].trim();
    const hint = (front?.[1].match(/^argument-hint:\s*(.*)$/m) || [, ''])[1].trim();
    const body = prefixPaths(front ? raw.slice(front[0].length) : raw).trim();
    return { name: f.replace(/\.md$/, ''), description, hint, body };
  });
}

const userArgsText = 'the text the user typed after the command (if any)';

function installCommands(commands) {
  const footer = `\n\n<!-- ${MARK} -->\n`;
  for (const c of commands) {
    const commandContent = `---\ndescription: ${c.description}\nargument-hint: ${c.hint}\n---\n\n${c.body}${footer}`;
    write(path.join(targetDir, '.claude', 'commands', `${c.name}.md`), commandContent);
    if (isGlobal) {
      write(path.join(targetDir, '.codex', 'prompts', `${c.name}.md`), commandContent);
    } else {
      write(path.join(targetDir, '.cursor', 'commands', `${c.name}.md`), `${c.body.replace(/\$ARGUMENTS/g, userArgsText)}${footer}`);
      write(path.join(targetDir, '.windsurf', 'workflows', `${c.name}.md`), `---\ndescription: ${c.description}\n---\n\n${c.body.replace(/\$ARGUMENTS/g, userArgsText)}${footer}`);
      write(path.join(targetDir, '.github', 'prompts', `${c.name}.prompt.md`), `---\nmode: agent\ndescription: ${c.description}\n---\n\n${c.body.replace(/\$ARGUMENTS/g, '${input:task}')}${footer}`);
    }
    const toml = `# ${MARK}\ndescription = ${JSON.stringify(c.description)}\nprompt = '''\n${c.body.replace(/\$ARGUMENTS/g, '{{args}}').replace(/'''/g, "''\\'")}\n'''\n`;
    write(path.join(targetDir, '.gemini', 'commands', `${c.name}.toml`), toml);
  }
}

function rulesText(commands) {
  const list = commands.map((c) => `- /${c.name} — ${c.description}`).join('\n');
  return `# BATO Rules Super

Skills are installed in \`${bundleRef}/\`. Before any task, follow \`${bundleRef}/core/task-router/SKILL.md\` and \`${bundleRef}/core/map.md\`: ask what the user needs when unclear, or understand the task autonomously and combine one or multiple domains and sections (\`software\`, \`design\`, \`content-and-review\`, \`ai-and-automation\`). Always check \`${bundleRef}/commands/bato-md.md\` (known traps) and warn the user with "⚠️ /bato-md:" before breaking one. If slash commands are not available, treat "/bato-<name>" or "use bato-<name>" in the user's message the same way.

${list}

Always:
- Ask instead of guessing business rules, and infer the stack from the repository when clear.
- Tests first, root-cause debugging, real terminal output before saying done.
- Never git push or open a PR without two explicit confirmations from the user.`;
}

function upsertBlock(file, block) {
  const start = `<!-- BATO:START ${MARK} -->`;
  const end = '<!-- BATO:END -->';
  const wrapped = `${start}\n${block}\n${end}`;
  const current = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  const re = new RegExp(`${start.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[\\s\\S]*?${end}`);
  const next = re.test(current) ? current.replace(re, wrapped) : `${current}${current && !current.endsWith('\n') ? '\n' : ''}${current ? '\n' : ''}${wrapped}\n`;
  write(file, next, { managed: false });
}

console.log(`BATO sync\n  source: ${sourceDir}\n  target: ${targetDir}${isDryRun ? '\n  (dry run)' : ''}\n`);

const commands = readCommands();
copyBundle();
installCommands(commands);

const router = prefixPaths(fs.readFileSync(path.join(sourceDir, 'skill.md'), 'utf8')).replace(/\]\(commands\//g, `](${bundleRef}/commands/`);
write(path.join(targetDir, '.claude', 'skills', 'bato-rules', 'SKILL.md'), `${router}\n<!-- ${MARK} -->\n`);

const rules = rulesText(commands);
if (isGlobal) {
  upsertBlock(path.join(targetDir, '.claude', 'CLAUDE.md'), rules);
  upsertBlock(path.join(targetDir, '.codex', 'AGENTS.md'), rules);
  upsertBlock(path.join(targetDir, '.gemini', 'GEMINI.md'), rules);
} else {
  upsertBlock(path.join(targetDir, 'AGENTS.md'), rules);
  upsertBlock(path.join(targetDir, 'CLAUDE.md'), rules);
  upsertBlock(path.join(targetDir, 'GEMINI.md'), rules);
  upsertBlock(path.join(targetDir, '.cursorrules'), rules);
  upsertBlock(path.join(targetDir, '.windsurfrules'), rules);
  upsertBlock(path.join(targetDir, '.github', 'copilot-instructions.md'), rules);
}

console.log(`\nDone: ${counts.written} file(s) ${isDryRun ? 'to write' : 'written'}, ${counts.skipped} skipped. Try /bato in your agent.`);
