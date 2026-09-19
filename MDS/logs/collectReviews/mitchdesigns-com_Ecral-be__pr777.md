# mitchdesigns-com/Ecral-be #777 — fix: incorrect location formatting and end-date validation issues in …

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/777
- **اتعمل:** 2026-01-13T12:43:16Z · **آخر تحديث:** 2026-01-13T12:48:15Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-13T12:43:43Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/a190f8d7c61705fc5fd703e20003f0d8d07d6660 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td>🟢</td><td><details><summary><strong>No security concerns identified</strong></summary>
No security vulnerabilities detected by AI analysis. Human verification advised for critical code.
</details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>🟡</td>
<td>
<details>
<summary>🎫 <a href=https://github.com/mitchdesigns-com/Ecral-be/issues/770>#770</a></summary>
<table width='100%'><tbody>
<tr><td rowspan=1>🟢</td>
<td>Fix limousine booking pickup and drop-off location data so pickup is not <code>null</code> and drop-off <br>does not contain malformed formatting such as <code>", ,"</code>.<br></td></tr>
<tr><td rowspan=1>🔴</td>
<td>For limousine bookings with Trip Type = Travel, do not require/validate <code>end_date</code>, since <br>there is no end-date concept for this trip type.<br></td></tr>
<tr><td rowspan=1>⚪</td>
<td>Ensure vehicle assignment can proceed for the affected bookings without being blocked by <br>the <code>end_date</code> validation error.<br></td></tr>
</tbody></table>
</details>
</td></tr>
<tr><td colspan='2'><strong>Codebase Duplication Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>Codebase context is not defined </strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/core-abilities/rag_context_enrichment/'>guide</a> to enable codebase context checks.

</details></td></tr>
<tr><td colspan='2'><strong>Custom Compliance</strong></td></tr>
<tr><td rowspan=5>🟢</td><td>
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
<tr><td>
<details><summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/777/files#diff-9ae93d4572df4e61f2078e7fdf2750853a1cb3baec7361473b1b89237eb1cf26R26-R58'><strong>Filtering edge case</strong></a>: Using <code>array_filter($dropOffParts)</code> / <code>array_filter($pickupParts)</code> without a callback will <br>drop any “falsy” values (e.g., <code>&quot;0&quot;</code>), which may unintentionally remove valid <br>location components depending on business rules.<br>
<details open><summary>Referred Code</summary>

```php
        $dropOffParts = [
            $this->dropoff_city?->translations->where('language_id', $language_id)->first()?->name,
            $this->dropoff_area?->translations->where('language_id', $language_id)->first()?->name,
            $this->dropoff_address
        ];
        $dropOffLocation = implode(', ', array_filter($dropOffParts));
    } else {
        $pickupParts = [
            $this->pickup_city?->translations->where('language_id', $language_id)->first()?->name,
            $this->pickup_area?->translations->where('language_id', $language_id)->first()?->name,
            $this->pickup_address
        ];
        $pickupLocation = implode(', ', array_filter($pickupParts));
        $dropOffLocation = $this->dropoff_airport?->translations->where('language_id', $language_id)->first()?->name;
    }
} else {
    if ($this->trip_order == 'first_trip') {
        $pickupParts = [
            $this->pickup_city?->translations->where('language_id', $language_id)->first()?->name,
            $this->pickup_area?->translations->where('language_id', $language_id)->first()?->name,
            $this->pickup_address


 ... (clipped 12 lines)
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

### qodo-code-review[bot] · 2026-01-13T12:44:42Z
## PR Code Suggestions ✨

<!-- a190f8d -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Use a callback with array_filter</summary>

___

**Modify the <code>array_filter</code> call to use a callback, <code>fn($value) => $value !== null</code>, <br>to prevent it from incorrectly removing falsy values like the string '0' from <br>the location parts.**

[Modules/Booking/app/Transformers/Admin/LimousineBookingTripResource.php [26-31]](https://github.com/mitchdesigns-com/Ecral-be/pull/777/files#diff-9ae93d4572df4e61f2078e7fdf2750853a1cb3baec7361473b1b89237eb1cf26R26-R31)

```diff
 $dropOffParts = [
     $this->dropoff_city?->translations->where('language_id', $language_id)->first()?->name,
     $this->dropoff_area?->translations->where('language_id', $language_id)->first()?->name,
     $this->dropoff_address
 ];
-$dropOffLocation = implode(', ', array_filter($dropOffParts));
+$dropOffLocation = implode(', ', array_filter($dropOffParts, fn($value) => $value !== null));
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies a potential bug where `array_filter()` would remove valid address parts like `'0'`, and the proposed fix using a callback is accurate and improves the robustness of the new logic.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Refactor location formatting to reduce duplication</summary>

___

**To reduce code duplication in <code>LimousineBookingTripResource.php</code>, extract the <br>repeated location formatting logic into a private helper method. This will <br>simplify the <code>toArray</code> method and improve maintainability.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/777/files#diff-9ae93d4572df4e61f2078e7fdf2750853a1cb3baec7361473b1b89237eb1cf26R26-R31">Modules/Booking/app/Transformers/Admin/LimousineBookingTripResource.php [26-31]</a>
</summary>



```php
                        $dropOffParts = [
                            $this->dropoff_city?->translations->where('language_id', $language_id)->first()?->name,
                            $this->dropoff_area?->translations->where('language_id', $language_id)->first()?->name,
                            $this->dropoff_address
                        ];
                        $dropOffLocation = implode(', ', array_filter($dropOffParts));
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/777/files#diff-9ae93d4572df4e61f2078e7fdf2750853a1cb3baec7361473b1b89237eb1cf26R63-R68">Modules/Booking/app/Transformers/Admin/LimousineBookingTripResource.php [63-68]</a>
</summary>



```php
                $dropOffParts = [
                    $this->dropoff_city?->translations->where('language_id', $language_id)->first()?->name,
                    $this->dropoff_area?->translations->where('language_id', $language_id)->first()?->name,
                    $this->dropoff_address
                ];
                $dropOffLocation = implode(', ', array_filter($dropOffParts));
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In LimousineBookingTripResource.php
public function toArray(Request $request): array
{
    // ...
    switch ($serviceType) {
        case "airport":
            // ...
            $dropOffParts = [
                $this->dropoff_city?->translations->where('language_id', $language_id)->first()?->name,
                $this->dropoff_area?->translations->where('language_id', $language_id)->first()?->name,
                $this->dropoff_address
            ];
            $dropOffLocation = implode(', ', array_filter($dropOffParts));
            // ...
        case "city_ride":
            // ...
            $dropOffParts = [
                $this->dropoff_city?->translations->where('language_id', $language_id)->first()?->name,
                $this->dropoff_area?->translations->where('language_id', $language_id)->first()?->name,
                $this->dropoff_address
            ];
            $dropOffLocation = implode(', ', array_filter($dropOffParts));
            break;
        // ... more duplication
    }
    return [...];
}

```



#### After:
```php
// In LimousineBookingTripResource.php
public function toArray(Request $request): array
{
    // ...
    switch ($serviceType) {
        case "airport":
            // ...
            $dropOffLocation = $this->getFormattedAddress('dropoff', $language_id);
            // ...
        case "city_ride":
            // ...
            $dropOffLocation = $this->getFormattedAddress('dropoff', $language_id);
            break;
        // ...
    }
    return [...];
}

private function getFormattedAddress(string $type, int $language_id): string
{
    $parts = [
        $this->{$type.'_city'}?->translations->where('language_id', $language_id)->first()?->name,
        $this->{$type.'_area'}?->translations->where('language_id', $language_id)->first()?->name,
        $this->{$type.'_address'},
    ];
    return implode(', ', array_filter($parts));
}

```




<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly identifies significant code duplication for location formatting in `LimousineBookingTripResource.php` and proposes a valid refactoring that would improve maintainability and readability.


</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
