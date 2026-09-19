# mitchdesigns-com/Ecral-be #966 — Fix/display included for standard package

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/966
- **اتعمل:** 2026-03-01T13:30:34Z · **آخر تحديث:** 2026-03-12T12:46:27Z
- **الكومنتات:** 0 ملخّص مراجعة، 1 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات على الكود

### `Modules/Booking/app/Http/Services/Site/RentalBookingService.php`:879 — qodo-code-review[bot] · 2026-03-01T13:33:53Z
```diff
@@ -865,12 +868,14 @@ public function getRentalClassOptions(int $rentalClassId, array $dateParams = []
                     'value' => 'basic_insurance',
                     'label' => __('Booking::RentalBooking.insurance_options.basic_insurance'),
                     'price' => (float) $rentalClass->basic_insurance,
+                    'is_included' => (float) $rentalClass->basic_insurance == 0,
                     'description' => $rentalClassTranslation?->basic_insurance_description
                 ],
                 [
                     'value' => 'full_coverage',
                     'label' => __('Booking::RentalBooking.insurance_options.full_coverage'),
                     'price' => (float) $rentalClass->full_coverage,
+                    'is_included' => (float) $rentalClass->full_coverage == 0,
                     'description' => $rentalClassTranslation?->full_coverage_description
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2025/12/v2-action-required.svg" height="20" alt="Action required">

1\. Nullable insurance marked included <code>🐞 Bug</code> <code>✓ Correctness</code>

<pre>
Insurance columns are nullable; <b><i>(float) null</i></b> becomes <b><i>0.0</i></b>, so the new <b><i>is_included</i></b> flag can
incorrectly mark insurance as included when it is actually unset in the DB.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
### Issue description
`is_included` for insurance is computed after casting a nullable DB field to float. In PHP `(float) null` is `0.0`, so null insurance values become `is_included=true`.

### Issue Context
`rental_classes.basic_insurance` and `rental_classes.full_coverage` are nullable in the schema.

### Fix Focus Areas
- Modules/Booking/app/Http/Services/Site/RentalBookingService.php[866-881]
- Modules/Vehicles/database/migrations/2025_06_28_000009_create_rental_classes_table.php[11-16]

### Suggested approach
Option A (null = not configured):
- Read raw values first: `$basic = $rentalClass->basic_insurance;`
- Set `price` to `($basic === null ? null : (float)$basic)`
- Set `is_included` to `($basic !== null && round((float)$basic, 2) == 0.0)`

Option B (null = 0):
- Make the column non-null with default 0 (migration) and/or enforce in model casts, so `is_included` is not relying on null-to-zero casting semantics.
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/966#discussion_r2869054655</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-03-01T13:30:44Z
<h3>Review Summary by Qodo</h3>

Add is_included flag to mileage and insurance options

<code>✨ Enhancement</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>Walkthroughs</h3>

<details open>
<summary>Description</summary>

<br/>

<pre>
• Add <b><i>is_included</i></b> flag to mileage packages (standard, plus, open)
• Add <b><i>is_included</i></b> flag to insurance options (basic, full coverage)
• Set flag to true when price equals zero for complimentary options
• Enables frontend to distinguish included vs paid add-ons
</pre>
</details>

<details>
<summary>Diagram</summary>

<br/>

>
```mermaid
flowchart LR
  A["Mileage Packages<br/>standard, plus, open"] -->|"Add is_included<br/>when price == 0"| B["Enhanced Options<br/>with inclusion status"]
  C["Insurance Options<br/>basic, full coverage"] -->|"Add is_included<br/>when price == 0"| B
  B -->|"Frontend can<br/>distinguish"| D["Included vs Paid<br/>Add-ons"]
```



</details>




<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>File Changes</h3>

<details>
<summary>1. Modules/Booking/app/Http/Services/Site/RentalBookingService.php
 <code>✨ Enhancement</code> <code> +5/-0 </code>  </summary>  

<br/>

>Add is_included flags to rental options
><pre>
>• Add <b><i>is_included</i></b> field to standard_package mileage option (true when price is 0)
>• Add <b><i>is_included</i></b> field to plus_package mileage option (true when price is 0)
>• Add <b><i>is_included</i></b> field to open_package mileage option (true when price is 0)
>• Add <b><i>is_included</i></b> field to basic_insurance option (true when price is 0)
>• Add <b><i>is_included</i></b> field to full_coverage insurance option (true when price is 0)
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/966/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836d'> Modules/Booking/app/Http/Services/Site/RentalBookingService.php
 </a>
<hr/>

</details>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### qodo-code-review[bot] · 2026-03-01T13:30:45Z
<h3>Code Review by Qodo</h3>

<code>🐞 Bugs (2)</code>  <code>📘 Rule violations (0)</code>  <code>📎 Requirement gaps (0)</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

<details>
<summary>  1.  <s>Nullable insurance marked included</s> ☑ <code>🐞 Bug</code> <code>✓ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>Insurance columns are nullable; <b><i>(float) null</i></b> becomes <b><i>0.0</i></b>, so the new <b><i>is_included</i></b> flag can
>incorrectly mark insurance as included when it is actually unset in the DB.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Booking/app/Http/Services/Site/RentalBookingService.php[R870-879]](https://github.com/mitchdesigns-com/Ecral-be/pull/966/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR870-R879)</code>
>
>```diff
>                   'price' => (float) $rentalClass->basic_insurance,
>+                    'is_included' => (float) $rentalClass->basic_insurance == 0,
>                   'description' => $rentalClassTranslation?->basic_insurance_description
>               ],
>               [
>                   'value' => 'full_coverage',
>                   'label' => __('Booking::RentalBooking.insurance_options.full_coverage'),
>                   'price' => (float) $rentalClass->full_coverage,
>+                    'is_included' => (float) $rentalClass->full_coverage == 0,
>                   'description' => $rentalClassTranslation?->full_coverage_description
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>The schema allows null for insurance values, and the code casts to float before comparing to zero.
>If the DB value is null, <b><i>price</i></b> becomes 0.0 and <b><i>is_included</i></b> becomes true, which may misrepresent
>missing data as “included/free”.
></pre>
>
> <code>Rule Modules/Vehicles/database/migrations/2025_06_28_000009_create_rental_classes_table.php[11-16]: $table-&gt;float(&#x27;basic_insurance&#x27;)-&gt;nullable();
$table-&gt;float(&#x27;full_coverage&#x27;)-&gt;nullable();</code>
> <code>[Modules/Booking/app/Http/Services/Site/RentalBookingService.php[868-872]](https://github.com/mitchdesigns-com/Ecral-be/blob/7188f8183de392fc92de606e49b489cd76ef6f47/Modules/Booking/app/Http/Services/Site/RentalBookingService.php/#L868-L872)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>`is_included` for insurance is computed after casting a nullable DB field to float. In PHP `(float) null` is `0.0`, so null insurance values become `is_included=true`.
>### Issue Context
>`rental_classes.basic_insurance` and `rental_classes.full_coverage` are nullable in the schema.
>### Fix Focus Areas
>- Modules/Booking/app/Http/Services/Site/RentalBookingService.php[866-881]
>- Modules/Vehicles/database/migrations/2025_06_28_000009_create_rental_classes_table.php[11-16]
>### Suggested approach
>Option A (null = not configured):
>- Read raw values first: `$basic = $rentalClass-&amp;amp;gt;basic_insurance;`
>- Set `price` to `($basic === null ? null : (float)$basic)`
>- Set `is_included` to `($basic !== null &amp;amp;amp;&amp;amp;amp; round((float)$basic, 2) == 0.0)`
>Option B (null = 0):
>- Make the column non-null with default 0 (migration) and/or enforce in model casts, so `is_included` is not relying on null-to-zero casting semantics.
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/review-recommended.png" height="20" alt="Remediation recommended">

<details>
<summary>  2.  Admin options schema drift <code>🐞 Bug</code> <code>⛯ Reliability</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>Site <b><i>getRentalClassOptions</i></b> now returns <b><i>is_included</i></b>, but the Admin <b><i>getRentalClassOptions</i></b>
>endpoint returns mileage/insurance option objects without this field, creating inconsistent API
>shapes across environments.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Booking/app/Http/Services/Site/RentalBookingService.php[R836-840]](https://github.com/mitchdesigns-com/Ecral-be/pull/966/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR836-R840)</code>
>
>```diff
>                   'price' => $mileagePrices['standard_package'],
>+                    'is_included' => $mileagePrices['standard_package'] == 0,
>                   'extra_km_price' => $extraKmPrices['standard_package'],
>                   'available' => true
>               ],
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>The Site service includes <b><i>is_included</i></b> in option objects, while the Admin service constructs
>similar arrays but omits <b><i>is_included</i></b>. Any shared client/UI logic expecting the flag across both
>endpoints will behave inconsistently (and the admin UI may still be unable to show “Included”).
></pre>
>
> <code>[Modules/Booking/app/Http/Services/Site/RentalBookingService.php[831-847]](https://github.com/mitchdesigns-com/Ecral-be/blob/7188f8183de392fc92de606e49b489cd76ef6f47/Modules/Booking/app/Http/Services/Site/RentalBookingService.php/#L831-L847)</code>
> <code>[Modules/Booking/app/Http/Services/Admin/RentalBookingService.php[1040-1054]](https://github.com/mitchdesigns-com/Ecral-be/blob/7188f8183de392fc92de606e49b489cd76ef6f47/Modules/Booking/app/Http/Services/Admin/RentalBookingService.php/#L1040-L1054)</code>
> <code>[Modules/Booking/app/Http/Services/Admin/RentalBookingService.php[1069-1082]](https://github.com/mitchdesigns-com/Ecral-be/blob/7188f8183de392fc92de606e49b489cd76ef6f47/Modules/Booking/app/Http/Services/Admin/RentalBookingService.php/#L1069-L1082)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>Site options now include `is_included`, but Admin options do not. This creates schema drift between `/api/.../options` and `/admin/.../options` responses.
>### Issue Context
>Both endpoints return similar `mileage_options` / `insurance_options` arrays directly.
>### Fix Focus Areas
>- Modules/Booking/app/Http/Services/Site/RentalBookingService.php[831-881]
>- Modules/Booking/app/Http/Services/Admin/RentalBookingService.php[1040-1082]
>### Suggested approach
>- Add `is_included` fields to Admin `mileageOptions` and `insuranceOptions`.
>- Prefer extracting common option-building logic (shared private method/trait) to prevent future divergence.
>- Use the same semantics as the Site fix (pricing-found tracking + explicit null handling).
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">
<pre>ⓘ The new review experience is currently in Beta. <a href="https://docs.qodo.ai/qodo-documentation/code-review">Learn more</a></pre>
<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>
