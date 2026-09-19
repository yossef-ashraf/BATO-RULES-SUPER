# mitchdesigns-com/Ecral-be #790 — Fix: payment method filter logic to support multi-select

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/790
- **اتعمل:** 2026-01-14T14:19:18Z · **آخر تحديث:** 2026-01-14T15:53:04Z
- **الكومنتات:** 1 ملخّص مراجعة، 1 على الكود، 2 في المحادثة
- **المراجعين:** nadermohamed1998, qodo-code-review[bot]

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-01-14T14:40:34Z

## كومنتات على الكود

### `Modules/Payment/app/Http/Services/Admin/PaymentMethodTransactionService.php`:73 — nadermohamed1998 · 2026-01-14T14:40:16Z
```diff
@@ -66,10 +68,12 @@ private function buildSearchConditions($request)
         }
 
         if ($paymentMethodIds = $request->get('payment_method_ids')) {
-            if (is_array($paymentMethodIds) && ! empty($paymentMethodIds)) {
+            if (is_array($paymentMethodIds) && !empty($paymentMethodIds)) {
                 $paymentMethodIds = array_filter($paymentMethodIds, 'is_numeric');
-                if (! empty($paymentMethodIds)) {
-                    $conditions['payment_method_id'] = [$paymentMethodIds, 'IN'];
+                if (!empty($paymentMethodIds)) {
```
**nadermohamed1998:** Duplicated if condition "if (!empty($paymentMethodIds))", please make it only one check
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/790#discussion_r2690726943</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-14T14:19:50Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/9785a5327a1108b8a70b75b59e5980298a90f74e -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td>🟢</td><td><details><summary><strong>No security concerns identified</strong></summary>
No security vulnerabilities detected by AI analysis. Human verification advised for critical code.
</details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>🟡</td>
<td>
<details>
<summary>🎫 <a href=https://github.com/mitchdesigns-com/Ecral-be/issues/761>#761</a></summary>
<table width='100%'><tbody>
<tr><td rowspan=2>🟢</td>
<td>Payments page: Payment Method filter must support selecting multiple payment methods and <br>apply filtering using all selected values (multi-select behavior).<br></td></tr>
<tr><td>Filtering results must accurately reflect all selected payment methods (not only the first <br>selected option).<br></td></tr>
<tr><td rowspan=1>⚪</td>
<td>Applying filters after selecting multiple methods (e.g., Cash + Credit Card + Bank <br>Transfer) should return payments matching any of the selected methods.<br></td></tr>
</tbody></table>
</details>
</td></tr>
<tr><td colspan='2'><strong>Codebase Duplication Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>Codebase context is not defined </strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/core-abilities/rag_context_enrichment/'>guide</a> to enable codebase context checks.

</details></td></tr>
<tr><td colspan='2'><strong>Custom Compliance</strong></td></tr>
<tr><td rowspan=4>🟢</td><td>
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
<tr><td rowspan=2>⚪</td>
<td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/790/files#diff-2a0bb97de07a05e948842505ba6626866b43129dc4cacfdbddb4800bff396a2eR70-R78'><strong>Unhandled input shapes</strong></a>: The new <code>payment_method_ids</code> handling silently ignores non-array inputs (and contains <br>redundant nested empty checks), which may hide edge-case failures rather than handling <br>them explicitly.<br>
<details open><summary>Referred Code</summary>

```php
if ($paymentMethodIds = $request->get('payment_method_ids')) {
    if (is_array($paymentMethodIds) && !empty($paymentMethodIds)) {
        $paymentMethodIds = array_filter($paymentMethodIds, 'is_numeric');
        if (!empty($paymentMethodIds)) {
            if (!empty($paymentMethodIds)) {
                $conditions['in']['payment_method_id'] = $paymentMethodIds;
            }
        }
    }
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/790/files#diff-2a0bb97de07a05e948842505ba6626866b43129dc4cacfdbddb4800bff396a2eR70-R76'><strong>Partial input validation</strong></a>: While numeric filtering is applied, the new <code>payment_method_ids</code> filter does not <br>normalize/cast IDs (e.g., to ints) or handle alternate external input formats (e.g., <br>comma-separated strings), which may lead to inconsistent query conditions.<br>
<details open><summary>Referred Code</summary>

```php
if ($paymentMethodIds = $request->get('payment_method_ids')) {
    if (is_array($paymentMethodIds) && !empty($paymentMethodIds)) {
        $paymentMethodIds = array_filter($paymentMethodIds, 'is_numeric');
        if (!empty($paymentMethodIds)) {
            if (!empty($paymentMethodIds)) {
                $conditions['in']['payment_method_id'] = $paymentMethodIds;
            }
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

### qodo-code-review[bot] · 2026-01-14T14:20:38Z
## PR Code Suggestions ✨

<!-- 9785a53 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>General</td>
<td>



<details><summary>✅ <s>Remove redundant nested checks</s></summary>

___

<details><summary><b>Suggestion Impact:</b></summary>The commit removed the inner redundant `if (!empty($paymentMethodIds))` block and kept a single check before assigning `$conditions['in']['payment_method_id']`.


code diff:

```diff
                 if (!empty($paymentMethodIds)) {
-                    if (!empty($paymentMethodIds)) {
-                        $conditions['in']['payment_method_id'] = $paymentMethodIds;
-                    }
+                    $conditions['in']['payment_method_id'] = $paymentMethodIds;
                 }
```

</details>


___

**Remove the redundant nested <code>if (!empty($paymentMethodIds))</code> check to simplify the <br>logic.**

[Modules/Payment/app/Http/Services/Admin/PaymentMethodTransactionService.php [72-77]](https://github.com/mitchdesigns-com/Ecral-be/pull/790/files#diff-2a0bb97de07a05e948842505ba6626866b43129dc4cacfdbddb4800bff396a2eR72-R77)

```diff
 $paymentMethodIds = array_filter($paymentMethodIds, 'is_numeric');
 if (!empty($paymentMethodIds)) {
-    if (!empty($paymentMethodIds)) {
-        $conditions['in']['payment_method_id'] = $paymentMethodIds;
-    }
+    $conditions['in']['payment_method_id'] = $paymentMethodIds;
 }
```


`[Suggestion processed]`


<details><summary>Suggestion importance[1-10]: 5</summary>

__

Why: The suggestion correctly identifies and fixes a redundant nested `if` condition introduced in the PR, which improves code readability and maintainability.


</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
