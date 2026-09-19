# mitchdesigns-com/Ecral-be #833 — feat: add limousine_available and rental_available filters to vehicle listing

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/833
- **اتعمل:** 2026-01-22T15:20:01Z · **آخر تحديث:** 2026-01-22T16:24:38Z
- **الكومنتات:** 2 ملخّص مراجعة، 1 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-01-22T15:30:11Z
Recommended to use the existing param "available" and not to add new params that do the exact same functionality

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-01-22T16:02:12Z

## كومنتات على الكود

### `Modules/Vehicles/app/Http/Requests/Vehicle/Admin/AvailableVehiclesRequest.php`:22 — nadermohamed1998 · 2026-01-22T16:02:02Z
```diff
@@ -19,7 +19,9 @@ public function rules(): array
             'vehicle_type_id' => ['required_if:available,rental', 'integer', 'exists:vehicle_types,id'],
             'page' => ['nullable', 'numeric'],
             'limit' => ['nullable', 'numeric'],
-            'conditions' => ['nullable', 'array']
+            'conditions' => ['nullable', 'array'],
```
**nadermohamed1998:** Send them inside the conditions array
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/833#discussion_r2717556600</sub>
