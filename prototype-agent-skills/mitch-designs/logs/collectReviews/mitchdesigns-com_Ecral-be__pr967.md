# mitchdesigns-com/Ecral-be #967 — Require full payment and document approval for booking completion

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/967
- **اتعمل:** 2026-03-01T14:32:48Z · **آخر تحديث:** 2026-03-12T12:43:30Z
- **الكومنتات:** 1 ملخّص مراجعة، 6 على الكود، 2 في المحادثة
- **المراجعين:** nadermohamed1998, qodo-code-review[bot], yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-03-02T09:00:55Z

## كومنتات على الكود

### `app/Console/Commands/ProcessRentalBookingsCommand.php`:70 — qodo-code-review[bot] · 2026-03-01T14:38:28Z
```diff
@@ -58,7 +58,17 @@ private function updateToCompleted(Carbon $now): void
     {
         $bookings = RentalBooking::where('dropoff_date', '<=', $now)
             ->where('status', 'in-progress')
-            ->get();
+            ->where('payment_status', 'fully-paid')
+            ->with('customer.documents')
+            ->get()
+            ->filter(function ($booking) {
+                // Check if all customer documents are approved
+                $documents = $booking->customer->documents;
+                if ($documents->isEmpty()) {
+                    return false;
+                }
+                return $documents->every(fn($doc) => $doc->status === 'approved');
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2025/12/v2-action-required.svg" height="20" alt="Action required">

1\. Rental docs check too weak <code>📎 Requirement gap</code> <code>✓ Correctness</code>

<pre>
<b><i>updateToCompleted()</i></b> only verifies that at least one customer document exists and that all existing
documents are <b><i>approved</i></b>, but it does not verify that the required document set is present (e.g.,
minimum required count/types). This can mark a booking <b><i>completed</i></b> even when required documents are
missing, violating the completion conditions.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
## Issue description
Rental booking completion currently requires only that `customer.documents` is non-empty and all uploaded docs are `approved`, which can allow completion even if required documents are missing.

## Issue Context
Other parts of the system treat customer documents as valid only when at least 2 documents exist and none are invalid (`pending`, `not_approved`, `expired`). Completion should enforce the same 'required documents' standard.

## Fix Focus Areas
- app/Console/Commands/ProcessRentalBookingsCommand.php[61-71]
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/967#discussion_r2869151497</sub>

### `app/Console/Commands/ProcessRentalBookingsCommand.php`:71 — qodo-code-review[bot] · 2026-03-01T14:38:28Z
```diff
@@ -58,7 +58,17 @@ private function updateToCompleted(Carbon $now): void
     {
         $bookings = RentalBooking::where('dropoff_date', '<=', $now)
             ->where('status', 'in-progress')
-            ->get();
+            ->where('payment_status', 'fully-paid')
+            ->with('customer.documents')
+            ->get()
+            ->filter(function ($booking) {
+                // Check if all customer documents are approved
+                $documents = $booking->customer->documents;
+                if ($documents->isEmpty()) {
+                    return false;
+                }
+                return $documents->every(fn($doc) => $doc->status === 'approved');
+            });
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2025/12/v2-action-required.svg" height="20" alt="Action required">

2\. Assets stuck booked <code>🐞 Bug</code> <code>⛯ Reliability</code>

<pre>
By preventing <b><i>in-progress</i></b>→<b><i>completed</i></b> when documents are missing/unapproved, ended bookings can
remain <b><i>in-progress</i></b>, which in turn keeps vehicles/drivers marked as <b><i>booked</i></b> indefinitely. This can
block fleet/driver availability even after the trip/dropoff has passed.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
### Issue description
Bookings that have already ended can remain in `in-progress` because completion is now gated on customer documents. Vehicle/driver availability logic uses `status = 'in-progress'` as the sole signal that an asset is actively in use, so these ended-but-not-completed bookings can keep vehicles/drivers stuck as `booked` indefinitely.

### Issue Context
- `updateToCompleted` now requires `payment_status = fully-paid` and all customer documents `approved`.
- `updateVehicleStatuses` / `updateDriverStatuses` determine booked/available solely via whether any trips belong to an `in-progress` booking.

### Fix Focus Areas
- app/Console/Commands/ProcessRentalBookingsCommand.php[57-71]
- app/Console/Commands/ProcessLimousineBookingsCommand.php[61-81]
- app/Console/Commands/ProcessRentalBookingsCommand.php[111-135]
- app/Console/Commands/ProcessLimousineBookingsCommand.php[121-175]
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/967#discussion_r2869151499</sub>

### `app/Console/Commands/ProcessLimousineBookingsCommand.php`:76 — nadermohamed1998 · 2026-03-02T08:58:37Z
```diff
@@ -61,15 +61,23 @@ private function updateToInProgress(Carbon $now): void
     private function updateToCompleted(): void
     {
         $bookings = LimousineBooking::where('status', 'in-progress')
-            ->with('trips')
+            ->where('payment_status', 'fully-paid')
+            ->with(['trips', 'customer.documents'])
             ->get()
             ->filter(function ($booking) {
                 $lastTrip = $booking->trips->sortByDesc('trip_order')->first();
                 if (!$lastTrip) {
                     return false;
                 }
                 $tripDateTime = Carbon::parse("{$lastTrip->date} {$lastTrip->time}");
-                return $tripDateTime->isPast();
+                if (!$tripDateTime->isPast()) {
+                    return false;
+                }
+                $documents = $booking->customer->documents;
```
**nadermohamed1998:** The limo has no documents please remove this from the limo command
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/967#discussion_r2871242843</sub>

### `app/Console/Commands/ProcessRentalBookingsCommand.php`:70 — nadermohamed1998 · 2026-03-02T09:00:50Z
```diff
@@ -58,7 +58,17 @@ private function updateToCompleted(Carbon $now): void
     {
         $bookings = RentalBooking::where('dropoff_date', '<=', $now)
             ->where('status', 'in-progress')
-            ->get();
+            ->where('payment_status', 'fully-paid')
+            ->with('customer.documents')
+            ->get()
+            ->filter(function ($booking) {
+                // Check if all customer documents are approved
+                $documents = $booking->customer->documents;
+                if ($documents->isEmpty()) {
+                    return false;
+                }
+                return $documents->every(fn($doc) => $doc->status === 'approved');
```
**nadermohamed1998:** The documents check should not be in this step
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/967#discussion_r2871251776</sub>

### `app/Console/Commands/ProcessLimousineBookingsCommand.php`:76 — yossef-ashraf-MD · 2026-03-02T09:24:56Z
```diff
@@ -61,15 +61,23 @@ private function updateToInProgress(Carbon $now): void
     private function updateToCompleted(): void
     {
         $bookings = LimousineBooking::where('status', 'in-progress')
-            ->with('trips')
+            ->where('payment_status', 'fully-paid')
+            ->with(['trips', 'customer.documents'])
             ->get()
             ->filter(function ($booking) {
                 $lastTrip = $booking->trips->sortByDesc('trip_order')->first();
                 if (!$lastTrip) {
                     return false;
                 }
                 $tripDateTime = Carbon::parse("{$lastTrip->date} {$lastTrip->time}");
-                return $tripDateTime->isPast();
+                if (!$tripDateTime->isPast()) {
+                    return false;
+                }
+                $documents = $booking->customer->documents;
```
**yossef-ashraf-MD:** done
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/967#discussion_r2871350205</sub>

### `app/Console/Commands/ProcessRentalBookingsCommand.php`:70 — yossef-ashraf-MD · 2026-03-02T09:25:03Z
```diff
@@ -58,7 +58,17 @@ private function updateToCompleted(Carbon $now): void
     {
         $bookings = RentalBooking::where('dropoff_date', '<=', $now)
             ->where('status', 'in-progress')
-            ->get();
+            ->where('payment_status', 'fully-paid')
+            ->with('customer.documents')
+            ->get()
+            ->filter(function ($booking) {
+                // Check if all customer documents are approved
+                $documents = $booking->customer->documents;
+                if ($documents->isEmpty()) {
+                    return false;
+                }
+                return $documents->every(fn($doc) => $doc->status === 'approved');
```
**yossef-ashraf-MD:** done
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/967#discussion_r2871350713</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-03-01T14:32:59Z
<h3>Review Summary by Qodo</h3>

Require full payment and document approval for booking completion

<code>🐞 Bug fix</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>Walkthroughs</h3>

<details open>
<summary>Description</summary>

<br/>

<pre>
• Add payment status validation to prevent incomplete payment bookings from completing
• Require all customer documents to be approved before marking bookings as completed
• Eager load customer documents relationship for both rental and limousine bookings
• Apply consistent completion logic across rental and limousine booking commands
</pre>
</details>

<details>
<summary>Diagram</summary>

<br/>

>
```mermaid
flowchart LR
  A["Booking Status Check"] --> B["Payment Status = Fully-Paid?"]
  B -->|No| C["Skip Booking"]
  B -->|Yes| D["Load Customer Documents"]
  D --> E["All Documents Approved?"]
  E -->|No| C
  E -->|Yes| F["Mark as Completed"]
```



</details>




<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>File Changes</h3>

<details>
<summary>1. app/Console/Commands/ProcessRentalBookingsCommand.php
 <code>🐞 Bug fix</code> <code> +11/-1 </code>  </summary>  

<br/>

>Add payment and document validation to rental completion
><pre>
>• Added <b><i>payment_status = &#x27;fully-paid&#x27;</i></b> filter to rental booking completion query
>• Eager load <b><i>customer.documents</i></b> relationship for document validation
>• Implement document approval check in filter callback to ensure all documents have `status =
>  &#x27;approved&#x27;`
>• Return false if no documents exist or any document is not approved
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/967/files#diff-6056cd136e7f4d43970088ff3abc978ee90cf41abc48fbbb74bdf25abd207beb'> app/Console/Commands/ProcessRentalBookingsCommand.php
 </a>
<hr/>

</details>

<details>
<summary>2. app/Console/Commands/ProcessLimousineBookingsCommand.php
 <code>🐞 Bug fix</code> <code> +10/-2 </code>  </summary>  

<br/>

>Add payment and document validation to limousine completion
><pre>
>• Added <b><i>payment_status = &#x27;fully-paid&#x27;</i></b> filter to limousine booking completion query
>• Eager load <b><i>customer.documents</i></b> alongside existing <b><i>trips</i></b> relationship
>• Implement document approval check in filter callback to validate all documents are approved
>• Refactor trip datetime check logic for clarity and add document validation
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/967/files#diff-abc2ca166b2a1d8839748dd634a49f4679158504b37bbadd96ba1f2f7b84af37'> app/Console/Commands/ProcessLimousineBookingsCommand.php
 </a>
<hr/>

</details>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### qodo-code-review[bot] · 2026-03-01T14:33:00Z
<h3>Code Review by Qodo</h3>

<code>🐞 Bugs (2)</code>  <code>📘 Rule violations (0)</code>  <code>📎 Requirement gaps (1)</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

<details>
<summary>  1.  <s>Rental docs check too weak</s> ☑ <code>📎 Requirement gap</code> <code>✓ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
><b><i>updateToCompleted()</i></b> only verifies that at least one customer document exists and that all existing
>documents are <b><i>approved</i></b>, but it does not verify that the required document set is present (e.g.,
>minimum required count/types). This can mark a booking <b><i>completed</i></b> even when required documents are
>missing, violating the completion conditions.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[app/Console/Commands/ProcessRentalBookingsCommand.php[R66-70]](https://github.com/mitchdesigns-com/Ecral-be/pull/967/files#diff-6056cd136e7f4d43970088ff3abc978ee90cf41abc48fbbb74bdf25abd207bebR66-R70)</code>
>
>```diff
>+                $documents = $booking->customer->documents;
>+                if ($documents->isEmpty()) {
>+                    return false;
>+                }
>+                return $documents->every(fn($doc) => $doc->status === 'approved');
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>Compliance ID 1 requires completion only when all required documents are approved; the new rental
>completion logic allows completion as long as there is at least one document and all uploaded
>documents are approved, without ensuring required documents exist. Elsewhere in the codebase,
>document validity is treated as requiring at least 2 documents and none invalid, indicating a
>stricter &#x27;required documents&#x27; expectation than <b><i>isEmpty()</i></b>.
></pre>
>
> <code>Automatically set booking status to Completed when completion conditions are met</code>
> <code>[app/Console/Commands/ProcessRentalBookingsCommand.php[66-70]](https://github.com/mitchdesigns-com/Ecral-be/blob/4c7e9c3bf5e6b3fe3c819b157448d50eeb046d28/app/Console/Commands/ProcessRentalBookingsCommand.php/#L66-L70)</code>
> <code>[Modules/Payment/app/Http/Services/Site/MpgsService.php[295-300]](https://github.com/mitchdesigns-com/Ecral-be/blob/4c7e9c3bf5e6b3fe3c819b157448d50eeb046d28/Modules/Payment/app/Http/Services/Site/MpgsService.php/#L295-L300)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>Rental booking completion currently requires only that `customer.documents` is non-empty and all uploaded docs are `approved`, which can allow completion even if required documents are missing.
>## Issue Context
>Other parts of the system treat customer documents as valid only when at least 2 documents exist and none are invalid (`pending`, `not_approved`, `expired`). Completion should enforce the same &amp;#x27;required documents&amp;#x27; standard.
>## Fix Focus Areas
>- app/Console/Commands/ProcessRentalBookingsCommand.php[61-71]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  2.  <s>Assets stuck booked</s> ☑ <code>🐞 Bug</code> <code>⛯ Reliability</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>By preventing <b><i>in-progress</i></b>→<b><i>completed</i></b> when documents are missing/unapproved, ended bookings can
>remain <b><i>in-progress</i></b>, which in turn keeps vehicles/drivers marked as <b><i>booked</i></b> indefinitely. This can
>block fleet/driver availability even after the trip/dropoff has passed.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[app/Console/Commands/ProcessRentalBookingsCommand.php[R59-71]](https://github.com/mitchdesigns-com/Ecral-be/pull/967/files#diff-6056cd136e7f4d43970088ff3abc978ee90cf41abc48fbbb74bdf25abd207bebR59-R71)</code>
>
>```diff
>        $bookings = RentalBooking::where('dropoff_date', '<=', $now)
>            ->where('status', 'in-progress')
>-            ->get();
>+            ->where('payment_status', 'fully-paid')
>+            ->with('customer.documents')
>+            ->get()
>+            ->filter(function ($booking) {
>+                // Check if all customer documents are approved
>+                $documents = $booking->customer->documents;
>+                if ($documents->isEmpty()) {
>+                    return false;
>+                }
>+                return $documents->every(fn($doc) => $doc->status === 'approved');
>+            });
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>Completion is now gated on customer documents being present and all <b><i>approved</i></b>, meaning some
>bookings that have ended will never transition out of <b><i>in-progress</i></b>. Vehicle/driver release is
>derived from whether any trips belong to an <b><i>in-progress</i></b> booking (not from dates), so such bookings
>will keep assets stuck as <b><i>booked</i></b>. Additionally, rental bookings can be created as <b><i>confirmed</i></b> even
>when the customer has zero documents (because <b><i>invalid()-&gt;exists()</i></b> is false on an empty relation),
>and <b><i>updateToInProgress</i></b> doesn’t check documents—so these bookings can still enter <b><i>in-progress</i></b> and
>then be unable to complete.
></pre>
>
> <code>[app/Console/Commands/ProcessRentalBookingsCommand.php[57-71]](https://github.com/mitchdesigns-com/Ecral-be/blob/4c7e9c3bf5e6b3fe3c819b157448d50eeb046d28/app/Console/Commands/ProcessRentalBookingsCommand.php/#L57-L71)</code>
> <code>[app/Console/Commands/ProcessLimousineBookingsCommand.php[61-81]](https://github.com/mitchdesigns-com/Ecral-be/blob/4c7e9c3bf5e6b3fe3c819b157448d50eeb046d28/app/Console/Commands/ProcessLimousineBookingsCommand.php/#L61-L81)</code>
> <code>[app/Console/Commands/ProcessRentalBookingsCommand.php[45-54]](https://github.com/mitchdesigns-com/Ecral-be/blob/4c7e9c3bf5e6b3fe3c819b157448d50eeb046d28/app/Console/Commands/ProcessRentalBookingsCommand.php/#L45-L54)</code>
> <code>[app/Console/Commands/ProcessRentalBookingsCommand.php[111-135]](https://github.com/mitchdesigns-com/Ecral-be/blob/4c7e9c3bf5e6b3fe3c819b157448d50eeb046d28/app/Console/Commands/ProcessRentalBookingsCommand.php/#L111-L135)</code>
> <code>[app/Console/Commands/ProcessLimousineBookingsCommand.php[121-173]](https://github.com/mitchdesigns-com/Ecral-be/blob/4c7e9c3bf5e6b3fe3c819b157448d50eeb046d28/app/Console/Commands/ProcessLimousineBookingsCommand.php/#L121-L173)</code>
> <code>[Modules/Booking/app/Http/Services/Admin/RentalBookingService.php[222-225]](https://github.com/mitchdesigns-com/Ecral-be/blob/4c7e9c3bf5e6b3fe3c819b157448d50eeb046d28/Modules/Booking/app/Http/Services/Admin/RentalBookingService.php/#L222-L225)</code>
> <code>[Modules/Users/app/Models/Document.php[34-41]](https://github.com/mitchdesigns-com/Ecral-be/blob/4c7e9c3bf5e6b3fe3c819b157448d50eeb046d28/Modules/Users/app/Models/Document.php/#L34-L41)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>Bookings that have already ended can remain in `in-progress` because completion is now gated on customer documents. Vehicle/driver availability logic uses `status = &amp;#x27;in-progress&amp;#x27;` as the sole signal that an asset is actively in use, so these ended-but-not-completed bookings can keep vehicles/drivers stuck as `booked` indefinitely.
>### Issue Context
>- `updateToCompleted` now requires `payment_status = fully-paid` and all customer documents `approved`.
>- `updateVehicleStatuses` / `updateDriverStatuses` determine booked/available solely via whether any trips belong to an `in-progress` booking.
>### Fix Focus Areas
>- app/Console/Commands/ProcessRentalBookingsCommand.php[57-71]
>- app/Console/Commands/ProcessLimousineBookingsCommand.php[61-81]
>- app/Console/Commands/ProcessRentalBookingsCommand.php[111-135]
>- app/Console/Commands/ProcessLimousineBookingsCommand.php[121-175]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/review-recommended.png" height="20" alt="Remediation recommended">

<details>
<summary>  3.  <s>DB-filter documents</s> ☑ <code>🐞 Bug</code> <code>➹ Performance</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>The new document approval requirement is applied via <b><i>-&gt;get()-&gt;filter(...)</i></b>, which loads all
>candidate bookings and all related documents into memory before filtering. This can be pushed to the
>database with <b><i>whereHas</i></b>/<b><i>whereDoesntHave</i></b> to reduce memory and execution time for the hourly
>scheduler jobs.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[app/Console/Commands/ProcessLimousineBookingsCommand.php[R64-80]](https://github.com/mitchdesigns-com/Ecral-be/pull/967/files#diff-abc2ca166b2a1d8839748dd634a49f4679158504b37bbadd96ba1f2f7b84af37R64-R80)</code>
>
>```diff
>+            ->where('payment_status', 'fully-paid')
>+            ->with(['trips', 'customer.documents'])
>            ->get()
>            ->filter(function ($booking) {
>                $lastTrip = $booking->trips->sortByDesc('trip_order')->first();
>                if (!$lastTrip) {
>                    return false;
>                }
>                $tripDateTime = Carbon::parse("{$lastTrip->date} {$lastTrip->time}");
>-                return $tripDateTime->isPast();
>+                if (!$tripDateTime->isPast()) {
>+                    return false;
>+                }
>+                $documents = $booking->customer->documents;
>+                if ($documents->isEmpty()) {
>+                    return false;
>+                }
>+                return $documents->every(fn($doc) => $doc->status === 'approved');
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>Both commands eager-load <b><i>customer.documents</i></b>, call <b><i>get()</i></b>, and then filter in PHP for non-empty
>docs and all <b><i>approved</i></b>. Since these commands are scheduled hourly, doing this in-memory on growing
>datasets can become costly; equivalent conditions can be expressed in SQL to reduce loaded
>rows/relations.
></pre>
>
> <code>[app/Console/Commands/ProcessRentalBookingsCommand.php[59-71]](https://github.com/mitchdesigns-com/Ecral-be/blob/4c7e9c3bf5e6b3fe3c819b157448d50eeb046d28/app/Console/Commands/ProcessRentalBookingsCommand.php/#L59-L71)</code>
> <code>[app/Console/Commands/ProcessLimousineBookingsCommand.php[63-81]](https://github.com/mitchdesigns-com/Ecral-be/blob/4c7e9c3bf5e6b3fe3c819b157448d50eeb046d28/app/Console/Commands/ProcessLimousineBookingsCommand.php/#L63-L81)</code>
> <code>[routes/console.php[6-9]](https://github.com/mitchdesigns-com/Ecral-be/blob/4c7e9c3bf5e6b3fe3c819b157448d50eeb046d28/routes/console.php/#L6-L9)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>The booking completion selection loads all candidate bookings (and their documents) into memory and then filters in PHP. This is avoidable because the document rules are expressible in SQL.
>### Issue Context
>- Both commands are scheduled hourly.
>- Document eligibility rules:
> - customer must have at least one document
> - all documents must be `approved`
>### Fix Focus Areas
>- app/Console/Commands/ProcessRentalBookingsCommand.php[57-71]
>- app/Console/Commands/ProcessLimousineBookingsCommand.php[61-81]
>- routes/console.php[6-9]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">
<pre>ⓘ The new review experience is currently in Beta. <a href="https://docs.qodo.ai/qodo-documentation/code-review">Learn more</a></pre>
<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>
