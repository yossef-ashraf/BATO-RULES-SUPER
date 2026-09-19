# mitchdesigns-com/slae-scure-egp #263 — Implement ProductService and ProductResource for admin management

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/slae-scure-egp/pull/263
- **اتعمل:** 2026-08-24T10:05:48Z · **آخر تحديث:** 2026-08-30T08:21:25Z
- **الكومنتات:** 1 ملخّص مراجعة، 2 على الكود، 1 في المحادثة
- **المراجعين:** nadermohamed1998, qodo-code-review[bot]

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-08-26T12:24:16Z

## كومنتات على الكود

### `app/Http/Resources/Admin/AllProductsResource.php`:12 — nadermohamed1998 · 2026-08-26T12:22:57Z
```diff
@@ -0,0 +1,18 @@
+<?php
+
+namespace Modules\SaleSucre\Http\Resources\Admin;
+
+use App\Http\Resources\Admin\AllProductsResource as RootAllProductsResource;
+
+class AllProductsResource extends RootAllProductsResource
+{
+    public function toArray($request): array
+    {
+        return array_merge(parent::toArray($request), [
+            'is_recommended' => (bool) $this->is_recommended,
```
**nadermohamed1998:** This field must be in the main resource
<sub>https://github.com/mitchdesigns-com/slae-scure-egp/pull/263#discussion_r3862653489</sub>

### `app/Http/Resources/Admin/SingleProductResource.php`:1 — nadermohamed1998 · 2026-08-26T12:24:12Z
**nadermohamed1998:** These fields must be in the main resource:
is_recommended, enable_min_qty, min_qty, enable_max_qty, max_qty, all ingredient keys
<sub>https://github.com/mitchdesigns-com/slae-scure-egp/pull/263#discussion_r3862663385</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-08-24T10:05:52Z
### Qodo reviews are paused for this user.

Troubleshooting steps vary by plan [Learn more →](https://docs.qodo.ai/subscription-plans#what-you%E2%80%99ll-see-when-reviews-are-paused)


**On a Teams plan?**
Reviews resume once this user has a paid seat *and* their Git account is linked in Qodo.
[Link Git account →](https://docs.qodo.ai/subscription-plans#linking-a-git-account)

**Using GitHub Enterprise Server, GitLab Self-Managed, or Bitbucket Data Center?**
These require an Enterprise plan - Contact us
[Contact us →](https://docs.qodo.ai/qodo-support#support)
