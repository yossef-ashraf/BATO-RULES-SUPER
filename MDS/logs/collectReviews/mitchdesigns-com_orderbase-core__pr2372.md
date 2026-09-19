# mitchdesigns-com/orderbase-core #2372 — Refactor flash sale price calculation and update users table

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/2372
- **اتعمل:** 2026-06-02T14:33:04Z · **آخر تحديث:** 2026-06-02T15:08:14Z
- **الكومنتات:** 0 ملخّص مراجعة، 1 على الكود، 3 في المحادثة
- **المراجعين:** qodo-code-review[bot], yossef-ashraf-MD

---

## كومنتات على الكود

### `app/Services/Implementation/GetOrderServiceImplementation.php`:146 — qodo-code-review[bot] · 2026-06-02T14:39:20Z
```diff
@@ -141,7 +142,8 @@ public function placeOrder($orderData)
                         $variation = $this->productQueries->getVariationById($item['variation_id']);
                     }
 
-                    $price = !empty($variation) ? $variation->sale_price ?? $variation->regular_price : $product->sale_price ?? $product->price;
+                    $flashSalePrice = self::getFlashSalePrice($product, $variation?->id);
+                    $price = $flashSalePrice ?? (!empty($variation) ? $variation->sale_price ?? $variation->regular_price : $product->sale_price ?? $product->price);
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

1\. Flash sale price increases <code>🐞 Bug</code> <code>≡ Correctness</code>

<pre>
Item pricing now prefers <b><i>getFlashSalePrice()</i></b> over existing variation/product <b><i>sale_price</i></b>, but
<b><i>getFlashSalePrice()</i></b> computes discounts from regular price and does not consider <b><i>sale_price</i></b>
unless the flash sale is configured as excluded. This can produce a flash-sale price higher than the
existing sale price and overcharge customers when sale items are included in flash sales.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

````
## Issue description
Order item pricing now uses `getFlashSalePrice()` as the first-choice price. Since `getFlashSalePrice()` can be derived from regular price (and doesn’t always account for an existing `sale_price`), the chosen flash-sale price can be higher than the normal sale price.

## Issue Context
This affects both web and mobile order creation, because both now compute `$flashSalePrice` and then use it via `??` before the sale-price fallback.

## Fix Focus Areas
- app/Services/Implementation/GetOrderServiceImplementation.php[145-146]
- app/Services/Implementation/Mobile/OrderServiceImplementation.php[132-133]
- app/Http/Traits/FlashSalePriceTrait.php[30-76]

## Suggested fix
1) Compute the normal “best price” first (variation sale/regular OR product sale/price), then if a flash price exists, choose the lower of the two:

```php
$basePrice = !empty($variation)
    ? ($variation->sale_price ?? $variation->regular_price)
    : ($product->sale_price ?? $product->price);

$flashSalePrice = self::getFlashSalePrice($product, $variation?->id);
$price = $flashSalePrice !== null ? min($flashSalePrice, $basePrice) : $basePrice;
```

2) (Optional but safer) Update `FlashSalePriceTrait::getFlashSalePrice()` so when flash sales include sale items it discounts the *effective* current selling price (sale_price if set) or at least never returns a value greater than the current selling price.
````

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/2372#discussion_r3342058487</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-06-02T14:33:21Z
<h3>Review Summary by Qodo</h3>

Refactor flash sale price calculation to item level

<code>🐞 Bug fix</code> <code>✨ Enhancement</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>Walkthroughs</h3>

<details open>
<summary>Description</summary>

<br/>

<pre>
• Move flash sale price calculation to item level instead of order level
• Apply flash sale price before falling back to variation or product sale price
• Add FlashSalePriceTrait import to both order service implementations
• Remove redundant applyFlashSale call from order processing pipeline
• Make phone column nullable in users table migration
</pre>
</details>

<details>
<summary>Diagram</summary>

<br/>

```mermaid
flowchart LR
  A["Order Item Processing"] --> B["Get Flash Sale Price"]
  B --> C["Apply Flash Sale Price"]
  C --> D["Fallback to Variation/Product Price"]
  D --> E["Calculate Item Total"]
  F["Remove Order-Level Flash Sale"] --> G["Simplified Order Pipeline"]
  H["Make Phone Nullable"] --> I["Users Table Migration"]

```

</details>




<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>File Changes</h3>

<details>
<summary>1. app/Services/Implementation/GetOrderServiceImplementation.php
 <code>🐞 Bug fix</code> <code> +5/-4 </code>  </summary>  

<br/>

>Refactor flash sale price to item level
><pre>
>• Add FlashSalePriceTrait import for flash sale price calculation
>• Reorder trait usage for consistency (ActivityTrait, CheckoutTrait, FlashSalePriceTrait,
>  ParseUserAgentTrait)
>• Move flash sale price calculation to item level using getFlashSalePrice method
>• Apply flash sale price before falling back to variation or product sale price
>• Remove redundant applyFlashSale call from order processing pipeline
>• Simplify order processing comment to reflect removed flash sale handling
></pre>
>
><a href="https://github.com/mitchdesigns-com/Titan-new/pull/2372/files#diff-b29e8f48a3145f93ffa16ff790316be5b237f5d5214f448df685e8c309ede926"> app/Services/Implementation/GetOrderServiceImplementation.php
 </a>
<hr/>

</details>

<details>
<summary>2. app/Services/Implementation/Mobile/OrderServiceImplementation.php
 <code>🐞 Bug fix</code> <code> +4/-2 </code>  </summary>  

<br/>

>Refactor flash sale price to item level
><pre>
>• Add FlashSalePriceTrait import for flash sale price calculation
>• Reorder trait usage for consistency (ActivityTrait, CheckoutTrait, FlashSalePriceTrait,
>  ParseUserAgentTrait, StockTrait)
>• Move flash sale price calculation to item level using getFlashSalePrice method
>• Apply flash sale price before falling back to variation or product sale price
></pre>
>
><a href="https://github.com/mitchdesigns-com/Titan-new/pull/2372/files#diff-290657d004ab4b9d1a446b26d90aa02e932640e1fb0019c49377c52b0c23e02b"> app/Services/Implementation/Mobile/OrderServiceImplementation.php
 </a>
<hr/>

</details>

<details>
<summary>3. database/migrations/2026_06_02_130404_make_phone_nullable_in_users_table.php
 <code>⚙️ Configuration changes</code> <code> +24/-0 </code>  </summary>  

<br/>

>Make phone column nullable in users
><pre>
>• Create new migration to make phone column nullable in users table
>• Add up method to change phone column to nullable
>• Add down method to revert phone column to non-nullable
></pre>
>
><a href="https://github.com/mitchdesigns-com/Titan-new/pull/2372/files#diff-fc5a300b92c1b5878533f24482ad6492771cc4fa3fdb78d0cd1079096946b3bd"> database/migrations/2026_06_02_130404_make_phone_nullable_in_users_table.php
 </a>
<hr/>

</details>


<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<pre><b>ⓘ You are approaching your monthly quota for Qodo.</b> <a href="https://www.qodo.ai/pricing">Upgrade your plan</a></pre><!--qodo-trial-banner-->

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### qodo-code-review[bot] · 2026-06-02T14:33:23Z
<h3>Code Review by Qodo</h3>

<code>🐞 Bugs (4)</code>  <code>📘 Rule violations (0)</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

<details>
<summary>  1.  Flash sale price increases <code>🐞 Bug</code> <code>≡ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>Item pricing now prefers <b><i>getFlashSalePrice()</i></b> over existing variation/product <b><i>sale_price</i></b>, but
><b><i>getFlashSalePrice()</i></b> computes discounts from regular price and does not consider <b><i>sale_price</i></b>
>unless the flash sale is configured as excluded. This can produce a flash-sale price higher than the
>existing sale price and overcharge customers when sale items are included in flash sales.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[app/Services/Implementation/GetOrderServiceImplementation.php[R145-146]](https://github.com/mitchdesigns-com/Titan-new/pull/2372/files#diff-b29e8f48a3145f93ffa16ff790316be5b237f5d5214f448df685e8c309ede926R145-R146)</code>
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
>The PR change makes flash sale price take precedence over <b><i>sale_price</i></b>, and the flash-sale helper
>computes discounts from regular price/price without factoring in <b><i>sale_price</i></b> unless exclusion is
>enabled—so flash-sale computations can exceed the existing sale price.
></pre>
>
> <code>[app/Services/Implementation/GetOrderServiceImplementation.php[135-156]](https://github.com/mitchdesigns-com/Titan-new/blob/583ceef0e71f2bfd7d6246748e9b7e934dcd97ce/app/Services/Implementation/GetOrderServiceImplementation.php/#L135-L156)</code>
> <code>[app/Services/Implementation/Mobile/OrderServiceImplementation.php[122-141]](https://github.com/mitchdesigns-com/Titan-new/blob/583ceef0e71f2bfd7d6246748e9b7e934dcd97ce/app/Services/Implementation/Mobile/OrderServiceImplementation.php/#L122-L141)</code>
> <code>[app/Http/Traits/FlashSalePriceTrait.php[30-40]](https://github.com/mitchdesigns-com/Titan-new/blob/583ceef0e71f2bfd7d6246748e9b7e934dcd97ce/app/Http/Traits/FlashSalePriceTrait.php/#L30-L40)</code>
> <code>[app/Http/Traits/FlashSalePriceTrait.php[42-74]](https://github.com/mitchdesigns-com/Titan-new/blob/583ceef0e71f2bfd7d6246748e9b7e934dcd97ce/app/Http/Traits/FlashSalePriceTrait.php/#L42-L74)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>````
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>Order item pricing now uses `getFlashSalePrice()` as the first-choice price. Since `getFlashSalePrice()` can be derived from regular price (and doesn’t always account for an existing `sale_price`), the chosen flash-sale price can be higher than the normal sale price.
>
>## Issue Context
>This affects both web and mobile order creation, because both now compute `$flashSalePrice` and then use it via `??` before the sale-price fallback.
>
>## Fix Focus Areas
>- app/Services/Implementation/GetOrderServiceImplementation.php[145-146]
>- app/Services/Implementation/Mobile/OrderServiceImplementation.php[132-133]
>- app/Http/Traits/FlashSalePriceTrait.php[30-76]
>
>## Suggested fix
>1) Compute the normal “best price” first (variation sale/regular OR product sale/price), then if a flash price exists, choose the lower of the two:
>
>```php
>$basePrice = !empty($variation)
>    ? ($variation->sale_price ?? $variation->regular_price)
>    : ($product->sale_price ?? $product->price);
>
>$flashSalePrice = self::getFlashSalePrice($product, $variation?->id);
>$price = $flashSalePrice !== null ? min($flashSalePrice, $basePrice) : $basePrice;
>```
>
>2) (Optional but safer) Update `FlashSalePriceTrait::getFlashSalePrice()` so when flash sales include sale items it discounts the *effective* current selling price (sale_price if set) or at least never returns a value greater than the current selling price.
>````
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/review-recommended.png" height="20" alt="Remediation recommended">

<details>
<summary>  2.  N+1 flash sale queries <code>🐞 Bug</code> <code>➹ Performance</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
><b><i>placeOrder()</i></b> now calls <b><i>getFlashSalePrice()</i></b> inside the items loop; <b><i>getFlashSalePrice()</i></b> queries
>the active flash sale each call, multiplying DB work by item count and slowing checkout. This can
>noticeably increase order placement latency for multi-item carts.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[app/Services/Implementation/Mobile/OrderServiceImplementation.php[R132-133]](https://github.com/mitchdesigns-com/Titan-new/pull/2372/files#diff-290657d004ab4b9d1a446b26d90aa02e932640e1fb0019c49377c52b0c23e02bR132-R133)</code>
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
><b><i>getFlashSalePrice()</i></b> calls <b><i>getActiveFlashSale()</i></b> at the start, and <b><i>getActiveFlashSale()</i></b> performs
>a <b><i>FlashSale::where(...)-&gt;with(...)-&gt;first()</i></b> query. Since order services call <b><i>getFlashSalePrice()</i></b>
>inside per-item loops, that query repeats per item.
></pre>
>
> <code>[app/Http/Traits/FlashSalePriceTrait.php[10-16]](https://github.com/mitchdesigns-com/Titan-new/blob/583ceef0e71f2bfd7d6246748e9b7e934dcd97ce/app/Http/Traits/FlashSalePriceTrait.php/#L10-L16)</code>
> <code>[app/Http/Traits/FlashSalePriceTrait.php[79-88]](https://github.com/mitchdesigns-com/Titan-new/blob/583ceef0e71f2bfd7d6246748e9b7e934dcd97ce/app/Http/Traits/FlashSalePriceTrait.php/#L79-L88)</code>
> <code>[app/Services/Implementation/GetOrderServiceImplementation.php[132-148]](https://github.com/mitchdesigns-com/Titan-new/blob/583ceef0e71f2bfd7d6246748e9b7e934dcd97ce/app/Services/Implementation/GetOrderServiceImplementation.php/#L132-L148)</code>
> <code>[app/Services/Implementation/Mobile/OrderServiceImplementation.php[95-144]](https://github.com/mitchdesigns-com/Titan-new/blob/583ceef0e71f2bfd7d6246748e9b7e934dcd97ce/app/Services/Implementation/Mobile/OrderServiceImplementation.php/#L95-L144)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>Order placement now calls `FlashSalePriceTrait::getFlashSalePrice()` per item. That method calls `getActiveFlashSale()` internally, which executes a database query; doing this per item creates an N+1 query pattern during checkout.
>
>## Issue Context
>The same pattern exists in both order service implementations.
>
>## Fix Focus Areas
>- app/Services/Implementation/GetOrderServiceImplementation.php[145-146]
>- app/Services/Implementation/Mobile/OrderServiceImplementation.php[132-133]
>- app/Http/Traits/FlashSalePriceTrait.php[10-16]
>- app/Http/Traits/FlashSalePriceTrait.php[79-88]
>
>## Suggested fix
>Implement request-scope caching for the active flash sale so multiple calls in the same request reuse the same model instance, e.g.:
>- Add a `private static ?FlashSale $cachedActiveFlashSale = null;`
>- In `getActiveFlashSale()`, return the cached value when set.
>
>Alternative: fetch `$flashSale = FlashSalePriceTrait::getActiveFlashSale()` once before the items loop and pass it to a new helper that computes item flash price without re-querying.
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  3.  Flash discount not recorded <code>🐞 Bug</code> <code>≡ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
><b><i>GetOrderServiceImplementation</i></b> no longer calls <b><i>applyFlashSale()</i></b>, which previously updated
><b><i>orders.applied_discount</i></b> (and could adjust shipping for flash-sale free-shipping). As a result,
>flash-sale discounts become implicit in item totals and will not be reflected in discount reporting
>that sums <b><i>applied_discount</i></b>.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[app/Services/Implementation/GetOrderServiceImplementation.php[R276-280]](https://github.com/mitchdesigns-com/Titan-new/pull/2372/files#diff-b29e8f48a3145f93ffa16ff790316be5b237f5d5214f448df685e8c309ede926R276-R280)</code>
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
>The removed pipeline step previously updated <b><i>applied_discount</i></b>; reporting code sums
><b><i>applied_discount</i></b>, so flash-sale discounts will no longer be included after removal.
></pre>
>
> <code>[app/Http/Traits/CheckoutTrait.php[146-191]](https://github.com/mitchdesigns-com/Titan-new/blob/583ceef0e71f2bfd7d6246748e9b7e934dcd97ce/app/Http/Traits/CheckoutTrait.php/#L146-L191)</code>
> <code>[app/Report/Order/OrdersRevenueReport.php[96-100]](https://github.com/mitchdesigns-com/Titan-new/blob/583ceef0e71f2bfd7d6246748e9b7e934dcd97ce/app/Report/Order/OrdersRevenueReport.php/#L96-L100)</code>
> <code>[app/Services/Implementation/GetOrderServiceImplementation.php[271-283]](https://github.com/mitchdesigns-com/Titan-new/blob/583ceef0e71f2bfd7d6246748e9b7e934dcd97ce/app/Services/Implementation/GetOrderServiceImplementation.php/#L271-L283)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>The flash sale step was removed from the order pipeline, but downstream code uses `orders.applied_discount` for reporting/serialization. With flash sale now applied at item price level, the discount amount is no longer persisted in `applied_discount`.
>
>## Issue Context
>Previously, `CheckoutTrait::applyFlashSale()` updated `total_amount`, `applied_discount`, and `shipping_fees`.
>
>## Fix Focus Areas
>- app/Services/Implementation/GetOrderServiceImplementation.php[275-283]
>- app/Http/Traits/CheckoutTrait.php[146-191]
>- app/Report/Order/OrdersRevenueReport.php[96-100]
>
>## Suggested fix
>After calculating item prices, compute and persist the flash-sale discount explicitly, e.g.:
>- For each item, compute `basePrice` (existing sale/regular logic) and `finalPrice` (after flash sale), then sum `(basePrice - finalPrice) * quantity` into `$flashDiscount`.
>- Update the order with `applied_discount = (int)($order->applied_discount + $flashDiscount)` (or store separately if you need coupon vs flash breakdown).
>- If free-shipping flash sales exist in your data model, handle shipping adjustment explicitly (since `applyFlashSale()` previously did).
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  4.  Redundant phone migration <code>🐞 Bug</code> <code>☼ Reliability</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>The new migration changes <b><i>users.phone</i></b> to nullable, but the base <b><i>create_users_table</i></b> migration
>already defines <b><i>phone</i></b> as nullable, so the change is redundant. The rollback makes <b><i>phone</i></b> NOT NULL
>without backfilling, which can fail if any rows contain NULL phones.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[database/migrations/2026_06_02_130404_make_phone_nullable_in_users_table.php[R11-22]](https://github.com/mitchdesigns-com/Titan-new/pull/2372/files#diff-fc5a300b92c1b5878533f24482ad6492771cc4fa3fdb78d0cd1079096946b3bdR11-R22)</code>
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
>The repository’s initial users migration already sets <b><i>phone</i></b> to nullable, so the new migration does
>not change schema in this codebase, while the rollback introduces a stricter constraint that can
>fail with existing NULL data.
></pre>
>
> <code>[database/migrations/0001_01_01_000000_create_users_table.php[14-26]](https://github.com/mitchdesigns-com/Titan-new/blob/583ceef0e71f2bfd7d6246748e9b7e934dcd97ce/database/migrations/0001_01_01_000000_create_users_table.php/#L14-L26)</code>
> <code>[database/migrations/2026_06_02_130404_make_phone_nullable_in_users_table.php[9-23]](https://github.com/mitchdesigns-com/Titan-new/blob/583ceef0e71f2bfd7d6246748e9b7e934dcd97ce/database/migrations/2026_06_02_130404_make_phone_nullable_in_users_table.php/#L9-L23)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>`users.phone` is already nullable in the initial users table migration, so this new migration is redundant. Additionally, `down()` forces NOT NULL and can fail if NULL phone values exist.
>
>## Issue Context
>This migration only makes sense if production schema differs from the repo’s base migration; otherwise it adds risk without effect.
>
>## Fix Focus Areas
>- database/migrations/2026_06_02_130404_make_phone_nullable_in_users_table.php[9-22]
>- database/migrations/0001_01_01_000000_create_users_table.php[14-26]
>
>## Suggested fix
>- If the column is already nullable everywhere you deploy, delete this migration.
>- If you must support older deployed schemas:
>  - Keep `up()` but make `down()` safe by backfilling NULLs before altering (or make `down()` a no-op).
>  - Add a comment explaining why this migration is needed given the base migration already uses `nullable()`.
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<!-- https://github.com/mitchdesigns-com/Titan-new/commit/583ceef0e71f2bfd7d6246748e9b7e934dcd97ce -->

<pre><b>ⓘ You are approaching your monthly quota for Qodo.</b> <a href="https://www.qodo.ai/pricing">Upgrade your plan</a></pre><!--qodo-trial-banner-->

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### yossef-ashraf-MD · 2026-06-02T14:34:36Z
<img width="1305" height="967" alt="image" src="https://github.com/user-attachments/assets/eb023d84-522e-4f79-bed1-4d4468370007" />
