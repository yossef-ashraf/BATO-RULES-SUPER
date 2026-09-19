# mitchdesigns-com/Ecral-be #698 — feat(rental-booking): add pickup date-based pricing period selection

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/698
- **اتعمل:** 2025-12-09T11:13:15Z · **آخر تحديث:** 2025-12-09T11:48:15Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-12-09T11:13:41Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/403b69856ded7cb8acceb5027949b0a98fa07dd6 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td>🟢</td><td><details><summary><strong>No security concerns identified</strong></summary>
No security vulnerabilities detected by AI analysis. Human verification advised for critical code.
</details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>🟡</td>
<td>
<details>
<summary>🎫 <a href=https://github.com/mitchdesigns-com/Ecral-be/issues/687>#687</a></summary>
<table width='100%'><tbody>
<tr><td rowspan=1>🟢</td>
<td>The logic should correctly select pricing by matching the pickup date within a pricing <br>period date range, with a sensible fallback when no match exists.</td></tr>
<tr><td rowspan=3>⚪</td>
<td>Mileage package prices must be calculated dynamically based on the configured pricing <br>period for the selected rental dates and office.</td></tr>
<tr><td>API should return the mileage package prices entered in the backend admin panel for the <br>relevant period.</td></tr>
<tr><td>Frontend should display mileage package values coming dynamically from the API without <br>using static fallback values.</td></tr>
</tbody></table>
</details>
</td></tr>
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

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/698/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR732-R761'><strong>Limited audit logs</strong></a>: The new date parsing adds error logs but there is no clear audit trail for critical user <br>actions or outcomes beyond error cases, making it unclear if booking pricing decisions are <br>logged for traceability.<br>
<details open><summary>Referred Code</summary>

```php
$pickupDate = null;
if (!empty($dateParams['pickup_date'])) {
    try {
        $pickupDate = Carbon::parse($dateParams['pickup_date']);
    } catch (Exception $e) {
        Log::error('Error parsing pickup date: ' . $e->getMessage());
    }
}

foreach ($rentalPricesForMileage as $rentalPrice) {
    if ($rentalPrice && $rentalPrice->pricingPeriods && $rentalPrice->pricingPeriods->isNotEmpty()) {
        $matchingPeriod = null;
        if ($pickupDate) {
            foreach ($rentalPrice->pricingPeriods as $period) {
                $startDate = Carbon::parse($period->start_date);
                $endDate = Carbon::parse($period->end_date);
                if ($pickupDate->between($startDate, $endDate)) {
                    $matchingPeriod = $period;
                    break;
                }
            }


 ... (clipped 9 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/698/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R1132-R1139'><strong>Silent date parse</strong></a>: Date parsing failures are logged but the method proceeds with null targetDate and falls <br>back silently, which may mask input issues without surfacing context to callers.<br>
<details open><summary>Referred Code</summary>

```php
$targetDate = null;
if ($pickupDate) {
    try {
        $targetDate = Carbon::parse($pickupDate);
    } catch (Exception $e) {
        Log::error('Error parsing pickup date in getMileagePrices: ' . $e->getMessage());
    }
}
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/698/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR734-R739'><strong>Unstructured logging</strong></a>: The new Log::error messages are free-form strings without structured fields, reducing <br>auditability and consistent parsing for monitoring.<br>
<details open><summary>Referred Code</summary>

```php
    try {
        $pickupDate = Carbon::parse($dateParams['pickup_date']);
    } catch (Exception $e) {
        Log::error('Error parsing pickup date: ' . $e->getMessage());
    }
}
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/698/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R1120-R1139'><strong>Input not validated</strong></a>: The pickup_date parameter is parsed if present but lacks validation of format or bounds <br>before use, relying solely on try-catch without explicit constraints.<br>
<details open><summary>Referred Code</summary>

```php
private function getMileagePrices(int $rentalClassId, ?string $pickupDate = null): array
{
    $rentalPrices = $this->rentalPriceRepository->getAllWithCond([
        'rental_class_id' => $rentalClassId
    ], ['pricingPeriods']);

    $prices = [
        'standard_package' => 0.00,
        'plus_package' => 0.00,
        'open_package' => 0.00
    ];

    $targetDate = null;
    if ($pickupDate) {
        try {
            $targetDate = Carbon::parse($pickupDate);
        } catch (Exception $e) {
            Log::error('Error parsing pickup date in getMileagePrices: ' . $e->getMessage());
        }
    }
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

### qodo-code-review[bot] · 2025-12-09T11:14:38Z
## PR Code Suggestions ✨

<!-- 403b698 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Consolidate duplicated pricing logic into one place<!-- not_implemented --></summary>

___

**The logic for selecting a pricing period is duplicated in <br><code>Admin\RentalBookingService</code> and <code>Site\RentalBookingService</code>. This should be <br>extracted into a shared component like a trait or repository method to avoid <br>redundancy.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/698/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R1143-R1156">Modules/Booking/app/Http/Services/Admin/RentalBookingService.php [1143-1156]</a>
</summary>



```php
                $matchingPeriod = null;
                if ($targetDate) {
                    foreach ($rentalPrice->pricingPeriods as $period) {
                        $startDate = Carbon::parse($period->start_date);
                        $endDate = Carbon::parse($period->end_date);
                        if ($targetDate->between($startDate, $endDate)) {
                            $matchingPeriod = $period;
                            break;
                        }
                    }

 ... (clipped 4 lines)
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/698/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR743-R756">Modules/Booking/app/Http/Services/Site/RentalBookingService.php [743-756]</a>
</summary>



```php
                    $matchingPeriod = null;
                    if ($pickupDate) {
                        foreach ($rentalPrice->pricingPeriods as $period) {
                            $startDate = Carbon::parse($period->start_date);
                            $endDate = Carbon::parse($period->end_date);
                            if ($pickupDate->between($startDate, $endDate)) {
                                $matchingPeriod = $period;
                                break;
                            }
                        }

 ... (clipped 4 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In Admin\RentalBookingService.php
private function getMileagePrices(..., ?string $pickupDate = null) {
    // ...
    if ($pickupDate) {
        $targetDate = Carbon::parse($pickupDate);
        foreach ($rentalPrice->pricingPeriods as $period) {
            if ($targetDate->between(...)) {
                $matchingPeriod = $period;
                break;
            }
        }
    }
    // ...
}

// In Site\RentalBookingService.php
public function getRentalClassOptions(...) {
    // ...
    if (!empty($dateParams['pickup_date'])) {
        $pickupDate = Carbon::parse($dateParams['pickup_date']);
        foreach ($rentalPrice->pricingPeriods as $period) {
            if ($pickupDate->between(...)) {
                $matchingPeriod = $period;
                break;
            }
        }
    }
    // ...
}

```



#### After:
```php
// In a new shared Trait or Service (e.g., PricingLogicTrait)
trait PricingLogicTrait {
    public function findMatchingPricingPeriod($pricingPeriods, ?string $pickupDate) {
        $targetDate = $pickupDate ? Carbon::parse($pickupDate) : null;
        if ($targetDate) {
            foreach ($pricingPeriods as $period) {
                if ($targetDate->between(Carbon::parse($period->start_date), Carbon::parse($period->end_date))) {
                    return $period;
                }
            }
        }
        return $pricingPeriods->first();
    }
}

// In both Admin\RentalBookingService.php and Site\RentalBookingService.php
class RentalBookingService {
    use PricingLogicTrait;

    // ... method implementation
    $matchingPeriod = $this->findMatchingPricingPeriod($rentalPrice->pricingPeriods, $pickupDate);
    // ... use $matchingPeriod to get prices
}

```




<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies significant code duplication of core pricing logic between `Admin\RentalBookingService` and `Site\RentalBookingService`, and the proposed consolidation would improve long-term maintainability.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Add error handling for date parsing<!-- not_implemented --></summary>

___

**Add a <code>try-catch</code> block around the parsing of <code>$period->start_date</code> and <br><code>$period->end_date</code> to gracefully handle potential invalid date formats from the <br>database and prevent crashes.**

[Modules/Booking/app/Http/Services/Admin/RentalBookingService.php [1144-1153]](https://github.com/mitchdesigns-com/Ecral-be/pull/698/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R1144-R1153)

```diff
 if ($targetDate) {
     foreach ($rentalPrice->pricingPeriods as $period) {
-        $startDate = Carbon::parse($period->start_date);
-        $endDate = Carbon::parse($period->end_date);
-        if ($targetDate->between($startDate, $endDate)) {
-            $matchingPeriod = $period;
-            break;
+        try {
+            $startDate = Carbon::parse($period->start_date);
+            $endDate = Carbon::parse($period->end_date);
+            if ($targetDate->between($startDate, $endDate)) {
+                $matchingPeriod = $period;
+                break;
+            }
+        } catch (Exception $e) {
+            Log::error('Error parsing pricing period dates for rental price ID ' . $rentalPrice->id . ': ' . $e->getMessage());
+            continue;
         }
     }
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies missing error handling for date parsing from the database, which could cause unhandled exceptions. Applying this change improves the robustness of the new feature.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
