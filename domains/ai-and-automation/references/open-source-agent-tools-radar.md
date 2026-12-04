---
description: Radar of open-source AI-agent and productivity tools surfaced by the DevPik YouTube channel — what each solves and when to suggest it. Verify stars/claims before recommending.
source: DevPik YouTube channel (UCYEemrDNdDq2lHAf6_mNBYQ) — short "one open-source tool explained" videos, Nov–Dec 2026
---

# Open-Source Agent Tools Radar

Format of the channel: one free/open-source tool per short video, linking to a write-up at `devpik.com/open-source/<slug>`. Lessons distilled:

## Agent workflow
| Tool | Solves | Suggest when |
|---|---|---|
| **Context Mode** | Tool output bloating the agent's context (and cost) | Long sessions, big command/file outputs |
| **Orca** (git worktrees) | Run several coding agents on the same task in parallel worktrees, keep the best | Exploratory or risky changes; compare approaches (see `using-git-worktrees.md`) |
| **gstack** | Slash-command "roles" setup (CEO review, investigate, retro) for Claude Code | Structuring review/planning rituals |
| **CLI-Anything** | Gives agents CLI access to desktop apps | Automating apps that lack an API |
| **OpenCode** | Free, open-source terminal coding agent | Budget or model-agnostic agent needs (see `ai-coding-tools.md`) |
| **HyperFrames** | Agents producing videos (works with Claude Code) | Programmatic marketing/explainer videos |
| **Scientific Agent Skills** | Research-style skills for agents | Data analysis / literature tasks |

## Local AI & media
- **ComfyUI** — node-based image/video generation on your own GPU, offline; replaces paid monthly tools.
- **Cap** — open-source Loom alternative for screen recording.
- **ScreenToGif** — record any screen region to GIF (prefer MP4 for the web; see `web-interface-guidelines.md`).

## Windows productivity
TranslucentTB (transparent taskbar) · QuickLook (macOS-style spacebar preview) · Heroic Games Launcher (Epic/GOG/Amazon in one launcher).

## Lessons for agents
1. Before writing a custom tool, check whether a maintained open-source one exists.
2. Context is a budget: trim tool output, summarize logs, use worktrees for parallel attempts.
3. Prefer local/offline tools for private data.
4. Video-description claims (stars, "free forever") are marketing — verify on the repo before recommending.
