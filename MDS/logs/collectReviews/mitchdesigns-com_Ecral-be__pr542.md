# mitchdesigns-com/Ecral-be #542 — add documents data in CustomerResource

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/542
- **اتعمل:** 2025-11-11T15:19:27Z · **آخر تحديث:** 2025-11-12T12:21:39Z
- **الكومنتات:** 0 ملخّص مراجعة، 2 على الكود، 2 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD, qodo-code-review[bot]

---

## كومنتات على الكود

### `Modules/Users/app/Transformers/CustomerResource.php`:29 — nadermohamed1998 · 2025-11-12T08:18:59Z
```diff
@@ -26,7 +26,7 @@ public function toArray(Request $request): array
             'wallet' => $this->wallet,
             'points' => $this->points,
             'bookings_count' => $this->limousine_bookings?->count() + $this->rental_bookings?->count() ?? 0,
-            'documents' => $this->getDocumentsStatusAttribute(),
+            'documents' => DocumentResource::collection($this->documents),
```
**nadermohamed1998:** Did you make sure this change wont affect any other APIs ?
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/542#discussion_r2517344635</sub>

### `Modules/Users/app/Transformers/CustomerResource.php`:29 — yossef-ashraf-MD · 2025-11-12T11:46:57Z
```diff
@@ -26,7 +26,7 @@ public function toArray(Request $request): array
             'wallet' => $this->wallet,
             'points' => $this->points,
             'bookings_count' => $this->limousine_bookings?->count() + $this->rental_bookings?->count() ?? 0,
-            'documents' => $this->getDocumentsStatusAttribute(),
+            'documents' => DocumentResource::collection($this->documents),
```
**yossef-ashraf-MD:** @nadermohamed1998 Honestly, I don’t have a definite answer, and to avoid any issues, I created a new API
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/542#discussion_r2517991971</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-11-11T15:19:48Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/e4370f81c5bbf7708f44ec813d5e5415131fdf6d -->
#### (Compliance updated until commit https://github.com/mitchdesigns-com/Ecral-be/commit/e4370f81c5bbf7708f44ec813d5e5415131fdf6d)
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

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/542/files#diff-f1f47955b6b1d265c6978a813df0e862ce1d60ab8511b454f6614dfed2ec7222R30-R31'><strong>No audit logs</strong></a>: The new addition of <code>all_documents</code> surfaces more sensitive document details in API <br>responses without any accompanying audit logging of access, which may be required for <br>reads of sensitive data.<br>
<details open><summary>Referred Code</summary>

```php
'all_documents' => DocumentResource::collection($this->documents),
'signup_at' => $this->created_at,
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/542/files#diff-f1f47955b6b1d265c6978a813df0e862ce1d60ab8511b454f6614dfed2ec7222R30-R31'><strong>Null handling</strong></a>: Exposing <code>DocumentResource::collection($this-&gt;documents)</code> may fail or return unexpected <br>output if <code>$this-&gt;documents</code> is null or not loaded, and there is no explicit null/empty <br>handling in the new code.<br>
<details open><summary>Referred Code</summary>

```php
'all_documents' => DocumentResource::collection($this->documents),
'signup_at' => $this->created_at,
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/542/files#diff-f1f47955b6b1d265c6978a813df0e862ce1d60ab8511b454f6614dfed2ec7222R30-R31'><strong>Sensitive exposure</strong></a>: The new <code>all_documents</code> field could include sensitive personal document data in API <br>responses, and there is no indication of redaction or minimization in the added code.<br>
<details open><summary>Referred Code</summary>

```php
'all_documents' => DocumentResource::collection($this->documents),
'signup_at' => $this->created_at,
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/542/files#diff-f1f47955b6b1d265c6978a813df0e862ce1d60ab8511b454f6614dfed2ec7222R30-R31'><strong>Data minimization</strong></a>: Returning <code>DocumentResource::collection($this-&gt;documents)</code> may expose more document <br>fields than necessary without explicit filtering or authorization checks visible in this <br>diff.<br>
<details open><summary>Referred Code</summary>

```php
'all_documents' => DocumentResource::collection($this->documents),
'signup_at' => $this->created_at,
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
<summary>Compliance check up to commit <a href='https://github.com/mitchdesigns-com/Ecral-be/commit/34d78a24d5a0e140ff58fc505a18756259bebcd7'>34d78a2</a></summary><br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details><summary><strong>Sensitive data exposure
</strong></summary><br>

<b>Description:</b> Potential mass exposure of document data by returning <br><code>DocumentResource::collection($this->documents)</code> without confirming filtering, <br>authorization, or redaction of sensitive fields (e.g., IDs, paths, PII); ensure <br><code>DocumentResource</code> enforces least-privilege output.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/542/files#diff-f1f47955b6b1d265c6978a813df0e862ce1d60ab8511b454f6614dfed2ec7222R29-R29'>CustomerResource.php [29-29]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
'documents' => DocumentResource::collection($this->documents),
'signup_at' => $this->created_at,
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

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/542/files#diff-f1f47955b6b1d265c6978a813df0e862ce1d60ab8511b454f6614dfed2ec7222R29-R30'><strong>No auditing</strong></a>: The added exposure of <code>documents</code> via <code>DocumentResource::collection($this-&gt;documents)</code> <br>introduces access to potentially sensitive data without any visible logging of access <br>events in this diff.<br>
<details open><summary>Referred Code</summary>

```php
'documents' => DocumentResource::collection($this->documents),
'signup_at' => $this->created_at,
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/542/files#diff-f1f47955b6b1d265c6978a813df0e862ce1d60ab8511b454f6614dfed2ec7222R29-R30'><strong>Null handling</strong></a>: Returning <code>DocumentResource::collection($this-&gt;documents)</code> lacks explicit null/empty <br>handling, relying on framework behavior, which may need confirmation for edge cases.<br>
<details open><summary>Referred Code</summary>

```php
'documents' => DocumentResource::collection($this->documents),
'signup_at' => $this->created_at,
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/542/files#diff-f1f47955b6b1d265c6978a813df0e862ce1d60ab8511b454f6614dfed2ec7222R29-R30'><strong>Sensitive exposure</strong></a>: Exposing <code>documents</code> in an API resource may include sensitive PII/attachments; the diff adds <br>this field without demonstrating redaction or filtering in <code>DocumentResource</code>.<br>
<details open><summary>Referred Code</summary>

```php
'documents' => DocumentResource::collection($this->documents),
'signup_at' => $this->created_at,
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/542/files#diff-f1f47955b6b1d265c6978a813df0e862ce1d60ab8511b454f6614dfed2ec7222R29-R30'><strong>Authorization check</strong></a>: Adding <code>documents</code> lacks visible authorization or scoping to ensure the requester is <br>permitted to view the customer’s documents, which may be sensitive.<br>
<details open><summary>Referred Code</summary>

```php
'documents' => DocumentResource::collection($this->documents),
'signup_at' => $this->created_at,
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>

<tr><td align="center" colspan="2">

 <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
</details>

### qodo-code-review[bot] · 2025-11-11T15:20:29Z
## PR Code Suggestions ✨

<!-- 34d78a2 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>General</td>
<td>



<details><summary>Improve booking count calculation clarity<!-- not_implemented --></summary>

___

**Improve the clarity of the <code>bookings_count</code> calculation by applying the null <br>coalescing operator to each term individually before performing the addition.**

[Modules/Users/app/Transformers/CustomerResource.php [28]](https://github.com/mitchdesigns-com/Ecral-be/pull/542/files#diff-f1f47955b6b1d265c6978a813df0e862ce1d60ab8511b454f6614dfed2ec7222R28-R28)

```diff
-'bookings_count' => $this->limousine_bookings?->count() + $this->rental_bookings?->count() ?? 0,
+'bookings_count' => ($this->limousine_bookings?->count() ?? 0) + ($this->rental_bookings?->count() ?? 0),
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly identifies confusing logic due to operator precedence and proposes a more explicit and readable calculation for `bookings_count`, improving code clarity and maintainability.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
