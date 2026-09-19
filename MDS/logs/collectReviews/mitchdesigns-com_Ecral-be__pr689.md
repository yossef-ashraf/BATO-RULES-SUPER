# mitchdesigns-com/Ecral-be #689 — feat: Add daily scheduled command to update rental and limousine booking and vehicle statuses, introducing a new RentalBookingTrip model.

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/689
- **اتعمل:** 2025-12-07T10:20:05Z · **آخر تحديث:** 2025-12-09T11:45:23Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-12-07T10:20:49Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/ef41c3f44736049c89dfb45d02b36b314183a95e -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td>🟢</td><td><details><summary><strong>No security concerns identified</strong></summary>
No security vulnerabilities detected by AI analysis. Human verification advised for critical code.
</details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary>🎫 <strong>No ticket provided </strong></summary>


- [ ] Create ticket/issue <!-- /create_ticket --create_ticket=true -->

</details></td></tr>
<tr><td colspan='2'><strong>Codebase Duplication Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>Codebase context is not defined </strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/core-abilities/rag_context_enrichment/'>guide</a> to enable codebase context checks.

</details></td></tr>
<tr><td colspan='2'><strong>Custom Compliance</strong></td></tr>
<tr><td rowspan=2>🟢</td><td>
<details><summary><strong>Generic: Meaningful Naming and Self-Documenting Code</strong></summary><br>

**Objective:** Ensure all identifiers clearly express their purpose and intent, making code <br>self-documenting<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=4>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/689/files#diff-bfbfccf136ddff325ed09ad164c65220cedc44d1dad60636973c3247ece9420dR48-R106'><strong>Missing audit logs</strong></a>: The command performs critical status transitions for bookings and vehicles but only uses <br>console info logs without structured audit entries including user/system actor, <br>timestamps, action, and outcome.<br>
<details open><summary>Referred Code</summary>

```php
foreach ($limousineToStart as $booking) {
    $booking->update(['status' => 'in-progress']);
    $this->info("Limousine Booking {$booking->booking_number} started.");
}

$limousineToComplete = LimousineBooking::where('status', 'in-progress')
    ->whereDoesntHave('trips', function ($query) use ($today) {
        $query->whereDate('date', '>=', $today);
    })->get();

foreach ($limousineToComplete as $booking) {
    $booking->update(['status' => 'completed']);
    $this->info("Limousine Booking {$booking->booking_number} completed.");
}

// Rental Bookings
$rentalToStart = RentalBooking::where('status', 'confirmed')
    ->where('pickup_date', '<=', $now)
    ->get();

foreach ($rentalToStart as $booking) {


 ... (clipped 38 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/689/files#diff-bfbfccf136ddff325ed09ad164c65220cedc44d1dad60636973c3247ece9420dR109-R113'><strong>Generic catch block</strong></a>: Errors during the transaction are caught with a generic message and without logging <br>contextual details (e.g., booking IDs processed) or handling edge cases like null <br>vehicle_ids, potentially hindering debugging.<br>
<details open><summary>Referred Code</summary>

```php
    $this->info('Booking and vehicle status updates completed successfully.');

} catch (\Exception $e) {
    $this->error('An error occurred: ' . $e->getMessage());
}
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/689/files#diff-bfbfccf136ddff325ed09ad164c65220cedc44d1dad60636973c3247ece9420dR111-R113'><strong>Error detail exposure</strong></a>: The command outputs the raw exception message to the console which might expose internal <br>details; it should emit a generic message and log detailed info internally.<br>
<details open><summary>Referred Code</summary>

```php
} catch (\Exception $e) {
    $this->error('An error occurred: ' . $e->getMessage());
}
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/689/files#diff-bfbfccf136ddff325ed09ad164c65220cedc44d1dad60636973c3247ece9420dR35-R107'><strong>Unstructured logs</strong></a>: The command uses unstructured console messages rather than structured logs and does not <br>ensure sensitive fields are excluded when referencing bookings or vehicles.<br>
<details open><summary>Referred Code</summary>

```php
$this->info('Starting booking and vehicle status updates...');

try {
    DB::transaction(function () {
        $today = Carbon::today();
        $now = Carbon::now();

        // Limousine Bookings
        $limousineToStart = LimousineBooking::where('status', 'confirmed')
            ->whereHas('trips', function ($query) use ($today) {
                $query->whereDate('date', '<=', $today);
            })->get();

        foreach ($limousineToStart as $booking) {
            $booking->update(['status' => 'in-progress']);
            $this->info("Limousine Booking {$booking->booking_number} started.");
        }

        $limousineToComplete = LimousineBooking::where('status', 'in-progress')
            ->whereDoesntHave('trips', function ($query) use ($today) {
                $query->whereDate('date', '>=', $today);


 ... (clipped 52 lines)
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

### qodo-code-review[bot] · 2025-12-07T10:21:50Z
## PR Code Suggestions ✨

<!-- ef41c3f -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>✅ <s>Avoid using a batch job</s></summary>

___

<details><summary><b>Suggestion Impact:</b></summary>The commit removes the UpdateBookingStatusesCommand entirely, eliminating the batch job approach. This aligns with the suggestion to avoid using a scheduled command, though the commit does not show the addition of dynamic accessors.


code diff:

```diff
@@ -1,115 +1 @@
-<?php
 
-namespace App\Console\Commands;
-
-use Illuminate\Console\Command;
-use Modules\Booking\Models\LimousineBooking;
-use Modules\Booking\Models\RentalBooking;
-use Modules\Vehicles\Models\Vehicle;
-use Modules\Booking\Models\LimousineBookingTrip;
-use Modules\Booking\Models\RentalBookingTrip;
-use Illuminate\Support\Facades\DB;
-use Carbon\Carbon;
-
-class UpdateBookingStatusesCommand extends Command
-{
-    /**
-     * The name and signature of the console command.
-     *
-     * @var string
-     */
-    protected $signature = 'booking:update-status';
-
-    /**
-     * The console command description.
-     *
-     * @var string
-     */
-    protected $description = 'Updates the status of bookings and vehicles based on trip dates';
-
-    /**
-     * Execute the console command.
-     */
-    public function handle()
-    {
-        $this->info('Starting booking and vehicle status updates...');
-
-        try {
-            DB::transaction(function () {
-                $today = Carbon::today();
-                $now = Carbon::now();
-
-                // Limousine Bookings
-                $limousineToStart = LimousineBooking::where('status', 'confirmed')
-                    ->whereHas('trips', function ($query) use ($today) {
-                        $query->whereDate('date', '<=', $today);
-                    })->get();
-
-                foreach ($limousineToStart as $booking) {
-                    $booking->update(['status' => 'in-progress']);
-                    $this->info("Limousine Booking {$booking->booking_number} started.");
-                }
-
-                $limousineToComplete = LimousineBooking::where('status', 'in-progress')
-                    ->whereDoesntHave('trips', function ($query) use ($today) {
-                        $query->whereDate('date', '>=', $today);
-                    })->get();
-
-                foreach ($limousineToComplete as $booking) {
-                    $booking->update(['status' => 'completed']);
-                    $this->info("Limousine Booking {$booking->booking_number} completed.");
-                }
-
-                // Rental Bookings
-                $rentalToStart = RentalBooking::where('status', 'confirmed')
-                    ->where('pickup_date', '<=', $now)
-                    ->get();
-
-                foreach ($rentalToStart as $booking) {
-                    $booking->update(['status' => 'in-progress']);
-                    $this->info("Rental Booking {$booking->number} started.");
-                }
-
-                $rentalToComplete = RentalBooking::where('status', 'in-progress')
-                    ->where('dropoff_date', '<', $now)
-                    ->get();
-
-                foreach ($rentalToComplete as $booking) {
-                    $booking->update(['status' => 'completed']);
-                    $this->info("Rental Booking {$booking->number} completed.");
-                }
-
-                // Vehicle Statuses
-                $activeLimoVehicleIds = LimousineBookingTrip::whereHas('booking', function ($q) {
-                    $q->where('status', 'in-progress');
-                })->pluck('vehicle_id')->toArray();
-
-                $activeRentalVehicleIds = RentalBookingTrip::whereHas('booking', function ($q) {
-                    $q->where('status', 'in-progress');
-                })->pluck('vehicle_id')->toArray();
-
-                $allActiveVehicleIds = array_unique(array_merge($activeLimoVehicleIds, $activeRentalVehicleIds));
-                $allActiveVehicleIds = array_filter($allActiveVehicleIds);
-
-                if (!empty($allActiveVehicleIds)) {
-                    Vehicle::whereIn('id', $allActiveVehicleIds)
-                        ->where('status', '!=', 'booked')
-                        ->update(['status' => 'booked']);
-
-                    $this->info(count($allActiveVehicleIds) . " vehicles marked as booked.");
-                }
-
-                Vehicle::whereNotIn('id', $allActiveVehicleIds)
-                    ->where('status', 'booked')
-                    ->update(['status' => 'available']);
-
-                $this->info("Released unused booked vehicles to available.");
-            });
-
-            $this->info('Booking and vehicle status updates completed successfully.');
-
-        } catch (\Exception $e) {
-            $this->error('An error occurred: ' . $e->getMessage());
-        }
-    }
-}
```

</details>


___

**Instead of using a daily scheduled command that causes data lag, calculate <br>booking and vehicle statuses dynamically at runtime. This can be achieved using <br>model accessors to provide real-time accuracy and eliminate the need for the <br>batch job.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/689/files#diff-bfbfccf136ddff325ed09ad164c65220cedc44d1dad60636973c3247ece9420dR14-R115">app/Console/Commands/UpdateBookingStatusesCommand.php [14-115]</a>
</summary>



```php
class UpdateBookingStatusesCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'booking:update-status';

    /**

 ... (clipped 92 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// app/Console/Commands/UpdateBookingStatusesCommand.php
class UpdateBookingStatusesCommand extends Command
{
    public function handle()
    {
        DB::transaction(function () {
            // ... logic to find and update limousine bookings ...

            $rentalToStart = RentalBooking::where('status', 'confirmed')
                ->where('pickup_date', '<=', Carbon::now())
                ->get();
            foreach ($rentalToStart as $booking) {
                $booking->update(['status' => 'in-progress']);
            }

            // ... logic to find and update vehicles ...
        });
    }
}

// routes/console.php
Schedule::command('booking:update-status')->daily();

```



#### After:
```php
// Modules/Booking/app/Models/RentalBooking.php
use Illuminate\Database\Eloquent\Casts\Attribute;

class RentalBooking extends Model
{
    // The scheduled command is removed.
    // Status is calculated dynamically when accessed.
    protected function status(): Attribute
    {
        return Attribute::make(
            get: fn ($value) => {
                if ($value === 'confirmed' && now()->gte($this->pickup_date)) {
                    return 'in-progress';
                }
                if ($value === 'in-progress' && now()->gt($this->dropoff_date)) {
                    return 'completed';
                }
                return $value;
            },
        );
    }
}

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This suggestion addresses a critical architectural flaw, as the batch job approach introduces data staleness of up to 24 hours, which is significant for a booking system. The proposed alternative of dynamic calculation is a much more robust and accurate solution.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Align fillable property with relationship key</summary>

___

**Update the <code>$fillable</code> array in <code>RentalBookingTrip</code> to use <code>rental_booking_id</code> instead <br>of <code>booking_id</code> to align with the foreign key defined in the <code>booking</code> relationship.**

[Modules/Booking/app/Models/RentalBookingTrip.php [15-20]](https://github.com/mitchdesigns-com/Ecral-be/pull/689/files#diff-c280b0bd98cbf5bea4c7487399d8b651feb897e4b8968bb242b8da5c4d84bcc8R15-R20)

```diff
-protected $fillable = ['number', 'booking_id', 'vehicle_id', 'driver_id', 'status'];
+protected $fillable = ['number', 'rental_booking_id', 'vehicle_id', 'driver_id', 'status'];
 
 public function booking(): BelongsTo
 {
     return $this->belongsTo(RentalBooking::class, 'rental_booking_id');
 }
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a data integrity issue where the `$fillable` property was not updated to match the new explicit foreign key `rental_booking_id`, which would cause mass assignment to fail.

</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Use mass update for better performance<!-- not_implemented --></summary>

___

**To improve performance, replace the <code>get()</code> and <code>foreach</code> loop for updating <br>limousine bookings with a single mass <code>update()</code> query.**

[app/Console/Commands/UpdateBookingStatusesCommand.php [43-51]](https://github.com/mitchdesigns-com/Ecral-be/pull/689/files#diff-bfbfccf136ddff325ed09ad164c65220cedc44d1dad60636973c3247ece9420dR43-R51)

```diff
-$limousineToStart = LimousineBooking::where('status', 'confirmed')
+$limousineToStartQuery = LimousineBooking::where('status', 'confirmed')
     ->whereHas('trips', function ($query) use ($today) {
         $query->whereDate('date', '<=', $today);
-    })->get();
+    });
 
-foreach ($limousineToStart as $booking) {
-    $booking->update(['status' => 'in-progress']);
-    $this->info("Limousine Booking {$booking->booking_number} started.");
+$count = $limousineToStartQuery->update(['status' => 'in-progress']);
+
+if ($count > 0) {
+    $this->info("{$count} Limousine Bookings started.");
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly proposes a performance improvement by replacing a loop of individual updates with a single, more efficient mass update query, though it changes the logging behavior.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
