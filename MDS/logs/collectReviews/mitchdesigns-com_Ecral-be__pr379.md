# mitchdesigns-com/Ecral-be #379 — feat(booking): add location and option fields to booking extras

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/379
- **اتعمل:** 2025-10-02T11:24:44Z · **آخر تحديث:** 2025-10-02T11:27:48Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-02T11:25:02Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/ca8ac8c2bdae83ecd599c892e68bfddc10d3a153 -->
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

### qodo-code-review[bot] · 2025-10-02T11:25:57Z
## PR Code Suggestions ✨

<!-- ca8ac8c -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Add null-coalescing for safer defaults</summary>

___

**Add null-coalescing operators to new booking properties to provide safe default <br>values and prevent potential errors if the properties are null.**

[Modules/Booking/app/Http/Services/Admin/RentalBookingService.php [519-528]](https://github.com/mitchdesigns-com/Ecral-be/pull/379/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R519-R528)

```diff
-'pickup_office_id' => $booking->pickup_office_id,
-'pickup_airport_id' => $booking->pickup_airport_id,
-'pickup_city_id' => $booking->pickup_city_id,
-'pickup_area_id' => $booking->pickup_area_id,
-'dropoff_office_id' => $booking->dropoff_office_id,
-'dropoff_airport_id' => $booking->dropoff_airport_id,
-'dropoff_city_id' => $booking->dropoff_city_id,
-'dropoff_area_id' => $booking->dropoff_area_id,
-'mileage_option' => $booking->mileage_option,
-'insurance_option' => $booking->insurance_option,
+'pickup_office_id' => $booking->pickup_office_id ?? null,
+'pickup_airport_id' => $booking->pickup_airport_id ?? null,
+'pickup_city_id' => $booking->pickup_city_id ?? null,
+'pickup_area_id' => $booking->pickup_area_id ?? null,
+'dropoff_office_id' => $booking->dropoff_office_id ?? null,
+'dropoff_airport_id' => $booking->dropoff_airport_id ?? null,
+'dropoff_city_id' => $booking->dropoff_city_id ?? null,
+'dropoff_area_id' => $booking->dropoff_area_id ?? null,
+'mileage_option' => $booking->mileage_option ?? '',
+'insurance_option' => $booking->insurance_option ?? '',
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly identifies that new properties on the `$booking` object might be null and proposes using the null coalescing operator for safer defaults, which improves code robustness and prevents potential errors.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
