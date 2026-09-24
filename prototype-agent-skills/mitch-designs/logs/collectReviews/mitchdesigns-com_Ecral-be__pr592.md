# mitchdesigns-com/Ecral-be #592 — feat(limousine-booking): restructure discount handling and add booking update scenario

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/592
- **اتعمل:** 2025-11-18T14:54:10Z · **آخر تحديث:** 2025-11-19T14:51:04Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-11-18T14:54:40Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/6268ba9c99009d7838b0279d6914a9409f3b7ada -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details><summary><strong>Inadequate wallet authorization
</strong></summary><br>

<b>Description:</b> Wallet balance is applied entirely as a discount based solely on the authenticated user's <br>wallet amount without verifying ownership against the booking/customer in the request, <br>enabling a user to reduce totals using another account's wallet if authentication context <br>is spoofed or mismatched.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/592/files#diff-4ce49960113d306a8e61a302734e5ce8336393b375c61858486c2689ed5c50e7R266-R273'>CalculateLimousineBookingTrait.php [266-273]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
// Apply wallet discount
if (isset($request['use_wallet']) && $request['use_wallet'] === true) {
    $customer = Auth::user();
    if ($customer && $customer->wallet > 0) {
        $walletDiscount = min($customer->wallet, $totalAmount);
    }
}

```

</details></details></td></tr>
<tr><td><details><summary><strong>Promo code abuse
</strong></summary><br>

<b>Description:</b> Promo code discount is applied based on the provided code without tying redemption to a <br>specific customer or persisting usage checks (e.g., per-user or global usage limits), <br>creating a risk of unlimited reuse if limits are expected but not enforced here.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/592/files#diff-4ce49960113d306a8e61a302734e5ce8336393b375c61858486c2689ed5c50e7R276-R287'>CalculateLimousineBookingTrait.php [276-287]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
    $customerId = Auth::id() ?? null;
    $promoCodeResult = $this->validateAndApplyLimousinePromoCode(
        $request['promo_code'],
        $totalAmount,
        $customerId
    );

    if ($promoCodeResult['valid']) {
        $promoCodeId = $promoCodeResult['promo_code']->id;
        $promoCodeDiscount = $promoCodeResult['discount'];
    }
}
```

</details></details></td></tr>
<tr><td><details><summary><strong>Missing ownership check
</strong></summary><br>

<b>Description:</b> Update-scenario difference calculation trusts client-supplied <code>booking_id</code> without verifying <br>that the authenticated user owns the booking, potentially exposing payment details and <br>enabling unauthorized payment/refund flows.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/592/files#diff-dd43c846e47d660f5c1f74cf60f8dccd8720cc3d7ee589134276406de86daf6cR318-R334'>LimousineBookingService.php [318-334]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
if (!empty($request['booking_id'])) {
    $booking = $this->limousineBookingRepository->findById($request['booking_id']);
    if ($booking) {
        $alreadyPaid = $booking->paymentTransactions->sum('paid_amount');
        $newTotalAmount = $responseData['total_amount'];
        $difference = $newTotalAmount - $alreadyPaid;

        $responseData['update_scenario'] = [
            'current_total' => round($booking->total_amount, 2),
            'new_total' => round($newTotalAmount, 2),
            'already_paid' => round($alreadyPaid, 2),
            'difference' => round($difference, 2),
            'requires_payment' => $difference > 0,
            'action_required' => $difference > 0 ? 'payment' : ($difference < 0 ? 'refund' : 'none'),
        ];
    }
}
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

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/592/files#diff-4ce49960113d306a8e61a302734e5ce8336393b375c61858486c2689ed5c50e7R257-R382'><strong>Missing auditing</strong></a>: New critical discount application and promo validation logic execute without any explicit <br>audit logging of who applied discounts, which code was used, and the outcome.<br>
<details open><summary>Referred Code</summary>

```php
/**
 * Apply wallet and promo code discounts
 */
protected function applyLimousineDiscounts(float $totalAmount, array $request): array
{
    $walletDiscount = 0;
    $promoCodeDiscount = 0;
    $promoCodeId = null;

    // Apply wallet discount
    if (isset($request['use_wallet']) && $request['use_wallet'] === true) {
        $customer = Auth::user();
        if ($customer && $customer->wallet > 0) {
            $walletDiscount = min($customer->wallet, $totalAmount);
        }
    }

    // Apply promo code discount
    if (!empty($request['promo_code'])) {
        $customerId = Auth::id() ?? null;
        $promoCodeResult = $this->validateAndApplyLimousinePromoCode(


 ... (clipped 105 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/592/files#diff-dd43c846e47d660f5c1f74cf60f8dccd8720cc3d7ee589134276406de86daf6cR318-R334'><strong>Null handling</strong></a>: Update scenario computes payment difference without guarding against null relations or <br>missing transactions, which may cause errors if paymentTransactions is null or absent.<br>
<details open><summary>Referred Code</summary>

```php
if (!empty($request['booking_id'])) {
    $booking = $this->limousineBookingRepository->findById($request['booking_id']);
    if ($booking) {
        $alreadyPaid = $booking->paymentTransactions->sum('paid_amount');
        $newTotalAmount = $responseData['total_amount'];
        $difference = $newTotalAmount - $alreadyPaid;

        $responseData['update_scenario'] = [
            'current_total' => round($booking->total_amount, 2),
            'new_total' => round($newTotalAmount, 2),
            'already_paid' => round($alreadyPaid, 2),
            'difference' => round($difference, 2),
            'requires_payment' => $difference > 0,
            'action_required' => $difference > 0 ? 'payment' : ($difference < 0 ? 'refund' : 'none'),
        ];
    }
}
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/592/files#diff-4ce49960113d306a8e61a302734e5ce8336393b375c61858486c2689ed5c50e7R374-R381'><strong>Log content risk</strong></a>: Error logs for promo code validation may include exception messages that could reveal <br>internal details depending on exception content, without structured or redacted fields.<br>
<details open><summary>Referred Code</summary>

```php
} catch (Exception $e) {
    Log::error('Error validating promo code: ' . $e->getMessage());
    return [
        'valid' => false,
        'discount' => 0,
        'message' => __('Booking::LimousineBooking.promo_code_error')
    ];
}
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/592/files#diff-4ce49960113d306a8e61a302734e5ce8336393b375c61858486c2689ed5c50e7R266-R358'><strong>Auth assumptions</strong></a>: Discount logic relies on Auth user and userRepository without explicit authorization <br>checks for wallet usage or promo applicability which may depend on business rules not <br>visible in the diff.<br>
<details open><summary>Referred Code</summary>

```php
// Apply wallet discount
if (isset($request['use_wallet']) && $request['use_wallet'] === true) {
    $customer = Auth::user();
    if ($customer && $customer->wallet > 0) {
        $walletDiscount = min($customer->wallet, $totalAmount);
    }
}

// Apply promo code discount
if (!empty($request['promo_code'])) {
    $customerId = Auth::id() ?? null;
    $promoCodeResult = $this->validateAndApplyLimousinePromoCode(
        $request['promo_code'],
        $totalAmount,
        $customerId
    );

    if ($promoCodeResult['valid']) {
        $promoCodeId = $promoCodeResult['promo_code']->id;
        $promoCodeDiscount = $promoCodeResult['discount'];
    }


 ... (clipped 72 lines)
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

### qodo-code-review[bot] · 2025-11-18T14:56:02Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Code Suggestions ✨

<!-- 6268ba9 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=3>Possible issue</td>
<td>



<details><summary>Fix undefined property for repository</summary>

___

**Replace the call to the undefined property <code>$this->userRepository</code> with the <br>correctly injected <code>$this->customerRepository</code> to prevent a fatal error during <br>promo code validation.**

[Modules/Booking/app/Traits/CalculateLimousineBookingTrait.php [347-359]](https://github.com/mitchdesigns-com/Ecral-be/pull/592/files#diff-4ce49960113d306a8e61a302734e5ce8336393b375c61858486c2689ed5c50e7R347-R359)

```diff
 if ($promo->assigned_to_segment && $customerId) {
-    $customer = $this->userRepository->findById($customerId);
+    $customer = $this->customerRepository->findById($customerId);
     if ($customer) {
         $customerSegmentIds = $customer->segments()->pluck('segments.id')->toArray();
         if (!in_array($promo->segment_id, $customerSegmentIds)) {
             return [
                 'valid' => false,
                 'discount' => 0,
                 'message' => __('Booking::LimousineBooking.promo_code_segment_mismatch')
             ];
         }
     }
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 10</summary>

__

Why: The suggestion correctly identifies a call to an undefined property `userRepository`, which would cause a fatal error, and provides the correct property `customerRepository` that is available in the service class.

</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Apply discounts sequentially to prevent issues</summary>

___

**Refactor the discount logic to apply the promo code discount first, and then <br>apply the wallet discount to the remaining amount to prevent excessive total <br>discounts.**

[Modules/Booking/app/Traits/CalculateLimousineBookingTrait.php [260-294]](https://github.com/mitchdesigns-com/Ecral-be/pull/592/files#diff-4ce49960113d306a8e61a302734e5ce8336393b375c61858486c2689ed5c50e7R260-R294)

```diff
 protected function applyLimousineDiscounts(float $totalAmount, array $request): array
 {
     $walletDiscount = 0;
     $promoCodeDiscount = 0;
     $promoCodeId = null;
+    $remainingTotal = $totalAmount;
 
-    // Apply wallet discount
-    if (isset($request['use_wallet']) && $request['use_wallet'] === true) {
-        $customer = Auth::user();
-        if ($customer && $customer->wallet > 0) {
-            $walletDiscount = min($customer->wallet, $totalAmount);
-        }
-    }
-
-    // Apply promo code discount
+    // Apply promo code discount first
     if (!empty($request['promo_code'])) {
         $customerId = Auth::id() ?? null;
         $promoCodeResult = $this->validateAndApplyLimousinePromoCode(
             $request['promo_code'],
-            $totalAmount,
+            $remainingTotal,
             $customerId
         );
 
         if ($promoCodeResult['valid']) {
             $promoCodeId = $promoCodeResult['promo_code']->id;
-            $promoCodeDiscount = $promoCodeResult['discount'];
+            $promoCodeDiscount = min($promoCodeResult['discount'], $remainingTotal);
+            $remainingTotal -= $promoCodeDiscount;
+        }
+    }
+
+    // Apply wallet discount on the remaining amount
+    if (isset($request['use_wallet']) && $request['use_wallet'] === true) {
+        $customer = Auth::user();
+        if ($customer && $customer->wallet > 0) {
+            $walletDiscount = min($customer->wallet, $remainingTotal);
         }
     }
 
     return [
         'wallet_discount' => $walletDiscount,
         'promo_code_discount' => $promoCodeDiscount,
         'promo_code_id' => $promoCodeId,
     ];
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a flaw in the discount logic that could lead to excessive discounts and proposes a more robust sequential application of discounts, which aligns better with standard business logic.

</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Prevent negative total after discounts</summary>

___

**Use <code>max(0, ...)</code> when calculating the final <code>totalAmount</code> to prevent it from <br>becoming negative if combined discounts exceed the original total.**

[Modules/Booking/app/Traits/CalculateLimousineBookingTrait.php [97]](https://github.com/mitchdesigns-com/Ecral-be/pull/592/files#diff-4ce49960113d306a8e61a302734e5ce8336393b375c61858486c2689ed5c50e7R97-R97)

```diff
-$totalAmount = $totalBeforeDiscounts - $walletDiscount - $promoCodeDiscount;
+$totalAmount = max(0, $totalBeforeDiscounts - $walletDiscount - $promoCodeDiscount);
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies a potential logic error where the total amount could become negative and proposes a simple, effective fix using `max(0, ...)` to enforce a non-negative total.

</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Refactor trait to eliminate duplication</summary>

___

**Refactor the <code>CalculateLimousineBookingTrait</code> to remove duplicated code. The <br><code>switch</code> statement should only calculate the service-specific subtotal, while <br>common logic like tax and discount calculations should be handled once outside <br>the switch.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/592/files#diff-4ce49960113d306a8e61a302734e5ce8336393b375c61858486c2689ed5c50e7R88-R112">Modules/Booking/app/Traits/CalculateLimousineBookingTrait.php [88-112]</a>
</summary>



```php
                    $taxesFees = $distanceTotalPrice * 0.14;
                    $totalBeforeDiscounts = $totalExtrasPrice + $distanceTotalPrice + $taxesFees;

                    // Apply wallet and promo code discounts
                    $discountsResult = $this->applyLimousineDiscounts($totalBeforeDiscounts, $request);
                    $walletDiscount = $discountsResult['wallet_discount'];
                    $promoCodeDiscount = $discountsResult['promo_code_discount'];
                    $promoCodeId = $discountsResult['promo_code_id'];

                    $totalAmount = $totalBeforeDiscounts - $walletDiscount - $promoCodeDiscount;

 ... (clipped 15 lines)
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/592/files#diff-4ce49960113d306a8e61a302734e5ce8336393b375c61858486c2689ed5c50e7R158-R182">Modules/Booking/app/Traits/CalculateLimousineBookingTrait.php [158-182]</a>
</summary>



```php
                    $taxesFees = $durationPrice * 0.14;
                    $totalBeforeDiscounts = $totalExtrasPrice + $durationPrice + $taxesFees;

                    // Apply wallet and promo code discounts
                    $discountsResult = $this->applyLimousineDiscounts($totalBeforeDiscounts, $request);
                    $walletDiscount = $discountsResult['wallet_discount'];
                    $promoCodeDiscount = $discountsResult['promo_code_discount'];
                    $promoCodeId = $discountsResult['promo_code_id'];

                    $totalAmount = $totalBeforeDiscounts - $walletDiscount - $promoCodeDiscount;

 ... (clipped 15 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
trait CalculateLimousineBookingTrait {
    public function calculate_limousine_booking($request) {
        // ...
        switch ($service_type) {
            case 'airport':
                $subtotal = ...; // calculate subtotal
                $taxesFees = $subtotal * 0.14;
                $totalBeforeDiscounts = $extras + $subtotal + $taxesFees;
                $discountsResult = $this->applyLimousineDiscounts(...);
                $totalAmount = $totalBeforeDiscounts - $discountsResult['...'];
                return [...]; // duplicated return structure

            case 'city_ride':
                $subtotal = ...; // calculate subtotal
                $taxesFees = $subtotal * 0.14;
                $totalBeforeDiscounts = $extras + $subtotal + $taxesFees;
                $discountsResult = $this->applyLimousineDiscounts(...);
                $totalAmount = $totalBeforeDiscounts - $discountsResult['...'];
                return [...]; // duplicated return structure
            // ... other cases are similar
        }
    }
}

```



#### After:
```php
trait CalculateLimousineBookingTrait {
    public function calculate_limousine_booking($request) {
        $subtotal = 0;
        // ...
        switch ($service_type) {
            case 'airport':
                $subtotal = ...; // calculate subtotal
                break;
            case 'city_ride':
                $subtotal = ...; // calculate subtotal
                break;
            // ... other cases
        }

        $taxesFees = $subtotal * 0.14;
        $totalBeforeDiscounts = $totalExtrasPrice + $subtotal + $taxesFees;
        $discountsResult = $this->applyLimousineDiscounts(...);
        $totalAmount = $totalBeforeDiscounts - ...;
        // ...
        return [...]; // single return structure
    }
}

```




<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies significant code duplication for tax, discount, and total calculations within the `CalculateLimousineBookingTrait`, and the proposed refactoring would centralize this logic, greatly improving code maintainability and readability.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
