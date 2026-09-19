# mitchdesigns-com/Ecral-be #443 — feat(payment): add payment status filter and improve transaction list

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/443
- **اتعمل:** 2025-10-13T09:40:20Z · **آخر تحديث:** 2025-10-13T12:49:45Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-13T09:40:46Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/864c099c0944fdcde4e6d2ae519b94bc50ef5167 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details><summary><strong>Filter logic override
</strong></summary><br>

<b>Description:</b> The code overwrites the existing 'or' conditions array when 'payment_status' is provided, <br>which can lead to logic bypass of other filters and unintended data exposure in search <br>results.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/443/files#diff-2a0bb97de07a05e948842505ba6626866b43129dc4cacfdbddb4800bff396a2eR61-R66'>PaymentMethodTransactionService.php [61-66]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
if ($request->get('payment_status')) {
    $payment_status = $request->get('payment_status') == 'Paid in Full' ? 'fully-paid' : 'partially-paid' ;
    $conditions['or'] = [
        ['payment_status', "{$payment_status}", '=']
    ];
}
```

</details></details></td></tr>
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

### qodo-code-review[bot] · 2025-10-13T09:41:57Z
## PR Code Suggestions ✨

<!-- 864c099 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Unify payment status calculation and filtering</summary>

___

**The suggestion highlights a mismatch between filtering, which uses a <br><code>payment_status</code> column on the transaction, and display, which dynamically <br>calculates status from the booking's total payments. It recommends storing the <br>payment status on the booking itself to unify logic, fix incorrect filtering, <br>and resolve a potential N+1 query issue.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/443/files#diff-2a0bb97de07a05e948842505ba6626866b43129dc4cacfdbddb4800bff396a2eR61-R66">Modules/Payment/app/Http/Services/Admin/PaymentMethodTransactionService.php [61-66]</a>
</summary>



```php
        if ($request->get('payment_status')) {
            $payment_status = $request->get('payment_status') == 'Paid in Full' ? 'fully-paid' : 'partially-paid' ;
            $conditions['or'] = [
                ['payment_status', "{$payment_status}", '=']
            ];
        }
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/443/files#diff-a1d41c3f372ec61f74bae663231f894d11aed40faaf4634df478cc912469506fR48-R68">Modules/Payment/app/Transformers/PaymentTransactionListResource.php [48-68]</a>
</summary>



```php
    private function calculatePaymentStatus()
    {
        if (!$this->booking) {
            return 'Unpaid';
        }

        $totalAmount = (float) $this->booking->total_amount;
        if ($this->booking->relationLoaded('paymentTransactions')) {
            $totalPaid = $this->booking->paymentTransactions->sum('paid_amount');
        } else {

 ... (clipped 11 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In PaymentMethodTransactionService.php
function buildSearchConditions($request) {
    // ...
    if ($request->get('payment_status')) {
        // Filters on the transaction's 'payment_status' column
        $status = map_status($request->get('payment_status'));
        $conditions['or'] = [['payment_status', $status, '=']];
    }
    // ...
}

// In PaymentTransactionListResource.php
function toArray($request) {
    return [
        // ...
        'payment_status' => $this->calculatePaymentStatus(), // Calculated on-the-fly
        // ...
    ];
}

function calculatePaymentStatus() {
    // N+1 query: sums all transactions for the booking
    $totalPaid = $this->booking->paymentTransactions()->sum('paid_amount');
    // ... logic to return 'Paid in Full', 'Deposit', etc.
}

```



#### After:
```php
// In a service/observer that updates bookings
function updateBookingStatus(Booking $booking) {
    $totalPaid = $booking->paymentTransactions()->sum('paid_amount');
    $booking->payment_status = calculate_status($totalPaid, $booking->total_amount);
    $booking->save();
}

// In PaymentMethodTransactionService.php
function buildSearchConditions($request) {
    // ...
    if ($request->get('payment_status')) {
        // Filter on the booking's status (requires a join)
        $status = map_status($request->get('payment_status'));
        $conditions[] = ['bookings.payment_status', $status, '='];
    }
    // ...
}

// In PaymentTransactionListResource.php
function toArray($request) {
    return [
        // ...
        'payment_status' => $this->booking->payment_status, // Read from single source of truth
        // ...
    ];
}

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a critical design flaw where filtering logic on the `payment_status` column is disconnected from the dynamic status calculation in the resource, which will cause the new filter feature to work incorrectly.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=2>Possible issue</td>
<td>



<details><summary>✅ <s>Fix bug that overwrites search filters</s></summary>

___

<details><summary><b>Suggestion Impact:</b></summary>The commit replaced the OR condition with an AND condition for payment_status, aligning with the suggestion's intent to prevent overwriting other filters. It also adjusted the payment_status value handling.


code diff:

```diff
         if ($request->get('payment_status')) {
-            $payment_status = $request->get('payment_status') == 'Paid in Full' ? 'fully-paid' : 'partially-paid' ;
-            $conditions['or'] = [
+            $payment_status = $request->get('payment_status') ;
+            $conditions['and'] = [
                 ['payment_status', "{$payment_status}", '=']
             ];
```

</details>


___

**To fix a bug that overwrites search filters, change the <code>payment_status</code> filter to <br>be an <code>AND</code> condition, preventing it from clobbering other <code>OR</code> conditions.**

[Modules/Payment/app/Http/Services/Admin/PaymentMethodTransactionService.php [61-66]](https://github.com/mitchdesigns-com/Ecral-be/pull/443/files#diff-2a0bb97de07a05e948842505ba6626866b43129dc4cacfdbddb4800bff396a2eR61-R66)

```diff
 if ($request->get('payment_status')) {
     $payment_status = $request->get('payment_status') == 'Paid in Full' ? 'fully-paid' : 'partially-paid' ;
-    $conditions['or'] = [
-        ['payment_status', "{$payment_status}", '=']
-    ];
+    $conditions[] = ['payment_status', '=', $payment_status];
 }
```


`[Suggestion processed]`


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a critical bug where the new `payment_status` filter overwrites the existing `search` filter conditions, leading to incorrect query results when both are used.


</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>✅ <s>Prevent N+1 query performance issue</s></summary>

___

<details><summary><b>Suggestion Impact:</b></summary>The commit removed the relationLoaded conditional and standardized to a single summation source, addressing the N+1-triggering branch. However, it chose the query-based paymentTransactions()->sum(...) rather than enforcing the eager-loaded collection.


code diff:

```diff
-        if ($this->booking->relationLoaded('paymentTransactions')) {
-            $totalPaid = $this->booking->paymentTransactions->sum('paid_amount');
-        } else {
-            $totalPaid = $this->booking->paymentTransactions()->sum('paid_amount');
-        }
+        $totalPaid = $this->booking->paymentTransactions()->sum('paid_amount');
+        
         $totalPaid = (float) $totalPaid;
```

</details>


___

**To prevent a potential N+1 query issue, refactor the <code>calculatePaymentStatus</code> <br>method to rely on eager-loaded <code>paymentTransactions</code> relations, removing the <br>fallback that triggers a database query per item.**

[Modules/Payment/app/Transformers/PaymentTransactionListResource.php [48-68]](https://github.com/mitchdesigns-com/Ecral-be/pull/443/files#diff-a1d41c3f372ec61f74bae663231f894d11aed40faaf4634df478cc912469506fR48-R68)

```diff
 private function calculatePaymentStatus()
 {
     if (!$this->booking) {
         return 'Unpaid';
     }
 
     $totalAmount = (float) $this->booking->total_amount;
-    if ($this->booking->relationLoaded('paymentTransactions')) {
-        $totalPaid = $this->booking->paymentTransactions->sum('paid_amount');
-    } else {
-        $totalPaid = $this->booking->paymentTransactions()->sum('paid_amount');
-    }
-    $totalPaid = (float) $totalPaid;
+    // Ensure 'paymentTransactions' relation is eager-loaded to prevent N+1 queries.
+    $totalPaid = (float) $this->booking->paymentTransactions->sum('paid_amount');
+
     if ($totalPaid >= $totalAmount - 0.01) {
         return 'Paid in Full';
     } elseif ($totalPaid > 0) {
         return 'Deposit';
     } else {
         return 'Unpaid';
     }
 }
```


`[Suggestion processed]`


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a potential N+1 query performance issue and proposes a valid optimization by enforcing eager loading, which is a best practice for API transformers.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
