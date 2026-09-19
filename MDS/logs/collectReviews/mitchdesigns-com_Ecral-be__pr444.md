# mitchdesigns-com/Ecral-be #444 — feat(booking): add remaining payment completion for rental bookings

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/444
- **اتعمل:** 2025-10-13T11:18:12Z · **آخر تحديث:** 2025-10-14T09:00:53Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-13T11:18:45Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/8e7584eece68b9d1dcb57e07bc6acb6523fb361d -->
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

- [ ] Update <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
<details><summary>Compliance status legend</summary>
🟢 - Fully Compliant<br>
🟡 - Partial Compliant<br>
🔴 - Not Compliant<br>
⚪ - Requires Further Human Verification<br>
🏷️ - Compliance label<br>
</details>

### qodo-code-review[bot] · 2025-10-13T11:20:00Z
## PR Code Suggestions ✨

<!-- 8e7584e -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Implement robust multi-currency support</summary>

___

**The system incorrectly uses the default currency for new payment transactions <br>instead of the booking's original currency, which can lead to financial <br>miscalculations. All financial operations should consistently use the booking's <br>specific currency.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/444/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R799-R813">Modules/Booking/app/Http/Services/Admin/RentalBookingService.php [799-813]</a>
</summary>



```php
            // Get default currency
            $defaultCurrency = $this->currencyService->getDefaultCurrency();
            $currencyCode = $defaultCurrency ? $defaultCurrency->code : 'EGP';

            // Create payment transaction
            $transaction = $booking->paymentTransactions()->create([
                'customer_id' => $booking->customer_id,
                'payment_method_id' => $data['payment_method_id'],
                'original_amount' => $booking->total_amount,
                'paid_amount' => $paymentAmount,

 ... (clipped 5 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In RentalBookingService.php
function completeRemainingPayment($id, array $data) {
    // ...
    $totalPaid = $booking->paymentTransactions()->sum('paid_amount'); // Potentially sums different currencies
    $remainingAmount = $booking->total_amount - $totalPaid;

    // Get default currency, not the booking's currency
    $defaultCurrency = $this->currencyService->getDefaultCurrency();
    $currencyCode = $defaultCurrency ? $defaultCurrency->code : 'EGP';

    // Create new transaction with the default currency
    $transaction = $booking->paymentTransactions()->create([
        // ...
        'currency' => $currencyCode,
        // ...
    ]);
    // ...
}

```



#### After:
```php
// In RentalBookingService.php
function completeRemainingPayment($id, array $data) {
    // Assume booking has a 'currency' attribute
    $bookingCurrency = $booking->currency;

    // Filter transactions by the booking's currency before summing
    $totalPaid = $booking->paymentTransactions()
                          ->where('currency', $bookingCurrency)
                          ->sum('paid_amount');
    $remainingAmount = $booking->total_amount - $totalPaid;

    // Create new transaction with the booking's currency
    $transaction = $booking->paymentTransactions()->create([
        // ...
        'currency' => $bookingCurrency,
        // ...
    ]);
    // ...
}

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a critical flaw where new payments use the default system currency, which can cause data inconsistency and incorrect financial calculations if it differs from the booking's original currency.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=3>Possible issue</td>
<td>



<details><summary>Prevent race conditions with row-locking</summary>

___

**To prevent race conditions during payment processing, apply a pessimistic lock <br>using <code>lockForUpdate()</code> when fetching the booking record within the transaction.**

[Modules/Booking/app/Http/Services/Admin/RentalBookingService.php [759]](https://github.com/mitchdesigns-com/Ecral-be/pull/444/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R759-R759)

```diff
-$booking = $this->rentalBookingRepository->findById($id);
+// It's recommended to add a `findAndLock` method to your RentalBookingRepository
+// that executes `->where('id', $id)->lockForUpdate()->first()`.
+// Assuming such a method exists or can be added:
+$booking = $this->rentalBookingRepository->findAndLock($id);
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a critical race condition vulnerability in a financial transaction and proposes the standard solution (`lockForUpdate()`) to ensure data integrity.

</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Ensure accurate monetary value calculations<!-- not_implemented --></summary>

___

**To prevent floating-point inaccuracies in financial calculations, cast the <br><code>paid_amount</code> column to a decimal type before performing the sum operation.**

[Modules/Booking/app/Http/Services/Admin/RentalBookingService.php [774-776]](https://github.com/mitchdesigns-com/Ecral-be/pull/444/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R774-R776)

```diff
 $totalPaid = $booking->paymentTransactions()
     ->where('payment_status', 'success')
-    ->sum('paid_amount');
+    ->sum(DB::raw('CAST(paid_amount AS DECIMAL(10, 2))'));
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly points out the risk of floating-point inaccuracies in monetary calculations and provides a valid solution to ensure precision when summing `paid_amount`.

</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Safely compare floating-point monetary values<!-- not_implemented --></summary>

___

**To avoid issues with floating-point precision when comparing monetary values, <br>round both the <code>paymentAmount</code> and <code>remainingAmount</code> to two decimal places before <br>the check.**

[Modules/Booking/app/Http/Services/Admin/RentalBookingService.php [788-797]](https://github.com/mitchdesigns-com/Ecral-be/pull/444/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R788-R797)

```diff
 // Use provided amount or remaining amount
 $paymentAmount = $data['amount'] ?? $remainingAmount;
 
-if ($paymentAmount > $remainingAmount) {
+// Compare monetary values with a tolerance for floating point inaccuracies
+if (round($paymentAmount, 2) > round($remainingAmount, 2)) {
     return [
         'data' => null,
         'error' => true,
         'message' => __('Booking::Rental.amount_exceeds_remaining')
     ];
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=3 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies the issue of comparing floating-point numbers for monetary values and proposes a robust solution by rounding them before comparison.

</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
