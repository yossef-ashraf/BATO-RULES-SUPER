# mitchdesigns-com/Ecral-be #804 — fix(vehicles): improve rental class pricing calculation precision

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/804
- **اتعمل:** 2026-01-19T14:01:25Z · **آخر تحديث:** 2026-01-19T14:42:17Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-19T14:01:50Z
<pre>ⓘ Your approaching your monthly quota for Qodo. <a href="https://www.qodo.ai/pricing">Upgrade your plan</a></pre>

## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/2517de6587fcbb6ccd674ac7be87c895be0eea29 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td>🟢</td><td><details><summary><strong>No security concerns identified</strong></summary>
No security vulnerabilities detected by AI analysis. Human verification advised for critical code.
</details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>🟡</td>
<td>
<details>
<summary>🎫 <a href=https://github.com/mitchdesigns-com/Ecral-be/issues/789>#789</a></summary>
<table width='100%'><tbody>
</tbody></table>
</details>
</td></tr>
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

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/804/files#diff-e5a3a55230ce8868e686eb5ca78ece3fe83d558e13acafa70a512db12c266c13R50-R52'><strong>Unhandled date parsing</strong></a>: <code>Carbon::parse($startDate)</code> and <code>Carbon::parse($endDate)</code> operate on request-provided values <br>without visible validation/try-catch, so invalid date inputs may throw and bypass graceful <br>degradation.<br>
<details open><summary>Referred Code</summary>

```php
$startDateCarbon = Carbon::parse($startDate)->startOfDay();
$endDateCarbon = Carbon::parse($endDate)->startOfDay();
$days = max(1, $startDateCarbon->diffInDays($endDateCarbon));
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/804/files#diff-e5a3a55230ce8868e686eb5ca78ece3fe83d558e13acafa70a512db12c266c13R45-R52'><strong>Missing input validation</strong></a>: The new parsing logic consumes external inputs <code>start_date</code> and <code>end_date</code> without visible <br>format validation/sanitization, which may allow malformed values to trigger exceptions or <br>unexpected behavior unless validated upstream.<br>
<details open><summary>Referred Code</summary>

```php
$startDate = $request->input('start_date');
$endDate = $request->input('end_date');
if (!$startDate || !$endDate) {
    return [];
}
$startDateCarbon = Carbon::parse($startDate)->startOfDay();
$endDateCarbon = Carbon::parse($endDate)->startOfDay();
$days = max(1, $startDateCarbon->diffInDays($endDateCarbon));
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

### qodo-code-review[bot] · 2026-01-19T14:03:01Z
<pre>ⓘ Your approaching your monthly quota for Qodo. <a href="https://www.qodo.ai/pricing">Upgrade your plan</a></pre>

## PR Code Suggestions ✨

<!-- 2517de6 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=2>Possible issue</td>
<td>



<details><summary>Fix same-day rental price calculation</summary>

___

**To fix an incorrect price calculation for same-day rentals, replace the <code>while</code> <br>loop with a <code>do-while</code> loop to ensure the loop body executes at least once.**

[Modules/Vehicles/app/Http/Resources/RentalClass/Site/AvailableRentalClassResource.php [50-98]](https://github.com/mitchdesigns-com/Ecral-be/pull/804/files#diff-e5a3a55230ce8868e686eb5ca78ece3fe83d558e13acafa70a512db12c266c13R50-R98)

```diff
         $startDateCarbon = Carbon::parse($startDate)->startOfDay();
         $endDateCarbon = Carbon::parse($endDate)->startOfDay();
         $days = max(1, $startDateCarbon->diffInDays($endDateCarbon));
         $officeId = $this->officeId ?? $request->input('office_id');
         $basic_insurance = $this->basic_insurance;
 
         if (!$officeId) {
 ...
         // Calculate total price by iterating through each day
         $totalPrice = 0;
         $currentDate = $startDateCarbon->copy();
 
-        while ($currentDate->lt($endDateCarbon)) {
-            $dayPeriod = $pricingPeriods->first(function ($period) use ($currentDate) {
-                return $currentDate->between(
-                    Carbon::parse($period->start_date),
-                    Carbon::parse($period->end_date)
-                );
-            });
+        if ($days > 0) {
+            do {
+                $dayPeriod = $pricingPeriods->first(function ($period) use ($currentDate) {
+                    return $currentDate->between(
+                        Carbon::parse($period->start_date),
+                        Carbon::parse($period->end_date)
+                    );
+                });
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a critical bug where same-day rentals result in a zero price due to the `startOfDay()` change, and it provides a valid fix to ensure the pricing loop executes correctly.

</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Validate date ordering</summary>

___

**Add validation to ensure the <code>end_date</code> is not before the <code>start_date</code> and return <br>early if the date range is invalid.**

[Modules/Vehicles/app/Http/Resources/RentalClass/Site/AvailableRentalClassResource.php [50-51]](https://github.com/mitchdesigns-com/Ecral-be/pull/804/files#diff-e5a3a55230ce8868e686eb5ca78ece3fe83d558e13acafa70a512db12c266c13R50-R51)

```diff
-$startDateCarbon = Carbon::parse($startDate)->startOfDay();
-$endDateCarbon = Carbon::parse($endDate)->startOfDay();
+$parsedStart = Carbon::parse($startDate);
+$parsedEnd = Carbon::parse($endDate);
+if ($parsedEnd->lt($parsedStart)) {
+    return [];
+}
+$startDateCarbon = $parsedStart->startOfDay();
+$endDateCarbon = $parsedEnd->startOfDay();
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: This is a valuable suggestion for improving robustness by adding input validation to handle cases where the end date is before the start date, preventing potential miscalculations.

</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
