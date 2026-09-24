# mitchdesigns-com/Ecral-be #530 — fix customer Search Function

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/530
- **اتعمل:** 2025-11-09T13:55:00Z · **آخر تحديث:** 2025-11-09T14:17:43Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-11-09T13:55:29Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/b26a0ee7c1d98941dfa7efdac9fd36c143bf8ef2 -->
#### (Compliance updated until commit https://github.com/mitchdesigns-com/Ecral-be/commit/b26a0ee7c1d98941dfa7efdac9fd36c143bf8ef2)
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td>🟢</td><td><details><summary><strong>No security concerns identified</strong></summary>
No security vulnerabilities detected by AI analysis. Human verification advised for critical code.
</details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>🟡</td>
<td>
<details>
<summary>🎫 <a href=https://github.com/mitchdesigns-com/Ecral-be/issues/517>#517</a></summary>
<table width='100%'><tbody>
<tr><td rowspan=2>🟢</td>
<td>Fix customer search so that searching by name returns matching customers.</td></tr>
<tr><td>Apply fix within Customers → Search & Filters module used by admin.</td></tr>
<tr><td rowspan=1>🔴</td>
<td>Ensure search also works for email and phone number queries.</td></tr>
<tr><td rowspan=1>⚪</td>
<td>Return results instead of "No customers found" when matches exist.</td></tr>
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

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/530/files#diff-965c2bf592738b6c4031e8924daeba7bedbd792245f897fdad9e09481661c22aR48-R52'><strong>Missing audit logs</strong></a>: The new search path using <code>searchByFullName($q)</code> and filtering by IDs does not show any <br>logging of the search action or outcome, making it unclear whether critical read access is <br>audited.<br>
<details open><summary>Referred Code</summary>

```php
    $customerIds = $this->customerRepository->searchByFullName($q);
    $conditions['or'][] = ['id', $customerIds, 'IN'];
}

$data = $this->customerRepository->getAllCustomersWithCond($conditions, $with, $limit, $page, $skip, $sort);
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/530/files#diff-965c2bf592738b6c4031e8924daeba7bedbd792245f897fdad9e09481661c22aR48-R50'><strong>Unhandled edge cases</strong></a>: The result of <code>searchByFullName($q)</code> is used directly in an IN clause without visible <br>handling for empty arrays, null, or repository errors, which may lead to unexpected <br>behavior.<br>
<details open><summary>Referred Code</summary>

```php
    $customerIds = $this->customerRepository->searchByFullName($q);
    $conditions['or'][] = ['id', $customerIds, 'IN'];
}
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/530/files#diff-965c2bf592738b6c4031e8924daeba7bedbd792245f897fdad9e09481661c22aR47-R50'><strong>Input validation unclear</strong></a>: The user-provided query <code>$q</code> is passed to <code>searchByFullName($q)</code> and then used to filter by <br>IDs without visible validation or sanitization in this change, relying on repository-layer <br>safeguards not shown in the diff.<br>
<details open><summary>Referred Code</summary>

```php
if (!empty($q)) {
    $customerIds = $this->customerRepository->searchByFullName($q);
    $conditions['or'][] = ['id', $customerIds, 'IN'];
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

___

#### Previous compliance checks

<details>
<summary>Compliance check up to commit <a href='https://github.com/mitchdesigns-com/Ecral-be/commit/b26a0ee7c1d98941dfa7efdac9fd36c143bf8ef2'>b26a0ee</a></summary><br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td>🟢</td><td><details><summary><strong>No security concerns identified</strong></summary>
No security vulnerabilities detected by AI analysis. Human verification advised for critical code.
</details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>🟡</td>
<td>
<details>
<summary>🎫 <a href=https://github.com/mitchdesigns-com/Ecral-be/issues/517>#517</a></summary>
<table width='100%'><tbody>
<tr><td rowspan=2>🟢</td>
<td>Ensure searching by a full name like "Mayar" or "Mayar Shehata" returns the expected <br>customer.</td></tr>
<tr><td>Maintain normal pagination and filtering behavior while search is applied.</td></tr>
<tr><td rowspan=1>🔴</td>
<td>Fix the customer search so it returns matching customers by name, email, or phone number.</td></tr>
<tr><td rowspan=1>⚪</td>
<td>The fix should apply within the Customers → Search & Filters module.</td></tr>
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

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/530/files#diff-965c2bf592738b6c4031e8924daeba7bedbd792245f897fdad9e09481661c22aR48-R53'><strong>Missing audit logs</strong></a>: The new search behavior adds ID-based filtering for customers but introduces no logging of <br>the search action, user identity, query, or outcome, making auditability unclear.<br>
<details open><summary>Referred Code</summary>

```php
    $customerIds = $this->customerRepository->searchByFullName($q);
    $conditions['or'][] = ['id', $customerIds, 'IN'];
}

$data = $this->customerRepository->getAllCustomersWithCond($conditions, $with, $limit, $page, $skip, $sort);

```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/530/files#diff-965c2bf592738b6c4031e8924daeba7bedbd792245f897fdad9e09481661c22aR48-R52'><strong>Unhandled failures</strong></a>: The call to <code>searchByFullName($q)</code> and subsequent use of its result lack visible error/empty <br>handling, leaving behavior undefined if the search fails or returns an empty/null set.<br>
<details open><summary>Referred Code</summary>

```php
    $customerIds = $this->customerRepository->searchByFullName($q);
    $conditions['or'][] = ['id', $customerIds, 'IN'];
}

$data = $this->customerRepository->getAllCustomersWithCond($conditions, $with, $limit, $page, $skip, $sort);
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/530/files#diff-965c2bf592738b6c4031e8924daeba7bedbd792245f897fdad9e09481661c22aR48-R51'><strong>Input sanitization unclear</strong></a>: The new search uses <code>searchByFullName($q)</code> and injects resulting IDs into an <code>IN</code> condition <br>without visible validation or bounds checks, leaving input validation and injection <br>defenses unclear from the diff.<br>
<details open><summary>Referred Code</summary>

```php
    $customerIds = $this->customerRepository->searchByFullName($q);
    $conditions['or'][] = ['id', $customerIds, 'IN'];
}

```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>

<tr><td align="center" colspan="2">

<!-- placeholder --> <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
</details>

### qodo-code-review[bot] · 2025-11-09T13:56:18Z
## PR Code Suggestions ✨

<!-- b26a0ee -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Restore search by phone and email</summary>

___

**Restore the search functionality for customer <code>phone</code> and <code>email</code> which was removed <br>in the PR. The proposed change combines the old <code>LIKE</code> conditions with the new <br>ID-based search.**

[Modules/Users/app/Http/Services/Admin/CustomerService.php [47-50]](https://github.com/mitchdesigns-com/Ecral-be/pull/530/files#diff-965c2bf592738b6c4031e8924daeba7bedbd792245f897fdad9e09481661c22aR47-R50)

```diff
     if (!empty($q)) {
--            $conditions['or'] = array(
--                ['first_name', '%' . $q . '%', 'LIKE'],
--                ['last_name', '%' . $q . '%', 'LIKE'],
--                ['phone', '%' . $q . '%', 'LIKE'],
--                ['email', '%' . $q . '%', 'LIKE'],
--            );
-+            $customerIds = $this->customerRepository->searchByFullName($q);
-+            $conditions['or'][] = ['id', $customerIds, 'IN'];
+            $customerIds = $this->customerRepository->searchByFullName($q);
+            $conditions['or'] = [
+                ['phone', '%' . $q . '%', 'LIKE'],
+                ['email', '%' . $q . '%', 'LIKE'],
+            ];
+            if (!empty($customerIds)) {
+                $conditions['or'][] = ['id', $customerIds, 'IN'];
+            }
         }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a functional regression where search by `phone` and `email` was removed, and the proposed fix correctly restores this functionality while keeping the new search logic.

</details></details></td><td align=center>High

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
