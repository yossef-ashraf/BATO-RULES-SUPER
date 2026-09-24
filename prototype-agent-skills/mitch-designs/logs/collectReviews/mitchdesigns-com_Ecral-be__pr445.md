# mitchdesigns-com/Ecral-be #445 — feat(booking): add read status tracking for bookings

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/445
- **اتعمل:** 2025-10-13T15:30:01Z · **آخر تحديث:** 2025-10-13T16:03:39Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-13T15:30:29Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/072b6ca9c23229e680958b9359ede1f370427bd1 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td>🟢</td><td><details><summary><strong>No security concerns identified</strong></summary>
No security vulnerabilities detected by AI analysis. Human verification advised for critical code.
</details></td></tr>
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

### qodo-code-review[bot] · 2025-10-13T15:31:37Z
## PR Code Suggestions ✨

<!-- 072b6ca -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Abstract duplicated logic into a trait</summary>

___

**To reduce code duplication and improve maintainability, abstract the shared <br>read-status logic from the <code>RentalBooking</code> and <code>LimousineBooking</code> models into a <br>reusable <code>HasReadStatus</code> trait. This trait should contain the <code>markAsRead</code> and <br><code>markAsUnread</code> methods.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/445/files#diff-671b2c5ab50452a4622adba91774dd5238119de0d51140bb397e857a5f413990R122-R136">Modules/Booking/app/Models/LimousineBooking.php [122-136]</a>
</summary>



```php
    /**
     * Mark booking as read
     */
    public function markAsRead(): void
    {
        $this->update(['is_read' => true]);
    }

    /**
     * Mark booking as unread

 ... (clipped 5 lines)
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/445/files#diff-2a1f2a2e1fe503263765acd055bbd4043a5da1eab7269f755a96c4b00c1afcc9R160-R174">Modules/Booking/app/Models/RentalBooking.php [160-174]</a>
</summary>



```php
    /**
     * Mark booking as read
     */
    public function markAsRead(): void
    {
        $this->update(['is_read' => true]);
    }

    /**
     * Mark booking as unread

 ... (clipped 5 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In LimousineBooking.php
class LimousineBooking extends Model {
    protected $casts = ['is_read' => 'boolean'];
    // ...
    public function markAsRead(): void {
        $this->update(['is_read' => true]);
    }
    public function markAsUnread(): void {
        $this->update(['is_read' => false]);
    }
}

// In RentalBooking.php
class RentalBooking extends Model {
    protected $casts = ['is_read' => 'boolean'];
    // ...
    public function markAsRead(): void {
        $this->update(['is_read' => true]);
    }
    public function markAsUnread(): void {
        $this->update(['is_read' => false]);
    }
}

```



#### After:
```php
// In new trait app/Traits/HasReadStatus.php
trait HasReadStatus {
    public function initializeHasReadStatus() {
        $this->casts['is_read'] = 'boolean';
    }

    public function markAsRead(): void {
        $this->update(['is_read' => true]);
    }

    public function markAsUnread(): void {
        $this->update(['is_read' => false]);
    }
}

// In LimousineBooking.php and RentalBooking.php
class LimousineBooking extends Model {
    use HasReadStatus;
    // ...
}
class RentalBooking extends Model {
    use HasReadStatus;
    // ...
}

```




<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies significant code duplication for the `toggleReadStatus` functionality across models and services, and proposing a trait is an excellent architectural solution for improving maintainability.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Refactor logic for conciseness</summary>

___

**Refactor the <code>toggleReadStatus</code> method to be more concise by using a direct update <br>and a ternary operator for the message, which also removes an unnecessary <br>database call.**

[Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [800-825]](https://github.com/mitchdesigns-com/Ecral-be/pull/445/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R800-R825)

```diff
 public function toggleReadStatus($id): array
 {
     $booking = $this->limousineBookingRepository->findById($id);
 
     if (!$booking) {
         return [
             'data' => null,
             'error' => true,
             'message' => __('Booking::LimousineBooking.not_found')
         ];
     }
 
-    if ($booking->is_read) {
-        $booking->markAsUnread();
-        $message = __('Booking::LimousineBooking.marked_as_unread');
-    } else {
-        $booking->markAsRead();
-        $message = __('Booking::LimousineBooking.marked_as_read');
-    }
+    $booking->update(['is_read' => !$booking->is_read]);
+
+    $message = $booking->is_read
+        ? __('Booking::LimousineBooking.marked_as_read')
+        : __('Booking::LimousineBooking.marked_as_unread');
 
     return [
-        'data' => $booking->fresh(),
+        'data' => $booking,
         'error' => false,
         'message' => $message
     ];
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 5</summary>

__

Why: The suggestion correctly refactors the `if/else` block into a more concise form and improves performance by removing an unnecessary database query (`fresh()`).

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
