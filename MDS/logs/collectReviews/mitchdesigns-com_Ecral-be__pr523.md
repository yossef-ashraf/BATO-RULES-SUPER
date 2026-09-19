# mitchdesigns-com/Ecral-be #523 — fix: correct date range query logic in rental pricing calculation

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/523
- **اتعمل:** 2025-11-06T10:31:08Z · **آخر تحديث:** 2025-11-12T08:17:12Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-11-06T10:31:30Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/a9f6f11befc2cfcd7b54a8d78912e10afac692e4 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td>🟢</td><td><details><summary><strong>No security concerns identified</strong></summary>
No security vulnerabilities detected by AI analysis. Human verification advised for critical code.
</details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary>🎫 <strong>No ticket provided </summary></strong>

    
- [ ] Create ticket/issue <!-- /create_ticket --create_ticket=true -->
    
</details></td></tr>
<tr><td colspan='2'><strong>Codebase Duplication Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>Codebase context is not defined </strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/core-abilities/rag_context_enrichment/'>guide</a> to enable codebase context checks.

</details></td></tr>
<tr><td colspan='2'><strong>Custom Compliance</strong></td></tr>
<tr><td rowspan=3>🟢</td><td>
<details><summary><strong>Generic: Meaningful Naming and Self-Documenting Code</strong></summary><br>

**Objective:** Ensure all identifiers clearly express their purpose and intent, making code <br>self-documenting<br>

**Status:** Passed<br>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:** Passed<br>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** Passed<br>
</details></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/523/files#diff-e5a3a55230ce8868e686eb5ca78ece3fe83d558e13acafa70a512db12c266c13R49-R54'><strong>No audit logs</strong></a>: The newly added date-range query and pricing period lookup perform critical business logic <br>without any logging of the action, user, or outcome.<br>
<details open><summary>Referred Code</summary>

```php
$pricingPeriod = $rentalPrice->pricingPeriods()
    ->where(function ($query) use ($startDate, $endDate) {
        $query->where('start_date', '<=', $endDate)
            ->where('end_date', '>=', $startDate);
    })
    ->first();
```

</details></details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/523/files#diff-e5a3a55230ce8868e686eb5ca78ece3fe83d558e13acafa70a512db12c266c13R37-R46'><strong>Edge cases unhandled</strong></a>: The code assumes valid dates and positive duration but does not handle invalid or reversed <br>dates, zero-day ranges, or missing inputs beyond returning empty arrays.<br>
<details open><summary>Referred Code</summary>

```php
$startDate = Carbon::parse($request->input('start_date'));
$endDate = Carbon::parse($request->input('end_date'));
$days = $startDate->diffInDays($endDate);

$officeId = $request->input('office_id');

$rentalPrice = $this->RentalPrices->where('office_id', $officeId)->first();

if (!$rentalPrice) {
    return [];
```

</details></details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/523/files#diff-e5a3a55230ce8868e686eb5ca78ece3fe83d558e13acafa70a512db12c266c13R37-R45'><strong>Missing validation</strong></a>: External inputs from the request (start_date, end_date, office_id) are parsed and used <br>directly in queries without explicit validation or sanitization in the shown changes.<br>
<details open><summary>Referred Code</summary>

```php
$startDate = Carbon::parse($request->input('start_date'));
$endDate = Carbon::parse($request->input('end_date'));
$days = $startDate->diffInDays($endDate);

$officeId = $request->input('office_id');

$rentalPrice = $this->RentalPrices->where('office_id', $officeId)->first();

if (!$rentalPrice) {
```

</details></details></td></tr>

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

### qodo-code-review[bot] · 2025-11-06T10:32:21Z
## PR Code Suggestions ✨

<!-- a9f6f11 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>✅ <s>Prevent non-deterministic pricing period selection</s></summary>

___

<details><summary><b>Suggestion Impact:</b></summary>Instead of simply picking the first overlapping period, the commit changed the logic to gather all overlapping pricing periods, iterate day-by-day from start to end, and select the applicable period for each day (using start_date/end_date checks). This deterministically resolves overlaps and avoids non-deterministic first() selection, aligning with the suggestion’s intent though implemented more comprehensively.


code diff:

```diff
+        $pricingPeriods = $rentalPrice->pricingPeriods()
+            ->where(function ($q) use ($startDate, $endDate) {
+                $q->where(function ($q2) use ($startDate, $endDate) {
+                    $q2->where('start_date', '<=', $startDate)
+                        ->where('end_date', '>=', $endDate);
+                })->orWhere(function ($q2) use ($endDate) {
+                    $q2->where('start_date', '<=', $endDate)
+                        ->where('end_date', '>=', $endDate);
+                })->orWhere(function ($q2) use ($startDate) {
+                    $q2->where('start_date', '<=', $startDate)
+                        ->where('end_date', '>=', $startDate);
+                })->orWhere(function ($q2) use ($startDate, $endDate) {
+                    $q2->where('start_date', '>=', $startDate)
+                        ->where('end_date', '<=', $endDate);
+                });
             })
-            ->first();
+            ->orderBy('start_date')
+            ->get();
 
-        if (!$pricingPeriod) {
+        if ($pricingPeriods->isEmpty()) {
             return [];
         }
+
+        $totalPrice = 0;
+        $currentDate = $startDate->copy();
+
+        while ($currentDate->lt($endDate)) {
+            $dayPeriod = $pricingPeriods->first(function ($period) use ($currentDate) {
+                return $currentDate->between(
+                    Carbon::parse($period->start_date),
+                    Carbon::parse($period->end_date)
+                );
+            });
+
+            if ($dayPeriod) {
+                $totalPrice += $dayPeriod->standard_package;
+            }
+
+            $currentDate->addDay();
+        }
+
+        $averagePrice = $days > 0 ? $totalPrice / $days : 0;
+
         return [
             'rental_days' => $days,
-            'base_price' => $pricingPeriod->standard_package,
-            'total_price' => $pricingPeriod->standard_package * $days
+            'base_price' => round($averagePrice, 2),
+            'total_price' => round($totalPrice, 2)
         ];
```

</details>


___

**To prevent non-deterministic pricing from overlapping periods, modify the query <br>to select the pricing period that is active on the rental's start date.**

[Modules/Vehicles/app/Http/Resources/RentalClass/Site/AvailableRentalClassResource.php [49-54]](https://github.com/mitchdesigns-com/Ecral-be/pull/523/files#diff-e5a3a55230ce8868e686eb5ca78ece3fe83d558e13acafa70a512db12c266c13R49-R54)

```diff
 $pricingPeriod = $rentalPrice->pricingPeriods()
-    ->where(function ($query) use ($startDate, $endDate) {
-        $query->where('start_date', '<=', $endDate)
-            ->where('end_date', '>=', $startDate);
-    })
+    ->where('start_date', '<=', $startDate)
+    ->where('end_date', '>=', $startDate)
     ->first();
```


`[Suggestion processed]`


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a potential bug where using `->first()` on overlapping date ranges can lead to non-deterministic pricing, and it proposes a more robust, deterministic solution.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
