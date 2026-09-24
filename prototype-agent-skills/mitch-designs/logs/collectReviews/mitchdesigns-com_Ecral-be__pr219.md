# mitchdesigns-com/Ecral-be #219 — feat(voucher): add missing fields to voucher model and resource

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/219
- **اتعمل:** 2025-09-14T14:54:56Z · **آخر تحديث:** 2025-09-16T09:45:15Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-09-14T14:56:27Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Reviewer Guide 🔍

Here are some key observations to aid the review process:

<table>
<tr><td>⏱️&nbsp;<strong>Estimated effort to review</strong>: 2 🔵🔵⚪⚪⚪</td></tr>
<tr><td>🧪&nbsp;<strong>No relevant tests</strong></td></tr>
<tr><td>🔒&nbsp;<strong>Security concerns</strong><br><br>

<strong>Mass assignment risk:</strong><br> making `used_count` (and possibly `usage_limit`) mass-assignable can let clients manipulate usage tracking and limits. Remove these from `fillable` and update them server-side only.</td></tr>
<tr><td>⚡&nbsp;<strong>Recommended focus areas for review</strong><br><br>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/219/files#diff-35c1d6eda2c4a3391b03c8a47ccd22acb2b55f92b1df6f3ec1d7b4683855726cR21-R21'><strong>Mass Assignment</strong></a>

Adding `used_count` to the model's `fillable` enables clients to tamper with voucher usage tracking via mass assignment. Consider removing it from `fillable` and updating it through controlled service logic (e.g., increment/decrement).
</summary>

```php
'used_count',
'user_id',
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/219/files#diff-35c1d6eda2c4a3391b03c8a47ccd22acb2b55f92b1df6f3ec1d7b4683855726cR31-R33'><strong>API Type Change</strong></a>

Casting monetary fields with `decimal:2` returns strings. This may change API response types for `discount_value`, `min_amount`, and `max_discount` from numbers to strings in consumers. Confirm client expectations or normalize types in the resource.
</summary>

```php
'min_amount' => 'decimal:2',
'max_discount' => 'decimal:2',
'value' => 'decimal:2',
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/219/files#diff-d7a7db2542713d28831db713855c8e9a615663c06ea88e4de4f7af65ae6f79b6R29-R29'><strong>Logic Check</strong></a>

`is_active` is computed as `status === 'active'` only. Consider also validating the date window (`valid_from`/`valid_to`) and usage limits so vouchers outside their validity or exhausted limits are not reported as active.
</summary>

```php
'is_active' => $this->status === 'active',
'user_id' => $this->user_id,
```

</details>

</td></tr>
</table>

### qodo-code-review[bot] · 2025-09-14T14:57:24Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Code Suggestions ✨

<!-- 10f9d62 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Implement the associated business logic</summary>

___

**The suggestion points out that while new fields like <code>min_amount</code> and <code>usage_limit</code> <br>have been added to the voucher model and API, the necessary backend business <br>logic to enforce these rules is missing, rendering the feature incomplete.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/219/files#diff-35c1d6eda2c4a3391b03c8a47ccd22acb2b55f92b1df6f3ec1d7b4683855726cR17-R21">Modules/Offer/app/Models/Voucher.php [17-21]</a>
</summary>



```php
        'discount_type',
        'min_amount',
        'max_discount',
        'usage_limit',
        'used_count',
```
</details>




### Solution Walkthrough:



#### Before:
```php
// Modules/Offer/app/Transformers/VoucherResource.php
class VoucherResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            // ...
            'discount_type' => $this->discount_type,
            'min_amount' => $this->min_amount,
            'usage_limit' => $this->usage_limit,
            // ...
        ];
    }
}
// Note: No business logic exists in the application to validate or use these new fields.

```



#### After:
```php
// In a hypothetical VoucherService or similar class
class VoucherService
{
    public function apply(Voucher $voucher, Order $order)
    {
        if ($voucher->usage_limit !== null && $voucher->used_count >= $voucher->usage_limit) {
            throw new VoucherException("Usage limit reached.");
        }

        if ($voucher->min_amount !== null && $order->getSubtotal() < $voucher->min_amount) {
            throw new VoucherException("Minimum order amount not met.");
        }

        // ... logic to calculate discount based on 'discount_type'
        // ... logic to increment 'used_count'
    }
}

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a critical omission, as the PR adds data fields without the essential business logic to enforce rules like `min_amount` or `usage_limit`, leaving the feature incomplete.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Improve migration rollback compatibility</summary>

___

**In the migration's <code>down</code> method, replace the single <code>dropColumn</code> call with an array <br>of columns with individual <code>dropColumn</code> calls for each column to improve database <br>driver compatibility.**

[Modules/Offer/database/migrations/2025_09_14_000000_add_missing_fields_to_vouchers_table.php [29-35]](https://github.com/mitchdesigns-com/Ecral-be/pull/219/files#diff-e74180c98b3ee8971c294ed7650d2e432b55a7e9f5dd6dbd44ebe1c6d594864eR29-R35)

```diff
-$table->dropColumn([
-    'discount_type',
-    'min_amount', 
-    'max_discount',
-    'usage_limit',
-    'used_count'
-]);
+$table->dropColumn('used_count');
+$table->dropColumn('usage_limit');
+$table->dropColumn('max_discount');
+$table->dropColumn('min_amount');
+$table->dropColumn('discount_type');
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly identifies a database compatibility issue, as dropping multiple columns is not supported by all drivers (e.g., SQLite), and proposes a more robust solution.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
