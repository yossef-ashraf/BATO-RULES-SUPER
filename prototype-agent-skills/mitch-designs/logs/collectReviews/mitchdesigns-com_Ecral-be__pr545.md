# mitchdesigns-com/Ecral-be #545 — Enhance rental class pricing calculation with dynamic period pricing

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/545
- **اتعمل:** 2025-11-12T14:38:39Z · **آخر تحديث:** 2025-11-12T14:53:57Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-11-12T14:39:19Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/19f587094da778fb6147b3434d2bc6d05c692d73 -->
#### (Compliance updated until commit https://github.com/mitchdesigns-com/Ecral-be/commit/19f587094da778fb6147b3434d2bc6d05c692d73)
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
<tr><td rowspan=2>🟢</td><td>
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
<tr><td rowspan=4>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/545/files#diff-e5a3a55230ce8868e686eb5ca78ece3fe83d558e13acafa70a512db12c266c13R39-R104'><strong>Missing auditing</strong></a>: The new pricing calculation and validation paths perform critical pricing decisions and <br>early returns without any audit logging of inputs, user/context, or outcomes.<br>
<details open><summary>Referred Code</summary>

```php
if (!$startDate || !$endDate) {
    return [];
}
$startDateCarbon = Carbon::parse($startDate);
$endDateCarbon = Carbon::parse($endDate);
$days = $startDateCarbon->diffInDays($endDateCarbon);
$officeId = $this->additional['office_id'] ?? $request->input('office_id');

if (!$officeId) {
    return [];
}
$rentalPrice = $this->RentalPrices->where('office_id', $officeId)->first();

if (!$rentalPrice) {
    return [];
}

$pricingPeriods = $rentalPrice->pricingPeriods()
    ->where(function ($q) use ($startDate, $endDate) {
        $q->where(function ($q2) use ($startDate, $endDate) {
            $q2->where('start_date', '<=', $startDate)


 ... (clipped 45 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/545/files#diff-e5a3a55230ce8868e686eb5ca78ece3fe83d558e13acafa70a512db12c266c13R39-R77'><strong>Silent early returns</strong></a>: Multiple early returns on missing dates, office ID, or pricing periods return empty arrays <br>without conveying error context or reasons, hindering diagnosis.<br>
<details open><summary>Referred Code</summary>

```php
if (!$startDate || !$endDate) {
    return [];
}
$startDateCarbon = Carbon::parse($startDate);
$endDateCarbon = Carbon::parse($endDate);
$days = $startDateCarbon->diffInDays($endDateCarbon);
$officeId = $this->additional['office_id'] ?? $request->input('office_id');

if (!$officeId) {
    return [];
}
$rentalPrice = $this->RentalPrices->where('office_id', $officeId)->first();

if (!$rentalPrice) {
    return [];
}

$pricingPeriods = $rentalPrice->pricingPeriods()
    ->where(function ($q) use ($startDate, $endDate) {
        $q->where(function ($q2) use ($startDate, $endDate) {
            $q2->where('start_date', '<=', $startDate)


 ... (clipped 18 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/545/files#diff-e5a3a55230ce8868e686eb5ca78ece3fe83d558e13acafa70a512db12c266c13R39-R104'><strong>No structured logs</strong></a>: The new logic lacks any structured logging for pricing calculations or validation <br>outcomes, providing no safe observability for production debugging.<br>
<details open><summary>Referred Code</summary>

```php
if (!$startDate || !$endDate) {
    return [];
}
$startDateCarbon = Carbon::parse($startDate);
$endDateCarbon = Carbon::parse($endDate);
$days = $startDateCarbon->diffInDays($endDateCarbon);
$officeId = $this->additional['office_id'] ?? $request->input('office_id');

if (!$officeId) {
    return [];
}
$rentalPrice = $this->RentalPrices->where('office_id', $officeId)->first();

if (!$rentalPrice) {
    return [];
}

$pricingPeriods = $rentalPrice->pricingPeriods()
    ->where(function ($q) use ($startDate, $endDate) {
        $q->where(function ($q2) use ($startDate, $endDate) {
            $q2->where('start_date', '<=', $startDate)


 ... (clipped 45 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/545/files#diff-e5a3a55230ce8868e686eb5ca78ece3fe83d558e13acafa70a512db12c266c13R39-R69'><strong>Weak input checks</strong></a>: Inputs <code>start_date</code>, <code>end_date</code>, and <code>office_id</code> are only checked for presence and parsed <br>without validation of format, chronology, or authorization for the office, which may allow <br>invalid ranges.<br>
<details open><summary>Referred Code</summary>

```php
if (!$startDate || !$endDate) {
    return [];
}
$startDateCarbon = Carbon::parse($startDate);
$endDateCarbon = Carbon::parse($endDate);
$days = $startDateCarbon->diffInDays($endDateCarbon);
$officeId = $this->additional['office_id'] ?? $request->input('office_id');

if (!$officeId) {
    return [];
}
$rentalPrice = $this->RentalPrices->where('office_id', $officeId)->first();

if (!$rentalPrice) {
    return [];
}

$pricingPeriods = $rentalPrice->pricingPeriods()
    ->where(function ($q) use ($startDate, $endDate) {
        $q->where(function ($q2) use ($startDate, $endDate) {
            $q2->where('start_date', '<=', $startDate)


 ... (clipped 10 lines)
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

___

#### Previous compliance checks

<details>
<summary>Compliance check up to commit <a href='https://github.com/mitchdesigns-com/Ecral-be/commit/2c3ca49ee8646b502874029cb69e1b1b010edd67'>2c3ca49</a></summary><br>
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
<tr><td rowspan=1>🟢</td><td>
<details><summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=2>🔴</td>
<td><details>
<summary><strong>Generic: Meaningful Naming and Self-Documenting Code</strong></summary><br>

**Objective:** Ensure all identifiers clearly express their purpose and intent, making code <br>self-documenting<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/545/files#diff-e5a3a55230ce8868e686eb5ca78ece3fe83d558e13acafa70a512db12c266c13R35-R106'><strong>Ambiguous naming</strong></a>: Variable names like <code>days</code> and <code>averagePrice</code> are acceptable, but <code>getPricingWithCalculations</code> <br>and <code>dayPeriod</code> are vague and do not clearly convey intent or behavior across dynamic period <br>pricing.<br>
<details open><summary>Referred Code</summary>

```php
private function getPricingWithCalculations($request): array
{
    $startDate = $request->input('start_date');
    $endDate = $request->input('end_date');
    if (!$startDate || !$endDate) {
        return [];
    }
    $startDateCarbon = Carbon::parse($startDate);
    $endDateCarbon = Carbon::parse($endDate);
    $days = $startDateCarbon->diffInDays($endDateCarbon);
    $officeId = $this->additional['office_id'] ?? $request->input('office_id');

    if (!$officeId) {
        return [];
    }
    $rentalPrice = $this->RentalPrices->where('office_id', $officeId)->first();

    if (!$rentalPrice) {
        return [];
    }



 ... (clipped 51 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/545/files#diff-e5a3a55230ce8868e686eb5ca78ece3fe83d558e13acafa70a512db12c266c13R39-R106'><strong>Weak edge handling</strong></a>: The method silently returns empty arrays for several edge cases (missing dates, office ID, <br>no pricing periods) without logging or contextual error information, hindering diagnostics <br>and masking failures.<br>
<details open><summary>Referred Code</summary>

```php
if (!$startDate || !$endDate) {
    return [];
}
$startDateCarbon = Carbon::parse($startDate);
$endDateCarbon = Carbon::parse($endDate);
$days = $startDateCarbon->diffInDays($endDateCarbon);
$officeId = $this->additional['office_id'] ?? $request->input('office_id');

if (!$officeId) {
    return [];
}
$rentalPrice = $this->RentalPrices->where('office_id', $officeId)->first();

if (!$rentalPrice) {
    return [];
}

$pricingPeriods = $rentalPrice->pricingPeriods()
    ->where(function ($q) use ($startDate, $endDate) {
        $q->where(function ($q2) use ($startDate, $endDate) {
            $q2->where('start_date', '<=', $startDate)


 ... (clipped 47 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/545/files#diff-e5a3a55230ce8868e686eb5ca78ece3fe83d558e13acafa70a512db12c266c13R39-R106'><strong>No audit logs</strong></a>: The new pricing calculation logic performs non-trivial operations without emitting any <br>audit logs for critical actions or outcomes, and it&#x27;s unclear whether such logging is <br>required at this layer.<br>
<details open><summary>Referred Code</summary>

```php
if (!$startDate || !$endDate) {
    return [];
}
$startDateCarbon = Carbon::parse($startDate);
$endDateCarbon = Carbon::parse($endDate);
$days = $startDateCarbon->diffInDays($endDateCarbon);
$officeId = $this->additional['office_id'] ?? $request->input('office_id');

if (!$officeId) {
    return [];
}
$rentalPrice = $this->RentalPrices->where('office_id', $officeId)->first();

if (!$rentalPrice) {
    return [];
}

$pricingPeriods = $rentalPrice->pricingPeriods()
    ->where(function ($q) use ($startDate, $endDate) {
        $q->where(function ($q2) use ($startDate, $endDate) {
            $q2->where('start_date', '<=', $startDate)


 ... (clipped 47 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/545/files#diff-e5a3a55230ce8868e686eb5ca78ece3fe83d558e13acafa70a512db12c266c13R39-R106'><strong>No structured logs</strong></a>: No structured logging is added for key branches (missing inputs, no pricing periods), <br>making it unclear whether failures can be audited without risking sensitive data exposure <br>elsewhere.<br>
<details open><summary>Referred Code</summary>

```php
if (!$startDate || !$endDate) {
    return [];
}
$startDateCarbon = Carbon::parse($startDate);
$endDateCarbon = Carbon::parse($endDate);
$days = $startDateCarbon->diffInDays($endDateCarbon);
$officeId = $this->additional['office_id'] ?? $request->input('office_id');

if (!$officeId) {
    return [];
}
$rentalPrice = $this->RentalPrices->where('office_id', $officeId)->first();

if (!$rentalPrice) {
    return [];
}

$pricingPeriods = $rentalPrice->pricingPeriods()
    ->where(function ($q) use ($startDate, $endDate) {
        $q->where(function ($q2) use ($startDate, $endDate) {
            $q2->where('start_date', '<=', $startDate)


 ... (clipped 47 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/545/files#diff-e5a3a55230ce8868e686eb5ca78ece3fe83d558e13acafa70a512db12c266c13R37-R49'><strong>Input trust</strong></a>: The code parses dates and uses <code>office_id</code> from request/additional data without visible <br>validation or authorization checks in this diff, which may be handled elsewhere but isn’t <br>evident here.<br>
<details open><summary>Referred Code</summary>

```php
$startDate = $request->input('start_date');
$endDate = $request->input('end_date');
if (!$startDate || !$endDate) {
    return [];
}
$startDateCarbon = Carbon::parse($startDate);
$endDateCarbon = Carbon::parse($endDate);
$days = $startDateCarbon->diffInDays($endDateCarbon);
$officeId = $this->additional['office_id'] ?? $request->input('office_id');

if (!$officeId) {
    return [];
}
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>

<tr><td align="center" colspan="2">

 <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
</details>

### qodo-code-review[bot] · 2025-11-12T14:40:27Z
## PR Code Suggestions ✨

<!-- 2c3ca49 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Use start date for package pricing<!-- not_implemented --></summary>

___

**To ensure package pricing is accurate, fetch the <code>plus_package</code> and <code>open_package</code> <br>values from the specific pricing period that is active on the rental's start <br>date, rather than from the first available period in the collection.**

[Modules/Vehicles/app/Http/Resources/RentalClass/Site/AvailableRentalClassResource.php [104-105]](https://github.com/mitchdesigns-com/Ecral-be/pull/545/files#diff-e5a3a55230ce8868e686eb5ca78ece3fe83d558e13acafa70a512db12c266c13R104-R105)

```diff
-'plus_package' => $pricingPeriods->first()->plus_package ?? null,
-'open_package' => $pricingPeriods->first()->open_package ?? null,
+'plus_package' => $pricingPeriods->firstWhere(function ($period) use ($startDateCarbon) {
+    return $startDateCarbon->between(Carbon::parse($period->start_date), Carbon::parse($period->end_date));
+})->plus_package ?? null,
+'open_package' => $pricingPeriods->firstWhere(function ($period) use ($startDateCarbon) {
+    return $startDateCarbon->between(Carbon::parse($period->start_date), Carbon::parse($period->end_date));
+})->open_package ?? null,
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: This suggestion correctly identifies a potential logic bug where package prices could be taken from an incorrect pricing period. The proposed fix ensures that the package prices are from the period active at the rental's start date, which is more accurate.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Optimize price calculation loop performance</summary>

___

**Optimize the total price calculation by iterating through pricing periods <br>instead of individual days. This avoids a day-by-day loop and reduces date <br>parsing operations, improving performance for long rental periods.**

[Modules/Vehicles/app/Http/Resources/RentalClass/Site/AvailableRentalClassResource.php [79-96]](https://github.com/mitchdesigns-com/Ecral-be/pull/545/files#diff-e5a3a55230ce8868e686eb5ca78ece3fe83d558e13acafa70a512db12c266c13R79-R96)

```diff
-// Calculate total price by iterating through each day
+// Calculate total price by iterating through pricing periods
 $totalPrice = 0;
-$currentDate = $startDateCarbon->copy();
+$calculationDate = $startDateCarbon->copy();
 
-while ($currentDate->lt($endDateCarbon)) {
-    $dayPeriod = $pricingPeriods->first(function ($period) use ($currentDate) {
-        return $currentDate->between(
-            Carbon::parse($period->start_date),
-            Carbon::parse($period->end_date)
-        );
-    });
-
-    if ($dayPeriod) {
-        $totalPrice += $dayPeriod->standard_package;
+foreach ($pricingPeriods as $period) {
+    if ($calculationDate->gte($endDateCarbon)) {
+        break;
     }
 
-    $currentDate->addDay();
+    $periodStart = Carbon::parse($period->start_date);
+    $periodEnd = Carbon::parse($period->end_date);
+
+    // Determine the intersection of the current calculation window and the pricing period
+    $overlapStart = $calculationDate->max($periodStart);
+    $overlapEnd = $endDateCarbon->copy()->min($periodEnd->addDay());
+
+    if ($overlapStart->lt($overlapEnd)) {
+        $daysInPeriod = $overlapStart->diffInDays($overlapEnd);
+        if ($daysInPeriod > 0) {
+            $totalPrice += $daysInPeriod * $period->standard_package;
+            $calculationDate = $overlapEnd->copy();
+        }
+    }
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies a performance issue in the day-by-day price calculation and proposes a more efficient algorithm that iterates over pricing periods, which is a significant optimization for long rental durations.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
