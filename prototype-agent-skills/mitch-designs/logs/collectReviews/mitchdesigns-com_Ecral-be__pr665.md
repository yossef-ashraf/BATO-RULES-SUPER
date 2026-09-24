# mitchdesigns-com/Ecral-be #665 — feat(booking): implement loyalty points calculation for all booking services

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/665
- **اتعمل:** 2025-12-01T09:48:50Z · **آخر تحديث:** 2025-12-02T08:16:06Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-12-01T09:49:23Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/3933ee90371b3d63168250bc7c4a8ae92b916e7c -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=2>⚪</td>
<td><details><summary><strong>Duplicate point awards
</strong></summary><br>

<b>Description:</b> Awarding loyalty points uses earned_points from bookings without verifying booking <br>integrity or idempotency, allowing repeated command runs to increment customer points <br>multiple times for the same booking if status isn't atomically guarded.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/665/files#diff-42db9827ef506fdd565e40bcee91ca186e2881b94b0055dbb8b44473cf3fabf7R37-R50'>ProcessCompletedBookings.php [37-50]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$bookings = RentalBooking::where('payment_status', 'fully-paid')
    ->where('dropoff_date', '<', now())
    ->whereIn('status', ['confirmed', 'in-progress', 'in-review'])
    ->get();

$count = 0;

foreach ($bookings as $booking) {
    try {
        DB::transaction(function () use ($booking) {
            if ($booking->earned_points > 0) {
                $customer = $booking->customer;
                $this->awardPointsToCustomer($customer, $booking->earned_points);
            }
```

</details></details></td></tr>
<tr><td><details><summary><strong>Sensitive information exposure
</strong></summary><br>

<b>Description:</b> ActivityLogService::log is called inside a transaction with interpolated booking number in <br>log messages, potentially exposing sensitive booking identifiers in logs; ensure logs are <br>appropriately restricted and sanitized.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/665/files#diff-42db9827ef506fdd565e40bcee91ca186e2881b94b0055dbb8b44473cf3fabf7R46-R61'>ProcessCompletedBookings.php [46-61]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
DB::transaction(function () use ($booking) {
    if ($booking->earned_points > 0) {
        $customer = $booking->customer;
        $this->awardPointsToCustomer($customer, $booking->earned_points);
    }

    $booking->update(['status' => 'completed']);

    ActivityLogService::log(
        'Booking Activity',
        'rental_booking_completed',
        "Rental booking #{$booking->number} completed and {$booking->earned_points} points awarded",
        null,
        $booking,
        ['points_awarded' => $booking->earned_points]
    );
```

</details></details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>🟡</td>
<td>
<details>
<summary>🎫 <a href=https://github.com/mitchdesigns-com/Ecral-be/issues/402>#402</a></summary>
<table width='100%'><tbody>
<tr><td rowspan=3>🟢</td>
<td>Recalculate earned loyalty points when an existing rental booking is extended so points <br>reflect the new total amount.</td></tr>
<tr><td>Ensure earned loyalty points update proportionally to the new total after modifying a <br>booking’s extras.</td></tr>
<tr><td>Earned loyalty points should be calculated based on customer ID and total booking amount <br>during booking creation.</td></tr>
<tr><td rowspan=1>⚪</td>
<td>The Admin Panel booking details should reflect updated earned loyalty points after <br>extensions or changes.</td></tr>
</tbody></table>
</details>
</td></tr>
<tr><td colspan='2'><strong>Codebase Duplication Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>Codebase context is not defined </strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/core-abilities/rag_context_enrichment/'>guide</a> to enable codebase context checks.

</details></td></tr>
<tr><td colspan='2'><strong>Custom Compliance</strong></td></tr>
<tr><td rowspan=3>🟢</td><td>
<details><summary><strong>Generic: Meaningful Naming and Self-Documenting Code</strong></summary><br>

**Objective:** Ensure all identifiers clearly express their purpose and intent, making code <br>self-documenting<br>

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
<tr><td rowspan=3>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/665/files#diff-42db9827ef506fdd565e40bcee91ca186e2881b94b0055dbb8b44473cf3fabf7R84-R101'><strong>Partial auditing</strong></a>: The command logs activity for completed bookings but new mutations like recalculating and <br>updating &#x27;earned_points&#x27; in services are not explicitly audited in the added <br>code, which may leave gaps in reconstructing events.<br>
<details open><summary>Referred Code</summary>

```php
foreach ($bookings as $booking) {
    try {
        DB::transaction(function () use ($booking) {
            if ($booking->earned_points > 0) {
                $customer = $booking->customer;
                $this->awardPointsToCustomer($customer, $booking->earned_points);
            }

            $booking->update(['status' => 'completed']);

            ActivityLogService::log(
                'Booking Activity',
                'limousine_booking_completed',
                "Limousine booking #{$booking->number} completed and {$booking->earned_points} points awarded",
                null,
                $booking,
                ['points_awarded' => $booking->earned_points]
            );
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/665/files#diff-42db9827ef506fdd565e40bcee91ca186e2881b94b0055dbb8b44473cf3fabf7R65-R67'><strong>Generic catch</strong></a>: The command swallows exceptions by only logging a generic error message without context <br>like booking IDs in structured form or retry/backoff, which may hinder diagnostics though <br>IDs are included in the string.<br>
<details open><summary>Referred Code</summary>

```php
} catch (Exception $e) {
    Log::error("Error processing rental booking #{$booking->number}: " . $e->getMessage());
}
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/665/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R208-R213'><strong>Points trust</strong></a>: Newly added earned points calculations trust request-derived totals without visible <br>validation in the diff, potentially allowing tampering if upstream validation is <br>insufficient.<br>
<details open><summary>Referred Code</summary>

```php
$earnedPoints = $this->calculateEarnedPoints($request['customer_id'], $calculatedData['total_amount'], $this->customerService);
$bookingData['earned_points'] = $earnedPoints;
$bookingData['subtotal'] = $calculatedData['subtotal'];
$bookingData['extras_fees'] = $calculatedData['extra_amount'];
$bookingData['total_amount'] = $calculatedData['total_amount'];
$bookingData['payment_status'] = $paymentMethodCode == 'cash' ? 'not-paid' : $paymentAndNotes['payment_status'];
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

### qodo-code-review[bot] · 2025-12-01T09:50:27Z
## PR Code Suggestions ✨

<!-- 3933ee9 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Decouple point awarding from status updates</summary>

___

**Decouple the logic for awarding loyalty points from updating a booking's status <br>in the <code>ProcessCompletedBookings</code> command. This prevents cases where points are <br>not awarded if a booking is marked 'completed' by a different process.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/665/files#diff-42db9827ef506fdd565e40bcee91ca186e2881b94b0055dbb8b44473cf3fabf7R37-R52">app/Console/Commands/ProcessCompletedBookings.php [37-52]</a>
</summary>



```php
        $bookings = RentalBooking::where('payment_status', 'fully-paid')
            ->where('dropoff_date', '<', now())
            ->whereIn('status', ['confirmed', 'in-progress', 'in-review'])
            ->get();

        $count = 0;

        foreach ($bookings as $booking) {
            try {
                DB::transaction(function () use ($booking) {

 ... (clipped 6 lines)
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/665/files#diff-42db9827ef506fdd565e40bcee91ca186e2881b94b0055dbb8b44473cf3fabf7R75-R92">app/Console/Commands/ProcessCompletedBookings.php [75-92]</a>
</summary>



```php
        $bookings = LimousineBooking::where('payment_status', 'fully-paid')
            ->whereHas('trips', function ($query) {
                $query->where('date', '<', now()->toDateString());
            })
            ->whereIn('status', ['confirmed'])
            ->get();

        $count = 0;

        foreach ($bookings as $booking) {

 ... (clipped 8 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In ProcessCompletedBookings command
function processRentalBookings() {
  // Query relies on pre-completed statuses
  $bookings = RentalBooking::where('payment_status', 'fully-paid')
      ->where('dropoff_date', '<', now())
      ->whereIn('status', ['confirmed', 'in-progress', 'in-review'])
      ->get();

  foreach ($bookings as $booking) {
    DB::transaction(function () use ($booking) {
      // 1. Award points
      $this->awardPointsToCustomer($customer, $booking->earned_points);
      // 2. Update status
      $booking->update(['status' => 'completed']);
    });
  }
}

```



#### After:
```php
// In ProcessCompletedBookings command
// Assumes a `points_awarded` flag is added to the booking model
function processRentalBookings() {
  // Query for completed bookings that haven't had points awarded
  $bookings = RentalBooking::where('status', 'completed')
      ->where('points_awarded', false)
      ->get();

  foreach ($bookings as $booking) {
    DB::transaction(function () use ($booking) {
      // 1. Award points
      $this->awardPointsToCustomer($customer, $booking->earned_points);
      // 2. Mark points as awarded
      $booking->update(['points_awarded' => true]);
    });
  }
}

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a critical design flaw where awarding points is tightly coupled with updating the booking status, which could result in customers not receiving points if the booking is completed via another process.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Fix premature loyalty point awards<!-- not_implemented --></summary>

___

**Change the limousine booking query from <code>whereHas</code> to <code>whereDoesntHave</code> to ensure <br>all trips are in the past before marking a booking as completed, fixing a bug <br>with multi-trip bookings.**

[app/Console/Commands/ProcessCompletedBookings.php [75-80]](https://github.com/mitchdesigns-com/Ecral-be/pull/665/files#diff-42db9827ef506fdd565e40bcee91ca186e2881b94b0055dbb8b44473cf3fabf7R75-R80)

```diff
 $bookings = LimousineBooking::where('payment_status', 'fully-paid')
-    ->whereHas('trips', function ($query) {
-        $query->where('date', '<', now()->toDateString());
+    ->whereDoesntHave('trips', function ($query) {
+        $query->where('date', '>=', now()->toDateString());
     })
     ->whereIn('status', ['confirmed'])
     ->get();
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a critical bug in the business logic for multi-trip bookings, where points could be awarded prematurely, and proposes an accurate fix.

</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Refactor to reduce code duplication<!-- not_implemented --></summary>

___

**Refactor the <code>processRentalBookings</code> and <code>processLimousineBookings</code> methods by <br>extracting their duplicated logic into a single private helper method to improve <br>code maintainability.**

[app/Console/Commands/ProcessCompletedBookings.php [35-111]](https://github.com/mitchdesigns-com/Ecral-be/pull/665/files#diff-42db9827ef506fdd565e40bcee91ca186e2881b94b0055dbb8b44473cf3fabf7R35-R111)

```diff
 private function processRentalBookings(): int
 {
     $bookings = RentalBooking::where('payment_status', 'fully-paid')
         ->where('dropoff_date', '<', now())
         ->whereIn('status', ['confirmed', 'in-progress', 'in-review'])
         ->get();
 
-    $count = 0;
-
-    foreach ($bookings as $booking) {
-        try {
-            DB::transaction(function () use ($booking) {
-                if ($booking->earned_points > 0) {
-                    $customer = $booking->customer;
-                    $this->awardPointsToCustomer($customer, $booking->earned_points);
-                }
-
-                $booking->update(['status' => 'completed']);
-
-                ActivityLogService::log(
-                    'Booking Activity',
-                    'rental_booking_completed',
-                    "Rental booking #{$booking->number} completed and {$booking->earned_points} points awarded",
-                    null,
-                    $booking,
-                    ['points_awarded' => $booking->earned_points]
-                );
-            });
-
-            $count++;
-        } catch (Exception $e) {
-            Log::error("Error processing rental booking #{$booking->number}: " . $e->getMessage());
-        }
-    }
-
-    return $count;
+    return $this->processBookings($bookings, 'rental');
 }
 
 private function processLimousineBookings(): int
 {
     $bookings = LimousineBooking::where('payment_status', 'fully-paid')
         ->whereHas('trips', function ($query) {
             $query->where('date', '<', now()->toDateString());
         })
         ->whereIn('status', ['confirmed'])
         ->get();
 
+    return $this->processBookings($bookings, 'limousine');
+}
+
+private function processBookings($bookings, string $bookingType): int
+{
     $count = 0;
-
     foreach ($bookings as $booking) {
         try {
             DB::transaction(function () use ($booking) {
-                if ($booking->earned_points > 0) {
-                    $customer = $booking->customer;
-                    $this->awardPointsToCustomer($customer, $booking->earned_points);
+                if ($booking->earned_points > 0 && $booking->customer) {
+                    $this->awardPointsToCustomer($booking->customer, $booking->earned_points);
                 }
 
                 $booking->update(['status' => 'completed']);
 
                 ActivityLogService::log(
                     'Booking Activity',
-                    'limousine_booking_completed',
-                    "Limousine booking #{$booking->number} completed and {$booking->earned_points} points awarded",
+                    "{$bookingType}_booking_completed",
+                    ucfirst($bookingType) . " booking #{$booking->number} completed and {$booking->earned_points} points awarded",
                     null,
                     $booking,
                     ['points_awarded' => $booking->earned_points]
                 );
             });
-
             $count++;
         } catch (Exception $e) {
-            Log::error("Error processing limousine booking #{$booking->number}: " . $e->getMessage());
+            Log::error("Error processing {$bookingType} booking #{$booking->number}: " . $e->getMessage());
         }
     }
-
     return $count;
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly identifies significant code duplication and proposes a valid refactoring using a shared helper method, which improves code quality and future maintainability.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
