---
name: design-patterns
description: Apply proven object and architecture patterns only when they remove a real duplication or variation problem. Use when choosing Strategy, Factory, Adapter, Observer, Repository, and similar — never as decoration.
license: MIT
metadata:
  author: Youssef Ashraf
  version: "1.0.0"
  category: Programming
---

# Design Patterns

## When to load

Multiple variants of the same behavior, an awkward dependency, or a request to “use a pattern.”

## Golden rules

**If you are not sure — ask. Do not invent.** Never present an assumption as a fact.

- A pattern is a solution to a problem you have now. No pattern tourism.
- Prefer the patterns the codebase already uses (Repository, Strategy, Adapter, etc.).
- Do not introduce interfaces/abstract factories for a single implementation without asking.
- Name the problem first (“we have three payment providers with the same steps”), then the pattern.

## Workflow

1. State the variation or coupling problem in one sentence.
2. Show how the current code handles it (or fails to).
3. Pick the smallest existing pattern in this repo that fits.
4. Implement without extra ceremony (no unused generic layers).

## Deliverable

Problem → chosen pattern → why not the alternatives → code in the existing style.

## References

- Read `../references/design-patterns-decision.md` and fill it. Do not skip the checklist.


## Merged guidance (formerly `design-patterns-selection`)


### Pick by problem, not by name
| Problem | Pattern |
|---|---|
| Many `if/else` choosing behavior | **Strategy** |
| Create objects without hard-coding classes | **Factory / Abstract Factory** |
| Complex construction with many options | **Builder** |
| Incompatible interfaces / wrap 3rd-party SDK | **Adapter** |
| Add behavior dynamically (logging, caching, auth) | **Decorator / Middleware** |
| Notify many listeners of changes | **Observer / Pub-Sub** |
| Simplify a complex subsystem | **Facade** |
| Undo/queue/log operations | **Command** |
| State-dependent behavior | **State** |
| Abstract data access | **Repository** |
| Separate reads and writes at scale | **CQRS** |
| Shared steps with varying details | **Template Method** |

### Guidance
- Prefer composition and simple functions/closures; in many languages Strategy = pass a function.
- Use patterns to solve an existing pain, not preemptively.
- **Singleton** is usually a global in disguise; prefer DI with a single instance.
- Name patterns in code/docs so teammates recognize intent.

### Example (Strategy, TypeScript)
```ts
interface Discount { apply(total: number): number }
const regular: Discount = { apply: t => t };
const vip: Discount = { apply: t => t * 0.9 };
const checkout = (total: number, d: Discount) => d.apply(total);
```

### Output
State the problem, chosen pattern with reason, alternatives rejected, and a minimal code example in the user's language.
