# mitchdesigns-com/Ecral-be #259 — feat(booking): add relations and office assignment logic

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/259
- **اتعمل:** 2025-09-18T12:17:00Z · **آخر تحديث:** 2025-09-21T07:24:42Z
- **الكومنتات:** 1 ملخّص مراجعة، 2 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2025-09-18T12:44:33Z

## كومنتات على الكود

### `Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php`:232 — nadermohamed1998 · 2025-09-18T12:43:21Z
```diff
@@ -204,4 +225,37 @@ public function destroy($id)
             'message' => __('Booking::LimousineBooking.success')
         ];
     }
+
+
+
+
+        private function getOfficeIdFromAirport(int $airportId): ?int
```
**nadermohamed1998:** Wrong position to set the getOffice function, this function must be inside the OfficeService so it could be reusable
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/259#discussion_r2359059850</sub>

### `Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php`:247 — nadermohamed1998 · 2025-09-18T12:44:25Z
```diff
@@ -204,4 +225,37 @@ public function destroy($id)
             'message' => __('Booking::LimousineBooking.success')
         ];
     }
+
+
+
+
+        private function getOfficeIdFromAirport(int $airportId): ?int
+        {
+            $airport = $this->airportRepository->find($airportId);
+            if (!$airport) {
+                return null;
+            }
+            return $this->getOfficeIdFromCity($airport->city_id);
+        }
+
+        private function getOfficeIdFromCity(int $cityId): ?int
+        {
+            $city = $this->cityRepository->find($cityId);
+            if (!$city) {
+                return null;
+            }
+            $office = Office::where('city_id', $cityId)->first();
```
**nadermohamed1998:** Design pattern is broken, please don't use model inside the service
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/259#discussion_r2359064353</sub>
