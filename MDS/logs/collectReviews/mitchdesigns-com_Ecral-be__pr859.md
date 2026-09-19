# mitchdesigns-com/Ecral-be #859 — feat: Add promo code fields to limousine bookings and implement LimousineBookingService for managing booking operations.

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/859
- **اتعمل:** 2026-02-01T10:38:35Z · **آخر تحديث:** 2026-02-01T10:54:00Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-02-01T10:39:03Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/aafb78e8964001464fc2962413022d1a88b263b5 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td>🟢</td><td><details><summary><strong>No security concerns identified</strong></summary>
No security vulnerabilities detected by AI analysis. Human verification advised for critical code.
</details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>🟡</td>
<td>
<details>
<summary>🎫 <a href=https://github.com/mitchdesigns-com/Ecral-be/issues/837>#837</a></summary>
<table width='100%'><tbody>
<tr><td rowspan=1>🟢</td>
<td>Response should include discount value.
</td></tr>
<tr><td rowspan=2>🔴</td>
<td>Response should include discount type.
</td></tr>
<tr><td>Response should include the applied promo code (identifier/code).
</td></tr>
<tr><td rowspan=2>⚪</td>
<td>Calculation/checkout response must explicitly include promo code discount details when a <br>promo code is applied.<br></td></tr>
<tr><td>Discount data should be clearly returned in the response payload for frontend consumption <br>to avoid inconsistency with totals.<br></td></tr>
</tbody></table>
</details>
</td></tr>
<tr><td colspan='2'><strong>Codebase Duplication Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>Codebase context is not defined </strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/core-abilities/rag_context_enrichment/'>guide</a> to enable codebase context checks.

</details></td></tr>
<tr><td colspan='2'><strong>Custom Compliance</strong></td></tr>
<tr><td rowspan=4>🟢</td><td>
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
<tr><td rowspan=2>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/859/files#diff-dd43c846e47d660f5c1f74cf60f8dccd8720cc3d7ee589134276406de86daf6cR257-R593'><strong>Missing audit logging</strong></a>: The PR adds persistence of promo code fields during booking create/update without any <br>explicit audit log entries indicating who changed what and whether it succeeded.<br>
<details open><summary>Referred Code</summary>

```php
$bookingData['earned_points'] = 0;
$bookingData['wallet_discount'] = $calculatedData['wallet_discount'] ?? 0;
$bookingData['promo_code_id'] = $calculatedData['promo_code_id'] ?? null;
$bookingData['promo_code_discount'] = $calculatedData['promo_code_discount'] ?? 0;
$bookingData['subtotal'] = $calculatedData['subtotal'];
$bookingData['extras_fees'] = $calculatedData['extra_amount'];
$bookingData['total_amount'] = $calculatedData['total_amount'];
$bookingData['paid_amount'] = $paymentAndNotes['paid_amount'] ?? 0;

$booking = $this->limousineBookingRepository->create($bookingData);
$booking->update([
    'booking_number' => 'LB-' . str_pad($booking->id, 6, '0', STR_PAD_LEFT)
]);

ActivityLogService::log('Booking Activity', 'limousine_booking_created', "Started limousine booking #{$booking->booking_number}", $booking->customer, $booking, [
    'booking_number' => $booking->booking_number,
    'total_amount' => $booking->total_amount,
    'trip_type' => $serviceData['trip_type'] ?? null,
    'pickup_date' => $serviceData['first_trip']['pickup_date'],
    'pickup_time' => $serviceData['first_trip']['pickup_time'],
]);


 ... (clipped 316 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/859/files#diff-9ce7347d37d2894c7f9f17986ac5961de60d5aad792e6c2cc68c391f438a9211R13-R16'><strong>Promo code integrity</strong></a>: The PR stores <code>promo_code_id</code> but the migration does not enforce referential integrity <br>(e.g., foreign key/constraint) and the service accepts <code>promo_code_id</code> from <code>$calculatedData</code> <br>without visible validation, requiring verification that only valid promo codes can be <br>persisted.<br>
<details open><summary>Referred Code</summary>

```php
Schema::table('limousine_bookings', function (Blueprint $table) {
    $table->unsignedBigInteger('promo_code_id')->nullable();
    $table->decimal('promo_code_discount', 10, 2)->default(0);
});
```

</details>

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

### qodo-code-review[bot] · 2026-02-01T10:40:05Z
## PR Code Suggestions ✨

<!-- aafb78e -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Ensure new fields appear in API response</summary>

___

**The PR adds promo code fields to the database but neglects to include them in <br>the API response. The model's API resource or transformer should be updated to <br>expose the new <code>promo_code_id</code> and <code>promo_code_discount</code> fields.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/859/files#diff-dd43c846e47d660f5c1f74cf60f8dccd8720cc3d7ee589134276406de86daf6cR259-R260">Modules/Booking/app/Http/Services/Site/LimousineBookingService.php [259-260]</a>
</summary>



```php
            $bookingData['promo_code_id'] = $calculatedData['promo_code_id'] ?? null;
            $bookingData['promo_code_discount'] = $calculatedData['promo_code_discount'] ?? 0;
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/859/files#diff-dd43c846e47d660f5c1f74cf60f8dccd8720cc3d7ee589134276406de86daf6cR591-R592">Modules/Booking/app/Http/Services/Site/LimousineBookingService.php [591-592]</a>
</summary>



```php
                'promo_code_id' => $calculatedData['promo_code_id'] ?? null,
                'promo_code_discount' => $calculatedData['promo_code_discount'] ?? 0
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In a hypothetical LimousineBookingTransformer.php (missing from PR)
class LimousineBookingTransformer extends TransformerAbstract
{
    public function transform(LimousineBooking $booking)
    {
        return [
            'id' => $booking->id,
            'subtotal' => $booking->subtotal,
            'total_amount' => $booking->total_amount,
            'wallet_discount' => $booking->wallet_discount,
            // ... other fields
            // promo_code_id and promo_code_discount are missing from the response
        ];
    }
}

```



#### After:
```php
// In a hypothetical LimousineBookingTransformer.php (missing from PR)
class LimousineBookingTransformer extends TransformerAbstract
{
    public function transform(LimousineBooking $booking)
    {
        return [
            'id' => $booking->id,
            'subtotal' => $booking->subtotal,
            'total_amount' => $booking->total_amount,
            'wallet_discount' => $booking->wallet_discount,
            'promo_code_id' => $booking->promo_code_id,
            'promo_code_discount' => (float) $booking->promo_code_discount,
            // ... other fields
        ];
    }
}

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This suggestion correctly identifies a critical omission; the PR saves the promo code data but likely fails to serialize it in the API response, which was the core issue reported in the ticket.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=2>Possible issue</td>
<td>



<details><summary>Wrap update in DB transaction</summary>

___

**Wrap the logic inside the <code>update</code> method in a database transaction to ensure all <br>database operations are atomic. This prevents data inconsistency if an error <br>occurs during the update process.**

[Modules/Booking/app/Http/Services/Site/LimousineBookingService.php [479-482]](https://github.com/mitchdesigns-com/Ecral-be/pull/859/files#diff-dd43c846e47d660f5c1f74cf60f8dccd8720cc3d7ee589134276406de86daf6cR479-R482)

```diff
 public function update($id, $request)
 {
     try {
+        DB::beginTransaction();
         $booking = $this->limousineBookingRepository->findById($id);
+        ...
+        $this->limousineBookingRepository->update($id, $updateData);
+        DB::commit();
+        return [
+            'data' => $updatedBooking,
+            'error' => false,
+            'message' => __('Booking::LimousineBooking.updated')
+        ];
+    } catch (Exception $e) {
+        DB::rollBack();
+        throw $e;
+    }
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This suggestion correctly points out that the `update` method performs multiple database operations without a transaction, which could lead to data inconsistency on failure. Wrapping the logic in a transaction is a critical improvement for data integrity.


</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Enforce data integrity with foreign key</summary>

___

**Add a foreign key constraint to the <code>promo_code_id</code> column to enforce referential <br>integrity with the <code>promo_codes</code> table. Update the <code>down()</code> method to drop the <br>foreign key for a clean rollback.**

[Modules/Booking/database/migrations/2026_02_01_120905_add_promo_code_fields_to_limousine_bookings_table.php [11-27]](https://github.com/mitchdesigns-com/Ecral-be/pull/859/files#diff-9ce7347d37d2894c7f9f17986ac5961de60d5aad792e6c2cc68c391f438a9211R11-R27)

```diff
 public function up(): void
 {
     Schema::table('limousine_bookings', function (Blueprint $table) {
-        $table->unsignedBigInteger('promo_code_id')->nullable();
+        $table->foreignId('promo_code_id')->nullable()->constrained('promo_codes')->nullOnDelete();
         $table->decimal('promo_code_discount', 10, 2)->default(0);
     });
 }
 
 /**
  * Reverse the migrations.
  */
 public function down(): void
 {
     Schema::table('limousine_bookings', function (Blueprint $table) {
+        $table->dropForeign(['promo_code_id']);
         $table->dropColumn(['promo_code_id', 'promo_code_discount']);
     });
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a potential data integrity issue by adding a foreign key constraint to `promo_code_id`. It provides a complete solution by also updating the `down()` method for a clean migration rollback, which is a crucial best practice.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
