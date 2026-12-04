#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const vendored = [
  'domains/software/ui-21st-dev/skills',
  'domains/software/testing/skills',
  'domains/ai-and-automation/skills/delegate',
  'domains/software/core-and-devops/skills/archify',
  'domains/software/core-and-devops/skills/floorplan',
  'domains/software/frontend/skills/ui-review-loop',
  'domains/software/review-and-security/skills',
  'tools/', // whole third-party tools copied in as they are (tools/README.md)
];
const linkPattern = /\[[^\]]*\]\(([^)\s]+)\)/g;
const codePathPattern = /`((?:core\/[\w.\/-]+\.md)|(?:(?:domains|commands|scripts)\/[\w.\/-]+\.(?:md|png|mjs|py)))`/g;

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith('.md')) out.push(full);
  }
  return out;
}

function exists(fromFile, target) {
  const clean = decodeURIComponent(target.split('#')[0]);
  if (!clean) return true;
  const candidates = [
    path.resolve(path.dirname(fromFile), clean),
    path.resolve(root, clean),
    path.resolve(root, '.' + path.sep + clean.replace(/^\.bato\//, '')),
  ];
  return candidates.some((candidate) => fs.existsSync(candidate));
}

const broken = [];
for (const file of walk(root)) {
  const rel = path.relative(root, file).split(path.sep).join('/');
  if (vendored.some((dir) => rel.startsWith(dir))) continue;
  const text = fs.readFileSync(file, 'utf8');
  const targets = new Set();
  for (const match of text.matchAll(linkPattern)) {
    const target = match[1];
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    targets.add(target);
  }
  for (const match of text.matchAll(codePathPattern)) {
    const target = match[1];
    if (target.includes('<') || !target.includes('/')) continue;
    if (target.startsWith('scripts/') && text.includes('not shipped in BATO')) continue;
    targets.add(target);
  }
  for (const target of targets) {
    if (!exists(file, target)) broken.push(`${rel} -> ${target}`);
  }
}

if (broken.length) {
  console.log(broken.join('\n'));
  console.log(`\n${broken.length} broken reference(s).`);
  process.exit(1);
}
console.log('All internal references resolve.');
