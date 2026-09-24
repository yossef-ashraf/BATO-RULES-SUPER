#!/usr/bin/env node
// renderChats.mjs — يحوّل ملفات JSON بتاعة collectChats/ لنسخ Markdown سهلة القراءة:
//   كل جلسة تبقى ملف .md فيه: إنت (👤) قلت إيه، وكلود (🤖) رد بإيه.
//   استدعاءات الأدوات ونتايجها بتتلخّص في سطر، والتفكير بيتشال.
//
// التشغيل:
//   node renderChats.mjs                → يحوّل كل الجلسات في ./collectChats إلى ./transcripts
//   node renderChats.mjs --full         → يسيب نص استدعاءات الأدوات ونتايجها كاملة
//   IN=path OUT=path node renderChats.mjs

import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join, basename } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const IN_DIR = process.env.IN || join(SCRIPT_DIR, "collectChats");
const OUT_DIR = process.env.OUT || join(SCRIPT_DIR, "transcripts");
const FULL = process.argv.includes("--full");

function truncate(s, n) {
  s = String(s ?? "");
  return s.length > n ? s.slice(0, n) + `\n… [مقصوص، ${s.length - n} حرف إضافي]` : s;
}

function renderMessage(m) {
  const out = [];

  if (m.role === "user") {
    const texts = m.blocks.filter((b) => b.kind === "text").map((b) => b.text.trim()).filter(Boolean);
    const toolResults = m.blocks.filter((b) => b.kind === "tool_result");
    const images = m.blocks.filter((b) => b.kind === "image");

    if (texts.length) {
      out.push(`## 👤 إنت`);
      out.push(texts.join("\n\n"));
      if (images.length) out.push(`_(+ ${images.length} صورة مرفقة)_`);
    } else if (toolResults.length) {
      for (const r of toolResults) {
        const body = FULL ? r.text : truncate(r.text, 500);
        out.push(`<sub>↳ نتيجة أداة${r.is_error ? " (خطأ)" : ""}:</sub>\n\n\`\`\`\n${body}\n\`\`\``);
      }
    } else if (images.length) {
      out.push(`## 👤 إنت`);
      out.push(`_(${images.length} صورة)_`);
    }
    return out.join("\n\n");
  }

  if (m.role === "assistant") {
    const parts = [];
    for (const b of m.blocks) {
      if (b.kind === "text" && b.text.trim()) {
        parts.push(b.text.trim());
      } else if (b.kind === "tool_use") {
        const input = FULL ? JSON.stringify(b.input, null, 2) : truncate(JSON.stringify(b.input), 300);
        parts.push(`<sub>🔧 ${b.name}</sub>\n\n\`\`\`json\n${input}\n\`\`\``);
      }
      // thinking بيتشال
    }
    if (!parts.length) return "";
    return `## 🤖 كلود\n\n${parts.join("\n\n")}`;
  }

  if (m.role === "system") {
    return `<sub>⚙️ ${m.text}</sub>`;
  }

  return "";
}

async function main() {
  let files;
  try {
    files = (await readdir(IN_DIR)).filter((f) => f.endsWith(".json") && f !== "_index.json");
  } catch {
    console.log(`❌ مفيش مجلد ${IN_DIR} — شغّل collectChats.mjs الأول`);
    process.exit(1);
  }

  await mkdir(OUT_DIR, { recursive: true });
  const index = [];

  for (const f of files) {
    const d = JSON.parse(await readFile(join(IN_DIR, f), "utf-8"));
    const lines = [];

    lines.push(`# ${d.title || d.session_id}`);
    lines.push("");
    lines.push(`- **المشروع:** ${d.project}`);
    lines.push(`- **الجلسة:** \`${d.session_id}\``);
    if (d.first_timestamp) lines.push(`- **من:** ${d.first_timestamp} → ${d.last_timestamp}`);
    lines.push(`- **الرسائل:** ${d.counts.messages}`);
    if (d.summary) lines.push(`- **ملخّص:** ${d.summary}`);
    lines.push("");
    lines.push("---");
    lines.push("");

    for (const m of d.messages) {
      const rendered = renderMessage(m);
      if (rendered) {
        lines.push(rendered);
        lines.push("");
      }
    }

    const outName = f.replace(/\.json$/, ".md");
    await writeFile(join(OUT_DIR, outName), lines.join("\n"), "utf-8");
    index.push(`- [${d.title || d.session_id}](${outName}) — ${d.project}, ${d.counts.messages} رسالة`);
    console.log(`  ✅ ${outName}`);
  }

  index.sort();
  await writeFile(
    join(OUT_DIR, "README.md"),
    `# كل الشاتات (${files.length} جلسة)\n\n${index.join("\n")}\n`,
    "utf-8"
  );

  console.log(`\n✨ خلص. ${files.length} جلسة → ${OUT_DIR}`);
  console.log(`   الفهرس: ${join(OUT_DIR, "README.md")}`);
}

main().catch((e) => {
  console.error("❌", e.stack || e.message);
  process.exit(1);
});
