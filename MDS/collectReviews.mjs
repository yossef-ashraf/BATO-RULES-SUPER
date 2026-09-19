#!/usr/bin/env node
// collectReviews.mjs — يسحب كل كومنتات الريفيو على الـ PRs بتاعتك من GitHub،
// ويطلّع لكل PR ملف JSON كامل + ملف Markdown سهل القراءة.
//
// بيجيب 3 أنواع كومنتات (مش inline بس):
//   1. inline review comments (المعلّقة على سطر كود) + سطر الكود (diff_hunk)
//   2. ملخّص كل مراجعة (review body) + الحالة (APPROVED / CHANGES_REQUESTED …)
//   3. كومنتات المحادثة العادية على الـ PR (issue comments)
// وبيعمل pagination صح فمفيش PR بيتقصّ.
//
// ═══════════════ حط بياناتك هنا ═══════════════
const GITHUB_TOKEN = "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";
const GH_LOGIN = "yossef-ashraf-MD";
const GH_SINCE = "2024-11-01";  // الـ PRs المحدَّثة من نوفمبر 2024
// ══════════════════════════════════════════════
//
// التشغيل: node collectReviews.mjs
// الخرج: ./collectReviews — لكل PR ملف .json + .md + README.md فهرس

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = join(SCRIPT_DIR, "collectReviews");
const API = "https://api.github.com";

// ---------- طلب REST مع pagination و rate-limit ----------
async function gh(token, path, { all = false } = {}) {
  let url = path.startsWith("http") ? path : `${API}${path}`;
  const results = [];

  while (url) {
    const resp = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "claude-review-collector",
      },
    });

    const remaining = Number(resp.headers.get("x-ratelimit-remaining") ?? "999");
    if (remaining <= 2) {
      const reset = Number(resp.headers.get("x-ratelimit-reset") ?? "0") * 1000;
      const wait = Math.max(reset - Date.now(), 1000) + 1000;
      console.log(`  ⏳ وصلنا حد الـ rate limit — استنى ${Math.round(wait / 1000)} ثانية...`);
      await new Promise((r) => setTimeout(r, wait));
      continue;
    }

    if (resp.status === 401) {
      console.log("❌ التوكن غلط أو منتهي (401). اعمل توكن جديد.");
      process.exit(1);
    }
    if (!resp.ok) {
      console.log(`❌ HTTP ${resp.status} على ${url}\n${await resp.text()}`);
      process.exit(1);
    }

    const body = await resp.json();
    if (Array.isArray(body)) results.push(...body);
    else return body;

    if (!all) return results;

    // Link header للصفحة الجاية
    const link = resp.headers.get("link") || "";
    const next = link.split(",").find((s) => s.includes('rel="next"'));
    url = next ? next.match(/<([^>]+)>/)[1] : null;
  }

  return results;
}

// ---------- الرئيسي ----------
async function main() {
  const token = GITHUB_TOKEN.trim();
  const myLogin = GH_LOGIN.trim();
  const since = GH_SINCE.trim() || null;

  if (!token) {
    console.log("❌ حط التوكن في متغيّر GITHUB_TOKEN فوق الاسكربت");
    process.exit(1);
  }
  if (!myLogin) {
    console.log("❌ حط اسم يوزرك في متغيّر GH_LOGIN فوق الاسكربت");
    process.exit(1);
  }

  await mkdir(OUTPUT_DIR, { recursive: true });

  console.log(
    `🔍 بندوّر على PRs بتاعة ${myLogin}` + (since ? ` من ${since}` : "")
  );

  // 1) كل الـ PRs اللي عملها اليوزر.
  // البحث في GitHub بيرجّع أول 1000 نتيجة بس، فبنقسّم على شبابيك زمنية (شهر بشهر)
  // وكل شباك بيتقسّم لأسبوع لو عدّى الألف.
  const startDate = since ? new Date(since) : new Date("2008-01-01");
  const endDate = new Date();
  const foundMap = new Map(); // dedupe بالـ id

  async function searchWindow(fromISO, toISO) {
    const q = `type:pr author:${myLogin} created:${fromISO}..${toISO}`;
    let total = 0;
    for (let page = 1; page <= 10; page++) {
      const data = await gh(
        token,
        `/search/issues?q=${encodeURIComponent(q)}&per_page=100&page=${page}&advanced_search=true`
      );
      total = data.total_count;
      for (const it of data.items) foundMap.set(it.id, it);
      if (data.items.length < 100) break;
      if (page === 10 && total > 1000) {
        console.log(`   ⚠️ ${fromISO}..${toISO} فيه ${total} PR — بنقسّمه أسابيع`);
        return false; // محتاج تقسيم أدق
      }
    }
    return true;
  }

  const fmt = (d) => d.toISOString().slice(0, 10);
  let cur = new Date(startDate);
  while (cur < endDate) {
    const monthEnd = new Date(cur.getFullYear(), cur.getMonth() + 1, 0);
    const to = monthEnd < endDate ? monthEnd : endDate;
    const ok = await searchWindow(fmt(cur), fmt(to));
    if (!ok) {
      // قسّم الشهر أسابيع
      let w = new Date(cur);
      while (w <= to) {
        const wEnd = new Date(w);
        wEnd.setDate(wEnd.getDate() + 6);
        await searchWindow(fmt(w), fmt(wEnd < to ? wEnd : to));
        w.setDate(w.getDate() + 7);
      }
    }
    cur = new Date(cur.getFullYear(), cur.getMonth() + 1, 1);
  }

  const found = [...foundMap.values()];
  console.log(`   لقيت ${found.length} PR`);

  const index = [];
  let totalComments = 0;

  for (const item of found) {
    // repo من الـ URL: .../repos/OWNER/REPO/issues/NUM
    const mm = item.repository_url.match(/repos\/([^/]+)\/([^/]+)$/);
    const owner = mm[1];
    const repo = mm[2];
    const num = item.number;
    const slug = `${owner}/${repo}`;

    const [inlineRaw, reviewsRaw, issueRaw] = await Promise.all([
      gh(token, `/repos/${owner}/${repo}/pulls/${num}/comments?per_page=100`, { all: true }),
      gh(token, `/repos/${owner}/${repo}/pulls/${num}/reviews?per_page=100`, { all: true }),
      gh(token, `/repos/${owner}/${repo}/issues/${num}/comments?per_page=100`, { all: true }),
    ]);

    const inline = inlineRaw
      .map((c) => ({
        kind: "inline_review_comment",
        reviewer: c.user?.login ?? "unknown",
        file: c.path ?? "",
        line: c.line ?? c.original_line ?? null,
        code_context: c.diff_hunk ?? "",
        body: c.body ?? "",
        url: c.html_url,
        in_reply_to: c.in_reply_to_id ?? null,
        created_at: c.created_at,
      }));

    const reviews = reviewsRaw
      .filter((r) => (r.body && r.body.trim()) || r.state !== "COMMENTED")
      .map((r) => ({
        kind: "review_summary",
        reviewer: r.user?.login ?? "unknown",
        state: r.state, // APPROVED / CHANGES_REQUESTED / COMMENTED / DISMISSED
        body: r.body ?? "",
        url: r.html_url,
        submitted_at: r.submitted_at,
      }));

    const conversation = issueRaw
      .map((c) => ({
        kind: "pr_conversation_comment",
        reviewer: c.user?.login ?? "unknown",
        body: c.body ?? "",
        url: c.html_url,
        created_at: c.created_at,
      }));

    const all = [...reviews, ...inline, ...conversation];
    if (all.length === 0) continue;

    const doc = {
      repo: slug,
      pr_number: num,
      title: item.title,
      url: item.html_url,
      state: item.state,
      author: item.user?.login,
      created_at: item.created_at,
      updated_at: item.updated_at,
      exported_at: new Date().toISOString(),
      counts: {
        review_summaries: reviews.length,
        inline_comments: inline.length,
        conversation_comments: conversation.length,
      },
      reviewers: [...new Set(all.map((c) => c.reviewer))],
      comments: all,
    };

    const base = `${owner}_${repo}__pr${num}`;
    await writeFile(join(OUTPUT_DIR, `${base}.json`), JSON.stringify(doc, null, 2), "utf-8");
    await writeFile(join(OUTPUT_DIR, `${base}.md`), toMarkdown(doc), "utf-8");

    totalComments += all.length;
    index.push(
      `- [${slug} #${num} — ${item.title}](${base}.md) — ${all.length} كومنت من ${doc.reviewers.join(", ")}`
    );
    console.log(`  ✅ ${base}.md (${all.length} كومنت)`);
  }

  index.sort();
  await writeFile(
    join(OUTPUT_DIR, "README.md"),
    `# كومنتات الريفيو (${index.length} PR، ${totalComments} كومنت)\n\n` +
      `اليوزر: ${myLogin}\n\n${index.join("\n")}\n`,
    "utf-8"
  );

  console.log(`\n✨ خلص. ${index.length} PR و ${totalComments} كومنت → ${OUTPUT_DIR}`);
  console.log(`   الفهرس: ${join(OUTPUT_DIR, "README.md")}`);
}

function toMarkdown(d) {
  const L = [];
  L.push(`# ${d.repo} #${d.pr_number} — ${d.title}`);
  L.push("");
  L.push(`- **الحالة:** ${d.state}`);
  L.push(`- **الرابط:** ${d.url}`);
  L.push(`- **اتعمل:** ${d.created_at} · **آخر تحديث:** ${d.updated_at}`);
  L.push(
    `- **الكومنتات:** ${d.counts.review_summaries} ملخّص مراجعة، ` +
      `${d.counts.inline_comments} على الكود، ${d.counts.conversation_comments} في المحادثة`
  );
  L.push(`- **المراجعين:** ${d.reviewers.join(", ")}`);
  L.push("\n---\n");

  const summaries = d.comments.filter((c) => c.kind === "review_summary");
  const inline = d.comments.filter((c) => c.kind === "inline_review_comment");
  const conv = d.comments.filter((c) => c.kind === "pr_conversation_comment");

  if (summaries.length) {
    L.push("## ملخّصات المراجعات\n");
    for (const c of summaries) {
      L.push(`### ${c.reviewer} — \`${c.state}\` · ${c.submitted_at}`);
      if (c.body.trim()) L.push(c.body.trim());
      L.push("");
    }
  }

  if (inline.length) {
    L.push("## كومنتات على الكود\n");
    for (const c of inline) {
      L.push(`### \`${c.file}\`${c.line ? `:${c.line}` : ""} — ${c.reviewer} · ${c.created_at}`);
      if (c.code_context) {
        L.push("```diff");
        L.push(c.code_context);
        L.push("```");
      }
      L.push(`**${c.reviewer}:** ${c.body.trim()}`);
      L.push(`<sub>${c.url}</sub>`);
      L.push("");
    }
  }

  if (conv.length) {
    L.push("## كومنتات المحادثة\n");
    for (const c of conv) {
      L.push(`### ${c.reviewer} · ${c.created_at}`);
      L.push(c.body.trim());
      L.push("");
    }
  }

  return L.join("\n");
}

main().catch((e) => {
  console.error("❌", e.stack || e.message);
  process.exit(1);
});
