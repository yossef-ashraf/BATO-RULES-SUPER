# mitchdesigns-com/orderbase-core #1973 — Consolidate authentication models

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/1973
- **اتعمل:** 2026-03-08T12:44:28Z · **آخر تحديث:** 2026-03-25T08:48:16Z
- **الكومنتات:** 1 ملخّص مراجعة، 4 على الكود، 1 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-03-10T09:17:10Z

## كومنتات على الكود

### `app/Models/User.php`:1 — nadermohamed1998 · 2026-03-10T09:13:57Z
**nadermohamed1998:** @yossef-ashraf-MD 
What are "account_type", "accept_marketing" & "otp_verified_at" needed for?
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/1973#discussion_r2910371255</sub>

### `database/migrations/2026_03_08_150311_add_columns_to_otp_table.php`:12 — nadermohamed1998 · 2026-03-10T09:14:51Z
```diff
@@ -0,0 +1,31 @@
+<?php
+
+use Illuminate\Database\Migrations\Migration;
+use Illuminate\Database\Schema\Blueprint;
+use Illuminate\Support\Facades\Schema;
+
+return new class extends Migration {
+    public function up(): void
+    {
+        Schema::table('otp', function (Blueprint $table) {
+            if (!Schema::hasColumn('otp', 'expires_at')) {
+                $table->timestamp('expires_at')->nullable();
```
**nadermohamed1998:** The current implementation in Titan uses the created_at column to checkout if it's expired or not, so no need for this new column
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/1973#discussion_r2910375483</sub>

### `app/Models/RegisterOTP.php`:15 — nadermohamed1998 · 2026-03-10T09:16:19Z
```diff
@@ -3,15 +3,42 @@
 namespace App\Models;
 
 use Illuminate\Database\Eloquent\Model;
+use Illuminate\Database\Eloquent\Relations\BelongsTo;
 
 class RegisterOTP extends Model
 {
     protected $table = 'otp';
-    protected $fillable =[
+
+    protected $fillable = [
         'user_id',
         'otp',
+        'expires_at',
```
**nadermohamed1998:** @yossef-ashraf-MD No need for the expires_at column
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/1973#discussion_r2910382512</sub>

### `app/Models/RegisterOTP.php`:28 — nadermohamed1998 · 2026-03-10T09:17:05Z
```diff
@@ -3,15 +3,42 @@
 namespace App\Models;
 
 use Illuminate\Database\Eloquent\Model;
+use Illuminate\Database\Eloquent\Relations\BelongsTo;
 
 class RegisterOTP extends Model
 {
     protected $table = 'otp';
-    protected $fillable =[
+
+    protected $fillable = [
         'user_id',
         'otp',
+        'expires_at',
+        'is_verified',
+        'attempts',
+    ];
+
+    protected $casts = [
+        'expires_at' => 'datetime',
+        'is_verified' => 'boolean',
     ];
-    public function user(){
+
+    public function user(): BelongsTo
+    {
         return $this->belongsTo(User::class);
     }
+
+    public function isExpired(): bool
```
**nadermohamed1998:** @yossef-ashraf-MD This function can use the created_at column instead of the new expired_at column
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/1973#discussion_r2910386379</sub>

## كومنتات المحادثة

### yossef-ashraf-MD · 2026-03-16T14:17:32Z
@nadermohamed1998 All your comments have been fixed. You can review now.
