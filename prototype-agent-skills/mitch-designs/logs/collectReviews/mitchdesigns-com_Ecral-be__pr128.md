# mitchdesigns-com/Ecral-be #128 — Feature/rental bookings crud api

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/128
- **اتعمل:** 2025-08-17T10:30:59Z · **آخر تحديث:** 2025-08-31T10:28:08Z
- **الكومنتات:** 2 ملخّص مراجعة، 7 على الكود، 3 في المحادثة
- **المراجعين:** nadermohamed1998, Ahmed-Fathy-1

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2025-08-26T15:19:10Z
@Ahmed-Fathy-1 
PR is rejected due to wrong Design Pattern constrains!
All the logic MUST be inside the Service class NOT repository, The repository class is used ONLY for the DB dealing like (creating, updating, deleting OR retrieving) data from the DB.

### nadermohamed1998 — `CHANGES_REQUESTED` · 2025-08-26T15:46:49Z

## كومنتات على الكود

### `Modules/Booking/app/Http/Services/Admin/RentalService.php`:26 — nadermohamed1998 · 2025-08-26T15:23:58Z
```diff
@@ -2,14 +2,29 @@
 
 namespace Modules\Booking\Http\Services\Admin;
 
-use Modules\Booking\Http\Repositories\RentalRepository;
+use App\Models\User;
+use Exception;
+use Carbon\Carbon;
+use Illuminate\Support\Facades\Auth;
+use Modules\Setting\Models\Area;
+use Modules\Setting\Models\City;
+use Modules\Setting\Models\Extra;
 use Illuminate\Support\Facades\DB;
 use Illuminate\Support\Facades\Log;
-use Exception;
+use Modules\Vehicles\Models\RentalPrice;
+use Modules\Vehicles\Models\RentalPricingPeriod;
+use Modules\Booking\Models\PaymentMethodTransaction;
+use Modules\Users\Http\Services\Admin\CustomerService;
+use Modules\Booking\Http\Repositories\RentalRepository;
+use Modules\Users\Models\Document;
 
 class RentalService
 {
-    public function __construct(protected RentalRepository $RentalRepository){}
+    public function __construct(
+        protected RentalRepository $RentalRepository,
+        protected CustomerService $CustomerService,
+        protected Document $document,
```
**nadermohamed1998:** @Ahmed-Fathy-1 
Change this to use the repository
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/128#discussion_r2301360894</sub>

### `Modules/Booking/app/Http/Services/Admin/RentalService.php`:19 — nadermohamed1998 · 2025-08-26T15:24:21Z
```diff
@@ -2,14 +2,29 @@
 
 namespace Modules\Booking\Http\Services\Admin;
 
-use Modules\Booking\Http\Repositories\RentalRepository;
+use App\Models\User;
+use Exception;
+use Carbon\Carbon;
+use Illuminate\Support\Facades\Auth;
+use Modules\Setting\Models\Area;
+use Modules\Setting\Models\City;
+use Modules\Setting\Models\Extra;
 use Illuminate\Support\Facades\DB;
 use Illuminate\Support\Facades\Log;
-use Exception;
+use Modules\Vehicles\Models\RentalPrice;
+use Modules\Vehicles\Models\RentalPricingPeriod;
+use Modules\Booking\Models\PaymentMethodTransaction;
+use Modules\Users\Http\Services\Admin\CustomerService;
+use Modules\Booking\Http\Repositories\RentalRepository;
+use Modules\Users\Models\Document;
```
**nadermohamed1998:** @Ahmed-Fathy-1 Remove this from here
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/128#discussion_r2301362045</sub>

### `Modules/Booking/app/Http/Services/Admin/RentalService.php`:342 — nadermohamed1998 · 2025-08-26T15:28:32Z
```diff
@@ -128,4 +163,244 @@ public function destroy($id)
             'message' => __('Booking::Rental.success')
         ];
     }
+
+    public function updateDocumentStatus($request, $bookingId): array
+    {
+        $document = $this->document->find($request['document_id']);
+        $booking = $this->RentalRepository->findById($bookingId);
+
+        if (!$document) {
+            return [
+                'data' => null,
+                'error' => true,
+                'message' => __('Booking::Rental.document_not_found')
+            ];
+        }
+
+        $document->status = $request['status'];
+        $document->save();
+
+        return [
+            'data' => $booking,
+            'error' => false,
+            'message' => __('Booking::Rental.document_updated')
+        ];
+    }
+
+    public function handleCreateBooking(array $data)
+    {
+        $customerId = $this->handleCustomer($data);
+        $calculatedData = $this->calculatePricing($data);
+        $bookingData =  [
+            'number' => $this->generateBookingNumber(),
+            'customer_id' => $customerId,
+            'rental_class_id' => $data['rental_class_id'],
+            'payment_method_id' => $data['payment_method_id'],
+            // Pricing
+            'total_amount' => $calculatedData['total_amount'],
+            'taxes' => $calculatedData['taxes'],
+            'pickup_fees' => $calculatedData['pickup_fee'],
+            'dropoff_fees' => $calculatedData['dropoff_fee'],
+            // Status
+            'payment_status' => $data['payment_status'],
+            'status' => 'pending', // Default status
+            'note' => $data['note'] ?? null,
+            // Pickup Details
+            'pickup_type' => $data['pickup_type'],
+            'pickup_date' => Carbon::parse($data['pickup_date'] . ' ' . $data['pickup_time'])->format('Y-m-d H:i:s'),
+            'pickup_office_id' => $data['pickup_type'] === 'office' ? $data['pickup_office_id'] : null,
+            'pickup_city_id' => $data['pickup_type'] === 'address' ? $data['pickup_city_id'] : null,
+            'pickup_area_id' => $data['pickup_type'] === 'address' ? $data['pickup_area_id'] : null,
+            'pickup_address' => $data['pickup_type'] === 'address' ? $data['pickup_address'] : null,
+            // Dropoff Details
+            'dropoff_type' => $data['dropoff_type'],
+            'dropoff_date' => Carbon::parse($data['dropoff_date'] . ' ' . $data['dropoff_time'])->format('Y-m-d H:i:s'),
+            'dropoff_office_id' => $data['dropoff_type'] === 'office' ? $data['dropoff_office_id'] : null,
+            'dropoff_city_id' => $data['dropoff_type'] === 'address' ? $data['dropoff_city_id'] : null,
+            'dropoff_area_id' => $data['dropoff_type'] === 'address' ? $data['dropoff_area_id'] : null,
+            'dropoff_address' => $data['dropoff_type'] === 'address' ? $data['dropoff_address'] : null,
+        ];
+        $booking = $this->RentalRepository->create($bookingData);
+        $this->handleRelations($booking, $data);
+        return $booking;
+    }
+
+    private function calculatePricing(array $data): array
+    {
+        $handlePickupAndDropoffFees = $this->handlePickupAndDropoffFees($data);
+        $pickupFee = $handlePickupAndDropoffFees['pickup_fee'];
+        $dropoffFee = $handlePickupAndDropoffFees['dropoff_fee'];
+        $extrasTotal = $this->handleExtraPrices($data);
+        $basePrice = $this->handleBasePrice($data);
+        $subtotal = $basePrice + $extrasTotal + $pickupFee + $dropoffFee;
+        $taxes = $subtotal * 0.14;
+        $total_amount = $subtotal + $taxes;
+        return [
+            'total_amount' => $total_amount,
+            'taxes' => $taxes,
+            'base_price' => $basePrice,
+            'extras_total' => $extrasTotal,
+            'pickup_fee' => $pickupFee,
+            'dropoff_fee' => $dropoffFee,
+        ];
+    }
+
+    private function handleBasePrice($data)
+    {
+        $pickupDate  = Carbon::parse($data['pickup_date']);
+        $dropoffDate = Carbon::parse($data['dropoff_date']);
+        $totalPrice  = 0;
+        $rentalPrice = RentalPrice::where('rental_class_id', $data['rental_class_id'])
+            ->when(!empty($data['pickup_office_id']), function ($q) use ($data) {
+                $q->where('office_id', $data['pickup_office_id']);
+            })
+            ->when(empty($data['pickup_office_id']) && !empty($data['pickup_city_id']), function ($q) use ($data) {
+                $q->whereIn('office_id', function ($sub) use ($data) {
+                    $sub->select('id')->from('offices')->where('city_id', $data['pickup_city_id']);
+                });
+            })
+            ->first();
+
+        if (!$rentalPrice) {
+            return 0;
+        }
+        $currentDate = $pickupDate->copy();
+        while ($currentDate->lt($dropoffDate)) {
+            $pricingPeriod = RentalPricingPeriod::where('rental_price_id', $rentalPrice->id)
+                ->whereDate('start_date', '<=', $currentDate)
+                ->whereDate('end_date', '>=', $currentDate)
+                ->first();
+            if ($pricingPeriod) {
+                $totalPrice += (float) $pricingPeriod->standard_package;
+            } else {
+                $totalPrice += 0;
+            }
+            $currentDate->addDay();
+        }
+
+        return $totalPrice;
+    }
+    private function handleExtraPrices($data)
+    {
+        $extrasTotal = 0;
+        if (isset($data['extras']) && is_array($data['extras'])) {
+            $extras = Extra::whereIn('id', $data['extras'])->get();
+            $days = 1;
+            if (!empty($data['pickup_date']) && !empty($data['dropoff_date'])) {
+                $pickupDate = Carbon::parse($data['pickup_date']);
+                $dropoffDate = Carbon::parse($data['dropoff_date']);
+                $days = $pickupDate->diffInDays($dropoffDate) + 1;
+            }
+            foreach ($extras as $extra) {
+                if ($extra->price_type === 'flat_fee') {
+                    $extrasTotal += $extra->price;
+                } elseif ($extra->price_type === 'per_day') {
+                    $extrasTotal += ($extra->price * $days);
+                }
+            }
+        }
+        return $extrasTotal;
+    }
+
+    private function handlePickupAndDropoffFees($data)
+    {
+        $pickupFee = 0;
+        $dropoffFee = 0;
+        if (!empty($data['pickup_area_id'])) {
+            $pickupArea = Area::find($data['pickup_area_id']);
+            if ($pickupArea && $pickupArea->pickup_fee > 0) {
+                $pickupFee = $pickupArea->pickup_fee;
+            }
+        }
+        if ($pickupFee == 0 && !empty($data['pickup_city_id'])) {
+            $pickupCity = City::find($data['pickup_city_id']);
+            if ($pickupCity && $pickupCity->pickup_fee > 0) {
+                $pickupFee = $pickupCity->pickup_fee;
+            }
+        }
+        if (!empty($data['dropoff_area_id'])) {
+            $dropoffArea = Area::find($data['dropoff_area_id']);
+            if ($dropoffArea && $dropoffArea->dropoff_fee > 0) {
+                $dropoffFee = $dropoffArea->dropoff_fee;
+            }
+        }
+        if ($dropoffFee == 0 && !empty($data['dropoff_city_id'])) {
+            $dropoffCity = City::find($data['dropoff_city_id']);
+            if ($dropoffCity && $dropoffCity->dropoff_fee > 0) {
+                $dropoffFee = $dropoffCity->dropoff_fee;
+            }
+        }
+        return [
+            'pickup_fee'  => $pickupFee,
+            'dropoff_fee' => $dropoffFee,
+        ];
+    }
+
+    private function handleCustomer(array &$data): int
+    {
+        if (isset($data['customer_id'])) {
+            $customer = $this->CustomerService->findById($data['customer_id']);
```
**nadermohamed1998:** @yossef-ashraf-MD @Ahmed-Fathy-1 
Why loading the customer while not using it at all?
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/128#discussion_r2301374811</sub>

### `Modules/Booking/app/Http/Services/Admin/RentalService.php`:310 — nadermohamed1998 · 2025-08-26T15:32:01Z
```diff
@@ -128,4 +163,244 @@ public function destroy($id)
             'message' => __('Booking::Rental.success')
         ];
     }
+
+    public function updateDocumentStatus($request, $bookingId): array
+    {
+        $document = $this->document->find($request['document_id']);
+        $booking = $this->RentalRepository->findById($bookingId);
+
+        if (!$document) {
+            return [
+                'data' => null,
+                'error' => true,
+                'message' => __('Booking::Rental.document_not_found')
+            ];
+        }
+
+        $document->status = $request['status'];
+        $document->save();
+
+        return [
+            'data' => $booking,
+            'error' => false,
+            'message' => __('Booking::Rental.document_updated')
+        ];
+    }
+
+    public function handleCreateBooking(array $data)
+    {
+        $customerId = $this->handleCustomer($data);
+        $calculatedData = $this->calculatePricing($data);
+        $bookingData =  [
+            'number' => $this->generateBookingNumber(),
+            'customer_id' => $customerId,
+            'rental_class_id' => $data['rental_class_id'],
+            'payment_method_id' => $data['payment_method_id'],
+            // Pricing
+            'total_amount' => $calculatedData['total_amount'],
+            'taxes' => $calculatedData['taxes'],
+            'pickup_fees' => $calculatedData['pickup_fee'],
+            'dropoff_fees' => $calculatedData['dropoff_fee'],
+            // Status
+            'payment_status' => $data['payment_status'],
+            'status' => 'pending', // Default status
+            'note' => $data['note'] ?? null,
+            // Pickup Details
+            'pickup_type' => $data['pickup_type'],
+            'pickup_date' => Carbon::parse($data['pickup_date'] . ' ' . $data['pickup_time'])->format('Y-m-d H:i:s'),
+            'pickup_office_id' => $data['pickup_type'] === 'office' ? $data['pickup_office_id'] : null,
+            'pickup_city_id' => $data['pickup_type'] === 'address' ? $data['pickup_city_id'] : null,
+            'pickup_area_id' => $data['pickup_type'] === 'address' ? $data['pickup_area_id'] : null,
+            'pickup_address' => $data['pickup_type'] === 'address' ? $data['pickup_address'] : null,
+            // Dropoff Details
+            'dropoff_type' => $data['dropoff_type'],
+            'dropoff_date' => Carbon::parse($data['dropoff_date'] . ' ' . $data['dropoff_time'])->format('Y-m-d H:i:s'),
+            'dropoff_office_id' => $data['dropoff_type'] === 'office' ? $data['dropoff_office_id'] : null,
+            'dropoff_city_id' => $data['dropoff_type'] === 'address' ? $data['dropoff_city_id'] : null,
+            'dropoff_area_id' => $data['dropoff_type'] === 'address' ? $data['dropoff_area_id'] : null,
+            'dropoff_address' => $data['dropoff_type'] === 'address' ? $data['dropoff_address'] : null,
+        ];
+        $booking = $this->RentalRepository->create($bookingData);
+        $this->handleRelations($booking, $data);
+        return $booking;
+    }
+
+    private function calculatePricing(array $data): array
+    {
+        $handlePickupAndDropoffFees = $this->handlePickupAndDropoffFees($data);
+        $pickupFee = $handlePickupAndDropoffFees['pickup_fee'];
+        $dropoffFee = $handlePickupAndDropoffFees['dropoff_fee'];
+        $extrasTotal = $this->handleExtraPrices($data);
+        $basePrice = $this->handleBasePrice($data);
+        $subtotal = $basePrice + $extrasTotal + $pickupFee + $dropoffFee;
+        $taxes = $subtotal * 0.14;
+        $total_amount = $subtotal + $taxes;
+        return [
+            'total_amount' => $total_amount,
+            'taxes' => $taxes,
+            'base_price' => $basePrice,
+            'extras_total' => $extrasTotal,
+            'pickup_fee' => $pickupFee,
+            'dropoff_fee' => $dropoffFee,
+        ];
+    }
+
+    private function handleBasePrice($data)
+    {
+        $pickupDate  = Carbon::parse($data['pickup_date']);
+        $dropoffDate = Carbon::parse($data['dropoff_date']);
+        $totalPrice  = 0;
+        $rentalPrice = RentalPrice::where('rental_class_id', $data['rental_class_id'])
+            ->when(!empty($data['pickup_office_id']), function ($q) use ($data) {
+                $q->where('office_id', $data['pickup_office_id']);
+            })
+            ->when(empty($data['pickup_office_id']) && !empty($data['pickup_city_id']), function ($q) use ($data) {
+                $q->whereIn('office_id', function ($sub) use ($data) {
+                    $sub->select('id')->from('offices')->where('city_id', $data['pickup_city_id']);
+                });
+            })
+            ->first();
+
+        if (!$rentalPrice) {
+            return 0;
+        }
+        $currentDate = $pickupDate->copy();
+        while ($currentDate->lt($dropoffDate)) {
+            $pricingPeriod = RentalPricingPeriod::where('rental_price_id', $rentalPrice->id)
+                ->whereDate('start_date', '<=', $currentDate)
+                ->whereDate('end_date', '>=', $currentDate)
+                ->first();
+            if ($pricingPeriod) {
+                $totalPrice += (float) $pricingPeriod->standard_package;
+            } else {
+                $totalPrice += 0;
+            }
+            $currentDate->addDay();
+        }
+
+        return $totalPrice;
+    }
+    private function handleExtraPrices($data)
+    {
+        $extrasTotal = 0;
+        if (isset($data['extras']) && is_array($data['extras'])) {
+            $extras = Extra::whereIn('id', $data['extras'])->get();
+            $days = 1;
+            if (!empty($data['pickup_date']) && !empty($data['dropoff_date'])) {
+                $pickupDate = Carbon::parse($data['pickup_date']);
+                $dropoffDate = Carbon::parse($data['dropoff_date']);
+                $days = $pickupDate->diffInDays($dropoffDate) + 1;
+            }
+            foreach ($extras as $extra) {
+                if ($extra->price_type === 'flat_fee') {
+                    $extrasTotal += $extra->price;
+                } elseif ($extra->price_type === 'per_day') {
+                    $extrasTotal += ($extra->price * $days);
+                }
+            }
+        }
+        return $extrasTotal;
+    }
+
+    private function handlePickupAndDropoffFees($data)
+    {
+        $pickupFee = 0;
+        $dropoffFee = 0;
+        if (!empty($data['pickup_area_id'])) {
+            $pickupArea = Area::find($data['pickup_area_id']);
```
**nadermohamed1998:** @Ahmed-Fathy-1 No use for the models ever, please use the repository of the model to get the data you want
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/128#discussion_r2301386080</sub>

### `Modules/Booking/app/Http/Services/Admin/RentalService.php`:316 — nadermohamed1998 · 2025-08-26T15:32:12Z
```diff
@@ -128,4 +163,244 @@ public function destroy($id)
             'message' => __('Booking::Rental.success')
         ];
     }
+
+    public function updateDocumentStatus($request, $bookingId): array
+    {
+        $document = $this->document->find($request['document_id']);
+        $booking = $this->RentalRepository->findById($bookingId);
+
+        if (!$document) {
+            return [
+                'data' => null,
+                'error' => true,
+                'message' => __('Booking::Rental.document_not_found')
+            ];
+        }
+
+        $document->status = $request['status'];
+        $document->save();
+
+        return [
+            'data' => $booking,
+            'error' => false,
+            'message' => __('Booking::Rental.document_updated')
+        ];
+    }
+
+    public function handleCreateBooking(array $data)
+    {
+        $customerId = $this->handleCustomer($data);
+        $calculatedData = $this->calculatePricing($data);
+        $bookingData =  [
+            'number' => $this->generateBookingNumber(),
+            'customer_id' => $customerId,
+            'rental_class_id' => $data['rental_class_id'],
+            'payment_method_id' => $data['payment_method_id'],
+            // Pricing
+            'total_amount' => $calculatedData['total_amount'],
+            'taxes' => $calculatedData['taxes'],
+            'pickup_fees' => $calculatedData['pickup_fee'],
+            'dropoff_fees' => $calculatedData['dropoff_fee'],
+            // Status
+            'payment_status' => $data['payment_status'],
+            'status' => 'pending', // Default status
+            'note' => $data['note'] ?? null,
+            // Pickup Details
+            'pickup_type' => $data['pickup_type'],
+            'pickup_date' => Carbon::parse($data['pickup_date'] . ' ' . $data['pickup_time'])->format('Y-m-d H:i:s'),
+            'pickup_office_id' => $data['pickup_type'] === 'office' ? $data['pickup_office_id'] : null,
+            'pickup_city_id' => $data['pickup_type'] === 'address' ? $data['pickup_city_id'] : null,
+            'pickup_area_id' => $data['pickup_type'] === 'address' ? $data['pickup_area_id'] : null,
+            'pickup_address' => $data['pickup_type'] === 'address' ? $data['pickup_address'] : null,
+            // Dropoff Details
+            'dropoff_type' => $data['dropoff_type'],
+            'dropoff_date' => Carbon::parse($data['dropoff_date'] . ' ' . $data['dropoff_time'])->format('Y-m-d H:i:s'),
+            'dropoff_office_id' => $data['dropoff_type'] === 'office' ? $data['dropoff_office_id'] : null,
+            'dropoff_city_id' => $data['dropoff_type'] === 'address' ? $data['dropoff_city_id'] : null,
+            'dropoff_area_id' => $data['dropoff_type'] === 'address' ? $data['dropoff_area_id'] : null,
+            'dropoff_address' => $data['dropoff_type'] === 'address' ? $data['dropoff_address'] : null,
+        ];
+        $booking = $this->RentalRepository->create($bookingData);
+        $this->handleRelations($booking, $data);
+        return $booking;
+    }
+
+    private function calculatePricing(array $data): array
+    {
+        $handlePickupAndDropoffFees = $this->handlePickupAndDropoffFees($data);
+        $pickupFee = $handlePickupAndDropoffFees['pickup_fee'];
+        $dropoffFee = $handlePickupAndDropoffFees['dropoff_fee'];
+        $extrasTotal = $this->handleExtraPrices($data);
+        $basePrice = $this->handleBasePrice($data);
+        $subtotal = $basePrice + $extrasTotal + $pickupFee + $dropoffFee;
+        $taxes = $subtotal * 0.14;
+        $total_amount = $subtotal + $taxes;
+        return [
+            'total_amount' => $total_amount,
+            'taxes' => $taxes,
+            'base_price' => $basePrice,
+            'extras_total' => $extrasTotal,
+            'pickup_fee' => $pickupFee,
+            'dropoff_fee' => $dropoffFee,
+        ];
+    }
+
+    private function handleBasePrice($data)
+    {
+        $pickupDate  = Carbon::parse($data['pickup_date']);
+        $dropoffDate = Carbon::parse($data['dropoff_date']);
+        $totalPrice  = 0;
+        $rentalPrice = RentalPrice::where('rental_class_id', $data['rental_class_id'])
+            ->when(!empty($data['pickup_office_id']), function ($q) use ($data) {
+                $q->where('office_id', $data['pickup_office_id']);
+            })
+            ->when(empty($data['pickup_office_id']) && !empty($data['pickup_city_id']), function ($q) use ($data) {
+                $q->whereIn('office_id', function ($sub) use ($data) {
+                    $sub->select('id')->from('offices')->where('city_id', $data['pickup_city_id']);
+                });
+            })
+            ->first();
+
+        if (!$rentalPrice) {
+            return 0;
+        }
+        $currentDate = $pickupDate->copy();
+        while ($currentDate->lt($dropoffDate)) {
+            $pricingPeriod = RentalPricingPeriod::where('rental_price_id', $rentalPrice->id)
+                ->whereDate('start_date', '<=', $currentDate)
+                ->whereDate('end_date', '>=', $currentDate)
+                ->first();
+            if ($pricingPeriod) {
+                $totalPrice += (float) $pricingPeriod->standard_package;
+            } else {
+                $totalPrice += 0;
+            }
+            $currentDate->addDay();
+        }
+
+        return $totalPrice;
+    }
+    private function handleExtraPrices($data)
+    {
+        $extrasTotal = 0;
+        if (isset($data['extras']) && is_array($data['extras'])) {
+            $extras = Extra::whereIn('id', $data['extras'])->get();
+            $days = 1;
+            if (!empty($data['pickup_date']) && !empty($data['dropoff_date'])) {
+                $pickupDate = Carbon::parse($data['pickup_date']);
+                $dropoffDate = Carbon::parse($data['dropoff_date']);
+                $days = $pickupDate->diffInDays($dropoffDate) + 1;
+            }
+            foreach ($extras as $extra) {
+                if ($extra->price_type === 'flat_fee') {
+                    $extrasTotal += $extra->price;
+                } elseif ($extra->price_type === 'per_day') {
+                    $extrasTotal += ($extra->price * $days);
+                }
+            }
+        }
+        return $extrasTotal;
+    }
+
+    private function handlePickupAndDropoffFees($data)
+    {
+        $pickupFee = 0;
+        $dropoffFee = 0;
+        if (!empty($data['pickup_area_id'])) {
+            $pickupArea = Area::find($data['pickup_area_id']);
+            if ($pickupArea && $pickupArea->pickup_fee > 0) {
+                $pickupFee = $pickupArea->pickup_fee;
+            }
+        }
+        if ($pickupFee == 0 && !empty($data['pickup_city_id'])) {
+            $pickupCity = City::find($data['pickup_city_id']);
```
**nadermohamed1998:** @Ahmed-Fathy-1 No use for the models ever, please use the repository of the model to get the data you want
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/128#discussion_r2301386565</sub>

### `Modules/Booking/app/Http/Services/Admin/RentalService.php`:287 — nadermohamed1998 · 2025-08-26T15:33:34Z
```diff
@@ -128,4 +163,244 @@ public function destroy($id)
             'message' => __('Booking::Rental.success')
         ];
     }
+
+    public function updateDocumentStatus($request, $bookingId): array
+    {
+        $document = $this->document->find($request['document_id']);
+        $booking = $this->RentalRepository->findById($bookingId);
+
+        if (!$document) {
+            return [
+                'data' => null,
+                'error' => true,
+                'message' => __('Booking::Rental.document_not_found')
+            ];
+        }
+
+        $document->status = $request['status'];
+        $document->save();
+
+        return [
+            'data' => $booking,
+            'error' => false,
+            'message' => __('Booking::Rental.document_updated')
+        ];
+    }
+
+    public function handleCreateBooking(array $data)
+    {
+        $customerId = $this->handleCustomer($data);
+        $calculatedData = $this->calculatePricing($data);
+        $bookingData =  [
+            'number' => $this->generateBookingNumber(),
+            'customer_id' => $customerId,
+            'rental_class_id' => $data['rental_class_id'],
+            'payment_method_id' => $data['payment_method_id'],
+            // Pricing
+            'total_amount' => $calculatedData['total_amount'],
+            'taxes' => $calculatedData['taxes'],
+            'pickup_fees' => $calculatedData['pickup_fee'],
+            'dropoff_fees' => $calculatedData['dropoff_fee'],
+            // Status
+            'payment_status' => $data['payment_status'],
+            'status' => 'pending', // Default status
+            'note' => $data['note'] ?? null,
+            // Pickup Details
+            'pickup_type' => $data['pickup_type'],
+            'pickup_date' => Carbon::parse($data['pickup_date'] . ' ' . $data['pickup_time'])->format('Y-m-d H:i:s'),
+            'pickup_office_id' => $data['pickup_type'] === 'office' ? $data['pickup_office_id'] : null,
+            'pickup_city_id' => $data['pickup_type'] === 'address' ? $data['pickup_city_id'] : null,
+            'pickup_area_id' => $data['pickup_type'] === 'address' ? $data['pickup_area_id'] : null,
+            'pickup_address' => $data['pickup_type'] === 'address' ? $data['pickup_address'] : null,
+            // Dropoff Details
+            'dropoff_type' => $data['dropoff_type'],
+            'dropoff_date' => Carbon::parse($data['dropoff_date'] . ' ' . $data['dropoff_time'])->format('Y-m-d H:i:s'),
+            'dropoff_office_id' => $data['dropoff_type'] === 'office' ? $data['dropoff_office_id'] : null,
+            'dropoff_city_id' => $data['dropoff_type'] === 'address' ? $data['dropoff_city_id'] : null,
+            'dropoff_area_id' => $data['dropoff_type'] === 'address' ? $data['dropoff_area_id'] : null,
+            'dropoff_address' => $data['dropoff_type'] === 'address' ? $data['dropoff_address'] : null,
+        ];
+        $booking = $this->RentalRepository->create($bookingData);
+        $this->handleRelations($booking, $data);
+        return $booking;
+    }
+
+    private function calculatePricing(array $data): array
+    {
+        $handlePickupAndDropoffFees = $this->handlePickupAndDropoffFees($data);
+        $pickupFee = $handlePickupAndDropoffFees['pickup_fee'];
+        $dropoffFee = $handlePickupAndDropoffFees['dropoff_fee'];
+        $extrasTotal = $this->handleExtraPrices($data);
+        $basePrice = $this->handleBasePrice($data);
+        $subtotal = $basePrice + $extrasTotal + $pickupFee + $dropoffFee;
+        $taxes = $subtotal * 0.14;
+        $total_amount = $subtotal + $taxes;
+        return [
+            'total_amount' => $total_amount,
+            'taxes' => $taxes,
+            'base_price' => $basePrice,
+            'extras_total' => $extrasTotal,
+            'pickup_fee' => $pickupFee,
+            'dropoff_fee' => $dropoffFee,
+        ];
+    }
+
+    private function handleBasePrice($data)
+    {
+        $pickupDate  = Carbon::parse($data['pickup_date']);
+        $dropoffDate = Carbon::parse($data['dropoff_date']);
+        $totalPrice  = 0;
+        $rentalPrice = RentalPrice::where('rental_class_id', $data['rental_class_id'])
+            ->when(!empty($data['pickup_office_id']), function ($q) use ($data) {
+                $q->where('office_id', $data['pickup_office_id']);
+            })
+            ->when(empty($data['pickup_office_id']) && !empty($data['pickup_city_id']), function ($q) use ($data) {
+                $q->whereIn('office_id', function ($sub) use ($data) {
+                    $sub->select('id')->from('offices')->where('city_id', $data['pickup_city_id']);
+                });
+            })
+            ->first();
+
+        if (!$rentalPrice) {
+            return 0;
+        }
+        $currentDate = $pickupDate->copy();
+        while ($currentDate->lt($dropoffDate)) {
+            $pricingPeriod = RentalPricingPeriod::where('rental_price_id', $rentalPrice->id)
+                ->whereDate('start_date', '<=', $currentDate)
+                ->whereDate('end_date', '>=', $currentDate)
+                ->first();
+            if ($pricingPeriod) {
+                $totalPrice += (float) $pricingPeriod->standard_package;
+            } else {
+                $totalPrice += 0;
+            }
+            $currentDate->addDay();
+        }
+
+        return $totalPrice;
+    }
+    private function handleExtraPrices($data)
+    {
+        $extrasTotal = 0;
+        if (isset($data['extras']) && is_array($data['extras'])) {
+            $extras = Extra::whereIn('id', $data['extras'])->get();
```
**nadermohamed1998:** @Ahmed-Fathy-1 No use for the models ever, please use the repository of the model to get the data you want
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/128#discussion_r2301390231</sub>

### `Modules/Booking/app/Http/Services/Admin/RentalService.php`:390 — nadermohamed1998 · 2025-08-26T15:37:50Z
```diff
@@ -128,4 +163,244 @@ public function destroy($id)
             'message' => __('Booking::Rental.success')
         ];
     }
+
+    public function updateDocumentStatus($request, $bookingId): array
+    {
+        $document = $this->document->find($request['document_id']);
+        $booking = $this->RentalRepository->findById($bookingId);
+
+        if (!$document) {
+            return [
+                'data' => null,
+                'error' => true,
+                'message' => __('Booking::Rental.document_not_found')
+            ];
+        }
+
+        $document->status = $request['status'];
+        $document->save();
+
+        return [
+            'data' => $booking,
+            'error' => false,
+            'message' => __('Booking::Rental.document_updated')
+        ];
+    }
+
+    public function handleCreateBooking(array $data)
+    {
+        $customerId = $this->handleCustomer($data);
+        $calculatedData = $this->calculatePricing($data);
+        $bookingData =  [
+            'number' => $this->generateBookingNumber(),
+            'customer_id' => $customerId,
+            'rental_class_id' => $data['rental_class_id'],
+            'payment_method_id' => $data['payment_method_id'],
+            // Pricing
+            'total_amount' => $calculatedData['total_amount'],
+            'taxes' => $calculatedData['taxes'],
+            'pickup_fees' => $calculatedData['pickup_fee'],
+            'dropoff_fees' => $calculatedData['dropoff_fee'],
+            // Status
+            'payment_status' => $data['payment_status'],
+            'status' => 'pending', // Default status
+            'note' => $data['note'] ?? null,
+            // Pickup Details
+            'pickup_type' => $data['pickup_type'],
+            'pickup_date' => Carbon::parse($data['pickup_date'] . ' ' . $data['pickup_time'])->format('Y-m-d H:i:s'),
+            'pickup_office_id' => $data['pickup_type'] === 'office' ? $data['pickup_office_id'] : null,
+            'pickup_city_id' => $data['pickup_type'] === 'address' ? $data['pickup_city_id'] : null,
+            'pickup_area_id' => $data['pickup_type'] === 'address' ? $data['pickup_area_id'] : null,
+            'pickup_address' => $data['pickup_type'] === 'address' ? $data['pickup_address'] : null,
+            // Dropoff Details
+            'dropoff_type' => $data['dropoff_type'],
+            'dropoff_date' => Carbon::parse($data['dropoff_date'] . ' ' . $data['dropoff_time'])->format('Y-m-d H:i:s'),
+            'dropoff_office_id' => $data['dropoff_type'] === 'office' ? $data['dropoff_office_id'] : null,
+            'dropoff_city_id' => $data['dropoff_type'] === 'address' ? $data['dropoff_city_id'] : null,
+            'dropoff_area_id' => $data['dropoff_type'] === 'address' ? $data['dropoff_area_id'] : null,
+            'dropoff_address' => $data['dropoff_type'] === 'address' ? $data['dropoff_address'] : null,
+        ];
+        $booking = $this->RentalRepository->create($bookingData);
+        $this->handleRelations($booking, $data);
+        return $booking;
+    }
+
+    private function calculatePricing(array $data): array
+    {
+        $handlePickupAndDropoffFees = $this->handlePickupAndDropoffFees($data);
+        $pickupFee = $handlePickupAndDropoffFees['pickup_fee'];
+        $dropoffFee = $handlePickupAndDropoffFees['dropoff_fee'];
+        $extrasTotal = $this->handleExtraPrices($data);
+        $basePrice = $this->handleBasePrice($data);
+        $subtotal = $basePrice + $extrasTotal + $pickupFee + $dropoffFee;
+        $taxes = $subtotal * 0.14;
+        $total_amount = $subtotal + $taxes;
+        return [
+            'total_amount' => $total_amount,
+            'taxes' => $taxes,
+            'base_price' => $basePrice,
+            'extras_total' => $extrasTotal,
+            'pickup_fee' => $pickupFee,
+            'dropoff_fee' => $dropoffFee,
+        ];
+    }
+
+    private function handleBasePrice($data)
+    {
+        $pickupDate  = Carbon::parse($data['pickup_date']);
+        $dropoffDate = Carbon::parse($data['dropoff_date']);
+        $totalPrice  = 0;
+        $rentalPrice = RentalPrice::where('rental_class_id', $data['rental_class_id'])
+            ->when(!empty($data['pickup_office_id']), function ($q) use ($data) {
+                $q->where('office_id', $data['pickup_office_id']);
+            })
+            ->when(empty($data['pickup_office_id']) && !empty($data['pickup_city_id']), function ($q) use ($data) {
+                $q->whereIn('office_id', function ($sub) use ($data) {
+                    $sub->select('id')->from('offices')->where('city_id', $data['pickup_city_id']);
+                });
+            })
+            ->first();
+
+        if (!$rentalPrice) {
+            return 0;
+        }
+        $currentDate = $pickupDate->copy();
+        while ($currentDate->lt($dropoffDate)) {
+            $pricingPeriod = RentalPricingPeriod::where('rental_price_id', $rentalPrice->id)
+                ->whereDate('start_date', '<=', $currentDate)
+                ->whereDate('end_date', '>=', $currentDate)
+                ->first();
+            if ($pricingPeriod) {
+                $totalPrice += (float) $pricingPeriod->standard_package;
+            } else {
+                $totalPrice += 0;
+            }
+            $currentDate->addDay();
+        }
+
+        return $totalPrice;
+    }
+    private function handleExtraPrices($data)
+    {
+        $extrasTotal = 0;
+        if (isset($data['extras']) && is_array($data['extras'])) {
+            $extras = Extra::whereIn('id', $data['extras'])->get();
+            $days = 1;
+            if (!empty($data['pickup_date']) && !empty($data['dropoff_date'])) {
+                $pickupDate = Carbon::parse($data['pickup_date']);
+                $dropoffDate = Carbon::parse($data['dropoff_date']);
+                $days = $pickupDate->diffInDays($dropoffDate) + 1;
+            }
+            foreach ($extras as $extra) {
+                if ($extra->price_type === 'flat_fee') {
+                    $extrasTotal += $extra->price;
+                } elseif ($extra->price_type === 'per_day') {
+                    $extrasTotal += ($extra->price * $days);
+                }
+            }
+        }
+        return $extrasTotal;
+    }
+
+    private function handlePickupAndDropoffFees($data)
+    {
+        $pickupFee = 0;
+        $dropoffFee = 0;
+        if (!empty($data['pickup_area_id'])) {
+            $pickupArea = Area::find($data['pickup_area_id']);
+            if ($pickupArea && $pickupArea->pickup_fee > 0) {
+                $pickupFee = $pickupArea->pickup_fee;
+            }
+        }
+        if ($pickupFee == 0 && !empty($data['pickup_city_id'])) {
+            $pickupCity = City::find($data['pickup_city_id']);
+            if ($pickupCity && $pickupCity->pickup_fee > 0) {
+                $pickupFee = $pickupCity->pickup_fee;
+            }
+        }
+        if (!empty($data['dropoff_area_id'])) {
+            $dropoffArea = Area::find($data['dropoff_area_id']);
+            if ($dropoffArea && $dropoffArea->dropoff_fee > 0) {
+                $dropoffFee = $dropoffArea->dropoff_fee;
+            }
+        }
+        if ($dropoffFee == 0 && !empty($data['dropoff_city_id'])) {
+            $dropoffCity = City::find($data['dropoff_city_id']);
+            if ($dropoffCity && $dropoffCity->dropoff_fee > 0) {
+                $dropoffFee = $dropoffCity->dropoff_fee;
+            }
+        }
+        return [
+            'pickup_fee'  => $pickupFee,
+            'dropoff_fee' => $dropoffFee,
+        ];
+    }
+
+    private function handleCustomer(array &$data): int
+    {
+        if (isset($data['customer_id'])) {
+            $customer = $this->CustomerService->findById($data['customer_id']);
+            return $data['customer_id'];
+        }
+        $user = [
+            'phone' => $data['phone_number'],
+            'password' => $data['password'],
+            'email' => $data['email'],
+            'first_name' => $data['first_name'],
+            'last_name' => $data['last_name'],
+            'gender' => $data['gender'],
+            'is_active' => true,
+            'nationality_id' => $data['nationality_id'],
+            'documents' => $data['documents'],
+        ];
+        $customer = $this->CustomerService->create($user);
+        unset($data['first_name'], $data['email'], $data['phone_number'], $data['nationality_id'], $data['password']);
+        return $customer['data']->id;
+    }
+
+    private function generateBookingNumber(): string
+    {
+        return 'RB-' . date('Ymd') . '-' . str_pad(mt_rand(1, 9999), 4, '0', STR_PAD_LEFT);
+    }
+
+    private function handleRelations($booking, $data)
+    {
+        if (isset($data['extras'])) {
+            foreach ($data['extras'] as $extraId) {
+                $booking->extras()->create([
+                    'booking_type' => 'RentalBooking',
+                    'extra_id' => $extraId,
+                ]);
+            }
+        }
+        $paymentTransaction = [
+            'payment_method_id' => $data['payment_method_id'] ?? '',
+            'booking_type' => 'Rental',
+            'booking_id' => $booking->id,
+            'booking_ref' => $booking->booking_ref,
+            'amount' => $booking->total_amount,
+            'currency' => 'EGP',
+            'session_id' => $data['session_id'] ?? '',
+            'auth_transaction_id' => $data['auth_transaction_id'] ?? '',
+            'gateway_code' => $data['gateway_code'] ?? '',
+            'pat_transaction_id' => $data['pat_transaction_id'] ?? '',
+            'payment_status' => $data['payment_status'] ?? '',
+            'pay_transaction_response' => $data['pay_transaction_response'] ?? '',
+        ];
+        $pay = PaymentMethodTransaction::create($paymentTransaction);
```
**nadermohamed1998:** @Ahmed-Fathy-1 No use for the models ever, please use the repository of the model to get the data you want
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/128#discussion_r2301401966</sub>

## كومنتات المحادثة

### Ahmed-Fathy-1 · 2025-08-26T12:18:34Z
done @nadermohamed1998

### Ahmed-Fathy-1 · 2025-08-26T12:45:18Z
@yossef-ashraf-MD

### nadermohamed1998 · 2025-08-27T07:30:18Z
@Ahmed-Fathy-1 
There will me a whole Module for the PaymentMethods, I'll create you a ticket to implement it first and then we can use it's service and repository inside the Booking module
