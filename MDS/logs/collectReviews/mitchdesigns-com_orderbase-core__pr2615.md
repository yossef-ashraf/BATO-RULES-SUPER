# mitchdesigns-com/orderbase-core #2615 — Implement caching for report data and optimize API calls

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/2615
- **اتعمل:** 2026-07-15T15:22:30Z · **آخر تحديث:** 2026-07-16T07:39:25Z
- **الكومنتات:** 1 ملخّص مراجعة، 0 على الكود، 3 في المحادثة
- **المراجعين:** ezzatmakar, qodo-code-review[bot], yossef-ashraf-MD

---

## ملخّصات المراجعات

### ezzatmakar — `APPROVED` · 2026-07-16T07:39:19Z

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-07-15T15:22:34Z
### Qodo reviews are paused for this user.

Troubleshooting steps vary by plan [Learn more →](https://docs.qodo.ai/subscription-plans#what-you%E2%80%99ll-see-when-reviews-are-paused)


**On a Teams plan?**
Reviews resume once this user has a paid seat *and* their Git account is linked in Qodo.
[Link Git account →](https://docs.qodo.ai/subscription-plans#linking-a-git-account)

**Using GitHub Enterprise Server, GitLab Self-Managed, or Bitbucket Data Center?**
These require an Enterprise plan - Contact us
[Contact us →](https://docs.qodo.ai/qodo-support#support)

### ezzatmakar · 2026-07-15T15:33:25Z
Reviewed this end-to-end against the live dataset + code. **Verdict: approve with minor comments** — correct, well-structured optimization, no blocking bugs. Nice work @yossef-ashraf-MD 👏

### ✅ Verified the two riskiest assumptions hold
- **`withoutGlobalScope('country')` is correct** — `Product` registers its country global scope under the string name `'country'` (`app/Http/Traits/HasCountryScope.php`), so it's properly removed. It's also *necessary*: the product IDs are already scoped by `orders.country_id`, so re-applying the current country context could wrongly drop rows.
- **`orders.date` column exists** (WorstProductTable) and the Hijri cache-key vars (`$hijriYear` resolved, `$days`, `$startIndex`) are all in scope before the key is built.

### What's great
- Caching each aggregation (keyed by widget + country + date range) and rendering from a light `Product::whereIn($ids)` with eager-loaded `categories`/`productVariations` kills the ~70-query N+1 (per-row categories, variations, and `Media::find`).
- Render-time `->query()` closure + `$this->metrics = null` reset on `updateDates()` genuinely fixes the stale-numbers-on-filter-change bug — rows and numbers now come from one snapshot.
- The **Hijri fix** (5s timeout + 2 retries + 30-day cache, failures never cached) is the highest-impact change — it removes the unbounded external call that was hanging PHP workers.
- Edge cases handled: `when($productIds !== [], …)` guards against `FIELD(id, )` / `whereIn([])`, and `FIELD()` preserves the ranked order.

### Minor comments (non-blocking)
1. **Pair with the DB index migration.** Caching turns "every render" into "once per 10 min", but the cold-cache query is still a full ~52k-row scan (`orders` has no index on `created_at` / `status` / `user_id`). The first hit per window still pays it, and the other reports (`OrdersRevenueReport`, `NewCustomerCountReport`, …) aren't cached — ideal to land the indexes alongside this.
2. **TTL-only invalidation.** New/cancelled orders lag up to 10 min (5 for stock, 60 for media URL). Fine for admin reports — just confirm it's acceptable; there's no event-based bust.
3. **`orders.date` vs `orders.created_at`.** `WorstProductTable` filters `orders.date`; Top/Cancellations filter `orders.created_at`. Both valid, but the same date-range filter means different things across the two reports. Pre-existing — worth aligning.
4. **Cache stampede.** On expiry, concurrent report loads all run the heavy query at once (`Cache::remember` isn't locked). Low risk at admin traffic; `Cache::flexible()` (Laravel 11 SWR) would remove it if it ever matters.
5. **`HasExtraContent.php`** null-safety change is unrelated to the product report — harmless, but scope creep for this PR.
6. Nit: `cachedMediaUrl()` returning `null` for missing media isn't actually cached (`Cache::remember` treats `null` as a miss), so image-less products re-query each render. Negligible.

Happy to approve once you've eyeballed the `orders.date` vs `created_at` point (#3).

### yossef-ashraf-MD · 2026-07-15T19:44:06Z
@ezzatmakar All product reports have now been standardized to use `orders.date`.
