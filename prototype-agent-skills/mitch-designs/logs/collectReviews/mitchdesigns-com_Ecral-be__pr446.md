# mitchdesigns-com/Ecral-be #446 — feat(booking): add customer search functionality to limousine booking

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/446
- **اتعمل:** 2025-10-13T15:36:47Z · **آخر تحديث:** 2025-10-13T16:03:54Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-13T15:37:13Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/c7f9e817e2a1f5062e125b3d068e74c81a7fdd66 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=2>⚪</td>
<td><details><summary><strong>Inefficient query pattern
</strong></summary><br>

<b>Description:</b> Potential inefficiency and DoS vector by executing a customer search query per token and <br>merging up to 1000 IDs each time, which can cause excessive database load for long queries <br>or large datasets.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/446/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R80-R93'>LimousineBookingService.php [80-93]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$searchArray = explode(' ', $conditions['q']);
$customerConditions = [];
$customerIDs = [];
foreach ($searchArray as $key => $value) {
    $customerConditions['or'] = [
        ['first_name', "%{$value}%", 'LIKE'],
        ['last_name', "%{$value}%", 'LIKE'],
        ['email', "%{$value}%", 'LIKE'],
        ['phone', "%{$value}%", 'LIKE'],
    ];
    $result = $this->customerRepository->getAllWithCond($customerConditions, [], 1000);
    $ids = $result->pluck('id')->toArray();
    $customerIDs = array_unique(array_merge($customerIDs, $ids));
}
```

</details></details></td></tr>
<tr><td><details><summary><strong>Large IN clause performance
</strong></summary><br>

<b>Description:</b> Using an IN filter with up to 1000+ customer IDs can create very large IN clauses leading <br>to performance degradation and timeouts; consider batching or joining instead.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/446/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R95-R97'>LimousineBookingService.php [95-97]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
    $searchConditions[] = ['customer_id', $customerIDs, 'IN'];
    $conditions['or'] = $searchConditions;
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

<!-- placeholder --> <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
<details><summary>Compliance status legend</summary>
🟢 - Fully Compliant<br>
🟡 - Partial Compliant<br>
🔴 - Not Compliant<br>
⚪ - Requires Further Human Verification<br>
🏷️ - Compliance label<br>
</details>

### qodo-code-review[bot] · 2025-10-13T15:38:26Z
## PR Code Suggestions ✨

<!-- c7f9e81 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=2>Possible issue</td>
<td>



<details><summary>Fix bug that overwrites search conditions</summary>

___

**Fix a critical bug where customer search conditions are being overwritten. The <br><code>customer_id</code> search condition should be merged with the other <code>OR</code> conditions, not <br>replaced by them.**

[Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [94-109]](https://github.com/mitchdesigns-com/Ecral-be/pull/446/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R94-R109)

```diff
-if (!empty($customerIDs)) {
-    $searchConditions[] = ['customer_id', $customerIDs, 'IN'];
-    $conditions['or'] = $searchConditions;
-}
-
-$conditions['or'] = [
+$originalOrConditions = [
     [
         'id',
         '%' . $conditions['q'] . '%',
         'LIKE'
     ],
     [
         'booking_number',
         '%' . $conditions['q'] . '%',
         'LIKE'
     ],
 ];
 
+if (!empty($customerIDs)) {
+    $originalOrConditions[] = ['customer_id', $customerIDs, 'IN'];
+}
+
+$conditions['or'] = $originalOrConditions;
+
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This suggestion identifies a critical bug that makes the new customer search feature completely non-functional by overwriting the search conditions. The proposed fix is correct and essential for the PR's main goal.


</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Refactor to prevent N+1 queries</summary>

___

**Refactor the customer search to prevent an N+1 query problem. Instead of <br>querying the database for each word in the search term, build a single query <br>with all conditions to improve performance.**

[Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [80-93]](https://github.com/mitchdesigns-com/Ecral-be/pull/446/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R80-R93)

```diff
-$searchArray = explode(' ', $conditions['q']);
-$customerConditions = [];
+$searchArray = array_filter(explode(' ', $conditions['q']));
 $customerIDs = [];
-foreach ($searchArray as $key => $value) {
-    $customerConditions['or'] = [
-        ['first_name', "%{$value}%", 'LIKE'],
-        ['last_name', "%{$value}%", 'LIKE'],
-        ['email', "%{$value}%", 'LIKE'],
-        ['phone', "%{$value}%", 'LIKE'],
-    ];
+if (!empty($searchArray)) {
+    $customerConditions = ['or' => []];
+    foreach ($searchArray as $value) {
+        $customerConditions['or'][] = ['first_name', "%{$value}%", 'LIKE'];
+        $customerConditions['or'][] = ['last_name', "%{$value}%", 'LIKE'];
+        $customerConditions['or'][] = ['email', "%{$value}%", 'LIKE'];
+        $customerConditions['or'][] = ['phone', "%{$value}%", 'LIKE'];
+    }
     $result = $this->customerRepository->getAllWithCond($customerConditions, [], 1000);
-    $ids = $result->pluck('id')->toArray();
-    $customerIDs = array_unique(array_merge($customerIDs, $ids));
+    $customerIDs = $result->pluck('id')->toArray();
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies an N+1 query problem and provides a valid, more performant solution by consolidating multiple database calls into a single one.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
