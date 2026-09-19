# mitchdesigns-com/Ecral-be #855 — feat: Add `isFullyVerified` method to `CustomerService` and use it to conditionally set booking status to 'confirmed' in `RentalBookingService`.

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/855
- **اتعمل:** 2026-01-28T14:59:39Z · **آخر تحديث:** 2026-02-02T14:10:25Z
- **الكومنتات:** 1 ملخّص مراجعة، 5 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-02-01T09:16:14Z

## كومنتات على الكود

### `Modules/Booking/app/Http/Services/Admin/RentalBookingService.php`:1 — nadermohamed1998 · 2026-02-01T09:15:48Z
**nadermohamed1998:** Your implementation is not wrong, but there is already a relation with scope does the job **$customer->documents()->invalid()**.
Better to use it and not implement more than a function that does the exact same work

<img width="957" height="74" alt="Image" src="https://github.com/user-attachments/assets/dbf6212b-4c46-4dd5-890e-2983d0b5d70c" />
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/855#discussion_r2750824873</sub>

### `Modules/Users/app/Http/Services/Admin/CustomerService.php`:264 — nadermohamed1998 · 2026-02-01T09:16:10Z
```diff
@@ -272,6 +261,15 @@ public function updateDocumentStatus($request, $customer_id, $document_id): arra
         ];
     }
 
+    public function isFullyVerified(int $customerId): bool
```
**nadermohamed1998:** Don't forget to remove this function, no need for it
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/855#discussion_r2750825136</sub>

### `Modules/Users/app/Http/Services/Admin/CustomerService.php`:264 — yossef-ashraf-MD · 2026-02-01T09:27:30Z
```diff
@@ -272,6 +261,15 @@ public function updateDocumentStatus($request, $customer_id, $document_id): arra
         ];
     }
 
+    public function isFullyVerified(int $customerId): bool
```
**yossef-ashraf-MD:** On it
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/855#discussion_r2750834173</sub>

### `Modules/Booking/app/Http/Services/Admin/RentalBookingService.php`:1 — yossef-ashraf-MD · 2026-02-01T10:56:44Z
**yossef-ashraf-MD:** done
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/855#discussion_r2751060020</sub>

### `Modules/Users/app/Http/Services/Admin/CustomerService.php`:264 — yossef-ashraf-MD · 2026-02-01T10:56:50Z
```diff
@@ -272,6 +261,15 @@ public function updateDocumentStatus($request, $customer_id, $document_id): arra
         ];
     }
 
+    public function isFullyVerified(int $customerId): bool
```
**yossef-ashraf-MD:** done
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/855#discussion_r2751060190</sub>
