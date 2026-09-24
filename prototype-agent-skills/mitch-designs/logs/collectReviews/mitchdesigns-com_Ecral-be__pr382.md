# mitchdesigns-com/Ecral-be #382 — feat(booking): add status field to booking trips and support cancella…

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/382
- **اتعمل:** 2025-10-02T13:37:39Z · **آخر تحديث:** 2025-10-02T13:43:00Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-02T13:38:12Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/f6e444d8dc685e6fdb173d6293968ff0c37a8595 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details><summary><strong>Schema design rigidity
</strong></summary><br>

<b>Description:</b> Using enum for status values in the database can hinder future extensibility and <br>migrations; consider a check constraint or a dedicated lookup table to avoid data lock-in <br>and ease adding new statuses.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/382/files#diff-2d29b7516850a4eee1d3c4605ba75052756ab8e1777f963c69eb3fa91797e442R17-R17'>2025_08_14_134623_create_rental_booking_trips_table.php [17-17]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$table->enum('status', ['pending', 'on-progress', 'completed','cancelled']);
$table->foreignId('rental_booking_id')->constrained('rental_bookings');
```

</details></details></td></tr>
<tr><td><details><summary><strong>Inconsistent state transitions
</strong></summary><br>

<b>Description:</b> Mass-updating trip status to a literal string 'cancelled' without validation against <br>allowed states may allow inconsistent state transitions if called from unintended <br>contexts.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/382/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R439-R441'>RentalBookingService.php [439-441]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
   $booking->trips->each(function ($trip) {
    $trip->update(['status' => 'cancelled']);
});
```

</details></details></td></tr>
<tr><td><details><summary><strong>Inconsistent state transitions
</strong></summary><br>

<b>Description:</b> Updating related trips to 'cancelled' via a hard-coded string without verifying current <br>state or authorization could allow improper transitions if this method is reused <br>elsewhere.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/382/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R509-R511'>LimousineBookingService.php [509-511]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$booking->trips->each(function ($trip) {
    $trip->update(['status' => 'cancelled']);
});
```

</details></details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary>🎫 <strong>No ticket provided </summary></strong>


- [ ] Create ticket/issue <!-- /create_ticket --create_ticket=true -->

</details></td></tr>
<tr><td colspan='2'><strong>Codebase Duplication Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>Codebase context is not defined </strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/core-abilities/rag_context_enrichment/'>guide</a> to enable codebase context checks.

</details></td></tr>
<tr><td colspan='2'><strong>Custom Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>No custom compliance provided</strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/'>guide</a> to enable custom compliance check.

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

### qodo-code-review[bot] · 2025-10-02T13:39:14Z
## PR Code Suggestions ✨

<!-- f6e444d -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Use model events for cancellation</summary>

___

**Centralize trip cancellation logic using Eloquent model events to avoid code <br>duplication across services. This also improves performance by enabling a single <br>mass-update query, preventing potential N+1 issues.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/382/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R509-R511">Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [509-511]</a>
</summary>



```php
            $booking->trips->each(function ($trip) {
                $trip->update(['status' => 'cancelled']);
            });
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/382/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R439-R441">Modules/Booking/app/Http/Services/Admin/RentalBookingService.php [439-441]</a>
</summary>



```php
               $booking->trips->each(function ($trip) {
                $trip->update(['status' => 'cancelled']);
            });
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In LimousineBookingService.php
class LimousineBookingService {
    public function cancelBooking(...) {
        // ...
        $booking = $this->limousineBookingRepository->update($id, $updateData);

        $booking->trips->each(function ($trip) {
            $trip->update(['status' => 'cancelled']);
        });

        DB::commit();
        // ...
    }
}

// In RentalBookingService.php
// ... similar duplicated logic

```



#### After:
```php
// In a Booking base model or relevant models (e.g., RentalBooking)
class RentalBooking extends Model
{
    protected static function booted()
    {
        static::updating(function ($booking) {
            if ($booking->isDirty('status') && $booking->status === 'cancelled') {
                $booking->trips()->update(['status' => 'cancelled']);
            }
        });
    }
    // ...
}

// Services no longer need the trip cancellation logic
class LimousineBookingService {
    public function cancelBooking(...) {
        // ...
        $this->limousineBookingRepository->update($id, $updateData);
        // The model event handles trip cancellation automatically.
        DB::commit();
        // ...
    }
}

```




<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies duplicated logic and a potential N+1 performance issue, proposing a superior architectural solution using model events for better maintainability and efficiency.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Prevent N+1 query on trip update</summary>

___

**To prevent an N+1 query problem, replace the loop that updates each trip <br>individually with a single mass-update query on the <code>trips</code> relationship.**

[Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [509-511]](https://github.com/mitchdesigns-com/Ecral-be/pull/382/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R509-R511)

```diff
-$booking->trips->each(function ($trip) {
-    $trip->update(['status' => 'cancelled']);
-});
+$booking->trips()->update(['status' => 'cancelled']);
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly identifies an N+1 query problem and provides a more performant solution by using a single mass-update query instead of multiple individual updates.


</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
