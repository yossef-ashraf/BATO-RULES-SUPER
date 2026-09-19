# mitchdesigns-com/gobus-ksa #165 — Feature/booking

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/gobus-ksa/pull/165
- **اتعمل:** 2025-06-10T13:29:09Z · **آخر تحديث:** 2025-07-14T14:05:14Z
- **الكومنتات:** 1 ملخّص مراجعة، 20 على الكود، 3 في المحادثة
- **المراجعين:** nadermohamed1998, Ahmed-Fathy-1, yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `COMMENTED` · 2025-06-22T11:58:09Z
I have reviewed your PR and it's very good, it only needs another look and I need you to check the dashboard to build the form request right !

if you needed any more details or clarifications please ask me.

dashboard link : https://gorehleti.pages.dev/bookings/1001

## كومنتات على الكود

### `Modules/Booking/database/migrations/2025_06_21_000004_create_booking_attachments_table.php`:16 — Ahmed-Fathy-1 · 2025-07-14T07:46:07Z
```diff
@@ -0,0 +1,31 @@
+<?php
+
+use Illuminate\Support\Facades\Schema;
+use Illuminate\Database\Schema\Blueprint;
+use Modules\Booking\Models\BookingDocument;
+use Illuminate\Database\Migrations\Migration;
+use Modules\Booking\Models\BookingAttachment;
+
+return new class extends Migration
+{
+    public function up()
+    {
+        Schema::create('booking_attachments', function (Blueprint $table) {
+            $table->id();
+            $table->foreignId('booking_document_id')->constrained('booking_documents')->onDelete('cascade');
+            $table->string(column: 'name');
```
**Ahmed-Fathy-1:** Should we change `name` to an ENUM restricted to
- 'Passport' and 'Flight Ticket' to avoid invalid values?
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/165#discussion_r2204085670</sub>

### `Modules/Booking/database/migrations/2025_06_21_000004_create_booking_attachments_table.php`:17 — Ahmed-Fathy-1 · 2025-07-14T07:46:54Z
```diff
@@ -0,0 +1,31 @@
+<?php
+
+use Illuminate\Support\Facades\Schema;
+use Illuminate\Database\Schema\Blueprint;
+use Modules\Booking\Models\BookingDocument;
+use Illuminate\Database\Migrations\Migration;
+use Modules\Booking\Models\BookingAttachment;
+
+return new class extends Migration
+{
+    public function up()
+    {
+        Schema::create('booking_attachments', function (Blueprint $table) {
+            $table->id();
+            $table->foreignId('booking_document_id')->constrained('booking_documents')->onDelete('cascade');
+            $table->string(column: 'name');
+            $table->string('path');
```
**Ahmed-Fathy-1:** Consider using `text` instead of `string` for `path` in case file paths exceed 255 characters.
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/165#discussion_r2204087061</sub>

### `Modules/Booking/routes/admin.php`:1 — Ahmed-Fathy-1 · 2025-07-14T07:48:26Z
**Ahmed-Fathy-1:** Dashboard routes are still missing.
Define the endpoints for the admin dashboard here.
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/165#discussion_r2204089786</sub>

### `Modules/Booking/app/Http/Controllers/Site/BookingController.php`:35 — Ahmed-Fathy-1 · 2025-07-14T08:10:36Z
```diff
@@ -0,0 +1,68 @@
+<?php
+
+namespace Modules\Booking\Http\Controllers\Site;
+
+use Illuminate\Http\Request;
+use App\Http\Controllers\Controller;
+use Modules\Booking\Http\Services\Site\BookingService;
+use Modules\Booking\Http\Requests\Booking\Site\BookingCancelRequest;
+use Modules\Booking\Http\Requests\Booking\Site\BookingCreateRequest;
+use Modules\Booking\Http\Requests\Booking\Site\BookingUpdateRequest;
+use Modules\Booking\Http\Resources\Site\BookingResource;
+
+class BookingController extends Controller
+{
+    public function __construct(protected BookingService $bookingService) {}
+
+    public function pagination(Request $request)
+    {
+        $data = $this->bookingService->pagination($request);
+
+        return $this->apiResponse(200, $data['message'], BookingResource::collection($data['data']), null, $data['pagination']);
+    }
+
+    public function show($id)
+    {
+        $data = $this->bookingService->findById($id);
+        if ($data['error']) {
+            return $this->apiResponse(422, $data['message']);
+        }
+        return $this->apiResponse(200, $data['message'], new BookingResource($data['data']));
+    }
+
+    public function store(BookingCreateRequest $request)
+    {
+        $data = $this->bookingService->create($request->all());
```
**Ahmed-Fathy-1:** Any reason we’re passing **all** inputs?
Wouldn’t `$request->validated()` be safer than `$request->all()`.

uptade this in store, update and cancel function
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/165#discussion_r2204143985</sub>

### `Modules/Booking/database/migrations/2025_06_21_000001_create_bookings_table.php`:21 — Ahmed-Fathy-1 · 2025-07-14T08:17:09Z
```diff
@@ -0,0 +1,36 @@
+<?php
+
+use Illuminate\Database\Migrations\Migration;
+use Illuminate\Database\Schema\Blueprint;
+use Illuminate\Support\Facades\Schema;
+
+return new class extends Migration
+{
+    public function up()
+    {
+        Schema::create('bookings', function (Blueprint $table) {
+            $table->id();
+            $table->foreignId('package_id')->constrained('packages');
+            $table->foreignId('user_id')->constrained('users');
+            $table->foreignId('payment_method_id')->constrained('payment_methods');
+            $table->foreignId('trip_id')->constrained('trips');
+            $table->decimal('total_amount', 10, 2);
+            $table->decimal('taxes', 10, 2);
+            $table->enum('status', ['pending', 'success', 'cancelled', 'in-review', 'declined']);
+            $table->enum('payment_status', ['pending', 'fully-payed', 'partially-payed']);
+            $table->integer('number_of_guests');
```
**Ahmed-Fathy-1:** NOTE: This value is derived from the selected room type within the hotel attached to the chosen package.
 Front‑end will render it in the format “2 Adults, 1 Child”.
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/165#discussion_r2204163878</sub>

### `Modules/Booking/app/Http/Requests/Booking/Site/BookingCreateRequest.php`:31 — Ahmed-Fathy-1 · 2025-07-14T08:22:01Z
```diff
@@ -0,0 +1,75 @@
+<?php
+
+namespace Modules\Booking\Http\Requests\Booking\Site;
+
+use App\Http\Requests\handlingResponseRequest;
+
+class BookingCreateRequest extends handlingResponseRequest
+{
+    /**
+     * Determine if the user is authorized to make this request.
+     */
+    public function authorize(): bool
+    {
+        return true;
+    }
+
+    /**
+     * Get the validation rules that apply to the request.
+     */
+    public function rules(): array
+    {
+        return [
+            'package_id' => ['required', 'exists:packages,id'],
+            'trip_id' => ['required', 'exists:trips,id'],
+            'payment_method_id' => ['required', 'exists:payment_methods,id'],
+            'total_amount' => ['required', 'numeric', 'min:0'],
+            'number_of_guests' => ['required', 'integer', 'min:1'],
+            'discount_amount' => ['nullable', 'numeric', 'min:0'],
+            'booking_reference' => ['required', 'string', 'unique:bookings,booking_reference'],
+            'special_requests' => ['nullable', 'string'],
+            'cancellation_reason' => ['nullable', 'string'],
```
**Ahmed-Fathy-1:** Why are we validating `cancellation_reason` and `cancelled_at` during **booking creation**?  These fields only make sense when the booking is later cancelled, so they can probably be omitted here (or handled in a separate “cancel booking” flow).
 
'cancellation_reason' => ['nullable', 'string'],
'cancelled_at'        => ['nullable', 'date'],
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/165#discussion_r2204187928</sub>

### `Modules/Booking/app/Http/Services/Site/BookingService.php`:73 — Ahmed-Fathy-1 · 2025-07-14T08:35:35Z
```diff
@@ -0,0 +1,293 @@
+<?php
+namespace Modules\Booking\Http\Services\Site;
+
+use Illuminate\Support\Str;
+use Illuminate\Support\Facades\Auth;
+use Illuminate\Support\Facades\DB;
+use Illuminate\Http\UploadedFile;
+use Modules\Booking\Models\Booking;
+use Modules\Booking\Models\BookingDocument;
+use Modules\Booking\Models\BookingAttachment;
+use Modules\Booking\Http\Repositories\Site\BookingRepository;
+use Illuminate\Support\Facades\Log;
+use App\Http\Traits\UploadFileTrait;
+use Throwable;
+
+class BookingService
+{
+    use UploadFileTrait;
+
+    public function __construct(protected BookingRepository $bookingRepository) {}
+
+    public function pagination($request)
+    {
+        $conditions = $request->get('conditions', []);
+        $conditions['user_id'] = Auth::id();
+
+        $data = $this->bookingRepository->getAllWithCond(
+            $conditions,
+            $request->get('with', []),
+            (int) $request->get('limit', 15),
+            (int) $request->get('page', 1),
+            (int) $request->get('skip', 0),
+            $request->get('sort')
+        );
+
+        $pagination = [
+            'total' => $data->total(),
+            'count' => $data->count(),
+            'per_page' => $data->perPage(),
+            'current_page' => $data->currentPage(),
+            'total_pages' => $data->lastPage(),
+        ];
+
+        $response = [
+            'data' => $data->items(),
+            'pagination' => $pagination,
+            'error' => false,
+            'message' => __('Booking::booking.messages.success')
+        ];
+
+        return $response;
+    }
+
+    public function findById($id)
+    {
+        $data = $this->bookingRepository->findById($id);
+        if (!$data) {
+            return [
+                'error' => true,
+                'data' => [],
+                'message' => __('Booking::booking.messages.not_found')
+            ];
+        }
+        return [
+            'data' => $data,
+            'error' => false,
+            'message' => __('Booking::booking.messages.success')
+        ];
+    }
+
+    public function create(array $data)
+    {
```
**Ahmed-Fathy-1:** Initialize $booking to null so it’s always defined—even if an exception occurs before the booking record is created. This prevents the “Undefined variable $booking” error inside the catch block.
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/165#discussion_r2204219058</sub>

### `Modules/Booking/app/Http/Services/Site/BookingService.php`:112 — Ahmed-Fathy-1 · 2025-07-14T08:37:52Z
```diff
@@ -0,0 +1,293 @@
+<?php
+namespace Modules\Booking\Http\Services\Site;
+
+use Illuminate\Support\Str;
+use Illuminate\Support\Facades\Auth;
+use Illuminate\Support\Facades\DB;
+use Illuminate\Http\UploadedFile;
+use Modules\Booking\Models\Booking;
+use Modules\Booking\Models\BookingDocument;
+use Modules\Booking\Models\BookingAttachment;
+use Modules\Booking\Http\Repositories\Site\BookingRepository;
+use Illuminate\Support\Facades\Log;
+use App\Http\Traits\UploadFileTrait;
+use Throwable;
+
+class BookingService
+{
+    use UploadFileTrait;
+
+    public function __construct(protected BookingRepository $bookingRepository) {}
+
+    public function pagination($request)
+    {
+        $conditions = $request->get('conditions', []);
+        $conditions['user_id'] = Auth::id();
+
+        $data = $this->bookingRepository->getAllWithCond(
+            $conditions,
+            $request->get('with', []),
+            (int) $request->get('limit', 15),
+            (int) $request->get('page', 1),
+            (int) $request->get('skip', 0),
+            $request->get('sort')
+        );
+
+        $pagination = [
+            'total' => $data->total(),
+            'count' => $data->count(),
+            'per_page' => $data->perPage(),
+            'current_page' => $data->currentPage(),
+            'total_pages' => $data->lastPage(),
+        ];
+
+        $response = [
+            'data' => $data->items(),
+            'pagination' => $pagination,
+            'error' => false,
+            'message' => __('Booking::booking.messages.success')
+        ];
+
+        return $response;
+    }
+
+    public function findById($id)
+    {
+        $data = $this->bookingRepository->findById($id);
+        if (!$data) {
+            return [
+                'error' => true,
+                'data' => [],
+                'message' => __('Booking::booking.messages.not_found')
+            ];
+        }
+        return [
+            'data' => $data,
+            'error' => false,
+            'message' => __('Booking::booking.messages.success')
+        ];
+    }
+
+    public function create(array $data)
+    {
+        try {
+            DB::beginTransaction();
+            $bookingData = array_merge($data, [
+                'booking_reference' => $data['booking_reference'] ?? $this->generateBookingReference(),
+                'user_id' => Auth::id(),
+                'status' => Booking::STATUS_PENDING,
+                'payment_status' => Booking::PAYMENT_PENDING
+            ]);
+            $documents = $data['documents'] ?? [];
+            $extras = $data['extras'] ?? [];
+            unset($bookingData['documents'], $bookingData['extras']);
+
+            $booking = $this->bookingRepository->create($bookingData);
+
+            if (!empty($extras)) {
+                $booking->extras()->sync($extras);
+            }
+
+            if (!empty($documents)) {
+                $this->storeDocument($booking, $documents);
+            }
+
+            DB::commit();
+
+            $response = [
+                'data' => $booking,
+                'error' => false,
+                'message' => __('Booking::booking.messages.created')
+            ];
+            return $response;
+        } catch (Throwable $e) {
+            DB::rollBack();
+            Log::error('Booking creation failed: ' . $e->getMessage(), [
+                'data' => $data,
+                'trace' => $e->getTraceAsString()
+            ]);
+
+            $response = [
+                'data' => $booking,
+                'error' => false,
```
**Ahmed-Fathy-1:** `error` should be **true**, not false, to reflect the failure state.
And add `return $response;`
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/165#discussion_r2204225673</sub>

### `Modules/Booking/routes/api.php`:25 — Ahmed-Fathy-1 · 2025-07-14T08:54:01Z
```diff
@@ -0,0 +1,26 @@
+<?php
+
+use Illuminate\Support\Facades\Route;
+use Modules\Booking\Http\Controllers\Site\BookingController;
+
+/*
+ *--------------------------------------------------------------------------
+ * API Routes
+ *--------------------------------------------------------------------------
+ *
+ * Here is where you can register API routes for your application. These
+ * routes are loaded by the RouteServiceProvider within a group which
+ * is assigned the "api" middleware group. Enjoy building your API!
+ *
+*/
+
+Route::prefix('bookings')->group(function () {
+    Route::middleware(['JwtMiddleware'])->group(function () {
+        Route::get('/', [BookingController::class, 'pagination']);
+        Route::put('/{id}', [BookingController::class, 'update']);
+        Route::delete('/{id}', [BookingController::class, 'destroy']);
+        Route::post('/{id}/cancel', [BookingController::class, 'cancel']);
+    });
+    Route::get('/{id}', [BookingController::class, 'show']);
+    Route::post('/', [BookingController::class, 'store']);
```
**Ahmed-Fathy-1:** Wrap this route in JwtMiddleware so we have an authenticated user_id.
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/165#discussion_r2204270981</sub>

### `Modules/Booking/app/Http/Services/Site/BookingService.php`:76 — Ahmed-Fathy-1 · 2025-07-14T08:58:41Z
```diff
@@ -0,0 +1,293 @@
+<?php
+namespace Modules\Booking\Http\Services\Site;
+
+use Illuminate\Support\Str;
+use Illuminate\Support\Facades\Auth;
+use Illuminate\Support\Facades\DB;
+use Illuminate\Http\UploadedFile;
+use Modules\Booking\Models\Booking;
+use Modules\Booking\Models\BookingDocument;
+use Modules\Booking\Models\BookingAttachment;
+use Modules\Booking\Http\Repositories\Site\BookingRepository;
+use Illuminate\Support\Facades\Log;
+use App\Http\Traits\UploadFileTrait;
+use Throwable;
+
+class BookingService
+{
+    use UploadFileTrait;
+
+    public function __construct(protected BookingRepository $bookingRepository) {}
+
+    public function pagination($request)
+    {
+        $conditions = $request->get('conditions', []);
+        $conditions['user_id'] = Auth::id();
+
+        $data = $this->bookingRepository->getAllWithCond(
+            $conditions,
+            $request->get('with', []),
+            (int) $request->get('limit', 15),
+            (int) $request->get('page', 1),
+            (int) $request->get('skip', 0),
+            $request->get('sort')
+        );
+
+        $pagination = [
+            'total' => $data->total(),
+            'count' => $data->count(),
+            'per_page' => $data->perPage(),
+            'current_page' => $data->currentPage(),
+            'total_pages' => $data->lastPage(),
+        ];
+
+        $response = [
+            'data' => $data->items(),
+            'pagination' => $pagination,
+            'error' => false,
+            'message' => __('Booking::booking.messages.success')
+        ];
+
+        return $response;
+    }
+
+    public function findById($id)
+    {
+        $data = $this->bookingRepository->findById($id);
+        if (!$data) {
+            return [
+                'error' => true,
+                'data' => [],
+                'message' => __('Booking::booking.messages.not_found')
+            ];
+        }
+        return [
+            'data' => $data,
+            'error' => false,
+            'message' => __('Booking::booking.messages.success')
+        ];
+    }
+
+    public function create(array $data)
+    {
+        try {
+            DB::beginTransaction();
+            $bookingData = array_merge($data, [
```
**Ahmed-Fathy-1:** Where are the taxes in this request? I don't see them included.
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/165#discussion_r2204286262</sub>

### `Modules/Booking/app/Http/Services/Site/BookingService.php`:92 — Ahmed-Fathy-1 · 2025-07-14T09:25:48Z
```diff
@@ -0,0 +1,293 @@
+<?php
+namespace Modules\Booking\Http\Services\Site;
+
+use Illuminate\Support\Str;
+use Illuminate\Support\Facades\Auth;
+use Illuminate\Support\Facades\DB;
+use Illuminate\Http\UploadedFile;
+use Modules\Booking\Models\Booking;
+use Modules\Booking\Models\BookingDocument;
+use Modules\Booking\Models\BookingAttachment;
+use Modules\Booking\Http\Repositories\Site\BookingRepository;
+use Illuminate\Support\Facades\Log;
+use App\Http\Traits\UploadFileTrait;
+use Throwable;
+
+class BookingService
+{
+    use UploadFileTrait;
+
+    public function __construct(protected BookingRepository $bookingRepository) {}
+
+    public function pagination($request)
+    {
+        $conditions = $request->get('conditions', []);
+        $conditions['user_id'] = Auth::id();
+
+        $data = $this->bookingRepository->getAllWithCond(
+            $conditions,
+            $request->get('with', []),
+            (int) $request->get('limit', 15),
+            (int) $request->get('page', 1),
+            (int) $request->get('skip', 0),
+            $request->get('sort')
+        );
+
+        $pagination = [
+            'total' => $data->total(),
+            'count' => $data->count(),
+            'per_page' => $data->perPage(),
+            'current_page' => $data->currentPage(),
+            'total_pages' => $data->lastPage(),
+        ];
+
+        $response = [
+            'data' => $data->items(),
+            'pagination' => $pagination,
+            'error' => false,
+            'message' => __('Booking::booking.messages.success')
+        ];
+
+        return $response;
+    }
+
+    public function findById($id)
+    {
+        $data = $this->bookingRepository->findById($id);
+        if (!$data) {
+            return [
+                'error' => true,
+                'data' => [],
+                'message' => __('Booking::booking.messages.not_found')
+            ];
+        }
+        return [
+            'data' => $data,
+            'error' => false,
+            'message' => __('Booking::booking.messages.success')
+        ];
+    }
+
+    public function create(array $data)
+    {
+        try {
+            DB::beginTransaction();
+            $bookingData = array_merge($data, [
+                'booking_reference' => $data['booking_reference'] ?? $this->generateBookingReference(),
+                'user_id' => Auth::id(),
+                'status' => Booking::STATUS_PENDING,
+                'payment_status' => Booking::PAYMENT_PENDING
+            ]);
+            $documents = $data['documents'] ?? [];
+            $extras = $data['extras'] ?? [];
+            unset($bookingData['documents'], $bookingData['extras']);
+
+            $booking = $this->bookingRepository->create($bookingData);
+
+            if (!empty($extras)) {
+                $booking->extras()->sync($extras);
+            }
+
+            if (!empty($documents)) {
+                $this->storeDocument($booking, $documents);
```
**Ahmed-Fathy-1:** Loop through each document in the incoming request and store it individually. Passing the whole array at once would treat the collection as a single document,
so we iterate here to handle each document on its own.
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/165#discussion_r2204343999</sub>

### `Modules/Booking/app/Http/Resources/Site/BookingResource.php`:33 — Ahmed-Fathy-1 · 2025-07-14T09:31:58Z
```diff
@@ -0,0 +1,74 @@
+<?php
+
+namespace Modules\Booking\Http\Resources\Site;
+
+use Illuminate\Http\Resources\Json\JsonResource;
+
+class BookingResource extends JsonResource
+{
+    public function toArray($request)
+    {
+        return [
+            'id' => $this->id,
+            'booking_reference' => $this->booking_reference,
+            'status' => $this->status,
+            'payment_status' => $this->payment_status,
+            'total_amount' => $this->total_amount,
+            'taxes' => $this->taxes,
+            'discount_amount' => $this->discount_amount,
+            'final_amount' => $this->total_amount - $this->discount_amount,
+            'number_of_guests' => $this->number_of_guests,
+            'special_requests' => $this->special_requests,
+            'cancellation_reason' => $this->cancellation_reason,
+            'cancelled_at' => $this->cancelled_at,
+            'payment_method_id' => $this->payment_method_id,
+            'payment_method' => $this->paymentMethod->translations()->first()?->name ?? '',
+            'created_at' => $this->created_at->format('Y-m-d H:i:s'),
+            'updated_at' => $this->updated_at->format('Y-m-d H:i:s'),
+            'dates' => [
+                'start_date' => optional($this->trip?->start_date)->format('Y-m-d'),
+                'end_date' => optional($this->trip?->end_date)->format('Y-m-d'),
+                'nights' => $this->trip && $this->trip->start_date && $this->trip->end_date ? $this->trip->start_date->diffInDays($this->trip->end_date) : null,
+            ],
+            'user' => $this->whenLoaded('user', function () {
```
**Ahmed-Fathy-1:** `whenLoaded` function  don't working.
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/165#discussion_r2204357587</sub>

### `Modules/Booking/app/Http/Requests/Booking/Site/BookingCreateRequest.php`:26 — Ahmed-Fathy-1 · 2025-07-14T09:53:49Z
```diff
@@ -0,0 +1,75 @@
+<?php
+
+namespace Modules\Booking\Http\Requests\Booking\Site;
+
+use App\Http\Requests\handlingResponseRequest;
+
+class BookingCreateRequest extends handlingResponseRequest
+{
+    /**
+     * Determine if the user is authorized to make this request.
+     */
+    public function authorize(): bool
+    {
+        return true;
+    }
+
+    /**
+     * Get the validation rules that apply to the request.
+     */
+    public function rules(): array
+    {
+        return [
+            'package_id' => ['required', 'exists:packages,id'],
+            'trip_id' => ['required', 'exists:trips,id'],
+            'payment_method_id' => ['required', 'exists:payment_methods,id'],
+            'total_amount' => ['required', 'numeric', 'min:0'],
```
**Ahmed-Fathy-1:** `total_amount` should not be sent from the front end.
We need to calculate it ourselves on the backend.
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/165#discussion_r2204411843</sub>

### `Modules/Booking/database/migrations/2025_06_21_000004_create_booking_attachments_table.php`:17 — yossef-ashraf-MD · 2025-07-14T11:09:29Z
```diff
@@ -0,0 +1,31 @@
+<?php
+
+use Illuminate\Support\Facades\Schema;
+use Illuminate\Database\Schema\Blueprint;
+use Modules\Booking\Models\BookingDocument;
+use Illuminate\Database\Migrations\Migration;
+use Modules\Booking\Models\BookingAttachment;
+
+return new class extends Migration
+{
+    public function up()
+    {
+        Schema::create('booking_attachments', function (Blueprint $table) {
+            $table->id();
+            $table->foreignId('booking_document_id')->constrained('booking_documents')->onDelete('cascade');
+            $table->string(column: 'name');
+            $table->string('path');
```
**yossef-ashraf-MD:** Good review, but note: uploadFile() always changes the file name during upload automatically.
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/165#discussion_r2204608762</sub>

### `Modules/Booking/routes/admin.php`:1 — yossef-ashraf-MD · 2025-07-14T11:14:11Z
**yossef-ashraf-MD:** Do you know what a task frame is?
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/165#discussion_r2204632079</sub>

### `Modules/Booking/app/Http/Controllers/Site/BookingController.php`:35 — yossef-ashraf-MD · 2025-07-14T11:15:10Z
```diff
@@ -0,0 +1,68 @@
+<?php
+
+namespace Modules\Booking\Http\Controllers\Site;
+
+use Illuminate\Http\Request;
+use App\Http\Controllers\Controller;
+use Modules\Booking\Http\Services\Site\BookingService;
+use Modules\Booking\Http\Requests\Booking\Site\BookingCancelRequest;
+use Modules\Booking\Http\Requests\Booking\Site\BookingCreateRequest;
+use Modules\Booking\Http\Requests\Booking\Site\BookingUpdateRequest;
+use Modules\Booking\Http\Resources\Site\BookingResource;
+
+class BookingController extends Controller
+{
+    public function __construct(protected BookingService $bookingService) {}
+
+    public function pagination(Request $request)
+    {
+        $data = $this->bookingService->pagination($request);
+
+        return $this->apiResponse(200, $data['message'], BookingResource::collection($data['data']), null, $data['pagination']);
+    }
+
+    public function show($id)
+    {
+        $data = $this->bookingService->findById($id);
+        if ($data['error']) {
+            return $this->apiResponse(422, $data['message']);
+        }
+        return $this->apiResponse(200, $data['message'], new BookingResource($data['data']));
+    }
+
+    public function store(BookingCreateRequest $request)
+    {
+        $data = $this->bookingService->create($request->all());
```
**yossef-ashraf-MD:** good review
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/165#discussion_r2204635851</sub>

### `Modules/Booking/database/migrations/2025_06_21_000004_create_booking_attachments_table.php`:16 — yossef-ashraf-MD · 2025-07-14T11:20:16Z
```diff
@@ -0,0 +1,31 @@
+<?php
+
+use Illuminate\Support\Facades\Schema;
+use Illuminate\Database\Schema\Blueprint;
+use Modules\Booking\Models\BookingDocument;
+use Illuminate\Database\Migrations\Migration;
+use Modules\Booking\Models\BookingAttachment;
+
+return new class extends Migration
+{
+    public function up()
+    {
+        Schema::create('booking_attachments', function (Blueprint $table) {
+            $table->id();
+            $table->foreignId('booking_document_id')->constrained('booking_documents')->onDelete('cascade');
+            $table->string(column: 'name');
```
**yossef-ashraf-MD:** good review
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/165#discussion_r2204651030</sub>

### `Modules/Booking/database/migrations/2025_06_21_000001_create_bookings_table.php`:21 — yossef-ashraf-MD · 2025-07-14T11:22:45Z
```diff
@@ -0,0 +1,36 @@
+<?php
+
+use Illuminate\Database\Migrations\Migration;
+use Illuminate\Database\Schema\Blueprint;
+use Illuminate\Support\Facades\Schema;
+
+return new class extends Migration
+{
+    public function up()
+    {
+        Schema::create('bookings', function (Blueprint $table) {
+            $table->id();
+            $table->foreignId('package_id')->constrained('packages');
+            $table->foreignId('user_id')->constrained('users');
+            $table->foreignId('payment_method_id')->constrained('payment_methods');
+            $table->foreignId('trip_id')->constrained('trips');
+            $table->decimal('total_amount', 10, 2);
+            $table->decimal('taxes', 10, 2);
+            $table->enum('status', ['pending', 'success', 'cancelled', 'in-review', 'declined']);
+            $table->enum('payment_status', ['pending', 'fully-payed', 'partially-payed']);
+            $table->integer('number_of_guests');
```
**yossef-ashraf-MD:** I can’t understand what you mean.
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/165#discussion_r2204656135</sub>

### `Modules/Booking/app/Http/Requests/Booking/Site/BookingCreateRequest.php`:31 — yossef-ashraf-MD · 2025-07-14T11:32:31Z
```diff
@@ -0,0 +1,75 @@
+<?php
+
+namespace Modules\Booking\Http\Requests\Booking\Site;
+
+use App\Http\Requests\handlingResponseRequest;
+
+class BookingCreateRequest extends handlingResponseRequest
+{
+    /**
+     * Determine if the user is authorized to make this request.
+     */
+    public function authorize(): bool
+    {
+        return true;
+    }
+
+    /**
+     * Get the validation rules that apply to the request.
+     */
+    public function rules(): array
+    {
+        return [
+            'package_id' => ['required', 'exists:packages,id'],
+            'trip_id' => ['required', 'exists:trips,id'],
+            'payment_method_id' => ['required', 'exists:payment_methods,id'],
+            'total_amount' => ['required', 'numeric', 'min:0'],
+            'number_of_guests' => ['required', 'integer', 'min:1'],
+            'discount_amount' => ['nullable', 'numeric', 'min:0'],
+            'booking_reference' => ['required', 'string', 'unique:bookings,booking_reference'],
+            'special_requests' => ['nullable', 'string'],
+            'cancellation_reason' => ['nullable', 'string'],
```
**yossef-ashraf-MD:** good review
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/165#discussion_r2204674396</sub>

### `Modules/Booking/app/Http/Services/Site/BookingService.php`:73 — yossef-ashraf-MD · 2025-07-14T11:36:17Z
```diff
@@ -0,0 +1,293 @@
+<?php
+namespace Modules\Booking\Http\Services\Site;
+
+use Illuminate\Support\Str;
+use Illuminate\Support\Facades\Auth;
+use Illuminate\Support\Facades\DB;
+use Illuminate\Http\UploadedFile;
+use Modules\Booking\Models\Booking;
+use Modules\Booking\Models\BookingDocument;
+use Modules\Booking\Models\BookingAttachment;
+use Modules\Booking\Http\Repositories\Site\BookingRepository;
+use Illuminate\Support\Facades\Log;
+use App\Http\Traits\UploadFileTrait;
+use Throwable;
+
+class BookingService
+{
+    use UploadFileTrait;
+
+    public function __construct(protected BookingRepository $bookingRepository) {}
+
+    public function pagination($request)
+    {
+        $conditions = $request->get('conditions', []);
+        $conditions['user_id'] = Auth::id();
+
+        $data = $this->bookingRepository->getAllWithCond(
+            $conditions,
+            $request->get('with', []),
+            (int) $request->get('limit', 15),
+            (int) $request->get('page', 1),
+            (int) $request->get('skip', 0),
+            $request->get('sort')
+        );
+
+        $pagination = [
+            'total' => $data->total(),
+            'count' => $data->count(),
+            'per_page' => $data->perPage(),
+            'current_page' => $data->currentPage(),
+            'total_pages' => $data->lastPage(),
+        ];
+
+        $response = [
+            'data' => $data->items(),
+            'pagination' => $pagination,
+            'error' => false,
+            'message' => __('Booking::booking.messages.success')
+        ];
+
+        return $response;
+    }
+
+    public function findById($id)
+    {
+        $data = $this->bookingRepository->findById($id);
+        if (!$data) {
+            return [
+                'error' => true,
+                'data' => [],
+                'message' => __('Booking::booking.messages.not_found')
+            ];
+        }
+        return [
+            'data' => $data,
+            'error' => false,
+            'message' => __('Booking::booking.messages.success')
+        ];
+    }
+
+    public function create(array $data)
+    {
```
**yossef-ashraf-MD:** What do you mean?
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/165#discussion_r2204680765</sub>

## كومنتات المحادثة

### yossef-ashraf-MD · 2025-07-08T11:44:11Z
@nadermohamed1998 pls check

### Ahmed-Fathy-1 · 2025-07-14T09:39:18Z
I haven’t reviewed the `update`, `destroy`, or `cancel` Booking, 
 @yossef-ashraf-MD

### yossef-ashraf-MD · 2025-07-14T12:01:22Z
@Ahmed-Fathy-1 @nadermohamed1998 Check again.
