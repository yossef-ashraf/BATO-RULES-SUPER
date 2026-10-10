#!/usr/bin/env node
import { createServer } from "node:http";
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import { basename, dirname, extname, join, resolve } from "node:path";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";

const PORT = Number(process.env.PORT || 3000);
const ROOT = dirname(fileURLToPath(import.meta.url));
const PUBLIC = join(ROOT, "public");
const MAX_BODY = 8 * 1024 * 1024;
const SKIP_TYPES = new Set(["bridge-session", "queue-operation", "last-prompt", "atis-latch", "mode", "file-history-snapshot", "file-history-delta", "teleported-from", "frame-link"]);

function expandPath(input) {
  const value = String(input || "").trim();
  if (!value) return "";
  if (value === "~") return homedir();
  if (value.startsWith("~/")) return join(homedir(), value.slice(2));
  return resolve(value);
}

function json(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(body);
}

function text(res, status, body, type = "text/plain; charset=utf-8") {
  res.writeHead(status, { "Content-Type": type, "Cache-Control": "no-store" });
  res.end(body);
}

async function body(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) throw new Error("الطلب أكبر من الحد المسموح");
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

async function existsInfo(input) {
  const path = expandPath(input);
  if (!path) return { path: "", exists: false, error: "أدخل مسارًا أولًا" };
  try {
    const s = await stat(path);
    const entries = s.isDirectory() ? (await readdir(path, { withFileTypes: true })).slice(0, 30).map((e) => e.name) : [];
    return { path, exists: true, kind: s.isDirectory() ? "directory" : "file", readable: true, entries, size: s.size };
  } catch (error) {
    return { path, exists: false, readable: false, error: error.code === "ENOENT" ? "المسار غير موجود" : "تعذر الوصول للمسار" };
  }
}

async function findFiles(path, extensions = null) {
  const s = await stat(path);
  if (s.isFile()) return [path];
  const result = [];
  async function walk(dir) {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith(".")) continue;
      const full = join(dir, entry.name);
      if (entry.isDirectory()) await walk(full);
      else if (!extensions || extensions.has(extname(entry.name).toLowerCase())) result.push(full);
    }
  }
  await walk(path);
  return result;
}

function stringifyContent(content) {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) return content.map((x) => typeof x === "string" ? x : x?.text || x?.content || JSON.stringify(x)).join("\n");
  if (content == null) return "";
  return JSON.stringify(content);
}

function normalizeBlock(block) {
  if (typeof block === "string") return { kind: "text", text: block };
  if (!block || typeof block !== "object") return { kind: "unknown", raw: block };
  if (block.type === "text") return { kind: "text", text: block.text || "" };
  if (block.type === "thinking" || block.type === "redacted_thinking") return { kind: "thinking", text: block.thinking || "", redacted: block.type === "redacted_thinking" };
  if (block.type === "tool_use" || block.type === "function_call") return { kind: "tool_use", id: block.id || null, name: block.name || block.function?.name || "tool", input: block.input || block.arguments || block.function?.arguments || {} };
  if (block.type === "tool_result" || block.type === "function_result") return { kind: "tool_result", text: stringifyContent(block.content ?? block.output ?? block.result), is_error: Boolean(block.is_error || block.error) };
  if (block.type === "image") return { kind: "image", media_type: block.source?.media_type || block.media_type || null };
  return { kind: block.type || "raw", raw: block };
}

function normalizeContent(content) {
  const list = Array.isArray(content) ? content : [content];
  const blocks = list.filter((x) => x !== "" && x != null).map(normalizeBlock);
  const text = blocks.filter((b) => b.kind === "text").map((b) => b.text).filter(Boolean).join("\n\n");
  return { blocks, text };
}

function normalizeClaudeEntry(entry) {
  if (SKIP_TYPES.has(entry.type)) return null;
  if (entry.type === "ai-title" || entry.type === "summary") return null;
  if (entry.type === "user" || entry.type === "assistant") {
    const message = entry.message || {};
    const normalized = normalizeContent(message.content || "");
    return { uuid: entry.uuid || null, parentUuid: entry.parentUuid || null, role: message.role || entry.type, type: entry.type, timestamp: entry.timestamp || null, model: message.model || null, effort: entry.effort || null, usage: message.usage || null, cwd: entry.cwd || null, gitBranch: entry.gitBranch || null, blocks: normalized.blocks, text: normalized.text };
  }
  if (entry.type === "attachment") return { uuid: entry.uuid || null, role: "attachment", type: "attachment", timestamp: entry.timestamp || null, blocks: [{ kind: "attachment", raw: entry.attachment || {} }], text: entry.attachment?.text || entry.attachment?.content || "" };
  if (entry.type === "system") return { uuid: entry.uuid || null, role: "system", type: "system", timestamp: entry.timestamp || null, blocks: [{ kind: "system", raw: entry }], text: `[system] ${entry.subtype || entry.level || "event"}` };
  return { uuid: entry.uuid || null, role: entry.type || "unknown", type: entry.type || "unknown", timestamp: entry.timestamp || null, blocks: [{ kind: "raw", raw: entry }], text: "" };
}

async function collectClaude(source, destination) {
  const files = await findFiles(source, new Set([".jsonl"]));
  const output = join(destination, "claude");
  await mkdir(output, { recursive: true });
  const items = [];
  let messages = 0;
  for (const file of files) {
    const lines = (await readFile(file, "utf8")).split("\n");
    const session = { title: null, summary: null, messages: [], source_file: file };
    let errors = 0;
    for (const line of lines) {
      if (!line.trim()) continue;
      try {
        const entry = JSON.parse(line);
        if (entry.type === "ai-title") session.title = entry.aiTitle || session.title;
        if (entry.type === "summary") session.summary = entry.summary || session.summary;
        const message = normalizeClaudeEntry(entry);
        if (message) session.messages.push(message);
      } catch { errors += 1; }
    }
    if (!session.messages.length && !errors) continue;
    const id = basename(file, ".jsonl");
    const doc = { source: "claude_local", session_id: id, title: session.title, summary: session.summary, source_file: file, exported_at: new Date().toISOString(), counts: { messages: session.messages.length }, parse_errors: errors, messages: session.messages };
    const out = join(output, `${id}.json`);
    await writeFile(out, JSON.stringify(doc, null, 2));
    messages += session.messages.length;
    items.push({ name: doc.title || id, file: out, messages: session.messages.length, source: file, type: "session" });
  }
  await writeFile(join(output, "_index.json"), JSON.stringify({ provider: "claude", generated_at: new Date().toISOString(), items }, null, 2));
  return { provider: "claude", filesRead: files.length, filesWritten: items.length, records: items.length, messages, output, items };
}

function codexMessages(records, sourceFile) {
  const output = [];
  const add = (record, index) => {
    if (!record || typeof record !== "object") return;
    const candidate = record.message || record.item || record.payload || record;
    const role = candidate.role || record.role || (record.type === "response.output_text" ? "assistant" : null);
    const content = candidate.content ?? candidate.text ?? candidate.output_text ?? record.text ?? record.content;
    if (role || content) {
      const normalized = normalizeContent(content ?? candidate);
      output.push({ id: record.id || `${basename(sourceFile)}-${index}`, role: role || "event", type: record.type || "message", timestamp: record.timestamp || record.created_at || null, blocks: normalized.blocks, text: normalized.text, raw: record.type && !role ? record : undefined });
    }
  };
  if (Array.isArray(records)) records.forEach(add);
  else if (Array.isArray(records?.messages)) records.messages.forEach(add);
  else if (Array.isArray(records?.items)) records.items.forEach(add);
  else add(records, 0);
  return output;
}

async function collectCodex(source, destination) {
  const files = await findFiles(source, new Set([".jsonl", ".json", ".md", ".markdown"]));
  const output = join(destination, "codex");
  await mkdir(output, { recursive: true });
  const items = [];
  let messages = 0;
  for (const file of files) {
    const raw = await readFile(file, "utf8");
    let parsed;
    if ([".jsonl"].includes(extname(file).toLowerCase())) {
      parsed = raw.split("\n").filter(Boolean).map((line) => { try { return JSON.parse(line); } catch { return { type: "unparsed", text: line }; } });
    } else if ([".json"].includes(extname(file).toLowerCase())) {
      try { parsed = JSON.parse(raw); } catch { parsed = { type: "unparsed", text: raw }; }
    } else {
      parsed = { type: "markdown", role: "document", text: raw };
    }
    const normalized = codexMessages(parsed, file);
    const name = basename(file).replace(/\.(jsonl?|markdown?)$/i, "");
    const out = join(output, `${name || "codex-export"}.json`);
    const doc = { source: "codex_local", source_file: file, exported_at: new Date().toISOString(), counts: { messages: normalized.length }, messages: normalized, raw_format: extname(file).toLowerCase() };
    await writeFile(out, JSON.stringify(doc, null, 2));
    items.push({ name, file: out, messages: normalized.length, source: file, type: "export" });
    messages += normalized.length;
  }
  await writeFile(join(output, "_index.json"), JSON.stringify({ provider: "codex", generated_at: new Date().toISOString(), items }, null, 2));
  return { provider: "codex", filesRead: files.length, filesWritten: items.length, records: items.length, messages, output, items };
}

async function githubRequest(url, token) {
  const headers = { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "chathub-local-collector" };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(url, { headers });
  if (!response.ok) {
    const message = await response.text();
    throw new Error(`GitHub HTTP ${response.status}: ${message.slice(0, 180)}`);
  }
  return response.json();
}

async function collectGithub(options) {
  const destination = expandPath(options.destinationPath);
  const output = join(destination, "github");
  await mkdir(output, { recursive: true });
  const token = String(options.token || "").trim();
  const login = String(options.login || "").trim();
  const repo = String(options.repo || "").trim();
  const since = String(options.since || "").trim();
  if (!login && !repo) throw new Error("أدخل اسم مستخدم GitHub أو repository مثل owner/name");
  const query = repo ? `type:pr repo:${repo}` : `type:pr author:${login}`;
  const created = since ? ` created:>=${since}` : "";
  const search = await githubRequest(`https://api.github.com/search/issues?q=${encodeURIComponent(query + created)}&per_page=50`, token);
  const items = [];
  for (const item of search.items || []) {
    const match = item.repository_url?.match(/repos\/([^/]+)\/([^/]+)$/);
    if (!match) continue;
    const [owner, name] = match.slice(1);
    const number = item.number;
    const [inline, reviews, conversation] = await Promise.all([
      githubRequest(`https://api.github.com/repos/${owner}/${name}/pulls/${number}/comments?per_page=100`, token),
      githubRequest(`https://api.github.com/repos/${owner}/${name}/pulls/${number}/reviews?per_page=100`, token),
      githubRequest(`https://api.github.com/repos/${owner}/${name}/issues/${number}/comments?per_page=100`, token)
    ]);
    const comments = [
      ...(reviews || []).filter((r) => r.body || r.state !== "COMMENTED").map((r) => ({ kind: "review_summary", reviewer: r.user?.login || "unknown", state: r.state, body: r.body || "", url: r.html_url, submitted_at: r.submitted_at })),
      ...(inline || []).map((c) => ({ kind: "inline_review_comment", reviewer: c.user?.login || "unknown", file: c.path || "", line: c.line || c.original_line || null, code_context: c.diff_hunk || "", body: c.body || "", url: c.html_url, created_at: c.created_at })),
      ...(conversation || []).map((c) => ({ kind: "pr_conversation_comment", reviewer: c.user?.login || "unknown", body: c.body || "", url: c.html_url, created_at: c.created_at }))
    ];
    const doc = { repo: `${owner}/${name}`, pr_number: number, title: item.title, url: item.html_url, state: item.state, author: item.user?.login, created_at: item.created_at, updated_at: item.updated_at, exported_at: new Date().toISOString(), counts: { comments: comments.length }, reviewers: [...new Set(comments.map((c) => c.reviewer))], comments };
    const base = `${owner}_${name}__pr${number}`;
    await writeFile(join(output, `${base}.json`), JSON.stringify(doc, null, 2));
    await writeFile(join(output, `${base}.md`), githubMarkdown(doc));
    items.push({ name: `${doc.repo} #${number}`, file: join(output, `${base}.json`), messages: comments.length, source: doc.url, type: "pull_request", state: doc.state });
  }
  await writeFile(join(output, "README.md"), `# GitHub export\n\n${items.map((x) => `- ${x.name} — ${x.messages} comments`).join("\n")}\n`);
  return { provider: "github", filesRead: search.items?.length || 0, filesWritten: items.length * 2 + 1, records: items.length, messages: items.reduce((sum, x) => sum + x.messages, 0), output, items, rateLimit: search.total_count };
}

function githubMarkdown(doc) {
  const lines = [`# ${doc.repo} #${doc.pr_number} — ${doc.title}`, "", `- **State:** ${doc.state}`, `- **URL:** ${doc.url}`, `- **Comments:** ${doc.comments.length}`, "", "---", ""];
  for (const comment of doc.comments) {
    lines.push(`## ${comment.kind} — ${comment.reviewer}`);
    if (comment.file) lines.push(`**${comment.file}${comment.line ? `:${comment.line}` : ""}**`);
    if (comment.code_context) lines.push(`\n\`\`\`diff\n${comment.code_context}\n\`\`\``);
    lines.push(comment.body || "", "");
  }
  return lines.join("\n");
}

async function collect(payload) {
  const provider = String(payload.provider || "");
  if (provider === "github") return collectGithub(payload);
  const source = expandPath(payload.sourcePath);
  const destination = expandPath(payload.destinationPath);
  if (!source || !destination) throw new Error("أدخل مسار المصدر ومسار الوجهة");
  const info = await existsInfo(source);
  if (!info.exists) throw new Error(info.error || "مسار المصدر غير موجود");
  await mkdir(destination, { recursive: true });
  if (provider === "claude") return collectClaude(source, destination);
  if (provider === "codex") return collectCodex(source, destination);
  throw new Error("مصدر غير معروف");
}

async function serveStatic(req, res) {
  const pathname = new URL(req.url, "http://localhost").pathname;
  const relative = pathname === "/" ? "index.html" : pathname.replace(/^\//, "");
  const file = resolve(PUBLIC, relative);
  if (!file.startsWith(PUBLIC)) return text(res, 403, "Forbidden");
  try {
    const data = await readFile(file);
    const type = extname(file) === ".html" ? "text/html; charset=utf-8" : extname(file) === ".css" ? "text/css; charset=utf-8" : extname(file) === ".js" ? "text/javascript; charset=utf-8" : extname(file) === ".json" ? "application/json; charset=utf-8" : "application/octet-stream";
    return text(res, 200, data, type);
  } catch { return text(res, 404, "Not found"); }
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    if (req.method === "GET" && url.pathname === "/api/health") return json(res, 200, { ok: true, service: "chathub", port: PORT });
    if (req.method === "POST" && url.pathname === "/api/inspect-path") return json(res, 200, await existsInfo((await body(req)).path));
    if (req.method === "POST" && url.pathname === "/api/collect") return json(res, 200, { ok: true, ...(await collect(await body(req))) });
    if (req.method === "GET") return serveStatic(req, res);
    return json(res, 404, { ok: false, error: "Not found" });
  } catch (error) {
    return json(res, 400, { ok: false, error: error?.message || "حدث خطأ غير متوقع" });
  }
});

server.listen(PORT, "0.0.0.0", () => console.log(`ChatHub listening on http://0.0.0.0:${PORT}`));
