# BATO Rules Super — Claude Code Operating Instructions

Always follow the instructions in [`AGENTS.md`](./AGENTS.md) and [`skill.md`](./skill.md).

## Fast-Path Intent Routing
Before taking action, identify the task domain and read the exact skill file specified in the Fast-Path Intent Matrix inside [`AGENTS.md`](./AGENTS.md).

## Quality Gates
- Self-documenting code: zero inline comments (enforced by `node scripts/bato-lint.mjs`).
- Laravel: Strict Controller -> FormRequest -> Service -> Repository layers.
- Flutter: Strictly Bloc/Cubit; zero `setState()`.
- Push Gate: Require two explicit confirmations from the user before executing `git push`.
