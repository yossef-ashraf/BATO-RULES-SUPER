# mitchdesigns-com/Ecral-be #430 — refactor(Booking): improve search functionality in rental booking service

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/430
- **اتعمل:** 2025-10-12T11:06:52Z · **آخر تحديث:** 2025-10-12T13:11:51Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-12T11:07:12Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/902383caaa88de1155bc293a56543bd7a1117ad7 -->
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

### qodo-code-review[bot] · 2025-10-12T11:08:10Z
## PR Code Suggestions ✨

<!-- 902383c -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Refactor search to use a single query</summary>

___

**Refactor the customer search to use a single database query instead of running a <br>query for each word in the search term. This will fix an N+1 performance issue <br>and a bug related to incorrect wildcard usage.**

[Modules/Booking/app/Http/Services/Admin/RentalBookingService.php [71-84]](https://github.com/mitchdesigns-com/Ecral-be/pull/430/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R71-R84)

```diff
-$searchArray = explode(' ', $search);
-$customerConditions = [];
+$searchArray = array_filter(explode(' ', $searchTerm));
 $customerIDs = [];
-foreach ($searchArray as $key => $value) {
-    $customerConditions['or'] = [
-        ['first_name' ,"%{$value}%" , 'LIKE'],
-        ['last_name' ,"%{$value}%", 'LIKE'],
-        ['email' ,"%{$value}%", 'LIKE'],
-        ['phone' ,"%{$value}%", 'LIKE'],
-    ];
-    $result = $this->customerRepository->getAllWithCond($customerConditions, [], 1000);
-    $ids = $result->pluck('id')->toArray();
-    $customerIDs = array_unique(array_merge($customerIDs, $ids));
+
+if (!empty($searchArray)) {
+    $customerConditions = ['or' => []];
+    foreach ($searchArray as $value) {
+        $customerConditions['or'][] = ['first_name', 'LIKE', "%{$value}%"];
+        $customerConditions['or'][] = ['last_name', 'LIKE', "%{$value}%"];
+        $customerConditions['or'][] = ['email', 'LIKE', "%{$value}%"];
+        $customerConditions['or'][] = ['phone', 'LIKE', "%{$value}%"];
+    }
+    $customerIDs = $this->customerRepository->getAllWithCond($customerConditions, [], 1000)
+        ->pluck('id')
+        ->toArray();
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a significant N+1 query performance issue and a logic bug where `explode` is used on a string with wildcards, both of which were introduced in the PR.

</details></details></td><td align=center>High

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
