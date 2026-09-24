# mitchdesigns-com/Ecral-be #463 — feat(customer): add full name search functionality to customer repository

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/463
- **اتعمل:** 2025-10-15T10:38:27Z · **آخر تحديث:** 2025-10-15T11:02:27Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-15T10:38:56Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/5353eda6ded67e8e08bc296ae939d39146732e81 -->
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

### qodo-code-review[bot] · 2025-10-15T10:40:04Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Code Suggestions ✨

<!-- 5353eda -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=2>Possible issue</td>
<td>



<details><summary>Prevent redundant and incorrect searches</summary>

___

**To prevent incorrect search results for numeric inputs, modify the logic to <br>search by <code>number</code> only when the search term is not numeric. This ensures that a <br>search for an ID does not also incorrectly trigger a partial match on the <code>number</code> <br>field.**

[Modules/Booking/app/Http/Services/Admin/RentalBookingService.php [93-96]](https://github.com/mitchdesigns-com/Ecral-be/pull/463/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R93-R96)

```diff
 if (is_numeric($searchTerm)) {
     $searchConditions[] = ['id', $searchTerm, '='];
+} else {
+    $searchConditions[] = ['number', '%' . $searchTerm . '%', 'LIKE'];
 }
-$searchConditions[] = ['number', '%' . $searchTerm . '%', 'LIKE'];
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: This suggestion correctly identifies a logical flaw in the search implementation that would cause incorrect results by performing an `OR` search on both `id` and `number` for numeric inputs. The proposed `else` block correctly fixes this bug, ensuring the search logic is mutually exclusive and behaves as expected.


</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Use database-agnostic full name search</summary>

___

**Improve database compatibility by replacing the MySQL-specific <code>CONCAT</code> function <br>with a database-agnostic approach. Also, enhance the full-name search logic by <br>splitting the search term into parts for more accurate matching.**

[Modules/Users/app/Http/Repositories/CustomerRepository.php [40-55]](https://github.com/mitchdesigns-com/Ecral-be/pull/463/files#diff-1f5e16a3ca0a83577700fd3358ee82d5f40842ee6cb4a6d1f9c608518ee8866eR40-R55)

```diff
 public function searchByFullName($searchTerm)
 {
     $allConditions = array_merge(self::DEFAULT_CONDITIONS, []);
+    $nameParts = array_filter(explode(' ', $searchTerm));
 
     return $this->Model
         ->where($allConditions)
-        ->where(function ($query) use ($searchTerm) {
-            $query->where('first_name', 'LIKE', '%' . $searchTerm . '%')
-                ->orWhere('last_name', 'LIKE', '%' . $searchTerm . '%')
-                ->orWhere('email', 'LIKE', '%' . $searchTerm . '%')
+        ->where(function ($query) use ($searchTerm, $nameParts) {
+            $query->orWhere('email', 'LIKE', '%' . $searchTerm . '%')
                 ->orWhere('phone', 'LIKE', '%' . $searchTerm . '%')
-                ->orWhereRaw('CONCAT(first_name, " ", last_name) LIKE ?', ['%' . $searchTerm . '%']);
+                ->orWhere(DB::raw('CONCAT(first_name, " ", last_name)'), 'LIKE', '%' . $searchTerm . '%');
+
+            if (count($nameParts) > 1) {
+                $query->orWhere(function ($q) use ($nameParts) {
+                    $q->where('first_name', 'LIKE', '%' . $nameParts[0] . '%')
+                      ->where('last_name', 'LIKE', '%' . end($nameParts) . '%');
+                });
+            }
         })
         ->pluck('id')
         ->toArray();
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 5</summary>

__

Why: The suggestion correctly identifies that using `CONCAT` via `orWhereRaw` can lead to database compatibility issues. However, the proposed `improved_code` also uses `CONCAT`, failing to solve the portability problem, and it also incorrectly removes existing search conditions on `first_name` and `last_name`.


</details></details></td><td align=center>Low

</td></tr><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Unify search logic into one method</summary>

___

**The booking services contain redundant logic to handle single vs. multi-word <br>searches. This logic should be removed, and the new <code>searchByFullName</code> method <br>should be used for all customer searches to centralize logic and reduce code <br>duplication.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/463/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R85-R96">Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [85-96]</a>
</summary>



```php
        if (count($searchWords) > 1) {
                $customerIDs = $this->customerRepository->searchByFullName($searchTerm);
            } else {
                $customerConditions['or'] = [
                    ['first_name', "%{$searchTerm}%", 'LIKE'],
                    ['last_name', "%{$searchTerm}%", 'LIKE'],
                    ['email', "%{$searchTerm}%", 'LIKE'],
                    ['phone', "%{$searchTerm}%", 'LIKE'],
                ];
                $result = $this->customerRepository->getAllWithCond($customerConditions, [], 1000);

 ... (clipped 2 lines)
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/463/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R79-R91">Modules/Booking/app/Http/Services/Admin/RentalBookingService.php [79-91]</a>
</summary>



```php
            if (count($searchWords) > 1) {
                $customerIDs = $this->customerRepository->searchByFullName($searchTerm);
            } else {
                // Single word search: use OR logic
                $customerConditions['or'] = [
                    ['first_name', "%{$searchTerm}%", 'LIKE'],
                    ['last_name', "%{$searchTerm}%", 'LIKE'],
                    ['email', "%{$searchTerm}%", 'LIKE'],
                    ['phone', "%{$searchTerm}%", 'LIKE'],
                ];

 ... (clipped 3 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In LimousineBookingService and RentalBookingService
$searchTerm = trim($conditions['q']);
$searchWords = array_filter(explode(' ', $searchTerm));

if (count($searchWords) > 1) {
    $customerIDs = $this->customerRepository->searchByFullName($searchTerm);
} else {
    $customerConditions['or'] = [
        ['first_name', "%{$searchTerm}%", 'LIKE'],
        ['last_name', "%{$searchTerm}%", 'LIKE'],
        ['email', "%{$searchTerm}%", 'LIKE'],
        ['phone', "%{$searchTerm}%", 'LIKE'],
    ];
    $result = $this->customerRepository->getAllWithCond($customerConditions, [], 1000);
    $customerIDs = $result->pluck('id')->toArray();
}

```



#### After:
```php
// In LimousineBookingService and RentalBookingService
$searchTerm = trim($conditions['q']);
$customerIDs = [];

if (!empty($searchTerm)) {
    $customerIDs = $this->customerRepository->searchByFullName($searchTerm);
}

if (!empty($customerIDs)) {
    $searchConditions[] = ['customer_id', $customerIDs, 'IN'];
    $conditions['or'] = $searchConditions;
}

```




<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies redundant conditional logic and code duplication in both `LimousineBookingService` and `RentalBookingService`, proposing a simplification that properly centralizes search logic.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
