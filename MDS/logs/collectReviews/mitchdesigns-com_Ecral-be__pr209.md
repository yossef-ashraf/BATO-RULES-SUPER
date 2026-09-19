# mitchdesigns-com/Ecral-be #209 — feat(models): add prevent deletion relations to multiple models

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/209
- **اتعمل:** 2025-09-14T08:55:00Z · **آخر تحديث:** 2025-09-14T09:15:44Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-09-14T08:56:13Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Reviewer Guide 🔍

Here are some key observations to aid the review process:

<table>
<tr><td>⏱️&nbsp;<strong>Estimated effort to review</strong>: 2 🔵🔵⚪⚪⚪</td></tr>
<tr><td>🧪&nbsp;<strong>No relevant tests</strong></td></tr>
<tr><td>🔒&nbsp;<strong>No security concerns identified</strong></td></tr>
<tr><td>⚡&nbsp;<strong>Recommended focus areas for review</strong><br><br>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/209/files#diff-c1eeafe61a52b9db27bb526f8075ee4de9f369cc48fd7591d01929072a2ab410R20-R22'><strong>Type Safety Regression</strong></a>

The deletion-related config properties were changed from typed protected arrays to untyped public properties. Keep array type declarations while adjusting visibility (e.g., `public array $preventDeletionRelations = [...]`) to avoid accidental non-array assignments and to aid static analysis.
</summary>

```php
public $preventDeletionRelations = ['customers'];
public $allowDeletionRelation = [];
public $relationsToBeDeleted = ['translations', 'benefits'];
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/209/files#diff-6f1ede7299f8024f96f7a7253bafe4a72946789df2f753c92226145d0770b2c9R23-R23'><strong>Missing Array Type Hints</strong></a>

Newly added `$preventDeletionRelations` is public but untyped. Prefer `public array $preventDeletionRelations = [...]` for clarity and static safety, consistent with the deletion guard’s expected usage.
</summary>

```php
public $preventDeletionRelations = ['areas', 'childCities', 'airports', 'offices', 'landmarks'];

```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/209/files#diff-9a55b3d32c65a262756609e680189fd0afd7d4e8098f57bb1d280826812ae341R24-R24'><strong>Missing Array Type Hint</strong></a>

`$preventDeletionRelations` is added as an untyped public property. Consider declaring it as `public array $preventDeletionRelations = ['limousineBookings'];` to retain type safety.
</summary>

```php
public $preventDeletionRelations = ['limousineBookings'];

```

</details>

</td></tr>
</table>

### qodo-code-review[bot] · 2025-09-14T08:57:06Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Code Suggestions ✨

<!-- 2074798 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Consider using database-level constraints</summary>

___

**Instead of relying on application-level logic to prevent deletion, it's <br>recommended to enforce this at the database level. This can be achieved by using <br>foreign key constraints with <code>ON DELETE RESTRICT</code>, which provides a more robust <br>guarantee of data integrity that cannot be bypassed by direct database <br>manipulation.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/209/files#diff-6f1ede7299f8024f96f7a7253bafe4a72946789df2f753c92226145d0770b2c9R23-R23">Modules/Setting/app/Models/City.php [23]</a>
</summary>



```php
    public $preventDeletionRelations = ['areas', 'childCities', 'airports', 'offices', 'landmarks'];
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/209/files#diff-9a55b3d32c65a262756609e680189fd0afd7d4e8098f57bb1d280826812ae341R24-R24">Modules/Setting/app/Models/Airport.php [24]</a>
</summary>



```php
    public $preventDeletionRelations = ['limousineBookings'];
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In Modules/Setting/app/Models/City.php
class City extends Model
{
    use HasFactory;

    // Application-level deletion prevention
    public $preventDeletionRelations = ['areas', 'childCities', 'airports', 'offices', 'landmarks'];

    public function airports()
    {
        // ... relation definition
    }
    // ... other relations
}

```



#### After:
```php
// In a new or existing database migration file for a related table (e.g., airports)
Schema::table('airports', function (Blueprint $table) {
    // Enforce integrity at the database level
    $table->foreign('city_id')
          ->references('id')
          ->on('cities')
          ->onDelete('restrict'); 
});

// In Modules/Setting/app/Models/City.php
class City extends Model
{
    // The `$preventDeletionRelations` property is no longer needed for this relation
    // public $preventDeletionRelations = [...];
}

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This is an excellent architectural suggestion that correctly points out the weakness of application-level data integrity and proposes a more robust, standard database-level solution which is a best practice.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Fix potential property name typo</summary>

___

**Rename the property <code>$allowDeletionRelation</code> to <code>$allowDeletionRelations</code> for <br>consistency with related properties and to prevent potential bugs.**

[Modules/Users/app/Models/Membership.php [20-22]](https://github.com/mitchdesigns-com/Ecral-be/pull/209/files#diff-c1eeafe61a52b9db27bb526f8075ee4de9f369cc48fd7591d01929072a2ab410R20-R22)

```diff
 public $preventDeletionRelations = ['customers'];
-public $allowDeletionRelation = [];
+public $allowDeletionRelations = [];
 public $relationsToBeDeleted = ['translations', 'benefits'];
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies a likely typo in the property name `$allowDeletionRelation`, which could cause bugs in the deletion logic that consumes it, and the proposed fix improves consistency.

</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
