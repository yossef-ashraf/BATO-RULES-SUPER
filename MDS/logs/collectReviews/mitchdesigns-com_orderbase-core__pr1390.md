# mitchdesigns-com/orderbase-core #1390 — fix(orders): correct total_sales updates for order status changes

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/1390
- **اتعمل:** 2025-09-08T09:20:40Z · **آخر تحديث:** 2025-09-09T08:14:50Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-09-08T09:22:04Z
## PR Reviewer Guide 🔍

Here are some key observations to aid the review process:

<table>
<tr><td>⏱️&nbsp;<strong>Estimated effort to review</strong>: 2 🔵🔵⚪⚪⚪</td></tr>
<tr><td>🧪&nbsp;<strong>No relevant tests</strong></td></tr>
<tr><td>🔒&nbsp;<strong>No security concerns identified</strong></td></tr>
<tr><td>⚡&nbsp;<strong>Recommended focus areas for review</strong><br><br>

<details><summary><a href='https://github.com/mitchdesigns-com/Titan-new/pull/1390/files#diff-953deacf30ffdef5786b74c809499b76ac0f038be924d5eee7b3377f819d2c79R61-R66'><strong>Quantity Handling</strong></a>

total_sales is incremented/decremented by 1 per order item regardless of the ordered quantity; verify whether it should reflect item quantity instead of a flat count.
</summary>

```php
if ($item->product) {
    $item->product->increment('total_sales', 1);
}
if ($item->productVariation) {
    $item->productVariation->increment('total_sales', 1);
}
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Titan-new/pull/1390/files#diff-953deacf30ffdef5786b74c809499b76ac0f038be924d5eee7b3377f819d2c79R55-R68'><strong>Double Counting Risk</strong></a>

Completing an order increments total_sales without checking if sales were previously counted at creation or another transition; ensure transitions are idempotent across multiple updates and only applied once per order.
</summary>

```php
if ($order->status === 'refunded') {
    $this->adjustTotalSalesOnCancellation($order);
} elseif ($order->status === 'completed' && $order->getOriginal('status') !== 'completed') {
    // Update total_sales when order is marked as completed
    $order->load('orderItems.product', 'orderItems.productVariation');
    foreach ($order->orderItems as $item) {
        if ($item->product) {
            $item->product->increment('total_sales', 1);
        }
        if ($item->productVariation) {
            $item->productVariation->increment('total_sales', 1);
        }
    }
}
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Titan-new/pull/1390/files#diff-953deacf30ffdef5786b74c809499b76ac0f038be924d5eee7b3377f819d2c79R36-R50'><strong>Partial Refunds</strong></a>

Refunded logic fully decrements total_sales for all items when status becomes refunded; confirm whether partial refunds or mixed-status items are possible and how they should affect totals.
</summary>

```php
protected function adjustTotalSalesOnCancellation(Order $order): void
{
    if ($order->status !== 'refunded' || $order->getOriginal('status') === 'refunded') {
        return;
    }
    $order->load('orderItems.product', 'orderItems.productVariation');
    foreach ($order->orderItems as $item) {
        if ($item->product) {
            $item->product->decrement('total_sales', 1);
        }
        if ($item->productVariation) {
            $item->productVariation->decrement('total_sales', 1);
        }
    }
}
```

</details>

</td></tr>
</table>

### qodo-code-review[bot] · 2025-09-08T09:24:24Z
## PR Code Suggestions ✨

<!-- 29be954 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Idempotent, creation-aware sales updates</summary>

___

**The current logic updates total_sales only in updated() and checks new status <br>equality, which can miss increments for orders created directly as completed and <br>can double-count if an order later toggles back into completed. Centralize the <br>logic to compute deltas based on transitions into/out of a defined <br>"counts_as_sale" set (e.g., completed) and apply it in created and updated (or a <br>single saved) hook so updates are idempotent. While doing so, adjust by order <br>item quantities rather than a flat ±1 per line to reflect actual units sold.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Titan-new/pull/1390/files#diff-953deacf30ffdef5786b74c809499b76ac0f038be924d5eee7b3377f819d2c79R52-R68">app/Observers/OrderObserver.php [52-68]</a>
</summary>



```php
    public function updated(Order $order): void
    {
        if ($order->isDirty('status')) {
            if ($order->status === 'refunded') {
                $this->adjustTotalSalesOnCancellation($order);
            } elseif ($order->status === 'completed' && $order->getOriginal('status') !== 'completed') {
                // Update total_sales when order is marked as completed
                $order->load('orderItems.product', 'orderItems.productVariation');
                foreach ($order->orderItems as $item) {
                    if ($item->product) {

 ... (clipped 7 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// app/Observers/OrderObserver.php
class OrderObserver
{
    public function updated(Order $order): void
    {
        if ($order->isDirty('status')) {
            if ($order->status === 'refunded') {
                // ... decrement logic ...
                $item->product->decrement('total_sales', 1);
            } elseif ($order->status === 'completed' && $order->getOriginal('status') !== 'completed') {
                // ... increment logic ...
                $item->product->increment('total_sales', 1);
            }
        }
    }
    // No created() logic for total_sales
}

```



#### After:
```php
// app/Observers/OrderObserver.php
class OrderObserver
{
    // Use saved() to handle both create and update
    public function saved(Order $order): void
    {
        $wasSale = $order->getOriginal('status') === 'completed';
        $isSale = $order->status === 'completed';

        if ($isSale === $wasSale) {
            return; // No change in sale status
        }

        $delta = $isSale ? 1 : -1;

        foreach ($order->orderItems as $item) {
            // Use the actual item quantity for calculation
            $item->product->increment('total_sales', $item->quantity * $delta);
            if ($item->productVariation) {
                $item->productVariation->increment('total_sales', $item->quantity * $delta);
            }
        }
    }
}

```




<details><summary>Suggestion importance[1-10]: 10</summary>

__

Why: This suggestion correctly identifies three critical flaws: missing sales counts on creation, potential for double-counting, and incorrect sales calculation by ignoring item quantity, proposing a robust, idempotent solution.

</details></details></td><td align=center>High

</td></tr><tr><td rowspan=3>Possible issue</td>
<td>



<details><summary>Use correct change detection<!-- not_implemented --></summary>

___

**In the "updated" event, <code>isDirty</code> will usually be false because the model has <br>already been persisted. Use <code>wasChanged('status')</code> to reliably detect a status <br>change after save so your sales adjustments and notifications actually run.**

[app/Observers/OrderObserver.php [54]](https://github.com/mitchdesigns-com/Titan-new/pull/1390/files#diff-953deacf30ffdef5786b74c809499b76ac0f038be924d5eee7b3377f819d2c79R54-R54)

```diff
-if ($order->isDirty('status')) {
+if ($order->wasChanged('status')) {
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies that `isDirty()` will not work as intended in an `updated` observer event, and proposes using `wasChanged()`, which is the correct approach. This fixes a critical bug that would prevent the entire sales adjustment and notification logic from executing.


</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Fix refund sales adjustment<!-- not_implemented --></summary>

___

**Only reverse sales if the order was previously completed, and adjust by the <br>item's quantity. Also guard against negative totals by capping at zero when <br>decrementing.**

[app/Observers/OrderObserver.php [36-50]](https://github.com/mitchdesigns-com/Titan-new/pull/1390/files#diff-953deacf30ffdef5786b74c809499b76ac0f038be924d5eee7b3377f819d2c79R36-R50)

```diff
 protected function adjustTotalSalesOnCancellation(Order $order): void
 {
-    if ($order->status !== 'refunded' || $order->getOriginal('status') === 'refunded') {
+    // Only reverse sales that were previously counted
+    if ($order->status !== 'refunded' || $order->getOriginal('status') !== 'completed') {
         return;
     }
+
     $order->load('orderItems.product', 'orderItems.productVariation');
     foreach ($order->orderItems as $item) {
+        $qty = (int) ($item->quantity ?? 1);
+
         if ($item->product) {
-            $item->product->decrement('total_sales', 1);
+            $current = (int) $item->product->total_sales;
+            $item->product->update(['total_sales' => max(0, $current - $qty)]);
         }
         if ($item->productVariation) {
-            $item->productVariation->decrement('total_sales', 1);
+            $currentVar = (int) $item->productVariation->total_sales;
+            $item->productVariation->update(['total_sales' => max(0, $currentVar - $qty)]);
         }
     }
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This suggestion correctly identifies multiple issues: it adjusts the logic to only decrement sales for orders that were previously 'completed', uses the item quantity for the decrement, and prevents the `total_sales` from becoming negative. These changes fix significant logical and counting errors in the refund handling.


</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Count item quantities correctly<!-- not_implemented --></summary>

___

**Increment total sales by the actual item quantity rather than a fixed 1 to avoid <br>undercounting multi-quantity order items.**

[app/Observers/OrderObserver.php [57-68]](https://github.com/mitchdesigns-com/Titan-new/pull/1390/files#diff-953deacf30ffdef5786b74c809499b76ac0f038be924d5eee7b3377f819d2c79R57-R68)

```diff
 } elseif ($order->status === 'completed' && $order->getOriginal('status') !== 'completed') {
     // Update total_sales when order is marked as completed
     $order->load('orderItems.product', 'orderItems.productVariation');
     foreach ($order->orderItems as $item) {
+        $qty = (int) ($item->quantity ?? 1);
         if ($item->product) {
-            $item->product->increment('total_sales', 1);
+            $item->product->increment('total_sales', $qty);
         }
         if ($item->productVariation) {
-            $item->productVariation->increment('total_sales', 1);
+            $item->productVariation->increment('total_sales', $qty);
         }
     }
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=3 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly points out that `total_sales` should be incremented by the item's quantity, not by a fixed value of 1. This fixes a significant bug that would lead to incorrect sales data for any order containing items with a quantity greater than one.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
