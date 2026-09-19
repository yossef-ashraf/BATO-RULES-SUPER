# mitchdesigns-com/Ecral-be #872 — feat(booking): add terminal fields to rental booking pickups and dropoffs

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/872
- **اتعمل:** 2026-02-05T12:37:48Z · **آخر تحديث:** 2026-02-08T08:10:47Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 4 في المحادثة
- **المراجعين:** qodo-code-review[bot], nadermohamed1998, yossef-ashraf-MD

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-02-05T12:38:06Z
<h3>Review Summary by Qodo</h3>

Add airport terminal fields to rental booking system

<code>✨ Enhancement</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>Walkthroughs</h3>

<details open>
<summary>Description</summary>

<br/>

<pre>
• Add pickup_terminal and dropoff_terminal fields to rental booking requests
• Update RentalBooking model to include terminal field casting
• Modify RentalBookingService to handle terminal data during creation
• Update API transformers to expose terminal information in responses
• Create database migration for terminal fields in rental_bookings table
</pre>
</details>

<details>
<summary>Diagram</summary>

<br/>

>
```mermaid
flowchart LR
  A["Request Validation<br/>Admin & Site"] -->|"pickup_terminal<br/>dropoff_terminal"| B["RentalBooking Model"]
  B -->|"Cast terminal fields"| C["RentalBookingService"]
  C -->|"Store terminal data"| D["Database Migration"]
  B -->|"Expose terminal info"| E["API Transformers<br/>Admin & Site"]
  E -->|"Return terminal in response"| F["API Response"]
```



</details>




<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>File Changes</h3>

<details>
<summary>1. Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCreateRequest.php
 <code>✨ Enhancement</code> <code> +2/-0 </code>  </summary>  

<br/>

>Add terminal field validation to admin requests
><pre>
>• Add validation rule for <b><i>booking_details.pickup_terminal</i></b> as nullable string with max 255
>  characters
>• Add validation rule for <b><i>booking_details.dropoff_terminal</i></b> as nullable string with max 255
>  characters
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/872/files#diff-985fe4d6bf176ff4ea9ef355e673bb9451546921c98d0115b3ab23baadb706f6'> Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCreateRequest.php
 </a>
<hr/>

</details>

<details>
<summary>2. Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php
 <code>✨ Enhancement</code> <code> +2/-0 </code>  </summary>  

<br/>

>Add terminal field validation to site requests
><pre>
>• Add validation rule for <b><i>booking_details.pickup_terminal</i></b> as nullable string with max 255
>  characters
>• Add validation rule for <b><i>booking_details.dropoff_terminal</i></b> as nullable string with max 255
>  characters
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/872/files#diff-a8edb2f0d8d449566215ffb7b9299dbc0e8ec6e2f731eb9ed5ea1dc483f50827'> Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php
 </a>
<hr/>

</details>

<details>
<summary>3. Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingUpdateRequest.php
 <code>✨ Enhancement</code> <code> +2/-0 </code>  </summary>  

<br/>

>Add terminal field validation to update requests
><pre>
>• Add validation rule for <b><i>booking_details.pickup_terminal</i></b> as nullable string with max 255
>  characters
>• Add validation rule for <b><i>booking_details.dropoff_terminal</i></b> as nullable string with max 255
>  characters
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/872/files#diff-757e06d5bc0be758cd95462fe1242b88ddcf1e2dffe4e8115c96b7cd19b9addc'> Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingUpdateRequest.php
 </a>
<hr/>

</details>

<details><summary><ins><strong>View more (5)</strong></ins></summary><br/>
<details>
<summary>4. Modules/Booking/app/Http/Services/Site/RentalBookingService.php
 <code>✨ Enhancement</code> <code> +2/-0 </code>  </summary>  

<br/>

>Handle terminal data in booking creation logic
><pre>
>• Set <b><i>pickup_terminal</i></b> to terminal value only when pickup type is airport, otherwise null
>• Set <b><i>dropoff_terminal</i></b> to terminal value only when dropoff type is airport, otherwise null
>• Conditional logic ensures terminal data is only stored for airport pickups/dropoffs
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/872/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836d'> Modules/Booking/app/Http/Services/Site/RentalBookingService.php
 </a>
<hr/>

</details>

<details>
<summary>5. Modules/Booking/app/Models/RentalBooking.php
 <code>✨ Enhancement</code> <code> +2/-0 </code>  </summary>  

<br/>

>Add terminal fields to model fillable
><pre>
>• Add <b><i>pickup_terminal</i></b> to fillable attributes array
>• Add <b><i>dropoff_terminal</i></b> to fillable attributes array
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/872/files#diff-2a1f2a2e1fe503263765acd055bbd4043a5da1eab7269f755a96c4b00c1afcc9'> Modules/Booking/app/Models/RentalBooking.php
 </a>
<hr/>

</details>

<details>
<summary>6. Modules/Booking/app/Transformers/Admin/SingleRentalBookingResource.php
 <code>✨ Enhancement</code> <code> +4/-2 </code>  </summary>  

<br/>

>Expose terminal fields in admin API responses
><pre>
>• Add <b><i>terminal</i></b> field to airport pickup location response containing <b><i>pickup_terminal</i></b> value
>• Add <b><i>terminal</i></b> field to airport dropoff location response containing <b><i>dropoff_terminal</i></b> value
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/872/files#diff-46c513286568b257703896ad428136648bdc383d5397c3afdb2743a6243e2c0d'> Modules/Booking/app/Transformers/Admin/SingleRentalBookingResource.php
 </a>
<hr/>

</details>

<details>
<summary>7. Modules/Booking/app/Transformers/Site/SingleRentalBookingResource.php
 <code>✨ Enhancement</code> <code> +2/-0 </code>  </summary>  

<br/>

>Expose terminal fields in site API responses
><pre>
>• Add <b><i>terminal</i></b> field to airport pickup location response containing <b><i>pickup_terminal</i></b> value
>• Add <b><i>terminal</i></b> field to airport dropoff location response containing <b><i>dropoff_terminal</i></b> value
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/872/files#diff-81c2f10f8af42b5aa0b19b64befdb37364ed1e6d5b5b8ef4808fe64d55b71ab6'> Modules/Booking/app/Transformers/Site/SingleRentalBookingResource.php
 </a>
<hr/>

</details>

<details>
<summary>8. Modules/Booking/database/migrations/2026_02_05_000001_add_terminal_fields_to_rental_bookings_table.php
 <code>⚙️ Configuration changes</code> <code> +28/-0 </code>  </summary>  

<br/>

>Create migration for terminal fields in database
><pre>
>• Create new migration file to add terminal fields to rental_bookings table
>• Add <b><i>pickup_terminal</i></b> as nullable string column after <b><i>pickup_airport_id</i></b>
>• Add <b><i>dropoff_terminal</i></b> as nullable string column after <b><i>dropoff_airport_id</i></b>
>• Include rollback logic to drop columns on migration revert
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/872/files#diff-72b9e54ac0ee44adf2654e3edc48663360c10665aaf7310ac4504f58c94f56f4'> Modules/Booking/database/migrations/2026_02_05_000001_add_terminal_fields_to_rental_bookings_table.php
 </a>
<hr/>

</details>

</details>
<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### qodo-code-review[bot] · 2026-02-05T12:41:40Z
<h3>Code Review by Qodo</h3>

<code>🐞 Bugs (3)</code>  <code>📘 Rule violations (0)</code>  <code>📎 Requirement gaps (0)</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

<details>
<summary>  1.  Terminal ignored on update <code>🐞 Bug</code> <code>✓ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>• Site update validation now accepts <b><i>booking_details.pickup_terminal</i></b> /
>   <b><i>booking_details.dropoff_terminal</i></b>, but the update service never writes those fields to the DB.
>• This creates a silent data-loss UX: clients can “successfully” update terminals, responses may
>   still show old values, and operators will see stale terminal data.
>• Because terminals are also returned by the resources, this inconsistency will be visible to API
>   consumers.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingUpdateRequest.php[R70-79]](https://github.com/mitchdesigns-com/Ecral-be/pull/872/files#diff-757e06d5bc0be758cd95462fe1242b88ddcf1e2dffe4e8115c96b7cd19b9addcR70-R79)</code>
>
>```diff
>+            'booking_details.pickup_terminal' => ['nullable', 'string', 'max:255'],
>            'booking_details.pickup_address' => ['required_if:booking_details.pickup_type,address', 'string'],
>            'booking_details.pickup_latitude' => ['required_if:booking_details.pickup_type,address', 'numeric'],
>            'booking_details.pickup_longitude' => ['required_if:booking_details.pickup_type,address', 'numeric'],
>
>            // Dropoff location based on type
>            'booking_details.dropoff_office_id' => ['required_if:booking_details.dropoff_type,office', 'exists:offices,id'],
>            'booking_details.dropoff_airport_id' => ['required_if:booking_details.dropoff_type,airport', 'exists:airports,id'],
>+            'booking_details.dropoff_terminal' => ['nullable', 'string', 'max:255'],
>            'booking_details.dropoff_address' => ['required_if:booking_details.dropoff_type,address', 'string'],
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>The update request explicitly allows terminal fields, but the Site update service’s <b><i>$updateData</i></b>
>does not include <b><i>pickup_terminal</i></b>/<b><i>dropoff_terminal</i></b>, so repository update will not persist them.
></pre>
>
> <code>[Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingUpdateRequest.php[67-81]](https://github.com/mitchdesigns-com/Ecral-be/blob/4fc73b3e87c7e759207e88f5e267edae4cdb51dc/Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingUpdateRequest.php/#L67-L81)</code>
> <code>[Modules/Booking/app/Http/Services/Site/RentalBookingService.php[431-470]](https://github.com/mitchdesigns-com/Ecral-be/blob/4fc73b3e87c7e759207e88f5e267edae4cdb51dc/Modules/Booking/app/Http/Services/Site/RentalBookingService.php/#L431-L470)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>Site rental booking updates accept `booking_details.pickup_terminal` / `booking_details.dropoff_terminal` but the update service does not include these fields in `$updateData`, so terminal changes are never saved.
>## Issue Context
>Create flow already persists terminals conditionally when pickup/dropoff type is `airport`.
>## Fix Focus Areas
>- Modules/Booking/app/Http/Services/Site/RentalBookingService.php[431-470]
>- Modules/Booking/app/Http/Services/Site/RentalBookingService.php[197-216]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  ✅ 2.  <s>Admin create drops terminal</s> <code>🐞 Bug</code> <code>✓ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>• Admin create request validates terminal fields, but Admin <b><i>RentalBookingService::createBooking()</i></b>
>   doesn’t include them in the persisted <b><i>$bookingData</i></b>.
>• Terminals entered in Admin flows will be silently discarded (DB remains null), while API resources
>   now expose <b><i>terminal</i></b>, increasing confusion for backoffice users.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCreateRequest.php[36]](https://github.com/mitchdesigns-com/Ecral-be/pull/872/files#diff-985fe4d6bf176ff4ea9ef355e673bb9451546921c98d0115b3ab23baadb706f6R36-R36)</code>
>
>```diff
>+            'booking_details.pickup_terminal' => ['nullable', 'string', 'max:255'],
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>Admin request allows the terminal fields, but Admin service’s <b><i>$bookingData</i></b> omits <b><i>pickup_terminal</i></b>
>and <b><i>dropoff_terminal</i></b>, so they can never be persisted from Admin create.
></pre>
>
> <code>[Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCreateRequest.php[34-48]](https://github.com/mitchdesigns-com/Ecral-be/blob/4fc73b3e87c7e759207e88f5e267edae4cdb51dc/Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCreateRequest.php/#L34-L48)</code>
> <code>[Modules/Booking/app/Http/Services/Admin/RentalBookingService.php[229-246]](https://github.com/mitchdesigns-com/Ecral-be/blob/4fc73b3e87c7e759207e88f5e267edae4cdb51dc/Modules/Booking/app/Http/Services/Admin/RentalBookingService.php/#L229-L246)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>Admin rental booking creation validates terminal inputs but does not persist them, causing silent data loss.
>## Issue Context
>Site create already persists both terminal fields conditionally.
>## Fix Focus Areas
>- Modules/Booking/app/Http/Services/Admin/RentalBookingService.php[198-246]
>- Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCreateRequest.php[34-48]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  3.  Admin nested rules mismatch <code>🐞 Bug</code> <code>⛯ Reliability</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>• Admin create request uses <b><i>required_if:pickup_type,...</i></b> / <b><i>required_if:dropoff_type,...</i></b> and
>   <b><i>after:pickup_date</i></b> even though the controlling fields are under <b><i>booking_details.*</i></b>.
>• This is inconsistent with other booking requests in the same module that correctly reference
>   nested keys (e.g., <b><i>required_if:booking_details.pickup_type,...</i></b>,
>   <b><i>after:booking_details.pickup_date</i></b>).
>• If the incoming payload is nested (as expected by the service), these rules may not trigger,
>   allowing missing airport/office/address fields through and potentially causing runtime
>   notices/errors when the service indexes missing keys.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCreateRequest.php[R35-39]](https://github.com/mitchdesigns-com/Ecral-be/pull/872/files#diff-985fe4d6bf176ff4ea9ef355e673bb9451546921c98d0115b3ab23baadb706f6R35-R39)</code>
>
>```diff
>            'booking_details.pickup_airport_id' => ['required_if:pickup_type,airport', 'nullable', 'exists:airports,id'],
>+            'booking_details.pickup_terminal' => ['nullable', 'string', 'max:255'],
>            'booking_details.pickup_office_id' => ['required_if:pickup_type,office', 'nullable', 'exists:offices,id'],
>            'booking_details.pickup_city_id' => ['required_if:pickup_type,address', 'nullable', 'exists:cities,id'],
>            'booking_details.pickup_area_id' => ['required_if:pickup_type,address', 'nullable', 'exists:areas,id'],
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>Admin create request references non-nested fields in rule parameters, while another Admin request in
>the same feature uses the fully-qualified nested keys. Admin service expects nested
><b><i>booking_details[...]</i></b> keys, so letting required fields slip can lead to missing indexes when
>accessing <b><i>$booking_details[&#x27;pickup_airport_id&#x27;]</i></b> for airport bookings.
></pre>
>
> <code>[Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCreateRequest.php[29-48]](https://github.com/mitchdesigns-com/Ecral-be/blob/4fc73b3e87c7e759207e88f5e267edae4cdb51dc/Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCreateRequest.php/#L29-L48)</code>
> <code>[Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCalculateTotalAmountRequest.php[24-41]](https://github.com/mitchdesigns-com/Ecral-be/blob/4fc73b3e87c7e759207e88f5e267edae4cdb51dc/Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCalculateTotalAmountRequest.php/#L24-L41)</code>
> <code>[Modules/Booking/app/Http/Services/Admin/RentalBookingService.php[169-195]](https://github.com/mitchdesigns-com/Ecral-be/blob/4fc73b3e87c7e759207e88f5e267edae4cdb51dc/Modules/Booking/app/Http/Services/Admin/RentalBookingService.php/#L169-L195)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>Admin RentalBookingCreateRequest uses non-nested field references in validation rule parameters even though inputs are nested under `booking_details`. This can prevent conditional requirements/date comparisons from running.
>## Issue Context
>`RentalBookingCalculateTotalAmountRequest` in the same module already uses nested references, indicating expected payload shape.
>## Fix Focus Areas
>- Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCreateRequest.php[29-48]
>- Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCalculateTotalAmountRequest.php[24-41]
>- Modules/Booking/app/Http/Services/Admin/RentalBookingService.php[169-195]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">
<pre>ⓘ The new review experience is currently in Beta. <a href="https://docs.qodo.ai/qodo-documentation/code-review">Learn more</a></pre>
<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### nadermohamed1998 · 2026-02-05T14:25:49Z
@yossef-ashraf-MD The rental booking has only one trip why is there 2 keys for the pickup and droppoff terminal and flight number

### yossef-ashraf-MD · 2026-02-05T15:00:48Z
@nadermohamed1998 done
