# mitchdesigns-com/orderbase-core #2266 — Enhance overlap validation for category-product flash sales

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/2266
- **اتعمل:** 2026-05-03T14:09:57Z · **آخر تحديث:** 2026-05-13T11:37:22Z
- **الكومنتات:** 0 ملخّص مراجعة، 1 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات على الكود

### `app/Filament/Resources/FlashSaleResource.php`:62 — qodo-code-review[bot] · 2026-05-03T14:12:52Z
```diff
@@ -51,18 +52,18 @@ public static function form(Form $form): Form
                             }
 
                             $data = [
-                                'valid_from' => $get('valid_from'),
-                                'valid_to' => $get('valid_to'),
-                                'general' => $get('general'),
-                                'products' => $get('products') ?? [],
-                                'shopCategories' => $get('shopCategories') ?? [],
+                                'valid_from' => $record->valid_from,
+                                'valid_to' => $record->valid_to,
+                                'general' => $record->general,
+                                'products' => $record->products()->pluck('products.id')->toArray(),
+                                'shopCategories' => $record->shopCategories()->pluck('shop_categories.id')->toArray(),
                             ];
 
-                            $errors = FlashSale::validateOverlapping($data, $record?->id, true);
+                            $errors = FlashSale::validateOverlapping($data, $record->id, true);
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

1\. Activation uses stale data <code>🐞 Bug</code> <code>≡ Correctness</code>

<pre>
FlashSaleResource’s edit-form activation toggle now validates overlaps using persisted $record
fields/relations instead of the current form state ($get). If a user edits dates/products/categories
and then toggles activation before saving, overlap validation can be incorrect (allowing conflicts
or blocking valid activations).
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
### Issue description
The edit-form `is_active` toggle validates overlapping flash sales using `$record` (persisted DB values) instead of `$get()` (current form state). This makes activation validation incorrect when the user changes dates/products/categories and activates before saving.

### Issue Context
This affects the `afterStateUpdated` handler for `Toggle::make('is_active')` in the edit form.

### Fix Focus Areas
- app/Filament/Resources/FlashSaleResource.php[44-76]

### Suggested fix
Revert to using `$get('valid_from')`, `$get('valid_to')`, `$get('general')`, `$get('products') ?? []`, `$get('shopCategories') ?? []` (or merge `$get()` state with `$record` as a fallback), so validation reflects the form’s current values.
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/2266#discussion_r3178232978</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-05-03T14:10:11Z
<h3>Review Summary by Qodo</h3>

Enhance overlap validation for category-product flash sales

<code>✨ Enhancement</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>Walkthroughs</h3>

<details open>
<summary>Description</summary>

<br/>

<pre>
• Enhanced overlap validation for category-product flash sales
• Refactored validation to use database records instead of form input
• Added bidirectional conflict detection between category and product sales
• Improved notification handling with direct class import
</pre>
</details>

<details>
<summary>Diagram</summary>

<br/>

>
```mermaid
flowchart LR
  A["Flash Sale Validation"] --> B["Use Record Data"]
  A --> C["Detect Conflicts"]
  C --> D["Category-Product Overlaps"]
  C --> E["Product-Category Overlaps"]
  C --> F["General-Specific Overlaps"]
  D --> G["Enhanced Error Messages"]
  E --> G
  F --> G
```



</details>




<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>File Changes</h3>

<details>
<summary>1. app/Filament/Resources/FlashSaleResource.php
 <code> Refactoring </code> <code> +9/-8 </code>  </summary>  

<br/>

>Refactor validation data source and notification handling
><pre>
>• Added <b><i>Notification</i></b> class import for cleaner code
>• Changed validation data source from form input (<b><i>$get()</i></b>) to database record attributes
>• Updated product and category data retrieval to use <b><i>pluck()</i></b> on relationships
>• Replaced fully qualified notification class names with imported <b><i>Notification</i></b> class
></pre>
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2266/files#diff-84931a7894a5eab9749aee2bc795c04638fc9d404e96a5024705f41ca31ae24f'> app/Filament/Resources/FlashSaleResource.php
 </a>
<hr/>

</details>

<details>
<summary>2. app/Models/FlashSale.php
 <code>✨ Enhancement</code> <code> +51/-2 </code>  </summary>  

<br/>

>Add bidirectional category-product overlap detection
><pre>
>• Enhanced <b><i>getOverlappingProducts()</i></b> to detect conflicts with category flash sales
>• Added logic to find products in categories that overlap with specific flash sales
>• Enhanced <b><i>getOverlappingCategories()</i></b> to detect conflicts with product flash sales
>• Added logic to find products in specific flash sales that belong to overlapping categories
>• Added validation in <b><i>validateOverlapping()</i></b> to prevent general flash sales from activating when
>  specific overlaps exist
></pre>
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2266/files#diff-0d2ff0845a74950686701452c33da54ac92c2201672a5535a9e86fca77162d8a'> app/Models/FlashSale.php
 </a>
<hr/>

</details>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### qodo-code-review[bot] · 2026-05-03T14:10:12Z
<h3>Code Review by Qodo</h3>

<code>🐞 Bugs (3)</code>  <code>📘 Rule violations (0)</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

<details>
<summary>  1.  Activation uses stale data <code>🐞 Bug</code> <code>≡ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>FlashSaleResource’s edit-form activation toggle now validates overlaps using persisted $record
>fields/relations instead of the current form state ($get). If a user edits dates/products/categories
>and then toggles activation before saving, overlap validation can be incorrect (allowing conflicts
>or blocking valid activations).
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[app/Filament/Resources/FlashSaleResource.php[R54-62]](https://github.com/mitchdesigns-com/Titan-new/pull/2266/files#diff-84931a7894a5eab9749aee2bc795c04638fc9d404e96a5024705f41ca31ae24fR54-R62)</code>
>
>```diff
>                             $data = [
>-                                'valid_from' => $get('valid_from'),
>-                                'valid_to' => $get('valid_to'),
>-                                'general' => $get('general'),
>-                                'products' => $get('products') ?? [],
>-                                'shopCategories' => $get('shopCategories') ?? [],
>+                                'valid_from' => $record->valid_from,
>+                                'valid_to' => $record->valid_to,
>+                                'general' => $record->general,
>+                                'products' => $record->products()->pluck('products.id')->toArray(),
>+                                'shopCategories' => $record->shopCategories()->pluck('shop_categories.id')->toArray(),
>                             ];
> 
>-                            $errors = FlashSale::validateOverlapping($data, $record?->id, true);
>+                            $errors = FlashSale::validateOverlapping($data, $record->id, true);
>```
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
>The edit-form toggle closure receives $get (current form state) but builds $data from
>$record-&gt;valid_from/$record-&gt;valid_to and relationship queries, while the same form defines editable
>inputs for valid_from/valid_to/products/shopCategories. This makes validation depend on database
>state rather than the user’s unsaved edits.
></pre>
>
> <code>[app/Filament/Resources/FlashSaleResource.php[44-76]](https://github.com/mitchdesigns-com/Titan-new/blob/8c5599be3232b5b6c1d83098c2fb05eb367b8fe5/app/Filament/Resources/FlashSaleResource.php/#L44-L76)</code>
> <code>[app/Filament/Resources/FlashSaleResource.php[81-146]](https://github.com/mitchdesigns-com/Titan-new/blob/8c5599be3232b5b6c1d83098c2fb05eb367b8fe5/app/Filament/Resources/FlashSaleResource.php/#L81-L146)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>The edit-form `is_active` toggle validates overlapping flash sales using `$record` (persisted DB values) instead of `$get()` (current form state). This makes activation validation incorrect when the user changes dates/products/categories and activates before saving.
>
>### Issue Context
>This affects the `afterStateUpdated` handler for `Toggle::make('is_active')` in the edit form.
>
>### Fix Focus Areas
>- app/Filament/Resources/FlashSaleResource.php[44-76]
>
>### Suggested fix
>Revert to using `$get('valid_from')`, `$get('valid_to')`, `$get('general')`, `$get('products') ?? []`, `$get('shopCategories') ?? []` (or merge `$get()` state with `$record` as a fallback), so validation reflects the form’s current values.
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/review-recommended.png" height="20" alt="Remediation recommended">

<details>
<summary>  2.  Misleading category conflict message <code>🐞 Bug</code> <code>≡ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>The new <b><i>product_in_category</i></b> conflict path stores <b><i>category_ids</i></b> as the full input category set,
>and <b><i>validateOverlapping()</i></b> later reports those categories as “already exist in another flash sale”
>while ignoring <b><i>product_ids</i></b>. This can mislead admins because the conflict is actually caused by
>overlapping products (and may only involve a subset of categories).
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[app/Models/FlashSale.php[R189-205]](https://github.com/mitchdesigns-com/Titan-new/pull/2266/files#diff-0d2ff0845a74950686701452c33da54ac92c2201672a5535a9e86fca77162d8aR189-R205)</code>
>
>```diff
>+            if ($flashSale->products->isNotEmpty()) {
>+                $flashSaleProductIds = $flashSale->products->pluck('id')->toArray();
>+                $productsInOurCategories = Product::whereIn('id', $flashSaleProductIds)
>+                    ->whereHas('categories', function ($q) use ($categoryIds) {
>+                        $q->whereIn('shop_categories.id', $categoryIds);
>+                    })
>+                    ->pluck('id')
>+                    ->toArray();
>+                
>+                if (!empty($productsInOurCategories)) {
>+                    $conflicts->push([
>+                        'flash_sale' => $flashSale,
>+                        'category_ids' => $categoryIds,
>+                        'product_ids' => $productsInOurCategories,
>+                        'type' => 'product_in_category'
>+                    ]);
>+                }
>```
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
><b><i>getOverlappingCategories()</i></b> pushes a conflict of type <b><i>product_in_category</i></b> with <b><i>category_ids</i></b> set
>to the input <b><i>$categoryIds</i></b> (not the actually-impacted categories), and includes <b><i>product_ids</i></b>. But
><b><i>validateOverlapping()</i></b> builds the category conflict error message solely from
><b><i>conflict[&#x27;category_ids&#x27;]</i></b> and does not include/use <b><i>product_ids</i></b>, so the resulting error message
>can be inaccurate about what overlaps.
></pre>
>
> <code>[app/Models/FlashSale.php[171-207]](https://github.com/mitchdesigns-com/Titan-new/blob/8c5599be3232b5b6c1d83098c2fb05eb367b8fe5/app/Models/FlashSale.php/#L171-L207)</code>
> <code>[app/Models/FlashSale.php[279-300]](https://github.com/mitchdesigns-com/Titan-new/blob/8c5599be3232b5b6c1d83098c2fb05eb367b8fe5/app/Models/FlashSale.php/#L279-L300)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>`product_in_category` conflicts are surfaced as category conflicts listing all input categories, even though the overlap is driven by specific products from another flash sale.
>
>### Issue Context
>- `getOverlappingCategories()` pushes `type = product_in_category` with `category_ids = $categoryIds`.
>- `validateOverlapping()` renders the category error message from `conflict['category_ids']` and ignores `conflict['product_ids']`.
>
>### Fix Focus Areas
>- app/Models/FlashSale.php[171-207]
>- app/Models/FlashSale.php[279-300]
>
>### Suggested fix
>Either:
>1) Compute the *actual* impacted category IDs (subset) for `product_in_category` and store those in `category_ids`, OR
>2) Introduce a separate error type/message for `product_in_category` that reports the conflicting product names (using `product_ids`) and optionally the specific categories those products belong to.
>This makes the validation message accurate and actionable.
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  3.  N+1 overlap category queries <code>🐞 Bug</code> <code>➹ Performance</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
><b><i>getOverlappingProducts()</i></b> and <b><i>getOverlappingCategories()</i></b> run additional <b><i>Product::whereHas(...)</i></b>
>queries inside a loop over each overlapping specific flash sale. With many overlapping flash sales,
>a single activation validation can trigger many DB queries and slow down admin actions.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[app/Models/FlashSale.php[R122-129]](https://github.com/mitchdesigns-com/Titan-new/pull/2266/files#diff-0d2ff0845a74950686701452c33da54ac92c2201672a5535a9e86fca77162d8aR122-R129)</code>
>
>```diff
>+            if ($flashSale->shopCategories->isNotEmpty()) {
>+                $categoryIds = $flashSale->shopCategories->pluck('id')->toArray();
>+                $productsInCategories = Product::whereIn('id', $productIds)
>+                    ->whereHas('categories', function ($q) use ($categoryIds) {
>+                        $q->whereIn('shop_categories.id', $categoryIds);
>+                    })
>+                    ->pluck('id')
>+                    ->toArray();
>```
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
>In both overlap helpers, the code iterates <b><i>foreach ($specificFlashSales as $flashSale)</i></b> and
>conditionally performs a <b><i>Product::whereIn(...)-&gt;whereHas(&#x27;categories&#x27;, ...)</i></b> query per flash sale.
>This scales linearly with the number of overlapping flash sales and can become expensive during
>validation/activation.
></pre>
>
> <code>[app/Models/FlashSale.php[104-139]](https://github.com/mitchdesigns-com/Titan-new/blob/8c5599be3232b5b6c1d83098c2fb05eb367b8fe5/app/Models/FlashSale.php/#L104-L139)</code>
> <code>[app/Models/FlashSale.php[171-207]](https://github.com/mitchdesigns-com/Titan-new/blob/8c5599be3232b5b6c1d83098c2fb05eb367b8fe5/app/Models/FlashSale.php/#L171-L207)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>Overlap validation performs per-flash-sale product/category lookup queries inside loops, which can cause query amplification.
>
>### Issue Context
>- `getOverlappingProducts()`: per overlapping flash sale with categories, it queries products-in-categories.
>- `getOverlappingCategories()`: per overlapping flash sale with products, it queries products-in-our-categories.
>
>### Fix Focus Areas
>- app/Models/FlashSale.php[104-139]
>- app/Models/FlashSale.php[171-207]
>
>### Suggested fix
>Refactor to reduce queries by batching:
>- Precompute `product_id -> category_ids` (or `category_id -> product_ids`) once for the involved `$productIds`/`$categoryIds`.
>- For category-based flash sales, compute overlaps using a single query joining `product_flash_sale` / `shop_category_flash_sale` with `shop_category_products` and grouping by `flash_sale_id`.
>- Optionally deduplicate conflicts before returning.
>This keeps validation performant as the number of flash sales grows.
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<!-- https://github.com/mitchdesigns-com/Titan-new/commit/8c5599be3232b5b6c1d83098c2fb05eb367b8fe5 -->

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>
