# mitchdesigns-com/Ecral-be #861 — feat: add site-specific requests for limousine booking creation and updates, and a trip resource.

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/861
- **اتعمل:** 2026-02-01T14:57:25Z · **آخر تحديث:** 2026-02-09T13:00:43Z
- **الكومنتات:** 2 ملخّص مراجعة، 4 على الكود، 4 في المحادثة
- **المراجعين:** nadermohamed1998, qodo-code-review[bot], yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-02-01T15:12:43Z

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-02-02T13:13:56Z

## كومنتات على الكود

### `Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingCreateRequest.php`:130 — nadermohamed1998 · 2026-02-01T15:11:43Z
```diff
@@ -127,6 +127,18 @@ public function rules(): array
                 'nullable',
                 'numeric',
             ],
+            'trip_information.airport_data.first_trip.pickup_city_id' => [
```
**nadermohamed1998:** The airport must NOT accepts city or area IDs! it's only accepts airport ID, office ID or latitude and longitude.
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/861#discussion_r2751351459</sub>

### `Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingUpdateRequest.php`:147 — nadermohamed1998 · 2026-02-01T15:12:02Z
```diff
@@ -144,6 +144,18 @@ function ($attribute, $value, $fail) {
                 'nullable',
                 'numeric',
             ],
+            'trip_information.airport_data.first_trip.pickup_city_id' => [
```
**nadermohamed1998:** The airport must NOT accepts city or area IDs! it's only accepts airport ID, office ID or latitude and longitude.
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/861#discussion_r2751352271</sub>

### `Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingUpdateRequest.php`:206 — nadermohamed1998 · 2026-02-01T15:12:08Z
```diff
@@ -191,7 +203,18 @@ function ($attribute, $value, $fail) {
                 'nullable',
                 'numeric',
             ],
-
+            'trip_information.airport_data.first_trip.dropoff_city_id' => [
```
**nadermohamed1998:** The airport must NOT accepts city or area IDs! it's only accepts airport ID, office ID or latitude and longitude.
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/861#discussion_r2751352568</sub>

### `Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingCreateRequest.php`:263 — nadermohamed1998 · 2026-02-02T13:13:42Z
```diff
@@ -260,6 +260,18 @@ public function rules(): array
                 'nullable',
                 'numeric',
             ],
+            'trip_information.airport_data.second_trip.pickup_city_id' => [
```
**nadermohamed1998:** The airport must NOT accepts city or area IDs! it's only accepts airport ID, office ID or latitude and longitude.
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/861#discussion_r2754275319</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-02-01T14:57:54Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/e239de04cf9c12eecdd672e5181edb27d933399b -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td>🟢</td><td><details><summary><strong>No security concerns identified</strong></summary>
No security vulnerabilities detected by AI analysis. Human verification advised for critical code.
</details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>🟡</td>
<td>
<details>
<summary>🎫 <a href=https://github.com/mitchdesigns-com/Ecral-be/issues/840>#840</a></summary>
<table width='100%'><tbody>
<tr><td rowspan=2>🟢</td>
<td>API should return pickup/dropoff <code>city</code> and <code>area</code> details (at least <code>id</code> and <code>name</code>) for <br>limousine booking trips so the website dropdowns are populated.<br></td></tr>
<tr><td>Limousine booking create/update endpoints should accept and persist pickup/dropoff <br>location metadata by adding validation for <code>pickup_city_id</code>, <code>pickup_area_id</code>, <br><code>dropoff_city_id</code>, and <code>dropoff_area_id</code> (including round-trip scenarios and airport <br>directions where relevant).<br></td></tr>
<tr><td rowspan=2>⚪</td>
<td>Confirm via API testing that the updated create/update validation actually results in the <br>city/area IDs being saved and then returned by the trip resource for all relevant booking <br>flows (to_airport, from_airport, round_trip).<br></td></tr>
<tr><td>Confirm in the website UI that the dropdowns are populated correctly after these API <br>changes (per the ticket video).<br></td></tr>
</tbody></table>
</details>
</td></tr>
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

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/861/files#diff-61156845840b520fe08edd3bc24f6eafe6c3246e82ec5c204e25c0c757f06c5dR130-R140'><strong>Missing audit evidence</strong></a>: The diff only changes validation and API resource shaping and does not show whether <br>limousine booking create/update actions are audited with user identity, action, and <br>outcome.<br>
<details open><summary>Referred Code</summary>

```php
'trip_information.airport_data.first_trip.pickup_city_id' => [
    Rule::requiredIf(fn() => $serviceType === 'airport' && $tripDirection === 'to_airport'),
    'nullable',
    'integer',
    'exists:cities,id',
],
'trip_information.airport_data.first_trip.pickup_area_id' => [
    Rule::requiredIf(fn() => $serviceType === 'airport' && $tripDirection === 'to_airport'),
    'nullable',
    'integer',
    'exists:areas,id',
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/861/files#diff-cd6cd6be424640d282418a3c2a08a41d14515fc41d7d6352f4b2395831b34123R57-R64'><strong>Null translation fallback</strong></a>: The newly added city/area name resolution uses <br><code>translations-&gt;where(...)-&gt;first()?-&gt;name</code> which can return null without an <br>explicit fallback, and it is unclear whether the API contract permits null names or <br>requires a default language/name.<br>
<details open><summary>Referred Code</summary>

```php
'city' => $this->pickup_city ? [
    'id' => $this->pickup_city->id,
    'name' => $this->pickup_city->translations->where('language_id', $language_id)->first()?->name,
] : null,
'area' => $this->pickup_area ? [
    'id' => $this->pickup_area->id,
    'name' => $this->pickup_area->translations->where('language_id', $language_id)->first()?->name,
] : null,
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

### qodo-code-review[bot] · 2026-02-01T14:59:15Z
## PR Code Suggestions ✨

<!-- e239de0 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Refactor duplicated validation logic<!-- not_implemented --></summary>

___

**The validation logic is duplicated across the create and update request files, <br>as well as internally for different trip segments. This should be refactored <br>into a shared trait or base class to improve maintainability.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/861/files#diff-61156845840b520fe08edd3bc24f6eafe6c3246e82ec5c204e25c0c757f06c5dR27-R310">Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingCreateRequest.php [27-310]</a>
</summary>



```php
    {
        $serviceType = $this->input('trip_information.service_type');
        $tripType = $this->input('trip_information.airport_data.trip_type');
        $tripDirection = $this->input('trip_information.airport_data.trip_direction');
        $dropOffType = $this->input('trip_information.airport_data.dropoff_type');
        $payment_methods = PaymentMethod::whereIn('code', ['bank_transfer', 'instapay'])
            ->pluck('id')
            ->toArray();

        $walletPaymentMethodId = PaymentMethod::where('code', 'wallet')->value('id');

 ... (clipped 274 lines)
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/861/files#diff-4df1424226f07a36e63fd3d669966ace3caca98c3eeebf78f2b05d303159ac30R27-R314">Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingUpdateRequest.php [27-314]</a>
</summary>



```php
    {
        $serviceType = $this->input('trip_information.service_type');
        $tripType = $this->input('trip_information.airport_data.trip_type');
        $tripDirection = $this->input('trip_information.airport_data.trip_direction');
        $dropOffType = $this->input('trip_information.airport_data.dropoff_type');
        $payment_methods = PaymentMethod::whereIn('code', ['bank_transfer', 'instapay'])
            ->pluck('id')
            ->toArray();

        return [

 ... (clipped 278 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In LimousineBookingCreateRequest.php
class LimousineBookingCreateRequest extends handlingResponseRequest {
    public function rules(): array {
        // ... setup ...
        return [
            // ... other rules ...
            'trip_information.airport_data.first_trip.pickup_city_id' => [
                Rule::requiredIf(...), 'nullable', 'integer', 'exists:cities,id'
            ],
            'trip_information.airport_data.first_trip.pickup_area_id' => [
                Rule::requiredIf(...), 'nullable', 'integer', 'exists:areas,id'
            ],
            // ... more duplicated blocks for dropoff, second_trip, etc. ...
        ];
    }
}

// In LimousineBookingUpdateRequest.php
class LimousineBookingUpdateRequest extends handlingResponseRequest {
    public function rules(): array {
        // ... identical setup and rules ...
    }
}

```



#### After:
```php
// New Trait: app/Http/Requests/Traits/LimousineBookingValidationRules.php
trait LimousineBookingValidationRules {
    protected function getLimousineValidationRules(): array {
        // ... setup ...
        return [
            // ... other rules ...
            'trip_information.airport_data.first_trip.pickup_city_id' => [
                Rule::requiredIf(...), 'nullable', 'integer', 'exists:cities,id'
            ],
            'trip_information.airport_data.first_trip.pickup_area_id' => [
                Rule::requiredIf(...), 'nullable', 'integer', 'exists:areas,id'
            ],
            // ... all common rules defined once ...
        ];
    }
}

// In both Request files
class LimousineBookingCreateRequest extends handlingResponseRequest {
    use LimousineBookingValidationRules;

    public function rules(): array {
        return $this->getLimousineValidationRules();
    }
}

```




<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies significant code duplication in validation rules across `LimousineBookingCreateRequest` and `LimousineBookingUpdateRequest`, which negatively impacts long-term maintainability.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=2>Possible issue</td>
<td>



<details><summary>✅ <s>Validate area belongs to city</s></summary>

___

<details><summary><b>Suggestion Impact:</b></summary>The commit modified the same validation rules but, instead of adding conditional Rule::exists(...)->where('city_id', ...), it removed the related *_city_id and *_area_id validation entries entirely.


code diff:

```diff
-            'trip_information.airport_data.first_trip.pickup_city_id' => [
-                Rule::requiredIf(fn() => $serviceType === 'airport' && $tripDirection === 'to_airport'),
-                'nullable',
-                'integer',
-                'exists:cities,id',
-            ],
-            'trip_information.airport_data.first_trip.pickup_area_id' => [
-                Rule::requiredIf(fn() => $serviceType === 'airport' && $tripDirection === 'to_airport'),
-                'nullable',
-                'integer',
-                'exists:areas,id',
-            ],
             'trip_information.airport_data.first_trip.dropoff_airport_id' => [
                 Rule::requiredIf(fn() => $serviceType === 'airport' && $tripDirection === 'to_airport'),
                 'nullable',
@@ -186,18 +174,6 @@
                 'nullable',
                 'numeric',
             ],
-            'trip_information.airport_data.first_trip.dropoff_city_id' => [
-                Rule::requiredIf(fn() => $serviceType === 'airport' && $tripDirection === 'from_airport' && $dropOffType === 'address'),
-                'nullable',
-                'integer',
-                'exists:cities,id',
-            ],
-            'trip_information.airport_data.first_trip.dropoff_area_id' => [
-                Rule::requiredIf(fn() => $serviceType === 'airport' && $tripDirection === 'from_airport' && $dropOffType === 'address'),
-                'nullable',
-                'integer',
-                'exists:areas,id',
-            ],
             'trip_information.airport_data.first_trip.dropoff_office_id' => [
                 Rule::requiredIf(fn() => $serviceType === 'airport' && $tripDirection === 'from_airport' && $dropOffType === 'office'),
                 'nullable',
@@ -266,18 +242,6 @@
                 Rule::requiredIf(fn() => $serviceType === 'airport' && $tripType === 'round_trip' && $tripDirection === 'to_airport'),
                 'nullable',
                 'numeric',
-            ],
-            'trip_information.airport_data.second_trip.dropoff_city_id' => [
-                Rule::requiredIf(fn() => $serviceType === 'airport' && $tripType === 'round_trip' && $tripDirection === 'to_airport'),
-                'nullable',
-                'integer',
-                'exists:cities,id',
-            ],
-            'trip_information.airport_data.second_trip.dropoff_area_id' => [
-                Rule::requiredIf(fn() => $serviceType === 'airport' && $tripType === 'round_trip' && $tripDirection === 'to_airport'),
-                'nullable',
-                'integer',
-                'exists:areas,id',
             ],
```

</details>


___

**Update the validation for all <code>*_area_id</code> fields to ensure the area belongs to the <br>corresponding city. Use <code>Rule::exists()->where(...)</code> to add a condition checking <br>against the <code>city_id</code>.**

[Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingCreateRequest.php [136-310]](https://github.com/mitchdesigns-com/Ecral-be/pull/861/files#diff-61156845840b520fe08edd3bc24f6eafe6c3246e82ec5c204e25c0c757f06c5dR136-R310)

```diff
 'trip_information.airport_data.first_trip.pickup_area_id' => [
     Rule::requiredIf(fn() => $serviceType === 'airport' && $tripDirection === 'to_airport'),
     'nullable',
     'integer',
-    'exists:areas,id',
+    Rule::exists('areas', 'id')->where('city_id', $this->input('trip_information.airport_data.first_trip.pickup_city_id')),
 ],
 ...
 'trip_information.airport_data.first_trip.dropoff_area_id' => [
     Rule::requiredIf(fn() => $serviceType === 'airport' && $tripDirection === 'from_airport' && $dropOffType === 'address'),
     'nullable',
     'integer',
-    'exists:areas,id',
+    Rule::exists('areas', 'id')->where('city_id', $this->input('trip_information.airport_data.first_trip.dropoff_city_id')),
 ],
 ...
 'trip_information.airport_data.second_trip.dropoff_area_id' => [
     Rule::requiredIf(fn() => $serviceType === 'airport' && $tripType === 'round_trip' && $tripDirection === 'to_airport'),
     'nullable',
     'integer',
-    'exists:areas,id',
+    Rule::exists('areas', 'id')->where('city_id', $this->input('trip_information.airport_data.second_trip.dropoff_city_id')),
 ],
 ...
 'trip_information.airport_data.second_trip.pickup_area_id' => [
     Rule::requiredIf(fn() => $serviceType === 'airport' && $tripType === 'round_trip' && $tripDirection === 'from_airport'),
     'nullable',
     'integer',
-    'exists:areas,id',
+    Rule::exists('areas', 'id')->where('city_id', $this->input('trip_information.airport_data.second_trip.pickup_city_id')),
 ],
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: This is a valid and important suggestion that improves data integrity by ensuring the `area_id` is related to the corresponding `city_id`, preventing inconsistent data from being saved.


</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>✅ <s>Link dropoff area to dropoff city</s></summary>

___

<details><summary><b>Suggestion Impact:</b></summary>The commit modified the same validation section but removed the dropoff_city_id and dropoff_area_id rules entirely instead of adding an exists()->where(city_id, ...) constraint linking area to city.


code diff:

```diff
-            'trip_information.airport_data.first_trip.dropoff_city_id' => [
-                Rule::requiredIf(fn() => $serviceType === 'airport' && $tripDirection === 'from_airport' && $dropOffType === 'address'),
-                'nullable',
-                'integer',
-                'exists:cities,id',
-            ],
-            'trip_information.airport_data.first_trip.dropoff_area_id' => [
-                Rule::requiredIf(fn() => $serviceType === 'airport' && $tripDirection === 'from_airport' && $dropOffType === 'address'),
-                'nullable',
-                'integer',
-                'exists:areas,id',
-            ],
+            // The existing dropoff_office_id rule is for dropOffType === 'office', not 'address'.
```

</details>


___

**Update the <code>dropoff_area_id</code> validation to ensure the area belongs to the <br>corresponding <code>dropoff_city_id</code>. Use <code>Rule::exists()->where(...)</code> to add this <br>constraint.**

[Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingUpdateRequest.php [212-217]](https://github.com/mitchdesigns-com/Ecral-be/pull/861/files#diff-4df1424226f07a36e63fd3d669966ace3caca98c3eeebf78f2b05d303159ac30R212-R217)

```diff
 'trip_information.airport_data.first_trip.dropoff_area_id' => [
     Rule::requiredIf(fn() => $serviceType === 'airport' && $tripDirection === 'from_airport' && $dropOffType === 'address'),
     'nullable',
     'integer',
-    'exists:areas,id',
+    Rule::exists('areas', 'id')
+        ->where('city_id', $this->input('trip_information.airport_data.first_trip.dropoff_city_id')),
 ],
```


`[Suggestion processed]`


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: This is a valid and important suggestion that improves data integrity by ensuring the `area_id` is related to the corresponding `city_id`, preventing inconsistent data from being saved during an update.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=2>General</td>
<td>



<details><summary>Prevent N+1 query performance issues</summary>

___

**To prevent N+1 query issues and improve performance, use <br><code>loadMissing('translations')</code> on <code>pickup_city</code> and <code>pickup_area</code> relationships before <br>accessing their translations.**

[Modules/Booking/app/Transformers/Site/LimousineBookingTripResource.php [57-64]](https://github.com/mitchdesigns-com/Ecral-be/pull/861/files#diff-cd6cd6be424640d282418a3c2a08a41d14515fc41d7d6352f4b2395831b34123R57-R64)

```diff
 'city' => $this->pickup_city ? [
     'id' => $this->pickup_city->id,
-    'name' => $this->pickup_city->translations->where('language_id', $language_id)->first()?->name,
+    'name' => $this->pickup_city->loadMissing('translations')->translations->where('language_id', $language_id)->first()?->name,
 ] : null,
 'area' => $this->pickup_area ? [
     'id' => $this->pickup_area->id,
-    'name' => $this->pickup_area->translations->where('language_id', $language_id)->first()?->name,
+    'name' => $this->pickup_area->loadMissing('translations')->translations->where('language_id', $language_id)->first()?->name,
 ] : null,
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=3 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies a potential N+1 query issue and proposes a valid solution using `loadMissing`. While eager loading is better done in the controller, this is a good performance improvement within the transformer.


</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Fallback for missing translation</summary>

___

**Add a fallback to prevent returning a <code>null</code> name when a translation for the <br>requested language is missing. Default to the first available translation or an <br>empty string.**

[Modules/Booking/app/Transformers/Site/LimousineBookingTripResource.php [57-60]](https://github.com/mitchdesigns-com/Ecral-be/pull/861/files#diff-cd6cd6be424640d282418a3c2a08a41d14515fc41d7d6352f4b2395831b34123R57-R60)

```diff
 'city' => $this->pickup_city ? [
     'id' => $this->pickup_city->id,
-    'name' => $this->pickup_city->translations->where('language_id', $language_id)->first()?->name,
+    'name' => $this->pickup_city->translations->where('language_id', $language_id)->first()?->name
+        ?? $this->pickup_city->translations->first()?->name
+        ?? '',
 ] : null,
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=4 -->


<details><summary>Suggestion importance[1-10]: 5</summary>

__

Why: The suggestion improves the robustness of the API response by providing a fallback for missing translations, preventing `null` values for names and ensuring a more consistent data structure for clients.


</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>

### yossef-ashraf-MD · 2026-02-04T15:34:05Z
@nadermohamed1998 

---

**1. Removed Keys**
The validation rules for the following keys have been completely removed from the **airport trips section (airport_data)**, since we no longer accept **cities or areas** for airport trips:

* `trip_information.airport_data.first_trip.pickup_city_id`
* `trip_information.airport_data.first_trip.pickup_area_id`
* `trip_information.airport_data.first_trip.dropoff_city_id` (if exists)
* `trip_information.airport_data.first_trip.dropoff_area_id` (if exists)

The same applies to the **second trip (second_trip):**

* `trip_information.airport_data.second_trip.pickup_city_id`
* `trip_information.airport_data.second_trip.pickup_area_id`
* `trip_information.airport_data.second_trip.dropoff_city_id`
* `trip_information.airport_data.second_trip.dropoff_area_id`

**Note:** Duplicate blocks for some keys that were mistakenly defined at the beginning of the file have also been removed, such as `pickup_airport_id`, `dropoff_airport_id`, and `latitude / longitude`.

---

**2. Added / Enabled Keys**
Validation rules for **offices** have been added to be a supported option for airport trips:

* `trip_information.airport_data.first_trip.pickup_office_id`
* `trip_information.airport_data.first_trip.dropoff_office_id`
* `trip_information.airport_data.second_trip.pickup_office_id`
* `trip_information.airport_data.second_trip.dropoff_office_id`

---

**3. Modified Logic**
Instead of relying on keys like `pickup_type` or `dropoff_type` (which were causing issues), the validation logic now depends on the **presence or absence of IDs**.

**Latitude / Longitude:**

* Now required **only if** `office_id` is not provided
* For **drop-off**, coordinates are required only if **neither `office_id` nor `airport_id`** is provided
* Implemented using `Rule::requiredIf` with conditions such as:
  `!$this->input('...office_id')`

---

### nadermohamed1998 · 2026-02-05T14:18:36Z
@yossef-ashraf-MD Can you please re-check your work, the changes you've made a quite a lot for what's needed.
Also there are added keys that should not be added like "distance"
