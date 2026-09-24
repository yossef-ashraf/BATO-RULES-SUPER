# mitchdesigns-com/Ecral-be #786 — fix: include promo code details and validation messages in limousine booking calculation

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/786
- **اتعمل:** 2026-01-13T15:46:11Z · **آخر تحديث:** 2026-01-14T12:13:30Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-13T15:46:42Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/6698a93fa7b42fc59b6ea94467009ec809a4c551 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td>🟢</td><td><details><summary><strong>No security concerns identified</strong></summary>
No security vulnerabilities detected by AI analysis. Human verification advised for critical code.
</details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>🟡</td>
<td>
<details>
<summary>🎫 <a href=https://github.com/mitchdesigns-com/Ecral-be/issues/771>#771</a></summary>
<table width='100%'><tbody>
<tr><td rowspan=3>🔴</td>
<td>Promo code should return a valid <code>id</code> in the <code>calculate-total</code> response when a valid promo <br>code is applied.</td></tr>
<tr><td>Discount value should be applied correctly (e.g., EGP 100) and returned in the API <br>response (not <code>0</code>) when promo code conditions are met.</td></tr>
<tr><td>Total amount should reflect the discounted value in the calculation results.</td></tr>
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
<tr><td rowspan=1>🔴</td>
<td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/786/files#diff-4ce49960113d306a8e61a302734e5ce8336393b375c61858486c2689ed5c50e7R343-R345'><strong>Undefined variable risk</strong></a>: The new return fields reference <code>$promoCodeResult[...]</code> even when no promo code was applied, <br>which can trigger an &quot;Undefined variable&quot; notice and break expected graceful <br>handling.<br>
<details open><summary>Referred Code</summary>

```php
    'promo_code_message' => $promoCodeResult['message'] ?? null,
    'promo_code_validation_valid' => $promoCodeResult['valid'] ?? false
];
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details>
<summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/786/files#diff-4ce49960113d306a8e61a302734e5ce8336393b375c61858486c2689ed5c50e7R343-R345'><strong>Potential notice exposure</strong></a>: If PHP notices/warnings are surfaced to clients in this environment, the possible <br>&quot;Undefined variable&quot; notice could leak internal implementation details.<br>
<details open><summary>Referred Code</summary>

```php
    'promo_code_message' => $promoCodeResult['message'] ?? null,
    'promo_code_validation_valid' => $promoCodeResult['valid'] ?? false
];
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

### qodo-code-review[bot] · 2026-01-13T15:47:50Z
## PR Code Suggestions ✨

<!-- 6698a93 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Initialize promo code result defaults</summary>

___

**Initialize the <code>$promoCodeResult</code> variable at the start of the <br><code>applyLimousineDiscounts</code> function to prevent an "undefined variable" error when <br>no promo code is provided.**

[Modules/Booking/app/Traits/CalculateLimousineBookingTrait.php [310-314]](https://github.com/mitchdesigns-com/Ecral-be/pull/786/files#diff-4ce49960113d306a8e61a302734e5ce8336393b375c61858486c2689ed5c50e7R310-R314)

```diff
 protected function applyLimousineDiscounts(float $subTotal, array $request): array
 {
     $walletDiscount = 0;
     $promoCodeDiscount = 0;
     $promoCodeId = null;
+    $promoCodeResult = ['message' => null, 'valid' => false];
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies that `$promoCodeResult` would be undefined if no promo code is supplied, which would cause a PHP warning. Initializing the variable is the correct fix for this issue introduced in the PR.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Null-coalesce promo code fields<!-- not_implemented --></summary>

___

**Use the null coalescing operator (<code>??</code>) for fields within the <code>promo_code</code> array to <br>provide default values and prevent potential "Undefined array key" notices.**

[Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [385-391]](https://github.com/mitchdesigns-com/Ecral-be/pull/786/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R385-R391)

```diff
 'promo_code' => [
-    'id' => $calculationResult['promo_code_id'],
-    'code' => $calculationResult['promo_code'],
-    'discount' => $calculationResult['promo_code_discount'],
-    'validation_message' => $calculationResult['promo_code_message'],
-    'is_valid' => $calculationResult['promo_code_validation_valid']
+    'id'                 => $calculationResult['promo_code_id']           ?? null,
+    'code'               => $calculationResult['promo_code']              ?? null,
+    'discount'           => $calculationResult['promo_code_discount']     ?? 0,
+    'validation_message' => $calculationResult['promo_code_message']      ?? '',
+    'is_valid'           => $calculationResult['promo_code_validation_valid'] ?? false
 ],
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly points out a potential for "Undefined array key" notices if `$calculationResult` is missing expected keys. Applying null coalescing is a good defensive programming practice to make the code more robust.


</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
