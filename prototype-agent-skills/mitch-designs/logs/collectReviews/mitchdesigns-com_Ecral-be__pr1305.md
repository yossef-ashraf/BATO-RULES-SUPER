# mitchdesigns-com/Ecral-be #1305 — Fix authorization issues and improve validation and booking logic

- **الحالة:** open
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/1305
- **اتعمل:** 2026-06-21T11:09:37Z · **آخر تحديث:** 2026-06-29T15:22:59Z
- **الكومنتات:** 1 ملخّص مراجعة، 7 على الكود، 2 في المحادثة
- **المراجعين:** nadermohamed1998, qodo-code-review[bot], yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-06-29T09:49:04Z

## كومنتات على الكود

### `Modules/Booking/app/Http/Services/Admin/MapService.php`:1 — nadermohamed1998 · 2026-06-29T09:34:41Z
**nadermohamed1998:** Using the Latitude and Longitude as he cache key is not the best choice, it could be different for the same place.
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1305#discussion_r3490678092</sub>

### `Modules/Booking/app/Http/Services/Site/LimousineBookingService.php`:108 — nadermohamed1998 · 2026-06-29T09:42:38Z
```diff
@@ -104,6 +104,21 @@ public function create($request)
 
             $calculatedData = $this->limousineCalculatorService->calculate($request, $distance);
 
+            $clientTotal = (float) ($paymentAndNotes['total_amount'] ?? 0);
+            if (abs($clientTotal - (float) $calculatedData['total_amount']) > 0.01) {
```
**nadermohamed1998:** Recommended to simplify the code and use the !== operator directly
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1305#discussion_r3490727308</sub>

### `Modules/Booking/app/Http/Services/Site/LimousineBookingService.php`:112 — nadermohamed1998 · 2026-06-29T09:44:51Z
```diff
@@ -104,6 +104,21 @@ public function create($request)
 
             $calculatedData = $this->limousineCalculatorService->calculate($request, $distance);
 
+            $clientTotal = (float) ($paymentAndNotes['total_amount'] ?? 0);
+            if (abs($clientTotal - (float) $calculatedData['total_amount']) > 0.01) {
+                return ['data' => null, 'error' => true, 'message' => __('Booking::LimousineBooking.total_amount_mismatch')];
+            }
+            $paidAmount = (float) ($paymentAndNotes['paid_amount'] ?? 0);
+            $serverTotal = (float) $calculatedData['total_amount'];
```
**nadermohamed1998:** Bad naming convention
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1305#discussion_r3490741207</sub>

### `Modules/Booking/app/Http/Services/Site/LimousineBookingService.php`:107 — nadermohamed1998 · 2026-06-29T09:45:34Z
```diff
@@ -104,6 +104,21 @@ public function create($request)
 
             $calculatedData = $this->limousineCalculatorService->calculate($request, $distance);
 
+            $clientTotal = (float) ($paymentAndNotes['total_amount'] ?? 0);
```
**nadermohamed1998:** Setting a default value for variables that MUST has values could lead into a disaster
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1305#discussion_r3490746457</sub>

### `Modules/Booking/app/Http/Services/Site/LimousineBookingService.php`:113 — nadermohamed1998 · 2026-06-29T09:47:45Z
```diff
@@ -104,6 +104,21 @@ public function create($request)
 
             $calculatedData = $this->limousineCalculatorService->calculate($request, $distance);
 
+            $clientTotal = (float) ($paymentAndNotes['total_amount'] ?? 0);
+            if (abs($clientTotal - (float) $calculatedData['total_amount']) > 0.01) {
+                return ['data' => null, 'error' => true, 'message' => __('Booking::LimousineBooking.total_amount_mismatch')];
+            }
+            $paidAmount = (float) ($paymentAndNotes['paid_amount'] ?? 0);
+            $serverTotal = (float) $calculatedData['total_amount'];
+            $computedPaymentStatus = $paidAmount <= 0
```
**nadermohamed1998:** Need to re-check this logic and make sure that it's suitable with the available conditions in the website. (not to handle conditions that should not happen like $paidAmount <= 0)
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1305#discussion_r3490762420</sub>

### `Modules/Booking/app/Http/Services/Site/LimousineBookingService.php`:224 — nadermohamed1998 · 2026-06-29T09:48:28Z
```diff
@@ -204,6 +219,12 @@ public function update($id, $request)
             $oldPaymentStatus = $booking->payment_status;
             $oldTotalAmount = $booking->total_amount;
             $calculatedDataForUpdateBooking = $this->limousineCalculatorService->calculate($request, $distance);
+
+            $clientTotal = (float) ($paymentAndNotes['total_amount'] ?? 0);
+            if (abs($clientTotal - (float) $calculatedDataForUpdateBooking['total_amount']) > 0.01) {
```
**nadermohamed1998:** Recommended to simplify the code and use the !== operator directly
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1305#discussion_r3490767549</sub>

### `Modules/Booking/app/Http/Services/Site/RentalBookingService.php`:1 — nadermohamed1998 · 2026-06-29T09:48:49Z
**nadermohamed1998:** Same comments in the Limo Class
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1305#discussion_r3490770124</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-06-21T11:09:41Z
### Qodo reviews are paused for this user.

Troubleshooting steps vary by plan [Learn more →](https://docs.qodo.ai/subscription-plans#what-you%E2%80%99ll-see-when-reviews-are-paused)


**On a Teams plan?**
Reviews resume once this user has a paid seat *and* their Git account is linked in Qodo.
[Link Git account →](https://docs.qodo.ai/subscription-plans#linking-a-git-account)

**Using GitHub Enterprise Server, GitLab Self-Managed, or Bitbucket Data Center?**
These require an Enterprise plan - Contact us
[Contact us →](https://docs.qodo.ai/qodo-support#support)

### yossef-ashraf-MD · 2026-06-29T15:22:59Z
@nadermohamed1998 Done
