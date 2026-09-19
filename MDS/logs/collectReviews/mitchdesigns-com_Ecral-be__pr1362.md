# mitchdesigns-com/Ecral-be #1362 — Add status label mapping and update rejection status

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/1362
- **اتعمل:** 2026-08-04T13:49:03Z · **آخر تحديث:** 2026-08-04T14:20:46Z
- **الكومنتات:** 2 ملخّص مراجعة، 2 على الكود، 1 في المحادثة
- **المراجعين:** ezzatmakar, qodo-code-review[bot]

---

## ملخّصات المراجعات

### ezzatmakar — `CHANGES_REQUESTED` · 2026-08-04T13:59:07Z

### ezzatmakar — `APPROVED` · 2026-08-04T14:20:39Z

## كومنتات على الكود

### `Modules/Users/app/Transformers/DocumentResource.php`:22 — ezzatmakar · 2026-08-04T13:58:51Z
```diff
@@ -19,9 +19,21 @@ public function toArray(Request $request): array
             'path' => $this->path ? $this->getFileWithFullPath($this->path, 'documents/' . $this->user->first_name) : '',
             'image' => $this->getImageData($this->media_id),
             'status' => $this->status,
+            'is_verified' => $this->status === 'approved',
```
**ezzatmakar:** Use ENUM instead of current implementation.
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1362#discussion_r3713200379</sub>

### `Modules/Users/app/Transformers/DocumentResource.php`:32 — ezzatmakar · 2026-08-04T13:59:01Z
```diff
@@ -19,9 +19,21 @@ public function toArray(Request $request): array
             'path' => $this->path ? $this->getFileWithFullPath($this->path, 'documents/' . $this->user->first_name) : '',
             'image' => $this->getImageData($this->media_id),
             'status' => $this->status,
+            'is_verified' => $this->status === 'approved',
             'number' => $this->number,
             'expiry_date' => $this->expiry_date,
             'is_expired' => $this->status === 'expired',
         ];
     }
+
+    private function getStatusLabel(): string
+    {
+        return match ($this->status) {
+            'approved' => 'Approved',
```
**ezzatmakar:** Here as well
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1362#discussion_r3713201696</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-08-04T13:49:08Z
### Qodo reviews are paused for this user.

Troubleshooting steps vary by plan [Learn more →](https://docs.qodo.ai/subscription-plans#what-you%E2%80%99ll-see-when-reviews-are-paused)


**On a Teams plan?**
Reviews resume once this user has a paid seat *and* their Git account is linked in Qodo.
[Link Git account →](https://docs.qodo.ai/subscription-plans#linking-a-git-account)

**Using GitHub Enterprise Server, GitLab Self-Managed, or Bitbucket Data Center?**
These require an Enterprise plan - Contact us
[Contact us →](https://docs.qodo.ai/qodo-support#support)
