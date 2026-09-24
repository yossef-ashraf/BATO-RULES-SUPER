# mitchdesigns-com/Ecral-be #429 — add validation for booking extension

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/429
- **اتعمل:** 2025-10-12T08:53:07Z · **آخر تحديث:** 2025-10-12T10:41:49Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-12T08:53:37Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/ed13d87abb61cdfaee3d84f75b6acde378219632 -->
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
<tr><td>⚪</td><td><details><summary><strong>No custom compliance provided</strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/'>guide</a> to enable custom compliance check.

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

### qodo-code-review[bot] · 2025-10-12T08:54:32Z
## PR Code Suggestions ✨

<!-- ed13d87 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Security</td>
<td>



<details><summary>Avoid exposing exception details to users</summary>

___

**Remove the exception message (<code>$e->getMessage()</code>) from the user-facing error <br>response to prevent potential information disclosure, which is a security risk. <br>Log the detailed exception server-side instead.**

[Modules/Booking/app/Http/Requests/ExtendRentalBookingRequest.php [67-69]](https://github.com/mitchdesigns-com/Ecral-be/pull/429/files#diff-bf5c656d256a09de280c5e950c88d1f84ae4a00560975db8d702f93b1263cea5R67-R69)

```diff
 } catch (Exception $e) {
-    $fail(__('Booking::Rental.error.validation_failed').' '.$e->getMessage());
+    // It's recommended to log the exception for debugging purposes
+    // \Log::error('Booking extension validation failed: ' . $e->getMessage());
+    $fail(__('Booking::Rental.error.validation_failed'));
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This is a critical security suggestion, as exposing exception messages to the user can lead to information disclosure vulnerabilities. The proposed change correctly mitigates this risk.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Abstract duplicated validation logic</summary>

___

**Abstract the duplicated <code>afterCurrentEndDate</code> validation logic from <br><code>ExtendLimousineBookingRequest</code> and <code>ExtendRentalBookingRequest</code> into a reusable <br>component, like a custom validation rule or a base class, to improve <br>maintainability.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/429/files#diff-711f8a7e94b82d6a2f230327c1a014041e4c4c9727e494e8e1f12a45e2b47ee0R30-R74">Modules/Booking/app/Http/Requests/ExtendLimousineBookingRequest.php [30-74]</a>
</summary>



```php
    private function afterCurrentEndDate($bookingId)
    {
        return function ($attribute, $value, $fail) use ($bookingId) {
            if (!$bookingId) {
                $fail(__('Booking::Limousine.validation.booking_id_required'));
                return;
            }

            try {
                $bookingRepository = app(LimousineBookingRepository::class);

 ... (clipped 35 lines)
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/429/files#diff-bf5c656d256a09de280c5e950c88d1f84ae4a00560975db8d702f93b1263cea5R31-R71">Modules/Booking/app/Http/Requests/ExtendRentalBookingRequest.php [31-71]</a>
</summary>



```php
    private function afterCurrentEndDate($bookingId)
    {
        return function ($attribute, $value, $fail) use ($bookingId) {
            if (!$bookingId) {
                $fail(__('Booking::Rental.validation.booking_id_required'));
                return;
            }

            try {
                $bookingRepository = app(RentalBookingRepository::class);

 ... (clipped 31 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In ExtendLimousineBookingRequest.php
class ExtendLimousineBookingRequest extends ... {
    private function afterCurrentEndDate($bookingId) {
        return function (...) {
            // ... logic specific to Limousine ...
            $bookingRepository = app(LimousineBookingRepository::class);
            $booking = $bookingRepository->findById($bookingId);
            // ... date extraction for limousine ...
            // ... comparison logic ...
        };
    }
}

// In ExtendRentalBookingRequest.php
class ExtendRentalBookingRequest extends ... {
    private function afterCurrentEndDate($bookingId) {
        return function (...) {
            // ... logic specific to Rental ...
            $bookingRepository = app(RentalBookingRepository::class);
            $booking = $bookingRepository->findById($bookingId);
            // ... date extraction for rental ...
            // ... comparison logic ...
        };
    }
}

```



#### After:
```php
// In app/Rules/AfterCurrentEndDate.php
class AfterCurrentEndDate implements Rule {
    public function __construct(private string $bookingType, ...) { ... }

    public function passes($attribute, $value) {
        // ... shared validation logic ...
        $repository = $this->getRepository();
        $booking = $repository->findById(...);
        // ... get current end date via a strategy or interface ...
        // ... shared comparison logic ...
    }
    // ...
}

// In ExtendLimousineBookingRequest.php & ExtendRentalBookingRequest.php
public function rules(): array {
    return [
        'new_end_date' => [
            'required',
            'date',
            new AfterCurrentEndDate('limousine' or 'rental', ...),
        ],
        // ...
    ];
}

```




<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies significant code duplication in the `afterCurrentEndDate` method across two request classes, which impacts maintainability, and proposes a valid architectural improvement.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Log exceptions instead of swallowing them</summary>

___

**In the <code>catch</code> block, log the exception for debugging purposes instead of just <br>returning a generic failure message, which hides the root cause of the error.**

[Modules/Booking/app/Http/Requests/ExtendLimousineBookingRequest.php [70-72]](https://github.com/mitchdesigns-com/Ecral-be/pull/429/files#diff-711f8a7e94b82d6a2f230327c1a014041e4c4c9727e494e8e1f12a45e2b47ee0R70-R72)

```diff
 } catch (\Exception $e) {
+    // It's recommended to log the exception for debugging purposes
+    // \Log::error('Booking extension validation failed: ' . $e->getMessage());
     $fail(__('Booking::Limousine.error.validation_failed'));
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly points out that not logging the exception in the `catch` block hinders debugging, and proposing to add logging is a valid improvement for maintainability.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
