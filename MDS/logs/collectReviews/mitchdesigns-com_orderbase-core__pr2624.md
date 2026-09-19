# mitchdesigns-com/orderbase-core #2624 — Implement FlashSaleConflictService and improve validation logic

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/2624
- **اتعمل:** 2026-07-19T11:17:14Z · **آخر تحديث:** 2026-07-28T12:13:21Z
- **الكومنتات:** 2 ملخّص مراجعة، 11 على الكود، 3 في المحادثة
- **المراجعين:** nadermohamed1998, john0132, qodo-code-review[bot], yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-07-26T08:18:22Z
- Either to remove the Trait or remove the new Service
- All the DB transactions to be inside the repository
- If you will keep the services files, make them only one service class
- Make sure the modules resources (APIs) are using the new functions

### john0132 — `CHANGES_REQUESTED` · 2026-07-27T14:42:17Z

## كومنتات على الكود

### `app/Services/FlashSale/FlashSaleService.php`:90 — john0132 · 2026-07-27T14:05:32Z
```diff
@@ -0,0 +1,253 @@
+<?php
+
+namespace App\Services\FlashSale;
+
+use App\Models\FlashSale;
+use App\Services\CountryContext;
+use App\Services\Queries\FlashSaleQueries;
+use Illuminate\Support\Collection;
+use Illuminate\Support\Facades\Cache;
+
+class FlashSaleService
+{
+    protected bool $loaded = false;
+
+    protected Collection $salesArr;
+
+    protected array $applicableArr = [];
+
+    protected array $excludedArr = [];
+
+    public function __construct(protected FlashSaleQueries $flashSaleQueries) {}
+
+    public function price($product, $variationId = null): ?float
+    {
+        $sale = $this->applicableSale($product, $variationId);
+        return $sale ? $this->calculatePrice($sale, $product, $variationId) : null;
+    }
+
+    public function applicableSale($product, $variationId = null): ?FlashSale
+    {
+        if ($product->type === 'bundle') {
+            return null;
+        }
+        $this->load();
+        foreach ($this->salesArr as $sale) {
+            if ($this->appliesTo($sale, $product, $variationId)) {
+                return $sale;
+            }
+        }
+        return null;
+    }
+
+    public function activeFlashSale(): ?FlashSale
+    {
+        $this->load();
+        return $this->salesArr->firstWhere('general', true) ?? $this->salesArr->first();
+    }
+
+    public function flashSaleData($product): array
+    {
+        $sale = $this->applicableSale($product);
+        $price = $sale ? $this->calculatePrice($sale, $product) : null;
+        return [
+            'has_flash_sale' => $price !== null,
+            'flash_sale_value' => $price !== null ? (int) $sale->discount_value : null,
+            'flash_sale_end_date' => $price !== null ? $sale->valid_to : null,
+        ];
+    }
+
+    public function clearCache(?int $countryId = null): void
+    {
+        Cache::forget('flash_sales:active:' . ($countryId ?? 'all'));
+        Cache::forget('flash_sales:active:all');
+        $this->loaded = false;
+    }
+
+    /**
+     * Validates that a flash sale (general or specific) does not overlap, on
+     * the same products/categories, with another active flash sale.
+     */
+    public function validateConflicts(array $data, ?int $excludeId = null, bool $activeOnly = false): array
```
**john0132:** The 2 internal functions work almost identical , I believe it should be written as a single function
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/2624#discussion_r3657937727</sub>

### `app/Services/FlashSale/FlashSaleService.php`:119 — john0132 · 2026-07-27T14:06:42Z
```diff
@@ -0,0 +1,253 @@
+<?php
+
+namespace App\Services\FlashSale;
+
+use App\Models\FlashSale;
+use App\Services\CountryContext;
+use App\Services\Queries\FlashSaleQueries;
+use Illuminate\Support\Collection;
+use Illuminate\Support\Facades\Cache;
+
+class FlashSaleService
+{
+    protected bool $loaded = false;
+
+    protected Collection $salesArr;
+
+    protected array $applicableArr = [];
+
+    protected array $excludedArr = [];
+
+    public function __construct(protected FlashSaleQueries $flashSaleQueries) {}
+
+    public function price($product, $variationId = null): ?float
+    {
+        $sale = $this->applicableSale($product, $variationId);
+        return $sale ? $this->calculatePrice($sale, $product, $variationId) : null;
+    }
+
+    public function applicableSale($product, $variationId = null): ?FlashSale
+    {
+        if ($product->type === 'bundle') {
+            return null;
+        }
+        $this->load();
+        foreach ($this->salesArr as $sale) {
+            if ($this->appliesTo($sale, $product, $variationId)) {
+                return $sale;
+            }
+        }
+        return null;
+    }
+
+    public function activeFlashSale(): ?FlashSale
+    {
+        $this->load();
+        return $this->salesArr->firstWhere('general', true) ?? $this->salesArr->first();
+    }
+
+    public function flashSaleData($product): array
+    {
+        $sale = $this->applicableSale($product);
+        $price = $sale ? $this->calculatePrice($sale, $product) : null;
+        return [
+            'has_flash_sale' => $price !== null,
+            'flash_sale_value' => $price !== null ? (int) $sale->discount_value : null,
+            'flash_sale_end_date' => $price !== null ? $sale->valid_to : null,
+        ];
+    }
+
+    public function clearCache(?int $countryId = null): void
+    {
+        Cache::forget('flash_sales:active:' . ($countryId ?? 'all'));
+        Cache::forget('flash_sales:active:all');
+        $this->loaded = false;
+    }
+
+    /**
+     * Validates that a flash sale (general or specific) does not overlap, on
+     * the same products/categories, with another active flash sale.
+     */
+    public function validateConflicts(array $data, ?int $excludeId = null, bool $activeOnly = false): array
+    {
+        return ($data['general'] ?? false)
+            ? $this->validateGeneral($data, $excludeId, $activeOnly)
+            : $this->validateSpecific($data, $excludeId, $activeOnly);
+    }
+
+    protected function validateGeneral(array $data, ?int $excludeId, bool $activeOnly): array
+    {
+        $errors = [];
+        $validFrom = $data['valid_from'];
+        $validTo = $data['valid_to'];
+
+        $overlappingGeneral = $this->flashSaleQueries->findOverlappingGeneralSale($validFrom, $validTo, $excludeId, $activeOnly);
+        if ($overlappingGeneral) {
+            $statusText = $activeOnly ? 'active ' : '';
+            $errors[] = [
+                'type' => 'general',
+                'message' => "Cannot activate this general flash sale. Another {$statusText}general flash sale exists from {$overlappingGeneral->valid_from} to {$overlappingGeneral->valid_to}",
+                'flash_sale' => $overlappingGeneral,
+            ];
+        }
+
+        $excludedSet = $this->expandToProductIds($data['excludedProducts'] ?? [], $data['excludedShopCategories'] ?? []);
+        $overlappingSpecificSales = $this->flashSaleQueries->findOverlappingSpecificSales($validFrom, $validTo, $excludeId, $activeOnly, ['products', 'shopCategories']);
+        foreach ($overlappingSpecificSales as $specificSale) {
+            $specificSet = $this->expandToProductIds(
+                $specificSale->products->pluck('id')->all(),
+                $specificSale->shopCategories->pluck('id')->all()
+            );
+            if (! empty(array_diff_key($specificSet, $excludedSet))) {
+                $statusText = $activeOnly ? 'active ' : '';
+                $errors[] = [
+                    'type' => 'general_blocks_specific',
+                    'message' => "Cannot activate this general flash sale. There are {$statusText}category or product flash sales with overlapping dates whose products or categories are not excluded from this sale. Please deactivate them or exclude their products and categories first.",
+                    'flash_sale' => $specificSale,
+                ];
+            }
+        }
+
+        return $errors;
+    }
+
+    protected function validateSpecific(array $data, ?int $excludeId, bool $activeOnly): array
+    {
+        $errors = [];
+        $validFrom = $data['valid_from'];
+        $validTo = $data['valid_to'];
+        $ourSet = $this->expandToProductIds($data['products'] ?? [], $data['shopCategories'] ?? []);
```
**john0132:** the naming for our set and expandToProductIds is confusing , I dont understand the intention of the code
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/2624#discussion_r3657946226</sub>

### `app/Services/FlashSale/FlashSaleService.php`:15 — john0132 · 2026-07-27T14:07:35Z
```diff
@@ -0,0 +1,253 @@
+<?php
+
+namespace App\Services\FlashSale;
+
+use App\Models\FlashSale;
+use App\Services\CountryContext;
+use App\Services\Queries\FlashSaleQueries;
+use Illuminate\Support\Collection;
+use Illuminate\Support\Facades\Cache;
+
+class FlashSaleService
+{
+    protected bool $loaded = false;
+
+    protected Collection $salesArr;
```
**john0132:** Should be renamed to a variable that means Active Flash sales
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/2624#discussion_r3657952585</sub>

### `app/Services/FlashSale/FlashSaleService.php`:174 — john0132 · 2026-07-27T14:13:56Z
```diff
@@ -0,0 +1,253 @@
+<?php
+
+namespace App\Services\FlashSale;
+
+use App\Models\FlashSale;
+use App\Services\CountryContext;
+use App\Services\Queries\FlashSaleQueries;
+use Illuminate\Support\Collection;
+use Illuminate\Support\Facades\Cache;
+
+class FlashSaleService
+{
+    protected bool $loaded = false;
+
+    protected Collection $salesArr;
+
+    protected array $applicableArr = [];
+
+    protected array $excludedArr = [];
+
+    public function __construct(protected FlashSaleQueries $flashSaleQueries) {}
+
+    public function price($product, $variationId = null): ?float
+    {
+        $sale = $this->applicableSale($product, $variationId);
+        return $sale ? $this->calculatePrice($sale, $product, $variationId) : null;
+    }
+
+    public function applicableSale($product, $variationId = null): ?FlashSale
+    {
+        if ($product->type === 'bundle') {
+            return null;
+        }
+        $this->load();
+        foreach ($this->salesArr as $sale) {
+            if ($this->appliesTo($sale, $product, $variationId)) {
+                return $sale;
+            }
+        }
+        return null;
+    }
+
+    public function activeFlashSale(): ?FlashSale
+    {
+        $this->load();
+        return $this->salesArr->firstWhere('general', true) ?? $this->salesArr->first();
+    }
+
+    public function flashSaleData($product): array
+    {
+        $sale = $this->applicableSale($product);
+        $price = $sale ? $this->calculatePrice($sale, $product) : null;
+        return [
+            'has_flash_sale' => $price !== null,
+            'flash_sale_value' => $price !== null ? (int) $sale->discount_value : null,
+            'flash_sale_end_date' => $price !== null ? $sale->valid_to : null,
+        ];
+    }
+
+    public function clearCache(?int $countryId = null): void
+    {
+        Cache::forget('flash_sales:active:' . ($countryId ?? 'all'));
+        Cache::forget('flash_sales:active:all');
+        $this->loaded = false;
+    }
+
+    /**
+     * Validates that a flash sale (general or specific) does not overlap, on
+     * the same products/categories, with another active flash sale.
+     */
+    public function validateConflicts(array $data, ?int $excludeId = null, bool $activeOnly = false): array
+    {
+        return ($data['general'] ?? false)
+            ? $this->validateGeneral($data, $excludeId, $activeOnly)
+            : $this->validateSpecific($data, $excludeId, $activeOnly);
+    }
+
+    protected function validateGeneral(array $data, ?int $excludeId, bool $activeOnly): array
+    {
+        $errors = [];
+        $validFrom = $data['valid_from'];
+        $validTo = $data['valid_to'];
+
+        $overlappingGeneral = $this->flashSaleQueries->findOverlappingGeneralSale($validFrom, $validTo, $excludeId, $activeOnly);
+        if ($overlappingGeneral) {
+            $statusText = $activeOnly ? 'active ' : '';
+            $errors[] = [
+                'type' => 'general',
+                'message' => "Cannot activate this general flash sale. Another {$statusText}general flash sale exists from {$overlappingGeneral->valid_from} to {$overlappingGeneral->valid_to}",
+                'flash_sale' => $overlappingGeneral,
+            ];
+        }
+
+        $excludedSet = $this->expandToProductIds($data['excludedProducts'] ?? [], $data['excludedShopCategories'] ?? []);
+        $overlappingSpecificSales = $this->flashSaleQueries->findOverlappingSpecificSales($validFrom, $validTo, $excludeId, $activeOnly, ['products', 'shopCategories']);
+        foreach ($overlappingSpecificSales as $specificSale) {
+            $specificSet = $this->expandToProductIds(
+                $specificSale->products->pluck('id')->all(),
+                $specificSale->shopCategories->pluck('id')->all()
+            );
+            if (! empty(array_diff_key($specificSet, $excludedSet))) {
+                $statusText = $activeOnly ? 'active ' : '';
+                $errors[] = [
+                    'type' => 'general_blocks_specific',
+                    'message' => "Cannot activate this general flash sale. There are {$statusText}category or product flash sales with overlapping dates whose products or categories are not excluded from this sale. Please deactivate them or exclude their products and categories first.",
+                    'flash_sale' => $specificSale,
+                ];
+            }
+        }
+
+        return $errors;
+    }
+
+    protected function validateSpecific(array $data, ?int $excludeId, bool $activeOnly): array
+    {
+        $errors = [];
+        $validFrom = $data['valid_from'];
+        $validTo = $data['valid_to'];
+        $ourSet = $this->expandToProductIds($data['products'] ?? [], $data['shopCategories'] ?? []);
+
+        $overlappingGeneral = $this->flashSaleQueries->findOverlappingGeneralSale($validFrom, $validTo, $excludeId, $activeOnly, ['excludedProducts', 'excludedShopCategories']);
+        if ($overlappingGeneral) {
+            $excludedSet = $this->expandToProductIds(
+                $overlappingGeneral->excludedProducts->pluck('id')->all(),
+                $overlappingGeneral->excludedShopCategories->pluck('id')->all()
+            );
+            $conflicting = array_diff_key($ourSet, $excludedSet);
+            if (! empty($conflicting)) {
+                $statusText = $activeOnly ? 'an active ' : '';
+                $errors[] = [
+                    'type' => 'products',
+                    'message' => "The following products already exist in {$statusText}a general flash sale during the same period: " . implode(', ', $this->productNames($conflicting)),
+                    'flash_sale' => $overlappingGeneral,
+                ];
+            }
+        }
+
+        $overlappingSpecificSales = $this->flashSaleQueries->findOverlappingSpecificSales($validFrom, $validTo, $excludeId, $activeOnly, ['products', 'shopCategories']);
+        foreach ($overlappingSpecificSales as $otherSale) {
+            $otherSet = $this->expandToProductIds(
+                $otherSale->products->pluck('id')->all(),
+                $otherSale->shopCategories->pluck('id')->all()
+            );
+            $conflicting = array_intersect_key($ourSet, $otherSet);
+            if (! empty($conflicting)) {
+                $statusText = $activeOnly ? 'an active ' : '';
+                $errors[] = [
+                    'type' => 'products',
+                    'message' => "The following products already exist in {$statusText}another flash sale during the same period: " . implode(', ', $this->productNames($conflicting)),
+                    'flash_sale' => $otherSale,
+                ];
+            }
+        }
+
+        return $errors;
+    }
+
+    protected function expandToProductIds(array $productIds, array $categoryIds): array
+    {
+        $set = array_fill_keys($productIds, true);
+
+        foreach ($this->flashSaleQueries->productIdsInCategories($categoryIds) as $id) {
+            $set[$id] = true;
+        }
+
+        return $set;
+    }
+
+    protected function productNames(array $productIdSet): array
+    {
+        return $this->flashSaleQueries->productNames(array_keys($productIdSet));
+    }
+
+    protected function appliesTo(FlashSale $sale, $product, $variationId = null): bool
```
**john0132:** this function is only called once , why is it in a separate function
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/2624#discussion_r3658003377</sub>

### `app/Services/FlashSale/FlashSaleService.php`:23 — john0132 · 2026-07-27T14:37:21Z
```diff
@@ -0,0 +1,253 @@
+<?php
+
+namespace App\Services\FlashSale;
+
+use App\Models\FlashSale;
+use App\Services\CountryContext;
+use App\Services\Queries\FlashSaleQueries;
+use Illuminate\Support\Collection;
+use Illuminate\Support\Facades\Cache;
+
+class FlashSaleService
+{
+    protected bool $loaded = false;
+
+    protected Collection $salesArr;
+
+    protected array $applicableArr = [];
+
+    protected array $excludedArr = [];
+
+    public function __construct(protected FlashSaleQueries $flashSaleQueries) {}
+
+    public function price($product, $variationId = null): ?float
```
**john0132:** long chains of functions make debugging difficult 

if I want to debug the flashsale pricing for AllProduct resource i will have to go to 

function Price that calls function applicableSale that calls function appliesTo that calls function hasOwnSalePrice that calls function resolveVariation
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/2624#discussion_r3658178385</sub>

### `app/Services/Implementation/GetOrderServiceImplementation.php`:149 — john0132 · 2026-07-28T11:57:43Z
```diff
@@ -125,6 +127,97 @@ public function placeOrder($orderData)
                 ];
                 $order = $this->orderQueries->create($createOrderData);
 
+                // Handle order items
+                $items = $orderData['items'];
+                $orderSubAmount = 0;
+                $orderExtrasFees = 0;
+                $resolvedItems = [];
+                foreach ($items as $item) {
+                    $variation = null;
+                    $quantity = $item['quantity'];
+                    $product = $this->productQueries->getProductById($item['product_id']);
+                    $product_type = $product->type;
+
+                    if ($product_type == 'variable') {
+                        $variation = $this->productQueries->getVariationById($item['variation_id']);
+                    }
+
+                    $flashSaleId = null;
+                    if ($product_type === 'bundle') {
+                        $price = $product->sale_price ?? $product->price;
+                    } else {
+                        $flashSale = $this->flashSaleService->applicableSale($product, $variation?->id);
```
**john0132:** you are calling applicableSale and then enter Price function that calls applicapleSale again
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/2624#discussion_r3665286340</sub>

### `app/Http/Resources/Mobile/ProductResource.php`:108 — john0132 · 2026-07-28T12:00:09Z
```diff
@@ -105,8 +105,8 @@ public function singleArray(): array
             return $class::single($this, $prices);
         }
 
-        $activeFlashSale = self::getActiveFlashSale();
-        $flashSalePrice = self::getFlashSalePrice($this);
+        $activeFlashSale = app(FlashSaleService::class)->applicableSale($this);
```
**john0132:** you are caling applicaple sale and then calling price that calls applicable sale again
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/2624#discussion_r3665301202</sub>

### `app/Services/Implementation/Mobile/OrderServiceImplementation.php`:154 — john0132 · 2026-07-28T12:01:32Z
```diff
@@ -140,26 +141,60 @@ public function placeOrder($orderData)
                         ];
                     }
 
-                    if (!($stockAvailability[$item->id] ?? false)) {
+                    // Stock Check
+                    $isProductStockAvailable = $this->isProductStockAvailable($product, $quantity, $branch_id, $variationId);
+                    if (!$isProductStockAvailable) {
                         DB::rollBack();
                         return [
                             'error' => true,
                             'message' => "Product {$product->name} is out of stock"
                         ];
                     }
 
-                    $items[] = [
-                        'product_id' => $item->product_id,
-                        'quantity' => $item->quantity,
-                        'product_variation_id' => $variationId,
-                        'extras' => $item->cartItemExtra->pluck('id')->toArray(),
+                    $flashSale = $this->flashSaleService->applicableSale($product, $variation?->id);
```
**john0132:** you are calling applicable sale and the call price that calls applicable sale again
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/2624#discussion_r3665309181</sub>

### `app/Services/FlashSale/FlashSaleService.php`:68 — john0132 · 2026-07-28T12:05:37Z
```diff
@@ -0,0 +1,234 @@
+<?php
+
+namespace App\Services\FlashSale;
+
+use App\Models\FlashSale;
+use App\Services\CountryContext;
+use App\Services\Queries\FlashSaleQueries;
+use Illuminate\Support\Collection;
+use Illuminate\Support\Facades\Cache;
+
+class FlashSaleService
+{
+    protected bool $loaded = false;
+
+    protected Collection $activeFlashSales;
+
+    protected array $applicableProductIds = [];
+
+    protected array $excludedProductIds = [];
+
+    public function __construct(protected FlashSaleQueries $flashSaleQueries) {}
+
+    public function price($product, $variationId = null): ?float
+    {
+        $sale = $this->applicableSale($product, $variationId);
+        return $sale ? $this->calculatePrice($sale, $product, $variationId) : null;
+    }
+
+    public function applicableSale($product, $variationId = null): ?FlashSale
+    {
+        if ($product->type === 'bundle') {
+            return null;
+        }
+        $this->load();
+
+        foreach ($this->activeFlashSales as $sale) {
+            if (! $sale->is_discount) {
+                continue;
+            }
+
+            if ($sale->is_excluded) {
+                $hasOwnSalePrice = $product->type === 'variable'
+                    ? (bool) $this->resolveVariation($product, $variationId)?->sale_price
+                    : (bool) $product->sale_price;
+                if ($hasOwnSalePrice) {
+                    continue;
+                }
+            }
+
+            $applies = $sale->general
+                ? ! isset($this->excludedProductIds[$sale->id][$product->id])
+                : isset($this->applicableProductIds[$sale->id][$product->id]);
+
+            if ($applies) {
+                return $sale;
+            }
+        }
+
+        return null;
+    }
+
+    public function activeFlashSale(): ?FlashSale
+    {
+        $this->load();
+        return $this->activeFlashSales->firstWhere('general', true) ?? $this->activeFlashSales->first();
+    }
+
+    public function flashSaleData($product): array
```
**john0132:** I dont see Flash sale Data is referenced anywhere
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/2624#discussion_r3665334451</sub>

### `app/Services/FlashSale/FlashSaleService.php`:176 — john0132 · 2026-07-28T12:08:14Z
```diff
@@ -0,0 +1,234 @@
+<?php
+
+namespace App\Services\FlashSale;
+
+use App\Models\FlashSale;
+use App\Services\CountryContext;
+use App\Services\Queries\FlashSaleQueries;
+use Illuminate\Support\Collection;
+use Illuminate\Support\Facades\Cache;
+
+class FlashSaleService
+{
+    protected bool $loaded = false;
+
+    protected Collection $activeFlashSales;
+
+    protected array $applicableProductIds = [];
+
+    protected array $excludedProductIds = [];
+
+    public function __construct(protected FlashSaleQueries $flashSaleQueries) {}
+
+    public function price($product, $variationId = null): ?float
+    {
+        $sale = $this->applicableSale($product, $variationId);
+        return $sale ? $this->calculatePrice($sale, $product, $variationId) : null;
+    }
+
+    public function applicableSale($product, $variationId = null): ?FlashSale
+    {
+        if ($product->type === 'bundle') {
+            return null;
+        }
+        $this->load();
+
+        foreach ($this->activeFlashSales as $sale) {
+            if (! $sale->is_discount) {
+                continue;
+            }
+
+            if ($sale->is_excluded) {
+                $hasOwnSalePrice = $product->type === 'variable'
+                    ? (bool) $this->resolveVariation($product, $variationId)?->sale_price
+                    : (bool) $product->sale_price;
+                if ($hasOwnSalePrice) {
+                    continue;
+                }
+            }
+
+            $applies = $sale->general
+                ? ! isset($this->excludedProductIds[$sale->id][$product->id])
+                : isset($this->applicableProductIds[$sale->id][$product->id]);
+
+            if ($applies) {
+                return $sale;
+            }
+        }
+
+        return null;
+    }
+
+    public function activeFlashSale(): ?FlashSale
+    {
+        $this->load();
+        return $this->activeFlashSales->firstWhere('general', true) ?? $this->activeFlashSales->first();
+    }
+
+    public function flashSaleData($product): array
+    {
+        $sale = $this->applicableSale($product);
+        $price = $sale ? $this->calculatePrice($sale, $product) : null;
+        return [
+            'has_flash_sale' => $price !== null,
+            'flash_sale_value' => $price !== null ? (int) $sale->discount_value : null,
+            'flash_sale_end_date' => $price !== null ? $sale->valid_to : null,
+        ];
+    }
+
+    public function clearCache(?int $countryId = null): void
+    {
+        Cache::forget('flash_sales:active:' . ($countryId ?? 'all'));
+        Cache::forget('flash_sales:active:all');
+        $this->loaded = false;
+    }
+
+    /**
+     * Validates that a flash sale (general or specific) does not overlap, on
+     * the same products/categories, with another active flash sale.
+     */
+    public function validateConflicts(array $data, ?int $excludeId = null, bool $activeOnly = false): array
+    {
+        $isGeneral = $data['general'] ?? false;
+        $validFrom = $data['valid_from'];
+        $validTo = $data['valid_to'];
+        $statusText = $activeOnly ? 'active ' : '';
+        $anStatusText = $activeOnly ? 'an active ' : '';
+        $errors = [];
+        $ourProductIds = [];
+        $ourExcludedProductIds = [];
+
+        if ($isGeneral) {
+            $ourExcludedProductIds = $this->productIdsFor($data['excludedProducts'] ?? [], $data['excludedShopCategories'] ?? []);
+
+            $overlappingGeneral = $this->flashSaleQueries->findOverlappingGeneralSale($validFrom, $validTo, $excludeId, $activeOnly);
+            if ($overlappingGeneral) {
+                $errors[] = [
+                    'type' => 'general',
+                    'message' => "Cannot activate this general flash sale. Another {$statusText}general flash sale exists from {$overlappingGeneral->valid_from} to {$overlappingGeneral->valid_to}",
+                    'flash_sale' => $overlappingGeneral,
+                ];
+            }
+        } else {
+            $ourProductIds = $this->productIdsFor($data['products'] ?? [], $data['shopCategories'] ?? []);
+
+            $overlappingGeneral = $this->flashSaleQueries->findOverlappingGeneralSale($validFrom, $validTo, $excludeId, $activeOnly, ['excludedProducts', 'excludedShopCategories']);
+            if ($overlappingGeneral) {
+                $generalExcludedProductIds = $this->productIdsFor(
+                    $overlappingGeneral->excludedProducts->pluck('id')->all(),
+                    $overlappingGeneral->excludedShopCategories->pluck('id')->all()
+                );
+                $conflictingProductIds = array_diff_key($ourProductIds, $generalExcludedProductIds);
+                if (! empty($conflictingProductIds)) {
+                    $errors[] = [
+                        'type' => 'products',
+                        'message' => "The following products already exist in {$anStatusText}a general flash sale during the same period: " . implode(', ', $this->flashSaleQueries->productNames(array_keys($conflictingProductIds))),
+                        'flash_sale' => $overlappingGeneral,
+                    ];
+                }
+            }
+        }
+
+        $overlappingSpecificSales = $this->flashSaleQueries->findOverlappingSpecificSales($validFrom, $validTo, $excludeId, $activeOnly, ['products', 'shopCategories']);
+        foreach ($overlappingSpecificSales as $otherSale) {
+            $otherProductIds = $this->productIdsFor($otherSale->products->pluck('id')->all(), $otherSale->shopCategories->pluck('id')->all());
+
+            if ($isGeneral) {
+                $conflictingProductIds = array_diff_key($otherProductIds, $ourExcludedProductIds);
+                if (! empty($conflictingProductIds)) {
+                    $errors[] = [
+                        'type' => 'general_blocks_specific',
+                        'message' => "Cannot activate this general flash sale. There are {$statusText}category or product flash sales with overlapping dates whose products or categories are not excluded from this sale. Please deactivate them or exclude their products and categories first.",
+                        'flash_sale' => $otherSale,
+                    ];
+                }
+            } else {
+                $conflictingProductIds = array_intersect_key($ourProductIds, $otherProductIds);
+                if (! empty($conflictingProductIds)) {
+                    $errors[] = [
+                        'type' => 'products',
+                        'message' => "The following products already exist in {$anStatusText}another flash sale during the same period: " . implode(', ', $this->flashSaleQueries->productNames(array_keys($conflictingProductIds))),
+                        'flash_sale' => $otherSale,
+                    ];
+                }
+            }
+        }
+
+        return $errors;
+    }
+
+    /**
+     * Resolves a list of product ids and category ids to the full set of
+     * product ids they cover (products directly, plus every product
+     * belonging to any of the categories).
+     */
+    protected function productIdsFor(array $productIds, array $categoryIds): array
+    {
+        $ids = array_fill_keys($productIds, true);
+
+        foreach ($this->flashSaleQueries->productIdsInCategories($categoryIds) as $id) {
+            $ids[$id] = true;
+        }
+
+        return $ids;
+    }
+
+    protected function calculatePrice(FlashSale $sale, $product, $variationId = null): ?float
```
**john0132:** This function is used in 2 places , the Price Function and FlashsaleData that is not referenced anywhere , I believe it shouldnt be a separate function and the content inside should be in the price function body directly
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/2624#discussion_r3665350549</sub>

### `app/Services/FlashSale/FlashSaleService.php`:191 — john0132 · 2026-07-28T12:12:37Z
```diff
@@ -0,0 +1,234 @@
+<?php
+
+namespace App\Services\FlashSale;
+
+use App\Models\FlashSale;
+use App\Services\CountryContext;
+use App\Services\Queries\FlashSaleQueries;
+use Illuminate\Support\Collection;
+use Illuminate\Support\Facades\Cache;
+
+class FlashSaleService
+{
+    protected bool $loaded = false;
+
+    protected Collection $activeFlashSales;
+
+    protected array $applicableProductIds = [];
+
+    protected array $excludedProductIds = [];
+
+    public function __construct(protected FlashSaleQueries $flashSaleQueries) {}
+
+    public function price($product, $variationId = null): ?float
+    {
+        $sale = $this->applicableSale($product, $variationId);
+        return $sale ? $this->calculatePrice($sale, $product, $variationId) : null;
+    }
+
+    public function applicableSale($product, $variationId = null): ?FlashSale
+    {
+        if ($product->type === 'bundle') {
+            return null;
+        }
+        $this->load();
+
+        foreach ($this->activeFlashSales as $sale) {
+            if (! $sale->is_discount) {
+                continue;
+            }
+
+            if ($sale->is_excluded) {
+                $hasOwnSalePrice = $product->type === 'variable'
+                    ? (bool) $this->resolveVariation($product, $variationId)?->sale_price
+                    : (bool) $product->sale_price;
+                if ($hasOwnSalePrice) {
+                    continue;
+                }
+            }
+
+            $applies = $sale->general
+                ? ! isset($this->excludedProductIds[$sale->id][$product->id])
+                : isset($this->applicableProductIds[$sale->id][$product->id]);
+
+            if ($applies) {
+                return $sale;
+            }
+        }
+
+        return null;
+    }
+
+    public function activeFlashSale(): ?FlashSale
+    {
+        $this->load();
+        return $this->activeFlashSales->firstWhere('general', true) ?? $this->activeFlashSales->first();
+    }
+
+    public function flashSaleData($product): array
+    {
+        $sale = $this->applicableSale($product);
+        $price = $sale ? $this->calculatePrice($sale, $product) : null;
+        return [
+            'has_flash_sale' => $price !== null,
+            'flash_sale_value' => $price !== null ? (int) $sale->discount_value : null,
+            'flash_sale_end_date' => $price !== null ? $sale->valid_to : null,
+        ];
+    }
+
+    public function clearCache(?int $countryId = null): void
+    {
+        Cache::forget('flash_sales:active:' . ($countryId ?? 'all'));
+        Cache::forget('flash_sales:active:all');
+        $this->loaded = false;
+    }
+
+    /**
+     * Validates that a flash sale (general or specific) does not overlap, on
+     * the same products/categories, with another active flash sale.
+     */
+    public function validateConflicts(array $data, ?int $excludeId = null, bool $activeOnly = false): array
+    {
+        $isGeneral = $data['general'] ?? false;
+        $validFrom = $data['valid_from'];
+        $validTo = $data['valid_to'];
+        $statusText = $activeOnly ? 'active ' : '';
+        $anStatusText = $activeOnly ? 'an active ' : '';
+        $errors = [];
+        $ourProductIds = [];
+        $ourExcludedProductIds = [];
+
+        if ($isGeneral) {
+            $ourExcludedProductIds = $this->productIdsFor($data['excludedProducts'] ?? [], $data['excludedShopCategories'] ?? []);
+
+            $overlappingGeneral = $this->flashSaleQueries->findOverlappingGeneralSale($validFrom, $validTo, $excludeId, $activeOnly);
+            if ($overlappingGeneral) {
+                $errors[] = [
+                    'type' => 'general',
+                    'message' => "Cannot activate this general flash sale. Another {$statusText}general flash sale exists from {$overlappingGeneral->valid_from} to {$overlappingGeneral->valid_to}",
+                    'flash_sale' => $overlappingGeneral,
+                ];
+            }
+        } else {
+            $ourProductIds = $this->productIdsFor($data['products'] ?? [], $data['shopCategories'] ?? []);
+
+            $overlappingGeneral = $this->flashSaleQueries->findOverlappingGeneralSale($validFrom, $validTo, $excludeId, $activeOnly, ['excludedProducts', 'excludedShopCategories']);
+            if ($overlappingGeneral) {
+                $generalExcludedProductIds = $this->productIdsFor(
+                    $overlappingGeneral->excludedProducts->pluck('id')->all(),
+                    $overlappingGeneral->excludedShopCategories->pluck('id')->all()
+                );
+                $conflictingProductIds = array_diff_key($ourProductIds, $generalExcludedProductIds);
+                if (! empty($conflictingProductIds)) {
+                    $errors[] = [
+                        'type' => 'products',
+                        'message' => "The following products already exist in {$anStatusText}a general flash sale during the same period: " . implode(', ', $this->flashSaleQueries->productNames(array_keys($conflictingProductIds))),
+                        'flash_sale' => $overlappingGeneral,
+                    ];
+                }
+            }
+        }
+
+        $overlappingSpecificSales = $this->flashSaleQueries->findOverlappingSpecificSales($validFrom, $validTo, $excludeId, $activeOnly, ['products', 'shopCategories']);
+        foreach ($overlappingSpecificSales as $otherSale) {
+            $otherProductIds = $this->productIdsFor($otherSale->products->pluck('id')->all(), $otherSale->shopCategories->pluck('id')->all());
+
+            if ($isGeneral) {
+                $conflictingProductIds = array_diff_key($otherProductIds, $ourExcludedProductIds);
+                if (! empty($conflictingProductIds)) {
+                    $errors[] = [
+                        'type' => 'general_blocks_specific',
+                        'message' => "Cannot activate this general flash sale. There are {$statusText}category or product flash sales with overlapping dates whose products or categories are not excluded from this sale. Please deactivate them or exclude their products and categories first.",
+                        'flash_sale' => $otherSale,
+                    ];
+                }
+            } else {
+                $conflictingProductIds = array_intersect_key($ourProductIds, $otherProductIds);
+                if (! empty($conflictingProductIds)) {
+                    $errors[] = [
+                        'type' => 'products',
+                        'message' => "The following products already exist in {$anStatusText}another flash sale during the same period: " . implode(', ', $this->flashSaleQueries->productNames(array_keys($conflictingProductIds))),
+                        'flash_sale' => $otherSale,
+                    ];
+                }
+            }
+        }
+
+        return $errors;
+    }
+
+    /**
+     * Resolves a list of product ids and category ids to the full set of
+     * product ids they cover (products directly, plus every product
+     * belonging to any of the categories).
+     */
+    protected function productIdsFor(array $productIds, array $categoryIds): array
+    {
+        $ids = array_fill_keys($productIds, true);
+
+        foreach ($this->flashSaleQueries->productIdsInCategories($categoryIds) as $id) {
+            $ids[$id] = true;
+        }
+
+        return $ids;
+    }
+
+    protected function calculatePrice(FlashSale $sale, $product, $variationId = null): ?float
+    {
+        $base = $product->type === 'variable' ? $this->resolveVariation($product, $variationId)?->regular_price : $product->price;
+        return $base ? round($base * (1 - $sale->discount_value / 100), 0) : null;
+    }
+
+    protected function resolveVariation($product, $variationId = null)
+    {
+        if ($variationId) {
+            return $product->productVariations->firstWhere('id', $variationId);
+        }
+        return $product->productVariations->firstWhere('is_default', 1)
+            ?? $product->productVariations->first();
+    }
+
+    protected function load(): void
```
**john0132:** there should be more descriptive naming for this function
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/2624#discussion_r3665377336</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-07-19T11:17:20Z
### Qodo reviews are paused for this user.

Troubleshooting steps vary by plan [Learn more →](https://docs.qodo.ai/subscription-plans#what-you%E2%80%99ll-see-when-reviews-are-paused)


**On a Teams plan?**
Reviews resume once this user has a paid seat *and* their Git account is linked in Qodo.
[Link Git account →](https://docs.qodo.ai/subscription-plans#linking-a-git-account)

**Using GitHub Enterprise Server, GitLab Self-Managed, or Bitbucket Data Center?**
These require an Enterprise plan - Contact us
[Contact us →](https://docs.qodo.ai/qodo-support#support)

### yossef-ashraf-MD · 2026-07-26T13:30:24Z
# Flash Sale Fix — Test Cases & Results

**Date:** 2026-07-26
**Domain:** `https://titan.test/`
**Context:** Manual verification of the flash-sale refactor (removed `FlashSalePriceTrait`, merged `FlashSaleConflictService` into `FlashSaleService`, moved DB access into `FlashSaleQueries`, converted to pure Eloquent ORM). Each module runs against its own database; the active module is selected via `.env` — one at a time.

Endpoints used across all tests:
- `GET /api/products/all` — web product listing
- `GET /api/products/{slug}` — web single product
- `GET /api/mobile/products/all` — mobile product listing
- `GET /api/mobile/products/{id}` — mobile single product
- `POST /api/cart/calculate` — web cart calculation (guest allowed)
- `POST /api/mobile/cart/` — mobile add to cart (requires JWT)
- `POST /api/mobile/cart/calculate` — mobile cart calculation (requires JWT)
- `GET /api/offers/flash-sale/active` — active flash sale offers (unrelated legacy endpoint)

---

## Ninecrimes

Active flash sale already existed. Picked product: **The Onyx Bag** (id `3`), regular price `1899`.

### Web — product listing
```bash
curl -sk "https://titan.test/api/products/all?limit=50" -H "Accept: application/json"
```
**Result:** multiple products returned with `sale_price` set, including:
```
id=3  the-onyx-bag              price=1899 sale_price=1199
id=4  the-agate-mini-bag        price=1699 sale_price=1099
id=5  the-amber-pouch           price=1399 sale_price=899
id=6  the-baroque-pouch         price=1849 sale_price=1099
```

### Web — single product
```bash
curl -sk "https://titan.test/api/products/the-onyx-bag" -H "Accept: application/json"
```
**Result:**
```json
{"price":1899,"sale_price":1199, ...}
```
✅ Correct flash-sale price.

### Web — cart calculate
```bash
curl -sk "https://titan.test/api/cart/calculate" \
  -X POST -H "Accept: application/json" -H "Content-Type: application/json" \
  -d '{"items":[{"product_id":3,"quantity":1}]}'
```
**Result:**
```json
{"status":200,"message":"Calculated successfully","data":{"subtotal":1199,"shipping_fees":100,"total":1299, ...}}
```
✅ `subtotal` = `1199` (flash-sale price), not `1899`.

**Verdict: PASS.**

---

## SmartLight

Active general flash sale found (id `5`, 15% off, valid `2026-07-17` → `2026-08-17`). Picked product: **LED Classic Bulb 12W & 3 Colours** (id `1`), regular price `118`.

### Check active flash sales (direct DB read via script)
```
2 | active=0 general=1 from=2026-07-15 16:32:01 to=2026-07-16 17:32:06 disc=7
3 | active=0 general=1 from=2026-07-15 14:32:55 to=2026-07-16 17:33:02 disc=5
4 | active=0 general=1 from=2026-07-15 18:12:56 to=2026-07-16 18:12:44 disc=10
5 | active=1 general=1 from=2026-07-17 13:48:26 to=2026-08-17 13:48:41 disc=15   ← active
```

### Web — product listing
```bash
curl -sk "https://titan.test/api/products/all?limit=50" -H "Accept: application/json"
```
**Result:** 40 of 40 products returned with `sale_price` (15% off), e.g.:
```
id=1  led-classic-bulb-3-colours    price=118  sale_price=100
id=2  led-candle-3-colours-lamp     price=104  sale_price=88
id=35 industrial-high-bay-lights    price=3704 sale_price=3148
```

### Web — single product
```bash
curl -sk "https://titan.test/api/products/led-classic-bulb-3-colours" -H "Accept: application/json"
```
**Result:**
```json
{"price":118,"sale_price":100,"has_flash_sale":true,"flash_sale_value":15, ...}
```
✅ Correct price, plus `has_flash_sale`/`flash_sale_value` fields (SmartLight-specific).

### Web — cart calculate
```bash
curl -sk "https://titan.test/api/cart/calculate" \
  -X POST -H "Accept: application/json" -H "Content-Type: application/json" \
  -d '{"items":[{"product_id":1,"quantity":2}]}'
```
**Result:**
```json
{"status":200,"message":"Calculated successfully","data":{"subtotal":200,"shipping_fees":100,"total":300, ...}}
```
✅ `subtotal` = `200` = `100 × 2`.

**Verdict: PASS.**

---

## SaleSucre

⚠️ **This project's database had no flash sale data at all** (`flash_sales` table was empty — `count: 0`). To be able to test the flow end-to-end, **data was added on purpose for this test**:

- A temporary flash sale record was created directly (not through the admin panel): general, active, **20% discount**, `valid_from = now() - 1 hour`, `valid_to = now() + 1 day`.
- A cart item was added through the mobile "add to cart" API (product id `1`, quantity `3`) to be able to test mobile cart calculation.

Both were **removed after testing** — see Cleanup section below. No test data was left behind.

### Phase 1 — baseline (before adding test data)

Confirmed the fix doesn't break anything even with zero flash sales in the database:

```bash
curl -sk "https://titan.test/api/products/all?limit=5" -H "Accept: application/json"
curl -sk "https://titan.test/api/mobile/products/all?limit=5" -H "Accept: application/json"
curl -sk "https://titan.test/api/products/double-chocolate-fudge" -H "Accept: application/json"
curl -sk "https://titan.test/api/mobile/products/1" -H "Accept: application/json"
curl -sk "https://titan.test/api/cart/calculate" -X POST -H "Content-Type: application/json" \
  -d '{"items":[{"product_id":1,"quantity":1}]}'
```
**Results:** all `200 OK`, `"sale_price": null` everywhere, cart `subtotal: 250` (regular price, product = Double Chocolate Fudge). ✅ No errors, correct fallback behavior.

### Phase 2 — after adding the temporary test flash sale (20% off)

### Web — product listing
```bash
curl -sk "https://titan.test/api/products/all?limit=5" -H "Accept: application/json"
```
**Result:**
```
id=1  double-chocolate-fudge            price=250 sale_price=200
```

### Web — single product
```bash
curl -sk "https://titan.test/api/products/double-chocolate-fudge" -H "Accept: application/json"
```
**Result:**
```json
{"price":250,"sale_price":200}
```
✅ `250 × 0.8 = 200`.

### Mobile — product listing
```bash
curl -sk "https://titan.test/api/mobile/products/all?limit=5" -H "Accept: application/json"
```
**Result:**
```
Double Chocolate Fudge          price=250 sale_price=200
Raspberry Cheesecake            price=360 sale_price=288
Red Velvet Cake                 price=250 sale_price=200
Lotus Chocolate Hazelnut Crunch price=430 sale_price=344
Kinder Molten Cake (20 cm)      price=440 sale_price=352
```

### Mobile — single product
```bash
curl -sk "https://titan.test/api/mobile/products/1" -H "Accept: application/json"
```
**Result:**
```json
{"price":250,"sale_price":200}
```
✅ Matches web result.

### Web — cart calculate
```bash
curl -sk "https://titan.test/api/cart/calculate" \
  -X POST -H "Accept: application/json" -H "Content-Type: application/json" \
  -d '{"items":[{"product_id":1,"quantity":2}]}'
```
**Result:**
```json
{"status":200,"message":"Calculated successfully","data":{"subtotal":400,"shipping_fees":30,"total":430, ...}}
```
✅ `subtotal` = `400` = `200 × 2`.

### Mobile — add to cart (JWT required)
```bash
TOKEN="<jwt for an existing user>"
curl -sk "https://titan.test/api/mobile/cart/" \
  -X POST -H "Accept: application/json" -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"product_id":1,"quantity":3}'
```
**Result:**
```json
{"status":200,"message":"Create Item Done","data":{"id":74,"quantity":3,"product":{"id":1,"price":200,"is_Flash_sale":true, ...}}}
```
✅ `price: 200`, `is_Flash_sale: true`.

### Mobile — cart calculate (JWT required)
```bash
curl -sk "https://titan.test/api/mobile/cart/calculate" \
  -X POST -H "Accept: application/json" -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"area_id":1}'
```
**Result:**
```json
{"status":200,"message":"Calculated successfully","data":{"subtotal":600,"shipping_fees":null,"total":600, ...}}
```
✅ `subtotal` = `600` = `200 × 3`.

### Cleanup performed after testing
- Deleted the test cart item: `DELETE /api/mobile/cart/74`
- Deleted the temporary flash sale record directly — table confirmed back to `count: 0`
- Removed all temporary PHP scripts used for DB inspection/seeding
- Restored `.env` back to its original state

**Verdict: PASS** (web + mobile, product + cart) — but only after manually adding a temporary flash sale for the test. Under normal conditions this database has no flash sale to exercise the price logic.

---

## Summary

| Project | Flash sale in DB? | Web product | Mobile product | Web cart | Mobile cart | Verdict |
|---|---|---|---|---|---|---|
| Ninecrimes | ✅ pre-existing | ✅ | not tested | ✅ | not tested | **PASS** |
| SmartLight | ✅ pre-existing | ✅ | not tested | ✅ | not tested | **PASS** |
| SaleSucre | ❌ none — added temporarily for this test, then removed | ✅ | ✅ | ✅ | ✅ | **PASS** |

### yossef-ashraf-MD · 2026-07-28T09:10:53Z
@john0132 
In FlashSaleService.php I applied all 5 review comments from comments.md:

1. Merged validateGeneral() and validateSpecific() into one validateConflicts()
They were near-duplicates — both checked for a conflict against a general sale, then looped over overlapping specific sales checking a conflict. Now it's a single function that branches on $isGeneral only where the logic genuinely differs.

2. Renamed the confusing identifiers

expandToProductIds() → productIdsFor(), with a docblock explaining it resolves (products + categories) into a set of product IDs.
$ourSet / $specificSet / $otherSet → $ourProductIds / $otherProductIds (self-describing names).
3. Renamed $salesArr
→ $activeFlashSales (and $applicableArr/$excludedArr → $applicableProductIds/$excludedProductIds for consistency with the same naming style).

4. Removed appliesTo() and hasOwnSalePrice() as separate functions
Each had exactly one caller, so I folded them directly into applicableSale().

5. Direct result of #4: shortened the debug call chain
Was: price → applicableSale → appliesTo → hasOwnSalePrice → resolveVariation (5 levels)
Now: price → applicableSale → resolveVariation (3 levels)

One extra thing I did on my own (not explicitly in the comments): noticed the merged validateConflicts() was recomputing $ourExcludedProductIds inside the loop every iteration even though it never changes — hoisted it outside the loop so it's computed once.

Verified all of it against real DB data (price calculation, activeFlashSale(), validateConflicts() in both directions, and the exact issue #234 scenario) — everything behaves identically to before; only the internal organization changed, not the behavior.
