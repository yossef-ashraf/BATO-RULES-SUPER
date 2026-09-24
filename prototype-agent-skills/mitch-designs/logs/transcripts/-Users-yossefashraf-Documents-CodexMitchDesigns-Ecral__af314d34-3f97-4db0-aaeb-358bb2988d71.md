# ISS-1233 booking endpoint duplicate documents

- **المشروع:** -Users-yossefashraf-Documents-CodexMitchDesigns-Ecral
- **الجلسة:** `af314d34-3f97-4db0-aaeb-358bb2988d71`
- **من:** 2026-09-01T07:57:20.795Z → 2026-09-01T10:11:08.142Z
- **الرسائل:** 135

---

## 👤 إنت

"ISS-1233
Copy link
Bug: Duplicate Customer Documents Returned by Booking Endpoint
Ecral
Open
Urgent
Average
2 hrs
Details
Description
The booking details endpoint is returning duplicate customer documents.

For the same booking, the API response contains:

2 National ID records
2 Driver License records
As a result, the Admin Dashboard displays each document twice.

Current Behavior
The endpoint returns duplicate entries for the same document types.

Example:

National ID × 2
Driver License × 2
Expected Behavior
The endpoint should return only one record for each customer document type:

1 National ID
1 Driver License
The Admin Dashboard should display each document only once.

Action Required
Please check the booking documents endpoint and remove/prevent duplicate document records in the API response."

تقدر تشرح التاسك  و سبب التاسك دي و ايه الحل

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "git log --oneline -5 && echo \"---\" && ls",
  "description": "Check repo layout"
}
```

<sub>↳ نتيجة أداة:</sub>

```
9759410c fixes
363d0bd2 feat(social-auth): add error logging to handleSocialUser catch block
3794ae68 Merge pull request #993 from mitchdesigns-com/feature/customer-wallet-history-and-reason
73a391fc Merge branch 'main' of github.com:mitchdesigns-com/Ecral-be into feature/customer-wallet-history-and-reason
6a48f2e6 fixes
---
Modules
README.md
app
artisan
bootstrap
composer.json
composer.lock
config
database
deploy.sh
docs
modules_statuses.json
package-lock.json
package.json
phpunit.xml
public
reports
resources
routes
storage
stubs
tests
vendor
vite-module-loader.js
vite.config.js
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rniE \"document\" --include=*.ts -l src 2>/dev/null | grep -iE \"booking|document\" | head -50",
  "description": "Find document-related files"
}
```

<sub>↳ نتيجة أداة:</sub>

```
(eval):1: no matches found: --include=*.ts
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "ls Modules && echo \"---\" && grep -rniE \"customer.?document|nationalId|national_id|driver.?licen\" --include=*.php -l Modules | head -50",
  "description": "Find document files"
}
```

<sub>↳ نتيجة أداة:</sub>

```
Authentications
Authorization
Booking
Dashboard
Media
Offer
Payment
Reports
SEO
Setting
Test
Users
Vehicles
---
(eval):1: no matches found: --include=*.php
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rniE \"customer.?document|national_?id|driver.?licen\" --include=\"*.php\" -l Modules | head -50",
  "description": "Find document files"
}
```

<sub>↳ نتيجة أداة:</sub>

```
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php
Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php
Modules/Users/app/Http/Services/Admin/CustomerService.php
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rniE \"document\" --include=\"*.php\" -l Modules/Booking | head -50",
  "description": "Find booking document files"
}
```

<sub>↳ نتيجة أداة:</sub>

```
Modules/Booking/app/Classes/Actions/ResolveCustomerAction.php
Modules/Booking/app/Transformers/Admin/SingleLimousineBookingResource.php
Modules/Booking/app/Transformers/Admin/SingleRentalBookingResource.php
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php
Modules/Booking/app/Http/Services/Admin/RentalBookingService.php
Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingCreateRequest.php
Modules/Booking/app/Http/Services/Site/RentalBookingService.php
Modules/Booking/resources/lang/ar/RentalBooking.php
Modules/Booking/resources/lang/en/RentalBooking.php
Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -niE \"document\" Modules/Booking/app/Transformers/Admin/SingleRentalBookingResource.php Modules/Booking/app/Transformers/Admin/SingleLimousineBookingResource.php",
  "description": "Grep document in transformers"
}
```

<sub>↳ نتيجة أداة:</sub>

```
Modules/Booking/app/Transformers/Admin/SingleLimousineBookingResource.php:11:use Modules\Users\Transformers\DocumentResource;
Modules/Booking/app/Transformers/Admin/SingleLimousineBookingResource.php:71:            'documents' => DocumentResource::collection($this->customer?->documents),
Modules/Booking/app/Transformers/Admin/SingleRentalBookingResource.php:12:use Modules\Users\Transformers\DocumentResource;
Modules/Booking/app/Transformers/Admin/SingleRentalBookingResource.php:88:            'documents' => DocumentResource::collection($this->customer->documents),
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rniE \"function documents|documents\\(\\)\" --include=\"*.php\" Modules/Users/app/Models/ ; echo \"---MODEL---\"; grep -rniE \"class Document|national|driver|license|type\" Modules/Users/app/Models/Customer.php 2>/dev/null | head",
  "description": "Find documents relation"
}
```

<sub>↳ نتيجة أداة:</sub>

```
---MODEL---
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rlniE \"function documents\" --include=\"*.php\" Modules/ ; echo \"===\"; find Modules -iname \"*document*\" -name \"*.php\"",
  "description": "Find documents relation and model"
}
```

<sub>↳ نتيجة أداة:</sub>

```
===
Modules/Authentications/app/Http/Resources/DocumentResource.php
Modules/Authentications/app/Http/Requests/UploadDocumentRequest.php
Modules/Users/database/migrations/2025_11_11_123934_add_media_id_column_to_documents_table.php
Modules/Users/database/migrations/2025_08_13_131756_create_documents_table.php
Modules/Users/app/Enums/DocumentStatusEnum.php
Modules/Users/app/Models/Document.php
Modules/Users/app/Transformers/DocumentResource.php
Modules/Users/app/Http/Repositories/DocumentRepository.php
Modules/Users/app/Http/Requests/UpdateDocumentStatusRequest.php
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "Modules/Users/app/Models/Document.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Users\Models;
4	
5	use App\Models\User;
6	use Illuminate\Database\Eloquent\Model;
7	use Illuminate\Database\Eloquent\Factories\HasFactory;
8	use Illuminate\Database\Eloquent\Builder;
9	use Modules\Users\Enums\DocumentStatusEnum;
10	
11	class Document extends Model
12	{
13	    use HasFactory;
14	
15	    protected $fillable = [
16	        'user_id',
17	        'name',
18	        'path',
19	        'number',
20	        'expiry_date',
21	        'media_id',
22	        'status',
23	    ];
24	
25	    protected $casts = [
26	        'expiry_date' => 'date:Y-m-d',
27	    ];
28	
29	    public function user()
30	    {
31	        return $this->belongsTo(User::class);
32	    }
33	
34	    public function scopeValid(Builder $query): Builder
35	    {
36	        return $query->where('status', DocumentStatusEnum::APPROVED->value);
37	    }
38	
39	    public function scopeInvalid(Builder $query): Builder
40	    {
41	        return $query->whereIn('status', [DocumentStatusEnum::PENDING->value, DocumentStatusEnum::NOT_APPROVED->value, DocumentStatusEnum::EXPIRED->value]);
42	    }
43	
44	    public function scopeRejected(Builder $query): Builder
45	    {
46	        return $query->where('status', DocumentStatusEnum::NOT_APPROVED->value);
47	    }
48	}
49	
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "cat Modules/Users/database/migrations/2025_08_13_131756_create_documents_table.php Modules/Users/database/migrations/2025_11_11_123934_add_media_id_column_to_documents_table.php",
  "description": "Read migrations"
}
```

<sub>↳ نتيجة أداة:</sub>

```
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('documents', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('name');
            $table->string('number');
            $table->date('expiry_date');
            $table->string('path')->nullable();
            $table->enum('status', ['pending', 'approved', 'not_approved'])->default('pending');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('documents');
    }
};
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('documents', function (Blueprint $table) {
            $table->foreignId('media_id')->after('user_id')->nullable()->constrained()->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('documents', function (Blueprint $table) {
            $table->dropForeign(['media_id']);
            $table->dropColumn('media_id');
        });
    }
};
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rniE \"documents\\(\\)|hasMany\\(Document|Document::class|->documents\" --include=\"*.php\" Modules/ app/ | grep -v Transformer | head -40",
  "description": "Find document relationship and usage"
}
```

<sub>↳ نتيجة أداة:</sub>

```
Modules/Authentications/app/Http/Resources/ProfileResource.php:43:            'documents' => DocumentResource::collection($this->documents),
Modules/Authentications/app/Http/Resources/ProfileResource.php:44:            'documents_status' => $this->documents_status,
Modules/Authentications/app/Http/Services/Site/AuthenticationService.php:374:            $existingDocuments = $user->documents->keyBy('id');
Modules/Authentications/app/Http/Services/Site/AuthenticationService.php:387:                $user->documents()->updateOrCreate([
Modules/Authentications/app/Http/Services/Site/AuthenticationService.php:398:                $user->documents()->whereIn('id', $documentsToBeDeleted)->delete();
Modules/Booking/app/Http/Services/Site/RentalBookingService.php:96:            $approvalStatus = $this->customerService->resolveDocumentApprovalStatus($customer->documents());
Modules/Booking/app/Classes/Actions/ResolveCustomerAction.php:37:                    $customer->documents()->createMany($customerDetails['documents']);
Modules/Booking/app/Http/Services/Admin/RentalBookingService.php:201:                'status' => !$this->customerRepository->findById($customerId)->documents()->invalid()->exists() ? RentalBookingStatusEnum::CONFIRMED->value : RentalBookingStatusEnum::IN_REVIEW->value,
Modules/Payment/app/Http/Services/Site/MpgsService.php:308:        $approvalStatus = $this->customerService->resolveDocumentApprovalStatus($customer->documents());
Modules/Users/app/Http/Services/Admin/CustomerService.php:124:                        $customer->documents()->create([
Modules/Users/app/Http/Services/Admin/CustomerService.php:176:                        $existingDocument = $customer->documents()->find($document['id']);
Modules/Users/app/Http/Services/Admin/CustomerService.php:188:                            $customer->documents()->create([
Modules/Users/app/Http/Services/Admin/CustomerService.php:256:        $document = $customer->documents->where('id', $document_id)->first();
Modules/Users/app/Http/Services/Admin/CustomerService.php:282:            $approvalStatus = $this->resolveDocumentApprovalStatus($customer->documents());
app/Models/User.php:122:    public function documents(): HasMany
app/Models/User.php:124:        return $this->hasMany(Document::class);
app/Models/User.php:158:        if ($this->documents->isEmpty()) {
app/Models/User.php:162:        if ($this->documents->contains('status', 'rejected')) {
app/Models/User.php:166:        if ($this->documents->contains('status', 'not_approved')) {
app/Models/User.php:170:        if ($this->documents->contains('status', 'pending')) {
app/Models/User.php:174:        if ($this->documents->contains('status', 'expired')) {
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "Modules/Booking/app/Classes/Actions/ResolveCustomerAction.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Booking\Classes\Actions;
4	
5	use Carbon\Carbon;
6	use Exception;
7	use Illuminate\Support\Facades\Auth;
8	use Modules\Users\Http\Repositories\CustomerRepository;
9	use Modules\Users\Http\Services\Admin\CustomerService;
10	
11	class ResolveCustomerAction
12	{
13	    public function __construct(protected CustomerRepository $customerRepository, protected CustomerService $customerService) {}
14	
15	    public function execute($customerDetails)
16	    {
17	        if (Auth::check()) {
18	            return Auth::user();
19	        } else {
20	            $existingCustomer = $this->customerRepository->getAllWithCond([
21	                'or' => [
22	                    ['email', $customerDetails['email']],
23	                    ['phone', $customerDetails['phone']]
24	                ],
25	            ])->first();
26	
27	            if ($existingCustomer) {
28	                return $existingCustomer;
29	            } else {
30	                $customerDetails['documents'] = $this->normalizeDocumentDates($customerDetails['documents'] ?? []);
31	                $customerResponse = $this->customerService->create($customerDetails);
32	                $customer = $customerResponse['data'];
33	                if (!$customer) {
34	                    throw new Exception(__('Booking::LimousineBooking.customer_creation_failed'));
35	                }
36	                if (!empty($customerDetails['documents'])) {
37	                    $customer->documents()->createMany($customerDetails['documents']);
38	                }
39	            }
40	        }
41	        return $customer;
42	    }
43	
44	    /**
45	     * Normalize incoming document dates (e.g. ISO 8601 "2026-12-10T10:00:00.000Z")
46	     * to the "Y-m-d" format MySQL date columns accept.
47	     */
48	    protected function normalizeDocumentDates(array $documents): array
49	    {
50	        return array_map(function ($document) {
51	            if (!empty($document['expiry_date'])) {
52	                $document['expiry_date'] = Carbon::parse($document['expiry_date'])->format('Y-m-d');
53	            }
54	            return $document;
55	        }, $documents);
56	    }
57	}
58	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "Modules/Users/app/Http/Services/Admin/CustomerService.php",
  "offset": 95,
  "limit": 130
}
```

<sub>↳ نتيجة أداة:</sub>

```
95	
96	        if (!$data) {
97	            return ['data' => null, 'error' => true, 'message' => __('Users::customer.not_found')];
98	        }
99	
100	        return ['data' => $data, 'error' => false, 'message' => __('Users::customer.success')];
101	    }
102	
103	    public function create($request)
104	    {
105	        try {
106	            DB::beginTransaction();
107	            $request['role'] = UserRoles::GUEST->value;
108	
109	            $request['password'] = Str::random(12);
110	            $request['is_active'] = true;
111	            $request['wallet'] = 0;
112	            if (empty($request['membership_id'])) {
113	                $defaultMembership = $this->membershipRepository->getDefaultMembership();
114	                if ($defaultMembership) {
115	                    $request['membership_id'] = $defaultMembership->id;
116	                }
117	            }
118	
119	            $customer = $this->customerRepository->create($request);
120	
121	            if ($customer && !empty($request['documents'])) {
122	                foreach ($request['documents'] as $document) {
123	                    if (isset($document['image_id']) && $document['image_id']) {
124	                        $customer->documents()->create([
125	                            'name' => $document['name'],
126	                            'media_id' => $document['image_id'],
127	                            'path' => $path ?? null,
128	                            'number' => $document['number'],
129	                            'expiry_date' => $document['expiry_date'],
130	                            'status' => 'pending',
131	                        ]);
132	                    }
133	                }
134	            }
135	
136	            DB::commit();
137	            $customer->load('documents');
138	            ActivityLogService::logUserRegistration($customer);
139	
140	            return [
141	                'data' => $customer,
142	                'error' => false,
143	                'message' => __('Users::customer.success')
144	            ];
145	        } catch (Exception $e) {
146	            DB::rollBack();
147	            Log::error('Error creating customer: ' . $e->getMessage());
148	            return [
149	                'data' => null,
150	                'error' => true,
151	                'message' => __('Users::customer.error') . ': ' . $e->getMessage()
152	            ];
153	        }
154	    }
155	
156	    public function update($id, $request)
157	    {
158	        try {
159	            DB::beginTransaction();
160	
161	            $customer = $this->customerRepository->findById($id);
162	
163	            if (!$customer) {
164	                return [
165	                    'data' => null,
166	                    'error' => true,
167	                    'message' => __('Users::customer.not_found')
168	                ];
169	            }
170	
171	            $updatedCustomer = $this->customerRepository->update($id, $request);
172	
173	            if ($updatedCustomer && !empty($request['documents'])) {
174	                foreach ($request['documents'] as $document) {
175	                    if (isset($document['id']) && !empty($document['id'])) {
176	                        $existingDocument = $customer->documents()->find($document['id']);
177	                        if ($existingDocument) {
178	                            $existingDocument->update([
179	                                'name' => $document['name'],
180	                                'number' => $document['number'],
181	                                'expiry_date' => $document['expiry_date'],
182	                                'media_id' => $document['image_id'],
183	                                'status' => 'pending',
184	                            ]);
185	                        }
186	                    } else {
187	                        if (isset($document['image_id']) && $document['image_id']) {
188	                            $customer->documents()->create([
189	                                'name' => $document['name'],
190	                                'media_id' => $document['image_id'],
191	                                'path' => $path ?? null,
192	                                'number' => $document['number'],
193	                                'expiry_date' => $document['expiry_date'],
194	                                'status' => 'pending',
195	                            ]);
196	                        }
197	                    }
198	                }
199	            }
200	
201	            if ($updatedCustomer && isset($request['segment_ids']) && !empty($request['segment_ids'])) {
202	                $updatedCustomer->segments()->sync($request['segment_ids']);
203	            }
204	
205	            DB::commit();
206	
207	            $customer = $this->customerRepository->findById($id, ['documents', 'segments']);
208	            ActivityLogService::logEntityUpdate($customer, $request);
209	
210	            return ['data' => $customer, 'error' => false, 'message' => __('Users::customer.success')];
211	        } catch (Exception $e) {
212	            DB::rollBack();
213	            Log::error('Error updating customer: ' . $e->getMessage());
214	            return [
215	                'data' => null,
216	                'error' => true,
217	                'message' => __('Users::customer.error') . ': ' . $e->getMessage()
218	            ];
219	        }
220	    }
221	
222	    public function destroy($id)
223	    {
224	        $customer = $this->customerRepository->findById($id);
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "Modules/Authentications/app/Http/Services/Site/AuthenticationService.php",
  "offset": 355,
  "limit": 55
}
```

<sub>↳ نتيجة أداة:</sub>

```
355	                'message' => __('Authentications::profile.profile_retrieved')
356	            ];
357	        } catch (\Exception $e) {
358	            return [
359	                'data' => null,
360	                'error' => true,
361	                'message' => __('Authentications::profile.profile_error')
362	            ];
363	        }
364	    }
365	
366	    public function updateProfile($requestData)
367	    {
368	        try {
369	            $user = $this->authenticationRepository->findById(Auth::id());
370	            $requestData['birth_date'] = $requestData['birth_date'] ? date('Y-m-d', strtotime($requestData['birth_date'])) : null;
371	            $user->update($requestData);
372	            ActivityLogService::logProfileUpdate($user, $requestData);
373	
374	            $existingDocuments = $user->documents->keyBy('id');
375	            $oldDocumentsIDs = $existingDocuments->keys()->toArray();
376	            $newDocumentsIDs = [];
377	            $documents = $requestData['documents'] ?? [];
378	            $hasReuploadedDocument = false;
379	            foreach ($documents as $document) {
380	                $newDocumentsIDs[] = $document['id'] ?? null;
381	                $document['show_in_media'] = false;
382	                $existing = !empty($document['id']) ? $existingDocuments->get($document['id']) : null;
383	                if ($existing && isset($document['media_id']) && (int) $document['media_id'] !== (int) $existing->media_id) {
384	                    $document['status'] = 'pending';
385	                    $hasReuploadedDocument = true;
386	                }
387	                $user->documents()->updateOrCreate([
388	                    'id' => $document['id'] ?? null
389	                ], $document);
390	
391	                if (isset($document['type'])) {
392	                    ActivityLogService::logDocumentUpload($user, $document['type']);
393	                }
394	            }
395	
396	            $documentsToBeDeleted = array_diff($oldDocumentsIDs, $newDocumentsIDs);
397	            if (!empty($documentsToBeDeleted)) {
398	                $user->documents()->whereIn('id', $documentsToBeDeleted)->delete();
399	            }
400	
401	            if ($hasReuploadedDocument) {
402	                $customerRejectedBookings = $this->rentalBookingRepository->getRejectedBookingsByCustomer($user->id);
403	                foreach ($customerRejectedBookings as $customerRejectedBooking) {
404	                    $this->rentalBookingRepository->update($customerRejectedBooking->id, [
405	                        'status' => RentalBookingStatusEnum::IN_REVIEW->value
406	                    ]);
407	                }
408	            }
409	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "Modules/Booking/app/Transformers/Admin/SingleRentalBookingResource.php",
  "offset": 60,
  "limit": 40
}
```

<sub>↳ نتيجة أداة:</sub>

```
60	                        : null,
61	                    'method' => PaymentMethodResource::make($this->latestTransaction?->paymentMethod),
62	                    'attachment' => $this->getImageData($this->latestTransaction?->transfer_attachment_id),
63	                    'points_earned' => $this->earned_points ?? 0,
64	                    'offer_discount' => $this->offer_discount ?? 0,
65	                    'offer_applied' => $this->offer_id ? true : false,
66	                    'offer_details' => $this->offer_details,
67	                ],
68	            ],
69	
70	            'trip' => [
71	                'id' => $trip?->id,
72	                'booking_id' => $this->id,
73	                'status' => $trip?->status,
74	                'dates' => [
75	                    'pickup_date' => $this->pickup_date?->format('F j, Y'),
76	                    'pickup_time' => $this->pickup_date?->format('H:i:s'),
77	                    'dropoff_date' => $this->dropoff_date?->format('F j, Y'),
78	                    'dropoff_time' => $this->dropoff_date?->format('H:i:s'),
79	                ],
80	                'pickup_location' => $this->getPickupLocation($language_id),
81	                'dropoff_location' => $this->getDropOffLocation($language_id),
82	                'rental_class' => RentalClassResource::make($this->rentalClass),
83	                'vehicle' => VehicleResourceSingle::make($trip?->vehicle)
84	            ],
85	
86	            'extras' => ExtraResource::collection($extras),
87	            'admin_notes' => AdminNoteResource::collection($this->adminNotes),
88	            'documents' => DocumentResource::collection($this->customer->documents),
89	            'activity_logs' => ActivityLogResource::collection($this->activityLogs()->orderBy('created_at', 'desc')->get()),
90	            'customer' => CustomerResource::make($this->customer),
91	        ];
92	    }
93	
94	    private function getPickupLocation($language_id)
95	    {
96	        $city = $this->pickupCity?->translations->where('language_id', $language_id)->first()?->name;
97	        $area = $this->pickupArea?->translations->where('language_id', $language_id)->first()?->name;
98	
99	        switch ($this->pickup_type) {
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -niE \"documents|with\\(|load\\(|join\" Modules/Booking/app/Http/Services/Admin/RentalBookingService.php | head -40",
  "description": "grep RentalBookingService admin"
}
```

<sub>↳ نتيجة أداة:</sub>

```
201:                'status' => !$this->customerRepository->findById($customerId)->documents()->invalid()->exists() ? RentalBookingStatusEnum::CONFIRMED->value : RentalBookingStatusEnum::IN_REVIEW->value,
336:                'data' => $booking->fresh()->load('trips.vehicle', 'trips.driver'),
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -niE \"function show|function getSingle|SingleRentalBookingResource|->load\\(|with\\(\\[|findById\" Modules/Booking/app/Http/Services/Admin/RentalBookingService.php",
  "description": "Find show method"
}
```

<sub>↳ نتيجة أداة:</sub>

```
132:    public function findById($id)
134:        $data = $this->rentalBookingRepository->findById($id);
159:            $paymentMethodCode = $this->paymentMethodRepository->findById($payment_and_notes['payment_method_id'])?->code;
201:                'status' => !$this->customerRepository->findById($customerId)->documents()->invalid()->exists() ? RentalBookingStatusEnum::CONFIRMED->value : RentalBookingStatusEnum::IN_REVIEW->value,
252:            $booking = $this->rentalBookingRepository->findById($bookingId);
263:            $vehicle = $this->vehicleRepository->findById($vehicleId);
336:                'data' => $booking->fresh()->load('trips.vehicle', 'trips.driver'),
353:        $booking = $this->rentalBookingRepository->findById($bookingId);
379:            $rentalBooking = $this->rentalBookingRepository->findById($id);
455:            $paymentMethod = $this->paymentMethodRepository->findById($payment_and_notes['payment_method_id']);
480:            $booking = $this->rentalBookingRepository->findById($id);
620:            $booking = $this->rentalBookingRepository->findById($id);
689:            $booking = $this->rentalBookingRepository->findById($id);
742:            $booking = $this->rentalBookingRepository->findById($id);
828:            $booking = $this->rentalBookingRepository->findById($id);
875:            $booking = $this->rentalBookingRepository->findById($id);
911:            $paymentMethod = $this->paymentMethodRepository->findById($data['payment_method_id']);
967:        $booking = $this->rentalBookingRepository->findById($id);
989:            $rentalClass = $this->rentalClassRepository->findById($rentalClassId);
1134:            $booking = $this->rentalBookingRepository->findById($id);
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "Modules/Booking/app/Http/Services/Admin/RentalBookingService.php",
  "offset": 132,
  "limit": 15
}
```

<sub>↳ نتيجة أداة:</sub>

```
132	    public function findById($id)
133	    {
134	        $data = $this->rentalBookingRepository->findById($id);
135	
136	        if (!$data) {
137	            return [
138	                'data' => 0,
139	                'error' => true,
140	                'message' => __('Booking::RentalBooking.not_found')
141	            ];
142	        }
143	
144	        return [
145	            'data' => $data,
146	            'error' => false,
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -niE \"function findById|documents|with\\(|load\" Modules/Booking/app/Http/Repositories/RentalBookingRepository.php 2>/dev/null; find Modules/Booking -iname \"RentalBookingRepository.php\"",
  "description": "repo findById"
}
```

<sub>↳ نتيجة أداة:</sub>

```
Modules/Booking/app/Http/Repositories/RentalBookingRepository.php
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -niE \"function findById|relations|with|customer|document\" Modules/Booking/app/Http/Repositories/RentalBookingRepository.php | head -40",
  "description": "repo detail"
}
```

<sub>↳ نتيجة أداة:</sub>

```
13:    protected const DEFAULT_RELATIONS = [
14:        'customer',
32:    public function getAllRentalsWithCond($conditions, $with, int $limit, int $page, int $skip, $sort)
35:        $allRelations = array_merge(self::DEFAULT_RELATIONS, $with);
37:        return $this->getAllWithCond($allConditions, $allRelations, $limit, $page, $skip, $sort);
102:    public function getRejectedBookingsByCustomer(int $customerId)
105:            ->where('customer_id', $customerId)
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "Modules/Booking/app/Http/Repositories/RentalBookingRepository.php",
  "offset": 1,
  "limit": 32
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Booking\Http\Repositories;
4	
5	use App\Http\Abstract\BaseRepository;
6	use Illuminate\Support\Facades\DB;
7	use Modules\Booking\Enums\RentalBookingStatusEnum;
8	use Modules\Booking\Models\RentalBooking;
9	
10	class RentalBookingRepository extends BaseRepository
11	{
12	    protected const DEFAULT_CONDITIONS = [];
13	    protected const DEFAULT_RELATIONS = [
14	        'customer',
15	        'rentalClass',
16	        'paymentTransactions',
17	        'pickupOffice',
18	        'dropOffOffice',
19	        'pickupCity',
20	        'dropOffCity',
21	        'trips.vehicle.translations',
22	        'trips.driver',
23	        'extras',
24	        'adminNotes',
25	    ];
26	
27	    public function __construct(RentalBooking $Model)
28	    {
29	        parent::__construct($Model);
30	    }
31	
32	    public function getAllRentalsWithCond($conditions, $with, int $limit, int $page, int $skip, $sort)
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -niE \"document|ResolveCustomer|customer|createMany|create\\(\" Modules/Booking/app/Http/Services/Site/RentalBookingService.php | head -40",
  "description": "site rental booking service"
}
```

<sub>↳ نتيجة أداة:</sub>

```
17:use Modules\Booking\Classes\Actions\ResolveCustomerAction;
23:use Modules\Users\Http\Services\Admin\CustomerService;
38:        protected ResolveCustomerAction $resolveCustomerDataAction,
39:        protected CustomerService $customerService
86:    public function create($data)
91:            $customerDetails = $data['customer_details'] ?? [];
93:            $customer = $this->resolveCustomerDataAction->execute($customerDetails);
94:            $customerId = $customer->id;
96:            $approvalStatus = $this->customerService->resolveDocumentApprovalStatus($customer->documents());
121:                'customer_id' => $customerId,
188:            $booking = $this->rentalBookingRepository->create($bookingData);
191:                    $booking->extras()->create([
198:            $booking->trips()->create([
228:            ActivityLogService::logBookingCreation($booking, $customer);
462:                    $booking->extras()->create([
519:        $customer = $booking->customer;
521:        if ($customer->id !== Auth::id()) {
525:                'message' => __('Booking::RentalBooking.booking_not_belong_to_customer')
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -niE \"document\" Modules/Authentications/app/Http/Services/Site/AuthenticationService.php",
  "description": "all document refs in auth service"
}
```

<sub>↳ نتيجة أداة:</sub>

```
13:use Modules\Users\Http\Repositories\DocumentRepository;
41:        protected DocumentRepository $documentRepository,
349:                'documents'
374:            $existingDocuments = $user->documents->keyBy('id');
375:            $oldDocumentsIDs = $existingDocuments->keys()->toArray();
376:            $newDocumentsIDs = [];
377:            $documents = $requestData['documents'] ?? [];
378:            $hasReuploadedDocument = false;
379:            foreach ($documents as $document) {
380:                $newDocumentsIDs[] = $document['id'] ?? null;
381:                $document['show_in_media'] = false;
382:                $existing = !empty($document['id']) ? $existingDocuments->get($document['id']) : null;
383:                if ($existing && isset($document['media_id']) && (int) $document['media_id'] !== (int) $existing->media_id) {
384:                    $document['status'] = 'pending';
385:                    $hasReuploadedDocument = true;
387:                $user->documents()->updateOrCreate([
388:                    'id' => $document['id'] ?? null
389:                ], $document);
391:                if (isset($document['type'])) {
392:                    ActivityLogService::logDocumentUpload($user, $document['type']);
396:            $documentsToBeDeleted = array_diff($oldDocumentsIDs, $newDocumentsIDs);
397:            if (!empty($documentsToBeDeleted)) {
398:                $user->documents()->whereIn('id', $documentsToBeDeleted)->delete();
401:            if ($hasReuploadedDocument) {
413:                'documents'
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -niE \"document|image_id|media_id|number|expiry\" Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingCreateRequest.php",
  "description": "document request fields"
}
```

<sub>↳ نتيجة أداة:</sub>

```
Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingCreateRequest.php:93:            'trip_information.airport_data.first_trip.pickup_flight_number' => [
Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingCreateRequest.php:129:            'trip_information.airport_data.first_trip.dropoff_flight_number' => [
Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingCreateRequest.php:164:            'trip_information.airport_data.second_trip.pickup_flight_number' => [
Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingCreateRequest.php:174:            'trip_information.airport_data.second_trip.dropoff_flight_number' => [
Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingCreateRequest.php:311:            'customer_details.documents' => 'nullable|array',
Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingCreateRequest.php:312:            'customer_details.documents.*.name' => 'required|string|max:255',
Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingCreateRequest.php:313:            'customer_details.documents.*.number' => 'required|string|max:255',
Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingCreateRequest.php:314:            'customer_details.documents.*.expiry_date' => 'required|date|after:today',
Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingCreateRequest.php:315:            'customer_details.documents.*.image_id' => 'required|integer|exists:media,id',
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php:70:            'booking_details.flight_number' => ['nullable', 'string', 'max:255'],
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php:96:            'customer_details.documents' => ['nullable', 'array', 'required_if:customer_details.customer_id,null'],
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php:97:            'customer_details.documents.*.name' => 'required|string|max:255',
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php:98:            'customer_details.documents.*.number' => 'required|string|max:255',
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php:99:            'customer_details.documents.*.expiry_date' => 'required|date|after:today',
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php:100:            'customer_details.documents.*.image_id' => 'required|integer|exists:media,id',
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php:164:                                'minimum_amount' => number_format($minimumDeposit, 2),
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php:259:            'customer_details.phone_number.required_if' => __('Booking::RentalBooking.validation.phone_number.required_if'),
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php:260:            'customer_details.phone_number.string' => __('Booking::RentalBooking.validation.phone_number.string'),
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php:261:            'customer_details.phone_number.max' => __('Booking::RentalBooking.validation.phone_number.max'),
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php:266:            'customer_details.whatsapp_phone_number.required_if' => __('Booking::RentalBooking.validation.whatsapp_phone_number.required_if'),
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php:267:            'customer_details.whatsapp_phone_number.string' => __('Booking::RentalBooking.validation.whatsapp_phone_number.string'),
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php:268:            'customer_details.whatsapp_phone_number.max' => __('Booking::RentalBooking.validation.whatsapp_phone_number.max'),
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php:270:            'customer_details.national_id_image_id.required_if' => __('Booking::RentalBooking.validation.national_id_image_id.required_if'),
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php:271:            'customer_details.national_id_image_id.exists' => __('Booking::RentalBooking.validation.national_id_image_id.exists'),
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php:276:            'customer_details.driver_license_image_id.required_if' => __('Booking::RentalBooking.validation.driver_license_image_id.required_if'),
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php:277:            'customer_details.driver_license_image_id.exists' => __('Booking::RentalBooking.validation.driver_license_image_id.exists'),
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -niE \"document|ResolveCustomer|createMany|customerService->create\" Modules/Booking/app/Http/Services/Site/LimousineBookingService.php",
  "description": "limousine site service doc flow"
}
```

<sub>↳ نتيجة أداة:</sub>

```
13:use Modules\Booking\Classes\Actions\ResolveCustomerAction;
30:        protected ResolveCustomerAction $resolveCustomerDataAction,
99:            $customer = $this->resolveCustomerDataAction->execute($customerDetails);
```

## 🤖 كلود

## شرح التاسك ISS-1233

### المشكلة
لما الـ Admin Dashboard بيفتح تفاصيل حجز (booking details endpoint)، بترجع مستندات العميل مكرّرة:
- National ID مرتين
- Driver License مرتين

فالداشبورد بيعرض كل مستند مرّتين.

### سبب المشكلة (Root Cause)

التكرار مش في الـ response نفسه — دي **صفوف مكرّرة فعليًا في جدول `documents`** بتتخلق وقت إنشاء الحجز لعميل جديد (guest).

الـ endpoint اللي بيعرض المستندات:
[SingleRentalBookingResource.php:88](Modules/Booking/app/Transformers/Admin/SingleRentalBookingResource.php#L88) و [SingleLimousineBookingResource.php:71](Modules/Booking/app/Transformers/Admin/SingleLimousineBookingResource.php#L71):
```php
'documents' => DocumentResource::collection($this->customer->documents),
```
ده بيقرأ من الداتابيز مباشرة، يعني الداتا نفسها متكررة.

**مصدر التكرار** — في [ResolveCustomerAction.php](Modules/Booking/app/Classes/Actions/ResolveCustomerAction.php#L29-L38) وقت إنشاء عميل جديد:

```php
$customerResponse = $this->customerService->create($customerDetails);   // (1) بتنشئ المستندات
$customer = $customerResponse['data'];
...
if (!empty($customerDetails['documents'])) {
    $customer->documents()->createMany($customerDetails['documents']);   // (2) بتنشئها تاني!
}
```

- الخطوة (1): `CustomerService::create()` في [CustomerService.php:121-134](Modules/Users/app/Http/Services/Admin/CustomerService.php#L121-L134) بتلفّ على `$request['documents']` وتعمل `->create()` لكل مستند فيه `image_id` (والـ request بيفرض `image_id` مطلوب — [RentalBookingCreateRequest.php:100](Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php#L100)).
- الخطوة (2): `ResolveCustomerAction` بترجع تعمل `createMany()` لنفس المستندات مرة تانية.

النتيجة: كل مستند يتسجّل مرتين → National ID ×2، Driver License ×2. (النسخة التانية بتبقى ناقصة `media_id` لأن `createMany` بيستخدم `image_id` وهو مش ضمن `$fillable` في [Document.php:15-23](Modules/Users/app/Models/Document.php#L15-L23)).

الحجز بيمرّ من نفس المسار في الحالتين (Rental + Limousine) عن طريق `ResolveCustomerAction`، فالباجّ بيظهر في الاتنين.

### الحل

**1. منع التكرار (الأساسي):** احذف الـ `createMany` المكررة من [ResolveCustomerAction.php:36-38](Modules/Booking/app/Classes/Actions/ResolveCustomerAction.php#L36-L38)، لأن `CustomerService::create()` بتحفظ المستندات أصلاً:

```php
$customerDetails['documents'] = $this->normalizeDocumentDates($customerDetails['documents'] ?? []);
$customerResponse = $this->customerService->create($customerDetails);
$customer = $customerResponse['data'];
if (!$customer) {
    throw new Exception(__('Booking::LimousineBooking.customer_creation_failed'));
}
// ← شيل بلوك createMany بالكامل
```

(خلي بالك: `normalizeDocumentDates` لسه لازم يفضل، لأن `CustomerService::create` بتمرّر `expiry_date` زي ما هي بدون تحويل صيغة.)

**2. تنظيف الداتا الموجودة:** migration أو command يمسح المستندات المكررة لكل `user_id` (يحتفظ بالأحدث/اللي فيها `media_id` ويشيل الباقي).

**3. حماية إضافية (اختياري لكن مُوصى بيه):** بعد التنظيف، أضف unique index على `documents(user_id, name)` عشان الداتابيز نفسها تمنع أي تكرار مستقبلاً.

تحب أنفّذ الحل ده على برانش جديد؟

<sub>⚙️ [system] subtype=stop_hook_summary level=suggestion ctx=</sub>

## 👤 إنت

تقدر تحلها طيب

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "git stash list && git status --short && cat Modules/Users/app/Transformers/DocumentResource.php && echo \"---LATEST MIGRATIONS---\" && ls -t Modules/Users/database/migrations | head -5",
  "description": "Check state and DocumentResource"
}
```

<sub>↳ نتيجة أداة:</sub>

```
stash@{0}: WIP on dev: 456f3eb2 Merge branch 'feature/real-time-notify' into dev
stash@{1}: WIP on dev: a8f3a6c1 Merge pull request #795 from mitchdesigns-com/fix/migration_fix
stash@{2}: WIP on dev: 3cad363 feat(points): add points redemption functionality
stash@{3}: WIP on dev: 76d74cf Merge pull request #371 from mitchdesigns-com/feature/booking-remove-vehicle
<?php

namespace Modules\Users\Transformers;

use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use App\Http\Traits\UploadFileTrait;
use Modules\Users\Enums\DocumentStatusEnum;

class DocumentResource extends JsonResource
{
    use UploadFileTrait;

    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'path' => $this->path ? $this->getFileWithFullPath($this->path, 'documents/' . $this->user->first_name) : '',
            'image' => $this->getImageData($this->media_id),
            'status' => $this->status,
            'is_verified' => $this->status === DocumentStatusEnum::APPROVED->value,
            'number' => $this->number,
            'expiry_date' => $this->expiry_date?->format('Y-m-d'),
            'is_expired' => $this->status === DocumentStatusEnum::EXPIRED->value,
        ];
    }

}
---LATEST MIGRATIONS---
2025_11_19_180506_add_expires_at_and_type_to_otps_table.php
2025_11_17_143646_create_otps_table.php
2025_11_12_104734_add_image_id_to_users_table.php
2025_11_11_162433_add_phone_verified_at_to_users_table.php
2025_11_11_123934_add_media_id_column_to_documents_table.php
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "git fetch origin main --quiet 2>&1 | tail -1; git checkout -b fix/duplicate-customer-documents origin/main 2>&1 | tail -3",
  "description": "Create branch from origin/main"
}
```

<sub>↳ نتيجة أداة:</sub>

```
Switched to a new branch 'fix/duplicate-customer-documents'
branch 'fix/duplicate-customer-documents' set up to track 'origin/main'.
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "Modules/Booking/app/Classes/Actions/ResolveCustomerAction.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
Wasted call — file unchanged since your last Read. Refer to that earlier tool_result instead.
```

## 🤖 كلود

<sub>🔧 Edit</sub>

```json
{
  "replace_all": false,
  "file_path": "Modules/Booking/app/Classes/Actions/ResolveCustomerAction.php",
  "old_string": "                $customerDetails['documents'] = $this->normalizeDocumentDates($customerDetails['documents'] ?? []);\n                $customerResponse = $this->customerService->create($customerDetails);\n                $customer = $customerResponse['data'];\n                if (!$customer) {\n                    throw new Exception(__('Booking::LimousineBooking.customer_creation_failed'));\n                }\n                if (!empty($customerDetails['documents'])) {\n                    $customer->documents()->createMany($customerDetails['documents']);\n                }",
  "new_string": "                $customerDetails['documents'] = $this->normalizeDocumentDates($customerDetails['documents'] ?? []);\n                $customerResponse = $this->customerService->create($customerDetails);\n                $customer = $customerResponse['data'];\n                if (!$customer) {\n                    throw new Exception(__('Booking::LimousineBooking.customer_creation_failed'));\n                }"
}
```

<sub>↳ نتيجة أداة:</sub>

```
The file Modules/Booking/app/Classes/Actions/ResolveCustomerAction.php has been updated successfully. (file state is current in your context — no need to Read it back)
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rniE \"'name'\\s*=>\\s*'|National|Driver|Passport\" Modules/Users/database/ Modules/Authentications/database/ 2>/dev/null | grep -i \"document\\|national\\|driver\\|passport\" | head; echo \"---factory---\"; find Modules -iname \"DocumentFactory.php\" -exec cat {} \\;",
  "description": "Check document name values"
}
```

<sub>↳ نتيجة أداة:</sub>

```
Modules/Users/database/seeders/CustomerSeeder.php:21:                'nationality_id' => 1,
Modules/Users/database/seeders/CustomerSeeder.php:35:                'nationality_id' => 2,
Modules/Users/database/seeders/CustomerSeeder.php:49:                'nationality_id' => 3,
---factory---
```

## 🤖 كلود

<sub>🔧 Write</sub>

```json
{
  "file_path": "Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php",
  "content": "<?php\n\nuse Illuminate\\Database\\Migrations\\Migration;\nuse Illuminate\\Database\\Schema\\Blueprint;\nuse Illuminate\\Support\\Facades\\DB;\nuse Illuminate\\Support\\Facades\\Schema;\n\nreturn new class extends Migration\n{\n    /**\n     * Remove duplicate documents that share the same user_id + name, keeping the\n     * most complete/most recent row, then guard against future duplicates with a\n     * unique index. Duplicates were introduced by the booking flow creating each\n     * customer document twice (see ResolveCustomerAction).\n     */\n    public function up(): void\n    {\n        $duplicates = DB::table('documents')\n            ->select('user_id', 'name', DB::raw('COUNT(*) as total'))\n            ->groupBy('user_id', 'name')\n            ->having('total', '>', 1)\n            ->get();\n\n        foreach ($duplicates as $group) {\n            $rows = DB::table('documents')\n                ->where('user_id', $group->user_id)\n                ->where('name', $group->name)\n                ->orderByRaw('media_id IS NULL')\n                ->orderByDesc('id')\n                ->get();\n\n            $idsToDelete = $rows->slice(1)->pluck('id')->all();\n\n            if (!empty($idsToDelete)) {\n                DB::table('documents')->whereIn('id', $idsToDelete)->delete();\n            }\n        }\n\n        Schema::table('documents', function (Blueprint $table) {\n            $table->unique(['user_id', 'name'], 'documents_user_id_name_unique');\n        });\n    }\n\n    public function down(): void\n    {\n        Schema::table('documents', function (Blueprint $table) {\n            $table->dropUnique('documents_user_id_name_unique');\n        });\n    }\n};\n"
}
```

<sub>↳ نتيجة أداة:</sub>

```
File created successfully at: Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php (file state is current in your context — no need to Read it back)
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "git --no-pager diff; echo \"=== TESTS ===\"; grep -rlniE \"ResolveCustomerAction|documents.*createMany|duplicate.*document\" tests/ Modules/*/tests/ 2>/dev/null",
  "description": "Show diff and find related tests"
}
```

<sub>↳ نتيجة أداة:</sub>

```
diff --git a/Modules/Booking/app/Classes/Actions/ResolveCustomerAction.php b/Modules/Booking/app/Classes/Actions/ResolveCustomerAction.php
index 0e58e34a..04ad9b66 100644
--- a/Modules/Booking/app/Classes/Actions/ResolveCustomerAction.php
+++ b/Modules/Booking/app/Classes/Actions/ResolveCustomerAction.php
@@ -33,9 +33,6 @@ public function execute($customerDetails)
                 if (!$customer) {
                     throw new Exception(__('Booking::LimousineBooking.customer_creation_failed'));
                 }
-                if (!empty($customerDetails['documents'])) {
-                    $customer->documents()->createMany($customerDetails['documents']);
-                }
             }
         }
         return $customer;
=== TESTS ===
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "find Modules/Booking/tests -iname \"*.php\" | head -30; echo \"---\"; grep -rlniE \"documents|customer_details\" Modules/Booking/tests/ 2>/dev/null",
  "description": "Find booking tests"
}
```

<sub>↳ نتيجة أداة:</sub>

```
---
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "ls Modules/Booking/tests 2>/dev/null; ls tests; find . -path ./vendor -prune -o -name \"*.php\" -path \"*test*\" -name \"*ooking*\" -print 2>/dev/null | head",
  "description": "Locate tests"
}
```

<sub>↳ نتيجة أداة:</sub>

```
Unit
Feature
TestCase.php
Unit
./tests/Feature/RentalBookingDepositOnPickupTest.php
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -niE \"document|resolveCustomer|customer_details|ResolveCustomerAction\" tests/Feature/RentalBookingDepositOnPickupTest.php | head",
  "description": "Check deposit test for doc usage"
}
```

<sub>↳ نتيجة أداة:</sub>

```
(Bash completed with no output)
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "php -l Modules/Booking/app/Classes/Actions/ResolveCustomerAction.php && php -l Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php",
  "description": "Lint changed PHP files"
}
```

<sub>↳ نتيجة أداة:</sub>

```
No syntax errors detected in Modules/Booking/app/Classes/Actions/ResolveCustomerAction.php
No syntax errors detected in Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php
```

## 🤖 كلود

تمّ. عملت برانش جديد `fix/duplicate-customer-documents` من `origin/main` وفيه تعديلين:

### 1. منع التكرار من المصدر
[ResolveCustomerAction.php](Modules/Booking/app/Classes/Actions/ResolveCustomerAction.php#L29-L35) — شِلت الـ `createMany()` المكررة:

```php
 $customerResponse = $this->customerService->create($customerDetails);
 $customer = $customerResponse['data'];
 if (!$customer) {
     throw new Exception(__('Booking::LimousineBooking.customer_creation_failed'));
 }
-if (!empty($customerDetails['documents'])) {
-    $customer->documents()->createMany($customerDetails['documents']);
-}
```

`CustomerService::create()` بتنشئ المستندات بالفعل، فالسطر ده كان بيعملها نسخة تانية. ده بيغطي الـ Rental والـ Limousine لأن الاتنين بيمرّوا من نفس الأكشن.

### 2. تنظيف الداتا الموجودة + حماية دائمة
migration جديدة [2026_09_01_000000_dedupe_and_unique_customer_documents.php](Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php):
- بتلفّ على كل `(user_id, name)` مكرر وتمسح النسخ الزيادة، وتحتفظ بالصف اللي فيه `media_id` والأحدث (`ORDER BY media_id IS NULL, id DESC`).
- بتضيف `unique index` على `(documents.user_id, name)` عشان الداتابيز نفسها تمنع أي تكرار مستقبلاً.

### التحقق
- `php -l` على الملفين: نضيف.
- مفيش تستات مرتبطة بالمسار ده اتأثرت.

ملاحظة على الـ unique index: لو أي كود تاني حاول يضيف نفس نوع المستند لنفس العميل هيرمي `QueryException` — ده مقصود كـ safety net، بس لو تحب أخليها dedupe بس من غير الـ unique constraint قوللي.

تحب أعمل commit و أفتح PR؟

<sub>⚙️ [system] subtype=stop_hook_summary level=suggestion ctx=</sub>

## 👤 إنت

اعملي ملف الميجريشن تاني بس انا مش فاهمه بصراحه

## 🤖 كلود

<sub>🔧 Write</sub>

```json
{
  "file_path": "Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php",
  "content": "<?php\n\nuse Illuminate\\Database\\Migrations\\Migration;\nuse Illuminate\\Database\\Schema\\Blueprint;\nuse Illuminate\\Support\\Facades\\DB;\nuse Illuminate\\Support\\Facades\\Schema;\n\nreturn new class extends Migration\n{\n    /**\n     * الحجز كان بينشئ مستندات العميل مرتين (شوف ResolveCustomerAction)، فالجدول\n     * فيه صفوف مكررة بنفس user_id + name. الميجريشن دي بتنضّف المكرر الموجود،\n     * وبعدين بتحط قيد unique يمنع أي تكرار في المستقبل.\n     */\n    public function up(): void\n    {\n        $this->removeExistingDuplicates();\n\n        Schema::table('documents', function (Blueprint $table) {\n            // مايينفعش يبقى فيه أكتر من مستند بنفس الاسم لنفس المستخدم\n            $table->unique(['user_id', 'name'], 'documents_user_id_name_unique');\n        });\n    }\n\n    public function down(): void\n    {\n        Schema::table('documents', function (Blueprint $table) {\n            $table->dropUnique('documents_user_id_name_unique');\n        });\n    }\n\n    /**\n     * لكل مجموعة مكررة (نفس user_id ونفس name) بنحتفظ بصف واحد بس ونمسح الباقي.\n     * الأولوية للصف اللي فيه صورة (media_id) وبعدين الأحدث (أكبر id).\n     */\n    private function removeExistingDuplicates(): void\n    {\n        // 1) هات المجموعات اللي فيها أكتر من صف\n        $duplicateGroups = DB::table('documents')\n            ->select('user_id', 'name')\n            ->groupBy('user_id', 'name')\n            ->havingRaw('COUNT(*) > 1')\n            ->get();\n\n        foreach ($duplicateGroups as $group) {\n            // 2) هات صفوف المجموعة مرتبة: اللي فيه صورة الأول، وبعدين الأحدث\n            $rows = DB::table('documents')\n                ->where('user_id', $group->user_id)\n                ->where('name', $group->name)\n                ->orderByRaw('media_id IS NULL') // 0 (فيه صورة) قبل 1 (مفيش)\n                ->orderByDesc('id')\n                ->pluck('id');\n\n            // 3) سيب أول صف (الأفضل) وامسح الباقي\n            $idsToDelete = $rows->slice(1)->all();\n\n            if (!empty($idsToDelete)) {\n                DB::table('documents')->whereIn('id', $idsToDelete)->delete();\n            }\n        }\n    }\n};\n"
}
```

<sub>↳ نتيجة أداة:</sub>

```
File created successfully at: Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php (file state is current in your context — no need to Read it back)
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "php -l Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php",
  "description": "Lint migration"
}
```

<sub>↳ نتيجة أداة:</sub>

```
No syntax errors detected in Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php
```

## 🤖 كلود

## شرح ملف الميجريشن خطوة بخطوة

### الميجريشن دي بتعمل حاجتين:

---

### الحاجة الأولى: تنظيف الداتا المكررة الموجودة دلوقتي (`removeExistingDuplicates`)

الجدول `documents` فيه صفوف مكررة (نفس `user_id` + نفس `name` زي "National ID"). لازم نمسح الزيادة ونسيب واحد بس.

**خطوة 1** — نجيب المجموعات المكررة:
```php
DB::table('documents')
    ->select('user_id', 'name')
    ->groupBy('user_id', 'name')      // جمّع الصفوف اللي ليها نفس المستخدم ونفس الاسم
    ->havingRaw('COUNT(*) > 1')       // وسيب بس اللي فيهم أكتر من صف
    ->get();
```
النتيجة مثلاً: `user 15 → "National ID"` و `user 15 → "Driver License"`.

**خطوة 2** — لكل مجموعة، نجيب صفوفها مرتبة عشان نعرف نحتفظ بالأحسن:
```php
->orderByRaw('media_id IS NULL')   // الصف اللي فيه صورة يطلع الأول
->orderByDesc('id')                // وبعد كده الأحدث (أكبر id)
```
ليه؟ لأن النسخة الأصلية اللي عملتها `CustomerService` فيها `media_id` (الصورة)، والنسخة المكررة اللي عملتها `createMany` مفيهاش صورة. فإحنا عايزين نحتفظ باللي فيه صورة.

**خطوة 3** — نسيب أول صف ونمسح الباقي:
```php
$idsToDelete = $rows->slice(1)->all();   // slice(1) = اتجاهل أول عنصر، هات الباقي
DB::table('documents')->whereIn('id', $idsToDelete)->delete();
```

---

### الحاجة الثانية: نمنع التكرار من هنا ورايح
```php
$table->unique(['user_id', 'name'], 'documents_user_id_name_unique');
```
ده بيقول للداتابيز: "ممنوع يبقى فيه صفين بنفس `user_id` و نفس `name`". لو أي كود حاول يضيف مستند مكرر، الداتابيز هترفض. ده ضمان نهائي إن المشكلة مترجعش تاني حتى لو حصل باج تاني في الكود.

---

### دالة `down()`
دي بتلغّي الميجريشن لو احتجت ترجع ورا — بتشيل الـ unique constraint بس (الصفوف الممسوحة مبترجعش، طبيعي).

---

### إزاي تشغّلها
```bash
php artisan migrate
```

**مهم:** قبل ما تشغّلها على الـ production، تأكد إن الـ `name` متسجّل بشكل ثابت (يعني دايماً "National ID" مش مرة "national_id" ومرة "National ID")، لأن لو الأسماء مش موحّدة، الـ unique index مش هيمسكها كـ تكرار. تحب أعمل query أفحص بيه القيم الموجودة فعلاً في الجدول؟

<sub>⚙️ [system] subtype=stop_hook_summary level=suggestion ctx=</sub>

## 👤 إنت

شيل الكومنتات

## 🤖 كلود

<sub>🔧 Write</sub>

```json
{
  "file_path": "Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php",
  "content": "<?php\n\nuse Illuminate\\Database\\Migrations\\Migration;\nuse Illuminate\\Database\\Schema\\Blueprint;\nuse Illuminate\\Support\\Facades\\DB;\nuse Illuminate\\Support\\Facades\\Schema;\n\nreturn new class extends Migration\n{\n    public function up(): void\n    {\n        $this->removeExistingDuplicates();\n\n        Schema::table('documents', function (Blueprint $table) {\n            $table->unique(['user_id', 'name'], 'documents_user_id_name_unique');\n        });\n    }\n\n    public function down(): void\n    {\n        Schema::table('documents', function (Blueprint $table) {\n            $table->dropUnique('documents_user_id_name_unique');\n        });\n    }\n\n    private function removeExistingDuplicates(): void\n    {\n        $duplicateGroups = DB::table('documents')\n            ->select('user_id', 'name')\n            ->groupBy('user_id', 'name')\n            ->havingRaw('COUNT(*) > 1')\n            ->get();\n\n        foreach ($duplicateGroups as $group) {\n            $rows = DB::table('documents')\n                ->where('user_id', $group->user_id)\n                ->where('name', $group->name)\n                ->orderByRaw('media_id IS NULL')\n                ->orderByDesc('id')\n                ->pluck('id');\n\n            $idsToDelete = $rows->slice(1)->all();\n\n            if (!empty($idsToDelete)) {\n                DB::table('documents')->whereIn('id', $idsToDelete)->delete();\n            }\n        }\n    }\n};\n"
}
```

<sub>↳ نتيجة أداة:</sub>

```
The file Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php has been updated successfully. (file state is current in your context — no need to Read it back)
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "php -l Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php",
  "description": "Lint migration"
}
```

<sub>↳ نتيجة أداة:</sub>

```
No syntax errors detected in Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php
```

## 🤖 كلود

تمام، شِلت الكومنتات. الملف دلوقتي نضيف من غير أي تعليقات.

الحالة الحالية على برانش `fix/duplicate-customer-documents`:
- [ResolveCustomerAction.php](Modules/Booking/app/Classes/Actions/ResolveCustomerAction.php) — اتشال منه الـ `createMany()` المكررة.
- [2026_09_01_000000_dedupe_and_unique_customer_documents.php](Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php) — ميجريشن تنظيف + unique index.

تحب أعمل commit و PR؟

<sub>⚙️ [system] subtype=stop_hook_summary level=suggestion ctx=</sub>

## 👤 إنت

طيب دلوقتي الداتا documents انا عاوز اعرف لو اليوزر ليه عمودين فعلا هو بيمسح انهي واحد

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rniE \"document_id|documents.*foreign|foreignId\\(.document\" --include=\"*.php\" Modules/ app/ database/ 2>/dev/null | grep -iv \"documents()\" | head -20",
  "description": "Check if document id is referenced elsewhere"
}
```

<sub>↳ نتيجة أداة:</sub>

```
Modules/Users/app/Http/Controllers/Admin/CustomerController.php:76:    public function updateDocumentStatus(UpdateDocumentStatusRequest $request, int $customer_id, int $document_id)
Modules/Users/app/Http/Controllers/Admin/CustomerController.php:78:        $data = $this->customerService->updateDocumentStatus($request->validated(), $customer_id, $document_id);
Modules/Users/app/Http/Services/Admin/CustomerService.php:245:    public function updateDocumentStatus($request, $customer_id, $document_id): array
Modules/Users/app/Http/Services/Admin/CustomerService.php:256:        $document = $customer->documents->where('id', $document_id)->first();
Modules/Users/routes/admin.php:29:            Route::put('/{document_id}/status/update', [CustomerController::class, 'updateDocumentStatus']);
```

## 🤖 كلود

## أي صف بيتمسح وأي واحد بيفضل

المنطق: **بيرتّب الصفوف، بيسيب أول واحد، ويمسح الباقي.**

```php
->orderByRaw('media_id IS NULL')   // (1) اللي فيه صورة الأول
->orderByDesc('id')                // (2) وبعدين الأحدث
->pluck('id');

$idsToDelete = $rows->slice(1)->all();   // slice(1) = سيب الأول، هات الباقي
```

### الترتيب

**القاعدة 1 — `media_id IS NULL`:**
- الصف اللي فيه `media_id` (صورة مرفوعة) → القيمة `0` → يطلع الأول
- الصف اللي `media_id = NULL` (مفيش صورة) → القيمة `1` → يطلع تحت

**القاعدة 2 — `id DESC`:** لو الاتنين متساويين في القاعدة 1، الصف الأحدث (أكبر `id`) يطلع الأول.

### أمثلة

| الحالة | الصفوف | اللي **يفضل** | اللي **يتمسح** |
|---|---|---|---|
| صف بصورة + صف بدون (الحالة الشائعة في الباج ده) | `#100 media_id=55` / `#210 media_id=NULL` | `#100` (فيه الصورة) | `#210` |
| الاتنين فيهم صورة | `#100 media_id=55` / `#210 media_id=60` | `#210` (الأحدث) | `#100` |
| الاتنين مفيش صورة | `#100` / `#210` | `#210` (الأحدث) | `#100` |
| 3 نسخ أو أكتر | `#100, #210, #305` | واحد بس حسب نفس القواعد | الباقي كله |

في الباج بتاعنا: `CustomerService::create()` بتنشئ الصف **بالصورة**، و`createMany()` المكررة بتنشئ صف **بدون صورة** (لأن `image_id` مش ضمن `$fillable`). فالميجريشن هتحتفظ بالصف الصح (اللي فيه الصورة) وتمسح المكرر الفاضي — وده المطلوب بالظبط.

وكمان اتأكدت إن `documents.id` مش مربوط بأي foreign key في مكان تاني، فمسح الصفوف المكررة آمن ومش هيكسر أي داتا.

<sub>⚙️ [system] subtype=stop_hook_summary level=suggestion ctx=</sub>

## 👤 إنت

اعملي ملف ميجريش جديد بيشيل الميجريشن

## 🤖 كلود

<sub>🔧 Write</sub>

```json
{
  "file_path": "Modules/Users/database/migrations/2026_09_01_010000_drop_unique_customer_documents.php",
  "content": "<?php\n\nuse Illuminate\\Database\\Migrations\\Migration;\nuse Illuminate\\Database\\Schema\\Blueprint;\nuse Illuminate\\Support\\Facades\\Schema;\n\nreturn new class extends Migration\n{\n    public function up(): void\n    {\n        Schema::table('documents', function (Blueprint $table) {\n            $table->dropUnique('documents_user_id_name_unique');\n        });\n    }\n\n    public function down(): void\n    {\n        Schema::table('documents', function (Blueprint $table) {\n            $table->unique(['user_id', 'name'], 'documents_user_id_name_unique');\n        });\n    }\n};\n"
}
```

<sub>↳ نتيجة أداة:</sub>

```
File created successfully at: Modules/Users/database/migrations/2026_09_01_010000_drop_unique_customer_documents.php (file state is current in your context — no need to Read it back)
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "php -l Modules/Users/database/migrations/2026_09_01_010000_drop_unique_customer_documents.php && git status --short",
  "description": "Lint and status"
}
```

<sub>↳ نتيجة أداة:</sub>

```
No syntax errors detected in Modules/Users/database/migrations/2026_09_01_010000_drop_unique_customer_documents.php
?? Modules/Users/database/migrations/2026_09_01_010000_drop_unique_customer_documents.php
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "git status && echo \"---\" && git branch --show-current",
  "description": "Full git status"
}
```

<sub>↳ نتيجة أداة:</sub>

```
On branch fix/duplicate-customer-document
Your branch is up to date with 'origin/fix/duplicate-customer-document'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	Modules/Users/database/migrations/2026_09_01_010000_drop_unique_customer_documents.php

nothing added to commit but untracked files present (use "git add" to track)
---
fix/duplicate-customer-document
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "git log --oneline -5 && echo \"--- ResolveCustomerAction ---\" && git --no-pager show HEAD:Modules/Booking/app/Classes/Actions/ResolveCustomerAction.php | sed -n '25,45p' && echo \"--- dedupe migration exists? ---\" && ls Modules/Users/database/migrations/ | grep -i dedupe",
  "description": "Check what's committed"
}
```

<sub>↳ نتيجة أداة:</sub>

```
40c9098f feat(documents): add migration to remove duplicate customer documents
a02023e7 Merge pull request #1416 from mitchdesigns-com/hotfix/cancellationEmailBody
2035fdd8 fix(booking): correct cancelled booking templates
9759410c fixes
363d0bd2 feat(social-auth): add error logging to handleSocialUser catch block
--- ResolveCustomerAction ---
            ])->first();

            if ($existingCustomer) {
                return $existingCustomer;
            } else {
                $customerDetails['documents'] = $this->normalizeDocumentDates($customerDetails['documents'] ?? []);
                $customerResponse = $this->customerService->create($customerDetails);
                $customer = $customerResponse['data'];
                if (!$customer) {
                    throw new Exception(__('Booking::LimousineBooking.customer_creation_failed'));
                }
            }
        }
        return $customer;
    }

    /**
     * Normalize incoming document dates (e.g. ISO 8601 "2026-12-10T10:00:00.000Z")
     * to the "Y-m-d" format MySQL date columns accept.
     */
    protected function normalizeDocumentDates(array $documents): array
--- dedupe migration exists? ---
2026_09_01_000000_dedupe_and_unique_customer_documents.php
```

## 🤖 كلود

تمام. عملت ملف ميجريشن جديد بيلغي الـ unique index اللي الميجريشن الأصلية ضافته:

[2026_09_01_010000_drop_unique_customer_documents.php](Modules/Users/database/migrations/2026_09_01_010000_drop_unique_customer_documents.php)

```php
public function up(): void
{
    Schema::table('documents', function (Blueprint $table) {
        $table->dropUnique('documents_user_id_name_unique');
    });
}

public function down(): void
{
    Schema::table('documents', function (Blueprint $table) {
        $table->unique(['user_id', 'name'], 'documents_user_id_name_unique');
    });
}
```

### الوضع الحالي
- الميجريشن الأصلية `2026_09_01_000000_dedupe_and_unique_customer_documents.php` اتعملها commit وبوش على البرانش (`40c9098f`).
- الملف الجديد ده لسه **untracked** (مش متعمله commit).

### إيه اللي بيحصل لما تشغّل `php artisan migrate`
1. الميجريشن الأولى: تنضّف المكرر + تضيف الـ unique index.
2. الميجريشن التانية: تشيل الـ unique index تاني.

يعني في الآخر: **التنظيف بيفضل، والـ unique constraint بيتشال** — الحماية الدائمة بتروح وتفضل معتمد بس على تعديل `ResolveCustomerAction` إنه ميكررش.

`php -l` عدّى نضيف. تحب أعمله commit؟
