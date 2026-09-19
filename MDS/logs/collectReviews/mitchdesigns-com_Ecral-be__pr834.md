# mitchdesigns-com/Ecral-be #834 — feat(users): add document expiry validation and status tracking

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/834
- **اتعمل:** 2026-01-25T10:10:46Z · **آخر تحديث:** 2026-01-26T14:05:07Z
- **الكومنتات:** 2 ملخّص مراجعة، 7 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-01-25T13:09:05Z

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-01-25T15:03:43Z

## كومنتات على الكود

### `Modules/Booking/app/Http/Services/Site/RentalBookingService.php`:131 — nadermohamed1998 · 2026-01-25T13:07:29Z
```diff
@@ -128,7 +129,7 @@ public function create($data)
                 }
             }
             $customerDocumentsValid = ($customer->documents->count() >= 2 && !$customer->documents->contains(function ($doc) {
```
**nadermohamed1998:** Recommended to use scope for this condition instead of re-writing the code more than once,
Also the newly added function isExpired() should be removed and replaced with a new status inside the DB named "expired", all the documents must be updated using a cronJob if expiry date has come
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/834#discussion_r2725500222</sub>

### `Modules/Payment/app/Http/Services/Site/MpgsService.php`:297 — nadermohamed1998 · 2026-01-25T13:07:36Z
```diff
@@ -295,7 +295,7 @@ public function callback($requestData)
 
         $customer = $booking->customer;
         $customerDocumentsValid = ($customer->documents->count() >= 2 && !$customer->documents->contains(function ($doc) {
```
**nadermohamed1998:** Recommended to use scope for this condition instead of re-writing the code more than once,
Also the newly added function isExpired() should be removed and replaced with a new status inside the DB named "expired", all the documents must be updated using a cronJob if expiry date has come
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/834#discussion_r2725500383</sub>

### `Modules/Users/app/Models/Document.php`:33 — nadermohamed1998 · 2026-01-25T13:07:50Z
```diff
@@ -20,8 +21,25 @@ class Document extends Model
         'status',
     ];
 
+    protected $casts = [
+        'expiry_date' => 'date',
+    ];
+
     public function user()
     {
         return $this->belongsTo(User::class);
     }
+
+    public function isExpired(): bool
```
**nadermohamed1998:** No need for this function
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/834#discussion_r2725500543</sub>

### `Modules/Users/app/Transformers/DocumentResource.php`:16 — nadermohamed1998 · 2026-01-25T13:08:29Z
```diff
@@ -12,6 +13,8 @@ class DocumentResource extends JsonResource
 
     public function toArray(Request $request): array
     {
+        $isExpired = $this->expiry_date && Carbon::parse($this->expiry_date)->isPast();
```
**nadermohamed1998:** update this to check on the status value if equal to "expired"
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/834#discussion_r2725500929</sub>

### `app/Models/User.php`:176 — nadermohamed1998 · 2026-01-25T13:09:01Z
```diff
@@ -173,6 +173,13 @@ public function getDocumentsStatusAttribute(): string
             return 'Pending';
         }
 
+        $hasExpiredDocument = $this->documents->contains(function ($doc) {
```
**nadermohamed1998:** update this condition to use the new status "expired"
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/834#discussion_r2725501266</sub>

### `Modules/Booking/app/Http/Services/Site/RentalBookingService.php`:131 — nadermohamed1998 · 2026-01-25T15:03:07Z
```diff
@@ -127,9 +128,7 @@ public function create($data)
                     }
                 }
             }
-            $customerDocumentsValid = ($customer->documents->count() >= 2 && !$customer->documents->contains(function ($doc) {
-                return in_array($doc->status, ['rejected', 'not_approved', 'pending']);
-            }));
+            $customerDocumentsValid = ($customer->documents->count() >= 2 && !$customer->documents->invalid()->exists());
```
**nadermohamed1998:** ⚠️ documents here is an Eloquent collection, so query scopes (invalid()) and exists() won’t work as intended.
Use the relationship query instead:
$customerDocumentsValid =
    ($customer->documents()->count() >= 2 &&
     !$customer->documents()->invalid()->exists());
This ensures the scope is applied at the DB level and avoids unnecessary loading.
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/834#discussion_r2725606163</sub>

### `Modules/Payment/app/Http/Services/Site/MpgsService.php`:297 — nadermohamed1998 · 2026-01-25T15:03:14Z
```diff
@@ -294,9 +294,7 @@ public function callback($requestData)
         $this->logInfo('Payment Transaction Response For Booking # ' . $booking_id, $payResponse->json());
 
         $customer = $booking->customer;
-        $customerDocumentsValid = ($customer->documents->count() >= 2 && !$customer->documents->contains(function ($doc) {
-            return in_array($doc->status, ['rejected', 'not_approved', 'pending']);
-        }));
+        $customerDocumentsValid = ($customer->documents->count() >= 2 && !$customer->documents->invalid()->exists());
```
**nadermohamed1998:** ⚠️ documents here is an Eloquent collection, so query scopes (invalid()) and exists() won’t work as intended.
Use the relationship query instead:
$customerDocumentsValid =
    ($customer->documents()->count() >= 2 &&
     !$customer->documents()->invalid()->exists());
This ensures the scope is applied at the DB level and avoids unnecessary loading.
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/834#discussion_r2725606263</sub>
