#!/usr/bin/env node

/**
 * ============================================================================
 * BATO-RULES SYNC TOOL (sync-to-ide.mjs)
 * ============================================================================
 * Syncs the BATO-RULES governance bundle into your target project or global IDE
 * configurations across:
 *   - Claude Code CLI (~/.claude/skills/bato-rules or project .claude/)
 *   - Cursor AI (.cursorrules & .cursor/rules/)
 *   - GitHub Copilot (.github/copilot-instructions.md)
 *   - Windsurf / Codeium (.windsurfrules)
 *   - Antigravity / Gemini Workspace Rules
 * ============================================================================
 */

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const C = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
};

const args = process.argv.slice(2);
const isDryRun = args.includes('--dry-run');
const isForce = args.includes('--force');

if (args.includes('--help') || args.includes('-h')) {
  console.log(`
${C.bold}${C.cyan}BATO Rules Multi-IDE / CLI Sync Tool${C.reset}
${C.dim}Synchronizes BATO governance standards across your IDEs and AI tools.${C.reset}

${C.yellow}Usage:${C.reset}
  node sync-to-ide.mjs [target-project-dir] [options]

${C.yellow}Options:${C.reset}
  --dry-run      Preview actions without writing files
  --global       Also sync to the global Claude configuration
  --force        Overwrite existing target files after creating a .bato-backup copy
  --help, -h     Show this help manual
`);
  process.exit(0);
}

const sourceDir = path.resolve(import.meta.dirname || process.cwd());
const targetDir = path.resolve(args.find(a => !a.startsWith('--')) || process.cwd());
const isGlobal = args.includes('--global');

console.log(`${C.bold}${C.blue}================================================================${C.reset}`);
console.log(`${C.bold}${C.cyan}  BATO-RULES MULTI-IDE SYNCHRONIZER${C.reset}`);
console.log(`  Source: ${sourceDir}`);
console.log(`  Target: ${targetDir}`);
if (isDryRun) console.log(`  ${C.yellow}[DRY RUN MODE ACTIVE - No changes will be written]${C.reset}`);
console.log(`${C.bold}${C.blue}================================================================${C.reset}\n`);

// Core rule digest extracted from skill.md
const ROOT_SKILL_PATH = fs.existsSync(path.join(sourceDir, 'skill.md'))
  ? path.join(sourceDir, 'skill.md')
  : path.join(sourceDir, 'SKILL.md');
let skillContent = '';
if (fs.existsSync(ROOT_SKILL_PATH)) {
  skillContent = fs.readFileSync(ROOT_SKILL_PATH, 'utf8');
} else {
  console.error(`${C.red}Error: Root skill.md not found in ${sourceDir}${C.reset}`);
  process.exit(1);
}

// Generate Compact Universal Prompt
const compactRuleText = `
# BATO Engineering Governance & Architectural Standards
# Version: 3.3.0 Enterprise

## 1. MANDATORY PROCESS GATES
- **Gate 0: No Assumptions**: Ask directly if specs or edge-cases are ambiguous. Never invent business logic.
- **Gate 1: TDD / Verification First**: Write failing test before production code. Verify with terminal command evidence.
- **Gate 2: Systematic Debugging**: Formulate hypothesis, isolate with logs/reproduction, verify root cause before editing.
- **Gate 3: Double-Yes Push Gate**: NEVER run \`git push\` or open PR without asking the user explicitly and receiving TWO affirmations ("yes", "y", "push", "نعم").

## 2. CODE QUALITY STANDARDS
- **Zero Comments**: Strictly NO inline comments (//) or docblocks (/** */) in application code. Code must be self-documenting through precise function/variable naming.
- **Strict Layering (Laravel / Backend)**:
  Controller -> FormRequest (validated() ONLY, never all()) -> Service (Business logic only, NO Model queries) -> Repository (Eloquent queries + DB::transaction()) -> Model.
- **Strict State Management (Flutter / Mobile)**:
  Bloc / Cubit ONLY. Absolutely NO \`setState()\`. No raw \`print()\` in production.
- **Database Migrations**:
  Modify the existing migration directly during active feature development. Do NOT create chained migrations for the same table.

## 3. SKILL ROUTING PATH
Full detailed skills are bundled under .claude/skills/bato-rules in the target project
- programming/backend/skill.md
- programming/frontend/skill.md
- programming/mobile/skill.md
- programming/web/skill.md
- programming/core-and-devops/skill.md
- communication-and-emails/skill.md
- documents-and-office/skill.md
- design/skill.md
- ai-and-modern-tools/skill.md
- professional-skills/skill.md
`.trim();

function ensureDirSync(dir) {
  if (!fs.existsSync(dir)) {
    if (!isDryRun) fs.mkdirSync(dir, { recursive: true });
    console.log(`  ${C.green}+ Created directory:${C.reset} ${path.relative(targetDir, dir) || '.'}`);
  }
}

function writeTargetFile(filePath, content, label) {
  const rel = path.relative(targetDir, filePath);
  if (fs.existsSync(filePath) && !isForce) {
    throw new Error(`Refusing to overwrite existing file ${rel}; rerun with --force after reviewing the dry run.`);
  }
  if (isDryRun) {
    const action = fs.existsSync(filePath) ? 'overwrite with backup' : 'write';
    console.log(`  ${C.cyan}[Dry Run] Would ${action}:${C.reset} ${label} -> ${rel}`);
    return;
  }
  ensureDirSync(path.dirname(filePath));
  if (fs.existsSync(filePath) && isForce) fs.copyFileSync(filePath, `${filePath}.bato-backup`);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`  ${C.green}[Success] Wrote:${C.reset} ${label} -> ${rel}`);
}

// 1. Sync Cursor (.cursorrules & .cursor/rules/)
console.log(`${C.bold}1. Syncing Cursor Rules...${C.reset}`);
writeTargetFile(path.join(targetDir, '.cursorrules'), compactRuleText, 'Cursor (.cursorrules)');
writeTargetFile(path.join(targetDir, '.cursor', 'rules', 'bato-rules.mdc'), `---
description: BATO Engineering Architecture and Governance Standards
globs: *
alwaysApply: true
---

${compactRuleText}
`, 'Cursor MDC (.cursor/rules/bato-rules.mdc)');

// 2. Sync GitHub Copilot Instructions
console.log(`\n${C.bold}2. Syncing GitHub Copilot Instructions...${C.reset}`);
writeTargetFile(
  path.join(targetDir, '.github', 'copilot-instructions.md'),
  compactRuleText,
  'GitHub Copilot (.github/copilot-instructions.md)'
);

// 3. Sync Windsurf Rules
console.log(`\n${C.bold}3. Syncing Windsurf Rules...${C.reset}`);
writeTargetFile(path.join(targetDir, '.windsurfrules'), compactRuleText, 'Windsurf (.windsurfrules)');

// 4. Sync Project Claude Code / Antigravity Skill
console.log(`\n${C.bold}4. Syncing Project Skill Definition...${C.reset}`);
const projectClaudeSkillDir = path.join(targetDir, '.claude', 'skills', 'bato-rules');
writeTargetFile(path.join(projectClaudeSkillDir, 'SKILL.md'), skillContent, 'Claude Project Skill');

// 5. Global sync if requested
if (isGlobal) {
  console.log(`\n${C.bold}5. Syncing Global User Configurations...${C.reset}`);
  const homeDir = os.homedir();
  const globalClaudeSkillDir = path.join(homeDir, '.claude', 'skills', 'bato-rules');
  try {
    ensureDirSync(globalClaudeSkillDir);
    writeTargetFile(path.join(globalClaudeSkillDir, 'SKILL.md'), skillContent, 'Global Claude Skill');
  } catch (err) {
    console.error(`  ${C.red}[Warning] Could not write to global home directory: ${err.message}${C.reset}`);
  }
}

console.log(`\n${C.bold}${C.green}================================================================${C.reset}`);
console.log(`${C.bold}${C.green}  SYNC COMPLETED SUCCESSFULLY!${C.reset}`);
console.log(`${C.dim}  Cursor, Copilot, Windsurf, and Claude project files were processed; verify each tool's local configuration before use.${C.reset}`);
console.log(`${C.bold}${C.green}================================================================${C.reset}\n`);
