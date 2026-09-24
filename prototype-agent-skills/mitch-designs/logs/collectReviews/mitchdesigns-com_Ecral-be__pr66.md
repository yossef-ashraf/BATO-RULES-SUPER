# mitchdesigns-com/Ecral-be #66 — Add vehicles relationship and update OfficeResource for vehicle data

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/66
- **اتعمل:** 2025-07-29T09:23:31Z · **آخر تحديث:** 2025-07-29T10:09:27Z
- **الكومنتات:** 0 ملخّص مراجعة، 2 على الكود، 0 في المحادثة
- **المراجعين:** ezzatmakar, yossef-ashraf-MD

---

## كومنتات على الكود

### `Modules/Setting/app/Models/Office.php`:32 — ezzatmakar · 2025-07-29T09:24:52Z
```diff
@@ -27,4 +28,9 @@ public function city()
     {
         return $this->belongsTo(City::class);
     }
+
+    public function vehicles()
```
**ezzatmakar:** add return types for all relations in this Model
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/66#discussion_r2239130948</sub>

### `Modules/Setting/app/Models/Office.php`:32 — yossef-ashraf-MD · 2025-07-29T09:30:32Z
```diff
@@ -27,4 +28,9 @@ public function city()
     {
         return $this->belongsTo(City::class);
     }
+
+    public function vehicles()
```
**yossef-ashraf-MD:** Done boss
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/66#discussion_r2239146748</sub>
