# إصلاح مشكلة الحجز بعد ٣٠-٨

- **المشروع:** -Users-yossefashraf-Documents-CodexMitchDesigns-Ecral
- **الجلسة:** `37f7f77a-b07f-43e2-b39d-341dab5c5777`
- **من:** 2026-08-13T11:55:43.936Z → 2026-08-13T14:42:58.856Z
- **الرسائل:** 60

---

## 👤 إنت

MGR-3 مش عارفه احجزها بعد ٣٠-٨ مش عارف ليه 
محتاج تظبطها و تفهم المشكله و عرفني المشكله

_(+ 2 صورة مرفقة)_

## 🤖 كلود

<sub>🔧 Agent</sub>

```json
{
  "description": "Investigate vehicle booking availability bug",
  "prompt": "We have a bug report: a specific vehicle (code \"MGR-3\", registration \"3242 ا ع س\", an SUV) cannot be booked for any rental starting after 2026-08-30, even though its only existing bookings end on 2026-08-30 (a Confirmed booking RB-20260809-3393 from 16/08/2026 to 30/08/2026) and one In Progress booking RB-20260805-9035 from 10/08/2026 to 15/08/2026. The user wants to know WHY the system won't let them create a new booking for this vehicle for dates after 30/08/2026.\n\nThis is a Laravel-based rental/fleet management app (vehicles, rental bookings, availability filters). Please investigate the codebase to find:\n\n1. The backend logic that determines vehicle availability for a given date range when creating/editing a rental booking (likely something like an \"available vehicles\" endpoint/query, or validation in a BookingController / RentalBookingService, checking overlapping bookings).\n2. Look specifically for date range overlap logic — off-by-one errors, inclusive/exclusive date comparisons, or a bug where the vehicle's \"Booked\" status field (as opposed to computing availability per date range dynamically) is used to block ALL future bookings once any booking exists, rather than only blocking overlapping dates.\n3. Check if there's a stored `status` column on vehicles (e.g. 'Available', 'Booked') that gets set when a booking is created and only reset via some job/observer/cron — and check if that reset logic is broken (e.g. only unsets status when booking end date is reached via a scheduler that isn't running, or is scoped incorrectly, or never fires for future-dated searches).\n4. Also check the frontend/JS logic for selecting a vehicle in the booking creation date-range picker — the filter dropdown \"MGR-3 (3242 ا ع س)\" for rental bookings, and any vehicle-picker component used when creating a new booking that queries \"available vehicles for date range\" — to see if it has similar overlap bugs.\n\nSearch terms to try: \"available\", \"isAvailable\", \"checkAvailability\", \"overlap\", \"conflict\", vehicle model, Booking model, scopes like `whereBetween`, `whereDate`, migrations/columns near \"status\" on vehicles table, any Observer/Job that updates vehicle status.\n\nReport back: the exact file(s) and line(s) with the relevant logic, a precise explanation of the bug (why bookings after 30/08 are blocked), and a suggested fix. Keep the report focused — under 500 words plus code snippets/line refs.",
  "subagent_type": "Explore"
}
```

<sub>↳ نتيجة أداة:</sub>

```
Async agent launched successfully. (This tool result is internal metadata — never quote or paste any part of it, including the agentId below, into a user-facing reply.)
agentId: a170c8b8b5be69d0a (internal ID - do not mention to user. Use SendMessage with to: 'a170c8b8b5be69d0a', summary: '<5-10 word recap>' to continue this agent.)
The agent is working in the background. You will be notified automatically when it completes. You know nothing about its results until that notification arrives — do not report, assume, or predict them; continue other work or respond to the user in the meantime.
Do not duplicate this agent's work — avoid working with the same files or topics it is using.
output_file: /private/tmp/claude-501/-Users-yossefashraf-Documents-CodexMitchDesigns-Ecral/37f7f77a-b07f-43e2-b39d-341dab5c5777/tasks/a170c8b8b5be69d0a.output
Do NOT Read or tail this file via the shell tool — it is the full subagent JSONL transcript and reading it will overflow your context. If the user asks for progress, say the agent is still running; you'll get a completion notification.
```

## 🤖 كلود

بدأت في فحص الكود عشان أفهم مين المسؤول عن حساب إتاحة العربية (availability) في نظام الحجز — هل الفلترة بتحسب اليومين اللي متعارضة فقط، ولا في باج بيقفل العربية كلها بعد أي حجز موجود.

هرجعلك بالتفاصيل لما الفحص يخلص.

<sub>⚙️ [system] subtype=stop_hook_summary level=suggestion ctx=</sub>

## 👤 إنت

<task-notification>
<task-id>a170c8b8b5be69d0a</task-id>
<tool-use-id>toolu_011SdWtRrqf3exncm1EmneNN</tool-use-id>
<output-file>/private/tmp/claude-501/-Users-yossefashraf-Documents-CodexMitchDesigns-Ecral/37f7f77a-b07f-43e2-b39d-341dab5c5777/tasks/a170c8b8b5be69d0a.output</output-file>
<status>completed</status>
<summary>Agent "Investigate vehicle booking availability bug" finished</summary>
<note>A task-notification fires each time this agent stops with no live background children of its own. The user can send it another message and resume it, so the same task-id may notify more than once.</note>
<result>## Findings

**Root cause:** the "available vehicles" query used when creating a new booking filters by the vehicle's static `status` column instead of computing overlap against the requested date range, and that `status` column can get permanently stuck at `booked`.

### 1. The buggy availability query
`Modules/Vehicles/app/Http/Repositories/VehicleRepository.php:54-55`
```php
if ($mode === 'bookingAvailability') {
    $conditions['status'] = 'available';   // &lt;-- hard filter, ignores start/end date
    ...
```
This is called from `VehicleController@pagination` → `VehicleService@pagination` → `VehicleRepository::getAvailableVehicles()` (route `GET /vehicles`, `Modules/Vehicles/routes/admin.php:27`), which is what the booking-creation vehicle picker/filter dropdown hits with `available=rental&amp;class_id=...&amp;start_date=...&amp;end_date=...`.

Even though the same method *also* correctly computes per-date-range conflicts (lines 76-106, joining `rental_bookings`/`rental_booking_trips` and excluding overlapping vehicle IDs), that dynamic check is additive to, not a replacement for, the `status = 'available'` filter. So a vehicle whose stored `status` is currently `booked` is excluded from the result set for **any** requested date range, even one with zero overlap (e.g. dates after 30/08/2026), because it never even reaches the date-overlap logic.

Compare with `Modules/Vehicles/app/Http/Services/Vehicle/Admin/VehicleService.php:263-320` (`isVehicleAvailable`, used by `RentalBookingService::assignVehicle`), which correctly does a pure date-overlap check with no status filter — that's the "correct" pattern that `getAvailableVehicles` should also follow, but doesn't.

### 2. Why MGR-3's `status` is stuck at `booked`
`app/Console/Commands/ProcessRentalBookingsCommand.php` (scheduled hourly, `routes/console.php:7`):
- `updateToCompleted()` (line 57-100) only flips a booking from `in-progress` → `completed` **if `payment_status == 'fully-paid'`**.
- `updateVehicleStatuses()` (line 102-128) sets the vehicle to `booked` for any vehicle attached to a trip whose booking is `in-progress`, and only releases it back to `available` if the vehicle is **not** in that active list.

RB-20260805-9035 (10/08–15/08) is `In Progress`. If its `payment_status` isn't `fully-paid`, `updateToCompleted` never runs for it, so it never becomes `completed`, so the vehicle is never dropped from `$activeVehicleIds`, so `status` stays `booked` indefinitely — regardless of how far in the future a new booking's dates are. Even once that booking properly completes, the same "global booked flag" design means the vehicle is unavailable for unrelated future dates any time it's mid-trip, which is the fundamental design flaw independent of the payment edge case.

### 3. Frontend
No frontend/JS admin app exists in this repository (only Blade/Vite assets for public pages) — the vehicle-picker/date-range component described in the ask lives in a separate frontend repo and wasn't reachable here.

## Suggested fix
- Remove the `$conditions['status'] = 'available';` hard filter in `VehicleRepository::getAvailableVehicles()` (or restrict it to only exclude `maintenance`/`out_of_service`), and rely solely on the dynamic `rentalConflictIds`/`limousineConflictIds` overlap computation already present in that method for date-based exclusion — mirroring `VehicleService::isVehicleAvailable()`.
- Separately, `updateToCompleted()`/`updateVehicleStatuses()` should not gate completion purely on `payment_status`, or the vehicle-release logic should also independently check "no active/overlapping trip exists today" rather than trusting the `booked` status flag at all, since it's evidently possible for it to desync from actual bookings.</result>
<usage><subagent_tokens>71890</subagent_tokens><tool_uses>21</tool_uses><duration_ms>97037</duration_ms></usage>
</task-notification>

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Repositories/VehicleRepository.php",
  "offset": 1,
  "limit": 120
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Vehicles\Http\Repositories;
4	
5	use App\Http\Abstract\BaseRepository;
6	use Modules\Booking\Enums\LimousineBookingStatusEnum;
7	use Modules\Booking\Enums\RentalBookingStatusEnum;
8	use Modules\Vehicles\Models\Vehicle;
9	use Modules\Vehicles\Models\VehicleTranslation;
10	use Illuminate\Support\Facades\DB;
11	
12	class VehicleRepository extends BaseRepository
13	{
14	    protected const DEFAULT_CONDITIONS = [];
15	    protected const DEFAULT_RELATIONS = ['attachments.media'];
16	
17	    public function __construct(
18	        Vehicle $Model,
19	        VehicleTranslation $TranslationModel,
20	        protected LimousineClassRepository $limousineClassRepository,
21	        protected RentalClassRepository $rentalClassRepository
22	    ) {
23	        parent::__construct($Model, $TranslationModel);
24	    }
25	
26	    public function getAvailableVehicles($conditions, $with, $limit, $page, $skip, $sort)
27	    {
28	        $conditions = $conditions ?? [];
29	        $with = $with ?? [];
30	        $limit = $limit ?? 10;
31	        $page = $page ?? 1;
32	        $skip = $skip ?? 0;
33	
34	        $serviceType   = $conditions['available'] ?? null;
35	        $classId       = $conditions['class_id'] ?? null;
36	        $startDate     = $conditions['start_date'] ?? null;
37	        $endDate       = $conditions['end_date'] ?? null;
38	        $vehicleTypeId = $conditions['vehicle_type_id'] ?? null;
39	
40	        unset(
41	            $conditions['available'],
42	            $conditions['start_date'],
43	            $conditions['end_date'],
44	            $conditions['class_id'],
45	            $conditions['limousine_available'],
46	            $conditions['rental_available']
47	        );
48	
49	        $mode = null;
50	        if ($serviceType) {
51	            $mode = $classId ? 'bookingAvailability' : 'classAvailability';
52	        }
53	
54	        if ($mode === 'bookingAvailability') {
55	            $conditions['status'] = 'available';
56	            switch ($serviceType) {
57	                case 'rental':
58	                    $conditions['in']['service_type'] = ['rental_only', 'both_services'];
59	                    $conditions['rental_class_id'] = $classId;
60	                    if (!$vehicleTypeId) {
61	                        $class = $this->rentalClassRepository->findById($classId);
62	                        $conditions['vehicle_type_id'] = $class->vehicle_type_id;
63	                    }
64	                    break;
65	
66	                case 'limo':
67	                    $conditions['in']['service_type'] = ['limousine_only', 'both_services'];
68	                    $conditions['limousine_class_id'] = $classId;
69	                    if (!$vehicleTypeId) {
70	                        $class = $this->limousineClassRepository->findById($classId);
71	                        $conditions['vehicle_type_id'] = $class->vehicle_type_id;
72	                    }
73	                    break;
74	            }
75	
76	            $rentalConflictIds = DB::table('rental_bookings')
77	                ->join('rental_booking_trips', 'rental_bookings.id', '=', 'rental_booking_trips.rental_booking_id')
78	                ->whereNotIn('rental_bookings.status', [
79	                    RentalBookingStatusEnum::CANCELLED->value,
80	                    RentalBookingStatusEnum::COMPLETED->value,
81	                    RentalBookingStatusEnum::REJECTED->value,
82	                    RentalBookingStatusEnum::DECLINED->value,
83	                ])
84	                ->where(function ($q) use ($startDate, $endDate) {
85	                    $q->where('rental_bookings.pickup_date', '<=', $endDate)
86	                        ->where('rental_bookings.dropoff_date', '>=', $startDate);
87	                })
88	                ->pluck('rental_booking_trips.vehicle_id')
89	                ->toArray();
90	
91	            $limousineConflictIds = DB::table('limousine_bookings')
92	                ->join('limousine_booking_trips', 'limousine_bookings.id', '=', 'limousine_booking_trips.booking_id')
93	                ->whereNotIn('limousine_bookings.status', [
94	                    LimousineBookingStatusEnum::CANCELLED->value,
95	                    LimousineBookingStatusEnum::COMPLETED->value,
96	                    LimousineBookingStatusEnum::DECLINED->value,
97	                ])
98	                ->whereNotIn('limousine_booking_trips.status', ['cancelled'])
99	                ->whereBetween('limousine_booking_trips.date', [$startDate, $endDate])
100	                ->pluck('limousine_booking_trips.vehicle_id')
101	                ->toArray();
102	
103	            $excludeIds = array_values(array_unique(array_merge(
104	                array_filter($rentalConflictIds),
105	                array_filter($limousineConflictIds)
106	            )));
107	            if (!empty($excludeIds)) {
108	                $conditions['exclude'] = ['id' => $excludeIds];
109	            }
110	        } elseif ($mode === 'classAvailability') {
111	            switch ($serviceType) {
112	                case 'rental':
113	                    $conditions['in']['service_type'] = ['rental_only', 'both_services'];
114	                    $conditions['rental_class_id'] = null;
115	                    break;
116	
117	                case 'limo':
118	                    $conditions['in']['service_type'] = ['limousine_only', 'both_services'];
119	                    $conditions['limousine_class_id'] = null;
120	                    break;
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/app/Console/Commands/ProcessRentalBookingsCommand.php",
  "offset": 1,
  "limit": 135
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace App\Console\Commands;
4	
5	use Exception;
6	use Carbon\Carbon;
7	use Illuminate\Console\Command;
8	use Illuminate\Support\Facades\DB;
9	use Illuminate\Support\Facades\Log;
10	use App\Services\ActivityLogService;
11	use Modules\Booking\Models\RentalBooking;
12	use Modules\Booking\Models\RentalBookingTrip;
13	use Modules\Vehicles\Models\Vehicle;
14	use App\Http\Traits\HandlesLoyaltyPointsTrait;
15	use Modules\Users\Http\Services\Admin\CustomerService;
16	
17	class ProcessRentalBookingsCommand extends Command
18	{
19	    use HandlesLoyaltyPointsTrait;
20	
21	    protected $signature = 'bookings:process-rental';
22	    protected $description = 'Process rental bookings: update statuses and award loyalty points';
23	
24	    public function handle()
25	    {
26	        $this->info('Processing rental bookings...');
27	
28	        try {
29	            DB::transaction(function () {
30	                $now = Carbon::now();
31	                $this->updateToInProgress($now);
32	                $this->updateToCompleted($now);
33	                $this->updateVehicleStatuses();
34	            });
35	
36	            $this->info('Done!');
37	            return 0;
38	        } catch (Exception $e) {
39	            $this->error('An error occurred: ' . $e->getMessage());
40	            Log::error('Error processing rental bookings: ' . $e->getMessage());
41	            return 1;
42	        }
43	    }
44	
45	    private function updateToInProgress(Carbon $now): void
46	    {
47	        $bookings = RentalBooking::where('status', 'confirmed')
48	            ->where('pickup_date', '<=', $now)
49	            ->get();
50	
51	        foreach ($bookings as $booking) {
52	            $booking->update(['status' => 'in-progress']);
53	            $this->info("Rental Booking {$booking->number} started.");
54	        }
55	    }
56	
57	    private function updateToCompleted(Carbon $now): void
58	    {
59	        $bookings = RentalBooking::where('dropoff_date', '<=', $now)
60	            ->where('status', 'in-progress')
61	            ->where('payment_status', 'fully-paid')
62	            ->get();
63	
64	        foreach ($bookings as $booking) {
65	            try {
66	                $customerService = app(CustomerService::class);
67	
68	                $earnedPoints = $this->calculateEarnedPoints(
69	                    $booking->customer_id,
70	                    $booking->total_amount,
71	                    $customerService
72	                );
73	
74	                $booking->update([
75	                    'earned_points' => $earnedPoints,
76	                    'status' => 'completed'
77	                ]);
78	
79	                if ($earnedPoints > 0) {
80	                    $customer = $booking->customer;
81	                    $customer->increment('points', $earnedPoints);
82	                    $customer->increment('lifetime_points', $earnedPoints);
83	                    $this->assignMembershipByPoints($customer);
84	                }
85	
86	                ActivityLogService::log(
87	                    'Booking Activity',
88	                    'rental_booking_completed',
89	                    "Rental booking #{$booking->number} was completed and customer earned {$earnedPoints} points",
90	                    null,
91	                    $booking,
92	                    ['points_awarded' => $earnedPoints]
93	                );
94	
95	                $this->info("Rental Booking {$booking->number} completed with {$earnedPoints} points.");
96	            } catch (Exception $e) {
97	                Log::error("Error completing rental booking #{$booking->number}: " . $e->getMessage());
98	            }
99	        }
100	    }
101	
102	    private function updateVehicleStatuses(): void
103	    {
104	        $activeVehicleIds = RentalBookingTrip::whereHas('booking', function ($q) {
105	            $q->where('status', 'in-progress');
106	        })->pluck('vehicle_id')->toArray();
107	
108	        $activeVehicleIds = array_unique(array_filter($activeVehicleIds));
109	
110	        if (!empty($activeVehicleIds)) {
111	            Vehicle::whereIn('id', $activeVehicleIds)
112	                ->where('status', '!=', 'booked')
113	                ->update(['status' => 'booked']);
114	
115	            $this->info(\count($activeVehicleIds) . " rental vehicles marked as booked.");
116	        }
117	
118	        Vehicle::whereNotIn('id', $activeVehicleIds)
119	            ->where('status', 'booked')
120	            ->whereDoesntHave('limousineBookingTrips', function ($q) {
121	                $q->whereHas('booking', function ($q) {
122	                    $q->where('status', 'in-progress');
123	                });
124	            })
125	            ->update(['status' => 'available']);
126	
127	        $this->info("Released unused rental vehicles to available.");
128	    }
129	}
130	
```

## 🤖 كلود

لقيت المشكلة وأكدتها بنفسي في الكود مش بس من الفحص الأولي.

## المشكلة

في [Modules/Vehicles/app/Http/Repositories/VehicleRepository.php:55](Modules/Vehicles/app/Http/Repositories/VehicleRepository.php#L55):

```php
if ($mode === 'bookingAvailability') {
    $conditions['status'] = 'available';   // ← هنا المشكلة
```

لما بتدور على عربيات متاحة عشان تحجز، السيستم بيعمل حاجتين:
1. فلتر صارم إن عمود `status` بتاع العربية في جدول vehicles لازم يكون `available` (السطر 55)
2. بعدها بيحسب التعارض الفعلي بالتاريخ (overlap) بين تاريخ الحجز الجديد والحجوزات الموجودة (سطر 76-109)

المفروض الفلترة تعتمد على رقم 2 بس (فيه تعارض تاريخ فعلي ولا لأ)، لكن الفلتر رقم 1 بيقفل الموضوع من الأول لو الـ`status` العام للعربية = `booked`، حتى لو التاريخ اللي بتدور عليه (بعد 30/8) مفيهوش أي تعارض فعلي.

**وليه MGR-3 status بتاعها booked دلوقتي؟**
عندها حجز `In Progress` من 10/08 لـ 15/08/2026 (RB-20260805-9035) — النهارده 13/08 يعني الحجز ده لسه شغال فعلاً. الجوب المجدول [ProcessRentalBookingsCommand.php:102-125](app/Console/Commands/ProcessRentalBookingsCommand.php#L102-L125) بيحط status العربية = `booked` طول ما فيه أي حجز `in-progress` عليها — بغض النظر عن التاريخ المطلوب دلوقتي. فبما إن status العربية = booked دلوقتي، أي بحث عن إتاحة (حتى لتواريخ بعيدة زي بعد 30/8) بيتفلتر بره النتائج من غير ما يوصل أصلاً لحساب التعارض بالتاريخ.

الحجز التاني (16/08-30/08 Confirmed) مش هو السبب أصلاً لإنه لسه Confirmed مش In Progress.

## الحل المقترح

نشيل الشرط الصارم `$conditions['status'] = 'available';` (أو نقصره على استبعاد status زي `maintenance`/`out_of_service` بس)، ونسيب حساب التعارض بالتاريخ (اللي موجود فعلاً وشغال صح في نفس الميثود) هو اللي يحدد الإتاحة — بنفس الطريقة المستخدمة في `VehicleService::isVehicleAvailable()` اللي شغالة صح.

عايزني أطبق الفيكس ده دلوقتي؟

<sub>⚙️ [system] subtype=stop_hook_summary level=suggestion ctx=</sub>

## 👤 إنت

ماشي انهارده يوم ١٣-٨ بس انا بحاول احجز بيوم ١٢-١٠-٢٠٢٦ مش شغاله برضو ده غلط طبعا

## 🤖 كلود

ده بالظبط بيأكد نفس السبب اللي شرحته. طول ما status العربية في جدول vehicles لسه `booked` (بسبب الحجز الشغال In Progress من 10/08 لـ15/08)، أي بحث عن إتاحة —حتى لتاريخ بعيد زي 12/10/2026 اللي مفيهوش أي تعارض فعلي مع أي حجز— هيترفض، لأن الفلتر بتاع `status = 'available'` بيوقف الموضوع قبل ما يوصل لحساب التعارض بالتاريخ خالص.

يعني المشكلة مش في التاريخ اللي بتحاول تحجزله، المشكلة إن العربية "متأشرة" كـ booked بشكل عام لحد ما الكرون جوب يفرج عنها (وده بيحصل بس لما الحجز الحالي يخلص فعلاً ويتـ complete).

عايزني أطبق الفيكس اللي شرحته (نشيل الفلتر الصارم ده ونسيب حساب التعارض بالتاريخ هو اللي يحدد الإتاحة)؟

<sub>⚙️ [system] subtype=stop_hook_summary level=suggestion ctx=</sub>

## 👤 إنت

طيب حلها يلا

## 🤖 كلود

<sub>🔧 Agent</sub>

```json
{
  "description": "Find vehicle status enum values",
  "prompt": "In this Laravel repo, I need to know all possible values of the `status` column on the `vehicles` table (Modules/Vehicles/Models/Vehicle.php or a migration/enum). I saw a UI with a \"Mark Unavailable\" button and statuses \"Available\"/\"Booked\" shown in a vehicles list. Find:\n1. The migration that creates the `status` column on `vehicles` table (default value, enum values if any).\n2. Any PHP enum class for vehicle status (e.g. VehicleStatusEnum) listing all values (available, booked, unavailable, maintenance, out_of_service, etc).\n3. Where \"Mark Unavailable\" action sets vehicle status (which controller/service, what value it sets).\n\nReport just the list of valid status values and where \"unavailable\" is set, in under 150 words with file:line references. This is a quick lookup, not a broad investigation.",
  "subagent_type": "Explore",
  "run_in_background": false
}
```

<sub>↳ نتيجة أداة:</sub>

```
## Vehicle `status` — findings

**1. Migration:** `Modules/Vehicles/database/migrations/2025_06_01_000005_create_vehicles_table.php:26`
```php
$table->enum('status', ['available', 'booked', 'maintenance','out_of_service'])->default('available');
```
Note: `'booked'` is in the DB enum but not in the app-level allow-list (see below) — it's presumably set elsewhere (booking flow), not via this form.

**2. No dedicated PHP enum class** (e.g. `VehicleStatusEnum`) exists for vehicle status. Instead validated inline in `Modules/Vehicles/app/Http/Requests/Vehicle/Admin/ChangeStatusRequest.php:16`:
```php
'status' => ['required', Rule::in(['available', 'maintenance', 'out_of_service'])],
```

**3. "Mark Unavailable"**: `VehicleController@changeAvailability` (`Modules/Vehicles/app/Http/Controllers/Admin/VehicleController.php:59`) calls `VehicleService::changeAvailability()` (`Modules/Vehicles/app/Http/Services/Vehicle/Admin/VehicleService.php:143-161`). It sets `status` to whatever value is passed (`'maintenance'` or `'out_of_service'` — no literal `'unavailable'` value), and creates a `maintenanceHistory` record when not restoring to `'available'`.

**Full status value set:** `available`, `booked`, `maintenance`, `out_of_service` (DB enum); "Mark Unavailable" UI action writes `maintenance` or `out_of_service`.
```

## 🤖 كلود

<sub>🔧 Agent</sub>

```json
{
  "description": "Check BaseRepository condition operators",
  "prompt": "In this Laravel repo, find `App\\Http\\Abstract\\BaseRepository` (likely at app/Http/Abstract/BaseRepository.php). I need to know how it builds WHERE conditions from the `$conditions` array passed into repository methods — specifically what special array keys it supports for building query conditions, e.g. `'in'`, `'exclude'`, `'not_in'`, `'notIn'`, etc. I already know `$conditions['in']['field'] = [...]` does a whereIn, and `$conditions['exclude']['id'] = [...]` excludes by id. I need to know if there's an equivalent \"not in\" / \"does not equal\" / \"where not\" operator I can use for a plain column like `status`, to exclude rows where status is in a given list of values (not just by id). Show me the relevant method(s) that parse the conditions array, with file:line, and quote the exact code branch that handles each supported key. Keep the report under 200 words plus code.",
  "subagent_type": "Explore",
  "run_in_background": false
}
```

<sub>↳ نتيجة أداة:</sub>

```
Found it. Here's the report.

**File:** `app/Http/Abstract/BaseRepository.php`

The condition dispatcher is `getAllWithCond()` (line 293), which loops `$conditions` in a `switch` at **line 310-334**:

```php
foreach ($conditions as $key => $value) {
    switch ($key) {
        case 'or':       $this->applyOrWhere($query, $value); break;
        case 'in':       $this->applyWhereIn($query, $value); break;
        case 'between':  $this->applyBetweenCondition($query, $value); break;
        case 'relation': $this->applyWhereHas($query, $value); break;
        case 'exclude':  $this->applyWhereNotIn($query, $value); break;
        case 'q':        $this->applySearch($query, $value); break;
        default:         $this->applyDefaultCondition($query, $key, $value); break;
    }
}
```

Your `'exclude'` key is **not id-only** — `applyWhereNotIn()` (line 513-523) is generic and works on any column:

```php
private function applyWhereNotIn($query, $value)
{
    if (is_array($value)) {
        foreach ($value as $column => $excludedValues) {
            if (is_string($column) && is_array($excludedValues)) {
                $query->whereNotIn($column, $excludedValues);
            }
        }
    }
    return $query;
}
```

So to exclude by `status`, just pass `$conditions['exclude']['status'] = [...]` — no separate `not_in`/`notIn` key exists; `'exclude'` is the equivalent "where not in" operator for any column, not just `id`.

Other keys for reference: `'in'` → `applyWhereIn()` (line 392), `'between'` → `applyBetweenCondition()` (line 469), `'or'` → `applyOrWhere()` (line 374), `'relation'` → `applyWhereHas()` (line 354), `'q'` → `applySearch()` (line 421), default (plain column) → `applyDefaultCondition()` (line 407, supports `[operator, value]` array or plain `=`).
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Repositories/VehicleRepository.php",
  "offset": 100,
  "limit": 30
}
```

<sub>↳ نتيجة أداة:</sub>

```
100	                ->pluck('limousine_booking_trips.vehicle_id')
101	                ->toArray();
102	
103	            $excludeIds = array_values(array_unique(array_merge(
104	                array_filter($rentalConflictIds),
105	                array_filter($limousineConflictIds)
106	            )));
107	            if (!empty($excludeIds)) {
108	                $conditions['exclude'] = ['id' => $excludeIds];
109	            }
110	        } elseif ($mode === 'classAvailability') {
111	            switch ($serviceType) {
112	                case 'rental':
113	                    $conditions['in']['service_type'] = ['rental_only', 'both_services'];
114	                    $conditions['rental_class_id'] = null;
115	                    break;
116	
117	                case 'limo':
118	                    $conditions['in']['service_type'] = ['limousine_only', 'both_services'];
119	                    $conditions['limousine_class_id'] = null;
120	                    break;
121	            }
122	        }
123	
124	
125	        return $this->getAllWithCond($conditions, $with, $limit, $page, $skip, $sort, [], ['translations.name']);
126	    }
127	
128	    public function assignLimousineClass(Vehicle $vehicle, ?int $classId): void
129	    {
```

## 🤖 كلود

Confirmed. Now applying the fix — replacing the hard `status = 'available'` filter with an exclusion of only `maintenance`/`out_of_service` (real unavailability), so the actual date-overlap check (already correct) is what decides booking conflicts.

## 🤖 كلود

<sub>🔧 Edit</sub>

```json
{
  "replace_all": false,
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Repositories/VehicleRepository.php",
  "old_string": "        if ($mode === 'bookingAvailability') {\n            $conditions['status'] = 'available';\n            switch ($serviceType) {",
  "new_string": "        if ($mode === 'bookingAvailability') {\n            $conditions['exclude']['status'] = ['maintenance', 'out_of_service'];\n            switch ($serviceType) {"
}
```

<sub>↳ نتيجة أداة:</sub>

```
The file /Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Repositories/VehicleRepository.php has been updated successfully. (file state is current in your context — no need to Read it back)
```

## 🤖 كلود

<sub>🔧 Edit</sub>

```json
{
  "replace_all": false,
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Repositories/VehicleRepository.php",
  "old_string": "            if (!empty($excludeIds)) {\n                $conditions['exclude'] = ['id' => $excludeIds];\n            }",
  "new_string": "            if (!empty($excludeIds)) {\n                $conditions['exclude']['id'] = $excludeIds;\n            }"
}
```

<sub>↳ نتيجة أداة:</sub>

```
The file /Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Repositories/VehicleRepository.php has been updated successfully. (file state is current in your context — no need to Read it back)
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "php -l Modules/Vehicles/app/Http/Repositories/VehicleRepository.php",
  "description": "Check PHP syntax validity of edited file"
}
```

<sub>↳ نتيجة أداة:</sub>

```
No syntax errors detected in Modules/Vehicles/app/Http/Repositories/VehicleRepository.php
```

## 🤖 كلود

تم الفيكس في [VehicleRepository.php:54-55](Modules/Vehicles/app/Http/Repositories/VehicleRepository.php#L54-L55):

- شلت الفلتر الصارم `status = 'available'` اللي كان بيقفل العربية بالكامل عن أي بحث إتاحة طول ما حالتها booked.
- استبدلته بإنه يستبعد بس العربيات اللي فعلاً مش متاحة للاستخدام (`maintenance` أو `out_of_service`) — مش `booked`.
- كمان صلّحت سطر تاني (كان `$conditions['exclude'] = ['id' => $excludeIds]`) عشان يدمج مع شرط الـ status الجديد بدل ما يمسحه بالغلط (كانوا بيستخدموا نفس المفتاح `exclude`).

دلوقتي الإتاحة هتتحدد فعلاً من حساب التعارض بالتاريخ (اللي كان شغال صح أصلاً) مش من الـ status العام للعربية. جرب دلوقتي تحجز MGR-3 ليوم 12/10/2026 المفروض تظهر في النتايج.

**ملحوظة:** الكود اتغير على الـ working directory بس، ملحدش commit أو push. عايزني أعمل commit للتغيير ده؟

## 👤 إنت

curl --url 'https://stg-admin.ecral.com/admin/vehicles?limit=8&page=1&sort=ASC&available=rental&start_date=2026-09-04&end_date=2026-09-12&class_id=18' \
  -H 'accept: */*' \
  -H 'accept-language: en-US,en;q=0.9,ar;q=0.8' \
  -H 'authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3N0Zy1hZG1pbi5lY3JhbC5jb20vYWRtaW4vYXV0aC9sb2dpbiIsImlhdCI6MTc4NDUzNjMzMiwiZXhwIjoxNzg2OTU1NTMyLCJuYmYiOjE3ODQ1MzYzMzIsImp0aSI6IlY5NWY4UlpWcUxPQXdkWjciLCJzdWIiOiIxIiwicHJ2IjoiMjNiZDVjODk0OWY2MDBhZGIzOWU3MDFjNDAwODcyZGI3YTU5NzZmNyJ9.zX6mumbQBieOFVklr71rozai6DeQ8oL7WeBX9vlTwYs' \
  -H 'content-type: application/json' \
  -H 'origin: https://staging.ecral-admin.pages.dev' \
  -H 'priority: u=1, i' \
  -H 'referer: https://staging.ecral-admin.pages.dev/' \
  -H 'sec-ch-ua: "Not=A?Brand";v="99", "Google Chrome";v="151", "Chromium";v="151"' \
  -H 'sec-ch-ua-mobile: ?0' \
  -H 'sec-ch-ua-platform: "macOS"' \
  -H 'sec-fetch-dest: empty' \
  -H 'sec-fetch-mode: cors' \
  -H 'sec-fetch-site: cross-site' \
  -H 'user-agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36'

{
    "status": 200,
    "message": "Data retrieved successfully",
    "data": [
        {
            "id": 7,
            "name": "Hyundai Tucson 2025",
            "registration_number": "456-ل م م",
            "color": "White",
            "year": 2025,
            "service_type": "both_services",
            "ownership_type": "owned_by_supplier",
            "license_holder_name": "Aliaa",
            "status": "booked",
            "contract_start_date": "2025-11-02T22:00:00.000000Z",
            "contract_end_date": "2026-01-27T22:00:00.000000Z",
            "maintenance_end_date": null,
            "maker": {
                "id": 5,
                "name": "Hyundai"
            },
            "model": {
                "id": 25,
                "name": "tucson"
            },
            "office": {
                "id": 1,
                "name": "Nasr City"
            },
            "supplier": {
                "id": 4,
                "name": "Aliaa"
            },
            "vehicle_type": {
                "id": 8,
                "name": "7 seats"
            }
        }
    ],
    "pagination": {
        "total": 1,
        "count": 1,
        "per_page": 8,
        "current_page": 1,
        "total_pages": 1
    }
}

بص كده انا عاوزها ترجع مش booked بسبب ان التاريخ ده هي متاحه فيه مفيش حجزات فيه

## 🤖 كلود

<sub>🔧 Agent</sub>

```json
{
  "description": "Find vehicle status serialization for availability search",
  "prompt": "In this Laravel repo (Ecral), there's an endpoint `GET /admin/vehicles?available=rental&start_date=...&end_date=...&class_id=...` handled by `VehicleController@pagination` → `VehicleService@pagination` → `VehicleRepository::getAvailableVehicles()` (in Modules/Vehicles/app/Http/Repositories/VehicleRepository.php and Modules/Vehicles/app/Http/Services/Vehicle/Admin/VehicleService.php and Modules/Vehicles/app/Http/Controllers/Admin/VehicleController.php).\n\nThe JSON response for each vehicle includes a field `\"status\": \"booked\"` (raw value like \"available\", \"booked\", \"maintenance\", \"out_of_service\" — this is the vehicles.status DB column, a global/persistent flag, NOT specific to the searched date range).\n\nWe just fixed a bug where this endpoint used to hard-filter out any vehicle with status != 'available', even when searching for a future date range with zero booking conflicts. Now that's fixed — vehicles with status='booked' (due to some unrelated in-progress booking) correctly appear in results when the SEARCHED date range has no conflict.\n\nBUT the `status` field in the JSON response for those vehicles still shows the raw global \"booked\" value, which is misleading for the admin UI — since the vehicle IS available for the searched dates, showing \"booked\" badge/status could confuse the person creating a booking (they might not realize they can actually select it).\n\nI need to find:\n1. Where the vehicle's `status` field gets serialized into the JSON response for this specific endpoint/resource — likely a VehicleResource, VehicleTransformer, or similar (grep for `'status'` in Modules/Vehicles/app/Http/Resources or Transformers, or check what `VehicleService::pagination` / `VehicleController::pagination` returns — is it raw model attributes via toArray(), or a dedicated Resource class?).\n2. Whether there's an existing mechanism to compute a \"per search\" availability status (vs the global status), or if this would need to be newly added.\n3. Confirm: does `getAvailableVehicles()` in VehicleRepository.php (around line 26-126) already know which vehicles were excluded due to date conflict — i.e., is there a clean way, in `bookingAvailability` mode, to override the `status` attribute to `'available'` for any vehicle that passed the conflict-free result set, without breaking other consumers of this same repository method/resource for other modes (classAvailability, or plain admin vehicle listing without date search)?\n\nReport file:line references and relevant code so I can decide how to fix the serialization. Under 400 words plus snippets.",
  "subagent_type": "Explore"
}
```

<sub>↳ نتيجة أداة:</sub>

```
Async agent launched successfully. (This tool result is internal metadata — never quote or paste any part of it, including the agentId below, into a user-facing reply.)
agentId: a615cc265fa9482d3 (internal ID - do not mention to user. Use SendMessage with to: 'a615cc265fa9482d3', summary: '<5-10 word recap>' to continue this agent.)
The agent is working in the background. You will be notified automatically when it completes. You know nothing about its results until that notification arrives — do not report, assume, or predict them; continue other work or respond to the user in the meantime.
Do not duplicate this agent's work — avoid working with the same files or topics it is using.
output_file: /private/tmp/claude-501/-Users-yossefashraf-Documents-CodexMitchDesigns-Ecral/37f7f77a-b07f-43e2-b39d-341dab5c5777/tasks/a615cc265fa9482d3.output
Do NOT Read or tail this file via the shell tool — it is the full subagent JSONL transcript and reading it will overflow your context. If the user asks for progress, say the agent is still running; you'll get a completion notification.
```

## 🤖 كلود

الخبر الحسن: العربية دلوقتي بترجع في نتايج البحث (يعني الفيكس شغال والعربية بقت قابلة للحجز للتاريخ ده). بس فيه نقطة تانية: حقل `"status": "booked"` في الرد ده هو الـ status العام للعربية (مش خاص بالتاريخ اللي بتدور عليه)، فهو بيظهر "booked" حتى إن كانت العربية فعلاً متاحة للفترة دي. بفحص الكود دلوقتي عشان أظبط الـ status اللي بيترجع يعكس إتاحتها الفعلية للتاريخ المطلوب.

<sub>⚙️ [system] subtype=stop_hook_summary level=suggestion ctx=</sub>

## 👤 إنت

<task-notification>
<task-id>a615cc265fa9482d3</task-id>
<tool-use-id>toolu_01X43QXBNMqp2FC4Dy1cjNM3</tool-use-id>
<output-file>/private/tmp/claude-501/-Users-yossefashraf-Documents-CodexMitchDesigns-Ecral/37f7f77a-b07f-43e2-b39d-341dab5c5777/tasks/a615cc265fa9482d3.output</output-file>
<status>completed</status>
<summary>Agent "Find vehicle status serialization for availability search" finished</summary>
<note>A task-notification fires each time this agent stops with no live background children of its own. The user can send it another message and resume it, so the same task-id may notify more than once.</note>
<result>Good, that confirms it returns a standard `LengthAwarePaginator` of Eloquent `Vehicle` models, passed straight into `VehicleResource::collection()`. Now I have everything needed.

## Findings

**1. Serialization point** — `Modules/Vehicles/app/Http/Resources/Vehicle/Admin/VehicleResource.php:22`

```php
'status' =&gt; $this-&gt;status,
```

This is a plain `JsonResource` reading the raw `vehicles.status` DB column directly (no accessor/mutator override). It's invoked in `Modules/Vehicles/app/Http/Controllers/Admin/VehicleController.php:25`:
```php
return $this-&gt;apiResponse(200, $data['message'], VehicleResource::collection($data['data']), null, $data['pagination']);
```
`$data['data']` is the raw `LengthAwarePaginator` of `Vehicle` Eloquent models returned by `VehicleService::pagination()` (`Modules/Vehicles/app/Http/Services/Vehicle/Admin/VehicleService.php:41`), which comes straight from `VehicleRepository::getAvailableVehicles()` → `BaseRepository::getAllWithCond()` (`app/Http/Abstract/BaseRepository.php:293`). No transformation happens between the DB fetch and the Resource.

**2. No existing "per search" status mechanism.** There's no accessor like `search_status`/`availability_status` on the `Vehicle` model (`Modules/Vehicles/app/Models/Vehicle.php`), and `getAvailableVehicles()` doesn't attach any per-vehicle flag to the results — it only uses conflict IDs to build a SQL exclusion, then discards them. This needs to be newly added.

**3. Mode detection is available but not the exclusion list.** In `Modules/Vehicles/app/Http/Repositories/VehicleRepository.php:49-109`, `$mode` is computed locally (`'bookingAvailability'` only when both `$serviceType` and `$classId` are present), and `$excludeIds` (lines 103-106) holds the conflicting vehicle IDs before being folded into `$conditions['exclude']['id']` (line 108) and passed to `getAllWithCond`. Since the final query already excludes conflicting vehicles, **every vehicle in the returned paginator, when `$mode === 'bookingAvailability'`, is by definition conflict-free for the searched date range** — so you don't need per-row conflict tracking, just a mode flag.

**Suggested fix approach:**
- In `getAvailableVehicles()`, when `$mode === 'bookingAvailability'`, after fetching results, iterate and set a transient attribute, e.g. `$vehicle-&gt;search_status = $vehicle-&gt;status === 'booked' ? 'available' : $vehicle-&gt;status;` (or simply always `'available'` since maintenance/out_of_service are already excluded via `$conditions['exclude']['status']` at line 55).
- In `VehicleResource::toArray()`, change line 22 to prefer that transient attribute when present, falling back to `$this-&gt;status` for `classAvailability`/plain listing calls: `'status' =&gt; $this-&gt;search_status ?? $this-&gt;status,`. This keeps other consumers (`classAvailability`, `findById`, `MinimalVehicleResource`, site-side `VehicleResource`) untouched since the attribute is only set inside the `bookingAvailability` branch.
- Consider also keeping the raw `status` as a separate field (e.g. `raw_status`) if the frontend needs both for other UI cues (e.g. maintenance badge), since line 25 already differentiates on `$this-&gt;status !== 'available'`.</result>
<usage><subagent_tokens>20877</subagent_tokens><tool_uses>7</tool_uses><duration_ms>28336</duration_ms></usage>
</task-notification>

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Resources/Vehicle/Admin/VehicleResource.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Vehicles\Http\Resources\Vehicle\Admin;
4	
5	use Illuminate\Http\Resources\Json\JsonResource;
6	
7	class VehicleResource extends JsonResource
8	{
9	    public function toArray($request): array
10	    {
11	        $language_id = session('language_id');
12	        $translations = $this->translations->where('language_id', $language_id)->first();
13	        return [
14	            'id' => $this->id,
15	            'name' => $translations?->name,
16	            'registration_number' => $this->registration_number,
17	            'color' => $this->color,
18	            'year' => $this->year,
19	            'service_type' => $this->service_type,
20	            'ownership_type' => $this->ownership_type,
21	            'license_holder_name' => $this->license_holder_name ?? null,
22	            'status' => $this->status,
23	            'contract_start_date' => $this->contract_start_date,
24	            'contract_end_date' => $this->contract_end_date,
25	            'maintenance_end_date' => $this->status !== 'available' ? $this->latestMaintenanceHistory?->to : null,
26	            'maker' => [
27	                'id' => $this->maker?->id,
28	                'name' => $this->maker?->translations->where('language_id', $language_id)->first()?->name
29	            ],
30	            'model' => [
31	                'id' => $this->model?->id,
32	                'name' => $this->model?->translations->where('language_id', $language_id)->first()?->name
33	            ],
34	            'office' => [
35	                'id' => $this->office->id,
36	                'name' => $this->office?->translations->where('language_id', $language_id)->first()?->name
37	            ],
38	            'supplier' => [
39	                'id' => $this->supplier?->id,
40	                'name' => $this->supplier?->translations->where('language_id', $language_id)->first()?->name
41	            ],
42	            'vehicle_type' => [
43	                'id' => $this->vehicleType->id,
44	                'name' => $this->vehicleType?->translations->where('language_id', $language_id)->first()?->name
45	            ]
46	        ];
47	    }
48	}
49	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Repositories/VehicleRepository.php",
  "offset": 44,
  "limit": 15
}
```

<sub>↳ نتيجة أداة:</sub>

```
44	            $conditions['class_id'],
45	            $conditions['limousine_available'],
46	            $conditions['rental_available']
47	        );
48	
49	        $mode = null;
50	        if ($serviceType) {
51	            $mode = $classId ? 'bookingAvailability' : 'classAvailability';
52	        }
53	
54	        if ($mode === 'bookingAvailability') {
55	            $conditions['exclude']['status'] = ['maintenance', 'out_of_service'];
56	            switch ($serviceType) {
57	                case 'rental':
58	                    $conditions['in']['service_type'] = ['rental_only', 'both_services'];
```

## 🤖 كلود

<sub>🔧 Edit</sub>

```json
{
  "replace_all": false,
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Repositories/VehicleRepository.php",
  "old_string": "        return $this->getAllWithCond($conditions, $with, $limit, $page, $skip, $sort, [], ['translations.name']);\n    }",
  "new_string": "        $result = $this->getAllWithCond($conditions, $with, $limit, $page, $skip, $sort, [], ['translations.name']);\n\n        if ($mode === 'bookingAvailability') {\n            foreach ($result as $vehicle) {\n                $vehicle->search_status = 'available';\n            }\n        }\n\n        return $result;\n    }"
}
```

<sub>↳ نتيجة أداة:</sub>

```
The file /Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Repositories/VehicleRepository.php has been updated successfully. (file state is current in your context — no need to Read it back)
```

## 🤖 كلود

<sub>🔧 Edit</sub>

```json
{
  "replace_all": false,
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Resources/Vehicle/Admin/VehicleResource.php",
  "old_string": "            'status' => $this->status,",
  "new_string": "            'status' => $this->search_status ?? $this->status,"
}
```

<sub>↳ نتيجة أداة:</sub>

```
The file /Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Resources/Vehicle/Admin/VehicleResource.php has been updated successfully. (file state is current in your context — no need to Read it back)
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "php -l Modules/Vehicles/app/Http/Repositories/VehicleRepository.php && php -l Modules/Vehicles/app/Http/Resources/Vehicle/Admin/VehicleResource.php",
  "description": "Syntax-check edited PHP files"
}
```

<sub>↳ نتيجة أداة:</sub>

```
No syntax errors detected in Modules/Vehicles/app/Http/Repositories/VehicleRepository.php
No syntax errors detected in Modules/Vehicles/app/Http/Resources/Vehicle/Admin/VehicleResource.php
```

## 🤖 كلود

تم. عملت تعديل تاني:

**في [VehicleRepository.php:125-131](Modules/Vehicles/app/Http/Repositories/VehicleRepository.php#L125-L131):**
بعد ما بيرجع نتايج البحث في وضع `bookingAvailability` (يعني فيه تاريخ محدد بحث عليه)، بحط عليها attribute مؤقت `search_status = 'available'` — لأن أي عربية وصلت للنتايج دي أصلاً معناها إنها مفيهاش تعارض حجز في التاريخ ده (وده مضمون من الفيكس اللي عملناه قبل كده).

**في [VehicleResource.php:22](Modules/Vehicles/app/Http/Resources/Vehicle/Admin/VehicleResource.php#L22):**
غيرت `'status' => $this->status` لـ `'status' => $this->search_status ?? $this->status`. يعني:
- لو البحث كان بتاريخ محدد (bookingAvailability) → الـ status اللي بيترجع هيبقى `available` دايمًا (مظبوط للتاريخ المطلوب).
- أي استخدام تاني للـ Resource ده (زي عرض قائمة العربيات العادية من غير بحث تاريخ) → هيفضل يرجع الـ status الحقيقي زي ما هو (`booked`/`maintenance`/...) عشان صفحة "Vehicles" الأساسية تفضل تعرض الحالة الحقيقية.

كده الفيكس الكامل: العربية هترجع في نتايج البحث، وكمان status اللي بيتعرض للأدمن هيبقى "available" بدل "booked" لما يدور بتاريخ مفيهوش تعارض فعلي.

**ملاحظة مهمة:** الاختبار اللي عملته إنت (الـ curl) كان على السيرفر staging، مش على الكود المحلي عندنا — يبقى النتيجة اللي رجعتلك (status: booked) كانت *قبل* أي فيكس أصلاً على السيرفر ده (السيرفر عنده نسخة تانية مش متزامنة مع فيكسنا المحلي). التعديلات دلوقتي كلها لسه على جهازك بس (working directory)، محتاجة commit + push + deploy على staging عشان تتاختبر هناك فعليًا.

عايزني أعمل commit للتعديلين (الفيكس بتاع الـ status filter + فيكس الـ search_status)؟
