---
name: bug-memory-resource-leaks
description: Prevent, detect, and test memory leaks and resource leaks (unclosed files, DB connections, sockets, event listeners, timers, goroutines). Use when the app's memory keeps growing, the server slows over time, "too many open files/connections" appears, or after long-running sessions crash.
---

# Common Bug #4: Memory & Resource Leaks

## Typical causes
- Unclosed DB connections, file handles, streams, HTTP clients.
- Event listeners/subscriptions/intervals never removed (React effects, DOM, RxJS).
- Unbounded caches/maps/lists/queues and global singletons holding references.
- Closures capturing large objects; detached DOM nodes.
- Goroutines/threads/promises that never finish; missing timeouts.

## Prevention
- Use scoped cleanup: `try/finally`, `with` (Python), `using` (C#), try-with-resources (Java), `defer` (Go).
- Pool and reuse connections with limits; always release in `finally`.
- React/JS: return cleanup from `useEffect`; `removeEventListener`; `clearInterval`; unsubscribe; `AbortController` for fetch.
- Bound every cache: max size + TTL (LRU); `WeakMap/WeakRef` for object-keyed metadata.
- Stream large files instead of loading entirely into memory; paginate queries.
- Set timeouts and cancellation on all I/O and background tasks.

## Detection
- Monitor RSS/heap, open FDs, connection counts over time; alert on upward trends.
- Heap snapshots (Chrome DevTools, `node --inspect`, `heapdump`), Python `tracemalloc`, Java VisualVM/MAT/JFR, Go `pprof`, `valgrind`/ASan for native code.
- Compare two snapshots after repeated actions to see what grows.

## Tests
- **Soak test**: run the workload for hours and assert memory plateaus.
- Loop test: open/close a view or call an endpoint 10k times; assert listener counts, FDs, heap return to baseline.
- Unit-test cleanup: verify `close()`/`unsubscribe` is called (spy) including on exceptions.
- Set container memory limits in staging to surface leaks early.
