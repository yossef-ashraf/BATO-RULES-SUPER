---
name: SKILLS-delegate
description: Hand one task to a different model's CLI — Codex, OpenCode, Claude Code, Cursor, Gemini, or Aider — headlessly, then capture and summarize its answer. Use when the user explicitly names a target ("delegate this to codex", "get a second opinion from gemini", "have aider make this change"). Build a non-interactive invocation, confirm the exact command, execute it (read-only by default; edit mode only on request), and report the result. Not a router — the user must name the target; it never picks or substitutes a model.
license: MIT
metadata:
  author: Ezzat Malak
  vendored_by: Youssef Ashraf
  version: "1.0.0"
  category: Tooling
  note: self-contained — the original skill's helper scripts (detect-clis.sh, delegate.sh) are not bundled; build the invocation manually from the adapter matrix below.
---

# SKILLS-delegate

Delegate a single task to a **named** model CLI, run it **headlessly**, and bring the result
back. This skill is an **explicit dispatcher** — the user names the target; it never routes,
guesses, or substitutes a model. It **defaults to read-only**, and it **always confirms the
exact command before executing**, because delegating spends the target's credits and — in edit
mode — can modify files.

## Non-negotiable output

- **Name the target or stop.** Not a router. If the user did not name a target, ask which one.
  If the named target is not installed, stop and report how to install it — do not fall back.
- **Read-only by default.** Only use edit mode when the user explicitly asked and confirmed.
  Never enable a tool's dangerous bypass flag (`danger-full-access`, `--dangerously-*`).
- **Confirm before executing.** Show the resolved command, the mode, the model, the working
  directory, and that it spends the target's credits — then get explicit confirmation.
- **Warn on self-delegation.** Delegating to the CLI you are already running in spawns a fresh
  nested session (extra cost, loop risk). Call it out and confirm; never chain it.
- **Never put secrets in the prompt.** It is sent verbatim to a third-party CLI on its own billing.
- **Report faithfully.** State the target, model, mode, exit code, and whether output was
  truncated by a timeout. Do not claim success on a non-zero exit. After an edit-mode run, tell
  the user to review the working tree.

## Phase 0: Resolve inputs

Determine these first, then echo them back:

1. **Target** (required, explicit): one of `codex`, `opencode`, `claude`, `cursor`, `gemini`,
   `aider`. If missing, ask — do not guess.
2. **Prompt**: the task to delegate. For multi-line prompts with backticks/quotes/`$`, pass it
   via stdin and a quoted heredoc.
3. **Model** (optional): pass through to the target.
4. **Mode** (default **read-only**): `edit` only when the user explicitly wants file changes.
5. **Timeout** (default 600s; `0` disables), **JSON output** (only if structured output is
   wanted), **working dir** (default the current directory).
6. Whether to **save** the delegate's output to a file or just summarize it in chat.

## Phase 1: Check availability

Confirm the target is installed (`command -v <tool>`), and note its resolved binary path. If
not installed, stop and give the install hint from the matrix. Do not substitute another model.

## Phase 2: Self-delegation and safety check

If the target is the same CLI you are currently running in (Claude Code → `claude`, Codex →
`codex`, OpenCode → `opencode`), warn that this spawns a fresh nested session with extra cost
and loop risk, and get explicit confirmation. If edit mode, state plainly that the run may
modify files and spend credits.

## Phase 3: Build and confirm (the gate)

Assemble the exact headless command from the matrix below. Present to the user: target, binary,
model, mode, working directory, timeout, and the command itself. **Require explicit
confirmation before executing** — especially for edit mode and self-delegation.

## Phase 4: Execute and capture

After confirmation, run the command. Capture stdout and the exit code. Bound it with the
target's own timeout flag. On failure or timeout, report the error and any partial output — do
not silently retry.

A real delegation often runs for **minutes**. If the host shell has a short foreground timeout
(e.g. an agent Bash tool capping at ~120s), run it in the **background** and poll for
completion.

## Phase 5: Summarize back

Present a concise summary: which target and model ran, the mode, the exit status and duration,
then the delegate's final answer (and the raw output or a saved-file path if asked). Note
explicitly if output was truncated by a timeout. If the run was in edit mode, remind the user
to review the working tree (`git status` / `git diff`) — this skill does not review or apply
the delegate's changes.

---

# Adapter matrix

Per-tool details to build a **headless, non-interactive** invocation. Flag names were verified
against each tool's live `--help`.

| Target | Headless entry | `--model` syntax | Structured output | Read-only mode | Edit / auto-approve | Prompt channel |
|---|---|---|---|---|---|---|
| **codex** | `codex exec` | `-m MODEL` | `--json` (event stream) or `--output-last-message FILE` (final only) | `-s read-only` | `-s workspace-write` | positional arg |
| **opencode** | `opencode run` | `-m provider/model` | `--format json` | default (no `--auto`) | `--auto` | positional arg |
| **claude** | `claude -p` | `--model MODEL` | `--output-format json` (final = `.result`) | `--permission-mode plan` | `--permission-mode acceptEdits` | positional arg |
| **cursor** | `cursor-agent -p` | `--model MODEL` | `--output-format json` (final = `.result`) | `--mode ask` | `-f` / `--force` | positional arg |
| **gemini** | `gemini -p` | `-m MODEL` | (text only) | default | (not wired) | value of `-p` |
| **aider** | `aider --message` | `--model MODEL` | (text only) | `--dry-run` | `--no-auto-commits` | value of `--message` |

Read-only maps to each tool's non-writing mode; edit maps to its **least-dangerous**
auto-approving mode. Never emit a tool's nuclear bypass flag (`codex -s danger-full-access`,
`codex --dangerously-bypass-approvals-and-sandbox`, `claude --dangerously-skip-permissions`).
"Edit" still cannot prompt mid-run — a step needing an approval the auto mode does not grant may
be skipped by the target. Review the working tree after an edit-mode run.

## Binary resolution

Resolve each target in order: an explicit env override (`DELEGATE_<TOOL>_BIN`), then `PATH`
(`command -v`), then known install locations.

### codex is the off-PATH gotcha
On macOS `codex` usually is **not on `PATH`** — it ships inside the ChatGPT desktop app:
- `/Applications/ChatGPT.app/Contents/Resources/codex`
- `$HOME/Applications/ChatGPT.app/Contents/Resources/codex`
- `$HOME/.codex/bin/codex`

Bundled alpha build; its path/version can change on app updates. Pass `--skip-git-repo-check`
so codex runs outside a git repo, and `-C <cwd>` to set its working directory.

### gemini may be absent
Frequently not installed. When unavailable, **stop with an install hint** — never silently
substitute. Install: `npm i -g @google/gemini-cli`.

### aider commits to git by default
Aider is **edit-first** and by default **auto-commits to git**. Map the modes:
- **read-only** → `--dry-run` — reasons about the change but writes nothing.
- **edit** → `--no-auto-commits` — edits the **working tree** but creates no commits.

Add `--yes-always` (non-interactive) and `--no-pretty` (cleaner output). No JSON output. Needs
a model + API key for its provider (`OPENAI_API_KEY` / `ANTHROPIC_API_KEY` or `~/.aider.conf.yml`).
To keep it non-invasive: `--no-gitignore`, redirect history files to a temp dir, and remove the
`.aider.tags.cache.*` repo-map cache only if your run created it.

## Output capture

Prefer **text** output; only use JSON when you want structured events.

- **codex** — text: capture the clean final answer via `--output-last-message` (a temp file);
  JSON: the raw JSONL event stream.
- **claude / cursor** — text: stdout is the final answer; JSON: one object whose final text is `.result`.
- **opencode** — text: human-readable transcript; JSON: verbose raw event stream.
- **gemini** — text on stdout.

## Timeouts

Default 600s; `0` disables. Enforce with `timeout`/`gtimeout` when present (neither is installed
by default on macOS), otherwise a manual watchdog (`SIGTERM`, 5s grace, then `SIGKILL`).
Normalize a timed-out run to exit 124. Preserve partial output printed before the deadline.

## Listing models

- **opencode** → `opencode models`
- **cursor** → `cursor-agent --list-models`
- **claude** → fixed set (opus / sonnet / haiku and dated aliases)
- **codex** → no list command; choose with `-m` or see `~/.codex/config.toml`
- **gemini** → `gemini --list-models` when available
- **aider** → `aider --list-models ""` (pass a substring to filter)

## Cost, auth, and self-delegation

- **Credits.** Each delegation runs on the target's **own auth and billing**. A missing login
  surfaces as the target's own error. OpenCode exposes several `*-free` models for zero-cost checks.
- **Secrets.** The prompt is sent verbatim to a third-party CLI. Never put secrets in it.
- **Self-delegation.** Delegating `--to claude` from inside Claude Code (or `codex` from Codex,
  `opencode` from OpenCode) spawns a **fresh nested session** — extra cost and loop risk.
  Confirm before doing it, and never chain self-delegations.
