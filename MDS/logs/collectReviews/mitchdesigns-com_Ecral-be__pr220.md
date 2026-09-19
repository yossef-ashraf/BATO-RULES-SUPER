# mitchdesigns-com/Ecral-be #220 — refactor(area): replace Rule::unique with custom validation for area name

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/220
- **اتعمل:** 2025-09-14T14:58:49Z · **آخر تحديث:** 2025-09-16T09:39:36Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-09-14T14:59:43Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Reviewer Guide 🔍

Here are some key observations to aid the review process:

<table>
<tr><td>⏱️&nbsp;<strong>Estimated effort to review</strong>: 2 🔵🔵⚪⚪⚪</td></tr>
<tr><td>🧪&nbsp;<strong>No relevant tests</strong></td></tr>
<tr><td>🔒&nbsp;<strong>No security concerns identified</strong></td></tr>
<tr><td>⚡&nbsp;<strong>Recommended focus areas for review</strong><br><br>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/220/files#diff-410fb43d5703583f15d314233dcc0203c3eee97912d7400c33c3009d76380251R34-R44'><strong>Behavior Change</strong></a>

Using the Eloquent model `AreaTranslation` for the uniqueness check may apply global scopes (e.g., locale, active, soft-deletes) and change behavior compared to the previous `Rule::unique` (table-level) query. Consider `withoutGlobalScopes()` or using the query builder on the table to preserve the original semantics.
</summary>

```php
function ($attribute, $value, $fail) {
    $exists = AreaTranslation::where('name', $value)
        ->whereHas('area', function ($query) {
            $query->where('city_id', $this->city_id);
        })
        ->exists();

    if ($exists) {
        $fail(__('Setting::lang.validation.unique_area_name_in_city'));
    }
}
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/220/files#diff-9b56f170e9a805a4684da6e9ab1c30aa0eff14ffccca45d46ea12bdc71fbf920R36-R47'><strong>Robustness</strong></a>

The closure runs even if `city_id` is missing/invalid, causing an unnecessary DB query. Consider early-returning when `city_id` or the value is empty (and optionally add `bail` to short-circuit on prior rule failures). Ensure the `AreaTranslation` class is properly imported or fully qualified.
</summary>

```php
function ($attribute, $value, $fail) use ($areaId) {
    $exists = AreaTranslation::where('name', $value)
        ->whereHas('area', function ($query) use ($areaId) {
            $query->where('city_id', $this->city_id)
                  ->where('id', '!=', $areaId);
        })
        ->exists();

    if ($exists) {
        $fail(__('Setting::lang.validation.unique_area_name_in_city'));
    }
}
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/220/files#diff-410fb43d5703583f15d314233dcc0203c3eee97912d7400c33c3009d76380251R34-R44'><strong>Data Integrity</strong></a>

App-level checks are susceptible to race conditions. Consider a database unique index that enforces uniqueness of area name within a city (e.g., on `(city_id, name)` via a join/denormalized column) to guarantee consistency under concurrency.
</summary>

```php
function ($attribute, $value, $fail) {
    $exists = AreaTranslation::where('name', $value)
        ->whereHas('area', function ($query) {
            $query->where('city_id', $this->city_id);
        })
        ->exists();

    if ($exists) {
        $fail(__('Setting::lang.validation.unique_area_name_in_city'));
    }
}
```

</details>

</td></tr>
</table>

### qodo-code-review[bot] · 2025-09-14T15:00:34Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Code Suggestions ✨

<!-- 3875b75 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Revert to using <code>Rule::unique</code></summary>

___

**Instead of replacing <code>Rule::unique</code> with a custom closure to provide a custom <br>error message, the suggestion recommends reverting to <code>Rule::unique</code> and defining <br>the custom message in the <code>messages()</code> method of the form request. This is the <br>idiomatic Laravel approach, which is cleaner and more maintainable.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/220/files#diff-410fb43d5703583f15d314233dcc0203c3eee97912d7400c33c3009d76380251R30-R45">Modules/Setting/app/Http/Requests/Area/Admin/AreaCreateRequest.php [30-45]</a>
</summary>



```php
            'translations.name' => [
                'required',
                'string',
                'max:255',
                function ($attribute, $value, $fail) {
                    $exists = AreaTranslation::where('name', $value)
                        ->whereHas('area', function ($query) {
                            $query->where('city_id', $this->city_id);
                        })
                        ->exists();

 ... (clipped 6 lines)
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/220/files#diff-9b56f170e9a805a4684da6e9ab1c30aa0eff14ffccca45d46ea12bdc71fbf920R32-R48">Modules/Setting/app/Http/Requests/Area/Admin/AreaUpdateRequest.php [32-48]</a>
</summary>



```php
            'translations.name' => [
                'required',
                'string',
                'max:255',
                function ($attribute, $value, $fail) use ($areaId) {
                    $exists = AreaTranslation::where('name', $value)
                        ->whereHas('area', function ($query) use ($areaId) {
                            $query->where('city_id', $this->city_id)
                                  ->where('id', '!=', $areaId);
                        })

 ... (clipped 7 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In AreaCreateRequest.php
public function rules(): array
{
    return [
        'translations.name' => [
            'required',
            'string',
            'max:255',
            function ($attribute, $value, $fail) {
                $exists = AreaTranslation::where('name', $value)
                    ->whereHas('area', function ($query) {
                        $query->where('city_id', $this->city_id);
                    })->exists();
                if ($exists) {
                    $fail(__('Setting::lang.validation.unique_area_name_in_city'));
                }
            }
        ],
    ];
}

```



#### After:
```php
// In AreaCreateRequest.php
public function rules(): array
{
    return [
        'translations.name' => [
            'required',
            'string',
            'max:255',
            Rule::unique('area_translations', 'name')->where(function ($query) {
                return $query->whereHas('area', function ($q) {
                    $q->where('city_id', $this->city_id);
                });
            })
        ],
    ];
}

public function messages(): array
{
    return [
        'translations.name.unique' => __('Setting::lang.validation.unique_area_name_in_city'),
    ];
}

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies that the PR re-implements framework functionality when a more idiomatic, maintainable, and simpler solution exists using the `messages()` method.


</details></details></td><td align=center>High

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
