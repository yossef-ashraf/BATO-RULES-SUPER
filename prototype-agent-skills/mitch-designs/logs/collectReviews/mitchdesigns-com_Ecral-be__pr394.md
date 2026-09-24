# mitchdesigns-com/Ecral-be #394 — feat(booking): enhance limousine booking structure and functionality

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/394
- **اتعمل:** 2025-10-05T12:22:30Z · **آخر تحديث:** 2025-10-11T21:15:07Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-05T12:23:09Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/d69643a046aa81ed04bc8b137109ee05dd05272f -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=2>⚪</td>
<td><details><summary><strong>Mass assignment
</strong></summary><br>

<b>Description:</b> Booking creation uses mass assignment via $data->fill($bookingData) without showing <br>guarded/fillable configuration, which could allow unintended attributes to be set if the <br>model is not properly protected.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/394/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R220-R231'>LimousineBookingService.php [220-231]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
// Debug: Log the booking data before saving
Log::info('Booking Data to Save:', $bookingData);

// Try direct model creation instead of repository
$data = new \Modules\Booking\Models\LimousineBooking;
$data->fill($bookingData);
$data->save();

$data->booking_number = 'LB-'.str_pad($data->id, 6, '0', STR_PAD_LEFT);

// Debug: Log the saved data
Log::info('Saved Booking Data:', $data->toArray());
```

</details></details></td></tr>
<tr><td><details><summary><strong>Sensitive information exposure
</strong></summary><br>

<b>Description:</b> Detailed booking data and full saved model are logged with Log::info, potentially exposing <br>sensitive customer data or PII in logs.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/394/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R221-R232'>LimousineBookingService.php [221-232]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
Log::info('Booking Data to Save:', $bookingData);

// Try direct model creation instead of repository
$data = new \Modules\Booking\Models\LimousineBooking;
$data->fill($bookingData);
$data->save();

$data->booking_number = 'LB-'.str_pad($data->id, 6, '0', STR_PAD_LEFT);

// Debug: Log the saved data
Log::info('Saved Booking Data:', $data->toArray());

```

</details></details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary>🎫 <strong>No ticket provided </summary></strong>


- [ ] Create ticket/issue <!-- /create_ticket --create_ticket=true -->

</details></td></tr>
<tr><td colspan='2'><strong>Codebase Duplication Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>Codebase context is not defined </strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/core-abilities/rag_context_enrichment/'>guide</a> to enable codebase context checks.

</details></td></tr>
<tr><td colspan='2'><strong>Custom Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>No custom compliance provided</strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/'>guide</a> to enable custom compliance check.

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

### qodo-code-review[bot] · 2025-10-05T12:24:22Z
## PR Code Suggestions ✨

<!-- d69643a -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Simplify the booking data model</summary>

___

**The <code>limousine_bookings</code> table is overly complex due to numerous nullable columns <br>for various service types. It is recommended to normalize the data model by <br>moving service-specific details into separate, dedicated tables.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/394/files#diff-ec3e8a766b84d89e6e4df75add18580c7ab6f59680885eb9826f2815b827f8cbR15-R44">Modules/Booking/database/migrations/2025_10_05_120000_update_limousine_bookings_complete_structure.php [15-44]</a>
</summary>



```php
        Schema::table('limousine_bookings', function (Blueprint $table) {
            // Add area fields for pickup and destination
            $table->foreignId('pickup_area_id')->nullable()->constrained('areas')->after('pickup_city_id');
            $table->foreignId('destination_area_id')->nullable()->constrained('areas')->after('destination_city_id');

            // Add dropoff fields for travel service
            $table->foreignId('dropoff_city_id')->nullable()->constrained('cities')->after('destination_city_id');
            $table->foreignId('dropoff_area_id')->nullable()->constrained('areas')->after('dropoff_city_id');
            $table->text('dropoff_address')->nullable()->after('dropoff_area_id');


 ... (clipped 20 lines)
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/394/files#diff-671b2c5ab50452a4622adba91774dd5238119de0d51140bb397e857a5f413990R24-R65">Modules/Booking/app/Models/LimousineBooking.php [24-65]</a>
</summary>



```php
    protected $fillable = [
        'booking_number',
        'limousine_class_id',
        'customer_id',
        'service_type',
        'trip_type',
        'date',
        'time',
        'distance',
        'duration',

 ... (clipped 32 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// file: Modules/Booking/database/migrations/2025_10_05_120000_update_limousine_bookings_complete_structure.php

Schema::table('limousine_bookings', function (Blueprint $table) {
    // Common fields...
    $table->string('service_type');
    $table->string('trip_type');

    // Service-specific fields, all nullable
    $table->foreignId('pickup_area_id')->nullable();
    $table->foreignId('dropoff_city_id')->nullable();
    $table->string('pickup_terminal')->nullable(); // airport
    $table->string('pickup_flight_number')->nullable(); // airport
    $table->string('duration')->nullable(); // city_ride

    // Round-trip specific fields, all nullable
    $table->foreignId('return_dropoff_airport_id')->nullable();
    $table->string('return_dropoff_terminal')->nullable();
    // ... and many more nullable columns
});

```



#### After:
```php
// Main limousine_bookings table
Schema::create('limousine_bookings', function (Blueprint $table) {
    $table->id();
    $table->string('booking_number');
    // ... common fields like customer_id, status, total_amount
    $table->morphs('serviceable'); // Creates serviceable_id and serviceable_type
});

// airport_details table
Schema::create('airport_details', function (Blueprint $table) {
    $table->id();
    $table->string('trip_type');
    // ... airport-specific fields
});

// city_ride_details table
Schema::create('city_ride_details', function (Blueprint $table) {
    $table->id();
    $table->string('duration');
    // ... city-ride-specific fields
});

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This is a critical architectural suggestion that correctly identifies a major design flaw being exacerbated by the PR, where the `limousine_bookings` table is bloated with many nullable, service-specific columns, making it hard to maintain and scale.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=2>Possible issue</td>
<td>



<details><summary>✅ <s>Fix incorrect payment status value<!-- not_implemented --></s></summary>

___

<details><summary><b>Suggestion Impact:</b></summary>The committed code updated the allowed payment statuses to include 'partially-paid' and rewrote rules, which implies aligning with the correct status value. Although the specific inline conditional block shown in the original code is no longer present (the class was refactored), the new rules explicitly use 'partially-paid', addressing the original bug.


code diff:

```diff
+            'payment_and_notes.payment_method_id' => ['nullable', 'integer', 'exists:payment_methods,id'],
+            'payment_and_notes.payment_status' => ['required', Rule::in(['not-paid', 'fully-paid', 'partially-paid'])],
+            'payment_and_notes.total_amount' => ['required', 'numeric', 'min:0'],
+            'payment_and_notes.paid_amount' => ['nullable', 'numeric', 'min:0'],
+            'payment_and_notes.notes' => ['nullable', 'string'],
+
+            'trips.first_trip.pickup_date' => ['required', 'date', 'after_or_equal:today'],
```

</details>


___

**In the payment validation logic, update the status check from <code>'partial'</code> to <br><code>'partially-paid'</code> to match the allowed values and fix the broken validation rule.**

[Modules/Booking/app/Http/Requests/LimousineBooking/Admin/LimousineBookingCreateRequest.php [280-284]](https://github.com/mitchdesigns-com/Ecral-be/pull/394/files#diff-d2ff4dab2f3850c3b0e5436cce981e8c4ece5d47b2e008cfa3c9c78ef8dae4c7R280-R284)

```diff
-} elseif ($status === 'partial') {
+} elseif ($status === 'partially-paid') {
     if (! ($paid > 0 && $paid < $total)) {
         $fail(__('Booking::limousineBooking.validation.paid_amount.partial_range'));
     }
 }
```


`[Suggestion processed]`


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a bug where the validation logic for partial payments uses an incorrect status string (`'partial'` instead of `'partially-paid'`), preventing that validation from ever executing.


</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Add service type check for extras<!-- not_implemented --></summary>

___

**Add a check to ensure the service type is 'airport' before processing round trip <br>extras, as this logic is specific to airport bookings and could cause errors for <br>other service types.**

[Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [278-293]](https://github.com/mitchdesigns-com/Ecral-be/pull/394/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R278-R293)

```diff
 // Create round trip extras if exists
 if ($serviceSelection['trip_type'] == 'round_trip' &&
+    $serviceType === 'airport' &&
     isset($tripInformation['airport_data_round_trip']['extras']) &&
     ! empty($tripInformation['airport_data_round_trip']['extras'])) {
 
     $returnTrip = $createdTrips[1] ?? null; // Second trip is return trip
     if ($returnTrip) {
         foreach ($tripInformation['airport_data_round_trip']['extras'] as $extraId) {
             $data->extras()->create([
                 'booking_type' => 'LimousineBooking',
                 'extra_id' => $extraId,
                 'trip_id' => $returnTrip->id,
             ]);
         }
     }
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly points out that the logic for round-trip extras is specific to the 'airport' service type and adds a necessary check for `serviceType === 'airport'`, preventing potential errors for other service types.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
