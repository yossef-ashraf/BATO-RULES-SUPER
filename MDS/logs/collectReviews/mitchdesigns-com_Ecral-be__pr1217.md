# mitchdesigns-com/Ecral-be #1217 — Hotfix/recheck reports

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/1217
- **اتعمل:** 2026-06-01T11:59:00Z · **آخر تحديث:** 2026-06-01T12:42:13Z
- **الكومنتات:** 0 ملخّص مراجعة، 2 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات على الكود

### `Modules/Vehicles/app/Http/Repositories/VehicleRepository.php`:279 — qodo-code-review[bot] · 2026-06-01T12:03:23Z
```diff
@@ -255,7 +274,18 @@ public function getVehiclesSummaryForReport(array $filters = []): object
             $query->whereBetween('created_at', [$filters['date_from'], $filters['date_to']]);
         }
 
-        return $query->first();
+        $summary = $query->first();
+        $rentalVehicleIds = DB::table('rental_booking_trips as rbt')
+            ->join('rental_bookings as rb', 'rbt.rental_booking_id', '=', 'rb.id')
+            ->where('rb.status', 'confirmed')
+            ->pluck('rbt.vehicle_id');
+
+        $limoVehicleIds = DB::table('limousine_booking_trips as lbt')
+            ->join('limousine_bookings as lb', 'lbt.booking_id', '=', 'lb.id')
+            ->where('lb.status', 'confirmed')
+            ->pluck('lbt.vehicle_id');
+        $summary->rented_vehicles = $rentalVehicleIds->merge($limoVehicleIds)->count();
+        return $summary;
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

1\. Rented vehicles overcounted <code>🐞 Bug</code> <code>≡ Correctness</code>

<pre>
VehicleRepository::getVehiclesSummaryForReport() sets rented_vehicles by plucking trip vehicle_id
values and counting them, which double-counts vehicles when multiple trip rows exist per vehicle and
can significantly inflate the metric. It also ignores the provided date filters and loads
potentially large ID lists into PHP memory.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
## Issue description
`getVehiclesSummaryForReport()` computes `rented_vehicles` via `pluck()->merge()->count()`, which counts duplicate `vehicle_id` values (multiple trips per vehicle and/or repeated rows) and does not apply the report date filters. This produces incorrect summary metrics and is inefficient due to transferring all IDs to PHP.

## Issue Context
- Trip tables (`rental_booking_trips`, `limousine_booking_trips`) can have multiple rows per `vehicle_id`, so counting plucked IDs overcounts.
- The report supports date filters (used elsewhere in reports), but the rented calculation currently ignores them.

## Fix Focus Areas
- Modules/Vehicles/app/Http/Repositories/VehicleRepository.php[277-288]

## Suggested fix
- Compute the count in SQL using a `UNION` (distinct by default) of `vehicle_id` from confirmed rental + limo trips, then `COUNT(*)`.
- Apply the same date filters to `rb.created_at` and `lb.created_at` when `date_from/date_to` are present.
- Avoid `pluck()`; use `count()`/`selectRaw()`.

Example approach (sketch):
- Build two queries selecting `vehicle_id` from confirmed bookings, optionally filtered by date.
- `union()` them and count rows from the union subquery.
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1217#discussion_r3333953786</sub>

### `Modules/Vehicles/app/Http/Repositories/VehicleRepository.php`:238 — qodo-code-review[bot] · 2026-06-01T12:03:23Z
```diff
@@ -217,6 +217,22 @@ public function getVehiclesListForReport(array $filters = [], int $perPage = 20)
     {
         $langId = 1;
 
+        $confirmedBookedQuery = DB::table(DB::raw('(
+            SELECT v2.vehicle_type_id, rbt2.vehicle_id
+            FROM rental_booking_trips rbt2
+            INNER JOIN rental_bookings rb2 ON rbt2.rental_booking_id = rb2.id
+            INNER JOIN vehicles v2 ON rbt2.vehicle_id = v2.id
+            WHERE rb2.status = "confirmed"
+            UNION
+            SELECT v3.vehicle_type_id, lbt2.vehicle_id
+            FROM limousine_booking_trips lbt2
+            INNER JOIN limousine_bookings lb2 ON lbt2.booking_id = lb2.id
+            INNER JOIN vehicles v3 ON lbt2.vehicle_id = v3.id
+            WHERE lb2.status = "confirmed"
+        ) as confirmed_vehicles'))
+            ->select('vehicle_type_id', DB::raw('COUNT(DISTINCT vehicle_id) as booked_count'))
+            ->groupBy('vehicle_type_id');
+
         $query = DB::table('vehicle_types as vt')
             ->leftJoin('vehicle_type_translations as vtt', function ($join) use ($langId) {
                 $join->on('vt.id', '=', 'vtt.vehicle_type_id')
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

2\. Booked count ignores filters <code>🐞 Bug</code> <code>≡ Correctness</code>

<pre>
getVehiclesListForReport() computes booked_count in a subquery without applying date_from/date_to
filters, while other list metrics are filtered by rb.created_at. In filtered reports this makes
booked_count (and the derived status) inconsistent with total_rentals/revenue for the selected
period.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
## Issue description
`booked_count` is calculated from confirmed bookings in a subquery, but the query does not apply `date_from/date_to` filters. The outer list query applies date filtering (currently on `rb.created_at`), so the response mixes time windows across fields.

## Issue Context
The list endpoint returns multiple metrics (rentals, revenue, booked_count) and should use a consistent filter window when filters are provided.

## Fix Focus Areas
- Modules/Vehicles/app/Http/Repositories/VehicleRepository.php[220-235]
- Modules/Vehicles/app/Http/Repositories/VehicleRepository.php[258-260]

## Suggested fix
- If `date_from/date_to` are set, add matching `WHERE ... BETWEEN ...` conditions inside the confirmed bookings subquery for both:
  - `rb2.created_at` in the rental half
  - `lb2.created_at` in the limousine half
- Consider moving the date filtering logic into aggregated subqueries (instead of filtering on a left-joined `rb.created_at`) so vehicle types without bookings in-range don’t get unintentionally filtered out.
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1217#discussion_r3333953794</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-06-01T11:59:15Z
<h3>Review Summary by Qodo</h3>

Implement office status field and fix reports data logic

<code>✨ Enhancement</code> <code>🐞 Bug fix</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>Walkthroughs</h3>

<details open>
<summary>Description</summary>

<br/>

<pre>
• Add office status field to database and reports with active/inactive values
• Fix vehicle report status calculation based on actual vehicle counts
• Update driver status terminology from &#x27;booked&#x27; to &#x27;on_trip&#x27; for clarity
• Remove hardcoded/calculated fields: employees, total_employees, avg_rating
• Implement rented vehicles calculation from confirmed bookings
</pre>
</details>

<details>
<summary>Diagram</summary>

<br/>

```mermaid
flowchart LR
  A["Office Status Field"] --> B["Database Migration"]
  B --> C["Office Reports Updated"]
  D["Vehicle Report Logic"] --> E["Status Based on Counts"]
  E --> F["Rented Vehicles Calculation"]
  G["Driver Status Update"] --> H["'booked' to 'on_trip'"]
  C --> I["Remove Hardcoded Fields"]
  F --> I

```

</details>




<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>File Changes</h3>

<details>
<summary>1. Modules/Reports/app/Http/Services/OfficeReportService.php
 <code>🐞 Bug fix</code> <code> +1/-3 </code>  </summary>  

<br/>

>Remove hardcoded status and employees fields
>
><a href="https://github.com/mitchdesigns-com/Ecral-be/pull/1217/files#diff-3cdddd782025e9207dab6238662b1165bba07196b442142cba16c3fe590506ae"> Modules/Reports/app/Http/Services/OfficeReportService.php
 </a>
<hr/>

</details>

<details>
<summary>2. Modules/Reports/app/Http/Services/VehicleReportService.php
 <code>🐞 Bug fix</code> <code> +14/-22 </code>  </summary>  

<br/>

>Fix vehicle status calculation and rented vehicles logic
>
><a href="https://github.com/mitchdesigns-com/Ecral-be/pull/1217/files#diff-b2a0253463d072a4c90e55a12a317d0875dc16a0f44090cb07da99f5a83c43e5"> Modules/Reports/app/Http/Services/VehicleReportService.php
 </a>
<hr/>

</details>

<details>
<summary>3. Modules/Setting/app/Http/Repositories/OfficeRepository.php
 <code>✨ Enhancement</code> <code> +3/-5 </code>  </summary>  

<br/>

>Add status field to office queries and calculations
>
><a href="https://github.com/mitchdesigns-com/Ecral-be/pull/1217/files#diff-47d51c3c7f818cbf7709b102b442bcdae90feab4afdae081e969b24bb224dcca"> Modules/Setting/app/Http/Repositories/OfficeRepository.php
 </a>
<hr/>

</details>

<details><summary><ins><strong>View more (6)</strong></ins></summary><br/>
<details>
<summary>4. Modules/Setting/app/Http/Requests/Office/Admin/OfficeCreateRequest.php
 <code>✨ Enhancement</code> <code> +1/-0 </code>  </summary>  

<br/>

>Add status validation to office creation request
>
><a href="https://github.com/mitchdesigns-com/Ecral-be/pull/1217/files#diff-87800952a0880ca0b5785c36bd79de3275d68171898b4fd115d05457b2332bc6"> Modules/Setting/app/Http/Requests/Office/Admin/OfficeCreateRequest.php
 </a>
<hr/>

</details>

<details>
<summary>5. Modules/Setting/app/Http/Requests/Office/Admin/OfficeUpdateRequest.php
 <code>✨ Enhancement</code> <code> +1/-0 </code>  </summary>  

<br/>

>Add status validation to office update request
>
><a href="https://github.com/mitchdesigns-com/Ecral-be/pull/1217/files#diff-5a88519ce7f03fd71d8ed25e7c80a67469c643db989c643012bea207e8266687"> Modules/Setting/app/Http/Requests/Office/Admin/OfficeUpdateRequest.php
 </a>
<hr/>

</details>

<details>
<summary>6. Modules/Setting/app/Transformers/OfficeResource.php
 <code>✨ Enhancement</code> <code> +1/-0 </code>  </summary>  

<br/>

>Include status field in office resource response
>
><a href="https://github.com/mitchdesigns-com/Ecral-be/pull/1217/files#diff-5ee9c603472de1914d2d4a2170bd5ef6c2bb12b51069ca990a6f5fbb1b0365e4"> Modules/Setting/app/Transformers/OfficeResource.php
 </a>
<hr/>

</details>

<details>
<summary>7. Modules/Setting/database/migrations/2026_06_01_000001_add_status_to_offices_table.php
 <code>✨ Enhancement</code> <code> +22/-0 </code>  </summary>  

<br/>

>Create migration to add status column to offices
>
><a href="https://github.com/mitchdesigns-com/Ecral-be/pull/1217/files#diff-c9333855086e31ff0197befa555bdb4445527e4b57fd6380e1678a4cf7f6435c"> Modules/Setting/database/migrations/2026_06_01_000001_add_status_to_offices_table.php
 </a>
<hr/>

</details>

<details>
<summary>8. Modules/Vehicles/app/Http/Repositories/VehicleRepository.php
 <code>✨ Enhancement</code> <code> +31/-1 </code>  </summary>  

<br/>

>Implement confirmed bookings query and rented vehicles count
>
><a href="https://github.com/mitchdesigns-com/Ecral-be/pull/1217/files#diff-e26f0d00d8e87cde840179b5263236ccbbd95d2f70d2e2322fb56beea60fd0fb"> Modules/Vehicles/app/Http/Repositories/VehicleRepository.php
 </a>
<hr/>

</details>

<details>
<summary>9. app/Console/Commands/ProcessLimousineBookingsCommand.php
 <code>🐞 Bug fix</code> <code> +4/-4 </code>  </summary>  

<br/>

>Update driver status from booked to on_trip
>
><a href="https://github.com/mitchdesigns-com/Ecral-be/pull/1217/files#diff-abc2ca166b2a1d8839748dd634a49f4679158504b37bbadd96ba1f2f7b84af37"> app/Console/Commands/ProcessLimousineBookingsCommand.php
 </a>
<hr/>

</details>

</details>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### qodo-code-review[bot] · 2026-06-01T11:59:16Z
<h3>Code Review by Qodo</h3>

<code>🐞 Bugs (2)</code>  <code>📘 Rule violations (0)</code>  <code>📎 Requirement gaps (0)</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

<details>
<summary>  1.  Rented vehicles overcounted <code>🐞 Bug</code> <code>≡ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>VehicleRepository::getVehiclesSummaryForReport() sets rented_vehicles by plucking trip vehicle_id
>values and counting them, which double-counts vehicles when multiple trip rows exist per vehicle and
>can significantly inflate the metric. It also ignores the provided date filters and loads
>potentially large ID lists into PHP memory.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Vehicles/app/Http/Repositories/VehicleRepository.php[R277-288]](https://github.com/mitchdesigns-com/Ecral-be/pull/1217/files#diff-e26f0d00d8e87cde840179b5263236ccbbd95d2f70d2e2322fb56beea60fd0fbR277-R288)</code>
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
>The summary uses <b><i>pluck()</i></b> from trip tables then counts merged IDs, but trip tables are one-to-many
>per vehicle and therefore contain repeated <b><i>vehicle_id</i></b> values; this guarantees overcounting in
>non-trivial data. The calculation also lacks any date range constraints even though the reporting
>layer supports date filtering elsewhere.
></pre>
>
> <code>[Modules/Vehicles/app/Http/Repositories/VehicleRepository.php[265-289]](https://github.com/mitchdesigns-com/Ecral-be/blob/c2a853b935d71689c38caf38be13ea1850446500/Modules/Vehicles/app/Http/Repositories/VehicleRepository.php/#L265-L289)</code>
> <code>[Modules/Booking/database/migrations/2025_08_14_134623_create_rental_booking_trips_table.php[14-22]](https://github.com/mitchdesigns-com/Ecral-be/blob/c2a853b935d71689c38caf38be13ea1850446500/Modules/Booking/database/migrations/2025_08_14_134623_create_rental_booking_trips_table.php/#L14-L22)</code>
> <code>[Modules/Booking/database/migrations/2025_09_22_000001_create_limousine_booking_trips_table.php[11-37]](https://github.com/mitchdesigns-com/Ecral-be/blob/c2a853b935d71689c38caf38be13ea1850446500/Modules/Booking/database/migrations/2025_09_22_000001_create_limousine_booking_trips_table.php/#L11-L37)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>`getVehiclesSummaryForReport()` computes `rented_vehicles` via `pluck()->merge()->count()`, which counts duplicate `vehicle_id` values (multiple trips per vehicle and/or repeated rows) and does not apply the report date filters. This produces incorrect summary metrics and is inefficient due to transferring all IDs to PHP.
>## Issue Context
>- Trip tables (`rental_booking_trips`, `limousine_booking_trips`) can have multiple rows per `vehicle_id`, so counting plucked IDs overcounts.
>- The report supports date filters (used elsewhere in reports), but the rented calculation currently ignores them.
>## Fix Focus Areas
>- Modules/Vehicles/app/Http/Repositories/VehicleRepository.php[277-288]
>## Suggested fix
>- Compute the count in SQL using a `UNION` (distinct by default) of `vehicle_id` from confirmed rental + limo trips, then `COUNT(*)`.
>- Apply the same date filters to `rb.created_at` and `lb.created_at` when `date_from/date_to` are present.
>- Avoid `pluck()`; use `count()`/`selectRaw()`.
>Example approach (sketch):
>- Build two queries selecting `vehicle_id` from confirmed bookings, optionally filtered by date.
>- `union()` them and count rows from the union subquery.
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  2.  <s>Booked count ignores filters</s> <code>✓ Resolved</code> <code>🐞 Bug</code> <code>≡ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>getVehiclesListForReport() computes booked_count in a subquery without applying date_from/date_to
>filters, while other list metrics are filtered by rb.created_at. In filtered reports this makes
>booked_count (and the derived status) inconsistent with total_rentals/revenue for the selected
>period.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Vehicles/app/Http/Repositories/VehicleRepository.php[R220-238]](https://github.com/mitchdesigns-com/Ecral-be/pull/1217/files#diff-e26f0d00d8e87cde840179b5263236ccbbd95d2f70d2e2322fb56beea60fd0fbR220-R238)</code>
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
>The booked_count subquery filters only by confirmed status, while the outer query conditionally
>filters by date range on rental bookings; therefore booked_count is not constrained to the same time
>window as other returned fields.
></pre>
>
> <code>[Modules/Vehicles/app/Http/Repositories/VehicleRepository.php[216-263]](https://github.com/mitchdesigns-com/Ecral-be/blob/c2a853b935d71689c38caf38be13ea1850446500/Modules/Vehicles/app/Http/Repositories/VehicleRepository.php/#L216-L263)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>`booked_count` is calculated from confirmed bookings in a subquery, but the query does not apply `date_from/date_to` filters. The outer list query applies date filtering (currently on `rb.created_at`), so the response mixes time windows across fields.
>## Issue Context
>The list endpoint returns multiple metrics (rentals, revenue, booked_count) and should use a consistent filter window when filters are provided.
>## Fix Focus Areas
>- Modules/Vehicles/app/Http/Repositories/VehicleRepository.php[220-235]
>- Modules/Vehicles/app/Http/Repositories/VehicleRepository.php[258-260]
>## Suggested fix
>- If `date_from/date_to` are set, add matching `WHERE ... BETWEEN ...` conditions inside the confirmed bookings subquery for both:
>- `rb2.created_at` in the rental half
>- `lb2.created_at` in the limousine half
>- Consider moving the date filtering logic into aggregated subqueries (instead of filtering on a left-joined `rb.created_at`) so vehicle types without bookings in-range don’t get unintentionally filtered out.
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/review-recommended.png" height="20" alt="Remediation recommended">

<details>
<summary>  3.  Status counts overcount vehicles <code>🐞 Bug</code> <code>≡ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>getVehiclesListForReport() aggregates available_now and maintenance_count using SUM(CASE...) after
>joining rental_booking_trips, which multiplies vehicle rows (one per trip) and inflates these
>counts. VehicleReportService derives the returned status from these inflated values, so the status
>can be incorrect.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Vehicles/app/Http/Repositories/VehicleRepository.php[R241-254]](https://github.com/mitchdesigns-com/Ecral-be/pull/1217/files#diff-e26f0d00d8e87cde840179b5263236ccbbd95d2f70d2e2322fb56beea60fd0fbR241-R254)</code>
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
>The report query left-joins rental_booking_trips by vehicle_id before computing SUM(CASE...) counts,
>and the trips schema allows multiple rows per vehicle_id; therefore the SUM(CASE...) counts
>represent trip-row counts, not vehicle counts.
></pre>
>
> <code>[Modules/Vehicles/app/Http/Repositories/VehicleRepository.php[216-263]](https://github.com/mitchdesigns-com/Ecral-be/blob/c2a853b935d71689c38caf38be13ea1850446500/Modules/Vehicles/app/Http/Repositories/VehicleRepository.php/#L216-L263)</code>
> <code>[Modules/Booking/database/migrations/2025_08_14_134623_create_rental_booking_trips_table.php[14-22]](https://github.com/mitchdesigns-com/Ecral-be/blob/c2a853b935d71689c38caf38be13ea1850446500/Modules/Booking/database/migrations/2025_08_14_134623_create_rental_booking_trips_table.php/#L14-L22)</code>
> <code>[Modules/Reports/app/Http/Services/VehicleReportService.php[14-35]](https://github.com/mitchdesigns-com/Ecral-be/blob/c2a853b935d71689c38caf38be13ea1850446500/Modules/Reports/app/Http/Services/VehicleReportService.php/#L14-L35)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>The vehicle list report joins `vehicles` to `rental_booking_trips` (one-to-many) and then computes `available_now` / `maintenance_count` via `SUM(CASE ...)`. This counts the same vehicle multiple times (once per trip row), inflating status counts and skewing the downstream status selection logic.
>## Issue Context
>Trip tables can contain multiple rows for the same vehicle (multiple trips), so aggregation must be resilient to row multiplication.
>## Fix Focus Areas
>- Modules/Vehicles/app/Http/Repositories/VehicleRepository.php[241-255]
>- Modules/Reports/app/Http/Services/VehicleReportService.php[18-34]
>## Suggested fix
>- Replace `SUM(CASE WHEN v.status=... THEN 1 END)` with a distinct vehicle count, e.g.:
>- `COUNT(DISTINCT CASE WHEN v.status = 'available' THEN v.id END)`
>- `COUNT(DISTINCT CASE WHEN v.status = 'maintenance' THEN v.id END)`
>- Alternatively, aggregate trips/revenue in separate subqueries and join those aggregates to a per-vehicle-type vehicle-status aggregate to avoid any row multiplication.
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>
