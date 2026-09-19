# mitchdesigns-com/Ecral-be #674 — feat(booking): add vehicle availability validation for assignments

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/674
- **اتعمل:** 2025-12-02T10:38:48Z · **آخر تحديث:** 2025-12-03T13:50:14Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-12-02T10:39:15Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/b5b5337edfdc21f5e332ade7cf07e3b8e86f9671 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details><summary><strong>Race condition in booking</strong></summary><br>

<b>Description:</b> Potential race condition in availability checks: availability is determined via SELECT <br>queries without any locking or transactional guarantee, allowing concurrent assignments to <br>the same vehicle/driver in overlapping periods to pass checks and cause double-booking.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/674/files#diff-21256d10f5964df4e3024b52e905665ba32d4b5aacafdd8474470d0bfdd71b9fR282-R346'>VehicleService.php [282-346]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
public function isVehicleAvailable(int $vehicleId, string $startDate, string $endDate, ?int $excludeBookingId = null, ?string $excludeBookingType = null): bool
{
    try {
        $rentalConflicts = DB::table('rental_bookings')
            ->join('rental_booking_trips', 'rental_bookings.id', '=', 'rental_booking_trips.rental_booking_id')
            ->where('rental_booking_trips.vehicle_id', $vehicleId)
            ->whereNotIn('rental_bookings.status', ['cancelled', 'completed'])
            ->where(function ($query) use ($startDate, $endDate) {
                $query->where(function ($q) use ($startDate, $endDate) {
                    $q->where('rental_bookings.pickup_date', '<=', $endDate)
                        ->where('rental_bookings.dropoff_date', '>=', $startDate);
                });
            });
        if ($excludeBookingId && $excludeBookingType === 'rental') {
            $rentalConflicts->where('rental_bookings.id', '!=', $excludeBookingId);
        }
        if ($rentalConflicts->exists()) {
            return false;
        }

        $limousineConflicts = DB::table('limousine_bookings')


 ... (clipped 44 lines)
```

</details></details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary>🎫 <strong>No ticket provided </strong></summary>


- [ ] Create ticket/issue <!-- /create_ticket --create_ticket=true -->

</details></td></tr>
<tr><td colspan='2'><strong>Codebase Duplication Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>Codebase context is not defined </strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/core-abilities/rag_context_enrichment/'>guide</a> to enable codebase context checks.

</details></td></tr>
<tr><td colspan='2'><strong>Custom Compliance</strong></td></tr>
<tr><td rowspan=4>🟢</td><td>
<details><summary><strong>Generic: Meaningful Naming and Self-Documenting Code</strong></summary><br>

**Objective:** Ensure all identifiers clearly express their purpose and intent, making code <br>self-documenting<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=2>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/674/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R597-R765'><strong>Missing audit logs</strong></a>: New critical actions like assigning vehicles and changing drivers add validation branches <br>without adding corresponding audit logging, which may leave gaps in traceability.<br>
<details open><summary>Referred Code</summary>

```php
if (!isset($data['vehicle_id'])) {
    return [
        'data' => null,
        'error' => true,
        'message' => __('Booking::LimousineBooking.vehicle_id_required')
    ];
}
$vehicleId = $data['vehicle_id'];
$vehicle = $this->vehicleRepository->findById($vehicleId);

if (!$vehicle) {
    return [
        'data' => null,
        'error' => true,
        'message' => __('Booking::LimousineBooking.vehicle_not_found')
    ];
}

if (!$vehicle->canBeAssignedToLimousineClass()) {
    return [
        'data' => null,


 ... (clipped 148 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/674/files#diff-21256d10f5964df4e3024b52e905665ba32d4b5aacafdd8474470d0bfdd71b9fR282-R346'><strong>Raw DB queries</strong></a>: New availability checks use query builder with dynamic parameters and return false on <br>exceptions, but input validation and explicit date normalization/typing are not shown in <br>this diff, requiring verification of upstream sanitization.<br>
<details open><summary>Referred Code</summary>

```php
public function isVehicleAvailable(int $vehicleId, string $startDate, string $endDate, ?int $excludeBookingId = null, ?string $excludeBookingType = null): bool
{
    try {
        $rentalConflicts = DB::table('rental_bookings')
            ->join('rental_booking_trips', 'rental_bookings.id', '=', 'rental_booking_trips.rental_booking_id')
            ->where('rental_booking_trips.vehicle_id', $vehicleId)
            ->whereNotIn('rental_bookings.status', ['cancelled', 'completed'])
            ->where(function ($query) use ($startDate, $endDate) {
                $query->where(function ($q) use ($startDate, $endDate) {
                    $q->where('rental_bookings.pickup_date', '<=', $endDate)
                        ->where('rental_bookings.dropoff_date', '>=', $startDate);
                });
            });
        if ($excludeBookingId && $excludeBookingType === 'rental') {
            $rentalConflicts->where('rental_bookings.id', '!=', $excludeBookingId);
        }
        if ($rentalConflicts->exists()) {
            return false;
        }

        $limousineConflicts = DB::table('limousine_bookings')


 ... (clipped 44 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>

<tr><td align="center" colspan="2">

- [ ] Update <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
<details><summary>Compliance status legend</summary>
🟢 - Fully Compliant<br>
🟡 - Partial Compliant<br>
🔴 - Not Compliant<br>
⚪ - Requires Further Human Verification<br>
🏷️ - Compliance label<br>
</details>

### qodo-code-review[bot] · 2025-12-02T10:40:36Z
## PR Code Suggestions ✨

<!-- b5b5337 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Check driver availability across all services<!-- not_implemented --></summary>

___

**Update the <code>isDriverAvailable</code> method to check for driver conflicts across both <br>limousine and rental bookings to prevent double-booking.**

[Modules/Vehicles/app/Http/Services/Vehicle/Admin/VehicleService.php [323-346]](https://github.com/mitchdesigns-com/Ecral-be/pull/674/files#diff-21256d10f5964df4e3024b52e905665ba32d4b5aacafdd8474470d0bfdd71b9fR323-R346)

```diff
-public function isDriverAvailable(int $driverId, string $startDate, string $endDate, ?int $excludeBookingId = null): bool
+public function isDriverAvailable(int $driverId, string $startDate, string $endDate, ?int $excludeBookingId = null, ?string $excludeBookingType = null): bool
 {
     try {
         $limousineConflicts = DB::table('limousine_bookings')
             ->join('limousine_booking_trips', 'limousine_bookings.id', '=', 'limousine_booking_trips.booking_id')
             ->where('limousine_booking_trips.driver_id', $driverId)
             ->whereNotIn('limousine_bookings.status', ['cancelled', 'completed'])
             ->whereNotIn('limousine_booking_trips.status', ['cancelled', 'completed'])
             ->where(function ($query) use ($startDate, $endDate) {
-                $query->whereBetween('limousine_booking_trips.date', [$startDate, $endDate]);
+                $query->whereRaw('DATE(limousine_booking_trips.date) <= ?', [substr($endDate, 0, 10)])
+                      ->whereRaw('DATE(limousine_booking_trips.date) >= ?', [substr($startDate, 0, 10)]);
             });
-        if ($excludeBookingId) {
+        if ($excludeBookingId && $excludeBookingType === 'limousine') {
             $limousineConflicts->where('limousine_bookings.id', '!=', $excludeBookingId);
         }
         if ($limousineConflicts->exists()) {
+            return false;
+        }
+
+        $rentalConflicts = DB::table('rental_bookings')
+            ->join('rental_booking_trips', 'rental_bookings.id', '=', 'rental_booking_trips.rental_booking_id')
+            ->where('rental_booking_trips.driver_id', $driverId)
+            ->whereNotIn('rental_bookings.status', ['cancelled', 'completed'])
+            ->where(function ($query) use ($startDate, $endDate) {
+                $query->where('rental_bookings.pickup_date', '<=', $endDate)
+                    ->where('rental_bookings.dropoff_date', '>=', $startDate);
+            });
+
+        if ($excludeBookingId && $excludeBookingType === 'rental') {
+            $rentalConflicts->where('rental_bookings.id', '!=', $excludeBookingId);
+        }
+        if ($rentalConflicts->exists()) {
             return false;
         }
 
         return true;
     } catch (Exception $e) {
         Log::error('Error checking driver availability: ' . $e->getMessage());
         return false;
     }
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a critical flaw where driver availability is only checked against one type of booking (`limousine`), potentially leading to double-booking a driver for a `rental` booking.

</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Refactor to remove duplicated code<!-- not_implemented --></summary>

___

**Refactor the <code>changeDriver</code> method to eliminate duplicated code for checking <br>driver availability and updating the trip.**

[Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [718-769]](https://github.com/mitchdesigns-com/Ecral-be/pull/674/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R718-R769)

```diff
-if (isset($data['trip_id'])) {
-    $trip = $booking->trips()->find($data['trip_id']);
-    if (!$trip) {
-        return [
-            'data' => null,
-            'error' => true,
-            'message' => __('Booking::LimousineBooking.trip_not_found')
-        ];
-    }
+$trip = isset($data['trip_id'])
+    ? $booking->trips()->find($data['trip_id'])
+    : $booking->trips()->first();
 
+if (!$trip && !isset($data['trip_id'])) {
+    $trip = $booking->trips()->create(['driver_id' => $newDriverId]);
+    $oldDriverId = null;
+} elseif (!$trip) {
+    return [
+        'data' => null,
+        'error' => true,
+        'message' => __('Booking::LimousineBooking.trip_not_found')
+    ];
+} else {
     $tripDate = Carbon::parse($trip->date);
     $isAvailable = $this->vehicleService->isDriverAvailable(
         $newDriverId,
         $tripDate->format('Y-m-d'),
         $tripDate->format('Y-m-d'),
         $id
     );
 
     if (!$isAvailable) {
         return [
             'data' => null,
             'error' => true,
             'message' => __('Booking::LimousineBooking.driver_not_available_for_trip_date')
         ];
     }
 
     $oldDriverId = $trip->driver_id;
     $trip->update(['driver_id' => $newDriverId]);
-} else {
-    $trip = $booking->trips()->first();
-    if ($trip) {
-        $tripDate = Carbon::parse($trip->date);
-        $isAvailable = $this->vehicleService->isDriverAvailable(
-            $newDriverId,
-            $tripDate->format('Y-m-d'),
-            $tripDate->format('Y-m-d'),
-            $id
-        );
-
-        if (!$isAvailable) {
-            return [
-                'data' => null,
-                'error' => true,
-                'message' => __('Booking::LimousineBooking.driver_not_available_for_trip_date')
-            ];
-        }
-
-        $oldDriverId = $trip->driver_id;
-        $trip->update(['driver_id' => $newDriverId]);
-    } else {
-        $trip = $booking->trips()->create([
-            'driver_id' => $newDriverId,
-        ]);
-    }
 }
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly identifies significant code duplication and proposes a valid refactoring that improves code maintainability and readability by removing the repeated logic.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
