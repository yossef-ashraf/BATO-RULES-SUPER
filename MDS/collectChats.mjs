#!/usr/bin/env node
// collectChats.mjs — يجمّع جلسات Claude Code / امتداد كلود المحلية في ملفات JSON موحّدة وكاملة.
//
// بيقرأ ملفات .jsonl من ~/.claude/projects/ ويطلّع لكل جلسة ملف JSON فيه:
//   - كل الرسائل (user / assistant / system) مفكوكة لبلوكات منظمة:
//     text / thinking / tool_use / tool_result / image / document
//   - الـ attachments (بيتفلتر منها الضوضاء افتراضيًا، شيلها بالكامل بـ INCLUDE_ALL_ATTACHMENTS=1)
//   - عنوان الجلسة (ai-title) والملخّص (summary) لو موجودين
//   - إحصائيات: عدد الرسائل حسب الدور، عدد كل نوع بلوك، استهلاك التوكنات
//   - ميتاداتا كل رسالة: uuid, parentUuid, timestamp, model, effort, usage, cwd, gitBranch
//
// متغيّرات بيئة اختيارية:
//   CLAUDE_DIR                 مسار جلسات كلود (افتراضي ~/.claude/projects)
//   OUTPUT_DIR                 مسار الخرج (افتراضي ~/claude_export/chats)
//   INCLUDE_IMAGE_DATA=0       يشيل الـ base64 بتاع الصور من الخرج (افتراضي بيتحفظ)
//   INCLUDE_ALL_ATTACHMENTS=1  يحفظ كل الـ attachments حتى تذكيرات التوكنات وغيرها
//   PRETTY=0                   يحفظ JSON مضغوط بدل المسافات

import { readFile, readdir, mkdir, writeFile, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join, basename, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const CLAUDE_DIR = process.env.CLAUDE_DIR || join(homedir(), ".claude", "projects");
const OUTPUT_DIR = process.env.OUTPUT_DIR || join(SCRIPT_DIR, "collectChats");
const INCLUDE_IMAGE_DATA = process.env.INCLUDE_IMAGE_DATA !== "0";
const INCLUDE_ALL_ATTACHMENTS = process.env.INCLUDE_ALL_ATTACHMENTS === "1";
const PRETTY = process.env.PRETTY !== "0";

// أنواع أسطر jsonl داخلية بحتة — مالهاش لازمة في لوج الشات
const SKIP_TYPES = new Set([
  "bridge-session",
  "queue-operation",
  "last-prompt",
  "atis-latch",
  "mode",
  "file-history-snapshot",
  "file-history-delta",
  "teleported-from",
  "frame-link",
]);

// أنواع attachments ضوضاء — بتتشال إلا لو INCLUDE_ALL_ATTACHMENTS=1
const NOISE_ATTACHMENTS = new Set([
  "total_tokens_reminder",
  "todo_reminder",
  "deferred_tools_delta",
  "agent_listing_delta",
  "skill_listing",
  "auto_mode",
  "remote_session_change",
  "date",
  "model",
  "environment",
]);

// ---------- أدوات مساعدة ----------

async function findJsonl(dir) {
  const out = [];
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const full = join(dir, e.name);
    if (e.isDirectory()) {
      out.push(...(await findJsonl(full)));
    } else if (e.name.endsWith(".jsonl")) {
      out.push(full);
    }
  }
  return out;
}

function stringifyToolResult(content) {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .map((x) => {
        if (typeof x === "string") return x;
        if (x && typeof x === "object") {
          if (x.type === "text") return x.text ?? "";
          if (x.type === "image") return `[image ${x.source?.media_type ?? "?"}]`;
          if (x.type === "tool_reference") return `[tool_reference ${x.tool_name ?? ""}]`;
          return JSON.stringify(x);
        }
        return String(x);
      })
      .join("\n");
  }
  if (content == null) return "";
  return JSON.stringify(content);
}

// يفكّ بلوك واحد من محتوى رسالة لصيغة منظمة، ويرجّع كمان نص قابل للقراءة
function normalizeBlock(block) {
  if (typeof block === "string") {
    return { norm: { kind: "text", text: block }, readable: block };
  }
  if (!block || typeof block !== "object") {
    return { norm: { kind: "unknown", raw: block }, readable: String(block) };
  }

  switch (block.type) {
    case "text":
      return { norm: { kind: "text", text: block.text ?? "" }, readable: block.text ?? "" };

    case "thinking": {
      const t = block.thinking ?? "";
      const encrypted = !t && !!block.signature;
      return {
        norm: { kind: "thinking", text: t, encrypted, signature: block.signature ?? null },
        readable: t ? `[thinking]\n${t}` : encrypted ? "[thinking — مشفّر في المصدر]" : "",
      };
    }

    case "redacted_thinking":
      return {
        norm: { kind: "thinking", text: "", redacted: true },
        readable: "[thinking redacted]",
      };

    case "tool_use":
      return {
        norm: {
          kind: "tool_use",
          id: block.id ?? null,
          name: block.name ?? "",
          input: block.input ?? {},
          caller: block.caller?.type ?? null,
        },
        readable: `[tool_use: ${block.name ?? "?"}]\n${JSON.stringify(block.input ?? {}, null, 2)}`,
      };

    case "tool_result": {
      const text = stringifyToolResult(block.content);
      return {
        norm: {
          kind: "tool_result",
          tool_use_id: block.tool_use_id ?? null,
          is_error: block.is_error ?? false,
          text,
        },
        readable: `[tool_result${block.is_error ? " ERROR" : ""}]\n${text}`,
      };
    }

    case "image": {
      const src = block.source ?? {};
      const data = src.data ?? "";
      const bytes = data ? Math.floor((data.length * 3) / 4) : 0;
      const norm = {
        kind: "image",
        media_type: src.media_type ?? null,
        encoding: src.type ?? null,
        approx_bytes: bytes,
      };
      if (INCLUDE_IMAGE_DATA && data) norm.data = data;
      return { norm, readable: `[image ${norm.media_type ?? "?"} ~${Math.round(bytes / 1024)}KB]` };
    }

    case "document": {
      const src = block.source ?? {};
      return {
        norm: { kind: "document", media_type: src.media_type ?? null, name: block.name ?? null },
        readable: `[document ${block.name ?? src.media_type ?? "?"}]`,
      };
    }

    default:
      return {
        norm: { kind: block.type || "unknown", raw: block },
        readable: `[${block.type || "unknown"}]`,
      };
  }
}

function normalizeContent(raw) {
  const blocks = [];
  const readableParts = [];
  const list = Array.isArray(raw) ? raw : [raw];
  for (const b of list) {
    if (b === "" || b == null) continue;
    const { norm, readable } = normalizeBlock(b);
    blocks.push(norm);
    if (readable) readableParts.push(readable);
  }
  return { blocks, text: readableParts.join("\n\n") };
}

function normalizeAttachment(entry) {
  const a = entry.attachment ?? {};
  const norm = { kind: "attachment", attachment_type: a.type ?? null };
  // أشيع صيغة: { type, text }
  if (typeof a.text === "string") norm.text = a.text;
  if (typeof a.content === "string") norm.content = a.content;
  if (a.filename) norm.filename = a.filename;
  if (a.snippet) norm.snippet = a.snippet;
  if (a.prompt) norm.prompt = a.prompt;
  // احتفظ بالباقي كامل عشان "كل الداتا"
  norm.raw = a;
  const readable =
    norm.text ?? norm.content ?? norm.snippet ?? norm.prompt ?? `[attachment ${a.type ?? "?"}]`;
  return { norm, text: typeof readable === "string" ? readable : JSON.stringify(readable) };
}

function mergeUsage(target, u) {
  if (!u || typeof u !== "object") return;
  for (const k of [
    "input_tokens",
    "output_tokens",
    "cache_read_input_tokens",
    "cache_creation_input_tokens",
  ]) {
    if (typeof u[k] === "number") target[k] = (target[k] || 0) + u[k];
  }
}

// ---------- معالجة جلسة واحدة ----------

async function processSession(filePath) {
  const text = await readFile(filePath, "utf-8");
  const lines = text.split("\n");

  const messages = [];
  const gitBranches = new Set();
  const cwds = new Set();
  const models = new Set();
  const byRole = {};
  const byBlockKind = {};
  const totalUsage = {};
  let title = null;
  let summary = null;
  let parseErrors = 0;
  let firstTs = null;
  let lastTs = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    let entry;
    try {
      entry = JSON.parse(line);
    } catch {
      parseErrors++;
      continue;
    }

    const t = entry.type;

    if (t === "ai-title") {
      title = entry.aiTitle ?? title;
      continue;
    }
    if (t === "summary") {
      summary = entry.summary ?? summary;
      continue;
    }
    if (SKIP_TYPES.has(t)) continue;

    if (entry.gitBranch) gitBranches.add(entry.gitBranch);
    if (entry.cwd) cwds.add(entry.cwd);
    if (entry.timestamp) {
      firstTs = firstTs ?? entry.timestamp;
      lastTs = entry.timestamp;
    }

    let msg = null;

    if (t === "user" || t === "assistant") {
      const m = entry.message ?? {};
      const { blocks, text: readable } = normalizeContent(m.content ?? "");
      if (m.model) models.add(m.model);
      mergeUsage(totalUsage, m.usage);

      msg = {
        uuid: entry.uuid ?? null,
        parentUuid: entry.parentUuid ?? null,
        role: m.role ?? t,
        type: t,
        timestamp: entry.timestamp ?? null,
        isSidechain: entry.isSidechain ?? false,
        model: m.model ?? null,
        effort: entry.effort ?? null,
        requestId: entry.requestId ?? null,
        stop_reason: m.stop_reason ?? null,
        usage: m.usage ?? null,
        cwd: entry.cwd ?? null,
        gitBranch: entry.gitBranch ?? null,
        version: entry.version ?? null,
        blocks,
        text: readable,
      };
    } else if (t === "attachment") {
      const aType = entry.attachment?.type ?? null;
      if (!INCLUDE_ALL_ATTACHMENTS && NOISE_ATTACHMENTS.has(aType)) continue;
      const { norm, text: readable } = normalizeAttachment(entry);
      msg = {
        uuid: entry.uuid ?? null,
        parentUuid: entry.parentUuid ?? null,
        role: "attachment",
        type: "attachment",
        timestamp: entry.timestamp ?? null,
        isSidechain: entry.isSidechain ?? false,
        cwd: entry.cwd ?? null,
        gitBranch: entry.gitBranch ?? null,
        blocks: [norm],
        text: readable,
      };
    } else if (t === "system") {
      const parts = [];
      if (entry.subtype) parts.push(`subtype=${entry.subtype}`);
      if (entry.level) parts.push(`level=${entry.level}`);
      if (Array.isArray(entry.hookErrors) && entry.hookErrors.length)
        parts.push(`hookErrors=${JSON.stringify(entry.hookErrors)}`);
      if (entry.hookAdditionalContext) parts.push(`ctx=${entry.hookAdditionalContext}`);
      if (entry.stopReason) parts.push(`stopReason=${entry.stopReason}`);
      msg = {
        uuid: entry.uuid ?? null,
        parentUuid: entry.parentUuid ?? null,
        role: "system",
        type: "system",
        subtype: entry.subtype ?? null,
        timestamp: entry.timestamp ?? null,
        isSidechain: entry.isSidechain ?? false,
        blocks: [{ kind: "system", raw: entry }],
        text: `[system] ${parts.join(" ")}`,
      };
    } else {
      // نوع غير متوقع — احفظه خام بدل ما نرميه
      msg = {
        uuid: entry.uuid ?? null,
        role: t || "unknown",
        type: t || "unknown",
        timestamp: entry.timestamp ?? null,
        blocks: [{ kind: "raw", raw: entry }],
        text: `[${t || "unknown"}]`,
      };
    }

    if (!msg) continue;
    messages.push(msg);
    byRole[msg.role] = (byRole[msg.role] || 0) + 1;
    for (const b of msg.blocks) byBlockKind[b.kind] = (byBlockKind[b.kind] || 0) + 1;
  }

  return {
    messages,
    meta: {
      title,
      summary,
      git_branches: [...gitBranches],
      cwds: [...cwds],
      models: [...models],
      counts: { messages: messages.length, by_role: byRole, by_block_kind: byBlockKind },
      total_usage: totalUsage,
      parse_errors: parseErrors,
      first_timestamp: firstTs,
      last_timestamp: lastTs,
    },
  };
}

// ---------- الرئيسي ----------

async function main() {
  if (!existsSync(CLAUDE_DIR)) {
    console.log(`❌ المسار مش موجود: ${CLAUDE_DIR}`);
    console.log("   لو إنت على امتداد VS Code جرّب: CLAUDE_DIR=\"$HOME/Library/Application Support/Code/User/...\" node collectChats.mjs");
    process.exit(1);
  }

  await mkdir(OUTPUT_DIR, { recursive: true });
  const files = await findJsonl(CLAUDE_DIR);

  if (files.length === 0) {
    console.log(`⚠️  مفيش ملفات .jsonl في ${CLAUDE_DIR}`);
    process.exit(0);
  }

  console.log(`🔍 لقيت ${files.length} جلسة\n`);

  const index = [];
  let totalMessages = 0;
  let totalErrors = 0;

  for (const jf of files) {
    let result;
    try {
      result = await processSession(jf);
    } catch (e) {
      console.log(`  ❌ فشل ${basename(jf)}: ${e.message}`);
      continue;
    }

    const { messages, meta } = result;
    if (messages.length === 0 && meta.parse_errors === 0) continue;

    const project = basename(dirname(jf));
    const sessionId = basename(jf, ".jsonl");
    const st = await stat(jf).catch(() => null);
    const outName = `${project}__${sessionId}.json`;
    const outFile = join(OUTPUT_DIR, outName);

    const doc = {
      project,
      session_id: sessionId,
      source: "claude_local",
      source_file: jf,
      title: meta.title,
      summary: meta.summary,
      exported_at: new Date().toISOString(),
      session_mtime: st ? st.mtime.toISOString() : null,
      first_timestamp: meta.first_timestamp,
      last_timestamp: meta.last_timestamp,
      git_branches: meta.git_branches,
      cwds: meta.cwds,
      models: meta.models,
      counts: meta.counts,
      total_usage: meta.total_usage,
      parse_errors: meta.parse_errors,
      messages,
    };

    await writeFile(outFile, JSON.stringify(doc, null, PRETTY ? 2 : 0), "utf-8");

    totalMessages += messages.length;
    totalErrors += meta.parse_errors;
    index.push({
      file: outName,
      project,
      session_id: sessionId,
      title: meta.title,
      messages: messages.length,
      by_role: meta.counts.by_role,
      first_timestamp: meta.first_timestamp,
      last_timestamp: meta.last_timestamp,
      parse_errors: meta.parse_errors,
    });

    const errNote = meta.parse_errors ? ` ⚠️ ${meta.parse_errors} سطر تالف` : "";
    console.log(`  ✅ ${outName} (${messages.length} رسالة)${errNote}`);
  }

  index.sort((a, b) => (b.last_timestamp || "").localeCompare(a.last_timestamp || ""));
  await writeFile(
    join(OUTPUT_DIR, "_index.json"),
    JSON.stringify(
      {
        exported_at: new Date().toISOString(),
        claude_dir: CLAUDE_DIR,
        session_count: index.length,
        total_messages: totalMessages,
        total_parse_errors: totalErrors,
        sessions: index,
      },
      null,
      2
    ),
    "utf-8"
  );

  console.log(
    `\n✨ خلص. ${index.length} جلسة، ${totalMessages} رسالة، ${totalErrors} سطر تالف → ${OUTPUT_DIR}`
  );
  console.log(`   الفهرس: ${join(OUTPUT_DIR, "_index.json")}`);
}

main().catch((e) => {
  console.error("❌", e.stack || e.message);
  process.exit(1);
});
