# mitchdesigns-com/Ecral-be #806 — feat(booking): add pickup location validation and filtering for rental class options

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/806
- **اتعمل:** 2026-01-19T16:47:07Z · **آخر تحديث:** 2026-01-25T12:48:54Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-19T16:47:38Z
<pre>ⓘ Your approaching your monthly quota for Qodo. <a href="https://www.qodo.ai/pricing">Upgrade your plan</a></pre>

## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/626e0502e124844db84dfd4f7db90ca24d3ec7ce -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td>🟢</td><td><details><summary><strong>No security concerns identified</strong></summary>
No security vulnerabilities detected by AI analysis. Human verification advised for critical code.
</details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>🟡</td>
<td>
<details>
<summary>🎫 <a href=https://github.com/mitchdesigns-com/Ecral-be/issues/757>#757</a></summary>
<table width='100%'><tbody>
<tr><td rowspan=2>⚪</td>
<td>Ensure mileage package prices shown in the frontend "Choose Mileage Options" match the <br>admin-configured pricing for Sharm Elsheikh office and class Level 06-1.<br></td></tr>
<tr><td>Ensure the Open Package minimum rental days configured in admin are reflected correctly on <br>the frontend for the same scenario.<br></td></tr>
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
<tr><td rowspan=1>🔴</td>
<td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/806/files#diff-ddd16bcd196a9177c63ffba3baa38f7e8ef7e3a5b3b33773307654acc868a7e7R19-R24'><strong>Incomplete location validation</strong></a>: The new pickup location fields are not conditionally validated for consistency (e.g., <br><code>pickup_type</code> does not require the corresponding <code>*_id</code>/address, and latitude/longitude lack <br>range and paired-presence validation), allowing invalid or ambiguous location inputs.<br>
<details open><summary>Referred Code</summary>

```php
'pickup_type' => ['nullable', 'string', 'in:office,airport,address'],
'pickup_office_id' => ['nullable', 'integer', 'exists:offices,id'],
'pickup_airport_id' => ['nullable', 'integer', 'exists:airports,id'],
'pickup_latitude' => ['nullable', 'numeric'],
'pickup_longitude' => ['nullable', 'numeric'],
'pickup_address' => ['nullable', 'string'],
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/806/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR753-R766'><strong>Null filter risk</strong></a>: Passing <code>id =&gt; $rentalPriceId</code> when <code>$rentalPriceId</code> is null may unintentionally filter <br>results or change repository behavior depending on how null conditions are handled.<br>
<details open><summary>Referred Code</summary>

```php
$rentalPriceId = null;
if (!empty($dateParams) && (isset($dateParams['pickup_office_id']) || isset($dateParams['pickup_airport_id']) || (isset($dateParams['pickup_latitude']) && isset($dateParams['pickup_longitude'])))) {
    $rentalPrice = $this->getRentalPrice([
        'rental_class_id' => $rentalClassId,
        'booking_details' => $dateParams
    ]);
    $rentalPriceId = $rentalPrice?->id;
}

$rentalPricesForMileage = $this->rentalPriceRepository->getAllWithCond([
    'rental_class_id' => $rentalClassId,
    'id' => $rentalPriceId // Filter by specific price ID if found
], ['pricingPeriods']);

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

### qodo-code-review[bot] · 2026-01-19T16:48:51Z
<pre>ⓘ Your approaching your monthly quota for Qodo. <a href="https://www.qodo.ai/pricing">Upgrade your plan</a></pre>

## PR Code Suggestions ✨

<!-- 626e050 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Office selection logic is non-deterministic</summary>

___

**The office selection logic uses <code>->first()</code> when determining an office from an <br>airport or coordinates, which is non-deterministic if a city has multiple <br>offices. This should be replaced with a deterministic business rule, like <br>finding the nearest office, to prevent incorrect pricing.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/806/files#diff-28acbd76959b9d1283fb221ddcc40b38c6e9492e1f4ec8002a3ecbadd6ff6110R444-R445">Modules/Booking/app/Traits/HasPricingRentalCalculation.php [444-445]</a>
</summary></details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/806/files#diff-28acbd76959b9d1283fb221ddcc40b38c6e9492e1f4ec8002a3ecbadd6ff6110R452-R452">Modules/Booking/app/Traits/HasPricingRentalCalculation.php [452]</a>
</summary></details>




### Solution Walkthrough:



#### Before:
```php
// file: Modules/Booking/app/Traits/HasPricingRentalCalculation.php
protected function getRentalPrice(array $data): ?RentalPrice
{
    // ...
    if (!empty($data['booking_details']['pickup_airport_id'])) {
        $airport = Airport::find($data['booking_details']['pickup_airport_id']);
        // Uses the first office found for the airport's city, which is arbitrary.
        $office = Office::where('city_id', $airport?->city?->id)->first();
        $office_id = $office?->id;
    } elseif (!empty($data['booking_details']['pickup_latitude']) && !empty($data['booking_details']['pickup_longitude'])) {
        // ... find city from lat/lng
        // Also uses the first office found for the city.
        $office_id = $result->city ? $result->city->offices->first()?->id : $result->offices->first()?->id;
    }
    // ...
    return RentalPrice::where('office_id', $office_id)->first();
}

```



#### After:
```php
// file: Modules/Booking/app/Traits/HasPricingRentalCalculation.php
protected function getRentalPrice(array $data): ?RentalPrice
{
    // ...
    if (!empty($data['booking_details']['pickup_airport_id'])) {
        $airport = Airport::find($data['booking_details']['pickup_airport_id']);
        // Implement deterministic logic, e.g., find the nearest office to the airport.
        $office = $this->mapService->getNearestOfficeToCoordinates($airport->latitude, $airport->longitude);
        $office_id = $office?->id;
    } elseif (!empty($data['booking_details']['pickup_latitude']) && !empty($data['booking_details']['pickup_longitude'])) {
        $lat = $data['booking_details']['pickup_latitude'];
        $lng = $data['booking_details']['pickup_longitude'];
        // The existing fallback logic is deterministic and should be the primary method.
        $office_id = $this->mapService->getNearestOfficeByDistance($lat, $lng)?->id;
    }
    // ...
    return RentalPrice::where('office_id', $office_id)->first();
}

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a critical flaw in the new office selection logic, which uses a non-deterministic `first()` call that could lead to incorrect pricing, undermining the entire purpose of the PR.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Add conditional validation for location</summary>

___

**Add conditional validation rules using <code>required_if</code> and <code>required_with</code> to ensure <br>that <code>pickup_office_id</code>, <code>pickup_airport_id</code>, <code>pickup_latitude</code>, and <code>pickup_longitude</code> <br>are provided when their corresponding <code>pickup_type</code> is selected.**

[Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalClassOptionsRequest.php [16-25]](https://github.com/mitchdesigns-com/Ecral-be/pull/806/files#diff-ddd16bcd196a9177c63ffba3baa38f7e8ef7e3a5b3b33773307654acc868a7e7R16-R25)

```diff
 return [
     'pickup_date' => ['nullable', 'date', 'date_format:Y-m-d'],
     'dropoff_date' => ['nullable', 'date', 'date_format:Y-m-d', 'after_or_equal:pickup_date'],
     'pickup_type' => ['nullable', 'string', 'in:office,airport,address'],
-    'pickup_office_id' => ['nullable', 'integer', 'exists:offices,id'],
-    'pickup_airport_id' => ['nullable', 'integer', 'exists:airports,id'],
-    'pickup_latitude' => ['nullable', 'numeric'],
-    'pickup_longitude' => ['nullable', 'numeric'],
+    'pickup_office_id' => ['required_if:pickup_type,office', 'integer', 'exists:offices,id'],
+    'pickup_airport_id' => ['required_if:pickup_type,airport', 'integer', 'exists:airports,id'],
+    'pickup_latitude' => ['required_if:pickup_type,address', 'required_with:pickup_longitude', 'numeric'],
+    'pickup_longitude' => ['required_if:pickup_type,address', 'required_with:pickup_latitude', 'numeric'],
     'pickup_address' => ['nullable', 'string'],
 ];
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a data integrity issue where related fields are not conditionally required, and proposes a robust solution using standard Laravel validation rules.

</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=2>General</td>
<td>



<details><summary>Validate coordinate ranges</summary>

___

**Add <code>between</code> validation rules for <code>pickup_latitude</code> (-90,90) and <code>pickup_longitude</code> <br>(-180,180) to ensure they are within valid geographic ranges.**

[Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalClassOptionsRequest.php [22-23]](https://github.com/mitchdesigns-com/Ecral-be/pull/806/files#diff-ddd16bcd196a9177c63ffba3baa38f7e8ef7e3a5b3b33773307654acc868a7e7R22-R23)

```diff
-'pickup_latitude' => ['nullable', 'numeric'],
-'pickup_longitude' => ['nullable', 'numeric'],
+'pickup_latitude' => ['nullable', 'numeric', 'between:-90,90'],
+'pickup_longitude' => ['nullable', 'numeric', 'between:-180,180'],
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 5</summary>

__

Why: The suggestion improves data validation by adding range checks for latitude and longitude, which helps ensure the geographic coordinates are valid before being processed.

</details></details></td><td align=center>Low

</td></tr><tr><td>



<details><summary>Remove redundant price filtering logic</summary>

___

**Remove the redundant <code>if ($rentalPriceId)</code> block that filters rental prices by ID, <br>as this filtering is already handled within the <code>getAllWithCond</code> method call.**

[Modules/Booking/app/Http/Services/Site/RentalBookingService.php [762-772]](https://github.com/mitchdesigns-com/Ecral-be/pull/806/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR762-R772)

```diff
 $rentalPricesForMileage = $this->rentalPriceRepository->getAllWithCond([
     'rental_class_id' => $rentalClassId,
     'id' => $rentalPriceId // Filter by specific price ID if found
 ], ['pricingPeriods']);
 
-
-
-if ($rentalPriceId) {
-    // If we found a specific price, only use that one.
-    $rentalPricesForMileage = $rentalPricesForMileage->where('id', $rentalPriceId);
-}
-
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=3 -->


<details><summary>Suggestion importance[1-10]: 4</summary>

__

Why: This suggestion correctly identifies a redundant filtering operation and proposes removing it, which simplifies the code and improves clarity without changing the logic.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
