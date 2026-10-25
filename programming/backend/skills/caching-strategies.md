---
name: caching-strategies
description: Design caching layers (Redis, CDN, HTTP cache, in-memory) with correct invalidation and stampede protection. Use when the user asks to speed up an API, reduce database load, use Redis/Memcached, set Cache-Control/ETag headers, or fix stale cache problems.
---

# Caching Strategies

## Decide what to cache
Cache data that is read often, expensive to compute, and tolerant of slight staleness. Don't cache per-user private data in shared caches.

## Patterns
- **Cache-aside** (default): read cache -> miss -> read DB -> write cache with TTL.
- **Write-through / write-behind**: update cache on writes (watch consistency).
- **Read-through**: cache library loads on miss.

## Layers
1. Browser/HTTP: `Cache-Control`, `ETag`, `Last-Modified`, `stale-while-revalidate`.
2. CDN for static assets and public API responses.
3. Application cache (Redis) for computed data, sessions, rate limits.
4. In-process cache for tiny hot data (beware multi-instance inconsistency).

## Invalidation (the hard part)
- Always set a **TTL** as a safety net.
- Namespaced keys with version: `product:v3:{id}`; bump version to invalidate groups.
- Delete (don't update) on write to avoid races; publish invalidation events for multi-service.

## Failure modes
- **Stampede**: use request coalescing/locks, jittered TTLs, or stale-while-revalidate.
- **Penetration** (missing keys): cache negative results briefly or use Bloom filter.
- **Avalanche**: randomize TTLs.
- Redis down? Fail open to the DB with limits; don't take the API down.

## Measure
Track hit ratio, latency, evictions, memory. A cache with low hit ratio is cost without benefit.
