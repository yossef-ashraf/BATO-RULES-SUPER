# mitchdesigns-com/exception #161 — fix(mobile-app): Update payment callback to use custom order statuses

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/exception/pull/161
- **اتعمل:** 2026-01-06T08:02:57Z · **آخر تحديث:** 2026-01-06T15:03:57Z
- **الكومنتات:** 1 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** yossef-ashraf-MD, qodo-code-review[bot]

---

## ملخّصات المراجعات

### yossef-ashraf-MD — `COMMENTED` · 2026-01-06T08:04:39Z
change processing to wc-processing

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-06T08:03:18Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/exception/commit/b63900b9bef9983d36c7187bb593c4b9adc54c3d -->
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

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/161/files#diff-60ee149b6a15cf2f091a6bfa2680148de655c9d36909b195801a46975ebc812eR106-R106'><strong>Status update unchecked</strong></a>: The new calls to <code>$order-&gt;update_status(...)</code> do not validate/handle failure cases (e.g., <br>return value/exceptions), which may reduce robustness if the status change fails or <br>triggers unexpected side effects compared to the prior <code>payment_complete(...)</code> flow.<br>
<details open><summary>Referred Code</summary>

```php
$order->update_status('wc-confirmed');
$order->add_order_note('Payment completed successfully. Transaction ID: ' . $transaction_id);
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

### qodo-code-review[bot] · 2026-01-06T08:04:24Z
## PR Code Suggestions ✨

<!-- b63900b -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>✅ <s>Reinstate payment_complete() to prevent stock issues</s></summary>

___

<details><summary><b>Suggestion Impact:</b></summary>The commit did not add payment_complete() nor keep the custom wc-confirmed status. Instead, it switched the order status handling to standard WooCommerce statuses (wc-processing / wc-completed) and adjusted the "already processed" check accordingly, which is likely intended to restore standard WooCommerce side effects (including stock handling) via normal status transitions rather than an explicit payment_complete() call.


code diff:

```diff
-    if ($order->has_status(array('wc-confirmed', 'processing'))) {
+    if ($order->has_status(array('wc-completed', 'wc-processing'))) {
         mpgs_log('Order Already Processed', array('order_id' => $order_id, 'status' => $order->get_status()));
         $response = array(
             'status' => 'success',
@@ -103,7 +103,7 @@
         $transaction_id = isset($request_data['transaction'][0]['transaction']['id']) ? $request_data['transaction'][0]['transaction']['id'] : uniqid();
         mpgs_log('Transaction ID', array('transaction_id' => $transaction_id));
 
-        $order->update_status('wc-confirmed');
+        $order->update_status('wc-processing');
         $order->add_order_note('Payment completed successfully. Transaction ID: ' . $transaction_id);
```

</details>


___

**Reinstate the <code>payment_complete()</code> call before <code>update_status('wc-confirmed')</code> to <br>ensure crucial WooCommerce actions like stock reduction are correctly executed.**

[wp-content/themes/mitchdesigns/includes/mobile-app/payment.php [106-107]](https://github.com/mitchdesigns-com/exception/pull/161/files#diff-60ee149b6a15cf2f091a6bfa2680148de655c9d36909b195801a46975ebc812eR106-R107)

```diff
-$order->update_status('wc-confirmed');
+// Mark payment as complete to trigger standard WC actions like stock reduction.
+$order->payment_complete($transaction_id);
+
+// Now, set the custom status for the mobile app workflow.
+$order->update_status('wc-confirmed', 'Payment received via mobile app.');
 $order->add_order_note('Payment completed successfully. Transaction ID: ' . $transaction_id);
```


`[Suggestion processed]`


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a critical issue where removing `payment_complete()` can lead to inventory management problems. The proposed solution is robust, ensuring standard WooCommerce actions are triggered while still using the custom order status.

</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Cast payment amount to float</summary>

___

**Cast the <code>$request_data['amount']</code> to a float using <code>floatval()</code> before saving it as <br>post meta to ensure correct numeric storage.**

[wp-content/themes/mitchdesigns/includes/mobile-app/payment.php [110]](https://github.com/mitchdesigns-com/exception/pull/161/files#diff-60ee149b6a15cf2f091a6bfa2680148de655c9d36909b195801a46975ebc812eR110-R110)

```diff
-update_post_meta($order_id, '_payment_amount', isset($request_data['amount']) ? $request_data['amount'] : $order->get_total());
+update_post_meta($order_id, '_payment_amount', isset($request_data['amount']) ? floatval($request_data['amount']) : $order->get_total());
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 5</summary>

__

Why: This is a good practice suggestion that improves data integrity by ensuring the payment amount is stored as a numeric type, preventing potential issues with calculations or data formatting.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
