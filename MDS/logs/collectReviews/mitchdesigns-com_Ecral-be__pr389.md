# mitchdesigns-com/Ecral-be #389 — Feature/activitylog spatie integration

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/389
- **اتعمل:** 2025-10-02T15:35:42Z · **آخر تحديث:** 2025-10-11T21:17:59Z
- **الكومنتات:** 0 ملخّص مراجعة، 4 على الكود، 2 في المحادثة
- **المراجعين:** nadermohamed1998, qodo-code-review[bot]

---

## كومنتات على الكود

### `database/migrations/2025_10_02_135619_create_activity_log_table.php`:1 — nadermohamed1998 · 2025-10-04T08:32:15Z
**nadermohamed1998:** Add all the migrations into one table please
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/389#discussion_r2403853168</sub>

### `database/migrations/2025_10_02_135620_add_event_column_to_activity_log_table.php`:1 — nadermohamed1998 · 2025-10-04T08:32:22Z
**nadermohamed1998:** Add all the migrations into one table please
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/389#discussion_r2403853504</sub>

### `database/migrations/2025_10_02_135621_add_batch_uuid_column_to_activity_log_table.php`:1 — nadermohamed1998 · 2025-10-04T08:32:28Z
**nadermohamed1998:** Add all the migrations into one table please
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/389#discussion_r2403853650</sub>

### `app/Services/ActivityLogService.php`:1 — nadermohamed1998 · 2025-10-04T08:39:26Z
**nadermohamed1998:** Isn't it better to save the value in the "description" column directly instead of saving them into the "properties" then make the processing on them again every time you retrieve or save a new one !

Example: logBookingCreation() function saves the booking data into the "properties", and when retrieving it you need to call a function called formatBookingCreated() that handles the data retrieval.

The easier way in my opinion is to store the whole description as it is like (log_name = Started booking) & (description = Economy car rental for 3 days). 

And to retrieve the log you will only need to retrieve the values directly.
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/389#discussion_r2403855955</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-02T15:38:14Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/df7e70d7c3af96d57b6c6f2762aee6754ea897b7 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details><summary><strong>Logging context trust
</strong></summary><br>

<b>Description:</b> Activity logging reads request IP and user agent without guarding against CLI/context <br>absence, which could cause unexpected nulls or disclosure in logs if sensitive headers are <br>spoofed or if logging is invoked in background jobs without a request.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/389/files#diff-86d296c88cfaba173bca1d1b143a29b8546f3e61b0b42c1f80966cd9226369edR248-R269'>ActivityLogService.php [248-269]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
/**
 * Smart logging method that auto-enriches context
 */
public static function log(string $action, ?User $user = null, ?Model $subject = null, array $context = []): Activity
{
    // Auto-detect user if not provided
    if (!$user && auth()->check()) {
        $user = auth()->user();
    }

    // Auto-enrich context with common data
    $context = array_merge([
        'ip_address' => request()->ip(),
        'user_agent' => request()->userAgent(),
        'timestamp' => now()->toISOString(),
    ], $context);

    // Log as user or system activity
    return $user 
        ? self::logUserActivity($user, $action, $subject, $context)
        : self::logSystemActivity($action, $subject, $context);



 ... (clipped 1 lines)
```

</details></details></td></tr>
<tr><td><details><summary><strong>PII in activity logs
</strong></summary><br>

<b>Description:</b> ActivityLogService::log is called with booking and customer context that may include <br>personally identifiable information stored in activity properties, potentially expanding <br>data retention scope without explicit redaction.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/389/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R197-R205'>LimousineBookingService.php [197-205]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
ActivityLogService::log('limousine_booking_created', $data->customer, $data, [
    'booking_number' => $data->booking_number,
    'total_amount' => $data->total_amount,
    'trip_type' => $serviceSelection['trip_type'],
    'pickup_date' => $tripInformation['pickup_date'],
    'pickup_time' => $tripInformation['pickup_time'],
]);

if (!empty($tripInformation['extras'])) {
```

</details></details></td></tr>
<tr><td><details><summary><strong>Sensitive metadata logging
</strong></summary><br>

<b>Description:</b> Activity logs on booking creation include pickup/dropoff timestamps and class identifiers, <br>which combined with customer context may expose sensitive itinerary details if logs are <br>broadly accessible.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/389/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R191-R199'>RentalBookingService.php [191-199]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
ActivityLogService::log('rental_booking_created', $booking->customer, $booking, [
    'booking_number' => $booking->number,
    'total_amount' => $booking->total_amount,
    'pickup_date' => $booking->pickup_date->toISOString(),
    'dropoff_date' => $booking->dropoff_date->toISOString(),
    'rental_class_id' => $booking->rental_class_id,
]);

$this->handleRelations($booking, $data);
```

</details></details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary>🎫 <strong>No ticket provided </summary></strong>


- [ ] Create ticket/issue <!-- /create_ticket --create_ticket=true -->

</details></td></tr>
<tr><td colspan='2'><strong>Codebase Duplication Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>Codebase context is not defined </strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/core-abilities/rag_context_enrichment/'>guide</a> to enable codebase context checks.

</details></td></tr>
<tr><td colspan='2'><strong>Custom Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>No custom compliance provided</strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/'>guide</a> to enable custom compliance check.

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

### qodo-code-review[bot] · 2025-10-02T15:39:37Z
## PR Code Suggestions ✨

<!-- df7e70d -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=5>Possible issue</td>
<td>



<details><summary>Fix bug in booking extension<!-- not_implemented --></summary>

___

**Restore the removed <code>else</code> blocks in the <code>extendBooking</code> method to correctly handle <br>booking extensions for one-way trips.**

[Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [441-452]](https://github.com/mitchdesigns-com/Ecral-be/pull/389/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R441-R452)

```diff
 $newDate = Carbon::create($data['new_end_date'])->format('Y-m-d');
 if (isset($newDate)) {
     if ($booking->trip_type === 'round_trip') {
         $updateData['return_date'] = $newDate;
+    } else {
+        $updateData['date'] = $newDate;
     }
 }
 
 if (isset($data['new_end_time'])) {
     if ($booking->trip_type === 'round_trip') {
         $updateData['return_time'] = $data['new_end_time'];
+    } else {
+        $updateData['time'] = $data['new_end_time'];
     }
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a regression bug where the logic to extend one-way trips was removed in the PR, causing a loss of functionality.


</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>✅ <s>Add validation for partial payments</s></summary>

___

<details><summary><b>Suggestion Impact:</b></summary>The commit updated the conditional from 'partial' to 'partially-paid' and enforced the range check for paid_amount when status is partially-paid. It also strengthened total_amount validation, aligning with the suggestion's intent.


code diff:

```diff
             'payment_and_notes.payment_status' => ['required', Rule::in(['not-paid', 'fully-paid', 'partially-paid'])],
-            'payment_and_notes.total_amount' => ['required'],
+            'payment_and_notes.total_amount' => ['required', 'numeric', 'min:0'],
             'payment_and_notes.paid_amount' => [
                 'nullable',
                 'numeric',
@@ -195,7 +361,7 @@
                         if ($paid != $total) {
                             $fail(__('Booking::limousineBooking.validation.paid_amount.full_must_equal_total'));
                         }
-                    } elseif ($status === 'partial') {
+                    } elseif ($status === 'partially-paid') {
                         if (!($paid > 0 && $paid < $total)) {
                             $fail(__('Booking::limousineBooking.validation.paid_amount.partial_range'));
                         }
```

</details>


___

**Add a validation rule for the <code>partially-paid</code> status in the <code>paid_amount</code> <br>validation logic to ensure the paid amount is between zero and the total amount.**

[Modules/Booking/app/Http/Requests/LimousineBooking/Admin/LimousineBookingCreateRequest.php [179-199]](https://github.com/mitchdesigns-com/Ecral-be/pull/389/files#diff-d2ff4dab2f3850c3b0e5436cce981e8c4ece5d47b2e008cfa3c9c78ef8dae4c7R179-R199)

```diff
 'payment_and_notes.payment_status' => ['required', Rule::in(['not-paid', 'fully-paid', 'partially-paid'])],
 'payment_and_notes.total_amount' => ['required'],
 'payment_and_notes.paid_amount' => [
     'nullable',
     'numeric',
     'min:0',
     function ($attribute, $value, $fail) {
         $status = $this->input('payment_and_notes.payment_status');
         $total = (float) $this->input('payment_and_notes.total_amount');
         $paid = (float) $value;
 
         if ($status === 'not-paid') {
             if ($paid != 0.0) {
                 $fail(__('Booking::limousineBooking.validation.paid_amount.unpaid_must_be_zero'));
             }
         } elseif ($status === 'fully-paid') {
             if ($paid != $total) {
                 $fail(__('Booking::limousineBooking.validation.paid_amount.full_must_equal_total'));
             }
+        } elseif ($status === 'partially-paid') {
+            if (!($paid > 0 && $paid < $total)) {
+                $fail(__('Booking::limousineBooking.validation.paid_amount.partial_range'));
+            }
         }
     },
 ],
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a missing validation case for the `partially-paid` status, which could lead to incorrect financial data. Adding this check is crucial for data integrity.


</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Correctly log updated field names<!-- not_implemented --></summary>

___

**Use <code>array_keys($request->all())</code> instead of <code>array_keys($request)</code> to correctly <br>retrieve and log the names of the fields being updated.**

[Modules/Offer/app/Http/Services/Admin/OfferService.php [88-91]](https://github.com/mitchdesigns-com/Ecral-be/pull/389/files#diff-2ec9b9a2f58206c4ebcb1e0ee641ce0b26a22d40116b167a0775fc7c62564ce4R88-R91)

```diff
 ActivityLogService::log('offer_updated', null, $data, [
     'old_data' => $oldData,
-    'updated_fields' => array_keys($request),
+    'updated_fields' => array_keys($request->all()),
 ]);
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a bug where `array_keys($request)` would not work as intended on a `Request` object, leading to incorrect activity logging. The proposed fix using `$request->all()` is accurate and necessary.

</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Improve rental days calculation logic</summary>

___

**Refactor the <code>calculateRentalDays</code> method to use <code>diffInHours</code> and <code>ceil</code> for a more <br>accurate calculation based on 24-hour periods, preventing incorrect billing for <br>short-term rentals.**

[Modules/Booking/app/Traits/HasPricingRentalCalculation.php [188-198]](https://github.com/mitchdesigns-com/Ecral-be/pull/389/files#diff-28acbd76959b9d1283fb221ddcc40b38c6e9492e1f4ec8002a3ecbadd6ff6110R188-R198)

```diff
 protected function calculateRentalDays($pickup_date, $dropOff_date): int
 {
     if (empty($pickup_date) || empty($dropOff_date)) {
         return 1;
     }
 
     $pickupDate = Carbon::parse($pickup_date);
     $dropOffDate = Carbon::parse($dropOff_date);
 
-    return $pickupDate->diffInDays($dropOffDate) + 1;
+    if ($pickupDate->gte($dropOffDate)) {
+        return 1;
+    }
+
+    $hours = $pickupDate->diffInHours($dropOffDate);
+    
+    // If there's any remainder of hours, it counts as an additional day.
+    return (int) ceil($hours / 24.0);
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=3 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly points out a potential billing inaccuracy in the `calculateRentalDays` method and proposes a more precise calculation based on 24-hour periods, which improves business logic.


</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Fix incorrect date comparison logic</summary>

___

**To prevent premature expiration of bookings, modify the query to compare the <br><code>dropoff_date</code> with the current date (<code>toDateString()</code>) instead of the current <br>datetime.**

[app/Console/Commands/UpdateExpiredRentalBookings.php [21-25]](https://github.com/mitchdesigns-com/Ecral-be/pull/389/files#diff-136695242bd4454463cdd5e03e173a2fa666af27aedf2437dccb058c2c6059deR21-R25)

```diff
+$today = Carbon::now()->toDateString();
+
 $bookings = DB::table('rental_bookings')
     ->where('status', 'pending')
-    ->where('dropoff_date', '<', $now)
+    ->where('dropoff_date', '<', $today)
     ->where('payment_status', '!=', 'fully-paid')
     ->get();
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies a bug where comparing a `DATE` column with a `DATETIME` value can lead to bookings being marked as expired prematurely on their dropoff day, which contradicts the command's description.

</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Implement a centralized activity logging service</summary>

___

**Refactor the activity logging implementation to use Laravel's event system <br>instead of direct static calls to <code>ActivityLogService</code>. This will decouple the <br>business logic from the logging concern, improving modularity.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/389/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R197-R203">Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [197-203]</a>
</summary>



```php
            ActivityLogService::log('limousine_booking_created', $data->customer, $data, [
                'booking_number' => $data->booking_number,
                'total_amount' => $data->total_amount,
                'trip_type' => $serviceSelection['trip_type'],
                'pickup_date' => $tripInformation['pickup_date'],
                'pickup_time' => $tripInformation['pickup_time'],
            ]);
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/389/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R191-R197">Modules/Booking/app/Http/Services/Admin/RentalBookingService.php [191-197]</a>
</summary>



```php
            ActivityLogService::log('rental_booking_created', $booking->customer, $booking, [
                'booking_number' => $booking->number,
                'total_amount' => $booking->total_amount,
                'pickup_date' => $booking->pickup_date->toISOString(),
                'dropoff_date' => $booking->dropoff_date->toISOString(),
                'rental_class_id' => $booking->rental_class_id,
            ]);
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In a service class, e.g., LimousineBookingService.php
class LimousineBookingService
{
    public function create($request)
    {
        // ... business logic to create a booking ...
        $booking = $this->limousineBookingRepository->create($bookingData);

        // Direct, coupled call to the logging service
        ActivityLogService::log(
            'limousine_booking_created',
            $booking->customer,
            $booking,
            ['booking_number' => $booking->booking_number]
        );

        DB::commit();
        return ['data' => $booking];
    }
}

```



#### After:
```php
// In a service class, e.g., LimousineBookingService.php
class LimousineBookingService
{
    public function create($request)
    {
        // ... business logic to create a booking ...
        $booking = $this->limousineBookingRepository->create($bookingData);

        // Decoupled: Dispatch an event
        event(new LimousineBookingCreated($booking));

        DB::commit();
        return ['data' => $booking];
    }
}

// In a new Listener class
class LogLimousineBookingCreation
{
    public function handle(LimousineBookingCreated $event)
    {
        $booking = $event->booking;
        ActivityLogService::log('limousine_booking_created', $booking->customer, $booking, ['booking_number' => $booking->booking_number]);
    }
}

```




<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a tight coupling issue and proposes a standard, superior architectural pattern (events/listeners) that would improve modularity and maintainability across many services modified in this PR.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Avoid redundant database queries</summary>

___

**Refactor the <code>handleLoyaltyPoints</code> and <code>calculateEarnedPoints</code> methods to eliminate <br>a redundant database query by fetching the customer data once and passing the <br>object.**

[app/Http/Traits/HandlesLoyaltyPoints.php [10-41]](https://github.com/mitchdesigns-com/Ecral-be/pull/389/files#diff-1166c9be4d5bfbafb63d3d1783ad6a560fce8d05944c717a1b7a612737bc3e53R10-R41)

```diff
 protected function handleLoyaltyPoints(int $customerId, float $payableAmount, CustomerService $customerService): int
 {
-    $earnedPoints = $this->calculateEarnedPoints($customerId, $payableAmount, $customerService);
+    $customerData = $customerService->findById($customerId);
+    if ($customerData['error'] || !$customerData['data']) {
+        return 0;
+    }
+    $customer = $customerData['data'];
+
+    $earnedPoints = $this->calculateEarnedPoints($customer, $payableAmount);
 
     if ($earnedPoints <= 0) {
         return 0;
     }
 
-    $customerData = $customerService->findById($customerId);
-    if ($customerData['error'] || !$customerData['data']) {
+    $customer->increment('points', $earnedPoints);
+    $customer->increment('lifetime_points', $earnedPoints);
+
+    $this->assignMembershipByPoints($customer);
+
+    return $earnedPoints;
+}
+
+protected function calculateEarnedPoints($customer, float $payableAmount): int
+{
+    if (!$customer->membership || !isset($customer->membership->egp_to_points)) {
+        return 0;
+    }
+    $pointsPerEgp = (int) $customer->membership->egp_to_points;
+
+    if ($pointsPerEgp <= 0) {
         return 0;
     }
 
-    $customer = $customerData['data'];
-...
+    $payableAmount = max(0, $payableAmount);
+    $var = (int) ($payableAmount * $pointsPerEgp);
+    return $var;
 }
 
-protected function calculateEarnedPoints(int $customerId, float $payableAmount, CustomerService $customerService): int
-{
-    $customerData = $customerService->findById($customerId);
-    if ($customerData['error'] || !$customerData['data']) {
-        return 0;
-    }
-
-    $customer = $customerData['data'];
-...
-}
-
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly identifies a redundant database call and proposes a valid refactoring to improve performance by fetching the customer data only once.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
