# mitchdesigns-com/Ecral-be #814 — booking email notifications

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/814
- **اتعمل:** 2026-01-20T14:34:29Z · **آخر تحديث:** 2026-01-26T14:12:25Z
- **الكومنتات:** 3 ملخّص مراجعة، 8 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-01-22T10:46:07Z

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-01-22T15:08:46Z
- Test the email sending
- Remove the findById function and check that it's working without this extra step or not

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-01-26T13:54:33Z

## كومنتات على الكود

### `Modules/Booking/app/Observers/LimousineBookingObserver.php`:1 — nadermohamed1998 · 2026-01-22T10:45:37Z
**nadermohamed1998:** Observers are dangerous places for heavy DB work.
Better to load relations before the observer using "with" eager-load when you create the booking (best practice)
Make sure that all the logic of the email sending into the Job
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/814#discussion_r2716337360</sub>

### `Modules/Booking/app/Observers/RentalBookingObserver.php`:1 — nadermohamed1998 · 2026-01-22T10:45:48Z
**nadermohamed1998:** Observers are dangerous places for heavy DB work.
Better to load relations before the observer using "with" eager-load when you create the booking (best practice)
Make sure that all the logic of the email sending into the Job
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/814#discussion_r2716338205</sub>

### `Modules/Booking/app/Models/LimousineBooking.php`:128 — nadermohamed1998 · 2026-01-26T13:50:35Z
```diff
@@ -124,4 +124,9 @@ public function promoCode(): BelongsTo
     {
         return $this->belongsTo(PromoCode::class, 'promo_code_id');
     }
+
+    public function getCurrencyAttribute(): string
```
**nadermohamed1998:** Remove it
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/814#discussion_r2727690645</sub>

### `Modules/Booking/app/Models/LimousineBookingTrip.php`:100 — nadermohamed1998 · 2026-01-26T13:53:08Z
```diff
@@ -93,4 +96,38 @@ public function extrasWithDetails()
     {
         return $this->extras()->with('extra');
     }
+
+    public function getPickupLocationNameAttribute(): string
```
**nadermohamed1998:** Missing handling the office case
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/814#discussion_r2727699246</sub>

### `Modules/Booking/app/Models/LimousineBookingTrip.php`:117 — nadermohamed1998 · 2026-01-26T13:53:12Z
```diff
@@ -93,4 +96,38 @@ public function extrasWithDetails()
     {
         return $this->extras()->with('extra');
     }
+
+    public function getPickupLocationNameAttribute(): string
+    {
+        if ($this->pickup_airport_id) {
+            $airport = $this->pickup_airport;
+            return $airport ? ($airport->activeTranslation?->name ?? $airport->name ?? 'Airport') : 'Airport';
+        }
+        if ($this->pickup_address) {
+            $parts = array_filter([
+                $this->pickup_address,
+                $this->pickup_area?->activeTranslation?->name ?? $this->pickup_area?->name,
+                $this->pickup_city?->activeTranslation?->name ?? $this->pickup_city?->name,
+            ]);
+            return implode(', ', $parts);
+        }
+        return 'N/A';
+    }
+
+    public function getDropoffLocationNameAttribute(): string
```
**nadermohamed1998:** Missing handling the office case
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/814#discussion_r2727699419</sub>

### `Modules/Booking/app/Models/RentalBooking.php`:178 — nadermohamed1998 · 2026-01-26T13:53:25Z
```diff
@@ -174,4 +174,9 @@ public function promoCode(): BelongsTo
     {
         return $this->belongsTo(PromoCode::class);
     }
+
+    public function getCurrencyAttribute(): string
```
**nadermohamed1998:** Remove please
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/814#discussion_r2727700087</sub>

### `Modules/Booking/app/Models/LimousineBookingTrip.php`:117 — yossef-ashraf-MD · 2026-01-26T14:08:52Z
```diff
@@ -93,4 +96,38 @@ public function extrasWithDetails()
     {
         return $this->extras()->with('extra');
     }
+
+    public function getPickupLocationNameAttribute(): string
+    {
+        if ($this->pickup_airport_id) {
+            $airport = $this->pickup_airport;
+            return $airport ? ($airport->activeTranslation?->name ?? $airport->name ?? 'Airport') : 'Airport';
+        }
+        if ($this->pickup_address) {
+            $parts = array_filter([
+                $this->pickup_address,
+                $this->pickup_area?->activeTranslation?->name ?? $this->pickup_area?->name,
+                $this->pickup_city?->activeTranslation?->name ?? $this->pickup_city?->name,
+            ]);
+            return implode(', ', $parts);
+        }
+        return 'N/A';
+    }
+
+    public function getDropoffLocationNameAttribute(): string
```
**yossef-ashraf-MD:** we dont have office in limousine trips
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/814#discussion_r2727753470</sub>

### `Modules/Booking/app/Models/LimousineBookingTrip.php`:100 — yossef-ashraf-MD · 2026-01-26T14:08:56Z
```diff
@@ -93,4 +96,38 @@ public function extrasWithDetails()
     {
         return $this->extras()->with('extra');
     }
+
+    public function getPickupLocationNameAttribute(): string
```
**yossef-ashraf-MD:** we dont have office in limousine trips
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/814#discussion_r2727753703</sub>
