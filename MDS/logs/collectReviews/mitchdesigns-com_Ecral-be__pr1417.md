# mitchdesigns-com/Ecral-be #1417 — Fix cancelled booking templates and remove duplicate documents

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/1417
- **اتعمل:** 2026-09-01T10:04:22Z · **آخر تحديث:** 2026-09-01T10:51:10Z
- **الكومنتات:** 0 ملخّص مراجعة، 2 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات على الكود

### `Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php`:14 — qodo-code-review[bot] · 2026-09-01T10:07:08Z
```diff
@@ -0,0 +1,45 @@
+<?php
+
+use Illuminate\Database\Migrations\Migration;
+use Illuminate\Database\Schema\Blueprint;
+use Illuminate\Support\Facades\DB;
+use Illuminate\Support\Facades\Schema;
+
+return new class extends Migration
+{
+    public function up(): void
+    {
+        $this->removeExistingDuplicates();
+        Schema::table('documents', function (Blueprint $table) {
+            $table->unique(['user_id', 'name'], 'documents_user_id_name_unique');
```
**qodo-code-review[bot]:** <img src="https://img.shields.io/badge/Review_recommended-634FD1?style=flat-square" height="20px" alt="Remediation recommended">

1\. Accepted documents violate constraint <code>🐞 Bug</code> <code>≡ Correctness</code>

<pre>
The new <b><i>(user_id, name)</i></b> constraint rejects duplicate-name documents even though customer and
profile request validation currently accepts them, causing otherwise-valid create or update
operations to fail with a database error. This also affects updates that submit a new document
without an ID when that customer already has a document with the same name.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
## Issue description
The new database uniqueness invariant is not enforced by request validation or reconciled by document-writing services. Duplicate names within a payload, or a new document whose name already exists for the customer, now cause a database exception instead of a validation response or deterministic update.

## Issue Context
Customer creation inserts every supplied document, customer update creates documents without IDs, and profile update matches only by document ID. Preserve the unique index as a final safeguard while handling conflicts before insertion.

## Fix Focus Areas
- Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php[13-15]
- Modules/Users/app/Http/Requests/Customer/Admin/CustomerCreateRequest.php[35-39]
- Modules/Users/app/Http/Requests/Customer/Admin/CustomerUpdateRequest.php[31-36]
- Modules/Authentications/app/Http/Requests/UpdateProfileRequest.php[32-37]
- Modules/Users/app/Http/Services/Admin/CustomerService.php[173-198]
- Modules/Authentications/app/Http/Services/Site/AuthenticationService.php[379-389]
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1417#discussion_r3903022899</sub>

### `Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php`:41 — qodo-code-review[bot] · 2026-09-01T10:07:08Z
```diff
@@ -0,0 +1,45 @@
+<?php
+
+use Illuminate\Database\Migrations\Migration;
+use Illuminate\Database\Schema\Blueprint;
+use Illuminate\Support\Facades\DB;
+use Illuminate\Support\Facades\Schema;
+
+return new class extends Migration
+{
+    public function up(): void
+    {
+        $this->removeExistingDuplicates();
+        Schema::table('documents', function (Blueprint $table) {
+            $table->unique(['user_id', 'name'], 'documents_user_id_name_unique');
+        });
+    }
+
+    public function down(): void
+    {
+        Schema::table('documents', function (Blueprint $table) {
+            $table->dropUnique('documents_user_id_name_unique');
+        });
+    }
+
+    private function removeExistingDuplicates(): void
+    {
+        $duplicateGroups = DB::table('documents')
+            ->select('user_id', 'name')
+            ->groupBy('user_id', 'name')
+            ->havingRaw('COUNT(*) > 1')
+            ->get();
+        foreach ($duplicateGroups as $group) {
+            $rows = DB::table('documents')
+                ->where('user_id', $group->user_id)
+                ->where('name', $group->name)
+                ->orderByRaw('media_id IS NULL')
+                ->orderByDesc('id')
+                ->pluck('id');
+            $idsToDelete = $rows->slice(1)->all();
+            if (!empty($idsToDelete)) {
+                DB::table('documents')->whereIn('id', $idsToDelete)->delete();
```
**qodo-code-review[bot]:** <img src="https://img.shields.io/badge/Review_recommended-634FD1?style=flat-square" height="20px" alt="Remediation recommended">

2\. Dedupe strands uploaded media <code>🐞 Bug</code> <code>☼ Reliability</code>

<pre>
The migration directly deletes duplicate document rows but does not clean up distinct media records
referenced only by those rows. Such media retain their database records and stored files after the
associated customer document is removed, leaking storage on installations containing duplicate names
with different uploads.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
## Issue description
Deleting duplicate document rows directly can leave their uploaded media records and files unreferenced. The foreign key cascades from media to documents, not from documents to media.

## Issue Context
Existing request and service paths allowed multiple same-name documents with separate media IDs, so affected production groups are not guaranteed to share one media record. Cleanup must avoid deleting media still referenced by the retained document or another entity.

## Fix Focus Areas
- Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php[33-42]
- Modules/Users/database/migrations/2025_11_11_123934_add_media_id_column_to_documents_table.php[14-16]
- Modules/Media/app/Http/Services/Admin/MediaService.php[71-103]
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1417#discussion_r3903022909</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-09-01T10:05:13Z
<h3>PR Summary by Qodo</h3>

Deduplicate customer documents and prevent duplicate creation

<code>🐞 Bug fix</code> <code>✨ Enhancement</code> <code>🕐 10-20 Minutes</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<details>
<summary>AI Description</summary>

<dl>
<dd>
<br/>

><pre>
>• Prevent booking customer resolution from creating documents twice.
>• Preserve the newest media-backed record while removing existing duplicates.
>• Enforce one document name per customer at the database level.
></pre>

</dd>
</dl>

</details>

<details>
<summary>Diagram</summary>

<dl>
<dd>

<br/>

```mermaid
graph TD
  BS["Booking Services"] -->|resolves guest| RA["Customer Resolver"] -->|delegates creation| CS["Customer Service"] -->|writes once| DB[("Documents")]
  DM["Dedupe Migration"] -->|cleans and constrains| DB
```

</dd>
</dl>

</details>




<details>
<summary>High-Level Assessment</summary>

<dl>
<dd>

<br/>

>The following are alternative approaches to this PR:

<details>
<summary><b>1. Service-level upsert</b></summary>

<dl>
<dd>

- ➕ Gracefully handles repeated document submissions without constraint errors.
- ➕ Can explicitly define how an existing document should be refreshed.
- ➖ Does not remove historical duplicates without a separate migration.
- ➖ Still needs a database constraint to prevent concurrent duplicate inserts.
- ➖ May overwrite distinct documents that intentionally share a name.

</dd>
</dl>

</details>

>**Recommendation:** Keep the PR’s layered approach: centralizing creation in CustomerService removes the immediate double write, while the migration repairs historical data and enforces the invariant against future races. A service-level upsert should only be added if repeated submissions are expected to replace existing same-name documents.

</dd>
</dl>

</details>

<details>
<summary> Files changed (2) <code> +45 / -3 </code> </summary>

<dl>
<dd>

<br/>

<details>
<summary>Bug fix (2) <code> +45 / -3 </code></summary>

<dl>
<dd>

<details>
<summary>ResolveCustomerAction.php<code>Remove duplicate document insertion during customer resolution</code> <code>+0/-3</code></summary>

<br/>

>Remove duplicate document insertion during customer resolution
>
><pre>
>• Stops ResolveCustomerAction from inserting documents after CustomerService has already created them. This leaves customer and document persistence under the service’s existing transaction.
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/1417/files#diff-924691ca8edce9a55d36483e96960a21c03012327e8ca6729e37d207ddc6903f'>Modules/Booking/app/Classes/Actions/ResolveCustomerAction.php</a>

</details>

<details>
<summary>2026_09_01_000000_dedupe_and_unique_customer_documents.php<code>Clean and constrain duplicate customer documents</code> <code>+45/-0</code></summary>

<br/>

>Clean and constrain duplicate customer documents
>
><pre>
>• Removes duplicate user-and-name groups, retaining the newest record with media when available. Adds a composite unique constraint on user_id and name, with rollback support for the index.
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/1417/files#diff-f92d850c3b79fad6f6d02a6177d828cbe3a0ed2259aa98e303842f0a3141a2d4'>Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php</a>

</details>

</dd>
</dl>

</details>

</dd>
</dl>

</details>

### qodo-code-review[bot] · 2026-09-01T10:07:07Z
<h3>Code Review by Qodo</h3>

<code>🐞 Bugs (2)</code>  <code>📘 Rule violations (0)</code>  <code>📜 Skill insights (0)</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<br/>

<img src="https://img.shields.io/badge/Review_recommended-634FD1?style=flat-square" height="20px" alt="Remediation recommended">

<details>
<summary>  1.  Accepted documents violate constraint <code>🐞 Bug</code> <code>≡ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>The new <b><i>(user_id, name)</i></b> constraint rejects duplicate-name documents even though customer and
>profile request validation currently accepts them, causing otherwise-valid create or update
>operations to fail with a database error. This also affects updates that submit a new document
>without an ID when that customer already has a document with the same name.
></pre>
></details>

> <details>
><summary>Code</summary>
><br/>
>
><code>[Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php[R13-14]](https://github.com/mitchdesigns-com/Ecral-be/pull/1417/files#diff-f92d850c3b79fad6f6d02a6177d828cbe3a0ed2259aa98e303842f0a3141a2d4R13-R14)</code>
>
>```diff
>+        Schema::table('documents', function (Blueprint $table) {
>+            $table->unique(['user_id', 'name'], 'documents_user_id_name_unique');
>```
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
>The unique index conflicts with currently accepted write paths: request rules do not require
>document names to be distinct or unique per customer, while the services insert each supplied
>document or match updates only by ID. CustomerService catches the resulting exception and rolls back
>the operation.
></pre>
>
> <code>[Modules/Users/app/Http/Requests/Customer/Admin/CustomerCreateRequest.php[35-39]](https://github.com/mitchdesigns-com/Ecral-be/blob/40c9098f6c40822e2a0550df51cf68e0e007c0b2/Modules/Users/app/Http/Requests/Customer/Admin/CustomerCreateRequest.php/#L35-L39)</code>
> <code>[Modules/Users/app/Http/Requests/Customer/Admin/CustomerUpdateRequest.php[31-36]](https://github.com/mitchdesigns-com/Ecral-be/blob/40c9098f6c40822e2a0550df51cf68e0e007c0b2/Modules/Users/app/Http/Requests/Customer/Admin/CustomerUpdateRequest.php/#L31-L36)</code>
> <code>[Modules/Users/app/Http/Services/Admin/CustomerService.php[121-151]](https://github.com/mitchdesigns-com/Ecral-be/blob/40c9098f6c40822e2a0550df51cf68e0e007c0b2/Modules/Users/app/Http/Services/Admin/CustomerService.php/#L121-L151)</code>
> <code>[Modules/Users/app/Http/Services/Admin/CustomerService.php[173-218]](https://github.com/mitchdesigns-com/Ecral-be/blob/40c9098f6c40822e2a0550df51cf68e0e007c0b2/Modules/Users/app/Http/Services/Admin/CustomerService.php/#L173-L218)</code>
> <code>[Modules/Authentications/app/Http/Services/Site/AuthenticationService.php[379-389]](https://github.com/mitchdesigns-com/Ecral-be/blob/40c9098f6c40822e2a0550df51cf68e0e007c0b2/Modules/Authentications/app/Http/Services/Site/AuthenticationService.php/#L379-L389)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>The new database uniqueness invariant is not enforced by request validation or reconciled by document-writing services. Duplicate names within a payload, or a new document whose name already exists for the customer, now cause a database exception instead of a validation response or deterministic update.
>
>## Issue Context
>Customer creation inserts every supplied document, customer update creates documents without IDs, and profile update matches only by document ID. Preserve the unique index as a final safeguard while handling conflicts before insertion.
>
>## Fix Focus Areas
>- Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php[13-15]
>- Modules/Users/app/Http/Requests/Customer/Admin/CustomerCreateRequest.php[35-39]
>- Modules/Users/app/Http/Requests/Customer/Admin/CustomerUpdateRequest.php[31-36]
>- Modules/Authentications/app/Http/Requests/UpdateProfileRequest.php[32-37]
>- Modules/Users/app/Http/Services/Admin/CustomerService.php[173-198]
>- Modules/Authentications/app/Http/Services/Site/AuthenticationService.php[379-389]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  2.  Dedupe strands uploaded media <code>🐞 Bug</code> <code>☼ Reliability</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>The migration directly deletes duplicate document rows but does not clean up distinct media records
>referenced only by those rows. Such media retain their database records and stored files after the
>associated customer document is removed, leaking storage on installations containing duplicate names
>with different uploads.
></pre>
></details>

> <details>
><summary>Code</summary>
><br/>
>
><code>[Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php[R39-41]](https://github.com/mitchdesigns-com/Ecral-be/pull/1417/files#diff-f92d850c3b79fad6f6d02a6177d828cbe3a0ed2259aa98e303842f0a3141a2d4R39-R41)</code>
>
>```diff
>+            $idsToDelete = $rows->slice(1)->all();
>+            if (!empty($idsToDelete)) {
>+                DB::table('documents')->whereIn('id', $idsToDelete)->delete();
>```
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
>Documents reference media through a nullable foreign key whose cascade operates only when media is
>deleted. Existing customer creation accepts multiple documents and assigns each supplied image ID
>independently, while MediaService persists a database record and physical path for every upload;
>deleting those document rows therefore leaves uniquely referenced media behind.
></pre>
>
> <code>[Modules/Users/database/migrations/2025_11_11_123934_add_media_id_column_to_documents_table.php[14-16]](https://github.com/mitchdesigns-com/Ecral-be/blob/40c9098f6c40822e2a0550df51cf68e0e007c0b2/Modules/Users/database/migrations/2025_11_11_123934_add_media_id_column_to_documents_table.php/#L14-L16)</code>
> <code>[Modules/Users/app/Http/Services/Admin/CustomerService.php[121-131]](https://github.com/mitchdesigns-com/Ecral-be/blob/40c9098f6c40822e2a0550df51cf68e0e007c0b2/Modules/Users/app/Http/Services/Admin/CustomerService.php/#L121-L131)</code>
> <code>[Modules/Media/app/Http/Services/Admin/MediaService.php[76-96]](https://github.com/mitchdesigns-com/Ecral-be/blob/40c9098f6c40822e2a0550df51cf68e0e007c0b2/Modules/Media/app/Http/Services/Admin/MediaService.php/#L76-L96)</code>
> <code>[Modules/Media/app/Models/Media.php[10-21]](https://github.com/mitchdesigns-com/Ecral-be/blob/40c9098f6c40822e2a0550df51cf68e0e007c0b2/Modules/Media/app/Models/Media.php/#L10-L21)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>Deleting duplicate document rows directly can leave their uploaded media records and files unreferenced. The foreign key cascades from media to documents, not from documents to media.
>
>## Issue Context
>Existing request and service paths allowed multiple same-name documents with separate media IDs, so affected production groups are not guaranteed to share one media record. Cleanup must avoid deleting media still referenced by the retained document or another entity.
>
>## Fix Focus Areas
>- Modules/Users/database/migrations/2026_09_01_000000_dedupe_and_unique_customer_documents.php[33-42]
>- Modules/Users/database/migrations/2025_11_11_123934_add_media_id_column_to_documents_table.php[14-16]
>- Modules/Media/app/Http/Services/Admin/MediaService.php[71-103]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>



<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<!-- qodo-context:start -->
<details><summary><strong>Context sources</strong></summary>

<div>Review mode: <code>⚖️ Balanced</code>: This changes runtime booking behavior and introduces a data-cleanup migration with a uniqueness constraint, creating meaningful correctness and migration-risk concerns despite the small diff.</div>
<!-- qodo-context:end -->
</details>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">



<!-- qodo-daily-tip:start -->

<details>
<summary><strong>Tip of the day</strong></summary>

<br/>

<pre>💡 Did you know, you can describe a rule in plain language on the Rules page and Qodo drafts it for you</pre>

<a href="https://docs.qodo.ai/tips-and-tricks">More tips ↗</a> | <a href="https://app.qodo.ai/configurations?tab=display-preferences">Customize Qodo ↗</a> | <a href="https://docs.qodo.ai">Qodo docs ↗</a>

</details>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">
<!-- qodo-daily-tip:end -->


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/40c9098f6c40822e2a0550df51cf68e0e007c0b2 -->

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>
