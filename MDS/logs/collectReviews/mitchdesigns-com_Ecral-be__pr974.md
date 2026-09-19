# mitchdesigns-com/Ecral-be #974 — Add full coverage minimum days requirement and validations

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/974
- **اتعمل:** 2026-03-04T12:07:31Z · **آخر تحديث:** 2026-03-11T08:46:15Z
- **الكومنتات:** 0 ملخّص مراجعة، 2 على الكود، 3 في المحادثة
- **المراجعين:** qodo-code-review[bot], yossef-ashraf-MD

---

## كومنتات على الكود

### `Modules/Booking/app/Http/Services/Site/RentalBookingService.php`:871 — qodo-code-review[bot] · 2026-03-04T12:13:38Z
```diff
@@ -860,6 +860,12 @@ public function getRentalClassOptions(int $rentalClassId, array $dateParams = []
                 $mileageOptions[2]['unavailable_reason'] = __('Booking::RentalBooking.mileage_options.min_days_required', ['days' => $minDaysRequired]);
             }
 
+            $fullCoverageAvailable = true;
+            $fullCoverageMinDays = $rentalClass->full_coverage_min_days;
+            if ($fullCoverageMinDays && $rentalDays > 0 && $rentalDays < $fullCoverageMinDays) {
+                $fullCoverageAvailable = false;
+            }
+
             $insuranceOptions = [
                 [
                     'value' => 'basic_insurance',
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2025/12/v2-action-required.svg" height="20" alt="Action required">

1\. Admin options missing rule <code>🐞 Bug</code> <code>✓ Correctness</code>

<pre>
The Site getRentalClassOptions endpoint now applies full_coverage_min_days and returns
availability/unavailable_reason, but the Admin getRentalClassOptions endpoint still returns Full
Coverage without any availability/min-days gating. This creates inconsistent behavior and allows
admins to select Full Coverage for rentals that the site correctly marks unavailable.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
## Issue description
Admin `getRentalClassOptions` does not apply the new `full_coverage_min_days` rule, so admin booking flows can select Full Coverage even when the site correctly marks it unavailable.

## Issue Context
The site service now computes `$fullCoverageAvailable` using `full_coverage_min_days` and includes `available`, `min_days_required`, and `unavailable_reason` in the response. The admin service should mirror this behavior for consistency.

## Fix Focus Areas
- Modules/Booking/app/Http/Services/Admin/RentalBookingService.php[1017-1095]
- Modules/Booking/app/Http/Services/Site/RentalBookingService.php[863-888]
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/974#discussion_r2883468854</sub>

### `Modules/Booking/app/Http/Services/Site/RentalBookingService.php`:871 — qodo-code-review[bot] · 2026-03-04T12:13:38Z
```diff
@@ -860,6 +860,12 @@ public function getRentalClassOptions(int $rentalClassId, array $dateParams = []
                 $mileageOptions[2]['unavailable_reason'] = __('Booking::RentalBooking.mileage_options.min_days_required', ['days' => $minDaysRequired]);
             }
 
+            $fullCoverageAvailable = true;
+            $fullCoverageMinDays = $rentalClass->full_coverage_min_days;
+            if ($fullCoverageMinDays && $rentalDays > 0 && $rentalDays < $fullCoverageMinDays) {
+                $fullCoverageAvailable = false;
+            }
+
             $insuranceOptions = [
                 [
                     'value' => 'basic_insurance',
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2025/12/v2-action-required.svg" height="20" alt="Action required">

2\. Rule not enforced server-side <code>🐞 Bug</code> <code>⛨ Security</code>

<pre>
The new minimum-days rule is only reflected in the options response; booking create/calculate flows
still accept insurance_option=full_coverage and compute full-coverage fees without checking rental
duration. Clients can bypass the UI and create/calculate bookings that violate the minimum-days
policy.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
## Issue description
Backend currently allows `insurance_option=full_coverage` regardless of rental duration; the new `full_coverage_min_days` rule is only surfaced via the options endpoint and can be bypassed.

## Issue Context
- Site options endpoint now marks full coverage unavailable for short rentals.
- Booking create/calculate requests still allow `full_coverage` and pricing calculation applies the fee with no eligibility check.

## Fix Focus Areas
- Modules/Booking/app/Traits/HasPricingRentalCalculation.php[48-57]
- Modules/Booking/app/Traits/HasPricingRentalCalculation.php[336-349]
- Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php[34-70]
- Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCalculateTotalRequest.php[22-67]
- Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCreateRequest.php[18-55]
- Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCalculateTotalAmountRequest.php[16-48]
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/974#discussion_r2883468858</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-03-04T12:08:12Z
<pre>ⓘ You are approaching your monthly quota for Qodo. <a href="https://www.qodo.ai/pricing">Upgrade your plan</a></pre>

<h3>Review Summary by Qodo</h3>

Add full coverage minimum days requirement and validations

<code>✨ Enhancement</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>Walkthroughs</h3>

<details open>
<summary>Description</summary>

<br/>

<pre>
• Add <b><i>full_coverage_min_days</i></b> column to rental_classes table via migration
• Implement availability validation for full coverage based on rental duration
• Display unavailable_reason when full coverage doesn&#x27;t meet minimum days requirement
• Add localized error messages in English and Arabic for full coverage minimum days
</pre>
</details>

<details>
<summary>Diagram</summary>

<br/>

>
```mermaid
flowchart LR
  A["Migration: Add Column"] --> B["RentalClass Model"]
  B --> C["Validation Rules"]
  C --> D["API Resource"]
  D --> E["Booking Service Logic"]
  E --> F["Insurance Options"]
  F --> G["Localization Messages"]
```



</details>




<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>File Changes</h3>

<details>
<summary>1. database/migrations/2026_03_04_125101_add_full_coverage_min_days_to_rental_classes_table.php
 <code> Database migration </code> <code> +25/-0 </code>  </summary>  

<br/>

>Add full coverage minimum days migration
><pre>
>• Create new migration to add <b><i>full_coverage_min_days</i></b> column to <b><i>rental_classes</i></b> table
>• Set column as nullable with default value of 1
>• Include rollback logic to drop column on migration revert
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/974/files#diff-1ac1d7a1752152feeb3769f1e6a113cb1022395bdf747f48ba4df8f4316bba91'> database/migrations/2026_03_04_125101_add_full_coverage_min_days_to_rental_classes_table.php
 </a>
<hr/>

</details>

<details>
<summary>2. Modules/Vehicles/app/Models/RentalClass.php
 <code> Model enhancement </code> <code> +3/-1 </code>  </summary>  

<br/>

>Update RentalClass model with new field
><pre>
>• Add <b><i>full_coverage_min_days</i></b> to model&#x27;s <b><i>$fillable</i></b> array
>• Add integer casting for <b><i>full_coverage_min_days</i></b> in <b><i>$casts</i></b> array
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/974/files#diff-d239dc1f976852fb23cd3e4965a20d92ad2e099bfd2d589362dc1ff7fd5f70f9'> Modules/Vehicles/app/Models/RentalClass.php
 </a>
<hr/>

</details>

<details>
<summary>3. Modules/Vehicles/app/Http/Requests/RentalClass/Admin/RentalClassCreateRequest.php
 <code> Validation rules </code> <code> +1/-0 </code>  </summary>  

<br/>

>Add validation for full coverage minimum days
><pre>
>• Add validation rule for <b><i>full_coverage_min_days</i></b> field
>• Rule: nullable, integer type, minimum value of 1
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/974/files#diff-87a9f5b4b742da24267ec22bd6a1437f9bb79b03395bdb1d649ba44bc654f5ac'> Modules/Vehicles/app/Http/Requests/RentalClass/Admin/RentalClassCreateRequest.php
 </a>
<hr/>

</details>

<details><summary><ins><strong>View more (5)</strong></ins></summary><br/>
<details>
<summary>4. Modules/Vehicles/app/Http/Requests/RentalClass/Admin/RentalClassUpdateRequest.php
 <code> Validation rules </code> <code> +1/-0 </code>  </summary>  

<br/>

>Add validation for full coverage minimum days
><pre>
>• Add validation rule for <b><i>full_coverage_min_days</i></b> field
>• Rule: nullable, integer type, minimum value of 1
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/974/files#diff-10df5cc450faf0dc655d9e6e7de40beb8c2983f1978c912872ee5fc4d5326794'> Modules/Vehicles/app/Http/Requests/RentalClass/Admin/RentalClassUpdateRequest.php
 </a>
<hr/>

</details>

<details>
<summary>5. Modules/Vehicles/app/Http/Resources/RentalClass/Admin/RentalClassResource.php
 <code> Api resource enhancement </code> <code> +1/-0 </code>  </summary>  

<br/>

>Expose full coverage minimum days in API
><pre>
>• Include <b><i>full_coverage_min_days</i></b> field in API resource response
>• Field is returned alongside other full coverage related data
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/974/files#diff-1ca753cc8cc2c0ac826970e233c173085af7e24ef2d667e2fa2a166190c0f921'> Modules/Vehicles/app/Http/Resources/RentalClass/Admin/RentalClassResource.php
 </a>
<hr/>

</details>

<details>
<summary>6. Modules/Booking/app/Http/Services/Site/RentalBookingService.php
 <code> Business logic enhancement </code> <code> +13/-1 </code>  </summary>  

<br/>

>Implement full coverage availability logic
><pre>
>• Calculate full coverage availability based on rental duration vs minimum days requirement
>• Add <b><i>available</i></b> and <b><i>min_days_required</i></b> fields to full coverage insurance option
>• Set <b><i>unavailable_reason</i></b> when full coverage doesn&#x27;t meet minimum days requirement
>• Validation only triggers when rental days are greater than 0
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/974/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836d'> Modules/Booking/app/Http/Services/Site/RentalBookingService.php
 </a>
<hr/>

</details>

<details>
<summary>7. Modules/Booking/resources/lang/en/RentalBooking.php
 <code> Localization </code> <code> +2/-1 </code>  </summary>  

<br/>

>Add English language strings
><pre>
>• Add English localization message for full coverage minimum days requirement
>• Message includes dynamic days parameter for customization
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/974/files#diff-f3ea31cb2e527ebd9b8d0a4e820fab764d29d5a4faac76f5f05306a6efcd8d0b'> Modules/Booking/resources/lang/en/RentalBooking.php
 </a>
<hr/>

</details>

<details>
<summary>8. Modules/Booking/resources/lang/ar/RentalBooking.php
 <code> Localization </code> <code> +2/-1 </code>  </summary>  

<br/>

>Add Arabic language strings
><pre>
>• Add Arabic localization message for full coverage minimum days requirement
>• Message includes dynamic days parameter for customization
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/974/files#diff-85a514487603117e8e8d2241820bf7328599f5a3101f05fda69423af01166c3a'> Modules/Booking/resources/lang/ar/RentalBooking.php
 </a>
<hr/>

</details>

</details>
<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### qodo-code-review[bot] · 2026-03-04T12:08:13Z
<h3>Code Review by Qodo</h3>

<code>🐞 Bugs (3)</code>  <code>📘 Rule violations (0)</code>  <code>📎 Requirement gaps (0)</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

<details>
<summary>  1.  Admin options missing rule <code>🐞 Bug</code> <code>✓ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>The Site getRentalClassOptions endpoint now applies full_coverage_min_days and returns
>availability/unavailable_reason, but the Admin getRentalClassOptions endpoint still returns Full
>Coverage without any availability/min-days gating. This creates inconsistent behavior and allows
>admins to select Full Coverage for rentals that the site correctly marks unavailable.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Booking/app/Http/Services/Site/RentalBookingService.php[R863-871]](https://github.com/mitchdesigns-com/Ecral-be/pull/974/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR863-R871)</code>
>
>```diff
>+            $fullCoverageAvailable = true;
>+            $fullCoverageMinDays = $rentalClass->full_coverage_min_days;
>+            if ($fullCoverageMinDays && $rentalDays > 0 && $rentalDays < $fullCoverageMinDays) {
>+                $fullCoverageAvailable = false;
>+            }
>+
>             $insuranceOptions = [
>                 [
>                     'value' => 'basic_insurance',
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>Site getRentalClassOptions computes $fullCoverageAvailable based on rental days vs
>$rentalClass-&gt;full_coverage_min_days and returns it in insurance_options, including an
>unavailable_reason. The Admin getRentalClassOptions builds insurance_options without any
>availability/min-days fields, so it cannot reflect or enforce the new rule in admin booking flows.
></pre>
>
> <code>[Modules/Booking/app/Http/Services/Site/RentalBookingService.php[863-888]](https://github.com/mitchdesigns-com/Ecral-be/blob/b1d5481c93e4a49fddabedfd5e7d268a6796a7a5/Modules/Booking/app/Http/Services/Site/RentalBookingService.php/#L863-L888)</code>
> <code>[Modules/Booking/app/Http/Services/Admin/RentalBookingService.php[1070-1083]](https://github.com/mitchdesigns-com/Ecral-be/blob/b1d5481c93e4a49fddabedfd5e7d268a6796a7a5/Modules/Booking/app/Http/Services/Admin/RentalBookingService.php/#L1070-L1083)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>Admin `getRentalClassOptions` does not apply the new `full_coverage_min_days` rule, so admin booking flows can select Full Coverage even when the site correctly marks it unavailable.
>
>## Issue Context
>The site service now computes `$fullCoverageAvailable` using `full_coverage_min_days` and includes `available`, `min_days_required`, and `unavailable_reason` in the response. The admin service should mirror this behavior for consistency.
>
>## Fix Focus Areas
>- Modules/Booking/app/Http/Services/Admin/RentalBookingService.php[1017-1095]
>- Modules/Booking/app/Http/Services/Site/RentalBookingService.php[863-888]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  2.  Rule not enforced server-side <code>🐞 Bug</code> <code>⛨ Security</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>The new minimum-days rule is only reflected in the options response; booking create/calculate flows
>still accept insurance_option=full_coverage and compute full-coverage fees without checking rental
>duration. Clients can bypass the UI and create/calculate bookings that violate the minimum-days
>policy.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Booking/app/Http/Services/Site/RentalBookingService.php[R863-871]](https://github.com/mitchdesigns-com/Ecral-be/pull/974/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR863-R871)</code>
>
>```diff
>+            $fullCoverageAvailable = true;
>+            $fullCoverageMinDays = $rentalClass->full_coverage_min_days;
>+            if ($fullCoverageMinDays && $rentalDays > 0 && $rentalDays < $fullCoverageMinDays) {
>+                $fullCoverageAvailable = false;
>+            }
>+
>             $insuranceOptions = [
>                 [
>                     'value' => 'basic_insurance',
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>Requests validate insurance_option only by enum membership, not by rental duration. The pricing
>calculation logic applies full_coverage fees whenever insurance_option == full_coverage and the
>insurance fee lookup ignores full_coverage_min_days entirely; therefore the backend will accept and
>price full coverage even when below the minimum days threshold.
></pre>
>
> <code>[Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php[60-62]](https://github.com/mitchdesigns-com/Ecral-be/blob/b1d5481c93e4a49fddabedfd5e7d268a6796a7a5/Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php/#L60-L62)</code>
> <code>[Modules/Booking/app/Traits/HasPricingRentalCalculation.php[48-57]](https://github.com/mitchdesigns-com/Ecral-be/blob/b1d5481c93e4a49fddabedfd5e7d268a6796a7a5/Modules/Booking/app/Traits/HasPricingRentalCalculation.php/#L48-L57)</code>
> <code>[Modules/Booking/app/Traits/HasPricingRentalCalculation.php[336-349]](https://github.com/mitchdesigns-com/Ecral-be/blob/b1d5481c93e4a49fddabedfd5e7d268a6796a7a5/Modules/Booking/app/Traits/HasPricingRentalCalculation.php/#L336-L349)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>Backend currently allows `insurance_option=full_coverage` regardless of rental duration; the new `full_coverage_min_days` rule is only surfaced via the options endpoint and can be bypassed.
>
>## Issue Context
>- Site options endpoint now marks full coverage unavailable for short rentals.
>- Booking create/calculate requests still allow `full_coverage` and pricing calculation applies the fee with no eligibility check.
>
>## Fix Focus Areas
>- Modules/Booking/app/Traits/HasPricingRentalCalculation.php[48-57]
>- Modules/Booking/app/Traits/HasPricingRentalCalculation.php[336-349]
>- Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php[34-70]
>- Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCalculateTotalRequest.php[22-67]
>- Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCreateRequest.php[18-55]
>- Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCalculateTotalAmountRequest.php[16-48]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/review-recommended.png" height="20" alt="Remediation recommended">

<details>
<summary>  3.  Migration scope inconsistency <code>🐞 Bug</code> <code>⛯ Reliability</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>The new rental_classes column migration is placed under root database/migrations, while the Vehicles
>module explicitly loads its migrations from Modules/Vehicles/database/migrations. If environments
>use module-scoped migration workflows (e.g., module:migrate Vehicles), this column may be skipped,
>breaking admin updates that attempt to persist full_coverage_min_days.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[database/migrations/2026_03_04_125101_add_full_coverage_min_days_to_rental_classes_table.php[R14-16]](https://github.com/mitchdesigns-com/Ecral-be/pull/974/files#diff-1ac1d7a1752152feeb3769f1e6a113cb1022395bdf747f48ba4df8f4316bba91R14-R16)</code>
>
>```diff
>+        Schema::table('rental_classes', function (Blueprint $table) {
>+            $table->integer('full_coverage_min_days')->nullable()->default(1)->after('full_coverage');
>+        });
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>The Vehicles module registers module migrations via loadMigrationsFrom(module_path(&#x27;Vehicles&#x27;,
>&#x27;database/migrations&#x27;)). The new migration modifying rental_classes is not in that module directory,
>so it may not run under module-only migration operations even though it affects a Vehicles-owned
>table.
></pre>
>
> <code>[database/migrations/2026_03_04_125101_add_full_coverage_min_days_to_rental_classes_table.php[14-16]](https://github.com/mitchdesigns-com/Ecral-be/blob/b1d5481c93e4a49fddabedfd5e7d268a6796a7a5/database/migrations/2026_03_04_125101_add_full_coverage_min_days_to_rental_classes_table.php/#L14-L16)</code>
> <code>[Modules/Vehicles/app/Providers/VehiclesServiceProvider.php[22-31]](https://github.com/mitchdesigns-com/Ecral-be/blob/b1d5481c93e4a49fddabedfd5e7d268a6796a7a5/Modules/Vehicles/app/Providers/VehiclesServiceProvider.php/#L22-L31)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>`full_coverage_min_days` migration lives outside the Vehicles module migration path, which can cause the schema change to be skipped in module-scoped migration workflows.
>
>## Issue Context
>Vehicles module loads migrations from `Modules/Vehicles/database/migrations`. This PR adds the schema change under root `database/migrations` even though it modifies a Vehicles-owned table.
>
>## Fix Focus Areas
>- database/migrations/2026_03_04_125101_add_full_coverage_min_days_to_rental_classes_table.php[1-25]
>- Modules/Vehicles/app/Providers/VehiclesServiceProvider.php[22-31]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">
<pre>ⓘ The new review experience is currently in Beta. <a href="https://docs.qodo.ai/qodo-documentation/code-review">Learn more</a></pre>
<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/b1d5481c93e4a49fddabedfd5e7d268a6796a7a5 -->

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### yossef-ashraf-MD · 2026-03-04T12:12:14Z
@nadermohamed1998 

# CURL Examples

## CURL Examples

### 1. Create Rental Class (Admin)

```bash
curl --location 'http://localhost:8000/api/admin/rental_classes' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer YOUR_TOKEN' \
--data '{
    "vehicle_type_id": 1,
    "extra_driver_price": 50.00,
    "basic_insurance": 20.00,
    "deposit_on_pickup": 500.00,
    "full_coverage": 50.00,
    "full_coverage_min_days": 3,
    "image_id": 1,
    "translations": {
        "name": "Luxury Sedan",
        "description": "Premium luxury sedan class"
    }
}'
```

### 2. Update Rental Class (Admin)

```bash
curl --location --request PUT 'http://localhost:8000/api/admin/rental_classes/1' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer YOUR_TOKEN' \
--data '{
    "vehicle_type_id": 1,
    "full_coverage": 50.00,
    "full_coverage_min_days": 5,
    "translations": {
        "name": "Luxury Sedan Updated"
    },
    "vehicles": [1, 2, 3]
}'
```

### 3. Get Rental Class Details (Admin)

```bash
curl --location 'http://localhost:8000/api/admin/rental_classes/1' \
--header 'Authorization: Bearer YOUR_TOKEN'
```

**Expected Response:**

```json
{
    "status": 200,
    "message": "Success",
    "data": {
        "id": 1,
        "name": "Luxury Sedan",
        "basic_insurance": 20.00,
        "full_coverage": 50.00,
        "full_coverage_min_days": 3,
        "vehicle_type": {...},
        "vehicles": [...]
    }
}
```

### 4. Get Rental Class Options (Site - Before Booking)

```bash
curl --location 'http://localhost:8000/api/rental-bookings/rental-class-options' \
--header 'Content-Type: application/json' \
--data '{
    "rental_class_id": 1,
    "pickup_date": "2026-03-10",
    "dropoff_date": "2026-03-12"
}'
```

**Expected Response (2 days - Less than minimum 3):**

```json
{
    "status": 200,
    "message": "Options retrieved successfully",
    "data": {
        "rental_class_id": 1,
        "rental_days": 2,
        "mileage_options": [...],
        "insurance_options": [
            {
                "value": "basic_insurance",
                "label": "Basic Insurance",
                "price": 20.00,
                "description": "Standard coverage"
            },
            {
                "value": "full_coverage",
                "label": "Full Coverage",
                "price": 50.00,
                "description": "Comprehensive coverage",
                "available": false,
                "min_days_required": 3,
                "unavailable_reason": "Full Coverage requires minimum 3 days rental period"
            }
        ]
    }
}
```

**Expected Response (5 days - More than minimum 3):**

```json
{
    "status": 200,
    "message": "Options retrieved successfully",
    "data": {
        "rental_class_id": 1,
        "rental_days": 5,
        "insurance_options": [
            {
                "value": "basic_insurance",
                "label": "Basic Insurance",
                "price": 20.00
            },
            {
                "value": "full_coverage",
                "label": "Full Coverage",
                "price": 50.00,
                "available": true,
                "min_days_required": 3
            }
        ]
    }
}
```

### 5. Calculate Total (Site)

```bash
curl --location 'http://localhost:8000/api/rental-bookings/calculate-total' \
--header 'Content-Type: application/json' \
--data '{
    "rental_class_id": 1,
    "booking_details": {
        "pickup_date": "2026-03-10",
        "pickup_time": "10:00",
        "dropoff_date": "2026-03-15",
        "dropoff_time": "10:00",
        "pickup_type": "office",
        "pickup_office_id": 1,
        "dropoff_type": "office",
        "dropoff_office_id": 1,
        "mileage_option": "standard_package",
        "insurance_option": "full_coverage"
    }
}'
```

### 6. List All Rental Classes (Admin)

```bash
curl --location 'http://localhost:8000/api/admin/rental_classes?page=1&limit=10' \
--header 'Authorization: Bearer YOUR_TOKEN'
```

---
