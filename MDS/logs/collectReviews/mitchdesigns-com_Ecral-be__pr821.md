# mitchdesigns-com/Ecral-be #821 — feat: add site-side rental and limousine booking requests and services.

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/821
- **اتعمل:** 2026-01-21T10:08:21Z · **آخر تحديث:** 2026-01-22T09:38:54Z
- **الكومنتات:** 2 ملخّص مراجعة، 4 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-01-21T10:55:12Z

### nadermohamed1998 — `COMMENTED` · 2026-01-21T14:22:57Z
You removed the validation from the service and just created a new function then called it without adding the needed login!
Please elaborate.

## كومنتات على الكود

### `Modules/Booking/app/Http/Services/Site/LimousineBookingService.php`:391 — nadermohamed1998 · 2026-01-21T10:54:26Z
```diff
@@ -386,18 +386,20 @@ public function create($request)
             $paymentMethod = $this->paymentMethodRepository->findById($paymentAndNotes['payment_method_id']);
             $customer = $booking->customer;
             if ($paymentMethod->code == 'wallet') {
-                if ($customer->wallet < $calculatedData['total_amount']) {
+                $amountToDeduct = (float) ($paymentAndNotes['paid_amount'] ?? $calculatedData['total_amount']);
+                $paymentStatus = $paymentAndNotes['payment_status'];
+                if ($customer->wallet < $amountToDeduct) {
```
**nadermohamed1998:** Better to make the validation in the formRequest only
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/821#discussion_r2712032475</sub>

### `Modules/Booking/app/Http/Services/Site/RentalBookingService.php`:243 — nadermohamed1998 · 2026-01-21T10:55:04Z
```diff
@@ -238,19 +238,21 @@ public function create($data)
             $currencyCode = $defaultCurrency ? $defaultCurrency->code : 'EGP'; // TODO: get the currency from the front-end
 
             if ($paymentMethod->code == 'wallet') {
-                if ($customer->wallet < $booking->total_amount) {
+                $amountToDeduct = (float) ($paymentAndNotes['amount_paid'] ?? $booking->total_amount);
+                $paymentStatus = $paymentAndNotes['payment_status'];
+                if ($customer->wallet < $amountToDeduct) {
```
**nadermohamed1998:** Better to make the validation in the formRequest only
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/821#discussion_r2712035341</sub>

### `Modules/Booking/app/Http/Services/Site/LimousineBookingService.php`:391 — yossef-ashraf-MD · 2026-01-21T10:56:31Z
```diff
@@ -386,18 +386,20 @@ public function create($request)
             $paymentMethod = $this->paymentMethodRepository->findById($paymentAndNotes['payment_method_id']);
             $customer = $booking->customer;
             if ($paymentMethod->code == 'wallet') {
-                if ($customer->wallet < $calculatedData['total_amount']) {
+                $amountToDeduct = (float) ($paymentAndNotes['paid_amount'] ?? $calculatedData['total_amount']);
+                $paymentStatus = $paymentAndNotes['payment_status'];
+                if ($customer->wallet < $amountToDeduct) {
```
**yossef-ashraf-MD:** On it
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/821#discussion_r2712042381</sub>

### `Modules/Booking/app/Http/Services/Site/RentalBookingService.php`:243 — yossef-ashraf-MD · 2026-01-21T10:56:39Z
```diff
@@ -238,19 +238,21 @@ public function create($data)
             $currencyCode = $defaultCurrency ? $defaultCurrency->code : 'EGP'; // TODO: get the currency from the front-end
 
             if ($paymentMethod->code == 'wallet') {
-                if ($customer->wallet < $booking->total_amount) {
+                $amountToDeduct = (float) ($paymentAndNotes['amount_paid'] ?? $booking->total_amount);
+                $paymentStatus = $paymentAndNotes['payment_status'];
+                if ($customer->wallet < $amountToDeduct) {
```
**yossef-ashraf-MD:** On it
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/821#discussion_r2712042925</sub>
