# mitchdesigns-com/orderbase-core #2265 — Add date overlap validation and conflict detection for flash sales

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/2265
- **اتعمل:** 2026-05-03T12:10:49Z · **آخر تحديث:** 2026-05-03T12:52:55Z
- **الكومنتات:** 0 ملخّص مراجعة، 2 على الكود، 3 في المحادثة
- **المراجعين:** qodo-code-review[bot], yossef-ashraf-MD

---

## كومنتات على الكود

### `app/Filament/Resources/FlashSaleResource.php`:55 — qodo-code-review[bot] · 2026-05-03T12:14:42Z
```diff
@@ -49,20 +49,130 @@ public static function form(Form $form): Form
                         ->live()
                         ->afterStateUpdated(function ($state, callable $set, $get, $record) {
                             if ($state) {
-                                $activeFlashSaleExists = FlashSale::query()
-                                    ->where('is_active', true)
-                                    ->where('id', '!=', $record->id) // Exclude the current one
-                                    ->exists();
+                                $isGeneral = $record->general;
+                                $validFrom = $record->valid_from;
+                                $validTo = $record->valid_to;
+                                
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

1\. Stale form-state validation <code>🐞 Bug</code> <code>≡ Correctness</code>

<pre>
In the edit form’s is_active toggle callback, conflict checks use persisted $record
fields/relationships instead of current unsaved form state, so admins can change
dates/general/categories/products and still have activation validated against old DB values. This
can allow activating a flash sale that becomes conflicting once the form is saved (or incorrectly
blocking activation based on stale values).
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
### Issue description
The edit-form activation validation uses persisted `$record` values (dates/general/relationships), so overlap/conflict checks can be evaluated against stale data when an admin has unsaved changes in the form.

### Issue Context
`afterStateUpdated` already receives `$get`, which provides the live form state. The current logic reads from `$record` and queries pivot relationships from the DB, which won’t include unsaved relationship selections.

### Fix Focus Areas
- app/Filament/Resources/FlashSaleResource.php[45-176]

### Implementation notes
- Replace `$record->general`, `$record->valid_from`, `$record->valid_to` with `$get('general')`, `$get('valid_from')`, `$get('valid_to')` (handle nulls defensively).
- For categories/products, use the Select component state (e.g., `$get('shopCategories')`, `$get('products')`) rather than `$record->shopCategories()->pluck(...)` / `$record->products()->pluck(...)`.
- Consider extracting the overlap predicate into a small reusable closure/scope to avoid diverging logic between form/table validations.
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/2265#discussion_r3178093328</sub>

### `app/Filament/Resources/FlashSaleResource.php`:175 — qodo-code-review[bot] · 2026-05-03T12:14:42Z
```diff
@@ -49,20 +49,130 @@ public static function form(Form $form): Form
                         ->live()
                         ->afterStateUpdated(function ($state, callable $set, $get, $record) {
                             if ($state) {
-                                $activeFlashSaleExists = FlashSale::query()
-                                    ->where('is_active', true)
-                                    ->where('id', '!=', $record->id) // Exclude the current one
-                                    ->exists();
+                                $isGeneral = $record->general;
+                                $validFrom = $record->valid_from;
+                                $validTo = $record->valid_to;
+                                
+                                if ($isGeneral) {
+                                    $specificFlashSaleExists = FlashSale::query()
+                                        ->where('is_active', true)
+                                        ->where('general', false)
+                                        ->where('id', '!=', $record->id)
+                                        ->where(function ($query) use ($validFrom, $validTo) {
+                                            $query->whereBetween('valid_from', [$validFrom, $validTo])
+                                                ->orWhereBetween('valid_to', [$validFrom, $validTo])
+                                                ->orWhere(function ($q) use ($validFrom, $validTo) {
+                                                    $q->where('valid_from', '<=', $validFrom)
+                                                      ->where('valid_to', '>=', $validTo);
+                                                });
+                                        })
+                                        ->exists();
 
-                                if ($activeFlashSaleExists) {
-                                    Notification::make()
-                                        ->title('Only one Flash Sale can be active at a time.')
-                                        ->warning()
-                                        ->body('Another Flash Sale is already active. Please deactivate it before activating this one.')
-                                        ->send();
+                                    if ($specificFlashSaleExists) {
+                                        Notification::make()
+                                            ->title('Cannot activate General Flash Sale')
+                                            ->warning()
+                                            ->body('There are active Category or Product Flash Sales with overlapping dates. Please deactivate them first.')
+                                            ->send();
+
+                                        $set('is_active', false);
+                                        return;
+                                    }
+                                } else {
+                                    $generalFlashSaleExists = FlashSale::query()
+                                        ->where('is_active', true)
+                                        ->where('general', true)
+                                        ->where('id', '!=', $record->id)
+                                        ->where(function ($query) use ($validFrom, $validTo) {
+                                            $query->whereBetween('valid_from', [$validFrom, $validTo])
+                                                ->orWhereBetween('valid_to', [$validFrom, $validTo])
+                                                ->orWhere(function ($q) use ($validFrom, $validTo) {
+                                                    $q->where('valid_from', '<=', $validFrom)
+                                                      ->where('valid_to', '>=', $validTo);
+                                                });
+                                        })
+                                        ->exists();
+
+                                    if ($generalFlashSaleExists) {
+                                        Notification::make()
+                                            ->title('Cannot activate this Flash Sale')
+                                            ->warning()
+                                            ->body('A General Flash Sale (All Products) with overlapping dates is already active. Please deactivate it first.')
+                                            ->send();
+
+                                        $set('is_active', false);
+                                        return;
+                                    }
+                                    
+                                    $categoryIds = $record->shopCategories()->pluck('shop_categories.id')->toArray();
+                                    $productIds = $record->products()->pluck('products.id')->toArray();
+                                    
+                                    if (!empty($categoryIds)) {
+                                        $conflictingCategoryFlashSale = FlashSale::query()
+                                            ->where('is_active', true)
+                                            ->where('general', false)
+                                            ->where('id', '!=', $record->id)
+                                            ->where(function ($query) use ($validFrom, $validTo) {
+                                                $query->whereBetween('valid_from', [$validFrom, $validTo])
+                                                    ->orWhereBetween('valid_to', [$validFrom, $validTo])
+                                                    ->orWhere(function ($q) use ($validFrom, $validTo) {
+                                                        $q->where('valid_from', '<=', $validFrom)
+                                                          ->where('valid_to', '>=', $validTo);
+                                                    });
+                                            })
+                                            ->whereHas('shopCategories', function ($q) use ($categoryIds) {
+                                                $q->whereIn('shop_categories.id', $categoryIds);
+                                            })
+                                            ->exists();
 
-                                    // Optionally, revert the toggle back to false
-                                    $set('is_active', false);
+                                        if ($conflictingCategoryFlashSale) {
+                                            Notification::make()
+                                                ->title('Cannot activate this Flash Sale')
+                                                ->warning()
+                                                ->body('One or more selected categories already have an active Flash Sale with overlapping dates.')
+                                                ->send();
+
+                                            $set('is_active', false);
+                                            return;
+                                        }
+                                    }
+                                    
+                                    if (!empty($productIds)) {
+                                        $conflictingProductFlashSale = FlashSale::query()
+                                            ->where('is_active', true)
+                                            ->where('general', false)
+                                            ->where('id', '!=', $record->id)
+                                            ->where(function ($query) use ($validFrom, $validTo) {
+                                                $query->whereBetween('valid_from', [$validFrom, $validTo])
+                                                    ->orWhereBetween('valid_to', [$validFrom, $validTo])
+                                                    ->orWhere(function ($q) use ($validFrom, $validTo) {
+                                                        $q->where('valid_from', '<=', $validFrom)
+                                                          ->where('valid_to', '>=', $validTo);
+                                                    });
+                                            })
+                                            ->where(function ($q) use ($productIds, $categoryIds) {
+                                                $q->whereHas('products', function ($query) use ($productIds) {
+                                                    $query->whereIn('products.id', $productIds);
+                                                })
+                                                ->orWhereHas('shopCategories', function ($query) use ($productIds) {
+                                                    $query->whereHas('products', function ($q) use ($productIds) {
+                                                        $q->whereIn('products.id', $productIds);
+                                                    });
+                                                });
+                                            })
+                                            ->exists();
+
+                                        if ($conflictingProductFlashSale) {
+                                            Notification::make()
+                                                ->title('Cannot activate this Flash Sale')
+                                                ->warning()
+                                                ->body('One or more selected products already have an active Flash Sale with overlapping dates.')
+                                                ->send();
+
+                                            $set('is_active', false);
+                                            return;
+                                        }
+                                    }
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

2\. Asymmetric category/product conflicts <code>🐞 Bug</code> <code>≡ Correctness</code>

<pre>
A product-scoped flash sale activation checks for overlaps with category-scoped sales (via
categories containing the selected products), but a category-scoped activation does not check
overlaps with existing product-scoped sales for products in those categories. This allows
overlapping active sales for the same products/time window, and downstream pricing picks a single
active sale arbitrarily.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
### Issue description
Conflict detection is asymmetric: product activation detects conflicts with category-based sales, but category activation does not detect conflicts with product-based sales for products within the selected categories.

### Issue Context
This can allow two overlapping flash sales affecting the same product(s) at the same time. Pricing currently selects a single active flash sale via `first()`, so overlaps lead to inconsistent discount application.

### Fix Focus Areas
- app/Filament/Resources/FlashSaleResource.php[110-175]
- app/Filament/Resources/FlashSaleResource.php[365-432]

### Implementation notes
- When `$categoryIds` is non-empty, add an additional conflict query for overlapping **product-scoped** flash sales whose `products` belong to any of the selected categories, e.g.:
  - `orWhereHas('products', fn($q) => $q->whereHas('categories', fn($c) => $c->whereIn('shop_categories.id', $categoryIds)))`
- Alternatively, compute the effective product IDs for the selected categories and reuse the existing product-conflict predicate.
- Apply the same symmetric fix in both the form toggle handler and the table ToggleColumn handler to keep behavior consistent.
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/2265#discussion_r3178093330</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-05-03T12:11:00Z
<h3>Review Summary by Qodo</h3>

Implement comprehensive date overlap validation for flash sales

<code>✨ Enhancement</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>Walkthroughs</h3>

<details open>
<summary>Description</summary>

<br/>

<pre>
• Replace simple active-state check with sophisticated temporal conflict resolution
• Implement date range overlap detection between general and specific flash sales
• Add category-level conflict detection to prevent overlapping category flash sales
• Add product-level conflict detection to prevent overlapping product flash sales
• Improve user feedback with specific notification messages for each conflict type
</pre>
</details>

<details>
<summary>Diagram</summary>

<br/>

>
```mermaid
flowchart LR
  A["Flash Sale Activation"] --> B{Is General?}
  B -->|Yes| C["Check Specific Sales Overlap"]
  B -->|No| D["Check General Sales Overlap"]
  D --> E["Check Category Conflicts"]
  E --> F["Check Product Conflicts"]
  C --> G{Conflict Found?}
  D --> G
  E --> G
  F --> G
  G -->|Yes| H["Show Notification & Prevent"]
  G -->|No| I["Allow Activation"]
```



</details>




<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>File Changes</h3>

<details>
<summary>1. app/Filament/Resources/FlashSaleResource.php
 <code>✨ Enhancement</code> <code> +245/-25 </code>  </summary>  

<br/>

>Add comprehensive flash sale conflict detection logic
><pre>
>• Replaced simple active-state check with comprehensive date overlap validation in form toggle
>  handler
>• Added temporal conflict detection for general flash sales against specific sales with overlapping
>  date ranges
>• Added temporal conflict detection for specific sales against general sales with overlapping date
>  ranges
>• Implemented category-level conflict detection to prevent overlapping category flash sales
>• Implemented product-level conflict detection to prevent overlapping product flash sales
>• Enhanced user notifications with specific messages for each conflict type
>• Applied identical validation logic to table toggle column for consistency
></pre>
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2265/files#diff-84931a7894a5eab9749aee2bc795c04638fc9d404e96a5024705f41ca31ae24f'> app/Filament/Resources/FlashSaleResource.php
 </a>
<hr/>

</details>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### qodo-code-review[bot] · 2026-05-03T12:11:02Z
<h3>Code Review by Qodo</h3>

<code>🐞 Bugs (2)</code>  <code>📘 Rule violations (0)</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

<details>
<summary>  1.  Stale form-state validation <code>🐞 Bug</code> <code>≡ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>In the edit form’s is_active toggle callback, conflict checks use persisted $record
>fields/relationships instead of current unsaved form state, so admins can change
>dates/general/categories/products and still have activation validated against old DB values. This
>can allow activating a flash sale that becomes conflicting once the form is saved (or incorrectly
>blocking activation based on stale values).
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[app/Filament/Resources/FlashSaleResource.php[R52-55]](https://github.com/mitchdesigns-com/Titan-new/pull/2265/files#diff-84931a7894a5eab9749aee2bc795c04638fc9d404e96a5024705f41ca31ae24fR52-R55)</code>
>
>```diff
>+                                $isGeneral = $record->general;
>+                                $validFrom = $record->valid_from;
>+                                $validTo = $record->valid_to;
>+                                
>```
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
>The is_active toggle callback reads $record-&gt;general and $record-&gt;valid_from/$record-&gt;valid_to
>(persisted DB state) while the same form contains editable
>valid_from/valid_to/general/category/product fields whose changes are held in form state until save;
>the callback receives $get but doesn’t use it for these values, so validation can be performed
>against outdated data.
></pre>
>
> <code>[app/Filament/Resources/FlashSaleResource.php[45-55]](https://github.com/mitchdesigns-com/Titan-new/blob/a420f4058da11ecf637e4e26932979a7f551d3f4/app/Filament/Resources/FlashSaleResource.php/#L45-L55)</code>
> <code>[app/Filament/Resources/FlashSaleResource.php[183-248]](https://github.com/mitchdesigns-com/Titan-new/blob/a420f4058da11ecf637e4e26932979a7f551d3f4/app/Filament/Resources/FlashSaleResource.php/#L183-L248)</code>
> <code>[app/Filament/Resources/FlashSaleResource.php[107-109]](https://github.com/mitchdesigns-com/Titan-new/blob/a420f4058da11ecf637e4e26932979a7f551d3f4/app/Filament/Resources/FlashSaleResource.php/#L107-L109)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>The edit-form activation validation uses persisted `$record` values (dates/general/relationships), so overlap/conflict checks can be evaluated against stale data when an admin has unsaved changes in the form.
>
>### Issue Context
>`afterStateUpdated` already receives `$get`, which provides the live form state. The current logic reads from `$record` and queries pivot relationships from the DB, which won’t include unsaved relationship selections.
>
>### Fix Focus Areas
>- app/Filament/Resources/FlashSaleResource.php[45-176]
>
>### Implementation notes
>- Replace `$record->general`, `$record->valid_from`, `$record->valid_to` with `$get('general')`, `$get('valid_from')`, `$get('valid_to')` (handle nulls defensively).
>- For categories/products, use the Select component state (e.g., `$get('shopCategories')`, `$get('products')`) rather than `$record->shopCategories()->pluck(...)` / `$record->products()->pluck(...)`.
>- Consider extracting the overlap predicate into a small reusable closure/scope to avoid diverging logic between form/table validations.
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  2.  Asymmetric category/product conflicts <code>🐞 Bug</code> <code>≡ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>A product-scoped flash sale activation checks for overlaps with category-scoped sales (via
>categories containing the selected products), but a category-scoped activation does not check
>overlaps with existing product-scoped sales for products in those categories. This allows
>overlapping active sales for the same products/time window, and downstream pricing picks a single
>active sale arbitrarily.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[app/Filament/Resources/FlashSaleResource.php[R110-175]](https://github.com/mitchdesigns-com/Titan-new/pull/2265/files#diff-84931a7894a5eab9749aee2bc795c04638fc9d404e96a5024705f41ca31ae24fR110-R175)</code>
>
>```diff
>+                                    if (!empty($categoryIds)) {
>+                                        $conflictingCategoryFlashSale = FlashSale::query()
>+                                            ->where('is_active', true)
>+                                            ->where('general', false)
>+                                            ->where('id', '!=', $record->id)
>+                                            ->where(function ($query) use ($validFrom, $validTo) {
>+                                                $query->whereBetween('valid_from', [$validFrom, $validTo])
>+                                                    ->orWhereBetween('valid_to', [$validFrom, $validTo])
>+                                                    ->orWhere(function ($q) use ($validFrom, $validTo) {
>+                                                        $q->where('valid_from', '<=', $validFrom)
>+                                                          ->where('valid_to', '>=', $validTo);
>+                                                    });
>+                                            })
>+                                            ->whereHas('shopCategories', function ($q) use ($categoryIds) {
>+                                                $q->whereIn('shop_categories.id', $categoryIds);
>+                                            })
>+                                            ->exists();
> 
>-                                    // Optionally, revert the toggle back to false
>-                                    $set('is_active', false);
>+                                        if ($conflictingCategoryFlashSale) {
>+                                            Notification::make()
>+                                                ->title('Cannot activate this Flash Sale')
>+                                                ->warning()
>+                                                ->body('One or more selected categories already have an active Flash Sale with overlapping dates.')
>+                                                ->send();
>+
>+                                            $set('is_active', false);
>+                                            return;
>+                                        }
>+                                    }
>+                                    
>+                                    if (!empty($productIds)) {
>+                                        $conflictingProductFlashSale = FlashSale::query()
>+                                            ->where('is_active', true)
>+                                            ->where('general', false)
>+                                            ->where('id', '!=', $record->id)
>+                                            ->where(function ($query) use ($validFrom, $validTo) {
>+                                                $query->whereBetween('valid_from', [$validFrom, $validTo])
>+                                                    ->orWhereBetween('valid_to', [$validFrom, $validTo])
>+                                                    ->orWhere(function ($q) use ($validFrom, $validTo) {
>+                                                        $q->where('valid_from', '<=', $validFrom)
>+                                                          ->where('valid_to', '>=', $validTo);
>+                                                    });
>+                                            })
>+                                            ->where(function ($q) use ($productIds, $categoryIds) {
>+                                                $q->whereHas('products', function ($query) use ($productIds) {
>+                                                    $query->whereIn('products.id', $productIds);
>+                                                })
>+                                                ->orWhereHas('shopCategories', function ($query) use ($productIds) {
>+                                                    $query->whereHas('products', function ($q) use ($productIds) {
>+                                                        $q->whereIn('products.id', $productIds);
>+                                                    });
>+                                                });
>+                                            })
>+                                            ->exists();
>+
>+                                        if ($conflictingProductFlashSale) {
>+                                            Notification::make()
>+                                                ->title('Cannot activate this Flash Sale')
>+                                                ->warning()
>+                                                ->body('One or more selected products already have an active Flash Sale with overlapping dates.')
>+                                                ->send();
>+
>+                                            $set('is_active', false);
>+                                            return;
>+                                        }
>+                                    }
>```
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
>The product-conflict query explicitly treats category-scoped flash sales as conflicting by checking
><b><i>orWhereHas(&#x27;shopCategories&#x27; -&gt; products in $productIds)</i></b>, but the category-conflict query only
>matches other sales that share the same categories and does not include product-scoped sales
>targeting products inside those categories. If such overlaps exist, <b><i>getActiveFlashSale()</i></b> selects
><b><i>first()</i></b> from the set of active/valid flash sales, making the applied discount dependent on DB
>ordering rather than business rules.
></pre>
>
> <code>[app/Filament/Resources/FlashSaleResource.php[110-163]](https://github.com/mitchdesigns-com/Titan-new/blob/a420f4058da11ecf637e4e26932979a7f551d3f4/app/Filament/Resources/FlashSaleResource.php/#L110-L163)</code>
> <code>[app/Filament/Resources/FlashSaleResource.php[140-163]](https://github.com/mitchdesigns-com/Titan-new/blob/a420f4058da11ecf637e4e26932979a7f551d3f4/app/Filament/Resources/FlashSaleResource.php/#L140-L163)</code>
> <code>[app/Http/Traits/FlashSalePriceTrait.php[79-88]](https://github.com/mitchdesigns-com/Titan-new/blob/a420f4058da11ecf637e4e26932979a7f551d3f4/app/Http/Traits/FlashSalePriceTrait.php/#L79-L88)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>Conflict detection is asymmetric: product activation detects conflicts with category-based sales, but category activation does not detect conflicts with product-based sales for products within the selected categories.
>
>### Issue Context
>This can allow two overlapping flash sales affecting the same product(s) at the same time. Pricing currently selects a single active flash sale via `first()`, so overlaps lead to inconsistent discount application.
>
>### Fix Focus Areas
>- app/Filament/Resources/FlashSaleResource.php[110-175]
>- app/Filament/Resources/FlashSaleResource.php[365-432]
>
>### Implementation notes
>- When `$categoryIds` is non-empty, add an additional conflict query for overlapping **product-scoped** flash sales whose `products` belong to any of the selected categories, e.g.:
>  - `orWhereHas('products', fn($q) => $q->whereHas('categories', fn($c) => $c->whereIn('shop_categories.id', $categoryIds)))`
>- Alternatively, compute the effective product IDs for the selected categories and reuse the existing product-conflict predicate.
>- Apply the same symmetric fix in both the form toggle handler and the table ToggleColumn handler to keep behavior consistent.
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<!-- https://github.com/mitchdesigns-com/Titan-new/commit/a420f4058da11ecf637e4e26932979a7f551d3f4 -->

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### yossef-ashraf-MD · 2026-05-03T12:16:00Z
1- Activating a specific category with the “All Products” option enabled
2- Activating a product while the “All Products” option is enabled
3- Activating products when a specific category is enabled
4- Activating the “All Products” flash with an enabled category inside the flash

<img width="1539" height="413" alt="تفعيل تصنيف و all مفعل " src="https://github.com/user-attachments/assets/ed037aec-c8f0-4681-9fd2-2c64849cd7bd" />
<img width="1541" height="485" alt="منتج ف حاله ال all " src="https://github.com/user-attachments/assets/f22ed06e-1ddf-4598-a870-1d1c116939c1" />
<img width="1568" height="473" alt="all ف حاله منتج مفعل" src="https://github.com/user-attachments/assets/f0e91486-c3cd-4d33-b5f4-d7a93b0cbce1" />
<img width="1549" height="597" alt="تفعيل فلاش allproducts  متفعل فلاش فيه تصنيف" src="https://github.com/user-attachments/assets/a4fe62dd-31fd-40ec-8b04-1fb21732d5bb" />
