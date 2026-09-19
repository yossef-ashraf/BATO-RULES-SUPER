# mitchdesigns-com/Ecral-be #566 — add comprehensive validation and update logic for rental booking modifications

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/566
- **اتعمل:** 2025-11-17T00:08:34Z · **آخر تحديث:** 2025-11-18T14:49:27Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-11-17T00:09:03Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/0b7b273125821d9fdf4b5a008dabd127eb523127 -->
#### (Compliance updated until commit https://github.com/mitchdesigns-com/Ecral-be/commit/0b7b273125821d9fdf4b5a008dabd127eb523127)
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=5>⚪</td>
<td><details><summary><strong>Insecure direct object reference
</strong></summary><br>

<b>Description:</b> The update logic trusts client-supplied pickup/dropoff location IDs and infers <br><code>pickup_office_id</code> from city/airport without ownership/visibility checks, enabling IDOR <br>where a user could reference offices/airports/cities/areas they shouldn't access; ensure <br>authorization/tenancy checks for these IDs beyond mere existence validation.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/566/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR302-R356'>RentalBookingService.php [302-356]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
switch ($booking_details['pickup_type']) {
    case "office":
        $pickupOfficeID = $booking_details['pickup_office_id'];
        break;
    case "address":
        $city = $this->cityRepository->findById($booking_details['pickup_city_id']);
        $pickupOfficeID = $city->offices->first()?->id;
        break;
    case "airport":
        $airport = $this->airportRepository->findById($booking_details['pickup_airport_id']);
        $pickupOfficeID = $airport->city?->offices->first()?->id;
        break;
}

$updateData = [
    'rental_class_id' => $request['rental_class_id'],
    'duration' => $calculatedData['days'],

    'total_amount' => $calculatedData['total_amount'],
    'taxes' => $calculatedData['taxes'],
    'pickup_fees' => $calculatedData['pickup_fees'],


 ... (clipped 34 lines)
```

</details></details></td></tr>
<tr><td><details><summary><strong>Payment tampering risk
</strong></summary><br>

<b>Description:</b> Payment status and transaction amounts are derived from client-provided <code>payment_details</code> <br>(including <code>amount_paid</code> and <code>payment_status</code>) without server-side validation against actual <br>gateway results, allowing payment tampering; restrict client control of status/amount and <br>verify against trusted payment provider or internal rules.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/566/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR278-R301'>RentalBookingService.php [278-301]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
// Handle payment difference
if ($remainingAmount > 0) {
    $amountPaid = $request['payment_details']['amount_paid'];
    if ($amountPaid > $remainingAmount) {
        return [
            'data' => null,
            'error' => true,
            'message' => __('Booking::Rental.amount_exceeds_remaining')
        ];
    }
    // Create payment transaction
    $this->createPaymentTransaction($booking, $request['payment_details'], $remainingAmount);
} elseif ($remainingAmount < 0) {
    // TODO: Implement refund logic based on the customer choice (cc OR wallet)
}
$totalPaid = $booking->paymentTransactions->sum('paid_amount') + ($request['payment_details']['amount_paid'] ?? 0);
if ($totalPaid >= $newTotalAmount) {
    $newPaymentStatus = 'fully-paid';
} elseif ($totalPaid > 0) {
    $newPaymentStatus = 'partially-paid';
} else {


 ... (clipped 3 lines)
```

</details></details></td></tr>
<tr><td><details><summary><strong>Promo code abuse
</strong></summary><br>

<b>Description:</b> Promo code validation now returns status/messages but still calculates and applies <br>discounts based on user-provided context (rental_class_id and location fields) from the <br>request, which can be manipulated; discount eligibility should be computed from <br>server-side booking or repository lookups to prevent abuse.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/566/files#diff-28acbd76959b9d1283fb221ddcc40b38c6e9492e1f4ec8002a3ecbadd6ff6110R123-R166'>HasPricingRentalCalculation.php [123-166]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
// total amount after deduct discounts (wallet, promo code)
$totalAmount = $totalAmount - $promoCodeDiscount - $walletDiscount;
$totalAmount = max(0, $totalAmount);

$minDepositPercentage = (int)SystemConfiguration::where('field_key', 'payment_min_deposit_percentage')->value('field_value') ?? 30;
$minDepositAmount = round($totalAmount * ($minDepositPercentage / 100), 2);

return [
    'error' => false,
    'message' => 'success',
    'data' => [
        'total_amount' => round($totalAmount, 2),
        'days' => $days,
        'base_price' => round($basePrice, 2),
        'taxes' => round($taxes, 2),
        'subtotal' => round($subtotal, 2),
        'extras_fees' => round($extrasTotal, 2),
        'pickup_fees' => round($pickupFee, 2),
        'dropoff_fees' => round($dropOffFee, 2),
        'insurance_fees' => round($insurance_fees, 2),
        'min_deposit' => [


 ... (clipped 23 lines)
```

</details></details></td></tr>
<tr><td><details><summary><strong>Unverified payment transaction creation
</strong></summary><br>

<b>Description:</b> The <code>createPaymentTransaction</code> assigns a UUID <code>pay_transaction_id</code> for offline methods without <br>verifying method codes against a safe enum and logs/creates transaction based solely on <br>client inputs, which could facilitate fraudulent records; enforce strict method validation <br>and reconciliation.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/566/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR410-R425'>RentalBookingService.php [410-425]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
    $payTransactionId = (string) Str::uuid();
}

$booking->paymentTransactions()->create([
    'customer_id' => $booking->customer_id,
    'payment_method_id' => $paymentDetails['payment_method_id'],
    'transfer_attachment_id' => $paymentDetails['transfer_attachment_id'] ?? null,
    'original_amount' => $remainingAmount,
    'paid_amount' => $paymentDetails['amount_paid'],
    'remaining_amount' => $remainingAmount - $paymentDetails['amount_paid'],
    'payment_status' => $paymentDetails['payment_status'],
    'currency' => $defaultCurrency?->code ?? 'EGP',
    'pay_transaction_id' => $payTransactionId,
    'notes' => $paymentDetails['notes'] ?? 'Additional payment for booking modification'
]);

```

</details></details></td></tr>
<tr><td><details><summary><strong>Transaction not rolled back</strong></summary><br>

<b>Description:</b> The service returns early on validation/pricing failures without calling <code>DB::rollBack()</code> <br>after <code>DB::beginTransaction()</code>, which could leave open transactions and cause inconsistent <br>state or deadlocks under certain database drivers; ensure rollback on all early returns <br>inside a transaction.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/566/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR239-R271'>RentalBookingService.php [239-271]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$canEdit = $this->canEditBooking($booking);
if (!$canEdit['can_edit']) {
    return [
        'data' => null,
        'error' => true,
        'message' => $canEdit['message'] ?? __('Booking::RentalBooking.cannot_edit')
    ];
}

$booking_details = $request['booking_details'];
if ($booking->pickup_type !== $booking_details['pickup_type']) {
    return [
        'data' => null,
        'error' => true,
        'message' => __('Booking::RentalBooking.pickup_type_cannot_change')
    ];
}
if ($booking->dropoff_type !== $booking_details['dropoff_type']) {
    return [
        'data' => null,
        'error' => true,


 ... (clipped 12 lines)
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

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/566/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR371-R438'><strong>Audit coverage</strong></a>: New critical actions (booking updates and payment transactions) are logged via <br>ActivityLogService, but it is unclear from the diff whether logs include user ID, <br>timestamps, and outcomes in a structured format across all failure paths.<br>
<details open><summary>Referred Code</summary>

```php
    ActivityLogService::log(
        'Booking Activity',
        'rental_booking_updated',
        "Updated rental booking #{$booking->number}",
        $booking->customer,
        $booking,
        [
            'old_total' => $booking->total_amount,
            'new_total' => $calculatedData['total_amount'],
            'payment_status' => $newPaymentStatus
        ]
    );

    DB::commit();

    return [
        'data' => $data,
        'error' => false,
        'message' => __('Booking::RentalBooking.updated_successfully')
    ];
} catch (Exception $e) {


 ... (clipped 47 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/566/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR290-R293'><strong>Partial handling</strong></a>: Update flow handles many errors and validations, but refund path on negative remaining <br>amount is a TODO and missing implementation may leave an edge case unhandled.<br>
<details open><summary>Referred Code</summary>

```php
} elseif ($remainingAmount < 0) {
    // TODO: Implement refund logic based on the customer choice (cc OR wallet)
}
$totalPaid = $booking->paymentTransactions->sum('paid_amount') + ($request['payment_details']['amount_paid'] ?? 0);
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/566/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR371-R394'><strong>Log contents</strong></a>: Logging statements and activity logs are added, but the diff does not show whether <br>sensitive fields (e.g., addresses, payment details) are excluded from logs or structured <br>safely.<br>
<details open><summary>Referred Code</summary>

```php
    ActivityLogService::log(
        'Booking Activity',
        'rental_booking_updated',
        "Updated rental booking #{$booking->number}",
        $booking->customer,
        $booking,
        [
            'old_total' => $booking->total_amount,
            'new_total' => $calculatedData['total_amount'],
            'payment_status' => $newPaymentStatus
        ]
    );

    DB::commit();

    return [
        'data' => $data,
        'error' => false,
        'message' => __('Booking::RentalBooking.updated_successfully')
    ];
} catch (Exception $e) {


 ... (clipped 3 lines)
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
<summary>Compliance check up to commit <a href='https://github.com/mitchdesigns-com/Ecral-be/commit/6ab6ab72cfb26ff9ba0704fa6d6ccf88ff7d131c'>6ab6ab7</a></summary><br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details><summary><strong>Race condition on relation update
</strong></summary><br>

<b>Description:</b> Deleting and recreating booking extras without guarding against concurrent updates can <br>cause race conditions and data loss; use sync on the relationship (e.g., sync IDs) or wrap <br>in a stricter transaction/locking to avoid losing concurrent changes.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/566/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR349-R359'>RentalBookingService.php [349-359]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
if (isset($booking_details['extras'])) {
    // Delete old extras
    $booking->extras()->delete();

    // Add new extras
    foreach ($booking_details['extras'] as $extraId) {
        $booking->extras()->create([
            'booking_type' => 'RentalBooking',
            'extra_id' => $extraId,
        ]);
    }
```

</details></details></td></tr>
<tr><td><details><summary><strong>Information disclosure in errors
</strong></summary><br>

<b>Description:</b> Returning promo code validation status and message to clients without sanitization can <br>leak internal validation logic; ensure messages are safe for exposure and avoid revealing <br>segmentation rules or internal states beyond necessary user-facing errors.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/566/files#diff-28acbd76959b9d1283fb221ddcc40b38c6e9492e1f4ec8002a3ecbadd6ff6110R151-R165'>HasPricingRentalCalculation.php [151-165]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
        ],
        'wallet' => [
            'used' => $data['use_wallet'] ?? false,
            'discount' => round($walletDiscount, 2),
        ],
        'promo_code' => [
            'id' => $promoCodeId,
            'code' => $data['promo_code'] ?? null,
            'discount' => round($promoCodeDiscount, 2),
            'status' => $promoCodeStatus,
            'message' => $promoCodeMessage
        ],
        'currency' => 'EGP'
    ]
];
```

</details></details></td></tr>
<tr><td><details><summary><strong>Promo code enumeration risk</strong></summary><br>

<b>Description:</b> Using 'exists:promo_codes,code' alone allows enumeration of valid promo codes via the <br>update endpoint; consider rate limiting, using opaque promo identifiers, or validating <br>promo server-side without revealing existence to mitigate brute-force enumeration.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/566/files#diff-757e06d5bc0be758cd95462fe1242b88ddcf1e2dffe4e8115c96b7cd19b9addcR85-R87'>RentalBookingUpdateRequest.php [85-87]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
'use_wallet' => ['nullable', 'boolean'],
'promo_code' => ['nullable', 'string', 'exists:promo_codes,code'],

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
<tr><td rowspan=1>🟢</td><td>
<details><summary><strong>Generic: Meaningful Naming and Self-Documenting Code</strong></summary><br>

**Objective:** Ensure all identifiers clearly express their purpose and intent, making code <br>self-documenting<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=1>🔴</td>
<td><details>
<summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/566/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR388-R391'><strong>Leaky errors</strong></a>: User-facing error message includes the exception message (&#x27;$e-&gt;getMessage()&#x27;) <br>which can leak internal system details.<br>
<details open><summary>Referred Code</summary>

```php
    'data' => null,
    'error' => true,
    'message' => __('Booking::RentalBooking.error') . ' ' . $e->getMessage()
];
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=4>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/566/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR240-R391'><strong>Partial auditing</strong></a>: The update action logs a booking update event but it is unclear if user ID and outcome are <br>consistently captured across all critical branches (e.g., early returns and errors) making <br>the audit trail potentially incomplete.<br>
<details open><summary>Referred Code</summary>

```php
// Check if can edit
$canEdit = $this->canEditBooking($booking);
if (!$canEdit['can_edit']) {
    return [
        'data' => null,
        'error' => true,
        'message' => $canEdit['message'] ?? __('Booking::RentalBooking.cannot_edit')
    ];
}

$booking_details = $request['booking_details'];
if ($booking->pickup_type !== $booking_details['pickup_type']) {
    return [
        'data' => null,
        'error' => true,
        'message' => __('Booking::RentalBooking.pickup_type_cannot_change')
    ];
}
if ($booking->dropoff_type !== $booking_details['dropoff_type']) {
    return [
        'data' => null,


 ... (clipped 131 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/566/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR384-R391'><strong>Error exposure</strong></a>: The catch block returns a user-facing message concatenated with the raw exception message, <br>which may expose internal details and lacks structured context for debugging.<br>
<details open><summary>Referred Code</summary>

```php
DB::rollBack();
Log::error('Error updating booking: ' . $e->getMessage());

return [
    'data' => null,
    'error' => true,
    'message' => __('Booking::RentalBooking.error') . ' ' . $e->getMessage()
];
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/566/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR384-R386'><strong>Unstructured log</strong></a>: Logging uses a free-form string for errors instead of structured fields and may log <br>exception messages that could include sensitive details.<br>
<details open><summary>Referred Code</summary>

```php
DB::rollBack();
Log::error('Error updating booking: ' . $e->getMessage());

```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/566/files#diff-757e06d5bc0be758cd95462fe1242b88ddcf1e2dffe4e8115c96b7cd19b9addcR26-R93'><strong>Partial validation</strong></a>: While comprehensive, validation omits constraints like max lengths for strings and <br>stricter date relationships (e.g., combining date and time to ensure dropoff after pickup <br>datetime), which could allow edge-case inputs.<br>
<details open><summary>Referred Code</summary>

```php
$bookingId = $this->route('id');

return [
    'rental_class_id' => ['required', 'exists:rental_classes,id'],

    // Booking details
    'booking_details' => ['required', 'array'],
    'booking_details.pickup_date' => ['required', 'date', 'after_or_equal:today'],
    'booking_details.pickup_time' => ['required', 'date_format:H:i'],
    'booking_details.dropoff_date' => ['required', 'date', 'after:booking_details.pickup_date'],
    'booking_details.dropoff_time' => ['required', 'date_format:H:i'],

    // Pickup type must match original booking
    'booking_details.pickup_type' => [
        'required',
        Rule::in(['office', 'airport', 'address']),
        function ($attribute, $value, $fail) use ($bookingId) {
            $booking = RentalBooking::find($bookingId);
            if ($booking && $booking->pickup_type !== $value) {
                $fail(__('Booking::RentalBooking.validation.pickup_type_cannot_change'));
            }


 ... (clipped 47 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>

<tr><td align="center" colspan="2">

 <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
</details>

### qodo-code-review[bot] · 2025-11-17T00:10:03Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Code Suggestions ✨

<!-- 6ab6ab7 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=2>High-level</td>
<td>



<details><summary>Re-evaluate the business logic for office assignment</summary>

___

**The current logic for assigning a <code>pickupOfficeID</code> arbitrarily selects the first <br>office associated with a city or airport. This should be replaced with a more <br>robust business rule to handle locations with multiple or no offices correctly.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/566/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR292-R295">Modules/Booking/app/Http/Services/Site/RentalBookingService.php [292-295]</a>
</summary>



```php
                case "address":
                    $city = $this->cityRepository->findById($booking_details['pickup_city_id']);
                    $pickupOfficeID = $city->offices->first()?->id;
                    break;
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/566/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR296-R299">Modules/Booking/app/Http/Services/Site/RentalBookingService.php [296-299]</a>
</summary>



```php
                case "airport":
                    $airport = $this->airportRepository->findById($booking_details['pickup_airport_id']);
                    $pickupOfficeID = $airport->city?->offices->first()?->id;
                    break;
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In RentalBookingService.php
public function update($id, $request) {
    // ...
    switch ($booking_details['pickup_type']) {
        case "address":
            $city = $this->cityRepository->findById(...);
            $pickupOfficeID = $city->offices->first()?->id; // Arbitrarily picks the first office
            break;
        case "airport":
            $airport = $this->airportRepository->findById(...);
            $pickupOfficeID = $airport->city?->offices->first()?->id; // Arbitrarily picks the first office
            break;
    }
    // ...
    $updateData = ['pickup_office_id' => $pickupOfficeID];
    $this->rentalBookingRepository->update($id, $updateData);
}

```



#### After:
```php
// In RentalBookingService.php
public function update($id, $request) {
    // ...
    switch ($booking_details['pickup_type']) {
        case "address":
            // Implement robust logic to select the correct office.
            // This could involve finding the nearest office, or a default office for the city.
            // It should also handle cases where no office is found.
            $pickupOfficeID = $this->findOfficeForCity($booking_details['pickup_city_id']);
            break;
        case "airport":
            // Similar robust logic for airports.
            $pickupOfficeID = $this->findOfficeForAirport($booking_details['pickup_airport_id']);
            break;
    }
    if (!$pickupOfficeID) {
        return ['error' => true, 'message' => 'No suitable office found.'];
    }
    // ...
}

```




<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: This suggestion highlights a significant flaw in the business logic that could lead to incorrect office assignments, causing operational problems and potential `null` pointer exceptions.


</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Consolidate validation logic into Form Requests</summary>

___

**The validation for pickup/dropoff type immutability is duplicated in both the <br><code>RentalBookingService</code> and the <code>RentalBookingUpdateRequest</code>. This redundant logic <br>should be removed from the service layer, centralizing all validation within the <br>Form Request.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/566/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR251-R264">Modules/Booking/app/Http/Services/Site/RentalBookingService.php [251-264]</a>
</summary>



```php
            if ($booking->pickup_type !== $booking_details['pickup_type']) {
                return [
                    'data' => null,
                    'error' => true,
                    'message' => __('Booking::RentalBooking.pickup_type_cannot_change')
                ];
            }
            if ($booking->dropoff_type !== $booking_details['dropoff_type']) {
                return [
                    'data' => null,

 ... (clipped 4 lines)
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/566/files#diff-757e06d5bc0be758cd95462fe1242b88ddcf1e2dffe4e8115c96b7cd19b9addcR39-R59">Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingUpdateRequest.php [39-59]</a>
</summary>



```php
            'booking_details.pickup_type' => [
                'required',
                Rule::in(['office', 'airport', 'address']),
                function ($attribute, $value, $fail) use ($bookingId) {
                    $booking = RentalBooking::find($bookingId);
                    if ($booking && $booking->pickup_type !== $value) {
                        $fail(__('Booking::RentalBooking.validation.pickup_type_cannot_change'));
                    }
                },
            ],

 ... (clipped 11 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In RentalBookingUpdateRequest.php
public function rules(): array {
    return [
        'booking_details.pickup_type' => [
            'required',
            function ($attribute, $value, $fail) use ($bookingId) {
                $booking = RentalBooking::find($bookingId);
                if ($booking && $booking->pickup_type !== $value) {
                    $fail('Pickup type cannot change.');
                }
            },
        ],
        // ...
    ];
}

// In RentalBookingService.php
public function update($id, $request) {
    $booking = ...;
    if ($booking->pickup_type !== $request['booking_details']['pickup_type']) {
        return ['error' => true, 'message' => 'Pickup type cannot change.'];
    }
    // ... update logic
}

```



#### After:
```php
// In RentalBookingUpdateRequest.php
public function rules(): array {
    return [
        'booking_details.pickup_type' => [
            'required',
            function ($attribute, $value, $fail) use ($bookingId) {
                $booking = RentalBooking::find($bookingId);
                if ($booking && $booking->pickup_type !== $value) {
                    $fail('Pickup type cannot change.');
                }
            },
        ],
        // ...
    ];
}

// In RentalBookingService.php
public function update($id, $request) {
    // The redundant validation is removed.
    // The service layer trusts the validated request data.
    $booking = ...;
    // ... update logic
}

```




<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies duplicated validation logic between the Form Request and the Service, which violates the Single Responsibility Principle and complicates future maintenance.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
