# mitchdesigns-com/Ecral-be #460 — feat(booking): update payment status when modifying booking extras

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/460
- **اتعمل:** 2025-10-14T14:49:02Z · **آخر تحديث:** 2025-10-14T14:55:04Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-14T14:49:26Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/3232d94c56587bc3ef6fb34f3693114482f3ae9f -->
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

- [ ] Update <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
<details><summary>Compliance status legend</summary>
🟢 - Fully Compliant<br>
🟡 - Partial Compliant<br>
🔴 - Not Compliant<br>
⚪ - Requires Further Human Verification<br>
🏷️ - Compliance label<br>
</details>

### qodo-code-review[bot] · 2025-10-14T14:50:30Z
## PR Code Suggestions ✨

<!-- 3232d94 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>✅ <s>Add transaction rollback on failure</s></summary>

___

<details><summary><b>Suggestion Impact:</b></summary>The commit wrapped the updateExtras logic in a try-catch, added DB::beginTransaction(), DB::commit(), and DB::rollBack() with error logging and a failure response, restoring transactional integrity as suggested.


code diff:

```diff
+        try {
+            DB::beginTransaction();
+    
+            $booking = $this->limousineBookingRepository->findById($id);
+            if (!$booking) {
+                return [
+                    'data' => null,
+                    'error' => true,
+                    'message' => __('Booking::LimousineBooking.not_found')
+                ];
+            }
+    
+            if (in_array($booking->status, ['cancelled', 'completed'])) {
+                return [
+                    'data' => null,
+                    'error' => true,
+                    'message' => __('Booking::LimousineBooking.cannot_modify_booking')
+                ];
+            }
+    
+            $booking->extras()->where('trip_id', $trip_id)->delete();
+            if (!empty($data['extras'])) {
+                foreach ($data['extras'] as $extraId) {
+                    $booking->extras()->create([
+                        'booking_type' => 'LimousineBooking',
+                        'trip_id' => $trip_id,
+                        'extra_id' => $extraId,
+                    ]);
+                }
+            }
+    
+            $bookingData = [
+                'service_selection' => [
+                    'limousine_class_id' => $booking->limousine_class_id,
+                ],
+                'trip_information' => [
+                    'service_type' => $booking->service_type
+                ]
+            ];
+            $type = $booking->service_type;
+            $booking_trips = $booking->trips;
+    
+            $first_trip_data = $booking_trips->where('trip_order', 'first_trip')->first();
+            $firstTripExtras = $first_trip_data->id == $trip_id ? $data['extras'] : $booking->extras->where('trip_id', $first_trip_data->id)->pluck('extra_id')->toArray();
+            if ($booking->trip_type === 'round_trip') {
+                $second_trip_data = $booking_trips->where('trip_order', 'second_trip')->first();
+                $secondTripExtras = $second_trip_data->id == $trip_id ? $data['extras'] : $booking->extras->where('trip_id', $second_trip_data->id)->pluck('extra_id')->toArray();
+            }
+            switch ($type) {
+                case "airport":
+                    $bookingData['trip_information']['airport_data'] = [
+                        'trip_type' => $booking->trip_type,
+                        'trip_direction' => $booking->trip_direction,
+                        'distance' => $booking->distance,
+                        'first_trip' => [
+                            'pickup_date' => Carbon::create($first_trip_data->date)->format('Y-m-d'),
+                            'trip_order' => $first_trip_data->trip_order,
+                            'pickup_airport_id' => $first_trip_data->pickup_airport_id,
+                            'pickup_city_id' => $first_trip_data->pickup_city_id,
+                            'extras' => $firstTripExtras
+                        ],
+                        'second_trip' => [
+                            'pickup_date' => Carbon::create($first_trip_data->date)->format('Y-m-d'),
+                            'trip_order' => $first_trip_data->trip_order,
+                            'pickup_airport_id' => $first_trip_data->pickup_airport_id,
+                            'pickup_city_id' => $first_trip_data->pickup_city_id,
+                            'extras' => $firstTripExtras
+                        ]
                     ];
-                }
-                break;
-            case "city_ride":
-                $bookingData['trip_information']['city_ride_data'] = [
-                    'duration' => $booking->duration,
-                    'first_trip' => [
-                        'pickup_city_id' => $booking->pickup_city_id,
-                        'extras' => $data['extras']
-                    ]
-                ];
-                break;
-            case "travel":
-                $bookingData['trip_information']['travel_data'] = [
-                    'distance' => $booking->distance,
-                    'first_trip' => [
-                        'pickup_city_id' => $booking->pickup_city_id,
-                        'dropoff_city_id' => $booking->dropoff_city_id,
-                        'extras' => $data['extras']
-                    ]
-                ];
-                break;
-        }
-
-        $calculatedData = $this->calculate_limousine_booking($bookingData);
-
-        $totalPaid = $booking->paymentTransactions()
-            ->where('payment_status', 'success')
-            ->sum('paid_amount');
-        $newPaymentStatus = $this->calculatePaymentStatus($calculatedData['total_amount'], $totalPaid);
-
-        $booking->update([
-            'total_amount' => $calculatedData['total_amount'],
-            'payment_status' => $newPaymentStatus,
-        ]);
-
-        DB::commit();
-
-        return [
-            'data' => $booking->fresh(['extras.extra', 'adminNotes']),
-            'error' => false,
-            'message' => __('Booking::LimousineBooking.extras_updated_successfully')
-        ];
+                    if ($booking->trip_type === 'round_trip' && $second_trip_data->trip_order == 'second_trip') {
+                        $bookingData['trip_information']['airport_data']['second_trip'] = [
+                            'pickup_date' => Carbon::create($second_trip_data->date)->format('Y-m-d'),
+                            'trip_order' => $second_trip_data->trip_order,
+                            'pickup_airport_id' => $second_trip_data->pickup_airport_id,
+                            'pickup_city_id' => $second_trip_data->pickup_city_id,
+                            'extras' => $secondTripExtras
+                        ];
+                    }
+                    break;
+                case "city_ride":
+                    $bookingData['trip_information']['city_ride_data'] = [
+                        'duration' => $booking->duration,
+                        'first_trip' => [
+                            'pickup_city_id' => $booking->pickup_city_id,
+                            'extras' => $data['extras']
+                        ]
+                    ];
+                    break;
+                case "travel":
+                    $bookingData['trip_information']['travel_data'] = [
+                        'distance' => $booking->distance,
+                        'first_trip' => [
+                            'pickup_city_id' => $booking->pickup_city_id,
+                            'dropoff_city_id' => $booking->dropoff_city_id,
+                            'extras' => $data['extras']
+                        ]
+                    ];
+                    break;
+            }
+    
+            $calculatedData = $this->calculate_limousine_booking($bookingData);
+    
+            $totalPaid = $booking->paymentTransactions()
+                ->where('payment_status', 'success')
+                ->sum('paid_amount');
+            $newPaymentStatus = $this->calculatePaymentStatus($calculatedData['total_amount'], $totalPaid);
+    
+            $booking->update([
+                'total_amount' => $calculatedData['total_amount'],
+                'payment_status' => $newPaymentStatus,
+            ]);
+    
+            DB::commit();
+    
+            return [
+                'data' => $booking->fresh(['extras.extra', 'adminNotes']),
+                'error' => false,
+                'message' => __('Booking::LimousineBooking.extras_updated_successfully')
+            ];
+            
+        } catch (Exception $e) {
+            DB::rollBack();
+            Log::error('Error updating extras for limo booking: ' . $e->getMessage());
+            return [
+                'data' => null,
+                'error' => true,
+                'message' => __('Booking::LimousineBooking.error.extras_update_failed') . ' ' . $e->getMessage()
+            ];
+        }
```

</details>


___

**Re-introduce the <code>try-catch</code> block in the <code>updateExtras</code> method to ensure database <br>transactions are rolled back on failure, preventing data inconsistency.**

[Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [383-503]](https://github.com/mitchdesigns-com/Ecral-be/pull/460/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R383-R503)

```diff
     public function updateExtras($id, $trip_id, array $data)
     {
         DB::beginTransaction();
+        try {
+            $booking = $this->limousineBookingRepository->findById($id);
+            if (!$booking) {
+                return [
+                    'data' => null,
+                    'error' => true,
+                    'message' => __('Booking::LimousineBooking.not_found')
+                ];
+... (clipped 14 lines) ...
+            $booking->update([
+                'total_amount' => $calculatedData['total_amount'],
+                'payment_status' => $newPaymentStatus,
+            ]);
 
-        $booking = $this->limousineBookingRepository->findById($id);
-        if (!$booking) {
+            DB::commit();
+
+            return [
+                'data' => $booking->fresh(['extras.extra', 'adminNotes']),
+                'error' => false,
+                'message' => __('Booking::LimousineBooking.extras_updated_successfully')
+            ];
+        } catch (Exception $e) {
+            DB::rollBack();
+            Log::error('Error updating extras for limo booking: ' . $e->getMessage());
             return [
                 'data' => null,
                 'error' => true,
-                'message' => __('Booking::LimousineBooking.not_found')
+                'message' => __('Booking::LimousineBooking.error.extras_update_failed') . ' ' . $e->getMessage()
             ];
-... (clipped 14 lines) ...
-        $booking->update([
-            'total_amount' => $calculatedData['total_amount'],
-            'payment_status' => $newPaymentStatus,
-        ]);
-
-        DB::commit();
-
-        return [
-            'data' => $booking->fresh(['extras.extra', 'adminNotes']),
-            'error' => false,
-            'message' => __('Booking::LimousineBooking.extras_updated_successfully')
-        ];
+        }
     }
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies that removing the `try-catch` block introduces a risk of uncommitted transactions and data inconsistency, which is a critical bug.

</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Centralize duplicated payment status logic</summary>

___

**The logic for calculating payment status is duplicated in <br><code>LimousineBookingService</code> and <code>RentalBookingService</code>. This should be extracted into <br>a shared trait to follow the DRY principle and improve maintainability.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/460/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R486-R489">Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [486-489]</a>
</summary>



```php
        $totalPaid = $booking->paymentTransactions()
            ->where('payment_status', 'success')
            ->sum('paid_amount');
        $newPaymentStatus = $this->calculatePaymentStatus($calculatedData['total_amount'], $totalPaid);
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/460/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R688-R693">Modules/Booking/app/Http/Services/Admin/RentalBookingService.php [688-693]</a>
</summary>



```php
            $totalPaid = $booking->paymentTransactions()
                ->where('payment_status', 'success')
                ->sum('paid_amount');

            // Determine new payment status based on total paid vs new total amount
            $newPaymentStatus = $this->calculatePaymentStatus($calculatedData['total_amount'], $totalPaid);
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In LimousineBookingService.php
class LimousineBookingService {
    public function updateExtras(...) {
        // ...
        $totalPaid = $booking->paymentTransactions()->where('payment_status', 'success')->sum('paid_amount');
        $newPaymentStatus = $this->calculatePaymentStatus($calculatedData['total_amount'], $totalPaid);
        $booking->update(['payment_status' => $newPaymentStatus, ...]);
    }

    private function calculatePaymentStatus($totalAmount, $totalPaid) {
        // ... logic to return 'paid', 'not-paid', 'partially-paid'
    }
}

// In RentalBookingService.php (similar duplication)
class RentalBookingService {
    // ...
    private function calculatePaymentStatus($totalAmount, $totalPaid) {
        // ... identical logic
    }
}

```



#### After:
```php
// new file: app/Http/Traits/HandlesPaymentStatus.php
trait HandlesPaymentStatus {
    protected function getUpdatedPaymentStatus($booking, $newTotalAmount) {
        $totalPaid = $booking->paymentTransactions()
            ->where('payment_status', 'success')
            ->sum('paid_amount');
        
        if ($totalPaid <= 0) return 'not-paid';
        if ($totalPaid >= $newTotalAmount) return 'paid';
        return 'partially-paid';
    }
}

// In both LimousineBookingService.php and RentalBookingService.php
class LimousineBookingService {
    use HandlesPaymentStatus;
    public function updateExtras(...) {
        // ...
        $newPaymentStatus = $this->getUpdatedPaymentStatus($booking, $calculatedData['total_amount']);
        $booking->update(['payment_status' => $newPaymentStatus, ...]);
    }
}

```




<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies significant code duplication for payment status calculation across two services and proposes a valid architectural improvement using a trait, which enhances maintainability.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
