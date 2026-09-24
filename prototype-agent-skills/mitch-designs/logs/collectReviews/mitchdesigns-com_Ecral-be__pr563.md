# mitchdesigns-com/Ecral-be #563 — feat(RentalBooking): Add promo code and wallet support to booking calculation

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/563
- **اتعمل:** 2025-11-13T15:09:44Z · **آخر تحديث:** 2025-11-13T16:01:03Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-11-13T15:10:24Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/2b51525412165e08d3b1afc3f89e6afe79ea8ca4 -->
#### (Compliance updated until commit https://github.com/mitchdesigns-com/Ecral-be/commit/2b51525412165e08d3b1afc3f89e6afe79ea8ca4)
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
<details><summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/563/files#diff-3ad9079f107ccaf9a89ab44ea2db5cc65844925ea5d563ed311a7875f729569fR71-R127'><strong>Missing audit logs</strong></a>: New critical calculation paths (wallet and promo code application) do not add audit <br>logging for discount decisions or validation outcomes, which may be needed to reconstruct <br>pricing events.<br>
<details open><summary>Referred Code</summary>

```php
$walletUsed = false;
$walletDiscount = 0;
$customerId = Auth::id() ?? null;

if ($customerId && isset($data['use_wallet']) && $data['use_wallet'] === true) {
    $customer = Auth::user();
    if ($customer && $customer->wallet > 0) {
        $walletUsed = true;
        $walletDiscount = min($customer->wallet, $totalAmount);
    }
}

$promoCodeDiscount = 0;
$promoCodeMessage = null;

if (!empty($data['promo_code'])) {
    $promoCodeResult = $this->validateAndApplyPromoCode(
        $data['promo_code'],
        $totalAmount,
        $customerId
    );


 ... (clipped 36 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/563/files#diff-3ad9079f107ccaf9a89ab44ea2db5cc65844925ea5d563ed311a7875f729569fR71-R99'><strong>Edge case handling</strong></a>: Promo code validation returns structured messages, but wallet usage lacks error/edge <br>handling for zero/negative totals, insufficient wallet balance updates, and potential auth <br>nulls beyond simple checks.<br>
<details open><summary>Referred Code</summary>

```php
$walletUsed = false;
$walletDiscount = 0;
$customerId = Auth::id() ?? null;

if ($customerId && isset($data['use_wallet']) && $data['use_wallet'] === true) {
    $customer = Auth::user();
    if ($customer && $customer->wallet > 0) {
        $walletUsed = true;
        $walletDiscount = min($customer->wallet, $totalAmount);
    }
}

$promoCodeDiscount = 0;
$promoCodeMessage = null;

if (!empty($data['promo_code'])) {
    $promoCodeResult = $this->validateAndApplyPromoCode(
        $data['promo_code'],
        $totalAmount,
        $customerId
    );


 ... (clipped 8 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/563/files#diff-c8e8127ae8e06d8421e4e56fdeaa02e7dad74ecd78091f0a661c17aa59a90aacR43-R45'><strong>Weak validation</strong></a>: The new <code>promo_code</code> field is only marked nullable without format/existence validation, <br>which may allow invalid input into pricing logic.<br>
<details open><summary>Referred Code</summary>

```php
'use_wallet' => ['nullable', 'boolean'],
'promo_code' => ['nullable'],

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
<summary>Compliance check up to commit <a href='https://github.com/mitchdesigns-com/Ecral-be/commit/9d7680e20255cb44a9e3cec2e237fad41509cc80'>9d7680e</a></summary><br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=4>⚪</td>
<td><details><summary><strong>Insecure wallet usage
</strong></summary><br>

<b>Description:</b> Wallet discount relies on unauthenticated or client-controllable state via <br>auth()->user()->wallet without reloading from a trusted source and without atomic <br>deduction logic, enabling potential underpayment if the wallet balance is outdated or <br>manipulated in concurrent requests.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/563/files#diff-3ad9079f107ccaf9a89ab44ea2db5cc65844925ea5d563ed311a7875f729569fR71-R79'>HasPricingRentalCalculationSite.php [71-79]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$customerId = auth()?->id() ?? null;

if ($customerId && isset($data['use_wallet']) && $data['use_wallet'] === true) {
    $customer = auth()->user();
    if ($customer && $customer->wallet > 0) {
        $walletUsed = true;
        $walletDiscount = min($customer->wallet, $totalAmount);
    }
}
```

</details></details></td></tr>
<tr><td><details><summary><strong>Promo code brute-force
</strong></summary><br>

<b>Description:</b> Promo code validation uses $this->userRepository and PromoCode model directly but lacks <br>rate limiting or attempt throttling, allowing brute-force discovery of valid promo codes <br>and potential enumeration by attackers.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/563/files#diff-3ad9079f107ccaf9a89ab44ea2db5cc65844925ea5d563ed311a7875f729569fR134-R210'>HasPricingRentalCalculationSite.php [134-210]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
{
    try {
        $promo = PromoCode::where('code', $promoCode)
            ->where('status', 'active')
            ->first();

            if (!$promo) {
                return [
                    'valid' => false,
                    'discount' => 0,
                    'message' => __('Booking::Rental.promo_code_not_found')
                ];
            }
            $now = Carbon::now();
            if ($promo->valid_from && $now->lt(Carbon::parse($promo->valid_from))) {
                return [
                    'valid' => false,
                    'discount' => 0,
                    'message' => __('Booking::Rental.promo_code_not_started')
                ];
            }


 ... (clipped 56 lines)
```

</details></details></td></tr>
<tr><td><details><summary><strong>Weak input validation
</strong></summary><br>

<b>Description:</b> The new 'promo_code' request field is accepted with only 'sometimes' and no string <br>constraints (type/length/format), increasing risk of oversized input leading to <br>performance issues or log injection when echoed back in messages.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/563/files#diff-c8e8127ae8e06d8421e4e56fdeaa02e7dad74ecd78091f0a661c17aa59a90aacR42-R42'>RentalBookingCalculateTotalRequest.php [42-42]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
'promo_code' => ['sometimes'],
// Optional extras
```

</details></details></td></tr>
<tr><td><details><summary><strong>Sensitive log disclosure</strong></summary><br>

<b>Description:</b> Error logging concatenates raw exception messages into logs ('Error validating promo code: <br>' . $e->getMessage()), which may include sensitive database details and be exploitable for <br>log injection if upstream input is reflected in exception text.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/563/files#diff-3ad9079f107ccaf9a89ab44ea2db5cc65844925ea5d563ed311a7875f729569fR200-R205'>HasPricingRentalCalculationSite.php [200-205]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
    ];

} catch (\Exception $e) {
    \Illuminate\Support\Facades\Log::error('Error validating promo code: ' . $e->getMessage());
    return [
        'valid' => false,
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
<details><summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/563/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR196-R206'><strong>Partial logging</strong></a>: While booking creation is logged, new critical actions introduced by promo code and wallet <br>application during pricing are not explicitly audited, which may reduce traceability of <br>discount-related decisions.<br>
<details open><summary>Referred Code</summary>

```php
ActivityLogService::log('Booking Activity', 'rental_booking_created', "Started rental booking #{$booking->number}", $booking->customer, $booking, [
    'booking_number' => $booking->number,
    'total_amount' => $booking->total_amount,
    'pickup_date' => $booking->pickup_date->toISOString(),
    'dropoff_date' => $booking->dropoff_date->toISOString(),
    'rental_class_id' => $booking->rental_class_id,
]);

$this->handleRelations($booking, $data);

DB::commit();
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/563/files#diff-3ad9079f107ccaf9a89ab44ea2db5cc65844925ea5d563ed311a7875f729569fR69-R100'><strong>Edge cases</strong></a>: Wallet and promo code application lack explicit handling for negative totals, user without <br>auth context, and promo validation dependencies which may be defined elsewhere, <br>potentially requiring additional guards or messages at call sites.<br>
<details open><summary>Referred Code</summary>

```php
$walletUsed = false;
$walletDiscount = 0;
$customerId = auth()?->id() ?? null;

if ($customerId && isset($data['use_wallet']) && $data['use_wallet'] === true) {
    $customer = auth()->user();
    if ($customer && $customer->wallet > 0) {
        $walletUsed = true;
        $walletDiscount = min($customer->wallet, $totalAmount);
    }
}

$promoCodeValid = false;
$promoCodeDiscount = 0;
$promoCodeMessage = null;

if (!empty($data['promo_code'])) {
    $promoCodeResult = $this->validateAndApplyPromoCode(
        $data['promo_code'],
        $totalAmount,
        $customerId


 ... (clipped 11 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/563/files#diff-c8e8127ae8e06d8421e4e56fdeaa02e7dad74ecd78091f0a661c17aa59a90aacR42-R46'><strong>Weak validation</strong></a>: The new <code>promo_code</code> field is only marked <code>sometimes</code> without format or existence validation, <br>which may allow invalid or malicious input to reach business logic.<br>
<details open><summary>Referred Code</summary>

```php
    'promo_code' => ['sometimes'],
    // Optional extras
    'extras' => ['sometimes', 'array'],
    'extras.*' => ['required_with:extras', 'exists:extras,id'],
];
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>

<tr><td align="center" colspan="2">

 <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
</details>

### qodo-code-review[bot] · 2025-11-13T15:11:30Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Code Suggestions ✨

<!-- 9d7680e -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Prevent race conditions in wallet usage<!-- not_implemented --></summary>

___

**To prevent a race condition where a user's wallet balance could be used for <br>discounts multiple times concurrently, apply a pessimistic lock when fetching <br>the customer's record before reading their wallet balance.**

[Modules/Booking/app/Traits/HasPricingRentalCalculationSite.php [73-79]](https://github.com/mitchdesigns-com/Ecral-be/pull/563/files#diff-3ad9079f107ccaf9a89ab44ea2db5cc65844925ea5d563ed311a7875f729569fR73-R79)

```diff
 if ($customerId && isset($data['use_wallet']) && $data['use_wallet'] === true) {
-    $customer = auth()->user();
+    $customer = \Modules\Users\Models\User::where('id', $customerId)->lockForUpdate()->first();
     if ($customer && $customer->wallet > 0) {
         $walletUsed = true;
         $walletDiscount = min($customer->wallet, $totalAmount);
     }
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a critical race condition vulnerability with wallet balance calculations, which could lead to financial inconsistencies, and proposes a standard and effective solution using a pessimistic lock.

</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Clarify the discount application order</summary>

___

**The suggestion is to change the discount calculation logic. Instead of <br>calculating promo code and wallet discounts from the same total amount and <br>subtracting them together, they should be applied sequentially for clarity and <br>correctness.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/563/files#diff-3ad9079f107ccaf9a89ab44ea2db5cc65844925ea5d563ed311a7875f729569fR69-R98">Modules/Booking/app/Traits/HasPricingRentalCalculationSite.php [69-98]</a>
</summary>



```php
        $walletUsed = false;
        $walletDiscount = 0;
        $customerId = auth()?->id() ?? null;

        if ($customerId && isset($data['use_wallet']) && $data['use_wallet'] === true) {
            $customer = auth()->user();
            if ($customer && $customer->wallet > 0) {
                $walletUsed = true;
                $walletDiscount = min($customer->wallet, $totalAmount);
            }

 ... (clipped 20 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
function calculateRentalPricing(array $data): array
{
    // ...
    $totalAmount = ($subtotal + $taxes) - $offerDiscount;

    $walletDiscount = 0;
    if ($data['use_wallet'] === true) {
        $walletDiscount = min($customer->wallet, $totalAmount);
    }

    $promoCodeDiscount = 0;
    if (!empty($data['promo_code'])) {
        // promoCodeDiscount is calculated based on $totalAmount
        $promoCodeDiscount = calculatePromoDiscount($data['promo_code'], $totalAmount);
    }

    $totalAfterDiscounts = $totalAmount - $walletDiscount - $promoCodeDiscount;
    // ...
}

```



#### After:
```php
function calculateRentalPricing(array $data): array
{
    // ...
    $totalAmount = ($subtotal + $taxes) - $offerDiscount;

    $promoCodeDiscount = 0;
    if (!empty($data['promo_code'])) {
        // promoCodeDiscount is calculated based on $totalAmount
        $promoCodeDiscount = calculatePromoDiscount($data['promo_code'], $totalAmount);
    }
    $amountAfterPromo = $totalAmount - $promoCodeDiscount;

    $walletDiscount = 0;
    if ($data['use_wallet'] === true) {
        $walletDiscount = min($customer->wallet, $amountAfterPromo);
    }

    $totalAfterDiscounts = $amountAfterPromo - $walletDiscount;
    // ...
}

```




<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: This is a valid and important design suggestion regarding the business logic of discount application, as applying discounts sequentially versus in parallel can yield different final amounts and impact customer billing.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Optimize customer segment validation query<!-- not_implemented --></summary>

___

**Optimize the promo code segment validation by using a direct <code>exists()</code> query on <br>the <code>segments</code> relationship instead of fetching all segment IDs into an array for <br>an in-memory check.**

[Modules/Booking/app/Traits/HasPricingRentalCalculationSite.php [176-188]](https://github.com/mitchdesigns-com/Ecral-be/pull/563/files#diff-3ad9079f107ccaf9a89ab44ea2db5cc65844925ea5d563ed311a7875f729569fR176-R188)

```diff
 if ($promo->assigned_to_segment && $customerId) {
     $customer = $this->userRepository->findById($customerId);
     if ($customer) {
-        $customerSegmentIds = $customer->segments()->pluck('segments.id')->toArray();
-        if (!in_array($promo->segment_id, $customerSegmentIds)) {
+        $isCustomerInSegment = $customer->segments()->where('segments.id', $promo->segment_id)->exists();
+        if (!$isCustomerInSegment) {
             return [
                 'valid' => false,
                 'discount' => 0,
                 'message' => __('Booking::Rental.promo_code_segment_mismatch')
             ];
         }
     }
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion provides a valid performance optimization by replacing an in-memory array check with a more efficient database `exists()` query, reducing memory usage and query time.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
