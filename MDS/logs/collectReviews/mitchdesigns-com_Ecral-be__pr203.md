# mitchdesigns-com/Ecral-be #203 — Hotfix/unique phone number

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/203
- **اتعمل:** 2025-09-10T15:22:54Z · **آخر تحديث:** 2025-09-11T15:36:50Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-09-10T15:23:27Z
## PR Reviewer Guide 🔍

Here are some key observations to aid the review process:

<table>
<tr><td>⏱️&nbsp;<strong>Estimated effort to review</strong>: 2 🔵🔵⚪⚪⚪</td></tr>
<tr><td>🧪&nbsp;<strong>No relevant tests</strong></td></tr>
<tr><td>🔒&nbsp;<strong>No security concerns identified</strong></td></tr>
<tr><td>⚡&nbsp;<strong>Recommended focus areas for review</strong><br><br>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/203/files#diff-04cf6700a0b2bbcd483ee5a2dc1721f5f2581aec68ba07683657363ac6a64d18R23-R31'><strong>Update vs Create consistency</strong></a>

The create rule uses a simple unique constraint without ignoring soft-deleted or current record; update uses Rule::unique()->ignore(). Ensure both requests handle uniqueness consistently (e.g., soft-deletes, custom index names) and align with route parameter names.
</summary>

```php
public function rules(): array
{
    return [
        'full_name' => 'required|string|max:255',
        'license_number' => 'required|string|max:255|unique:drivers,license_number,' . $this->route('driver'),
        'phone_number' => 'required|string|max:20|unique:drivers,phone_number',
        'status' => 'required|in:available,on_trip,off_duty',
    ];
}
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/203/files#diff-3db45629e6367abf332e300654f37f77066e00978876c2094a6bd7bb28b8f39eR13-R18'><strong>Existing data compatibility</strong></a>

Adding unique indexes will fail if duplicates or multiple NULLs exist depending on DB engine. Consider cleaning data or using a concurrent-safe backfill with guarding code before adding the unique constraint.
</summary>

```php
public function up(): void
{
    Schema::table('offices', function (Blueprint $table) {
        $table->unique('phone_number');
    });
}
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/203/files#diff-9429c956e11907d6c1e5d586bd480aa4664c05532ae3b94e5b2fc12980bd27a6R23-R32'><strong>Validation messages completeness</strong></a>

Messages include 'phone.required' but the rule is 'nullable'. Either add 'required' to rule or remove the required message to avoid confusion and dead code.
</summary>

```php
public function rules(): array
{
    return [
        'first_name' => 'required|string|max:255',
        'last_name' => 'required|string|max:255',
        'email' => 'required|string|email|max:255|unique:users',
        'password' => 'required|string|min:8',
        'role_name' => 'required|string|exists:roles,name',
        'phone' => 'nullable|string|max:20|unique:users,phone'
    ];
```

</details>

</td></tr>
</table>

### qodo-code-review[bot] · 2025-09-10T15:26:45Z
## PR Code Suggestions ✨

<!-- 2da12bb -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Clarify and enforce global uniqueness</summary>

___

**The current implementation enforces phone number uniqueness only within <br>individual tables (users, drivers, offices), not globally across all of them. To <br>achieve global uniqueness, a centralized <code>phones</code> table should be created to store <br>all phone numbers polymorphically. This approach should also include canonical <br>phone number normalization (e.g., E.164) to prevent duplicates with different <br>formatting and a data migration script to handle existing records.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/203/files#diff-04cf6700a0b2bbcd483ee5a2dc1721f5f2581aec68ba07683657363ac6a64d18R28-R28">Modules/Setting/app/Http/Requests/Driver/Admin/DriverCreateRequest.php [28]</a>
</summary>



```php
            'phone_number' => 'required|string|max:20|unique:drivers,phone_number',
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/203/files#diff-9429c956e11907d6c1e5d586bd480aa4664c05532ae3b94e5b2fc12980bd27a6R31-R31">Modules/Users/app/Http/Requests/User/Admin/UserCreateRequest.php [31]</a>
</summary>



```php
            'phone' => 'nullable|string|max:20|unique:users,phone'
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In Modules/Setting/app/Http/Requests/Driver/Admin/DriverCreateRequest.php
public function rules(): array
{
    return [
        //...
        'phone_number' => 'required|string|max:20|unique:drivers,phone_number',
    ];
}

// In Modules/Users/app/Http/Requests/User/Admin/UserCreateRequest.php
public function rules(): array
{
    return [
        //...
        'phone' => 'nullable|string|max:20|unique:users,phone'
    ];
}

```



#### After:
```php
// 1. Create a central table for all phone numbers
Schema::create('phone_numbers', function (Blueprint $table) {
    $table->id();
    $table->string('number')->unique(); // Stores normalized (e.g., E.164) phone number
    $table->morphs('owner'); // owner_id, owner_type (e.g., User, Driver, Office)
    $table->timestamps();
});

// 2. Use a custom rule to validate against the central table
// In a request file (e.g., DriverCreateRequest.php)
use App\Rules\UniquePhoneNumber;

public function rules(): array
{
    return [
        //...
        'phone_number' => ['required', 'string', 'max:20', new UniquePhoneNumber($this->route('id'))],
    ];
}

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a critical architectural weakness, as the PR implements per-table uniqueness for phone numbers instead of global uniqueness across `users`, `drivers`, and `offices`, which is likely the business intent.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=3>Possible issue</td>
<td>



<details><summary>Handle existing duplicates before constraint</summary>

___

**Adding a unique constraint without handling existing duplicate data will cause <br>the migration to fail if duplicate phone numbers exist in the database. Consider <br>adding logic to clean up duplicates before applying the constraint or handle <br>nullable phone numbers properly.**

[database/migrations/2025_09_10_000001_add_unique_constraint_to_users_phone.php [10-15]](https://github.com/mitchdesigns-com/Ecral-be/pull/203/files#diff-17c0bc5221c5346329173dc34911099c879320e4ab4903809bfecee186ba31c2R10-R15)

```diff
 public function up(): void
 {
+    // Remove duplicates or handle nulls before adding unique constraint
+    DB::statement('UPDATE users SET phone = NULL WHERE phone = ""');
+    
     Schema::table('users', function (Blueprint $table) {
         $table->unique('phone');
     });
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly points out that applying a unique constraint can fail if duplicate data exists, which is a critical issue for migrations, and proposes a valid strategy to prevent this.


</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Clean duplicates before adding constraint</summary>

___

**Similar to the users table, adding a unique constraint without cleaning existing <br>duplicate phone numbers will cause migration failure. Add data cleanup logic <br>before applying the constraint to ensure migration success.**

[Modules/Setting/database/migrations/2025_09_10_000001_add_unique_constraint_to_offices_phone_number.php [13-18]](https://github.com/mitchdesigns-com/Ecral-be/pull/203/files#diff-3db45629e6367abf332e300654f37f77066e00978876c2094a6bd7bb28b8f39eR13-R18)

```diff
 public function up(): void
 {
+    // Clean up any existing duplicates before adding constraint
+    DB::statement('UPDATE offices SET phone_number = CONCAT(phone_number, "_", id) WHERE phone_number IN (SELECT phone_number FROM (SELECT phone_number FROM offices GROUP BY phone_number HAVING COUNT(*) > 1) as duplicates)');
+    
     Schema::table('offices', function (Blueprint $table) {
         $table->unique('phone_number');
     });
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a potential migration failure due to existing duplicate data when adding a unique constraint and provides a reasonable, though not perfect, cleanup strategy.


</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Fix duplicate phone number</summary>

___

**The phone number for Sherouk Sayed user remains unchanged and duplicates the <br>original value '01000000000'. This will cause a database constraint violation <br>when the unique phone constraint is applied. Update this phone number to a <br>unique value like the other users.**

[Modules/Authentications/database/seeders/UserSeeder.php [53-61]](https://github.com/mitchdesigns-com/Ecral-be/pull/203/files#diff-ee784132ae96e0beb9f22732e22ae14a79767326f034eb910a1a92b735798cd2R53-R61)

```diff
 [
     'first_name' => 'Sherouk',
     'last_name' => 'Sayed',
     'email' => 'sherouk.sayed@ecral.rent',
     'password' => bcrypt('zcE46Y3II6'),
-    'phone' => '01000000000',
+    'phone' => '01000070000',
     'role' => 'admin',
     'gender' => 'female',
 ],
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=3 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies that a user's phone number in the seeder was not updated, which would cause a unique constraint violation when seeding the database.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
