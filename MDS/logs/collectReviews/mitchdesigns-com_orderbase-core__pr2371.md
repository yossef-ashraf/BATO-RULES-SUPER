# mitchdesigns-com/orderbase-core #2371 — Add null checks for delivery address relationships in CheckoutTrait

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/2371
- **اتعمل:** 2026-06-02T09:17:03Z · **آخر تحديث:** 2026-06-02T09:27:27Z
- **الكومنتات:** 0 ملخّص مراجعة، 1 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات على الكود

### `app/Http/Traits/CheckoutTrait.php`:76 — qodo-code-review[bot] · 2026-06-02T09:21:13Z
```diff
@@ -70,10 +70,10 @@ public function mirrorAddressData($order, $deliveryAddress)
         OrderAddress::create([
             'order_id' => $order->id,
             'delivery_type' => $deliveryAddress->delivery_type,
-            'country' => $deliveryAddress->Country?->name,
-            'city' => $deliveryAddress->City?->name,
-            'area' => $deliveryAddress->Area?->name,
-            'district' => $deliveryAddress->District?->name,
+            'country' => isset($deliveryAddress->Country) ? $deliveryAddress->Country?->name : null,
+            'city' => isset($deliveryAddress->City) ? $deliveryAddress->City?->name : null,
+            'area' => isset($deliveryAddress->Area) ? $deliveryAddress->Area?->name : null,
+            'district' => isset($deliveryAddress->District) ? $deliveryAddress->District?->name : null,
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

1\. Isset skips lazy loading <code>🐞 Bug</code> <code>≡ Correctness</code>

<pre>
CheckoutTrait::mirrorAddressData now uses <b><i>isset($deliveryAddress-&gt;Country/City/Area/District)</i></b>
before reading relationship names, which prevents lazy-loading those relations and persists
<b><i>country/city/area/district</i></b> as null when the Address was fetched without eager-loaded relations.
This occurs on the checkout path that uses AddressQueries::getAddressById() (no <b><i>with()</i></b>), so orders
can lose mirrored location names.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
### Issue description
`mirrorAddressData()` conditionally reads relationship properties via `isset(...) ? $deliveryAddress->Relation?->name : null`. When the `Address` instance is returned without eager-loaded relations (common in the `address_id` checkout path), these `isset()` checks can evaluate false and skip loading the relation, resulting in `OrderAddress.country/city/area/district` being stored as `null`.

### Issue Context
- `AddressQueries::getAddressById()` returns an Address without loading `DEFAULT_RELATIONS`, yet `mirrorAddressData()` is called with that instance during checkout.
- The `Address` model defines `Country/City/Area/District` relationships that are otherwise accessed via property access (lazy-loading).

### Fix Focus Areas
- app/Http/Traits/CheckoutTrait.php[70-83]
- app/Services/Queries/AddressQueries.php[74-79]
- app/Services/Implementation/Mobile/OrderServiceImplementation.php[176-218]

### Recommended fix
Choose one (either is fine):
1) In `mirrorAddressData()`, remove the `isset(...) ? ... : null` wrappers and keep the original nullsafe access (`$deliveryAddress->Country?->name`, etc.).
2) Keep the ternary but explicitly ensure relations are loaded before reading:
   - `$deliveryAddress->loadMissing(['Country','City','Area','District']);`
   - then read `$deliveryAddress->Country?->name` etc.
3) Alternatively (or additionally), update `AddressQueries::getAddressById()` to eager-load the same relations used elsewhere (`->with(['Country','City','Area.branches','District.branch'])`).
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/2371#discussion_r3340076131</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-06-02T09:17:15Z
<h3>Review Summary by Qodo</h3>

Add null checks for delivery address relationships in CheckoutTrait

<code>🐞 Bug fix</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>Walkthroughs</h3>

<details open>
<summary>Description</summary>

<br/>

<pre>
• Add explicit null checks for delivery address relationships
• Prevent potential null errors when accessing Country, City, Area, District
• Ensures OrderAddress creation handles missing relationships gracefully
</pre>
</details>

<details>
<summary>Diagram</summary>

<br/>

```mermaid
flowchart LR
  A["mirrorAddressData method"] -- "checks isset before accessing" --> B["Country relationship"]
  A -- "checks isset before accessing" --> C["City relationship"]
  A -- "checks isset before accessing" --> D["Area relationship"]
  A -- "checks isset before accessing" --> E["District relationship"]
  B --> F["OrderAddress creation"]
  C --> F
  D --> F
  E --> F

```

</details>




<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>File Changes</h3>

<details>
<summary>1. app/Http/Traits/CheckoutTrait.php
 <code>🐞 Bug fix</code> <code> +4/-4 </code>  </summary>  

<br/>

>Add explicit null checks for address relationships
><pre>
>• Replace nullable operator chaining with explicit isset() checks for relationship properties
>• Add isset() checks before accessing Country, City, Area, and District relationships
>• Ensures null values are explicitly returned when relationships don&#x27;t exist
>• Prevents potential null pointer exceptions during OrderAddress creation
></pre>
>
><a href="https://github.com/mitchdesigns-com/Titan-new/pull/2371/files#diff-4098a8aed64997007ab0e8cce2b756e8fe6f08b57332033db8243c03b43f7067"> app/Http/Traits/CheckoutTrait.php
 </a>
<hr/>

</details>


<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### qodo-code-review[bot] · 2026-06-02T09:17:17Z
<h3>Code Review by Qodo</h3>

<code>🐞 Bugs (1)</code>  <code>📘 Rule violations (0)</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

<details>
<summary>  1.  isset skips lazy loading <code>🐞 Bug</code> <code>≡ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>CheckoutTrait::mirrorAddressData now uses <b><i>isset($deliveryAddress-&gt;Country/City/Area/District)</i></b>
>before reading relationship names, which prevents lazy-loading those relations and persists
><b><i>country/city/area/district</i></b> as null when the Address was fetched without eager-loaded relations.
>This occurs on the checkout path that uses AddressQueries::getAddressById() (no <b><i>with()</i></b>), so orders
>can lose mirrored location names.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[app/Http/Traits/CheckoutTrait.php[R73-76]](https://github.com/mitchdesigns-com/Titan-new/pull/2371/files#diff-4098a8aed64997007ab0e8cce2b756e8fe6f08b57332033db8243c03b43f7067R73-R76)</code>
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
><b><i>mirrorAddressData()</i></b> now gates relationship reads behind <b><i>isset()</i></b>, while the checkout path that
>supplies <b><i>$deliveryAddress</i></b> via <b><i>getAddressById()</i></b> does not eager-load any relations, so mirroring
>relies on relationship property access (lazy-loading) to populate these names. The Address model
>does define these relationships, and the order creation flow calls <b><i>mirrorAddressData()</i></b> right after
>fetching the address in that non-eager-loaded path.
></pre>
>
> <code>[app/Http/Traits/CheckoutTrait.php[65-83]](https://github.com/mitchdesigns-com/Titan-new/blob/1ef7b3a236d55069c2353dc3da2c3b0e87c88a30/app/Http/Traits/CheckoutTrait.php/#L65-L83)</code>
> <code>[app/Services/Queries/AddressQueries.php[74-79]](https://github.com/mitchdesigns-com/Titan-new/blob/1ef7b3a236d55069c2353dc3da2c3b0e87c88a30/app/Services/Queries/AddressQueries.php/#L74-L79)</code>
> <code>[app/Services/Implementation/Mobile/OrderServiceImplementation.php[176-218]](https://github.com/mitchdesigns-com/Titan-new/blob/1ef7b3a236d55069c2353dc3da2c3b0e87c88a30/app/Services/Implementation/Mobile/OrderServiceImplementation.php/#L176-L218)</code>
> <code>[app/Models/Address.php[20-34]](https://github.com/mitchdesigns-com/Titan-new/blob/1ef7b3a236d55069c2353dc3da2c3b0e87c88a30/app/Models/Address.php/#L20-L34)</code>
> <code>[app/Services/Implementation/GetOrderServiceImplementation.php[238-253]](https://github.com/mitchdesigns-com/Titan-new/blob/1ef7b3a236d55069c2353dc3da2c3b0e87c88a30/app/Services/Implementation/GetOrderServiceImplementation.php/#L238-L253)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>`mirrorAddressData()` conditionally reads relationship properties via `isset(...) ? $deliveryAddress->Relation?->name : null`. When the `Address` instance is returned without eager-loaded relations (common in the `address_id` checkout path), these `isset()` checks can evaluate false and skip loading the relation, resulting in `OrderAddress.country/city/area/district` being stored as `null`.
>
>### Issue Context
>- `AddressQueries::getAddressById()` returns an Address without loading `DEFAULT_RELATIONS`, yet `mirrorAddressData()` is called with that instance during checkout.
>- The `Address` model defines `Country/City/Area/District` relationships that are otherwise accessed via property access (lazy-loading).
>
>### Fix Focus Areas
>- app/Http/Traits/CheckoutTrait.php[70-83]
>- app/Services/Queries/AddressQueries.php[74-79]
>- app/Services/Implementation/Mobile/OrderServiceImplementation.php[176-218]
>
>### Recommended fix
>Choose one (either is fine):
>1) In `mirrorAddressData()`, remove the `isset(...) ? ... : null` wrappers and keep the original nullsafe access (`$deliveryAddress->Country?->name`, etc.).
>2) Keep the ternary but explicitly ensure relations are loaded before reading:
>   - `$deliveryAddress->loadMissing(['Country','City','Area','District']);`
>   - then read `$deliveryAddress->Country?->name` etc.
>3) Alternatively (or additionally), update `AddressQueries::getAddressById()` to eager-load the same relations used elsewhere (`->with(['Country','City','Area.branches','District.branch'])`).
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<!-- https://github.com/mitchdesigns-com/Titan-new/commit/1ef7b3a236d55069c2353dc3da2c3b0e87c88a30 -->

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>
