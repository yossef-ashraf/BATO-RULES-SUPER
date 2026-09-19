# mitchdesigns-com/Ecral-be #466 — feat(PaymentMethodTransaction): add global scope for valid transactions

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/466
- **اتعمل:** 2025-10-16T11:08:16Z · **آخر تحديث:** 2025-10-23T09:02:52Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 5 في المحادثة
- **المراجعين:** qodo-code-review[bot], nadermohamed1998, yossef-ashraf-MD

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-16T11:08:35Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/3bbe25623698d7446f27c4833e54f771cc1c6284 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td>🟢</td><td><details><summary><strong>No security concerns identified</strong></summary>
No security vulnerabilities detected by AI analysis. Human verification advised for critical code.
</details></td></tr>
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

<!-- placeholder --> <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
<details><summary>Compliance status legend</summary>
🟢 - Fully Compliant<br>
🟡 - Partial Compliant<br>
🔴 - Not Compliant<br>
⚪ - Requires Further Human Verification<br>
🏷️ - Compliance label<br>
</details>

### qodo-code-review[bot] · 2025-10-16T11:09:19Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Code Suggestions ✨

<!-- 3bbe256 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Group query conditions to prevent bugs</summary>

___

**To prevent query logic bugs from SQL operator precedence, wrap the global <br>scope's <code>whereNotNull</code> and <code>orWhereNotNull</code> conditions within a closure passed to <br><code>$builder->where()</code>.**

[Modules/Payment/app/Models/PaymentMethodTransaction.php [19-20]](https://github.com/mitchdesigns-com/Ecral-be/pull/466/files#diff-3e6f6ea5e3e440634eb0b403358a296364c3174050fcb5c0061d584829fd668aR19-R20)

```diff
-$builder->whereNotNull('auth_transaction_id')
-        ->orWhereNotNull('pay_transaction_id');
+$builder->where(function (Builder $query) {
+    $query->whereNotNull('auth_transaction_id')
+          ->orWhereNotNull('pay_transaction_id');
+});
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a critical bug related to SQL operator precedence when using `orWhere` in a global scope, which would cause incorrect query results.


</details></details></td><td align=center>High

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>

### nadermohamed1998 · 2025-10-22T14:53:23Z
@yossef-ashraf-MD 
Can you make it easier for the other people please :smile:
We already has a DEFAULT_CONDITION variable in the repository, please use it. Also put the condition on the pay_transaction_id only.

### yossef-ashraf-MD · 2025-10-23T08:41:29Z
@nadermohamed1998 fixed boss

### nadermohamed1998 · 2025-10-23T09:02:46Z
@yossef-ashraf-MD Thnx ,mate
