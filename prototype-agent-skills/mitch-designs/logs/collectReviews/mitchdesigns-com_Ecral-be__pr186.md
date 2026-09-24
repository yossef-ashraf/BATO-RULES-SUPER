# mitchdesigns-com/Ecral-be #186 — feat(vehicle): add out_of_service status and update validation rules

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/186
- **اتعمل:** 2025-09-09T09:24:10Z · **آخر تحديث:** 2025-09-11T13:28:01Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-09-09T09:24:33Z
## PR Reviewer Guide 🔍

Here are some key observations to aid the review process:

<table>
<tr><td>⏱️&nbsp;<strong>Estimated effort to review</strong>: 2 🔵🔵⚪⚪⚪</td></tr>
<tr><td>🧪&nbsp;<strong>No relevant tests</strong></td></tr>
<tr><td>🔒&nbsp;<strong>No security concerns identified</strong></td></tr>
<tr><td>⚡&nbsp;<strong>Recommended focus areas for review</strong><br><br>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/186/files#diff-00d237882aff488b9f3277a7a822fea9ea550a419e9451081e6105f79f412620R22-R31'><strong>Validation Logic</strong></a>

The 'required_if' rules for 'from' and 'to' include both 'status' and 'out_of_service_type' in a single rule string, which may not behave as intended in Laravel. Consider using 'required_if:status,maintenance,out_of_service' in combination with 'required_if:out_of_service_type,specific_date_range' or a 'required_if' with array syntax/closure to ensure both conditions are enforced.
</summary>

```php
'from' => [
    'required_if:status,maintenance,out_of_service,out_of_service_type,specific_date_range',
    'date',
    'before:to'
],
'to' => [
    'required_if:status,maintenance,out_of_service,out_of_service_type,specific_date_range',
    'date',
    'after:from'
],
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/186/files#diff-00d237882aff488b9f3277a7a822fea9ea550a419e9451081e6105f79f412620R21-R21'><strong>Field Requirements</strong></a>

'out_of_service_type' is required when status is 'maintenance' or 'out_of_service'. Is it intended to also require this for 'maintenance'? If 'out_of_service_type' is only meaningful for 'out_of_service', narrow the 'required_if' to avoid forcing the field unnecessarily.
</summary>

```php
'out_of_service_type' => ['required_if:status,maintenance,out_of_service', Rule::in(['specific_date_range', 'no_end_date'])],
'from' => [
```

</details>

</td></tr>
</table>

### qodo-code-review[bot] · 2025-09-09T09:26:13Z
## PR Code Suggestions ✨

<!-- 553530d -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Fix invalid conditional requirement</summary>

___

**The 'required_if' rule is misused by chaining two different fields, which <br>Laravel does not support. This causes 'from'/'to' to be required under incorrect <br>conditions. Require these dates only when 'out_of_service_type' equals <br>'specific_date_range'.**

[Modules/Vehicles/app/Http/Requests/Vehicle/Admin/ChangeStatusRequest.php [22-31]](https://github.com/mitchdesigns-com/Ecral-be/pull/186/files#diff-00d237882aff488b9f3277a7a822fea9ea550a419e9451081e6105f79f412620R22-R31)

```diff
 'from' => [
-    'required_if:status,maintenance,out_of_service,out_of_service_type,specific_date_range',
+    'required_if:out_of_service_type,specific_date_range',
     'date',
     'before:to'
 ],
 'to' => [
-    'required_if:status,maintenance,out_of_service,out_of_service_type,specific_date_range',
+    'required_if:out_of_service_type,specific_date_range',
     'date',
     'after:from'
 ],
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a bug in the `required_if` validation rule, where multiple fields are incorrectly chained. This would lead to incorrect validation behavior, and the proposed fix correctly implements the intended logic.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
