# mitchdesigns-com/Ecral-be #491 — Feature/profile management documents

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/491
- **اتعمل:** 2025-11-02T14:35:46Z · **آخر تحديث:** 2025-11-03T11:45:03Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-11-02T14:36:10Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/eff6f46514323c1630195d1d50f7ab473e7b707b -->
#### (Compliance updated until commit https://github.com/mitchdesigns-com/Ecral-be/commit/eff6f46514323c1630195d1d50f7ab473e7b707b)
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=2>⚪</td>
<td><details><summary><strong>Debug statements
</strong></summary><br>

<b>Description:</b> Debugging output via dump() is left in production code within updateProfile error <br>handling, which can expose sensitive information if triggered.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/491/files#diff-5a00b9d03b84e1d6ec90387efd71e988a2f882c3c1f49c43f68ab37ccb2ac828R110-R114'>AuthenticationService.php [110-114]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
} catch (\Exception $e) {
    dump($e->getMessage(), $e->getFile(), $e->getLine());
    return [
        'data' => null,
        'error' => true,
```

</details></details></td></tr>
<tr><td><details><summary><strong>Insecure direct object reference
</strong></summary><br>

<b>Description:</b> Directly constructs a public asset URL for user document paths, potentially exposing <br>predictable paths to sensitive uploaded documents if storage is not properly protected.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/491/files#diff-a7fdf92d729452257d5d03735fc624f6163e279417663992e6ce03b9368dce59R47-R54'>DocumentResource.php [47-54]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
private function getFileUrl(): ?string
{
    if (!$this->path || !$this->user_id) {
        return null;
    }

    return asset('storage/uploads/documents/users/' . $this->user_id . '/' . $this->path);
}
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
<tr><td rowspan=1>🟢</td><td>
<details><summary><strong>Generic: Meaningful Naming and Self-Documenting Code</strong></summary><br>

**Objective:** Ensure all identifiers clearly express their purpose and intent, making code <br>self-documenting<br>

**Status:** Passed<br>
</details></td></tr>
<tr><td rowspan=2>🔴</td>
<td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/491/files#diff-5a00b9d03b84e1d6ec90387efd71e988a2f882c3c1f49c43f68ab37ccb2ac828R110-R116'><strong>Debug dump exposed</strong></a>: The updateProfile catch block uses dump() which can disrupt flow and expose details <br>instead of proper logging and handling.<br>
<details open><summary>Referred Code</summary>

```php
} catch (\Exception $e) {
    dump($e->getMessage(), $e->getFile(), $e->getLine());
    return [
        'data' => null,
        'error' => true,
        'message' => __('Authentications::profile.update_error')
    ];
```

</details></details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/491/files#diff-5a00b9d03b84e1d6ec90387efd71e988a2f882c3c1f49c43f68ab37ccb2ac828R110-R112'><strong>Sensitive error leak</strong></a>: Calling dump() in exception handling can reveal stack traces and internal paths to end <br>users in production.<br>
<details open><summary>Referred Code</summary>

```php
} catch (\Exception $e) {
    dump($e->getMessage(), $e->getFile(), $e->getLine());
    return [
```

</details></details></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/491/files#diff-5a00b9d03b84e1d6ec90387efd71e988a2f882c3c1f49c43f68ab37ccb2ac828R66-R364'><strong>Missing audit logs</strong></a>: New critical actions (profile read/update, document upload/delete, bookings list/detail <br>retrieval, login/logout) do not show any audit logging of user/action/outcome in the added <br>code.<br>
<details open><summary>Referred Code</summary>

```php
public function getProfile()
{
    try {
        $user = Auth::user();
        $user->load([
            'nationality.translations',
            'membership.translations',
            'documents'
        ]);

        return [
            'data' => new ProfileResource($user),
            'error' => false,
            'message' => __('Authentications::profile.profile_retrieved')
        ];
    } catch (\Exception $e) {
        return [
            'data' => null,
            'error' => true,
            'message' => __('Authentications::profile.profile_error')
        ];


 ... (clipped 278 lines)
```

</details></details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/491/files#diff-a7fdf92d729452257d5d03735fc624f6163e279417663992e6ce03b9368dce59R17-R28'><strong>Potential PII exposure</strong></a>: The resource exposes document number, file path, and direct file URL which may be <br>sensitive; ensure these are not logged and are intended for API output.<br>
<details open><summary>Referred Code</summary>

```php
return [
    'id' => $this->id,
    'name' => $this->name,
    'number' => $this->number,
    'expiry_date' => $this->expiry_date,
    'path' => $this->path,
    'file_url' => $this->getFileUrl(),
    'status' => $this->status,
    'status_label' => $this->getStatusLabel(),
    'uploaded_at' => $this->created_at?->format('d M Y'),
    'is_verified' => $this->status === 'approved'
];
```

</details></details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/491/files#diff-5a00b9d03b84e1d6ec90387efd71e988a2f882c3c1f49c43f68ab37ccb2ac828R151-R185'><strong>Missing authz checks</strong></a>: Deletion and retrieval actions rely on current user but added code does not explicitly <br>enforce authorization beyond basic ownership filtering; confirm middleware/guards <br>adequately protect endpoints.<br>
<details open><summary>Referred Code</summary>

```php
public function deleteDocument($documentId)
{
    try {
        $user = Auth::user();
        $conditions = [
            'id' => $documentId,
            'user_id' => $user->id
        ];
        $document = $this->documentRepository->getAllWithCond($conditions)->first();
        if (!$document) {
            return [
                'data' => null,
                'error' => true,
                'message' => __('Authentications::documents.document_not_found')
            ];
        }
        if ($document->path) {
            $path = 'documents/users/' . $user->id;
            $filePath = 'uploads/' . $path . '/' . $document->path;
            \Storage::disk('public')->delete($filePath);
        }


 ... (clipped 14 lines)
```

</details></details></td></tr>

<tr><td align="center" colspan="2">

<!-- placeholder --> <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
<details><summary>Compliance status legend</summary>
🟢 - Fully Compliant<br>
🟡 - Partial Compliant<br>
🔴 - Not Compliant<br>
⚪ - Requires Further Human Verification<br>
🏷️ - Compliance label<br>
</details>

___

#### Previous compliance checks

<details>
<summary>Compliance check up to commit <a href='https://github.com/mitchdesigns-com/Ecral-be/commit/f861573a4c2f9af44630b05570aa5fd16cfea933'>f861573</a></summary><br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=2>⚪</td>
<td><details><summary><strong>File upload exposure
</strong></summary><br>

<b>Description:</b> Uploaded document filenames are saved and later exposed via predictable public paths <br>without explicit server-side content-type or extension enforcement beyond request <br>validation, which could enable storing and serving unexpected file types if validation is <br>bypassed or misconfigured.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/491/files#diff-5a00b9d03b84e1d6ec90387efd71e988a2f882c3c1f49c43f68ab37ccb2ac828R119-R147'>AuthenticationService.php [119-147]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
public function uploadDocument($requestData)
{
    try {
        $user = Auth::user();
        $file = $requestData['document'];
        $path = 'documents/users/' . $user->id;
        $fileName = $this->uploadFile($file, $path);
        $document = $this->documentRepository->create([
            'user_id' => $user->id,
            'name' => $requestData['name'],
            'number' => Str::uuid(),
            'expiry_date' => $requestData['expiry_date'],
            'path' => $fileName,
            'status' => 'pending'
        ]);

        return [
            'data' => $document,
            'error' => false,
            'message' => __('Authentications::documents.document_uploaded')
        ];


 ... (clipped 8 lines)
```

</details></details></td></tr>
<tr><td><details><summary><strong>Sensitive file exposure
</strong></summary><br>

<b>Description:</b> The file URL is constructed directly from stored path and user_id using asset() to a <br>public 'storage/uploads/...' location, which may expose sensitive documents if storage is <br>publicly accessible without authorization checks on access.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/491/files#diff-a7fdf92d729452257d5d03735fc624f6163e279417663992e6ce03b9368dce59R47-R54'>DocumentResource.php [47-54]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
private function getFileUrl(): ?string
{
    if (!$this->path || !$this->user_id) {
        return null;
    }

    return asset('storage/uploads/documents/users/' . $this->user_id . '/' . $this->path);
}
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
<tr><td rowspan=3>🟢</td><td>
<details><summary><strong>Generic: Meaningful Naming and Self-Documenting Code</strong></summary><br>

**Objective:** Ensure all identifiers clearly express their purpose and intent, making code <br>self-documenting<br>

**Status:** Passed<br>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:** Passed<br>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** Passed<br>
</details></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/491/files#diff-69d58fdc27b5d137c84354708b3ac3415514c155e80003bbbefaa661b9c7c9d9R39-R107'><strong>Missing auditing</strong></a>: New critical actions (profile read/update, document upload/delete, bookings access) return <br>API responses but do not record audit logs including user ID, action, timestamp, and <br>outcome.<br>
<details open><summary>Referred Code</summary>

```php
public function getProfile()
{
    $data = $this->AuthenticationService->getProfile();

    if ($data['error']) {
        return $this->apiResponse(500, $data['message']);
    }

    return $this->apiResponse(200, $data['message'], $data['data']);
}

public function updateProfile(UpdateProfileRequest $request)
{
    $requestData = $request->validated();
    $data = $this->AuthenticationService->updateProfile($requestData);

    if ($data['error']) {
        return $this->apiResponse(500, $data['message']);
    }

    return $this->apiResponse(200, $data['message'], $data['data']);


 ... (clipped 48 lines)
```

</details></details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/491/files#diff-5a00b9d03b84e1d6ec90387efd71e988a2f882c3c1f49c43f68ab37ccb2ac828R66-R371'><strong>Generic errors</strong></a>: Service methods catch exceptions and return generic translated messages without logging or <br>including actionable context, and some operations (file upload/delete, repository fetches) <br>lack explicit edge-case handling beyond null checks.<br>
<details open><summary>Referred Code</summary>

```php
public function getProfile()
{
    try {
        $user = Auth::user();
        $user->load([
            'nationality.translations',
            'membership.translations',
            'documents'
        ]);

        return [
            'data' => new ProfileResource($user),
            'error' => false,
            'message' => __('Authentications::profile.profile_retrieved')
        ];
    } catch (\Exception $e) {
        return [
            'data' => null,
            'error' => true,
            'message' => __('Authentications::profile.profile_error')
        ];


 ... (clipped 285 lines)
```

</details></details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/491/files#diff-5a00b9d03b84e1d6ec90387efd71e988a2f882c3c1f49c43f68ab37ccb2ac828R119-R186'><strong>Authorization check</strong></a>: While validation exists for inputs, authorization is implicitly based on Auth::user <br>without explicit checks per resource (e.g., ensuring booking/document belongs to user is <br>handled, but file upload path and generated document number could need additional <br>safeguards and anti-enum controls).<br>
<details open><summary>Referred Code</summary>

```php
public function uploadDocument($requestData)
{
    try {
        $user = Auth::user();
        $file = $requestData['document'];
        $path = 'documents/users/' . $user->id;
        $fileName = $this->uploadFile($file, $path);
        $document = $this->documentRepository->create([
            'user_id' => $user->id,
            'name' => $requestData['name'],
            'number' => Str::uuid(),
            'expiry_date' => $requestData['expiry_date'],
            'path' => $fileName,
            'status' => 'pending'
        ]);

        return [
            'data' => $document,
            'error' => false,
            'message' => __('Authentications::documents.document_uploaded')
        ];


 ... (clipped 47 lines)
```

</details></details></td></tr>

<tr><td align="center" colspan="2">

 <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
</details>

### qodo-code-review[bot] · 2025-11-02T14:37:20Z
## PR Code Suggestions ✨

<!-- f861573 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Restructure features into separate modules</summary>

___

**The suggestion recommends moving the profile, document, and booking management <br>logic out of the <code>Authentications</code> module and into their own dedicated modules. <br>This would improve the application's architecture by adhering to the Single <br>Responsibility Principle, resulting in a more scalable and maintainable system.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/491/files#diff-69d58fdc27b5d137c84354708b3ac3415514c155e80003bbbefaa661b9c7c9d9R39-R108">Modules/Authentications/app/Http/Controllers/Site/AuthenticationController.php [39-108]</a>
</summary>



```php
    public function getProfile()
    {
        $data = $this->AuthenticationService->getProfile();

        if ($data['error']) {
            return $this->apiResponse(500, $data['message']);
        }

        return $this->apiResponse(200, $data['message'], $data['data']);
    }

 ... (clipped 60 lines)
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/491/files#diff-5a00b9d03b84e1d6ec90387efd71e988a2f882c3c1f49c43f68ab37ccb2ac828R66-R371">Modules/Authentications/app/Http/Services/Site/AuthenticationService.php [66-371]</a>
</summary>



```php
    public function getProfile()
    {
        try {
            $user = Auth::user();
            $user->load([
                'nationality.translations',
                'membership.translations',
                'documents'
            ]);


 ... (clipped 296 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// File: Modules/Authentications/app/Http/Controllers/Site/AuthenticationController.php
class AuthenticationController extends Controller
{
    // ... login, logout methods

    public function getProfile() { /* ... */ }
    public function updateProfile(UpdateProfileRequest $request) { /* ... */ }
    public function uploadDocument(UploadDocumentRequest $request) { /* ... */ }
    public function deleteDocument($id) { /* ... */ }
    public function getBookings(BookingFilterRequest $request) { /* ... */ }
    public function getBookingDetails($id , $type) { /* ... */ }
}

// File: Modules/Authentications/routes/api.php
Route::group(['prefix' => 'auth'], function () {
    Route::middleware(['JwtMiddleware'])->group(function () {
        Route::get('/profile', [AuthenticationController::class, 'getProfile']);
        Route::post('/documents', [AuthenticationController::class, 'uploadDocument']);
        Route::get('/bookings', [AuthenticationController::class, 'getBookings']);
    });
});

```



#### After:
```php
// File: Modules/Profile/app/Http/Controllers/Site/ProfileController.php
class ProfileController extends Controller
{
    public function getProfile() { /* ... */ }
    public function updateProfile(UpdateProfileRequest $request) { /* ... */ }
}

// File: Modules/Documents/app/Http/Controllers/Site/DocumentController.php
class DocumentController extends Controller
{
    public function uploadDocument(UploadDocumentRequest $request) { /* ... */ }
    public function deleteDocument($id) { /* ... */ }
}

// File: Modules/Bookings/app/Http/Controllers/Site/BookingController.php
class BookingController extends Controller
{
    public function getBookings(BookingFilterRequest $request) { /* ... */ }
    public function getBookingDetails($id , $type) { /* ... */ }
}

// In relevant module route files or a central API route file
Route::middleware(['JwtMiddleware'])->group(function () {
    Route::get('/profile', [ProfileController::class, 'getProfile']);
    Route::post('/documents', [DocumentController::class, 'uploadDocument']);
    Route::get('/bookings', [BookingController::class, 'getBookings']);
});

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a major architectural flaw where profile, document, and booking logic is incorrectly placed in the `Authentications` module, violating modular design principles and impacting long-term maintainability.

</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Fix potential TypeError on null return<!-- not_implemented --></summary>

___

**Refactor the <code>getVehicleName</code> method to prevent a potential <code>TypeError</code> by ensuring <br>it always returns a string, and correct the logic for checking vehicle classes.**

[Modules/Authentications/app/Http/Resources/BookingListResource.php [48-63]](https://github.com/mitchdesigns-com/Ecral-be/pull/491/files#diff-4e8dfa4a24260f5b11a51d77d43ffbb40d65ba40d4751a6b27f631bc04a42d92R48-R63)

```diff
     private function getVehicleName(): string
     {
         $lang_id = session('language_id');
-        
-        if (isset($this->rentalClass)) {
-            $translation = $this->rentalClass->translations->where('language_id', $lang_id)->first();
-            return $translation?->name ;
-        }
+        $vehicleClass = $this->rentalClass ?? $this->limousine_class ?? null;
 
-        if (isset($this->limousine_class)) {
-            $translation = $this->limousine_class->translations->where('language_id', $lang_id)->first();
-            return $translation?->name ;
+        if ($vehicleClass) {
+            $translation = $vehicleClass->translations->where('language_id', $lang_id)->first();
+            return $translation?->name ?? 'N/A';
         }
 
         return 'N/A';
     }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a potential `TypeError` due to a `null` return from a function with a `string` return type, and it also points out a logic flaw, making it a valuable bug fix.

</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Remove unused validation message key</summary>

___

**Remove the unused validation message for the <code>number</code> field from the <code>messages()</code> <br>method, as it is not defined in the validation <code>rules()</code>.**

[Modules/Authentications/app/Http/Requests/UploadDocumentRequest.php [30-43]](https://github.com/mitchdesigns-com/Ecral-be/pull/491/files#diff-6935740d991ba41c1b8dc7f68544999c408d71569807c7f10d3eac58f8a7a862R30-R43)

```diff
     public function messages(): array
     {
         return [
             'name.required' => __('Authentications::documents.name_required'),
-            'number.required' => __('Authentications::documents.number_required'),
             'expiry_date.required' => __('Authentications::documents.expiry_date_required'),
             'expiry_date.date' => __('Authentications::documents.expiry_date_invalid'),
             'expiry_date.after' => __('Authentications::documents.expiry_date_past'),
             'document.required' => __('Authentications::documents.file_required'),
             'document.file' => __('Authentications::documents.file_invalid'),
             'document.mimes' => __('Authentications::documents.file_type_invalid'),
             'document.max' => __('Authentications::documents.file_size_invalid')
         ];
     }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 5</summary>

__

Why: The suggestion correctly identifies and recommends removing dead code, which improves code cleanliness and maintainability.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
