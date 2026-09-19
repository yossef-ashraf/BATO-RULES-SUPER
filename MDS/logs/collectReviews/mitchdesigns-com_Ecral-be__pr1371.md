# mitchdesigns-com/Ecral-be #1371 — Include booking_id in admin notification resource

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/1371
- **اتعمل:** 2026-08-09T08:29:41Z · **آخر تحديث:** 2026-08-09T08:47:36Z
- **الكومنتات:** 3 ملخّص مراجعة، 2 على الكود، 1 في المحادثة
- **المراجعين:** ezzatmakar, yossef-ashraf-MD, qodo-code-review[bot]

---

## ملخّصات المراجعات

### ezzatmakar — `APPROVED` · 2026-08-09T08:32:11Z

### ezzatmakar — `CHANGES_REQUESTED` · 2026-08-09T08:33:51Z

### ezzatmakar — `APPROVED` · 2026-08-09T08:47:31Z

## كومنتات على الكود

### `Modules/Dashboard/app/Transformers/AdminNotificationResource.php`:17 — ezzatmakar · 2026-08-09T08:33:47Z
```diff
@@ -14,6 +14,7 @@ public function toArray(Request $request): array
             'type' => $this->type,
             'title' => $this->title,
             'message' => $this->message,
+            'booking_id' => $this->data['booking_id'] ?? null,
```
**ezzatmakar:** As I understand it, the booking ID should never be null.
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1371#discussion_r3743183305</sub>

### `Modules/Dashboard/app/Transformers/AdminNotificationResource.php`:17 — yossef-ashraf-MD · 2026-08-09T08:35:11Z
```diff
@@ -14,6 +14,7 @@ public function toArray(Request $request): array
             'type' => $this->type,
             'title' => $this->title,
             'message' => $this->message,
+            'booking_id' => $this->data['booking_id'] ?? null,
```
**yossef-ashraf-MD:** yes boss , only safe check
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1371#discussion_r3743186399</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-08-09T08:29:47Z
### Qodo reviews are paused for this user.

Troubleshooting steps vary by plan [Learn more →](https://docs.qodo.ai/subscription-plans#what-you%E2%80%99ll-see-when-reviews-are-paused)


**On a Teams plan?**
Reviews resume once this user has a paid seat *and* their Git account is linked in Qodo.
[Link Git account →](https://docs.qodo.ai/subscription-plans#linking-a-git-account)

**Using GitHub Enterprise Server, GitLab Self-Managed, or Bitbucket Data Center?**
These require an Enterprise plan - Contact us
[Contact us →](https://docs.qodo.ai/qodo-support#support)
