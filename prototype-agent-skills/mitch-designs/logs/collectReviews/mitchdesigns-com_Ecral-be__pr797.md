# mitchdesigns-com/Ecral-be #797 — feat(booking): add is_read column to limousine bookings table

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/797
- **اتعمل:** 2026-01-15T13:43:35Z · **آخر تحديث:** 2026-01-15T13:49:45Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-15T13:43:59Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/33ff494aa8e0debfe70f4ee77d29e07f655c704c -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td>🟢</td><td><details><summary><strong>No security concerns identified</strong></summary>
No security vulnerabilities detected by AI analysis. Human verification advised for critical code.
</details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>🟡</td>
<td>
<details>
<summary>🎫 <a href=https://github.com/mitchdesigns-com/Ecral-be/issues/793>#793</a></summary>
<table width='100%'><tbody>
<tr><td rowspan=1>🔴</td>
<td>Fix the issue with the “Mark as Read” API in the limousine booking module (PUT <br><code>/admin/limousineBooking/{id}/toggle-read-status</code> should work as expected).<br></td></tr>
</tbody></table>
</details>
</td></tr>
<tr><td colspan='2'><strong>Codebase Duplication Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>Codebase context is not defined </strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/core-abilities/rag_context_enrichment/'>guide</a> to enable codebase context checks.

</details></td></tr>
<tr><td colspan='2'><strong>Custom Compliance</strong></td></tr>
<tr><td rowspan=6>🟢</td><td>
<details><summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Meaningful Naming and Self-Documenting Code</strong></summary><br>

**Objective:** Ensure all identifiers clearly express their purpose and intent, making code <br>self-documenting<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>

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

### qodo-code-review[bot] · 2026-01-15T13:44:59Z
## PR Code Suggestions ✨

<!-- 33ff494 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>PR is missing related API logic</summary>

___

**The PR is incomplete because it only adds the <code>is_read</code> database column via a <br>migration. It lacks the necessary application logic (e.g., in a controller) to <br>actually use this column and fix the "Mark as Read" API bug.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/797/files#diff-945b87bbe71e5d418adac3612c97a0847c92c87125cddcfbdb3f58000de7c88eR1-R31">Modules/Booking/database/migrations/2026_01_15_153914_add_is_read_column_to_limousine_bookings_table.php [1-31]</a>
</summary>



```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */

 ... (clipped 21 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// Migration file only
class AddIsReadColumnToLimousineBookingsTable extends Migration
{
    public function up(): void
    {
        Schema::table('limousine_bookings', function (Blueprint $table) {
            if (!Schema::hasColumn('limousine_bookings', 'is_read')) {
                $table->boolean('is_read')->default(false);
            }
        });
    }
    // ... down method
}

// NOTE: No controller/route logic exists in the PR to toggle the read status.

```



#### After:
```php
// In e.g., LimousineBookingController.php
class LimousineBookingController extends Controller
{
    public function toggleReadStatus(LimousineBooking $booking)
    {
        $booking->update(['is_read' => !$booking->is_read]);

        return $this->apiResponse(200, 'Status updated successfully.');
    }
}

// In e.g., routes/admin.php
Route::put(
    '/limousineBooking/{booking}/toggle-read-status',
    [LimousineBookingController::class, 'toggleReadStatus']
);

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This is a critical observation, as the PR only implements the database migration but completely omits the application logic required to fix the "Mark as Read" API bug mentioned in the ticket.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Optimize migration by checking column existence</summary>

___

**Move the <code>Schema::hasColumn</code> checks in the <code>up()</code> and <code>down()</code> methods outside of the <br><code>Schema::table()</code> closures to prevent inefficient, empty <code>ALTER TABLE</code> queries.**

[Modules/Booking/database/migrations/2026_01_15_153914_add_is_read_column_to_limousine_bookings_table.php [11-30]](https://github.com/mitchdesigns-com/Ecral-be/pull/797/files#diff-945b87bbe71e5d418adac3612c97a0847c92c87125cddcfbdb3f58000de7c88eR11-R30)

```diff
 public function up(): void
 {
-    Schema::table('limousine_bookings', function (Blueprint $table) {
-        if (!Schema::hasColumn('limousine_bookings', 'is_read')) {
+    if (!Schema::hasColumn('limousine_bookings', 'is_read')) {
+        Schema::table('limousine_bookings', function (Blueprint $table) {
             $table->boolean('is_read')->default(false)->after('status');
-        }
-    });
+        });
+    }
 }
 
 /**
  * Reverse the migrations.
  */
 public function down(): void
 {
-    Schema::table('limousine_bookings', function (Blueprint $table) {
-        if (Schema::hasColumn('limousine_bookings', 'is_read')) {
+    if (Schema::hasColumn('limousine_bookings', 'is_read')) {
+        Schema::table('limousine_bookings', function (Blueprint $table) {
             $table->dropColumn('is_read');
-        }
-    });
+        });
+    }
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly points out a performance best practice for Laravel migrations by moving the `Schema::hasColumn` check outside the `Schema::table` closure, which avoids executing potentially empty `ALTER TABLE` statements.


</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
