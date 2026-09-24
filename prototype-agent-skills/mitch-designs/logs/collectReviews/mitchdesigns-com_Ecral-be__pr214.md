# mitchdesigns-com/Ecral-be #214 — feat(makers): add dropdown endpoint to fetch makers with models

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/214
- **اتعمل:** 2025-09-14T12:05:45Z · **آخر تحديث:** 2025-09-14T12:16:00Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-09-14T12:06:45Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Reviewer Guide 🔍

Here are some key observations to aid the review process:

<table>
<tr><td>⏱️&nbsp;<strong>Estimated effort to review</strong>: 2 🔵🔵⚪⚪⚪</td></tr>
<tr><td>🧪&nbsp;<strong>No relevant tests</strong></td></tr>
<tr><td>🔒&nbsp;<strong>No security concerns identified</strong></td></tr>
<tr><td>⚡&nbsp;<strong>Recommended focus areas for review</strong><br><br>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/214/files#diff-71504d6e01da5fcf9be7d1ddd027f8948366ab8a7a1878159ed103256e47e259R21-R21'><strong>Possible Issue</strong></a>

Using `$this->Model::query()` assumes `$this->Model` is a class string; if it's an instance (as per the constructor), this may be incorrect. Prefer `$this->Model->newQuery()` or the model class to avoid static calls on instances.
</summary>

```php
$query = $this->Model::query();
$query->whereHas('models'); 
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/214/files#diff-71504d6e01da5fcf9be7d1ddd027f8948366ab8a7a1878159ed103256e47e259R21-R29'><strong>Performance/UX</strong></a>

For a dropdown, the query returns all columns and lacks ordering. Limit selected columns (e.g., `id`, translated `name`), eager-load only what's needed, and add a stable alphabetical order to improve payload size and user experience.
</summary>

```php
$query = $this->Model::query();
$query->whereHas('models'); 
if ($this->TranslationModel) {
    $query->with(['translations' => function ($q) {
        $q->where('language_id', $this->lang_id);
    }]);
}

return $query->get();
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/214/files#diff-020afba61f8c990556cfb673424b738d382f9ae925b46f6d6dafde455e2f6651R67-R71'><strong>Minor Cleanup</strong></a>

The `Request` parameter is not used in `dropdown`; either remove it or support optional filters (e.g., search, active-only) to justify it.
</summary>

```php
public function dropdown(Request $request)
{
    $data = $this->makerService->dropdown($request);

    return $this->apiResponse(200, $data['message'], MakerResource::collection($data['data']));
```

</details>

</td></tr>
</table>

### qodo-code-review[bot] · 2025-09-14T12:07:41Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Code Suggestions ✨

<!-- 72b6cbf -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Consolidate filtering into the existing endpoint</summary>

___

**Instead of adding a new <code>/dropdown</code> endpoint, modify the existing <code>/</code> (pagination) <br>endpoint to accept a query parameter (e.g., <code>?has_models=true</code>) to filter makers <br>that have models.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/214/files#diff-e90a4bc43dd0f5f12676d1c3e8ba4fdd77e2dad99a4a225402b5dd69f03453c7R60-R61">Modules/Vehicles/routes/admin.php [60-61]</a>
</summary>



```php
        Route::get('/', [MakerController::class, 'pagination']);
        Route::get('/dropdown', [MakerController::class, 'dropdown']);
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/214/files#diff-020afba61f8c990556cfb673424b738d382f9ae925b46f6d6dafde455e2f6651R67-R72">Modules/Vehicles/app/Http/Controllers/Admin/MakerController.php [67-72]</a>
</summary>



```php
    public function dropdown(Request $request)
    {
        $data = $this->makerService->dropdown($request);

        return $this->apiResponse(200, $data['message'], MakerResource::collection($data['data']));
    }
```
</details>




### Solution Walkthrough:



#### Before:
```php
// routes/admin.php
Route::prefix('makers')->group(function () {
    Route::get('/', [MakerController::class, 'pagination']);
    Route::get('/dropdown', [MakerController::class, 'dropdown']); // New specialized endpoint
    // ... other routes
});

// MakerController.php
class MakerController extends Controller
{
    public function pagination(Request $request) { /* ... */ }

    public function dropdown(Request $request) // New method
    {
        $data = $this->makerService->dropdown($request);
        // ...
    }
}

```



#### After:
```php
// routes/admin.php
Route::prefix('makers')->group(function () {
    Route::get('/', [MakerController::class, 'pagination']); // Single endpoint for listing
    // ... other routes
});

// MakerController.php
class MakerController extends Controller
{
    public function pagination(Request $request)
    {
        // Logic is consolidated here
        $data = $this->makerService->pagination($request);
        // ...
    }
}

// MakerRepository.php
// The existing pagination query method would be modified
public function getPagination($conditions, $relations, $orderBy, $order, $limit, $offset)
{
    $query = $this->Model::query();
    if ($conditions['has_models'] ?? false) {
        $query->whereHas('models');
    }
    // ... existing pagination logic
    return $query->paginate($limit);
}

```




<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion offers a significant architectural improvement by promoting a more scalable and REST-compliant API design, which avoids endpoint proliferation for filtering.

</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Prevent error on missing translation</summary>

___

**Use the nullsafe operator (<code>?-></code>) when accessing <code>$translation->name</code> to prevent an <br>error if a translation is not found for the current language.**

[Modules/Vehicles/app/Http/Resources/Maker/Admin/MakerResource.php [18-23]](https://github.com/mitchdesigns-com/Ecral-be/pull/214/files#diff-0a190164e4b75b8da5f1d9b0cc8b97929efa5b883f0b446ec58e8fd2aad796ccR18-R23)

```diff
 $translation = $this->translations->where('language_id', $language_id)?->first();
 
 return [
     'id' => $this->id,
-    'name' => $translation->name
+    'name' => $translation?->name
 ];
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a potential null pointer exception that would cause a runtime error if a translation is not found, and provides a correct fix using the nullsafe operator.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Improve query performance with <code>select</code></summary>

___

**Improve query performance by using <code>select()</code> to fetch only the <code>id</code> from the makers <br>table and <code>maker_id</code>, <code>name</code> from the translations table, as these are the only <br>columns required.**

[Modules/Vehicles/app/Http/Repositories/MakerRepository.php [19-30]](https://github.com/mitchdesigns-com/Ecral-be/pull/214/files#diff-71504d6e01da5fcf9be7d1ddd027f8948366ab8a7a1878159ed103256e47e259R19-R30)

```diff
 public function getMakersWithModels()
 {
-    $query = $this->Model::query();
+    $query = $this->Model::query()->select('id');
     $query->whereHas('models'); 
     if ($this->TranslationModel) {
         $query->with(['translations' => function ($q) {
-            $q->where('language_id', $this->lang_id);
+            $q->where('language_id', $this->lang_id)->select('maker_id', 'name');
         }]);
     }
 
     return $query->get();
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly proposes a performance optimization by selecting only the necessary columns (`id`, `maker_id`, `name`) for the query, which is a good practice for improving efficiency.


</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
