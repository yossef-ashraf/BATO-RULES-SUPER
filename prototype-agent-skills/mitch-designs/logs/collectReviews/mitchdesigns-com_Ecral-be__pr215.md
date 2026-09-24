# mitchdesigns-com/Ecral-be #215 — refactor(customer-service): improve file upload handling and error me…

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/215
- **اتعمل:** 2025-09-14T12:43:14Z · **آخر تحديث:** 2025-09-14T12:52:48Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-09-14T12:44:47Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Reviewer Guide 🔍

Here are some key observations to aid the review process:

<table>
<tr><td>⏱️&nbsp;<strong>Estimated effort to review</strong>: 2 🔵🔵⚪⚪⚪</td></tr>
<tr><td>🧪&nbsp;<strong>No relevant tests</strong></td></tr>
<tr><td>🔒&nbsp;<strong>Security concerns</strong><br><br>

<strong>Sensitive information exposure:</strong><br> Both create and update include raw exception messages in the API response, which can leak stack traces or system details to clients. Return a generic message to the user and keep details in logs only.

Path manipulation: Document upload paths incorporate user-provided names (e.g., first_name). If not sanitized by uploadFile, this may allow unexpected directory names. Ensure the folder component is sanitized/slugified before use.</td></tr>
<tr><td>⚡&nbsp;<strong>Recommended focus areas for review</strong><br><br>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/215/files#diff-965c2bf592738b6c4031e8924daeba7bedbd792245f897fdad9e09481661c22aR115-R116'><strong>Sensitive info in responses</strong></a>

Exception messages are concatenated into client-facing responses; this can leak internal details. Prefer a generic user message and log the full exception.
</summary>

```php
    'message' => __('Users::customer.error') . ': ' . $e->getMessage()
];
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/215/files#diff-965c2bf592738b6c4031e8924daeba7bedbd792245f897fdad9e09481661c22aR80-R103'><strong>Missing file validation (create)</strong></a>

The create flow uploads image/documents when the keys are merely truthy, without verifying they are valid files. Align validation with update (e.g., UploadedFile/is_file checks) to avoid passing invalid inputs to storage.
</summary>

```php
if (isset($request['image']) && $request['image']) {
    $request['image'] = $this->uploadFile($request['image'], 'profile/');
}

// Handle documents
$documentFiles = $request['documents'] ?? [];
unset($request['documents']);

$customer = $this->customerRepository->create($request);

// Handle document uploads
if (!empty($documentFiles)) {
    foreach ($documentFiles as $document) {
        if (isset($document['image']) && $document['image']) {
            $path = $this->uploadFile($document['image'], 'documents/' . $request['first_name']);
            $customer->documents()->create([
                'name' => $document['name'],
                'path' => $path,
                'number' => $document['number'],
                'expiry_date' => $document['expiry_date'],
                'status' => 'pending',
            ]);
        }
    }
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/215/files#diff-965c2bf592738b6c4031e8924daeba7bedbd792245f897fdad9e09481661c22aR134-R142'><strong>Possible Issue</strong></a>

On update, if 'image' is set but not an actual file, it remains in the request and may overwrite the persisted 'image' with an invalid value. Consider unsetting or validating before calling the repository update.
</summary>

```php
if (isset($request['image']) && $request['image']) {
    if (is_file($request['image'])) {
       if ($customer->image) {
            $request['image'] = $this->updateFile($request['image'], $customer->image, 'profile/');
        } else {
            $request['image'] = $this->uploadFile($request['image'], 'profile/');
        }
    }
 }
```

</details>

</td></tr>
</table>

### qodo-code-review[bot] · 2025-09-14T12:45:51Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Code Suggestions ✨

<!-- abfd990 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Leaking exception details creates a security risk</summary>

___

**The API response exposes raw exception messages, creating an information <br>disclosure vulnerability. Error messages should be generic for the user, with <br>details confined to internal logs.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/215/files#diff-965c2bf592738b6c4031e8924daeba7bedbd792245f897fdad9e09481661c22aR115-R115">Modules/Users/app/Http/Services/Admin/CustomerService.php [115]</a>
</summary>



```php
                'message' => __('Users::customer.error') . ': ' . $e->getMessage()
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/215/files#diff-965c2bf592738b6c4031e8924daeba7bedbd792245f897fdad9e09481661c22aR191-R191">Modules/Users/app/Http/Services/Admin/CustomerService.php [191]</a>
</summary>



```php
                'message' => __('Users::customer.error') . ': ' . $e->getMessage()
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In create() and update() methods
try {
    // ... business logic ...
} catch (Exception $e) {
    DB::rollBack();
    Log::error('Error creating/updating customer: ' . $e->getMessage());
    return [
        'data' => null,
        'error' => true,
        'message' => __('Users::customer.error') . ': ' . $e->getMessage() // Leaks exception details
    ];
}

```



#### After:
```php
// In create() and update() methods
try {
    // ... business logic ...
} catch (Exception $e) {
    DB::rollBack();
    // Detailed log for developers
    Log::error('Error creating/updating customer: ' . $e->getMessage());
    return [
        'data' => null,
        'error' => true,
        // Generic message for users
        'message' => __('Users::customer.error')
    ];
}

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a significant security vulnerability where raw exception messages are exposed to the user, a practice which is introduced in the `update` method and continued in the `create` method by this PR.

</details></details></td><td align=center>High

</td></tr><tr><td rowspan=3>Possible issue</td>
<td>



<details><summary>Ensure uploaded image is a file</summary>

___

**To prevent a potential <code>TypeError</code>, validate that <code>$request['image']</code> is an instance <br>of <code>UploadedFile</code> before calling <code>uploadFile</code>.**

[Modules/Users/app/Http/Services/Admin/CustomerService.php [79-82]](https://github.com/mitchdesigns-com/Ecral-be/pull/215/files#diff-965c2bf592738b6c4031e8924daeba7bedbd792245f897fdad9e09481661c22aR79-R82)

```diff
 // Handle image upload
-if (isset($request['image']) && $request['image']) {
+if (isset($request['image']) && $request['image'] instanceof \Illuminate\Http\UploadedFile) {
     $request['image'] = $this->uploadFile($request['image'], 'profile/');
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies that the `uploadFile` method expects an `UploadedFile` object, and the current check is insufficient, which could lead to a `TypeError`. Using `instanceof UploadedFile` is the robust way to validate the input type.

</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Ensure uploaded document is a file</summary>

___

**To prevent a <code>TypeError</code>, ensure <code>$document['image']</code> is an instance of <code>UploadedFile</code> <br>before calling <code>uploadFile</code>.**

[Modules/Users/app/Http/Services/Admin/CustomerService.php [93-102]](https://github.com/mitchdesigns-com/Ecral-be/pull/215/files#diff-965c2bf592738b6c4031e8924daeba7bedbd792245f897fdad9e09481661c22aR93-R102)

```diff
-if (isset($document['image']) && $document['image']) {
+if (isset($document['image']) && $document['image'] instanceof \Illuminate\Http\UploadedFile) {
     $path = $this->uploadFile($document['image'], 'documents/' . $request['first_name']);
     $customer->documents()->create([
         'name' => $document['name'],
         'path' => $path,
         'number' => $document['number'],
         'expiry_date' => $document['expiry_date'],
         'status' => 'pending',
     ]);
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly points out that the check for a document image is insufficient and could cause a `TypeError` if a non-file value is passed to `uploadFile`. Using `instanceof UploadedFile` is the correct and robust way to ensure a file is being handled.

</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Use robust file instance check</summary>

___

**Replace the <code>is_file()</code> check with <code>instanceof UploadedFile</code> for a more robust and <br>conventional way to verify an uploaded file in Laravel.**

[Modules/Users/app/Http/Services/Admin/CustomerService.php [134-142]](https://github.com/mitchdesigns-com/Ecral-be/pull/215/files#diff-965c2bf592738b6c4031e8924daeba7bedbd792245f897fdad9e09481661c22aR134-R142)

```diff
-if (isset($request['image']) && $request['image']) {
-    if (is_file($request['image'])) {
-       if ($customer->image) {
-            $request['image'] = $this->updateFile($request['image'], $customer->image, 'profile/');
-        } else {
-            $request['image'] = $this->uploadFile($request['image'], 'profile/');
-        }
+if (isset($request['image']) && $request['image'] instanceof \Illuminate\Http\UploadedFile) {
+    if ($customer->image) {
+        $request['image'] = $this->updateFile($request['image'], $customer->image, 'profile/');
+    } else {
+        $request['image'] = $this->uploadFile($request['image'], 'profile/');
     }
  }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=3 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies that using `is_file()` on an `UploadedFile` object is not standard practice and could be brittle. Replacing it with an `instanceof UploadedFile` check is more robust and aligns better with Laravel's conventions.

</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
