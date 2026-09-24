# mitchdesigns-com/Ecral-be #580 — feat(limousine): enhance available classes validation and filtering

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/580
- **اتعمل:** 2025-11-17T12:16:54Z · **آخر تحديث:** 2025-11-17T13:47:41Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-11-17T12:17:23Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/b2ca5757370f06cd97fcf5f3d8646647fcbf2b4d -->
#### (Compliance updated until commit https://github.com/mitchdesigns-com/Ecral-be/commit/b2ca5757370f06cd97fcf5f3d8646647fcbf2b4d)
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=1>🔴</td>
<td><details><summary><strong>Broken validation rule
</strong></summary><br>

<b>Description:</b> The validation rule 'distance' is marked as 'required_if:booking_type,airport_trip,travel' <br>which is not a valid Laravel syntax and may fail to require distance for 'travel', <br>allowing unvalidated numeric input to reach pricing logic and enabling price manipulation <br>by submitting zero/negative/invalid distances.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/580/files#diff-b48bc82f8662fb93c9ccd0e5f7cc3016aa948c871272c64e1124897e400ccf9aR33-R45'>AvailableLimousineClassesRequest.php [33-45]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
'trip_direction' => 'required_if:booking_type,airport_trip|nullable|string|in:from_airport,to_airport',
'trip_type' => 'required_if:booking_type,airport_trip|nullable|string|in:one_way,round_trip',
'distance' => 'required_if:booking_type,airport_trip,travel|nullable|numeric|min:1',
'pickup_airport_id' => 'required_if:trip_direction,from_airport|nullable|integer|exists:airports,id',
'dropoff_city_id' => 'required_if:trip_direction,from_airport|required_if:booking_type,travel|nullable|integer|exists:cities,id',
'dropoff_area_id' => 'nullable|integer|exists:areas,id',
'pickup_city_id' => 'required_if:trip_direction,to_airport|required_if:booking_type,travel|nullable|integer|exists:cities,id',
'pickup_area_id' => 'nullable|integer|exists:areas,id',
'dropoff_airport_id' => 'required_if:trip_direction,to_airport|nullable|integer|exists:airports,id',

'return_date' => 'required_if:trip_type,round_trip|nullable|date|after:pickup_date',

// Optional
```

</details></details></td></tr>
<tr><td rowspan=4>⚪</td>
<td><details><summary><strong>Price manipulation via input
</strong></summary><br>

<b>Description:</b> Pricing uses user-supplied 'distance' with a default of 1 and no server-side minimum or <br>upper bound enforcement, allowing clients to manipulate prices (e.g., very large or tiny <br>values) and potentially cause integer/float overflows or denial of service via extreme <br>computation or zero-cost bookings.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/580/files#diff-508702444b7dc6d4480c8850a9cb14ce4e84de8aa920d915507822ca39f2c6a8R81-R91'>AvailableLimousineClassResource.php [81-91]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
    $distance = $request->input('distance', 1);
    $basePrice = $distance * ($pricingPeriods->airport_price_per_kilometer ?? 0);
    if ($request->input('trip_type') == 'round_trip') {
        $basePrice *= 2;
    }
} elseif ($bookingType == 'travel') {
    $distance = $request->input('distance', 1);
    $basePrice = $distance * ($pricingPeriods->travel_price_per_kilometer ?? 0);
}

return round($basePrice, 2);
```

</details></details></td></tr>
<tr><td><details><summary><strong>Information disclosure
</strong></summary><br>

<b>Description:</b> Custom validation error messages for airport_trip paths are hardcoded in English and <br>reveal internal business rules inconsistently with localization, which could leak <br>validation logic details and reduce security through inconsistent i18n controls.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/580/files#diff-b48bc82f8662fb93c9ccd0e5f7cc3016aa948c871272c64e1124897e400ccf9aR60-R76'>AvailableLimousineClassesRequest.php [60-76]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
if ($bookingType == 'airport_trip') {
    if ($tripDirection == 'from_airport') {
        if (!$this->pickup_airport_id) {
            $validator->errors()->add('pickup_airport_id', 'Pickup airport is required for from_airport trips');
        }
        if (!$this->dropoff_city_id) {
            $validator->errors()->add('dropoff_city_id', 'Dropoff city is required for from_airport trips');
        }
    }
    if ($tripDirection == 'to_airport') {
        if (!$this->pickup_city_id) {
            $validator->errors()->add('pickup_city_id', 'Pickup city is required for to_airport trips');
        }
        if (!$this->dropoff_airport_id) {
            $validator->errors()->add('dropoff_airport_id', 'Dropoff airport is required for to_airport trips');
        }
    }
```

</details></details></td></tr>
<tr><td><details><summary><strong>Exception swallowing
</strong></summary><br>

<b>Description:</b> The try-catch in 'getAvailableClasses' swallows all Exceptions and returns a generic 500 <br>without logging, which can hide operational issues and hinder detection of security <br>incidents; lack of logging is a security visibility risk.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/580/files#diff-31a10da89c1cbaf6f47eb4e00d770d4504cb4463ec93be40cb201a5e939dfc1bR18-R34'>LimousineClassController.php [18-34]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
try {
    $validatedData = $request->validated();
    $result = $this->limousineClassService->getAvailableLimousineClasses($validatedData);
    if ($result['error']) {
        return $this->apiResponse(400, $result['message']);
    }
    $officeId = $this->limousineClassService->resolveOfficeId($validatedData);
    return $this->apiResponse(
        200,
        $result['message'],
        AvailableLimousineClassResource::collection($result['data'])
            ->additional(['office_id' => $officeId])
            ->each->setOfficeId($officeId)
    );
} catch (Exception $e) {
    return $this->apiResponse(500, __('Vehicles::RentalClass.error.general'));
}
```

</details></details></td></tr>
<tr><td><details><summary><strong>Unvalidated parameter use
</strong></summary><br>

<b>Description:</b> 'resolveOfficeId' accepts 'airport_id' as a fallback without validation in the request <br>rules, enabling clients to pass unexpected identifiers that may influence office <br>resolution logic.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/580/files#diff-e5a2df7425f28b9d20b9d785eac3aa9b3020df8fb33eeb54d257594098e1a04dR75-R106'>LimousineClassService.php [75-106]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
if ($bookingType == 'airport_trip') {
    $tripDirection = $request['trip_direction'] ?? null;
    if ($tripDirection == 'from_airport') {
        if (!empty($request['pickup_airport_id'])) {
            $airport = $this->airportRepository->findById($request['pickup_airport_id']);
            if ($airport?->city) {
                $office = $this->officeRepository->findByColumn('city_id', $airport->city->id);
                return $office?->id;
            }
        }
        if (!empty($request['airport_id'])) {
            $airport = $this->airportRepository->findById($request['airport_id']);
            if ($airport?->city) {
                $office = $this->officeRepository->findByColumn('city_id', $airport->city->id);
                return $office?->id;
            }
        }
    }
    if ($tripDirection == 'to_airport') {
        if (!empty($request['pickup_area_id'])) {
            $area = $this->areaRepository->findById($request['pickup_area_id']);


 ... (clipped 11 lines)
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
<details><summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/580/files#diff-31a10da89c1cbaf6f47eb4e00d770d4504cb4463ec93be40cb201a5e939dfc1bR18-R34'><strong>Missing Auditing</strong></a>: New controller paths handle validations and pricing but add no audit logging for critical <br>outcomes (errors or key decisions), which may be acceptable if centralized logging exists <br>elsewhere.<br>
<details open><summary>Referred Code</summary>

```php
try {
    $validatedData = $request->validated();
    $result = $this->limousineClassService->getAvailableLimousineClasses($validatedData);
    if ($result['error']) {
        return $this->apiResponse(400, $result['message']);
    }
    $officeId = $this->limousineClassService->resolveOfficeId($validatedData);
    return $this->apiResponse(
        200,
        $result['message'],
        AvailableLimousineClassResource::collection($result['data'])
            ->additional(['office_id' => $officeId])
            ->each->setOfficeId($officeId)
    );
} catch (Exception $e) {
    return $this->apiResponse(500, __('Vehicles::RentalClass.error.general'));
}
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/580/files#diff-31a10da89c1cbaf6f47eb4e00d770d4504cb4463ec93be40cb201a5e939dfc1bR18-R34'><strong>Swallowed Exception</strong></a>: The try-catch returns a generic 500 without logging or context, which improves UX but may <br>hinder debugging unless errors are logged elsewhere.<br>
<details open><summary>Referred Code</summary>

```php
try {
    $validatedData = $request->validated();
    $result = $this->limousineClassService->getAvailableLimousineClasses($validatedData);
    if ($result['error']) {
        return $this->apiResponse(400, $result['message']);
    }
    $officeId = $this->limousineClassService->resolveOfficeId($validatedData);
    return $this->apiResponse(
        200,
        $result['message'],
        AvailableLimousineClassResource::collection($result['data'])
            ->additional(['office_id' => $officeId])
            ->each->setOfficeId($officeId)
    );
} catch (Exception $e) {
    return $this->apiResponse(500, __('Vehicles::RentalClass.error.general'));
}
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/580/files#diff-31a10da89c1cbaf6f47eb4e00d770d4504cb4463ec93be40cb201a5e939dfc1bR18-R34'><strong>No Structured Logs</strong></a>: New error handling paths do not emit structured logs for failures, which may be handled by <br>a global logger but is not evident in this diff.<br>
<details open><summary>Referred Code</summary>

```php
try {
    $validatedData = $request->validated();
    $result = $this->limousineClassService->getAvailableLimousineClasses($validatedData);
    if ($result['error']) {
        return $this->apiResponse(400, $result['message']);
    }
    $officeId = $this->limousineClassService->resolveOfficeId($validatedData);
    return $this->apiResponse(
        200,
        $result['message'],
        AvailableLimousineClassResource::collection($result['data'])
            ->additional(['office_id' => $officeId])
            ->each->setOfficeId($officeId)
    );
} catch (Exception $e) {
    return $this->apiResponse(500, __('Vehicles::RentalClass.error.general'));
}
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
<summary>Compliance check up to commit <a href='https://github.com/mitchdesigns-com/Ecral-be/commit/f04b8506225b7fd268d3844ab75c4e9c3749ced5'>f04b850</a></summary><br>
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
<details><summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/580/files#diff-31a10da89c1cbaf6f47eb4e00d770d4504cb4463ec93be40cb201a5e939dfc1bR18-R34'><strong>Missing audit logs</strong></a>: Newly added controller flows for fetching available classes and used vehicle types handle <br>outcomes and errors but do not log critical actions or results, making audit <br>reconstruction uncertain.<br>
<details open><summary>Referred Code</summary>

```php
try {
    $validatedData = $request->validated();
    $result = $this->limousineClassService->getAvailableLimousineClasses($validatedData);
    if ($result['error']) {
        return $this->apiResponse(400, $result['message']);
    }
    $officeId = $this->limousineClassService->resolveOfficeId($validatedData);
    return $this->apiResponse(
        200,
        $result['message'],
        AvailableLimousineClassResource::collection($result['data'])
            ->additional(['office_id' => $officeId])
            ->each->setOfficeId($officeId)
    );
} catch (Exception $e) {
    return $this->apiResponse(500, __('Vehicles::RentalClass.error.general'));
}
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/580/files#diff-31a10da89c1cbaf6f47eb4e00d770d4504cb4463ec93be40cb201a5e939dfc1bR32-R34'><strong>Swallowed exception</strong></a>: The try-catch returns a generic 500 without logging or including actionable context, which <br>may hinder debugging despite improved validation and early returns elsewhere.<br>
<details open><summary>Referred Code</summary>

```php
} catch (Exception $e) {
    return $this->apiResponse(500, __('Vehicles::RentalClass.error.general'));
}
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/580/files#diff-31a10da89c1cbaf6f47eb4e00d770d4504cb4463ec93be40cb201a5e939dfc1bR18-R31'><strong>No structured logs</strong></a>: New code paths add validations and error branches but do not emit structured logs for <br>successes or failures, providing no evidence that sensitive data is protected or excluded <br>from logs.<br>
<details open><summary>Referred Code</summary>

```php
try {
    $validatedData = $request->validated();
    $result = $this->limousineClassService->getAvailableLimousineClasses($validatedData);
    if ($result['error']) {
        return $this->apiResponse(400, $result['message']);
    }
    $officeId = $this->limousineClassService->resolveOfficeId($validatedData);
    return $this->apiResponse(
        200,
        $result['message'],
        AvailableLimousineClassResource::collection($result['data'])
            ->additional(['office_id' => $officeId])
            ->each->setOfficeId($officeId)
    );
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>

<tr><td align="center" colspan="2">

 <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
</details>

### qodo-code-review[bot] · 2025-11-17T12:18:22Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Code Suggestions ✨

<!-- f04b850 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Refactor validation logic to avoid duplication</summary>

___

**Consolidate duplicated validation logic from the <code>withValidator()</code> hook into the <br><code>rules()</code> method. This improves maintainability by using Laravel's built-in <br><code>required_if</code> rules instead of manual checks.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/580/files#diff-b48bc82f8662fb93c9ccd0e5f7cc3016aa948c871272c64e1124897e400ccf9aR38-R71">Modules/Vehicles/app/Http/Requests/LimousineClass/Site/AvailableLimousineClassesRequest.php [38-71]</a>
</summary>



```php
            'pickup_airport_id' => 'required_if:trip_direction,from_airport|nullable|integer|exists:airports,id',
            'dropoff_city_id' => 'required_if:trip_direction,from_airport|nullable|integer|exists:cities,id',
            'dropoff_area_id' => 'nullable|integer|exists:areas,id',

            'pickup_city_id' => 'required_if:trip_direction,to_airport|required_if:booking_type,travel|nullable|integer|exists:cities,id',
            'pickup_area_id' => 'nullable|integer|exists:areas,id',
            'dropoff_airport_id' => 'required_if:trip_direction,to_airport|nullable|integer|exists:airports,id',

            'return_date' => 'required_if:trip_type,round_trip|nullable|date|after:pickup_date',


 ... (clipped 24 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
class AvailableLimousineClassesRequest extends handlingResponseRequest
{
    public function rules(): array
    {
        return [
            // ...
            'trip_direction' => 'required_if:booking_type,airport_trip|...',
            'pickup_airport_id' => 'required_if:trip_direction,from_airport|...',
            // ...
        ];
    }

    public function withValidator($validator)
    {
        $validator->after(function ($validator) {
            if ($this->booking_type == 'airport_trip') {
                if ($this->trip_direction == 'from_airport') {
                    if (!$this->pickup_airport_id) { // Duplicated check
                        $validator->errors()->add('pickup_airport_id', '...');
                    }
                    // ... more duplicated checks
                }
            }
        });
    }
}

```



#### After:
```php
class AvailableLimousineClassesRequest extends handlingResponseRequest
{
    public function rules(): array
    {
        return [
            // ...
            'trip_direction' => 'required_if:booking_type,airport_trip|...',
            'pickup_airport_id' => 'required_if:trip_direction,from_airport|...',
            'dropoff_city_id' => 'required_if:trip_direction,from_airport|required_if:booking_type,travel|...',
            'pickup_city_id' => 'required_if:trip_direction,to_airport|required_if:booking_type,travel|...',
            'dropoff_airport_id' => 'required_if:trip_direction,to_airport|...',
            // ...
        ];
    }

    public function withValidator($validator)
    {
        $validator->after(function ($validator) {
            // Only keep logic that cannot be expressed in rules()
            if ($this->booking_type == 'travel' && $this->pickup_city_id && $this->dropoff_city_id) {
                // ... check if at least one city is operational
            }
        });
    }
}

```




<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies significant duplication of validation logic between `rules()` and `withValidator()`, which harms maintainability and could lead to future bugs.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=2>General</td>
<td>



<details><summary>Refactor to remove duplicate code</summary>

___

**Refactor the duplicated logic for finding an office from an airport ID by <br>consolidating the checks for <code>pickup_airport_id</code> and the legacy <code>airport_id</code> into a <br>single block.**

[Modules/Vehicles/app/Http/Services/LimousineClass/Site/LimousineClassService.php [77-92]](https://github.com/mitchdesigns-com/Ecral-be/pull/580/files#diff-e5a2df7425f28b9d20b9d785eac3aa9b3020df8fb33eeb54d257594098e1a04dR77-R92)

```diff
 if ($tripDirection == 'from_airport') {
-    if (!empty($request['pickup_airport_id'])) {
-        $airport = $this->airportRepository->findById($request['pickup_airport_id']);
-        if ($airport?->city) {
-            $office = $this->officeRepository->findByColumn('city_id', $airport->city->id);
-            return $office?->id;
-        }
-    }
-    if (!empty($request['airport_id'])) {
-        $airport = $this->airportRepository->findById($request['airport_id']);
+    $airportId = $request['pickup_airport_id'] ?? $request['airport_id'] ?? null;
+    if ($airportId) {
+        $airport = $this->airportRepository->findById($airportId);
         if ($airport?->city) {
             $office = $this->officeRepository->findByColumn('city_id', $airport->city->id);
             return $office?->id;
         }
     }
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies and refactors duplicated code for resolving an office ID, improving code readability and maintainability by applying the DRY principle.


</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Optimize database queries for efficiency<!-- not_implemented --></summary>

___

**Optimize the validation logic by combining two separate database queries for <br>checking operational cities into a single, more efficient query using <code>whereIn</code>.**

[Modules/Vehicles/app/Http/Requests/LimousineClass/Site/AvailableLimousineClassesRequest.php [85-94]](https://github.com/mitchdesigns-com/Ecral-be/pull/580/files#diff-b48bc82f8662fb93c9ccd0e5f7cc3016aa948c871272c64e1124897e400ccf9aR85-R94)

```diff
-$pickupCityIsOperational = City::where('id', $this->pickup_city_id)
+$isAnyCityOperational = City::whereIn('id', [$this->pickup_city_id, $this->dropoff_city_id])
     ->where('type', 'operational')
     ->exists();
 
-$dropoffCityIsOperational = City::where('id', $this->dropoff_city_id)
-    ->where('type', 'operational')
-    ->exists();
-if (!$pickupCityIsOperational && !$dropoffCityIsOperational) {
+if (!$isAnyCityOperational) {
     $validator->errors()->add('operational_city', 'At least one city must be operational');
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly identifies an opportunity to optimize two database queries into a single one using `whereIn`, which improves performance and is a good practice.


</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
