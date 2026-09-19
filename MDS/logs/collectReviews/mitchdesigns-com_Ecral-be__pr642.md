# mitchdesigns-com/Ecral-be #642 — feat(authentication): add pagination and dropoff details to booking list

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/642
- **اتعمل:** 2025-11-24T14:37:45Z · **آخر تحديث:** 2025-11-25T11:09:20Z
- **الكومنتات:** 1 ملخّص مراجعة، 2 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2025-11-25T09:58:02Z

## كومنتات على الكود

### `Modules/Authentications/app/Http/Resources/LimousineBookingListResource.php`:43 — nadermohamed1998 · 2025-11-25T09:56:19Z
```diff
@@ -0,0 +1,178 @@
+<?php
+
+namespace Modules\Authentications\Http\Resources;
+
+use Illuminate\Http\Request;
+use Illuminate\Http\Resources\Json\JsonResource;
+use App\Http\Traits\UploadFileTrait;
+
+class LimousineBookingListResource extends JsonResource
+{
+    use UploadFileTrait;
+
+    public function toArray(Request $request): array
+    {
+        $data = [
+            'id' => $this->id,
+            'booking_number' => $this->booking_number ,
+            'type' => 'limousine',
+            'vehicle_name' => $this->getVehicleName(),
+            'vehicle_image' => $this->getVehicleImage(),
+            'pickup_date' => $this->getPickupDate(),
+            'pickup_time' => $this->getPickupTime(),
+            'pickup_location' => $this->getPickupLocation(),
+            'dropoff_location' => $this->getDropoffLocation(),
+            'total_amount' => (float) $this->total_amount ?? 0,
+            'currency' => 'EGP',
+            'status' => $this->status,
+            'status_label' => $this->getStatusLabel(),
+            'payment_status' => $this->payment_status ?? null,
+            'created_at' => $this->created_at?->format('d M Y')
+        ];
+
+        $secondTripData = $this->getSecondTripData();
+        if ($secondTripData) {
+            $data['second_trip_date'] = $secondTripData['date'];
+            $data['second_trip_time'] = $secondTripData['time'];
+        }
+
+        return $data;
+    }
+
+    private function getVehicleName(): string
```
**nadermohamed1998:** function name "getVehicleName" but implementation returns Class data !
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/642#discussion_r2559342373</sub>

### `Modules/Authentications/app/Http/Resources/RentalBookingListResource.php`:36 — nadermohamed1998 · 2025-11-25T09:57:21Z
```diff
@@ -0,0 +1,132 @@
+<?php
+
+namespace Modules\Authentications\Http\Resources;
+
+use Illuminate\Http\Request;
+use Illuminate\Http\Resources\Json\JsonResource;
+use App\Http\Traits\UploadFileTrait;
+
+class RentalBookingListResource extends JsonResource
+{
+    use UploadFileTrait;
+
+    public function toArray(Request $request): array
+    {
+        return [
+            'id' => $this->id,
+            'booking_number' => $this->number ,
+            'type' => 'rental',
+            'vehicle_name' => $this->getVehicleName(),
+            'vehicle_image' => $this->getVehicleImage(),
+            'pickup_date' => $this->pickup_date?->format('Y-m-d'),
+            'pickup_time' => $this->pickup_date?->format('H:i:s'),
+            'pickup_location' => $this->getPickupLocation(),
+            'dropoff_date' => $this->dropoff_date?->format('Y-m-d'),
+            'dropoff_time' => $this->dropoff_date?->format('H:i:s'),
+            'dropoff_location' => $this->getDropoffLocation(),
+            'total_amount' => (float) $this->total_amount ?? 0,
+            'currency' => 'EGP',
+            'status' => $this->status,
+            'status_label' => $this->getStatusLabel(),
+            'payment_status' => $this->payment_status ?? null,
+            'created_at' => $this->created_at?->format('d M Y')
+        ];
+    }
+
+    private function getVehicleName(): string
```
**nadermohamed1998:** function name "getVehicleName" but implementation returns Class data !
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/642#discussion_r2559346585</sub>
