# mitchdesigns-com/slae-scure-egp #76 — fix(OrderQueries): remove total_sales increment from order handling

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/slae-scure-egp/pull/76
- **اتعمل:** 2025-09-08T09:20:57Z · **آخر تحديث:** 2025-09-14T10:46:52Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-09-08T09:21:25Z
## PR Reviewer Guide 🔍

Here are some key observations to aid the review process:

<table>
<tr><td>⏱️&nbsp;<strong>Estimated effort to review</strong>: 2 🔵🔵⚪⚪⚪</td></tr>
<tr><td>🧪&nbsp;<strong>No relevant tests</strong></td></tr>
<tr><td>🔒&nbsp;<strong>No security concerns identified</strong></td></tr>
<tr><td>⚡&nbsp;<strong>Recommended focus areas for review</strong><br><br>

<details><summary><a href='https://github.com/mitchdesigns-com/SaleSucre-BE/pull/76/files#diff-2ee0be613bfc9cad498d2b6da7a35f1f396254aafb31d47614ee943cc0c08d4bR103-R116'><strong>Data Consistency</strong></a>

Removing total sales increments may affect external reports or caches still reading this field. Verify that all downstream consumers (reports, admin dashboards, webhooks) no longer depend on product or variation total_sales and that any denormalized stores are updated accordingly.
</summary>

```php
if ($createdOrderItem) { // manage the stock quantity if manage stock is enabled
    if ($product_type == 'variable') {
        if ($variation->manage_stock == 1) {
            $variation->stock_qtn -= $quantity;
        }
        $variation->save();
    } else {
        if ($product->manage_stock == 1) {
            $product->stock_qtn -= $quantity;
        }
    }

    $product->save();
}
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/SaleSucre-BE/pull/76/files#diff-2ee0be613bfc9cad498d2b6da7a35f1f396254aafb31d47614ee943cc0c08d4bR103-R116'><strong>Business Logic Alignment</strong></a>

Confirm that decreasing stock on order item creation is correct for all order states (e.g., pending, failed, canceled) and that any previous coupling to total_sales wasn’t also guarding when to apply these changes. Ensure reversals exist on refunds/cancellations without relying on total_sales.
</summary>

```php
if ($createdOrderItem) { // manage the stock quantity if manage stock is enabled
    if ($product_type == 'variable') {
        if ($variation->manage_stock == 1) {
            $variation->stock_qtn -= $quantity;
        }
        $variation->save();
    } else {
        if ($product->manage_stock == 1) {
            $product->stock_qtn -= $quantity;
        }
    }

    $product->save();
}
```

</details>

</td></tr>
</table>

### qodo-code-review[bot] · 2025-09-08T09:21:45Z
## PR Code Suggestions ✨

No code suggestions found for the PR.
