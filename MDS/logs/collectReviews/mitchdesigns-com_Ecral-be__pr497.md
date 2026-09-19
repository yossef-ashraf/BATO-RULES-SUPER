# mitchdesigns-com/Ecral-be #497 — feat(authentication): Add user registration functionality with comprehensive validation

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/497
- **اتعمل:** 2025-11-04T11:18:20Z · **آخر تحديث:** 2025-11-04T15:22:58Z
- **الكومنتات:** 2 ملخّص مراجعة، 3 على الكود، 2 في المحادثة
- **المراجعين:** yossef-ashraf-MD, nadermohamed1998, qodo-code-review[bot]

---

## ملخّصات المراجعات

### yossef-ashraf-MD — `PENDING` · undefined

### nadermohamed1998 — `CHANGES_REQUESTED` · 2025-11-04T11:54:48Z

## كومنتات على الكود

### `Modules/Users/app/Transformers/UserResource.php`:30 — nadermohamed1998 · 2025-11-04T11:52:48Z
```diff
@@ -21,8 +21,22 @@ public function toArray(Request $request): array
             'last_name' => $this->last_name,
             'email' => $this->email,
             'phone' => $this->phone,
-            'role' => new SingleRoleResource($this->roles->first()),
+            'whatsapp_phone' => $this->whatsapp_phone,
+            'contact_channel' => $this->contact_channel,
+            'birth_date' => $this->birth_date,
+            'gender' => $this->gender,
+            'nationality' =>  [
+                    'id' => $this->nationality?->id,
+                    'name' => $this->nationality?->translations->first()?->name
```
**nadermohamed1998:** This line must has a condition for the current language not always the first
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/497#discussion_r2490219753</sub>

### `Modules/Users/app/Transformers/UserResource.php`:34 — nadermohamed1998 · 2025-11-04T11:52:53Z
```diff
@@ -21,8 +21,22 @@ public function toArray(Request $request): array
             'last_name' => $this->last_name,
             'email' => $this->email,
             'phone' => $this->phone,
-            'role' => new SingleRoleResource($this->roles->first()),
+            'whatsapp_phone' => $this->whatsapp_phone,
+            'contact_channel' => $this->contact_channel,
+            'birth_date' => $this->birth_date,
+            'gender' => $this->gender,
+            'nationality' =>  [
+                    'id' => $this->nationality?->id,
+                    'name' => $this->nationality?->translations->first()?->name
+                ],
+            'membership' => [
+                    'id' => $this->membership?->id,
+                    'name' => $this->membership?->translations->first()?->name
```
**nadermohamed1998:** This line must has a condition for the current language not always the first
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/497#discussion_r2490219960</sub>

### `Modules/Users/app/Transformers/UserResource.php`:1 — nadermohamed1998 · 2025-11-04T11:54:42Z
**nadermohamed1998:** check if this resource was used in other places, make sure the new changes will not corrupt anything working.
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/497#discussion_r2490225459</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-11-04T11:18:47Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/769e1cf0610d7096b7cf6ac6d2c4517c48187f83 -->
#### (Compliance updated until commit https://github.com/mitchdesigns-com/Ecral-be/commit/769e1cf0610d7096b7cf6ac6d2c4517c48187f83)
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details><summary><strong>Weak password regex
</strong></summary><br>

<b>Description:</b> The password regex lacks an end-of-string anchor, allowing passwords that start compliant <br>but end with arbitrary characters to pass validation.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/497/files#diff-b05647c75613d9bf0ef3b0296bf2619c807d17d278ef9f063e29586718d49f00R19-R19'>RegisterRequest.php [19-19]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
'password' => 'required|string|min:8|regex:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/',
'password_confirmation' => 'required|same:password',
```

</details></details></td></tr>
<tr><td><details><summary><strong>Sensitive information exposure
</strong></summary><br>

<b>Description:</b> Exposes sensitive profile fields (e.g., phone, whatsapp_phone, birth_date, nationality, <br>membership, wallet, points) in authentication responses which could leak PII if not <br>strictly necessary or properly authorized.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/497/files#diff-6e31fd27c0362f42eda1936d5d2a9a13e919102f6bc18bf86ba8e2ca234ecff7R18-R41'>UserResource.php [18-41]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
  $lang_id = session('language_id');

return [
    'id' => $this->id,
    'first_name' => $this->first_name,
    'last_name' => $this->last_name,
    'email' => $this->email,
    'phone' => $this->phone,
    'whatsapp_phone' => $this->whatsapp_phone,
    'contact_channel' => $this->contact_channel,
    'birth_date' => $this->birth_date,
    'gender' => $this->gender,
    'nationality' =>  [
            'id' => $this->nationality?->id,
            'name' => $this->nationality?->translations->where('language_id', $lang_id)->first()?->name
        ],
    'membership' => [
            'id' => $this->membership?->id,
            'name' => $this->membership?->translations->where('language_id', $lang_id)->first()?->name
        ],
    'wallet' => $this->wallet,


 ... (clipped 3 lines)
```

</details></details></td></tr>
<tr><td><details><summary><strong>Inconsistent state risk
</strong></summary><br>

<b>Description:</b> Creates user accounts without explicit transaction handling; if subsequent operations fail <br>after user creation, it may leave inconsistent state (e.g., user created without expected <br>related data or token issuance), which can be abused.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/497/files#diff-5a00b9d03b84e1d6ec90387efd71e988a2f882c3c1f49c43f68ab37ccb2ac828R41-R57'>AuthenticationService.php [41-57]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
try {
    $userData = [
        'first_name' => $requestData['first_name'],
        'last_name' => $requestData['last_name'],
        'email' => $requestData['email'],
        'password' => Hash::make($requestData['password']),
        'phone' => $requestData['phone'],
        'whatsapp_phone' => $requestData['whatsapp_phone'],
        'contact_channel' => $requestData['contact_channel'],
        'birth_date' => $requestData['birth_date'] ?? null,
        'nationality_id' => $requestData['nationality_id'] ?? null,
        'gender' => $requestData['gender'] ?? null,
        'role' => UserRoles::REGISTERED->value,
    ];
    $user = $this->AuthenticationRepository->create($userData);
    $token = JWTAuth::fromUser($user);
    $user->load([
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
<tr><td rowspan=4>🟢</td><td>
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
<tr><td>
<details><summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** Passed<br>
</details></td></tr>
<tr><td rowspan=2>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/497/files#diff-69d58fdc27b5d137c84354708b3ac3415514c155e80003bbbefaa661b9c7c9d9R19-R29'><strong>Missing auditing</strong></a>: The new user registration and login flows do not add any audit logging of critical <br>authentication events, which may be required for traceability.<br>
<details open><summary>Referred Code</summary>

```php
public function register(RegisterRequest $request)
{
    $requestData = $request->validated();
    $data = $this->authenticationService->register($requestData);

    if ($data['error']) {
        return $this->apiResponse(422, $data['message']);
    }

    return $this->apiResponse(201, $data['message'], $data['data']);
}
```

</details></details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/497/files#diff-5a00b9d03b84e1d6ec90387efd71e988a2f882c3c1f49c43f68ab37ccb2ac828R69-R75'><strong>Generic catch block</strong></a>: The register method swallows exceptions and returns a generic failure without logging or <br>context, which may hinder debugging and misses edge-case visibility.<br>
<details open><summary>Referred Code</summary>

```php
} catch (Exception $e) {
    return [
        'data' => null,
        'error' => true,
        'message' => __('Authentications::auth.registration_error')
    ];
}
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
<summary>Compliance check up to commit <a href='https://github.com/mitchdesigns-com/Ecral-be/commit/d2485f839170c052a43a6c0a7fd8d329d3e1f62d'>d2485f8</a></summary><br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details><summary><strong>Weak password regex
</strong></summary><br>

<b>Description:</b> The password regex does not anchor end-of-string, permitting passwords that include <br>required character classes but continue with disallowed characters or potentially empty <br>match after classes, weakening intended complexity enforcement.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/497/files#diff-b05647c75613d9bf0ef3b0296bf2619c807d17d278ef9f063e29586718d49f00R19-R19'>RegisterRequest.php [19-19]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
'password' => 'required|string|min:8|regex:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/',
'password_confirmation' => 'required|same:password',
```

</details></details></td></tr>
<tr><td><details><summary><strong>Insufficient phone validation
</strong></summary><br>

<b>Description:</b> Fixed size 11-digit phone validation may allow non-numeric strings of length 11 and lacks <br>normalization/format checks, enabling inconsistent or invalid phone data storage.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/497/files#diff-b05647c75613d9bf0ef3b0296bf2619c807d17d278ef9f063e29586718d49f00R21-R23'>RegisterRequest.php [21-23]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
'phone' => 'required|string|size:11|unique:users,phone',
'whatsapp_phone' => 'required|string|size:11',
'contact_channel' => 'required|in:whatsapp,email',
```

</details></details></td></tr>
<tr><td><details><summary><strong>Excessive data exposure
</strong></summary><br>

<b>Description:</b> Exposing internal fields like wallet, points, and is_active without explicit authorization <br>checks in the transformer could leak sensitive account state to any consumer obtaining a <br>token.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/497/files#diff-437eb68d0f80a38e71a8295ff502ac0430a798bcdf8460efb79dfcd0f67005b2R36-R39'>UserResource.php [36-39]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
'wallet' => $this->wallet,
'points' => $this->points,
'is_active' => $this->is_active,
'created_at' => $this->created_at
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
<tr><td rowspan=4>🟢</td><td>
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
<tr><td>
<details><summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** Passed<br>
</details></td></tr>
<tr><td rowspan=2>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/497/files#diff-69d58fdc27b5d137c84354708b3ac3415514c155e80003bbbefaa661b9c7c9d9R19-R29'><strong>Missing audit log</strong></a>: The new registration flow performs a critical action (user creation) without any visible <br>audit logging of the action, actor, timestamp, or outcome.<br>
<details open><summary>Referred Code</summary>

```php
public function register(RegisterRequest $request)
{
    $requestData = $request->validated();
    $data = $this->authenticationService->register($requestData);

    if ($data['error']) {
        return $this->apiResponse(422, $data['message']);
    }

    return $this->apiResponse(201, $data['message'], $data['data']);
}
```

</details></details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/497/files#diff-5a00b9d03b84e1d6ec90387efd71e988a2f882c3c1f49c43f68ab37ccb2ac828R69-R75'><strong>Generic catch block</strong></a>: The register method swallows exceptions and returns a generic error without logging or <br>exposing actionable context, making debugging and monitoring difficult.<br>
<details open><summary>Referred Code</summary>

```php
} catch (Exception $e) {
    return [
        'data' => null,
        'error' => true,
        'message' => __('Authentications::auth.registration_error')
    ];
}
```

</details></details></td></tr>

<tr><td align="center" colspan="2">

 <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
</details>

### qodo-code-review[bot] · 2025-11-04T11:19:58Z
## PR Code Suggestions ✨

<!-- d2485f8 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Refactor resource to respect localization</summary>

___

**The <code>UserResource</code> should be updated to retrieve translations for <code>nationality</code> and <br><code>membership</code> based on the current application locale, instead of just taking the <br>first available translation. This ensures the user sees information in their <br>selected language.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/497/files#diff-437eb68d0f80a38e71a8295ff502ac0430a798bcdf8460efb79dfcd0f67005b2R28-R35">Modules/Users/app/Transformers/UserResource.php [28-35]</a>
</summary>



```php
            'nationality' =>  [
                    'id' => $this->nationality?->id,
                    'name' => $this->nationality?->translations->first()?->name
                ],
            'membership' => [
                    'id' => $this->membership?->id,
                    'name' => $this->membership?->translations->first()?->name
                ],
```
</details>




### Solution Walkthrough:



#### Before:
```php
// Modules/Users/app/Transformers/UserResource.php
public function toArray(Request $request): array
{
    return [
        // ...
        'nationality' =>  [
                'id' => $this->nationality?->id,
                'name' => $this->nationality?->translations->first()?->name
            ],
        'membership' => [
                'id' => $this->membership?->id,
                'name' => $this->membership?->translations->first()?->name
            ],
        // ...
    ];
}

```



#### After:
```php
// Modules/Users/app/Transformers/UserResource.php
public function toArray(Request $request): array
{
    // This assumes the Nationality and Membership models are made translatable,
    // so accessing the 'name' attribute automatically provides the correct translation.
    return [
        // ...
        'nationality' =>  [
                'id' => $this->nationality?->id,
                'name' => $this->nationality?->name
            ],
        'membership' => [
                'id' => $this->membership?->id,
                'name' => $this->membership?->name
            ],
        // ...
    ];
}

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a significant localization bug in `UserResource.php` where `translations->first()` is used, which will display incorrect language for `nationality` and `membership`, impacting the user experience.

</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Fetch translations based on locale<!-- not_implemented --></summary>

___

**To ensure translations for <code>nationality</code> and <code>membership</code> match the user's language, <br>filter them by the current application locale instead of just taking the first <br>available one.**

[Modules/Users/app/Transformers/UserResource.php [28-35]](https://github.com/mitchdesigns-com/Ecral-be/pull/497/files#diff-437eb68d0f80a38e71a8295ff502ac0430a798bcdf8460efb79dfcd0f67005b2R28-R35)

```diff
 'nationality' =>  [
         'id' => $this->nationality?->id,
-        'name' => $this->nationality?->translations->first()?->name
+        'name' => $this->nationality?->translations()->where('locale', app()->getLocale())->first()?->name
     ],
 'membership' => [
         'id' => $this->membership?->id,
-        'name' => $this->membership?->translations->first()?->name
+        'name' => $this->membership?->translations()->where('locale', app()->getLocale())->first()?->name
     ],
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies a potential internationalization bug where the wrong language might be displayed, and provides a robust fix that respects the application's locale.

</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=2>General</td>
<td>



<details><summary>Use resource resolve for consistency</summary>

___

**Replace <code>$userResource->toArray(request())</code> with <code>$userResource->resolve()</code> to <br>ensure consistent API response formatting and apply any configured resource <br>wrapping.**

[Modules/Authentications/app/Http/Services/Site/AuthenticationService.php [61-62]](https://github.com/mitchdesigns-com/Ecral-be/pull/497/files#diff-5a00b9d03b84e1d6ec90387efd71e988a2f882c3c1f49c43f68ab37ccb2ac828R61-R62)

```diff
 $userResource = new UserResource($user);
-$userResponse = $userResource->toArray(request());
+$userResponse = $userResource->resolve();
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: This is a valid best-practice recommendation that improves API consistency and maintainability by using `resolve()` to correctly process the resource, though the current code is not functionally incorrect.

</details></details></td><td align=center>Low

</td></tr><tr><td>



<details><summary>Remove unused validation error message</summary>

___

**Remove the unused <code>birth_date.required</code> validation message, as the <code>birth_date</code> <br>field is defined as <code>nullable</code> and the message will never be triggered.**

[Modules/Authentications/app/Http/Requests/RegisterRequest.php [38-68]](https://github.com/mitchdesigns-com/Ecral-be/pull/497/files#diff-b05647c75613d9bf0ef3b0296bf2619c807d17d278ef9f063e29586718d49f00R38-R68)

```diff
 public function messages(): array
 {
     return [
         'first_name.required' => __('Authentications::auth.first_name_is_required'),
         'first_name.string' => __('Authentications::auth.first_name_must_be_string'),
         'first_name.max' => __('Authentications::auth.first_name_max_length'),
         'last_name.required' => __('Authentications::auth.last_name_is_required'),
         'last_name.string' => __('Authentications::auth.last_name_must_be_string'),
         'last_name.max' => __('Authentications::auth.last_name_max_length'),
         'email.required' => __('Authentications::auth.email_is_required'),
         'email.email' => __('Authentications::auth.email_must_be_valid'),
         'email.unique' => __('Authentications::auth.email_already_taken'),
         'password.required' => __('Authentications::auth.password_is_required'),
         'password.min' => __('Authentications::auth.password_must_be_at_least_8_characters'),
         'password.regex' => __('Authentications::auth.password_complexity_requirements'),
         'password_confirmation.required' => __('Authentications::auth.password_confirmation_required'),
         'password_confirmation.same' => __('Authentications::auth.password_confirmation_mismatch'),
         'phone.required' => __('Authentications::auth.phone_is_required'),
         'phone.size' => __('Authentications::auth.invalid_phone_number'),
         'phone.unique' => __('Authentications::auth.phone_already_taken'),
         'whatsapp_phone.required' => __('Authentications::auth.whatsapp_phone_is_required'),
         'whatsapp_phone.size' => __('Authentications::auth.invalid_whatsapp_phone_number'),
         'contact_channel.required' => __('Authentications::auth.contact_channel_is_required'),
         'contact_channel.in' => __('Authentications::auth.invalid_contact_channel'),
-        'birth_date.required' => __('Authentications::auth.birth_date_is_required'),
         'birth_date.date' => __('Authentications::auth.invalid_birth_date'),
         'birth_date.before' => __('Authentications::auth.birth_date_must_be_in_past'),
         'nationality_id.exists' => __('Authentications::auth.nationality_not_found'),
         'gender.in' => __('Authentications::auth.invalid_gender'),
     ];
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=3 -->


<details><summary>Suggestion importance[1-10]: 3</summary>

__

Why: The suggestion correctly identifies an unreachable validation message since the corresponding field is `nullable`, and removing it improves code cleanliness.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
