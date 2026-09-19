# mitchdesigns-com/Ecral-be #587 — feat(rental-class): add sorting functionality for available rental

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/587
- **اتعمل:** 2025-11-17T14:27:30Z · **آخر تحديث:** 2025-11-19T10:23:00Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-11-17T14:27:55Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/9881f96c1d89db4901c75c42c73bc3d430ed727a -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details><summary><strong>Pricing validation bypass</strong></summary><br>

<b>Description:</b> The helper computes min prices by taking min of raw fields <code>standard_package</code>, <code>plus_package</code>, <br>and <code>open_package</code> without validation or casting, which can coerce non-numeric or null <br>values into unexpected results (e.g., min([null,null,null]) => null then compared with <br>PHP_FLOAT_MAX becomes 0), potentially enabling price manipulation/undercharging if any <br>price field is unset or tampered via upstream data.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/587/files#diff-3cd1112220b1c4e9886121c9570109d3fc94cda4767fed5b39b81f1a229ba4e2R86-R104'>RentalClassRepository.php [86-104]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$minPrice = PHP_FLOAT_MAX;
foreach ($rentalClass->rentalPrices as $rentalPrice) {
    if ($rentalPrice->office_id != $office_id) {
        continue;
    }
    foreach ($rentalPrice->pricingPeriods as $period) {
        if ($period->start_date <= $end_date && $period->end_date >= $start_date) {
            $prices = [
                $period->standard_package,
                $period->plus_package,
                $period->open_package
            ];
            $periodMinPrice = min($prices);
            $minPrice = min($minPrice, $periodMinPrice);
        }
    }
}

return $minPrice === PHP_FLOAT_MAX ? 0 : $minPrice;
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
<tr><td>
<details><summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=2>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/587/files#diff-9602079f83294cccf07074fd66626050c26a8db18b88c53a5e93bdac08f3e52dR42-R49'><strong>Missing Auditing</strong></a>: The new sorting and retrieval of available rental classes do not include any audit logging <br>of the action (who requested, when, parameters used), which may be required for critical <br>read operations depending on policy.<br>
<details open><summary>Referred Code</summary>

```php
// Get rental classes that have available vehicles in the specified office and date range
$rentalClasses = $this->rentalClassRepository->getAvailableClassesForDateRange(
    $office_id,
    $start_date,
    $end_date,
    $request['vehicle_type_id'] ?? null,
    $request['sort_by'] ?? null
);
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/587/files#diff-3cd1112220b1c4e9886121c9570109d3fc94cda4767fed5b39b81f1a229ba4e2R84-R105'><strong>Edge Cases</strong></a>: The helper returns 0 when no overlapping prices exist which may conflate “no price <br>available” with a valid zero price and there is no error/empty-state handling for invalid <br>or out-of-range inputs.<br>
<details open><summary>Referred Code</summary>

```php
private function getMinPriceForClass($rentalClass, $office_id, $start_date, $end_date)
{
    $minPrice = PHP_FLOAT_MAX;
    foreach ($rentalClass->rentalPrices as $rentalPrice) {
        if ($rentalPrice->office_id != $office_id) {
            continue;
        }
        foreach ($rentalPrice->pricingPeriods as $period) {
            if ($period->start_date <= $end_date && $period->end_date >= $start_date) {
                $prices = [
                    $period->standard_package,
                    $period->plus_package,
                    $period->open_package
                ];
                $periodMinPrice = min($prices);
                $minPrice = min($minPrice, $periodMinPrice);
            }
        }
    }

    return $minPrice === PHP_FLOAT_MAX ? 0 : $minPrice;


 ... (clipped 1 lines)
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

### qodo-code-review[bot] · 2025-11-17T14:28:58Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Code Suggestions ✨

<!-- 9881f96 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Refactor sorting to use database queries</summary>

___

**The suggestion is to move the sorting logic from the application layer into the <br>database query. This would use database-level sorting, like <code>orderBy</code> and <br>subqueries for price, to improve performance instead of fetching all results and <br>sorting them in PHP.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/587/files#diff-3cd1112220b1c4e9886121c9570109d3fc94cda4767fed5b39b81f1a229ba4e2R58-R79">Modules/Vehicles/app/Http/Repositories/RentalClassRepository.php [58-79]</a>
</summary>



```php
        $results = $query->get();
        if ($sort_by && $results->isNotEmpty()) {
            switch ($sort_by) {
                case 'most_popular':
                    $results = $results->sortByDesc('rentalbookings_count');
                    break;
                case 'most_expensive':
                    $results = $results->sortByDesc(function ($rentalClass) use ($office_id, $start_date, $end_date) {
                        return $this->getMinPriceForClass($rentalClass, $office_id, $start_date, $end_date);
                    });

 ... (clipped 12 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
public function getAvailableClassesForDateRange(...)
{
    $query = $this->Model->with([...])->whereHas(...);

    if ($sort_by === 'most_popular') {
        $query->withCount('rentalbookings');
    }
    $results = $query->get(); // Fetch ALL results first

    if ($sort_by) {
        switch ($sort_by) { // Then sort in PHP
            case 'most_expensive':
                $results = $results->sortByDesc(function ($rentalClass) {
                    return $this->getMinPriceForClass($rentalClass, ...); // N+1 style calculation
                });
                break;
            // ... other cases
        }
    }
    return $results;
}

```



#### After:
```php
public function getAvailableClassesForDateRange(..., $sort_by = null)
{
    $query = $this->Model->with([...])->whereHas(...);

    switch ($sort_by) {
        case 'most_popular':
            $query->withCount('rentalbookings')->orderByDesc('rentalbookings_count');
            break;
        case 'most_expensive':
        case 'cheapest':
            // Use a subquery to calculate price in the DB
            $query->addSelect(['min_price' => ... subquery ...])
                  ->orderBy('min_price', $sort_by === 'most_expensive' ? 'desc' : 'asc');
            break;
        case 'newest':
            $query->orderByDesc('created_at');
            break;
    }

    return $query->get(); // Fetch sorted and paginated results from DB
}

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This suggestion correctly identifies a critical performance bottleneck where sorting is done in the application layer instead of the database, which is a significant design flaw that will not scale.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Prevent null prices from affecting minimum<!-- not_implemented --></summary>

___

**Before calculating the minimum price, filter out <code>null</code> values from the <code>$prices</code> <br>array to prevent <code>min()</code> from incorrectly treating them as zero.**

[Modules/Vehicles/app/Http/Repositories/RentalClassRepository.php [93-98]](https://github.com/mitchdesigns-com/Ecral-be/pull/587/files#diff-3cd1112220b1c4e9886121c9570109d3fc94cda4767fed5b39b81f1a229ba4e2R93-R98)

```diff
 $prices = [
     $period->standard_package,
     $period->plus_package,
     $period->open_package
 ];
-$periodMinPrice = min($prices);
+$filteredPrices = array_filter($prices);
+$periodMinPrice = $filteredPrices ? min($filteredPrices) : null;
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a potential bug where `null` package prices could be treated as `0` by `min()`, leading to incorrect price calculations, and provides a robust solution.

</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>✅ <s>Optimize sorting by using database queries<!-- not_implemented --></s></summary>

___

<details><summary><b>Suggestion Impact:</b></summary>The commit refactored sorting to the query level: it applies withCount and orderByDesc for 'most_popular' and an orderByDesc on created_at for 'newest', instead of sorting the fetched collection. It even extended DB-side sorting for cheapest/most_expensive by joining and ordering on a calculated price.


code diff:

```diff
+        switch ($sort_by) {
+            case 'most_popular':
+                $query->withCount('rentalbookings')->orderByDesc('rentalbookings_count');
+                break;
+            case 'newest':
+                $query->orderByDesc('rental_classes.created_at');
+                break;
+            case 'most_expensive':
+                $query->orderByDesc('calculated_price');
+                break;
+            case 'cheapest':
+                $query->orderBy('calculated_price');
+                break;
```

</details>


___

**To improve performance, refactor the sorting logic to use database-level <code>orderBy</code> <br>for 'most_popular' and 'newest' criteria, rather than sorting the results in the <br>application.**

[Modules/Vehicles/app/Http/Repositories/RentalClassRepository.php [59-79]](https://github.com/mitchdesigns-com/Ecral-be/pull/587/files#diff-3cd1112220b1c4e9886121c9570109d3fc94cda4767fed5b39b81f1a229ba4e2R59-R79)

```diff
-if ($sort_by && $results->isNotEmpty()) {
-    switch ($sort_by) {
-        case 'most_popular':
-            $results = $results->sortByDesc('rentalbookings_count');
-            break;
-        case 'most_expensive':
-            $results = $results->sortByDesc(function ($rentalClass) use ($office_id, $start_date, $end_date) {
-                return $this->getMinPriceForClass($rentalClass, $office_id, $start_date, $end_date);
-            });
-            break;
-        case 'cheapest':
-            $results = $results->sortBy(function ($rentalClass) use ($office_id, $start_date, $end_date) {
-                return $this->getMinPriceForClass($rentalClass, $office_id, $start_date, $end_date);
-            });
-            break;
-        case 'newest':
-            $results = $results->sortByDesc('created_at');
-            break;
-    }
-    $results = $results->values();
+if ($sort_by === 'most_popular') {
+    $query->withCount('rentalbookings')->orderByDesc('rentalbookings_count');
+} elseif ($sort_by === 'newest') {
+    $query->orderByDesc('created_at');
 }
 
+$results = $query->get();
+
+if ($results->isNotEmpty()) {
+    if ($sort_by === 'most_expensive') {
+        $results = $results->sortByDesc(function ($rentalClass) use ($office_id, $start_date, $end_date) {
+            return $this->getMinPriceForClass($rentalClass, $office_id, $start_date, $end_date);
+        })->values();
+    } elseif ($sort_by === 'cheapest') {
+        $results = $results->sortBy(function ($rentalClass) use ($office_id, $start_date, $end_date) {
+            return $this->getMinPriceForClass($rentalClass, $office_id, $start_date, $end_date);
+        })->values();
+    }
+}
+
```


`[Suggestion processed]`


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: This is a valid performance optimization that correctly suggests moving simple sorting operations to the database query, which is more efficient than sorting the fetched collection in PHP.

</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
