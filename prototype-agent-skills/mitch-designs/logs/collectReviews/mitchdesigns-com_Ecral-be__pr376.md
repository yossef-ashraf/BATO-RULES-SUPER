# mitchdesigns-com/Ecral-be #376 — feat(offers): add offer system integration for rental bookings

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/376
- **اتعمل:** 2025-10-02T09:55:45Z · **آخر تحديث:** 2025-10-02T14:43:22Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-02T09:56:22Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/d9ffb8a346d2beb31a0ffde544ab406c006d8cdc -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=2>⚪</td>
<td><details><summary><strong>Unbounded data load
</strong></summary><br>

<b>Description:</b> Unbounded query followed by in-memory filtering loads all active offers and associated <br>rules, which may allow a large dataset to be loaded into memory causing performance <br>degradation or potential DoS under heavy data volumes.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/376/files#diff-bda6b7e81b71bf56260b8a85fcf4e40276b91cf855b9dad796407895d9b69fb9R17-R36'>OfferCalculationTrait.php [17-36]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$offers = Offer::where('status', 'active')
    ->whereIn('type', ['rental', 'both'])
    ->where('start_date', '<=', $pickupDate)
    ->where('end_date', '>=', $dropoffDate)
    ->with('translations')
    ->get()
    ->filter(function ($offer) use ($rentalDays) {
        $rules = OfferRule::where('offer_id', $offer->id)->get();
        foreach ($rules as $rule) {
            if ($rule->rule_type === 'rental_duration') {
                $conds = $rule->conditions ?? [];
                $min   = $conds['min_days'] ?? 1;
                $max   = $conds['max_days'] ?? 365;
                if ($rentalDays < $min || $rentalDays > $max) {
                    return false;
                }
            }
        }
        return true;
    });
```

</details></details></td></tr>
<tr><td><details><summary><strong>Missing DB indexes
</strong></summary><br>

<b>Description:</b> New columns are added without explicit indexes on foreign key 'offer_id' or typical query <br>fields, which can lead to slow queries and potential lock amplification during high <br>traffic migrations.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/376/files#diff-551eb5b7ed3c046ce7875a468826e0450ae0f93ad8119331bb63b69d2a2b7b3eR15-R17'>2025_10_02_000000_add_offer_fields_to_rental_bookings_table.php [15-17]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$table->foreignId('offer_id')->nullable()->constrained('offers')->onDelete('set null');
$table->decimal('discount_amount', 10, 2)->default(0);
$table->json('offer_details')->nullable();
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

### qodo-code-review[bot] · 2025-10-02T09:57:21Z
## PR Code Suggestions ✨

<!-- d9ffb8a -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Fix N+1 query by eager-loading<!-- not_implemented --></summary>

___

**To fix an N+1 query problem, eager-load the <code>rules</code> relationship when fetching <br>offers to avoid making a separate database query for each offer inside the <br>filter closure.**

[Modules/Offer/app/Traits/OfferCalculationTrait.php [17-36]](https://github.com/mitchdesigns-com/Ecral-be/pull/376/files#diff-bda6b7e81b71bf56260b8a85fcf4e40276b91cf855b9dad796407895d9b69fb9R17-R36)

```diff
 $offers = Offer::where('status', 'active')
     ->whereIn('type', ['rental', 'both'])
     ->where('start_date', '<=', $pickupDate)
     ->where('end_date', '>=', $dropoffDate)
-    ->with('translations')
+    ->with(['translations', 'rules'])
     ->get()
     ->filter(function ($offer) use ($rentalDays) {
-        $rules = OfferRule::where('offer_id', $offer->id)->get();
-        foreach ($rules as $rule) {
+        foreach ($offer->rules as $rule) {
             if ($rule->rule_type === 'rental_duration') {
                 $conds = $rule->conditions ?? [];
                 $min   = $conds['min_days'] ?? 1;
                 $max   = $conds['max_days'] ?? 365;
                 if ($rentalDays < $min || $rentalDays > $max) {
                     return false;
                 }
             }
         }
         return true;
     });
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a critical N+1 query performance issue and provides the standard, correct solution using eager loading, which will significantly improve database efficiency.

</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Optimize best offer selection logic<!-- not_implemented --></summary>

___

**Optimize the best offer selection by mapping offers with their calculated <br>discounts first, then sorting, to avoid redundant <code>calculateDiscount</code> calls.**

[Modules/Offer/app/Traits/OfferCalculationTrait.php [47-48]](https://github.com/mitchdesigns-com/Ecral-be/pull/376/files#diff-bda6b7e81b71bf56260b8a85fcf4e40276b91cf855b9dad796407895d9b69fb9R47-R48)

```diff
-$best = $offers->sortByDesc(fn($o) => $this->calculateDiscount($o, $subtotal))->first();
-$discount = $this->calculateDiscount($best, $subtotal);
+$best = $offers->map(function ($offer) use ($subtotal) {
+    return [
+        'offer' => $offer,
+        'discount' => $this->calculateDiscount($offer, $subtotal)
+    ];
+})->sortByDesc('discount')->first();
 
+if (!$best) {
+    return [
+        'offer_applied'   => false,
+        'offer_id'        => null,
+        'discount_amount' => 0,
+        'final_amount'    => $subtotal,
+    ];
+}
+
+$bestOffer = $best['offer'];
+$discount = $best['discount'];
+
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly identifies a redundant calculation and proposes a more efficient method, which improves performance by avoiding repeated calls to `calculateDiscount`.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
