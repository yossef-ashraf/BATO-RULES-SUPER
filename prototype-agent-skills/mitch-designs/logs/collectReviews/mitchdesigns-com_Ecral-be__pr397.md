# mitchdesigns-com/Ecral-be #397 — feat(booking): enhance extend booking with pricing recalculation

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/397
- **اتعمل:** 2025-10-05T13:46:28Z · **آخر تحديث:** 2025-10-05T13:54:03Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-05T13:46:54Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/31295fac98e8fb555088c28267d08ac88e1a13db -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details><summary><strong>Error message exposure
</strong></summary><br>

<b>Description:</b> The service returns the raw message from calculateRentalPricing without sanitization, <br>which could expose internal error details if that service includes sensitive information <br>in its messages.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/397/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R420-R427'>RentalBookingService.php [420-427]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$calculatedDataResponse = $this->calculateRentalPricing($bookingData);
if ($calculatedDataResponse['error']) {
    return [
        'data' => null,
        'error' => true,
        'message' => $calculatedDataResponse['message'],
    ];
}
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

### qodo-code-review[bot] · 2025-10-05T13:47:46Z
## PR Code Suggestions ✨

<!-- 31295fa -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Refactor pricing calculation to use models</summary>

___

**Instead of manually building a data array from the <code>Booking</code> model within the <br><code>extendBooking</code> method for pricing calculations, refactor <code>calculateRentalPricing</code> <br>to accept the <code>Booking</code> model object directly. This change would improve <br>maintainability and reduce code duplication.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/397/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R397-R418">Modules/Booking/app/Http/Services/Admin/RentalBookingService.php [397-418]</a>
</summary>



```php
                $bookingData = [
                    'rental_class_id' => $booking->rental_class_id,
                    'booking_details' => [
                        'pickup_date' => $booking->pickup_date->format('Y-m-d'),
                        'pickup_time' => $booking->pickup_date->format('H:i'),
                        'dropoff_date' => Carbon::parse($data['new_end_date'])->format('Y-m-d'),
                        'dropoff_time' => Carbon::parse($data['new_end_date'])->format('H:i'),
                        'pickup_type' => $booking->pickup_type,
                        'dropoff_type' => $booking->dropoff_type,
                        'pickup_office_id' => $booking->pickup_office_id,

 ... (clipped 12 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
public function extendBooking($id, array $data)
{
    // ...
    $booking = $this->rentalBookingRepository->findById($id);
    // ...
    if (isset($data['new_end_date'])) {
        $bookingData = [
            'rental_class_id' => $booking->rental_class_id,
            'booking_details' => [
                'pickup_date' => $booking->pickup_date->format('Y-m-d'),
                'dropoff_date' => Carbon::parse($data['new_end_date'])->format('Y-m-d'),
                // ... many more properties copied from $booking
            ],
        ];
        $calculatedDataResponse = $this->calculateRentalPricing($bookingData);
        // ...
    }
}

```



#### After:
```php
// Refactored calculateRentalPricing to accept the model
public function calculateRentalPricing(Booking $booking, ?string $newEndDate = null)
{
    $details = $booking->toArray(); // Or access properties directly
    if ($newEndDate) {
        $details['dropoff_date'] = $newEndDate;
    }
    // ... perform calculation using details
}

public function extendBooking($id, array $data)
{
    $booking = $this->rentalBookingRepository->findById($id);
    // ...
    if (isset($data['new_end_date'])) {
        $calculatedDataResponse = $this->calculateRentalPricing($booking, $data['new_end_date']);
        // ...
    }
}

```




<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: This is a strong design suggestion that correctly identifies brittle code where a data array is manually reconstructed from a model, proposing a more robust, object-oriented, and maintainable approach.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
