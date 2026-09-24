# mitchdesigns-com/Ecral-be #202 — Hotfix/fix delete edit errors

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/202
- **اتعمل:** 2025-09-10T11:25:42Z · **آخر تحديث:** 2025-09-14T07:08:22Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-09-10T11:26:20Z
## PR Reviewer Guide 🔍

Here are some key observations to aid the review process:

<table>
<tr><td>⏱️&nbsp;<strong>Estimated effort to review</strong>: 3 🔵🔵🔵⚪⚪</td></tr>
<tr><td>🧪&nbsp;<strong>No relevant tests</strong></td></tr>
<tr><td>🔒&nbsp;<strong>No security concerns identified</strong></td></tr>
<tr><td>⚡&nbsp;<strong>Recommended focus areas for review</strong><br><br>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/202/files#diff-8a8fe2a83df0e0e8399106fb56b27ba84bff2eaf19930594aa315558cc42fd51R39-R77'><strong>Possible Issue</strong></a>

The delete method returns the deleted Eloquent model on success but returns an array on error. Mixed return types may break callers expecting a consistent structure. Consider normalizing the response to a consistent array or boolean and documenting it.
</summary>

```php
public function delete($id, array $relationsAllowedOnDelete = [])
{
    $relationsAllowedOnDelete[] = 'translations';
    $relationsAllowedOnDelete = array_flip($relationsAllowedOnDelete);
    $record = $this->Model->find($id);

    if (!$record) {
        return [
            'error' => true,
            'message' => __("lang.Record_not_found")
        ];
    }

    // Check if there are customers assigned to this segment
    if ($record->users()->exists()) {
        return [
            'error' => true,
            'message' => __("Setting::lang.segment.customers_assigned")
        ];
    }

    // Check other relations (excluding users since we handled it above)
    $relations = $this->getModelRelations($this->Model);
    foreach ($relations as $relation) {
        if ($relation !== 'users' && $record->$relation()->exists() && !isset($relationsAllowedOnDelete[$relation])) {
            return [
                'error' => true,
                'message' => __("lang.there_are_records_related_to_this_record") . " (" . ucfirst($relation) . ")"
            ];
        }
    }

    if ($this->TranslationModel) {
        $this->TranslationModel->where($this->Model->getForeignKey(), $id)->delete();
    }

    $record->delete();
    return $record;
}
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/202/files#diff-e7095159d2b3a409c2d2bc45b3c5cdb0b1ced7be95c63ae9b3b0b84a53e812c2R24-R45'><strong>Validation Behavior</strong></a>

Using required_with for document subfields allows partial document items to pass if 'documents' exists but an item misses image/name/number/expiry_date; ensure this aligns with intended UX. Additionally, 'email' and 'phone' uniqueness rules lack explicit table connection to soft-deleted users if applicable.
</summary>

```php
$customerId = $this->route('id');

return [
    'first_name' => 'sometimes|required|string|max:255',
    'last_name' => 'sometimes|required|string|max:255',
    'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
    'phone' => 'sometimes|required|string|max:255|unique:users,phone,' . $customerId,
    'email' => 'sometimes|required|email|unique:users,email,' . $customerId,
    'password' => 'nullable|string|min:8',
    'gender' => 'sometimes|required|in:male,female',
    'is_active' => 'sometimes|required|boolean',
    'segment_ids' => 'nullable|array',
    'segment_ids.*' => 'integer|exists:segments,id',
    'wallet' => 'nullable|numeric|min:0',
    'membership_id' => 'nullable|integer|exists:memberships,id',
    'nationality_id' => 'nullable|integer|exists:nationalities,id',
    'documents' => 'nullable|array',
    'documents.*.name' => 'required_with:documents|string|max:255',
    'documents.*.number' => 'required_with:documents|string|max:255',
    'documents.*.expiry_date' => 'required_with:documents|date|after:today',
    'documents.*.image' => 'required_with:documents|image|mimes:jpeg,png,jpg,webp|max:2048'
];
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/202/files#diff-6f1ede7299f8024f96f7a7253bafe4a72946789df2f753c92226145d0770b2c9R32-R40'><strong>Relation Key Change</strong></a>

Changing parent/child relations to use 'linked_operational_city_id' impacts existing data and queries. Confirm migrations updated foreign keys and that eager loads/scopes relying on 'city_id' are adjusted.
</summary>

```php
public function parentCity()
{
    return $this->belongsTo(City::class, 'linked_operational_city_id');
}

public function childCities()
{
    return $this->hasMany(City::class, 'linked_operational_city_id');
}
```

</details>

</td></tr>
</table>

### qodo-code-review[bot] · 2025-09-10T11:29:05Z
## PR Code Suggestions ✨

<!-- 01d2f99 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Avoid uncoordinated City FK rename</summary>

___

**Changing City::parentCity/childCities to use linked_operational_city_id instead <br>of city_id is a schema-level change that will break existing relations, queries, <br>and deletion logic unless the database column, constraints, seeders, and all <br>code references are updated together. Either revert this model change in this <br>hotfix PR or include the necessary migration and a sweeping refactor <br>(repositories/services, allowedRelations, eager loads, validations) to ensure <br>consistency and prevent runtime failures and orphaned data.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/202/files#diff-6f1ede7299f8024f96f7a7253bafe4a72946789df2f753c92226145d0770b2c9R34-R39">Modules/Setting/app/Models/City.php [34-39]</a>
</summary>



```php
        return $this->belongsTo(City::class, 'linked_operational_city_id');
    }

    public function childCities()
    {
        return $this->hasMany(City::class, 'linked_operational_city_id');
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In Modules/Setting/app/Models/City.php
class City extends Model
{
    public function parentCity()
    {
        // This now points to a column that likely doesn't exist in the DB
        return $this->belongsTo(City::class, 'linked_operational_city_id');
    }

    public function childCities()
    {
        // This also points to a non-existent column
        return $this->hasMany(City::class, 'linked_operational_city_id');
    }
}

// Note: The PR does not include a database migration to rename
// the 'city_id' column to 'linked_operational_city_id'.

```



#### After:
```php
// In Modules/Setting/app/Models/City.php
class City extends Model
{
    // Option 1: Revert the change to match the existing DB schema
    public function parentCity()
    {
        return $this->belongsTo(City::class, 'city_id');
    }

    public function childCities()
    {
        return $this->hasMany(City::class, 'city_id');
    }
}

// Option 2 (not shown): Add a database migration to rename the column
// and update all other code references accordingly.

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This suggestion correctly identifies a critical breaking change in the `City` model's relationships without an accompanying database migration, which would cause runtime SQL errors.


</details></details></td><td align=center>High

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
