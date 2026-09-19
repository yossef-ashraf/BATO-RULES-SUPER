# mitchdesigns-com/Ecral-be #758 — calculate rental pricing in website base on new rules

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/758
- **اتعمل:** 2026-01-12T12:12:38Z · **آخر تحديث:** 2026-01-12T13:06:02Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-12T12:13:10Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/b2ccc90c558f4f1564260e48d495312b7b16bfb6 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td>🟢</td><td><details><summary><strong>No security concerns identified</strong></summary>
No security vulnerabilities detected by AI analysis. Human verification advised for critical code.
</details></td></tr>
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
<details><summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td>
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
<tr><td rowspan=2>⚪</td>
<td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/758/files#diff-28acbd76959b9d1283fb221ddcc40b38c6e9492e1f4ec8002a3ecbadd6ff6110R314-R318'><strong>Duration edge cases</strong></a>: The new extra-hours logic uses <code>diffInMinutes()</code> and computes <code>$fullDays</code>/<code>$remainderHours</code> <br>without explicitly handling invalid or reversed date ranges (e.g., dropoff before pickup) <br>which could silently produce unintended pricing results depending on Carbon&#x27;s <br>absolute-diff behavior.<br>
<details open><summary>Referred Code</summary>

```php
$totalMinutes = $pickupDate->diffInMinutes($dropOffDate);
$fullDays = floor($totalMinutes / 1440);
$remainderMinutes = $totalMinutes % 1440;
$remainderHours = $remainderMinutes / 60;

```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/758/files#diff-28acbd76959b9d1283fb221ddcc40b38c6e9492e1f4ec8002a3ecbadd6ff6110R302-R306'><strong>Missing input validation</strong></a>: New logic directly dereferences nested inputs like <br><code>booking_details.pickup_date</code>/<code>dropoff_date</code> and performs pricing calculations without <br>validating presence/format/order, which can cause runtime issues or incorrect pricing if <br>upstream validation is absent.<br>
<details open><summary>Referred Code</summary>

```php
$pickupDate = Carbon::parse($data['booking_details']['pickup_date']);
$dropOffDate = Carbon::parse($data['booking_details']['dropoff_date']);

$rentalPrice = $this->getRentalPrice($data);

```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>

<tr><td align="center" colspan="2">

<!-- placeholder --> <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
<details><summary>Compliance status legend</summary>
🟢 - Fully Compliant<br>
🟡 - Partial Compliant<br>
🔴 - Not Compliant<br>
⚪ - Requires Further Human Verification<br>
🏷️ - Compliance label<br>
</details>

### qodo-code-review[bot] · 2026-01-12T12:14:28Z
## PR Code Suggestions ✨

<!-- b2ccc90 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=3>Possible issue</td>
<td>



<details><summary>Fix inconsistent pricing for short-term rentals</summary>

___

**Modify the pricing logic to correctly apply the grace period, half-day, and <br>full-day rules for rentals that are shorter than 24 hours. Currently, they are <br>incorrectly charged a minimum of one full day.**

[Modules/Booking/app/Traits/HasPricingRentalCalculation.php [332-356]](https://github.com/mitchdesigns-com/Ecral-be/pull/758/files#diff-28acbd76959b9d1283fb221ddcc40b38c6e9492e1f4ec8002a3ecbadd6ff6110R332-R356)

```diff
-if ($fullDays >= 1) {
-    if ($remainderHours > 2 && $remainderHours <= 6) {
+// 2. Extra Time Logic (Grace Period: <= 2h, Half Day: 2-6h, Full Day: > 6h)
+if ($fullDays < 1) {
+    // Rental is less than a day
+    $pricingPeriod = $this->getPricingPeriodForDate($rentalPrice->id, $pickupDate);
+    if ($pricingPeriod) {
+        if ($remainderHours <= 2) { // Grace period, but minimum charge might apply
+            // Assuming a minimum charge is desired even for <2h, could be 0 or half-day
+            // For this example, let's assume minimum is half-day charge for < 24h rentals
+            $fee = round($pricingPeriod->$mileage_option / 2, 2);
+            $totalPrice += $fee;
+            $extraHoursFee += $fee;
+        } elseif ($remainderHours > 2 && $remainderHours <= 6) { // Half-day
+            $fee = round($pricingPeriod->$mileage_option / 2, 2);
+            $totalPrice += $fee;
+            $extraHoursFee += $fee;
+        } else { // Full-day
+            $fee = round($pricingPeriod->$mileage_option, 2);
+            $totalPrice += $fee;
+            $extraHoursFee += $fee;
+        }
+    }
+} else {
+    // Rental is one day or more
+    if ($remainderHours > 2 && $remainderHours <= 6) { // Half-day
         $extraDayDate = $pickupDate->copy()->addDays($fullDays);
         $pricingPeriod = $this->getPricingPeriodForDate($rentalPrice->id, $extraDayDate);
         if ($pricingPeriod) {
             $fee = round($pricingPeriod->$mileage_option / 2, 2);
             $totalPrice += $fee;
             $extraHoursFee += $fee;
         }
-    } elseif ($remainderHours > 6) {
+    } elseif ($remainderHours > 6) { // Full-day
         $extraDayDate = $pickupDate->copy()->addDays($fullDays);
         $pricingPeriod = $this->getPricingPeriodForDate($rentalPrice->id, $extraDayDate);
         if ($pricingPeriod) {
             $fee = round($pricingPeriod->$mileage_option, 2);
             $totalPrice += $fee;
             $extraHoursFee += $fee;
         }
     }
-} else {
-    // Minimum 1 Day Charge
-    $pricingPeriod = $this->getPricingPeriodForDate($rentalPrice->id, $pickupDate);
-    if ($pricingPeriod) {
-        $totalPrice += round($pricingPeriod->$mileage_option, 2);
-    }
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This suggestion correctly identifies a critical logic flaw in the new pricing implementation where sub-day rentals are incorrectly charged a full day's rate, ignoring the new tiered pricing rules. Applying this fix is essential for the feature to work as intended.


</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Correctly report extra hours in results</summary>

___

**Modify the return statement to always report the actual <code>remainderHours</code> as <br><code>extra_hours</code>, even for rentals shorter than one day, to provide an accurate price <br>breakdown.**

[Modules/Booking/app/Traits/HasPricingRentalCalculation.php [358-362]](https://github.com/mitchdesigns-com/Ecral-be/pull/758/files#diff-28acbd76959b9d1283fb221ddcc40b38c6e9492e1f4ec8002a3ecbadd6ff6110R358-R362)

```diff
 return [
     'base_price' => $totalPrice,
-    'extra_hours' => ($fullDays >= 1) ? round($remainderHours, 1) : 0,
+    'extra_hours' => round($remainderHours, 1),
     'extra_hours_fee' => $extraHoursFee
 ];
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies that `extra_hours` are inaccurately reported as 0 for sub-day rentals, which is misleading in the pricing breakdown. The proposed change ensures the returned data is accurate and transparent for the user.


</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>support grace period in day count</summary>

___

**In <code>calculateRentalDays</code>, return 0 days for bookings that are 2 hours or less to <br>align with the "free grace period" pricing rule.**

[Modules/Booking/app/Traits/HasPricingRentalCalculation.php [469-471]](https://github.com/mitchdesigns-com/Ecral-be/pull/758/files#diff-28acbd76959b9d1283fb221ddcc40b38c6e9492e1f4ec8002a3ecbadd6ff6110R469-R471)

```diff
 if ($fullDays == 0) {
-    return 1; // Minimum 1 day
+    // Grace period: no full booking day
+    if ($remainderHours <= 2) {
+        return 0;
+    }
+    return 1; // Otherwise charge as one day
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: This suggestion correctly points out an inconsistency between the day calculation and the new pricing rules. Aligning the day count to be 0 for rentals within the 2-hour grace period improves the overall consistency and accuracy of the booking data.


</details></details></td><td align=center>Low

</td></tr><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Centralize duplicated rental duration logic</summary>

___

**The logic for calculating rental duration (full days and remainder hours) is <br>repeated in <code>calculateBasePricing</code> and <code>calculateRentalDays</code>. This should be <br>extracted into a single private helper method to avoid duplication and improve <br>maintainability.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/758/files#diff-28acbd76959b9d1283fb221ddcc40b38c6e9492e1f4ec8002a3ecbadd6ff6110R314-R317">Modules/Booking/app/Traits/HasPricingRentalCalculation.php [314-317]</a>
</summary>



```php
        $totalMinutes = $pickupDate->diffInMinutes($dropOffDate);
        $fullDays = floor($totalMinutes / 1440);
        $remainderMinutes = $totalMinutes % 1440;
        $remainderHours = $remainderMinutes / 60;
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/758/files#diff-28acbd76959b9d1283fb221ddcc40b38c6e9492e1f4ec8002a3ecbadd6ff6110R464-R467">Modules/Booking/app/Traits/HasPricingRentalCalculation.php [464-467]</a>
</summary>



```php
        $totalMinutes = $pickupDate->diffInMinutes($dropOffDate);
        $fullDays = floor($totalMinutes / 1440); // 1440 minutes in a day
        $remainderMinutes = $totalMinutes % 1440;
        $remainderHours = $remainderMinutes / 60;
```
</details>




### Solution Walkthrough:



#### Before:
```php
trait HasPricingRentalCalculation
{
    protected function calculateBasePricing(array $data): ?array
    {
        // ...
        $totalMinutes = $pickupDate->diffInMinutes($dropOffDate);
        $fullDays = floor($totalMinutes / 1440);
        $remainderHours = ($totalMinutes % 1440) / 60;
        // ... logic using fullDays and remainderHours
    }

    protected function calculateRentalDays($pickup_date, $dropOff_date): int
    {
        // ...
        $totalMinutes = $pickupDate->diffInMinutes($dropOffDate);
        $fullDays = floor($totalMinutes / 1440);
        $remainderHours = ($totalMinutes % 1440) / 60;
        // ... logic using fullDays and remainderHours
    }
}

```



#### After:
```php
trait HasPricingRentalCalculation
{
    private function getRentalDuration(Carbon $pickupDate, Carbon $dropOffDate): array
    {
        $totalMinutes = $pickupDate->diffInMinutes($dropOffDate);
        return [
            'fullDays' => floor($totalMinutes / 1440),
            'remainderHours' => ($totalMinutes % 1440) / 60,
        ];
    }

    protected function calculateBasePricing(array $data): ?array
    {
        $duration = $this->getRentalDuration($pickupDate, $dropOffDate);
        // ... logic using $duration['fullDays'] and $duration['remainderHours']
    }

    protected function calculateRentalDays($pickup_date, $dropOff_date): int
    {
        $duration = $this->getRentalDuration($pickupDate, $dropOffDate);
        // ... logic using $duration['fullDays'] and $duration['remainderHours']
    }
}

```




<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies duplicated business logic in `calculateBasePricing` and `calculateRentalDays`, and centralizing it into a helper method is a significant improvement for code maintainability and robustness.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
