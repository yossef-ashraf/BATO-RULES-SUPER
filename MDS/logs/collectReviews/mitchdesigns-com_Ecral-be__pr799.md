# mitchdesigns-com/Ecral-be #799 — feat(booking): add minimal resource transformers and expand booking relations

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/799
- **اتعمل:** 2026-01-15T14:27:43Z · **آخر تحديث:** 2026-01-15T14:55:57Z
- **الكومنتات:** 1 ملخّص مراجعة، 2 على الكود، 3 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD, qodo-code-review[bot]

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-01-15T14:30:43Z

## كومنتات على الكود

### `Modules/Setting/app/Transformers/MinimalOfficeResource.php`:19 — nadermohamed1998 · 2026-01-15T14:30:20Z
```diff
@@ -0,0 +1,23 @@
+<?php
+
+namespace Modules\Setting\Transformers;
+
+use Illuminate\Http\Resources\Json\JsonResource;
+
+class MinimalOfficeResource extends JsonResource
+{
+    public function toArray($request)
+    {
+        $lang_id = session('language_id');
+        $translation = $this->translations->where('language_id', $lang_id)->first();
+
+        return [
+            'id' => $this->id,
+            'name' => $translation ? $translation->name : null,
+            'address' => $translation ? $translation->address : null,
+            'phone_number' => $this->phone_number,
+            'city_id' => $this->city_id,
```
**nadermohamed1998:** remove the city_id from here please
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/799#discussion_r2694617585</sub>

### `Modules/Setting/app/Transformers/MinimalOfficeResource.php`:19 — yossef-ashraf-MD · 2026-01-15T14:32:59Z
```diff
@@ -0,0 +1,23 @@
+<?php
+
+namespace Modules\Setting\Transformers;
+
+use Illuminate\Http\Resources\Json\JsonResource;
+
+class MinimalOfficeResource extends JsonResource
+{
+    public function toArray($request)
+    {
+        $lang_id = session('language_id');
+        $translation = $this->translations->where('language_id', $lang_id)->first();
+
+        return [
+            'id' => $this->id,
+            'name' => $translation ? $translation->name : null,
+            'address' => $translation ? $translation->address : null,
+            'phone_number' => $this->phone_number,
+            'city_id' => $this->city_id,
```
**yossef-ashraf-MD:** done
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/799#discussion_r2694627198</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-15T14:28:26Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/a2302c7ecc315f1011b0690ec5ac679863a6979f -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td>🟢</td><td><details><summary><strong>No security concerns identified</strong></summary>
No security vulnerabilities detected by AI analysis. Human verification advised for critical code.
</details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>🟡</td>
<td>
<details>
<summary>🎫 <a href=https://github.com/mitchdesigns-com/Ecral-be/issues/794>#794</a></summary>
<table width='100%'><tbody>
<tr><td rowspan=4>🟢</td>
<td>Provide lightweight/minimal representations (transformers/resources) for nested entities <br>where full resources are unnecessary (e.g., office, vehicle).<br></td></tr>
<tr><td>Ensure the booking <code>findById</code> query loads the necessary relations for the frontend, <br>including required translations and payment-related data.<br></td></tr>
<tr><td>Include the required trip details in the booking response (trip number, status, terminals, <br>flight numbers).<br></td></tr>
<tr><td>Include limousine class details needed by the frontend in the booking response.
</td></tr>
<tr><td rowspan=1>⚪</td>
<td>Optimize the limousine booking admin API response to include only the data required by the <br>frontend (reduce unwanted nested payload such as <code>booking_details.office.vehicles</code> and <br>similar over-detailed structures).<br></td></tr>
</tbody></table>
</details>
</td></tr>
<tr><td colspan='2'><strong>Codebase Duplication Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>Codebase context is not defined </strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/core-abilities/rag_context_enrichment/'>guide</a> to enable codebase context checks.

</details></td></tr>
<tr><td colspan='2'><strong>Custom Compliance</strong></td></tr>
<tr><td rowspan=4>🟢</td><td>
<details><summary><strong>Generic: Meaningful Naming and Self-Documenting Code</strong></summary><br>

**Objective:** Ensure all identifiers clearly express their purpose and intent, making code <br>self-documenting<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=2>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/799/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R149-R172'><strong>Missing access audit</strong></a>: The updated admin <code>findById</code> fetches expanded booking/customer/payment-related relations but <br>the diff shows no audit logging of this potentially sensitive record access (who accessed <br>which booking and when).<br>
<details open><summary>Referred Code</summary>

```php
public function findById($id)
{
    $data = $this->limousineBookingRepository->findById($id, [
        'adminNotes',
        'office.translations',
        'office.city.translations',
        'limousine_class.translations',
        'customer',
        'customer.documents',
        'airport.translations',
        'extras.extra.translations',
        'trips.vehicle.maker.translations',
        'trips.vehicle.model.translations',
        'trips.vehicle.vehicleType.translations',
        'trips.driver',
        'trips.pickup_airport.translations',
        'trips.dropoff_airport.translations',
        'trips.pickup_city.translations',
        'trips.dropoff_city.translations',
        'trips.pickup_area.translations',
        'trips.dropoff_area.translations',


 ... (clipped 3 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/799/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R149-R172'><strong>Expanded sensitive data</strong></a>: The expanded eager-loaded relations include <code>customer.documents</code> and payment <br>method/transaction details, so confirmation is needed that authorization and <br>least-privilege data exposure are enforced for this admin endpoint outside what is visible <br>in the diff.<br>
<details open><summary>Referred Code</summary>

```php
public function findById($id)
{
    $data = $this->limousineBookingRepository->findById($id, [
        'adminNotes',
        'office.translations',
        'office.city.translations',
        'limousine_class.translations',
        'customer',
        'customer.documents',
        'airport.translations',
        'extras.extra.translations',
        'trips.vehicle.maker.translations',
        'trips.vehicle.model.translations',
        'trips.vehicle.vehicleType.translations',
        'trips.driver',
        'trips.pickup_airport.translations',
        'trips.dropoff_airport.translations',
        'trips.pickup_city.translations',
        'trips.dropoff_city.translations',
        'trips.pickup_area.translations',
        'trips.dropoff_area.translations',


 ... (clipped 3 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>

<tr><td align="center" colspan="2">

- [ ] Update <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
<details><summary>Compliance status legend</summary>
🟢 - Fully Compliant<br>
🟡 - Partial Compliant<br>
🔴 - Not Compliant<br>
⚪ - Requires Further Human Verification<br>
🏷️ - Compliance label<br>
</details>

### yossef-ashraf-MD · 2026-01-15T14:28:28Z
<img width="386" height="350" alt="image" src="https://github.com/user-attachments/assets/47c0e460-cd96-4b60-9589-e111d2ca3a80" />
@nadermohamed1998

### qodo-code-review[bot] · 2026-01-15T14:29:57Z
## PR Code Suggestions ✨

<!-- a2302c7 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=2>Possible issue</td>
<td>



<details><summary>Avoid N+1 query in resource<!-- not_implemented --></summary>

___

**To prevent potential N+1 query issues, replace the instantiation of <code>CityResource</code> <br>with a <code>whenLoaded</code> check that directly accesses the eager-loaded city properties.**

[Modules/Setting/app/Transformers/MinimalOfficeResource.php [20]](https://github.com/mitchdesigns-com/Ecral-be/pull/799/files#diff-303071031da0074929b4c86bc371ee280fb0e26e111fe67c6072a6bc2cec7eb6R20-R20)

```diff
-'city' => new CityResource($this->city),
+'city' => $this->whenLoaded('city', [
+    'id' => $this->city?->id,
+    'name' => $this->city?->translations->where('language_id', $lang_id)->first()?->name,
+]),
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies a potential N+1 query problem by using `new CityResource` which loads additional relations. The proposed change prevents this performance issue by only loading data that is already eager-loaded, making the resource more efficient.

</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Prevent potential N+1 query issues</summary>

___

**Wrap the <code>maker</code>, <code>model</code>, and <code>vehicle_type</code> arrays in <code>$this->whenLoaded()</code> checks to <br>prevent potential N+1 query issues and improve the resource's reusability.**

[Modules/Vehicles/app/Http/Resources/Vehicle/Admin/MinimalVehicleResource.php [19-30]](https://github.com/mitchdesigns-com/Ecral-be/pull/799/files#diff-227d2505df9baf738a256b884c993b7183a3dc8f4b275e934ec8fb2709cabf14R19-R30)

```diff
-'maker' => [
+'maker' => $this->whenLoaded('maker', [
     'id' => $this->maker?->id,
     'name' => $this->maker?->translations->where('language_id', $language_id)->first()?->name
-],
-'model' => [
+]),
+'model' => $this->whenLoaded('model', [
     'id' => $this->model?->id,
     'name' => $this->model?->translations->where('language_id', $language_id)->first()?->name
-],
-'vehicle_type' => [
+]),
+'vehicle_type' => $this->whenLoaded('vehicleType', [
     'id' => $this->vehicleType?->id,
     'name' => $this->vehicleType?->translations->where('language_id', $language_id)->first()?->name
-]
+])
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: While the relations are eager-loaded in the current usage context, this suggestion improves the resource's robustness and reusability by using `whenLoaded`. This is a good defensive practice that prevents potential N+1 query issues if the resource is used elsewhere without eager-loading.

</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Default null for optional fields</summary>

___

**Add a <code>?? null</code> fallback for the <code>pickup_terminal</code>, <code>pickup_flight_number</code>, <br><code>dropoff_terminal</code>, and <code>dropoff_flight_number</code> fields to ensure a consistent null <br>value if they are missing.**

[Modules/Booking/app/Transformers/Admin/LimousineBookingTripResource.php [97-102]](https://github.com/mitchdesigns-com/Ecral-be/pull/799/files#diff-9ae93d4572df4e61f2078e7fdf2750853a1cb3baec7361473b1b89237eb1cf26R97-R102)

```diff
-'pickup_terminal' => $this->pickup_terminal,
-'pickup_flight_number' => $this->pickup_flight_number,
-'dropoff_terminal' => $this->dropoff_terminal,
-'dropoff_flight_number' => $this->dropoff_flight_number,
+'pickup_terminal' => $this->pickup_terminal ?? null,
+'pickup_flight_number' => $this->pickup_flight_number ?? null,
+'dropoff_terminal' => $this->dropoff_terminal ?? null,
+'dropoff_flight_number' => $this->dropoff_flight_number ?? null,
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 2</summary>

__

Why: The suggestion to use the null coalescing operator (`?? null`) is redundant because accessing a non-existent property on an object in PHP already returns `null`. The change has no functional impact.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
