# mitchdesigns-com/gobus-ksa #751 — missing-subtotal-booking-payment

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/gobus-ksa/pull/751
- **اتعمل:** 2026-01-06T16:14:36Z · **آخر تحديث:** 2026-01-13T15:19:03Z
- **الكومنتات:** 2 ملخّص مراجعة، 3 على الكود، 0 في المحادثة
- **المراجعين:** yossef-ashraf-MD, nadermohamed1998

---

## ملخّصات المراجعات

### yossef-ashraf-MD — `PENDING` · undefined

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-01-09T14:17:46Z

## كومنتات على الكود

### `Modules/Booking/app/Http/Transformers/Admin/SingleBookingResource.php`:1 — nadermohamed1998 · 2026-01-06T16:20:41Z
**nadermohamed1998:** Why is there a calculations? all this information should be stored already in the DB
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/751#discussion_r2665484217</sub>

### `Modules/Booking/app/Http/Services/Admin/BookingService.php`:505 — nadermohamed1998 · 2026-01-09T14:16:53Z
```diff
@@ -501,8 +502,10 @@ protected function calculateBookingTotalFromPrices(array $bookingData, array $tr
             'extrasTotal' => $extrasTotal,
             'extrasData' => $extrasData,
             'subTotal' => round($total, 2) - $extrasTotal,
+            'sub_total' => round($total, 2) - $extrasTotal,
```
**nadermohamed1998:** - there are 2 keys that returns the same value "subTotal" & "sub_total"
- also the sub total is a value that should be saved in the DB not recalculated every time!
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/751#discussion_r2676351793</sub>

### `Modules/Booking/app/Http/Transformers/Admin/SingleBookingResource.php`:94 — nadermohamed1998 · 2026-01-09T14:17:37Z
```diff
@@ -90,6 +90,8 @@ public function toArray($request)
                 'method' => $this->paymentMethod?->translations->where('language_id', $lang_id)->first()?->name ?? 'No Payment Method',
                 'total_amount' => $this->total_amount,
                 'final_amount' => $this->total_amount - $this->discount_amount,
+                'extras_total' => $this->extras_total,
+                'sub_total' => $this->total_amount - $this->extras_total,
```
**nadermohamed1998:** - subtotal should be saved and retrieved from the DB not recalculated every time
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/751#discussion_r2676354200</sub>
