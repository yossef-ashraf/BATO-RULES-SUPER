# mitchdesigns-com/exception #181 — perf(dashboard): optimize order data fetching with batch queries (STG)

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/exception/pull/181
- **اتعمل:** 2026-01-11T13:41:11Z · **آخر تحديث:** 2026-01-11T14:28:25Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-11T13:41:37Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/exception/commit/ff5908c2a5f2f776fead037ef70d7de08f28e32b -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details><summary><strong>Unvalidated input in query
</strong></summary><br>

<b>Description:</b> The new code reads <code>$_GET['patch']</code> and passes it into <br><code>MD_get_order_ids_by_date($current_patch)</code> without sanitization/whitelisting, which could <br>enable query manipulation or SQL injection if <code>MD_get_order_ids_by_date</code> uses the value in <br>custom SQL (or allow unintended data exposure by selecting broader date ranges/patches <br>than intended).<br> <strong><a href='https://github.com/mitchdesigns-com/exception/pull/181/files#diff-ab8374355111c12ab7c25f3248d3c5abb40ab2a8c0b63df0f6f1acff525ec99cR13-R18'>master-branch.php [13-18]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$current_patch = isset($_GET['patch']) ? $_GET['patch'] : null;
$orders = MD_get_order_ids_by_date($current_patch);

// Optimization: Batch fetch ONLY needed data (Statuses & Branch Names)
$order_statuses = MD_batch_get_order_statuses($orders);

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
<tr><td rowspan=1>🔴</td>
<td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/181/files#diff-ab8374355111c12ab7c25f3248d3c5abb40ab2a8c0b63df0f6f1acff525ec99cR13-R15'><strong>Unsanitized GET input</strong></a>: The PR reads <code>$_GET[&#x27;patch&#x27;]</code> and passes it into <br><code>MD_get_order_ids_by_date($current_patch)</code> without sanitization/validation, increasing risk <br>of unsafe data handling depending on downstream query construction.<br>
<details open><summary>Referred Code</summary>

```php
$current_patch = isset($_GET['patch']) ? $_GET['patch'] : null;
$orders = MD_get_order_ids_by_date($current_patch);

```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/181/files#diff-ab8374355111c12ab7c25f3248d3c5abb40ab2a8c0b63df0f6f1acff525ec99cR14-R21'><strong>Missing empty guard</strong></a>: The PR batch-fetches statuses via <code>MD_batch_get_order_statuses($orders)</code> before verifying <br><code>$orders</code> is non-empty, which may cause errors or wasted work if <code>$orders</code> is empty or not an <br>array.<br>
<details open><summary>Referred Code</summary>

```php
$orders = MD_get_order_ids_by_date($current_patch);

// Optimization: Batch fetch ONLY needed data (Statuses & Branch Names)
$order_statuses = MD_batch_get_order_statuses($orders);

$files_data = [];
// Removed check for isset($orders) since we just defined it, but kept !empty check
if (!empty($orders)) {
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

### qodo-code-review[bot] · 2026-01-11T13:42:33Z
## PR Code Suggestions ✨

<!-- ff5908c -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=2>Security</td>
<td>



<details><summary>Use variadic prepare parameters</summary>

___

**Fix incorrect usage of <code>$wpdb->prepare</code> by using the spread operator (<code>...</code>) to pass <br>array elements as individual arguments, preventing a SQL injection <br>vulnerability.**

[dashboard/dashboard-functions.php [186]](https://github.com/mitchdesigns-com/exception/pull/181/files#diff-71885e1099b11ee3628f7a98a2eeb464651f0c88f2b47f8026d02d35dfe536b6R186-R186)

```diff
-$results = $wpdb->get_results($wpdb->prepare($query, $order_ids));
+$prepared_query = $wpdb->prepare($query, ...$order_ids);
+$results = $wpdb->get_results($prepared_query);
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 10</summary>

__

Why: This suggestion correctly identifies and fixes a critical security vulnerability (SQL injection) and a functional bug in the usage of `$wpdb->prepare`. The proposed fix is the correct and recommended way to handle `IN` clauses with `prepare`.


</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Whitelist patch query value</summary>

___

**Whitelist the <code>patch</code> query parameter to only allow expected values (<code>day</code>, <code>week</code>, <br><code>month</code>), enhancing security by validating user input.**

[dashboard/components/master-branch.php [13]](https://github.com/mitchdesigns-com/exception/pull/181/files#diff-ab8374355111c12ab7c25f3248d3c5abb40ab2a8c0b63df0f6f1acff525ec99cR13-R13)

```diff
-$current_patch = isset($_GET['patch']) ? $_GET['patch'] : null;
+$allowed_patches = ['day', 'week', 'month'];
+$current_patch = (isset($_GET['patch']) && in_array($_GET['patch'], $allowed_patches, true))
+    ? $_GET['patch']
+    : null;
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: This is a good security hardening practice. Whitelisting user input from `$_GET['patch']` prevents unexpected values from being passed to downstream functions, making the code more robust and secure.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Initialize branches array</summary>

___

**Initialize <code>$order_branches</code> as an empty array to prevent a potential undefined <br>variable notice and simplify the conditional logic by removing a redundant <br>check.**

[dashboard/components/master-branch.php [21-25]](https://github.com/mitchdesigns-com/exception/pull/181/files#diff-ab8374355111c12ab7c25f3248d3c5abb40ab2a8c0b63df0f6f1acff525ec99cR21-R25)

```diff
+$order_branches = [];
 if (!empty($orders)) {
-    // Batch data if not already present
-    if (empty($order_branches) && !empty($orders)) {
-        $order_branches = MD_batch_get_order_branches($orders);
-    }
+    // Batch data
+    $order_branches = MD_batch_get_order_branches($orders);
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 5</summary>

__

Why: The suggestion correctly identifies a potential undefined variable notice for `$order_branches` and a redundant check for `!empty($orders)`. The proposed fix improves code quality and prevents potential runtime notices.


</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
