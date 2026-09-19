# mitchdesigns-com/Ecral-be #464 — fix(transformers): handle null resources and filter empty extras

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/464
- **اتعمل:** 2025-10-15T10:58:16Z · **آخر تحديث:** 2025-10-22T14:51:00Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-15T10:58:40Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/eb56458be62796800f9d9225df7142b210d7ef4c -->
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

### qodo-code-review[bot] · 2025-10-15T11:00:49Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Code Suggestions ✨

<!-- eb56458 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=2>General</td>
<td>



<details><summary>Use new relationship for efficiency</summary>

___

**Replace the current implementation with the more efficient <code>validExtras</code> <br>relationship to filter extras at the database level instead of in PHP.**

[Modules/Booking/app/Transformers/SingleRentalBookingResource.php [21]](https://github.com/mitchdesigns-com/Ecral-be/pull/464/files#diff-578bd398030eb90003049c8405d02d5a296da7ec9129b53e606c5f01bffc62eaR21-R21)

```diff
-$extras = $this->extras->pluck('extra')->filter();
+$extras = $this->validExtras->pluck('extra');
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly identifies an opportunity to use the new `validExtras` method for better performance and code reuse, as it filters at the database level.


</details></details></td><td align=center>Low

</td></tr><tr><td>



<details><summary>Filter extras at the database level</summary>

___

**Improve query performance by adding <code>whereHas('extra')</code> to filter extras at the <br>database level, which eliminates the need for the subsequent <code>->filter()</code> call.**

[Modules/Booking/app/Transformers/LimousineBookingTripResource.php [50-55]](https://github.com/mitchdesigns-com/Ecral-be/pull/464/files#diff-d3a9b8cba9bdd3a9c69092390f9a6b6dc124120d9c0d0c9a380966497fedd568R50-R55)

```diff
 $extras = $this->booking->extras()
     ->where('trip_id', $this->id)
+    ->whereHas('extra')
     ->with('extra')
     ->get()
-    ->pluck('extra')
-    ->filter();
+    ->pluck('extra');
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly proposes a more performant query by using `whereHas('extra')` to filter at the database level, avoiding unnecessary data retrieval and processing in PHP.


</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
