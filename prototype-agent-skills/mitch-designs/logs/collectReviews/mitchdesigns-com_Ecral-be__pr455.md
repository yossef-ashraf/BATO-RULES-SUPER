# mitchdesigns-com/Ecral-be #455 — feat(customer): make password and is_active fields optional in customer creation

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/455
- **اتعمل:** 2025-10-14T13:14:24Z · **آخر تحديث:** 2025-10-14T13:46:21Z
- **الكومنتات:** 1 ملخّص مراجعة، 2 على الكود، 2 في المحادثة
- **المراجعين:** nadermohamed1998, qodo-code-review[bot]

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2025-10-14T13:19:30Z

## كومنتات على الكود

### `Modules/Users/app/Http/Requests/Customer/Admin/CustomerCreateRequest.php`:1 — nadermohamed1998 · 2025-10-14T13:18:15Z
**nadermohamed1998:** The 2 fields must be removed from the request, not to be nullable
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/455#discussion_r2429144818</sub>

### `Modules/Users/app/Http/Services/Admin/CustomerService.php`:102 — nadermohamed1998 · 2025-10-14T13:19:24Z
```diff
@@ -98,6 +99,10 @@ public function create($request)
             DB::beginTransaction();
             $request['role'] = UserRoles::REGISTERED->value;
 
+            if (empty($request['password'])) {
```
**nadermohamed1998:** un-necessary condition, the password will always be empty from the front-end
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/455#discussion_r2429149725</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-14T13:14:52Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/668b22ad9d30950f52fa3b3fe238eda527610f37 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details><summary><strong>Weak password generation
</strong></summary><br>

<b>Description:</b> Random passwords are generated with Str::random(12) which produces a non-cryptographically <br>secure string and may be stored or sent without forcing rotation, potentially weakening <br>account security; consider using a cryptographically secure generator and enforcing <br>password reset on first login.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/455/files#diff-965c2bf592738b6c4031e8924daeba7bedbd792245f897fdad9e09481661c22aR102-R105'>CustomerService.php [102-105]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
if (empty($request['password'])) {
    $request['password'] = Str::random(12);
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

### qodo-code-review[bot] · 2025-10-14T13:16:16Z
## PR Code Suggestions ✨

<!-- 668b22a -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>✅ <s>Set a default for optional field</s></summary>

___

<details><summary><b>Suggestion Impact:</b></summary>The commit added setting is_active to true and also ensured a password is set unconditionally (though not using the suggested has() check). This addresses the suggestion’s goal of defaulting is_active.


code diff:

```diff
+          
+            $request['password'] = Str::random(12);
+            $request['is_active'] = true ;
```

</details>


___

**Set a default value for the optional <code>is_active</code> field to prevent unexpected <br>behavior, similar to how the <code>password</code> field is handled.**

[Modules/Users/app/Http/Services/Admin/CustomerService.php [102-104]](https://github.com/mitchdesigns-com/Ecral-be/pull/455/files#diff-965c2bf592738b6c4031e8924daeba7bedbd792245f897fdad9e09481661c22aR102-R104)

```diff
-if (empty($request['password'])) {
+if (!$request->has('password')) {
     $request['password'] = Str::random(12);
 }
 
+if (!$request->has('is_active')) {
+    $request['is_active'] = true;
+}
+
```


`[Suggestion processed]`


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies that the `is_active` field, made optional in the PR, is not handled in the service, which could lead to bugs. Setting a default value improves the code's robustness.

</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Use a more precise presence check<!-- not_implemented --></summary>

___

**Replace <code>empty($request['password'])</code> with <code>!$request->has('password')</code> for a more <br>precise check of the password's presence in the request.**

[Modules/Users/app/Http/Services/Admin/CustomerService.php [102-104]](https://github.com/mitchdesigns-com/Ecral-be/pull/455/files#diff-965c2bf592738b6c4031e8924daeba7bedbd792245f897fdad9e09481661c22aR102-R104)

```diff
-if (empty($request['password'])) {
+if (!$request->has('password')) {
     $request['password'] = Str::random(12);
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 5</summary>

__

Why: The suggestion correctly points out that using `$request->has()` is more precise than `empty()`, which is a good practice. However, given the `min:8` validation rule on the password, the practical impact is low.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
