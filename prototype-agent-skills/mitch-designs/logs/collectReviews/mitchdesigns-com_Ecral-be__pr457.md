# mitchdesigns-com/Ecral-be #457 — refactor(booking): simplify read status handling in booking services

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/457
- **اتعمل:** 2025-10-14T13:43:13Z · **آخر تحديث:** 2025-10-14T13:48:54Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-14T13:43:38Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/5b5d1b78a8a379bdb45da3e089c82b99526ce2be -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=2>⚪</td>
<td><details><summary><strong>Inconsistent state/message
</strong></summary><br>

<b>Description:</b> The service always updates is_read to true but returns a message indicating <br>"marked_as_unread", which can mislead clients or users and cause logic inconsistencies <br>that may be exploited (e.g., relying clients assume unread state while data is read).<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/457/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R927-R932'>LimousineBookingService.php [927-932]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
    $booking->update(['is_read' => true]);
    $message = __('Booking::LimousineBooking.marked_as_unread');
return [
    'data' => $booking->fresh(),
    'error' => false,
    'message' => $message
```

</details></details></td></tr>
<tr><td><details><summary><strong>Inconsistent state/message
</strong></summary><br>

<b>Description:</b> The service always updates is_read to true while returning "marked_as_unread", creating <br>state/message inconsistency that could mislead clients or automation depending on response <br>messages.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/457/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R859-R864'>RentalBookingService.php [859-864]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
    $booking->update(['is_read' => true]);
    $message = __('Booking::Rental.marked_as_unread');

return [
    'data' => $booking->fresh(),
    'error' => false,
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

### qodo-code-review[bot] · 2025-10-14T13:44:50Z
## PR Code Suggestions ✨

<!-- 5b5d1b7 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Fix contradictory user-facing message</summary>

___

**Correct the user-facing message to 'marked as read' to align with the code's <br>action of setting <code>is_read</code> to <code>true</code>.**

[Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [927-928]](https://github.com/mitchdesigns-com/Ecral-be/pull/457/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R927-R928)

```diff
 $booking->update(['is_read' => true]);
-$message = __('Booking::LimousineBooking.marked_as_unread');
+$message = __('Booking::LimousineBooking.marked_as_read');
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies a bug where the user-facing message contradicts the action performed, which would cause user confusion.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
