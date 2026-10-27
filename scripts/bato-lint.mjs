#!/usr/bin/env node

/**
 * ============================================================================
 * BATO-RULES AUTOMATED GOVERNANCE LINTER (bato-lint.mjs)
 * ============================================================================
 * Strictly validates codebase adherence to BATO Architectural Rules:
 *   1. Zero inline comments / docblocks in production code (Self-documenting code).
 *   2. Laravel layered architecture:
 *      - Controllers: FormRequest validation only ($request->validated(), NEVER $request->all()).
 *      - Services: Business logic only, NEVER direct Model/Eloquent queries (Model::where, Model::create).
 *      - Services: NEVER manage transactions (DB::transaction belongs to Repositories).
 *      - Repositories: ONLY database queries & atomic transactions.
 *   3. Flutter / Mobile standards:
 *      - Strictly Bloc/Cubit: ZERO setState() usage.
 *      - Zero raw print() statements (use structured logger).
 *      - Zero inline comments.
 *   4. Migration hygiene:
 *      - No multiple migrations for the same table in dev branches.
 * ============================================================================
 */

import fs from 'node:fs';
import path from 'node:path';

// ANSI Color Helpers
const C = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
  bgRed: '\x1b[41m',
  bgGreen: '\x1b[42m',
};

// Command line arguments
const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log(`
${C.bold}${C.cyan}BATO Engineering Rules Linter (bato-lint)${C.reset}
${C.dim}Enforces zero-tolerance architectural rules for Laravel, Flutter & Clean Code.${C.reset}

${C.yellow}Usage:${C.reset}
  node bato-lint.mjs [path] [options]

${C.yellow}Options:${C.reset}
  --ignore-comments    Skip zero-comment rule enforcement
  --strict             Fail even on warnings
  --help, -h           Show this help manual

${C.yellow}Target Rules Checked:${C.reset}
  [PHP-001] Zero comments / docblocks in application code
  [PHP-002] FormRequest validation: prohibited $request->all(), request()->all()
  [PHP-003] Layered Architecture: Services must not invoke Model/Eloquent queries directly
  [PHP-004] Layered Architecture: DB::transaction must live in Repositories, not Services
  [PHP-005] Controllers must not directly invoke Repositories or Models
  [DART-001] Zero setState() in Flutter codebase (strictly Bloc / Cubit)
  [DART-002] Zero comments in Dart codebase
  [DART-003] Prohibited raw print() calls in production Dart code
  [DB-001]   Duplicate migrations targeting the same table
`);
  process.exit(0);
}

const targetDir = args.find(a => !a.startsWith('--')) || process.cwd();
const ignoreComments = args.includes('--ignore-comments');
const isStrict = args.includes('--strict');

const IGNORED_DIRS = new Set([
  'node_modules',
  'vendor',
  '.git',
  '.idea',
  '.vscode',
  'storage',
  'cache',
  'public',
  'dist',
  'build',
  '.dart_tool',
]);

const violations = [];
const warnings = [];
let filesScanned = 0;

// Walk directory recursively
function walk(dir) {
  let entries = [];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch (e) {
    return;
  }

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    const relPath = path.relative(targetDir, fullPath).replace(/\\/g, '/');

    if (entry.isDirectory()) {
      if (!IGNORED_DIRS.has(entry.name)) {
        walk(fullPath);
      }
    } else if (entry.isFile()) {
      lintFile(fullPath, relPath);
    }
  }
}

function lintFile(fullPath, relPath) {
  const ext = path.extname(fullPath).toLowerCase();
  if (!['.php', '.dart'].includes(ext)) return;

  // Skip migration files, config files, and tests from some strict rules
  const isMigration = relPath.includes('database/migrations/');
  const isConfig = relPath.includes('config/');
  const isTest = relPath.includes('tests/') || relPath.includes('test/');
  const isController = relPath.includes('Controller.php') || relPath.includes('Controllers/');
  const isService = relPath.includes('Service.php') || relPath.includes('Services/');
  const isRepository = relPath.includes('Repository.php') || relPath.includes('Repositories/');

  filesScanned++;
  let content = '';
  try {
    content = fs.readFileSync(fullPath, 'utf8');
  } catch (e) {
    return;
  }

  const lines = content.split('\n');

  if (ext === '.php') {
    lintPhp(fullPath, relPath, lines, { isMigration, isConfig, isTest, isController, isService, isRepository });
  } else if (ext === '.dart') {
    lintDart(fullPath, relPath, lines, { isTest });
  }
}

function lintPhp(fullPath, relPath, lines, flags) {
  let inBlockComment = false;

  for (let i = 0; i < lines.length; i++) {
    const lineNum = i + 1;
    const line = lines[i];
    const trimmed = line.trim();

    // Check Block Comment Start / End
    if (!flags.isTest && !flags.isConfig && !ignoreComments) {
      if (trimmed.startsWith('/*')) {
        inBlockComment = true;
        // Check if single line block comment
        if (trimmed.endsWith('*/') && trimmed.length > 4) {
          inBlockComment = false;
          violations.push({
            file: relPath,
            line: lineNum,
            code: 'PHP-001',
            level: 'ERROR',
            rule: 'Zero Comments Rule',
            detail: 'DocBlock/Block comment detected. Code must be self-explanatory with clean naming.',
            snippet: trimmed
          });
        } else {
          violations.push({
            file: relPath,
            line: lineNum,
            code: 'PHP-001',
            level: 'ERROR',
            rule: 'Zero Comments Rule',
            detail: 'Multi-line block comment detected.',
            snippet: trimmed
          });
        }
        continue;
      }

      if (inBlockComment) {
        if (trimmed.endsWith('*/')) {
          inBlockComment = false;
        }
        continue;
      }

      // Check Single Line Comment (// or #)
      // Allow <?php, #! or attributes like #[Override]
      if (trimmed.startsWith('//') && !trimmed.startsWith('///')) {
        violations.push({
          file: relPath,
          line: lineNum,
          code: 'PHP-001',
          level: 'ERROR',
          rule: 'Zero Comments Rule',
          detail: 'Inline comment `//` detected. Refactor code to be self-documenting.',
          snippet: trimmed
        });
      } else if (trimmed.startsWith('#') && !trimmed.startsWith('#[') && !trimmed.startsWith('#!')) {
        violations.push({
          file: relPath,
          line: lineNum,
          code: 'PHP-001',
          level: 'ERROR',
          rule: 'Zero Comments Rule',
          detail: 'Inline hash comment `#` detected.',
          snippet: trimmed
        });
      }
    }

    // [PHP-002] Prohibited $request->all()
    if (line.includes('$request->all()') || line.includes('request()->all()') || line.includes('$request->input()')) {
      violations.push({
        file: relPath,
        line: lineNum,
        code: 'PHP-002',
        level: 'ERROR',
        rule: 'Unvalidated Request Access',
        detail: 'Use `$request->validated()` from dedicated FormRequest class instead of `all()` or raw `input()`.',
        snippet: trimmed
      });
    }

    // [PHP-003] Services must not query Models directly
    if (flags.isService) {
      const modelCallRegex = /\b[A-Z][a-zA-Z0-9]+::(where|create|find|findOrFail|first|firstOrFail|all|query|update|updateOrCreate|delete|destroy|forceDelete|pluck|with)\s*\(/;
      const match = line.match(modelCallRegex);
      if (match) {
        violations.push({
          file: relPath,
          line: lineNum,
          code: 'PHP-003',
          level: 'ERROR',
          rule: 'Layer Violation (Service -> Model)',
          detail: `Direct Eloquent query \`${match[0]}\` inside a Service. All persistence queries belong to Repositories.`,
          snippet: trimmed
        });
      }

      // [PHP-004] Services must not manage transactions directly
      if (line.includes('DB::transaction') || line.includes('DB::beginTransaction')) {
        violations.push({
          file: relPath,
          line: lineNum,
          code: 'PHP-004',
          level: 'ERROR',
          rule: 'Layer Violation (DB Transaction in Service)',
          detail: '`DB::transaction()` must be encapsulated inside Repository methods, not inside Services.',
          snippet: trimmed
        });
      }
    }

    // [PHP-005] Controllers should not call Repositories or Models directly
    if (flags.isController) {
      if (/\b[A-Za-z_][A-Za-z0-9_]*Repository\s*->|\b[A-Z][A-Za-z0-9]+::(where|create|find|findOrFail|first|firstOrFail|all|query|update|updateOrCreate|delete|destroy|forceDelete|pluck|with)\s*\(/.test(line)) {
        warnings.push({
          file: relPath,
          line: lineNum,
          code: 'PHP-005',
          level: 'WARN',
          rule: 'Potential Controller Overreach',
          detail: 'Controllers must strictly route through Services (Controller -> Service -> Repository).',
          snippet: trimmed
        });
      }
    }
  }
}

function lintDart(fullPath, relPath, lines, flags) {
  let inBlockComment = false;

  for (let i = 0; i < lines.length; i++) {
    const lineNum = i + 1;
    const line = lines[i];
    const trimmed = line.trim();

    // Check comments
    if (!flags.isTest && !ignoreComments) {
      if (trimmed.startsWith('/*')) {
        inBlockComment = true;
        if (trimmed.endsWith('*/')) inBlockComment = false;
        violations.push({
          file: relPath,
          line: lineNum,
          code: 'DART-002',
          level: 'ERROR',
          rule: 'Zero Comments Rule',
          detail: 'Block comment in Dart code detected. Code must be self-explanatory.',
          snippet: trimmed
        });
        continue;
      }
      if (inBlockComment) {
        if (trimmed.endsWith('*/')) inBlockComment = false;
        continue;
      }
      if (trimmed.startsWith('//') && !trimmed.startsWith('///')) {
        violations.push({
          file: relPath,
          line: lineNum,
          code: 'DART-002',
          level: 'ERROR',
          rule: 'Zero Comments Rule',
          detail: 'Inline comment `//` detected.',
          snippet: trimmed
        });
      }
    }

    // [DART-001] Prohibited setState()
    if (line.includes('setState(')) {
      violations.push({
        file: relPath,
        line: lineNum,
        code: 'DART-001',
        level: 'ERROR',
        rule: 'State Management Violation',
        detail: '`setState()` is strictly prohibited. State must be managed via Bloc / Cubit.',
        snippet: trimmed
      });
    }

    // [DART-003] Prohibited raw print()
    if (/\bprint\(/.test(line)) {
      warnings.push({
        file: relPath,
        line: lineNum,
        code: 'DART-003',
        level: 'WARN',
        rule: 'Raw Print Statement',
        detail: 'Avoid `print()`. Use structured AppLogger / debugPrint / logger package.',
        snippet: trimmed
      });
    }
  }
}

// Check Migration Duplications
function checkMigrationHygiene() {
  const migrationsDir = path.join(targetDir, 'database', 'migrations');
  if (!fs.existsSync(migrationsDir)) return;

  const files = fs.readdirSync(migrationsDir).filter(f => f.endsWith('.php'));
  const tableOps = new Map();

  for (const file of files) {
    const match = file.match(/_create_([a-z0-9_]+)_table/i) || file.match(/_(add|modify|update)_[a-z0-9_]+_to_([a-z0-9_]+)_table/i);
    if (match) {
      const tableName = match[2] || match[1];
      if (!tableOps.has(tableName)) {
        tableOps.set(tableName, []);
      }
      tableOps.get(tableName).push(file);
    }
  }

  for (const [table, migrationFiles] of tableOps.entries()) {
    if (migrationFiles.length > 1) {
      warnings.push({
        file: `database/migrations (${table})`,
        line: 1,
        code: 'DB-001',
        level: 'WARN',
        rule: 'Multiple Migrations on Same Table',
        detail: `Found ${migrationFiles.length} migrations for table '${table}'. In dev phase, modify original migration directly.`,
        snippet: migrationFiles.join(' -> ')
      });
    }
  }
}

// Execution
console.log(`${C.bold}${C.blue}================================================================${C.reset}`);
console.log(`${C.bold}${C.cyan}  BATO ENGINEERING RULES LINTER (bato-lint)${C.reset}`);
console.log(`${C.dim}  Target: ${path.resolve(targetDir)}${C.reset}`);
console.log(`${C.bold}${C.blue}================================================================${C.reset}\n`);

walk(targetDir);
checkMigrationHygiene();

// Report Results
console.log(`${C.bold}Scanning Complete.${C.reset} Scanned ${C.cyan}${filesScanned}${C.reset} files.\n`);

if (filesScanned === 0) {
  console.error('ERROR: No PHP or Dart files were scanned; refusing to report PASS.');
  process.exit(2);
}
const allIssues = [...violations, ...(isStrict ? warnings : [])];

if (violations.length === 0 && warnings.length === 0) {
  console.log(`${C.bgGreen}${C.bold}  PASS  ${C.reset} ${C.green}Codebase fully complies with BATO Architecture & Standards!${C.reset}\n`);
  process.exit(0);
}

if (violations.length > 0) {
  console.log(`${C.bold}${C.red}=== VIOLATIONS FOUND (${violations.length}) ===${C.reset}`);
  for (const v of violations) {
    console.log(`  ${C.red}${C.bold}[${v.code}]${C.reset} ${C.bold}${v.file}:${v.line}${C.reset}`);
    console.log(`    ${C.dim}Rule:${C.reset}    ${v.rule}`);
    console.log(`    ${C.dim}Detail:${C.reset}  ${v.detail}`);
    console.log(`    ${C.dim}Snippet:${C.reset} ${C.yellow}${v.snippet}${C.reset}\n`);
  }
}

if (warnings.length > 0) {
  console.log(`${C.bold}${C.yellow}=== WARNINGS (${warnings.length}) ===${C.reset}`);
  for (const w of warnings) {
    console.log(`  ${C.yellow}${C.bold}[${w.code}]${C.reset} ${C.bold}${w.file}:${w.line}${C.reset}`);
    console.log(`    ${C.dim}Rule:${C.reset}    ${w.rule}`);
    console.log(`    ${C.dim}Detail:${C.reset}  ${w.detail}`);
    console.log(`    ${C.dim}Snippet:${C.reset} ${C.cyan}${w.snippet}${C.reset}\n`);
  }
}

console.log(`${C.bold}${C.blue}----------------------------------------------------------------${C.reset}`);
console.log(`Summary: ${C.red}${violations.length} Errors${C.reset} | ${C.yellow}${warnings.length} Warnings${C.reset}`);

if (violations.length > 0 || (isStrict && warnings.length > 0)) {
  console.log(`${C.bgRed}${C.bold}  FAIL  ${C.reset} Please fix the architectural violations above before pushing.\n`);
  process.exit(1);
} else {
  console.log(`${C.bgGreen}${C.bold}  PASS (with warnings)  ${C.reset}\n`);
  process.exit(0);
}
