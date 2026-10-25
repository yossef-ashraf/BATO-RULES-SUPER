---
name: design-patterns-selection
description: Choose and implement appropriate design patterns (Factory, Strategy, Observer, Adapter, Decorator, Repository, Singleton, CQRS) and avoid pattern misuse. Use when the user asks which pattern fits a problem, wants to remove long if/else chains, decouple components, or implement GoF patterns in any language.
---

# Design Patterns Selection

## Pick by problem, not by name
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

## Guidance
- Prefer composition and simple functions/closures; in many languages Strategy = pass a function.
- Use patterns to solve an existing pain, not preemptively.
- **Singleton** is usually a global in disguise; prefer DI with a single instance.
- Name patterns in code/docs so teammates recognize intent.

## Example (Strategy, TypeScript)
```ts
interface Discount { apply(total: number): number }
const regular: Discount = { apply: t => t };
const vip: Discount = { apply: t => t * 0.9 };
const checkout = (total: number, d: Discount) => d.apply(total);
```

## Output
State the problem, chosen pattern with reason, alternatives rejected, and a minimal code example in the user's language.
