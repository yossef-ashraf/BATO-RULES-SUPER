# mitchdesigns-com/Ecral-be #782 — Feat: Add assigned vehicle filter

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/782
- **اتعمل:** 2026-01-13T15:17:47Z · **آخر تحديث:** 2026-01-13T15:24:43Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-13T15:18:15Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/31b2b53d299e2fecc8259cfee872b11f85eb1e70 -->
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
<tr><td rowspan=4>🔴</td>
<td>Fix promo code application so <code>calculate-total</code> returns a valid promo code <code>id</code> when a valid <br>code is applied.<br></td></tr>
<tr><td>Ensure the promo code discount amount is calculated correctly (e.g., EGP 100 for <code>NEW YEAR</code>) <br>instead of <code>0</code>.<br></td></tr>
<tr><td>Ensure the booking total returned by `calculate-total` reflects the discounted total.
</td></tr>
<tr><td>Ensure the promo code validation respects configuration (active status, valid date range, <br>minimum booking value, and booking type Rental & Limousine / City Ride flow).<br></td></tr>
</tbody></table>
</details>
</td></tr>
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

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/782/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R126-R129'><strong>No audit logging</strong></a>: The newly added admin-side filtering by <code>assigned_vehicle_id</code> does not add any audit <br>logging, so it is unclear whether critical booking read actions are traceable with user <br>and outcome context.<br>
<details open><summary>Referred Code</summary>

```php
if (isset($conditions['assigned_vehicle_id'])) {
    $conditions['relation']['trips'] = ['vehicle_id', $conditions['assigned_vehicle_id']];
    unset($conditions['assigned_vehicle_id']);
}
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/782/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R122-R125'><strong>Edge case handling</strong></a>: The new <code>assigned_vehicle_id</code> filter path does not explicitly handle <br>empty/invalid/non-scalar values, leaving robustness dependent on unseen request validation <br>or repository behavior.<br>
<details open><summary>Referred Code</summary>

```php
if (isset($conditions['assigned_vehicle_id'])) {
    $conditions['relation']['trips'] = ['vehicle_id', $conditions['assigned_vehicle_id']];
    unset($conditions['assigned_vehicle_id']);
}
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/782/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R126-R129'><strong>Input not validated</strong></a>: The external input <code>assigned_vehicle_id</code> is forwarded into query conditions without explicit <br>type/format validation in the service, so safety relies on unseen request validation and <br>repository parameterization.<br>
<details open><summary>Referred Code</summary>

```php
if (isset($conditions['assigned_vehicle_id'])) {
    $conditions['relation']['trips'] = ['vehicle_id', $conditions['assigned_vehicle_id']];
    unset($conditions['assigned_vehicle_id']);
}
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

### qodo-code-review[bot] · 2026-01-13T15:19:09Z
## PR Code Suggestions ✨

<!-- 31b2b53 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Avoid filtering on empty values</summary>

___

**Replace <code>isset()</code> with <code>!empty()</code> when checking for <code>assigned_vehicle_id</code> to prevent <br>filtering on empty or null values.**

[Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [126-129]](https://github.com/mitchdesigns-com/Ecral-be/pull/782/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R126-R129)

```diff
-if (isset($conditions['assigned_vehicle_id'])) {
+if (!empty($conditions['assigned_vehicle_id'])) {
     $conditions['relation']['trips'] = ['vehicle_id', $conditions['assigned_vehicle_id']];
     unset($conditions['assigned_vehicle_id']);
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly identifies that using `isset()` can lead to incorrect filtering if an empty value is passed for `assigned_vehicle_id`. Changing to `!empty()` makes the filter logic more robust and prevents potential bugs.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
