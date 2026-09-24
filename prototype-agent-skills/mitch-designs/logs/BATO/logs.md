عاوز اعمل اسكريبت يعمل ملفات json يدخل ع كل الشات بتاعت كلود لوكل عشان انا بستخدم اكستينشن كلود ع ال ide انا عاوزه يسحب كل الشاتات بتاعتي اولا و ثانيا اديله توكن الجيت يشوف كل ال PRS كل الكومنتات اللي اتكتبت ليا من الشخص اللي بيعمل ريفو عليا و يعمل ملفات json بيها هل عندك اقتراحات لتحسين الفكره دي

الفكرة كويسة وعملية. خليني أقسّمها وأديك اقتراحات على كل جزء.

الجزء الأول: سحب شاتات كلود المحلية
كلود على الـ IDE (سواء امتداد VS Code أو Claude Code) بيخزّن الجلسات محليًا. المكان بيختلف حسب الأداة:

Claude Code: الجلسات بتتخزن في ~/.claude/projects/ كملفات .jsonl (كل سطر رسالة).
امتداد VS Code: ممكن تكون في مجلد الـ workspace storage بتاع VS Code (~/.config/Code/User/workspaceStorage/ على لينكس، أو المسار المماثل على ويندوز/ماك).
اقتراح: بدل ما تعمل ملفات JSON من الصفر، اقرأ ملفات الـ .jsonl الموجودة وحوّلها/جمّعها. ده أضمن من إنك تحاول تلقط الشاتات وهي شغالة.

الجزء الثاني: سحب PRs والكومنتات من جيت
هنا اقتراحاتي الأساسية:

1. متستخدمش الـ raw token في الكود. حطّه في environment variable أو استخدم GitHub CLI (gh) اللي بيدير التوكن لوحده. لو لازم تخزّنه، استخدم keyring/secret manager مش ملف نصّي.

2. استخدم GitHub GraphQL API بدل REST. لجلب الـ review comments على PRs، الـ GraphQL هيوفّر عليك عدد كبير من الطلبات لأنك تقدر تجيب الـ PRs + review threads + comments في query واحدة. الـ REST هيخلّيك تعمل طلب لكل PR.

3. فلتر على المُراجِع المحدد. إنت عايز الكومنتات من شخص معيّن بيعمل ريفيو عليك — فلتر بـ author.login عشان متسحبش كل الكومنتات.

اقتراحات لتحسين الفكرة عمومًا
الفكرة كأداة "تعلّم من الفيدباك" ممتازة. حاجات تخليها أقوى:

وحّد الـ schema. اعمل صيغة JSON واحدة للاتنين (شاتات + PR comments) فيها حقول زي source وtimestamp وcontext وcontent. كده الامتداد يقدر يقرأهم بنفس الطريقة.
خزّن السياق مش الكومنت بس. مع كل review comment، احفظ سطر الكود اللي اتعلّق عليه (diff_hunk) عشان الكلام يبقى مفهوم بدون رجوع للـ PR.
incremental sync. بدل ما تسحب كل حاجة كل مرة، خزّن آخر تاريخ سحبته واسحب الجديد بس (rate limits وسرعة).
rate limiting handling. GitHub بيحطّ حدود؛ اقرأ الـ X-RateLimit-Remaining header وانتظر لو قرّبت تخلص.
سؤال واحد يوجّهني: إنت بتستخدم Claude Code ولا امتداد كلود على VS Code؟ المسار وصيغة ملفات الشات بيختلفوا، وده هيحدد الجزء الأول من الاسكريبت بالظبط.

طيب اعملي اتنين اسكربيت منفصلين عرفني اشغل كل واحد ازاي

قبل ما أكتب الاسكربتين محتاج أعرف حاجتين عشان الكود يطلع مظبوط من أول مرة:

الجزء بتاع الشاتات: إنت على Claude Code (اللي بيشتغل من الترمينال) ولا امتداد كلود في VS Code؟ المسار وصيغة الملفات مختلفين تمامًا.
نظام التشغيل: لينكس / ماك / ويندوز؟
عشان مضيّعش وقتك، هكتب النسخة الأشمل دلوقتي على افتراض Claude Code + لينكس/ماك، ولو طلعت على حاجة تانية أعدّلها بسرعة. الاسكربتين بايثون عشان أسهل في التعامل مع JSON و الـ API.

الاسكربت الأول: تجميع شاتات كلود المحلية
هيقرأ ملفات .jsonl من ~/.claude/projects/ ويحوّلها لـ JSON موحّد.

python
#!/usr/bin/env python3
"""collect_chats.py — يجمّع جلسات Claude Code المحلية في ملفات JSON موحّدة."""

import json
import sys
from pathlib import Path
from datetime import datetime, timezone

# مسار جلسات Claude Code الافتراضي
CLAUDE_DIR = Path.home() / ".claude" / "projects"
OUTPUT_DIR = Path.home() / "claude_export" / "chats"


def parse_jsonl(file_path):
    """يقرأ ملف jsonl سطر سطر ويرجّع الرسائل بصيغة موحّدة."""
    messages = []
    with open(file_path, "r", encoding="utf-8") as f:
        for line_num, line in enumerate(f, 1):
            line = line.strip()
            if not line:
                continue
            try:
                entry = json.loads(line)
            except json.JSONDecodeError:
                print(f"  ⚠️  سطر تالف {line_num} في {file_path.name}، تم تخطّيه")
                continue

            msg = entry.get("message", {})
            role = msg.get("role") or entry.get("type", "unknown")

            # المحتوى ممكن يكون نص أو list من blocks
            raw = msg.get("content", entry.get("content", ""))
            if isinstance(raw, list):
                parts = []
                for block in raw:
                    if isinstance(block, dict):
                        parts.append(block.get("text", block.get("content", "")))
                    else:
                        parts.append(str(block))
                content = "\n".join(p for p in parts if p)
            else:
                content = str(raw)

            messages.append({
                "source": "claude_code",
                "session": file_path.stem,
                "role": role,
                "timestamp": entry.get("timestamp", ""),
                "content": content,
            })
    return messages


def main():
    if not CLAUDE_DIR.exists():
        print(f"❌ المسار مش موجود: {CLAUDE_DIR}")
        print("   لو إنت على امتداد VS Code المسار مختلف — قوللي أعدّله.")
        sys.exit(1)

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    jsonl_files = list(CLAUDE_DIR.rglob("*.jsonl"))

    if not jsonl_files:
        print(f"⚠️  مفيش ملفات .jsonl في {CLAUDE_DIR}")
        sys.exit(0)

    print(f"🔍 لقيت {len(jsonl_files)} جلسة")
    total = 0

    for jf in jsonl_files:
        messages = parse_jsonl(jf)
        if not messages:
            continue

        # اسم المشروع من اسم المجلد الأب
        project = jf.parent.name
        out_file = OUTPUT_DIR / f"{project}__{jf.stem}.json"

        with open(out_file, "w", encoding="utf-8") as f:
            json.dump({
                "project": project,
                "session_id": jf.stem,
                "exported_at": datetime.now(timezone.utc).isoformat(),
                "message_count": len(messages),
                "messages": messages,
            }, f, ensure_ascii=False, indent=2)

        total += len(messages)
        print(f"  ✅ {out_file.name} ({len(messages)} رسالة)")

    print(f"\n✨ خلص. {total} رسالة اتحفظت في {OUTPUT_DIR}")


if __name__ == "__main__":
    main()
تشغيله:

bash
python3 collect_chats.py
مش محتاج أي حاجة تتثبّت — كله مكتبات بايثون الأساسية. الملفات هتطلع في ~/claude_export/chats/.

الاسكربت الثاني: سحب كومنتات الريفيو من GitHub
هيجيب الـ PRs بتاعتك والـ review comments من مُراجِع محدد. بيستخدم GraphQL عشان يقلل عدد الطلبات، والتوكن من environment variable مش مكتوب في الكود.

python
#!/usr/bin/env python3
"""collect_reviews.py — يسحب كومنتات الريفيو من GitHub على PRs بتاعتك."""

import json
import os
import sys
import time
from pathlib import Path
from datetime import datetime, timezone
from urllib import request, error

OUTPUT_DIR = Path.home() / "claude_export" / "reviews"
API_URL = "https://api.github.com/graphql"

QUERY = """
query($login: String!, $cursor: String) {
  user(login: $login) {
    pullRequests(first: 20, after: $cursor,
                 orderBy: {field: UPDATED_AT, direction: DESC}) {
      pageInfo { hasNextPage endCursor }
      nodes {
        number
        title
        url
        repository { nameWithOwner }
        reviewThreads(first: 50) {
          nodes {
            comments(first: 20) {
              nodes {
                author { login }
                body
                path
                diffHunk
                createdAt
              }
            }
          }
        }
      }
    }
  }
}
"""


def gh_request(token, variables):
    payload = json.dumps({"query": QUERY, "variables": variables}).encode()
    req = request.Request(API_URL, data=payload, method="POST")
    req.add_header("Authorization", f"Bearer {token}")
    req.add_header("Content-Type", "application/json")
    req.add_header("User-Agent", "claude-review-collector")

    try:
        with request.urlopen(req) as resp:
            remaining = resp.headers.get("X-RateLimit-Remaining")
            if remaining and int(remaining) < 5:
                print("  ⏳ قربنا نخلّص الـ rate limit، ننتظر 60 ثانية...")
                time.sleep(60)
            return json.loads(resp.read())
    except error.HTTPError as e:
        print(f"❌ خطأ HTTP {e.code}: {e.read().decode()}")
        sys.exit(1)


def main():
    token = os.environ.get("GITHUB_TOKEN")
    if not token:
        print("❌ لازم تحط التوكن في متغيّر البيئة GITHUB_TOKEN")
        print('   export GITHUB_TOKEN="ghp_xxx"')
        sys.exit(1)

    my_login = os.environ.get("GH_LOGIN")
    reviewer = os.environ.get("GH_REVIEWER")  # اختياري: فلتر على مُراجِع معيّن

    if not my_login:
        print("❌ لازم تحط اسم اليوزر بتاعك في GH_LOGIN")
        print('   export GH_LOGIN="your-username"')
        sys.exit(1)

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    cursor = None
    all_prs = []

    print(f"🔍 بنسحب PRs بتاعة {my_login}"
          + (f" وكومنتات {reviewer}" if reviewer else ""))

    while True:
        data = gh_request(token, {"login": my_login, "cursor": cursor})
        if "errors" in data:
            print(f"❌ {data['errors']}")
            sys.exit(1)

        pr_data = data["data"]["user"]["pullRequests"]
        for pr in pr_data["nodes"]:
            comments = []
            for thread in pr["reviewThreads"]["nodes"]:
                for c in thread["comments"]["nodes"]:
                    author = (c.get("author") or {}).get("login", "unknown")
                    if reviewer and author != reviewer:
                        continue
                    comments.append({
                        "source": "github_review",
                        "reviewer": author,
                        "file": c.get("path", ""),
                        "code_context": c.get("diffHunk", ""),
                        "content": c.get("body", ""),
                        "timestamp": c.get("createdAt", ""),
                    })

            if comments:  # نحفظ الـ PRs اللي فيها كومنتات بس
                all_prs.append({
                    "repo": pr["repository"]["nameWithOwner"],
                    "pr_number": pr["number"],
                    "title": pr["title"],
                    "url": pr["url"],
                    "comments": comments,
                })

        if not pr_data["pageInfo"]["hasNextPage"]:
            break
        cursor = pr_data["pageInfo"]["endCursor"]

    # ملف لكل PR
    total_comments = 0
    for pr in all_prs:
        safe = pr["repo"].replace("/", "_")
        out_file = OUTPUT_DIR / f"{safe}__pr{pr['pr_number']}.json"
        with open(out_file, "w", encoding="utf-8") as f:
            json.dump({**pr, "exported_at": datetime.now(timezone.utc).isoformat()},
                      f, ensure_ascii=False, indent=2)
        total_comments += len(pr["comments"])
        print(f"  ✅ {out_file.name} ({len(pr['comments'])} كومنت)")

    print(f"\n✨ خلص. {len(all_prs)} PR و {total_comments} كومنت في {OUTPUT_DIR}")


if __name__ == "__main__":
    main()
تشغيله:

أولًا اعمل توكن من GitHub: روح Settings → Developer settings → Personal access tokens → Fine-grained tokens، وادّيله صلاحية قراءة على الـ Pull requests بس (مش أكتر من كده).

بعدين:

bash
export GITHUB_TOKEN="ghp_التوكن_بتاعك"
export GH_LOGIN="اسم_اليوزر_بتاعك"
export GH_REVIEWER="اسم_الشخص_اللي_بيراجعلك"   # اختياري — امسحه لو عايز كل الكومنتات

python3 collect_reviews.py
الملفات هتطلع في ~/claude_export/reviews/.

نقطتين مهمين:

الأول، لو إنت مش على Claude Code وإنما امتداد VS Code، الاسكربت الأول مش هيلاقي حاجة — قوللي وأنا أعدّل المسار.

الثاني، حطّيت الـ export GITHUB_TOKEN في الأمر مباشرة للتوضيح، بس الأفضل تحطّه في ملف .env أو تستخدم gh auth token لو عندك GitHub CLI متثبّت، عشان التوكن ميفضلش في history بتاع الترمينال. لو عايز أعدّل الاسكربت يقرأ من .env قوللي.

بصراحه انا عاوزها نود و بستخدم ماك

تمام، هحوّلهم Node.js. بس محتاج أأكد على نقطة واحدة في الاسكربت الأول قبل ما أكمل:

إنت بتستخدم Claude Code (اللي بيشتغل من الترمينال) ولا امتداد كلود في VS Code؟ سألت قبل كده وما وصلنيش رد. المسار مختلف:

Claude Code: الجلسات في ~/.claude/projects/ كملفات .jsonl.
امتداد VS Code: بتكون جوّه ~/Library/Application Support/Code/User/workspaceStorage/ على الماك، وبصيغة مختلفة.
هكتب النسخة على افتراض Claude Code (ده الأشيع)، والاسكربت هيقولّك بوضوح لو ملقاش الملفات عشان تعرف إنك محتاج المسار التاني.

المتطلبات
Node 18 أو أحدث (فيه fetch جاهز، فمش هنثبّت أي حاجة). تتأكد بـ:

bash
node --version
الاسكربت الأول: collectChats.mjs
javascript
#!/usr/bin/env node
// collectChats.mjs — يجمّع جلسات Claude Code المحلية في ملفات JSON موحّدة.

import { readFile, readdir, mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join, basename } from "node:path";

const CLAUDE_DIR = join(homedir(), ".claude", "projects");
const OUTPUT_DIR = join(homedir(), "claude_export", "chats");

// يدوّر على كل ملفات .jsonl بشكل تكراري
async function findJsonl(dir) {
  const out = [];
  const entries = await readdir(dir, { withFileTypes: true });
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

async function parseJsonl(filePath) {
  const text = await readFile(filePath, "utf-8");
  const messages = [];

  text.split("\n").forEach((line, i) => {
    line = line.trim();
    if (!line) return;

    let entry;
    try {
      entry = JSON.parse(line);
    } catch {
      console.log(`  ⚠️  سطر تالف ${i + 1} في ${basename(filePath)}، تم تخطّيه`);
      return;
    }

    const msg = entry.message ?? {};
    const role = msg.role ?? entry.type ?? "unknown";

    // المحتوى ممكن يكون نص أو array من blocks
    const raw = msg.content ?? entry.content ?? "";
    let content;
    if (Array.isArray(raw)) {
      content = raw
        .map((b) => (typeof b === "object" && b ? (b.text ?? b.content ?? "") : String(b)))
        .filter(Boolean)
        .join("\n");
    } else {
      content = String(raw);
    }

    messages.push({
      source: "claude_code",
      session: basename(filePath, ".jsonl"),
      role,
      timestamp: entry.timestamp ?? "",
      content,
    });
  });

  return messages;
}

async function main() {
  if (!existsSync(CLAUDE_DIR)) {
    console.log(`❌ المسار مش موجود: ${CLAUDE_DIR}`);
    console.log("   لو إنت على امتداد VS Code المسار مختلف — قوللي أعدّله.");
    process.exit(1);
  }

  await mkdir(OUTPUT_DIR, { recursive: true });
  const files = await findJsonl(CLAUDE_DIR);

  if (files.length === 0) {
    console.log(`⚠️  مفيش ملفات .jsonl في ${CLAUDE_DIR}`);
    process.exit(0);
  }

  console.log(`🔍 لقيت ${files.length} جلسة`);
  let total = 0;

  for (const jf of files) {
    const messages = await parseJsonl(jf);
    if (messages.length === 0) continue;

    const project = basename(join(jf, "..")); // اسم المجلد الأب
    const sessionId = basename(jf, ".jsonl");
    const outFile = join(OUTPUT_DIR, `${project}__${sessionId}.json`);

    await writeFile(
      outFile,
      JSON.stringify(
        {
          project,
          session_id: sessionId,
          exported_at: new Date().toISOString(),
          message_count: messages.length,
          messages,
        },
        null,
        2
      ),
      "utf-8"
    );

    total += messages.length;
    console.log(`  ✅ ${basename(outFile)} (${messages.length} رسالة)`);
  }

  console.log(`\n✨ خلص. ${total} رسالة اتحفظت في ${OUTPUT_DIR}`);
}

main().catch((e) => {
  console.error("❌", e.message);
  process.exit(1);
});
تشغيله:

bash
node collectChats.mjs
الملفات هتطلع في ~/claude_export/chats/.

الاسكربت الثاني: collectReviews.mjs
javascript
#!/usr/bin/env node
// collectReviews.mjs — يسحب كومنتات الريفيو من GitHub على PRs بتاعتك.

import { mkdir, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

const OUTPUT_DIR = join(homedir(), "claude_export", "reviews");
const API_URL = "https://api.github.com/graphql";

const QUERY = `
query($login: String!, $cursor: String) {
  user(login: $login) {
    pullRequests(first: 20, after: $cursor,
                 orderBy: {field: UPDATED_AT, direction: DESC}) {
      pageInfo { hasNextPage endCursor }
      nodes {
        number
        title
        url
        repository { nameWithOwner }
        reviewThreads(first: 50) {
          nodes {
            comments(first: 20) {
              nodes {
                author { login }
                body
                path
                diffHunk
                createdAt
              }
            }
          }
        }
      }
    }
  }
}`;

async function ghRequest(token, variables) {
  const resp = await fetch(API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "claude-review-collector",
    },
    body: JSON.stringify({ query: QUERY, variables }),
  });

  const remaining = resp.headers.get("x-ratelimit-remaining");
  if (remaining && Number(remaining) < 5) {
    console.log("  ⏳ قربنا نخلّص الـ rate limit، ننتظر 60 ثانية...");
    await new Promise((r) => setTimeout(r, 60000));
  }

  if (!resp.ok) {
    const body = await resp.text();
    console.log(`❌ خطأ HTTP ${resp.status}: ${body}`);
    process.exit(1);
  }

  return resp.json();
}

async function main() {
  const token = process.env.GITHUB_TOKEN;
  const myLogin = process.env.GH_LOGIN;
  const reviewer = process.env.GH_REVIEWER; // اختياري

  if (!token) {
    console.log("❌ لازم تحط التوكن في متغيّر البيئة GITHUB_TOKEN");
    console.log('   export GITHUB_TOKEN="ghp_xxx"');
    process.exit(1);
  }
  if (!myLogin) {
    console.log("❌ لازم تحط اسم اليوزر بتاعك في GH_LOGIN");
    console.log('   export GH_LOGIN="your-username"');
    process.exit(1);
  }

  await mkdir(OUTPUT_DIR, { recursive: true });
  let cursor = null;
  const allPrs = [];

  console.log(
    `🔍 بنسحب PRs بتاعة ${myLogin}` + (reviewer ? ` وكومنتات ${reviewer}` : "")
  );

  while (true) {
    const data = await ghRequest(token, { login: myLogin, cursor });
    if (data.errors) {
      console.log("❌", JSON.stringify(data.errors));
      process.exit(1);
    }

    const prData = data.data.user.pullRequests;
    for (const pr of prData.nodes) {
      const comments = [];
      for (const thread of pr.reviewThreads.nodes) {
        for (const c of thread.comments.nodes) {
          const author = c.author?.login ?? "unknown";
          if (reviewer && author !== reviewer) continue;
          comments.push({
            source: "github_review",
            reviewer: author,
            file: c.path ?? "",
            code_context: c.diffHunk ?? "",
            content: c.body ?? "",
            timestamp: c.createdAt ?? "",
          });
        }
      }

      if (comments.length > 0) {
        allPrs.push({
          repo: pr.repository.nameWithOwner,
          pr_number: pr.number,
          title: pr.title,
          url: pr.url,
          comments,
        });
      }
    }

    if (!prData.pageInfo.hasNextPage) break;
    cursor = prData.pageInfo.endCursor;
  }

  let totalComments = 0;
  for (const pr of allPrs) {
    const safe = pr.repo.replace("/", "_");
    const outFile = join(OUTPUT_DIR, `${safe}__pr${pr.pr_number}.json`);
    await writeFile(
      outFile,
      JSON.stringify({ ...pr, exported_at: new Date().toISOString() }, null, 2),
      "utf-8"
    );
    totalComments += pr.comments.length;
    console.log(`  ✅ ${safe}__pr${pr.pr_number}.json (${pr.comments.length} كومنت)`);
  }

  console.log(`\n✨ خلص. ${allPrs.length} PR و ${totalComments} كومنت في ${OUTPUT_DIR}`);
}

main().catch((e) => {
  console.error("❌", e.message);
  process.exit(1);
});
تشغيله:

أولًا اعمل توكن من GitHub: Settings → Developer settings → Personal access tokens → Fine-grained tokens، وادّيله صلاحية قراءة على الـ Pull requests بس.

بعدين:

bash
export GITHUB_TOKEN="ghp_التوكن_بتاعك"
export GH_LOGIN="اسم_اليوزر_بتاعك"
export GH_REVIEWER="اسم_الشخص_اللي_بيراجعلك"   # اختياري — امسحه لو عايز كل الكومنتات

node collectReviews.mjs
الملفات هتطلع في ~/claude_export/reviews/.

ملاحظتين:

الأول، لو الاسكربت الأول طلعلك "المسار مش موجود"، يبقى إنت على امتداد VS Code مش Claude Code — قوللي وأعدّله على مسار الماك بتاع VS Code.

الثاني، بخصوص التوكن، أفضل من export في الترمينال (اللي بيفضل في الـ history) إنك تستخدم GitHub CLI لو متثبّت عندك: export GITHUB_TOKEN=$(gh auth token). لو عايز الاسكربت يقرأ من ملف .env بدل متغيرات البيئة، قوللي أضيفلك السطرين.

