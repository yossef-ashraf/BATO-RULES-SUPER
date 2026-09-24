# mitchdesigns-com/Ecral-be #1028 — Introduce LimousineServiceType enum and refactor service_type parameter

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/1028
- **اتعمل:** 2026-04-07T14:04:26Z · **آخر تحديث:** 2026-04-14T13:31:04Z
- **الكومنتات:** 3 ملخّص مراجعة، 9 على الكود، 0 في المحادثة
- **المراجعين:** ezzatmakar, nadermohamed1998, yossef-ashraf-MD

---

## ملخّصات المراجعات

### ezzatmakar — `COMMENTED` · 2026-04-07T14:22:12Z
check my version of this enum 

<?php

namespace App\Enums;

enum LimousineServiceType: string
{
    case AIRPORT = 'airport';
    case CAIRO_RIDE = 'cairo_ride';
    case TRAVEL = 'travel';

    /**
     * Get all enum values
     */
    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }

    /**
     * Key => value array (useful for validation, filters, etc.)
     */
    public static function toArray(): array
    {
        return array_combine(self::values(), self::values());
    }

    /**
     * Create enum safely from input
     */
    public static function from(?string $value): ?self
    {
        return self::tryFrom($value);
    }

    /**
     * Check if given value is valid
     */
    public static function isValid(string $value): bool
    {
        return self::tryFrom($value) !== null;
    }
}

https://codecourse.com/articles/enums-in-laravel-everything-you-need-to-know check this 

make my version more simple for needed usecases

### ezzatmakar — `APPROVED` · 2026-04-07T15:39:30Z

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-04-07T16:02:22Z

## كومنتات على الكود

### `app/Enums/LimousineServiceType.php`:16 — ezzatmakar · 2026-04-07T14:18:00Z
```diff
@@ -0,0 +1,24 @@
+<?php
+
+namespace App\Enums;
+
+enum LimousineServiceType: string
+{
+    case AIRPORT = 'airport';
+    case CAIRO_RIDE = 'cairo_ride';
+    case TRAVEL = 'travel';
+
+    public static function values(): array
+    {
+        return array_column(self::cases(), 'value');
+    }
+
+    public static function toArray(): array
```
**ezzatmakar:** `toArray()` is not DRY 
search about DRY approach 

search and learn, not just using AI
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1028#discussion_r3045631956</sub>

### `app/Enums/LimousineServiceType.php`:16 — yossef-ashraf-MD · 2026-04-07T14:25:19Z
```diff
@@ -0,0 +1,24 @@
+<?php
+
+namespace App\Enums;
+
+enum LimousineServiceType: string
+{
+    case AIRPORT = 'airport';
+    case CAIRO_RIDE = 'cairo_ride';
+    case TRAVEL = 'travel';
+
+    public static function values(): array
+    {
+        return array_column(self::cases(), 'value');
+    }
+
+    public static function toArray(): array
```
**yossef-ashraf-MD:** On it
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1028#discussion_r3045680517</sub>

### `app/Enums/LimousineServiceType.php`:16 — yossef-ashraf-MD · 2026-04-07T14:43:43Z
```diff
@@ -0,0 +1,24 @@
+<?php
+
+namespace App\Enums;
+
+enum LimousineServiceType: string
+{
+    case AIRPORT = 'airport';
+    case CAIRO_RIDE = 'cairo_ride';
+    case TRAVEL = 'travel';
+
+    public static function values(): array
+    {
+        return array_column(self::cases(), 'value');
+    }
+
+    public static function toArray(): array
```
**yossef-ashraf-MD:** @ezzatmakar 
### Enum Methods Usage Decision

* ✅ **`values()`** – Used for **validation rules**
* ❌ **` toArray() – Not needed. Use values() directly or Laravel's Rule::enum() for validation and dropdowns
* ❌ **` isValid() – Not needed. Use Laravel's Rule::enum() for validation or tryFrom() !== null for manual checks
* ❌ **`from()`** – Not needed because:
  * PHP 8.1+ already provides **`tryFrom()`** as a built-in method
  * `tryFrom()` returns an **enum instance** if the value is valid
  * It returns **`null`** if the value is invalid
  * Creating a wrapper around it would be **redundant** and would violate the **DRY principle**
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1028#discussion_r3045802120</sub>

### `Modules/Vehicles/app/Enums/LimousineServiceType.php`:1 — nadermohamed1998 · 2026-04-07T16:00:56Z
**nadermohamed1998:** Enum class should be inside the Module
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1028#discussion_r3046281071</sub>

### `Modules/Vehicles/app/Http/Repositories/LimousineClassRepository.php`:48 — nadermohamed1998 · 2026-04-07T16:01:31Z
```diff
@@ -45,7 +45,7 @@ public function getAvailableClassesBasedOnOffice($office_id, $date, $vehicle_typ
                     'eight-hours' => 'eight_hour_price',
                 ];
                 $priceColumn = 'lpp.' . ($pricingType[$duration] ?? 'one_hour_price');
-            } elseif ($booking_type == 'airport_trip') {
+            } elseif ($booking_type == 'airport') {
```
**nadermohamed1998:** Use the enum
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1028#discussion_r3046285167</sub>

### `Modules/Vehicles/app/Http/Requests/LimousineClass/Site/AvailableLimousineClassesRequest.php`:68 — nadermohamed1998 · 2026-04-07T16:01:45Z
```diff
@@ -62,7 +65,7 @@ public function withValidator($validator)
                 $validator->errors()->add('location', __('Vehicles::LimousineClass.validation.location_required'));
             }
 
-            if ($bookingType == 'airport_trip') {
+            if ($bookingType == 'airport') {
```
**nadermohamed1998:** use the enum
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1028#discussion_r3046287079</sub>

### `Modules/Vehicles/app/Http/Requests/LimousineClass/Site/AvailableLimousineClassesRequest.php`:36 — nadermohamed1998 · 2026-04-07T16:01:59Z
```diff
@@ -20,19 +21,21 @@ public function authorize(): bool
      */
     public function rules(): array
     {
+        $serviceTypes = implode(',', LimousineServiceType::values());
+
         return [
             'pickup_date' => 'required|date|after:today',
-            'booking_type' => 'required|string|in:cairo_ride,airport_trip,travel',
+            'booking_type' => "required|string|in:{$serviceTypes}",
 
             // Cairo Ride
             'city_id' => 'required_if:booking_type,cairo_ride|nullable|integer|exists:cities,id',
             'area_id' => 'required_if:booking_type,cairo_ride|nullable|integer|exists:areas,id',
             'duration' => 'required_if:booking_type,cairo_ride|nullable|string|in:one-hour,two-hours,four-hours,eight-hours',
 
             // Airport
-            'trip_direction' => 'required_if:booking_type,airport_trip|nullable|string|in:from_airport,to_airport',
-            'trip_type' => 'required_if:booking_type,airport_trip|nullable|string|in:one_way,round_trip',
-            // 'distance' => 'required_if:booking_type,airport_trip,travel|nullable|numeric|min:1',
+            'trip_direction' => 'required_if:booking_type,airport|nullable|string|in:from_airport,to_airport',
```
**nadermohamed1998:** use the enum
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1028#discussion_r3046288946</sub>

### `Modules/Vehicles/app/Http/Resources/LimousineClass/Site/AvailableLimousineClassResource.php`:86 — nadermohamed1998 · 2026-04-07T16:02:07Z
```diff
@@ -83,7 +83,7 @@ private function getPricingWithCalculations($request): float
                 'eight-hours' => 'eight_hour_price',
             ];
             $basePrice = $pricingPeriods->{$pricingType[$duration]} ?? 0;
-        } elseif ($bookingType == 'airport_trip') {
+        } elseif ($bookingType == 'airport') {
```
**nadermohamed1998:** use the enum
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1028#discussion_r3046290077</sub>

### `Modules/Vehicles/app/Http/Services/LimousineClass/Site/LimousineClassService.php`:124 — nadermohamed1998 · 2026-04-07T16:02:18Z
```diff
@@ -121,7 +121,7 @@ public function resolveOfficeId($request)
             }
         }
 
-        if ($bookingType == 'airport_trip') {
+        if ($bookingType == 'airport') {
```
**nadermohamed1998:** use the enum
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1028#discussion_r3046291555</sub>
