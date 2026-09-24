# mitchdesigns-com/gobus-ksa #200 — refactor(TripController, SingleTripResource): …

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/gobus-ksa/pull/200
- **اتعمل:** 2025-07-08T13:02:04Z · **آخر تحديث:** 2025-07-09T09:22:45Z
- **الكومنتات:** 1 ملخّص مراجعة، 3 على الكود، 3 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2025-07-08T14:03:37Z

## كومنتات على الكود

### `Modules/Packages/app/Transformers/SingleTripResource.php`:76 — nadermohamed1998 · 2025-07-08T14:02:55Z
```diff
@@ -5,86 +5,88 @@
 use App\Http\Traits\UploadFileTrait;
 use Illuminate\Http\Resources\Json\JsonResource;
 use Modules\Accommodations\Models\Hotel;
+use Modules\Accommodations\Transformers\HotelResource;
 
 class SingleTripResource extends JsonResource
 {
     use UploadFileTrait;
     public function toArray($request)
     {
+        $trip = $this;
+        $lang_id = session('language_id');
+
+        $package = $trip->package;
+        $packageTranslation = $package->translations->where('language_id', $lang_id)->first();
+        $packageHotel = $package?->hotels?->first();
+        $hotel = $packageHotel ? $packageHotel->hotel : null;
+        $roomPriceRanges = $hotel ? $hotel->roomPriceRanges()->forTripDates($trip->start_date, $trip->end_date)->with('roomPrices')->first() : null;
+        $roomPrice = $roomPriceRanges ? $roomPriceRanges->roomPrices->first() : null;
+
+        $maxCapacity = $package->max_capacity ;
+        $bookedCount = method_exists($trip, 'bookings') ? $trip->bookings()->count() : 0;
+        $status = $bookedCount == $maxCapacity ? 'Sold Out' : ($trip->start_date > now() ? 'Confirmed' : 'Scheduled');
+
+        $transferTypes = $package && $package->itineraries ? $package->itineraries->map(function ($itinerary) {
+            return [
+                'id' => $itinerary->id,
+                'transportation_type_name' => $itinerary->transportationType->translations->first()?->name ?? null,
+                'transportation_type_capacity' => $itinerary->transportationType->capacity ?? null,
+            ];
+        }) : [];
+        $bookings = method_exists($trip, 'bookings') ? $trip->bookings()->get()->map(function ($booking) {
+            return [
+                'id' => $booking->id,
+                'customer' => $booking->user?->name,
+                'date' => $booking->created_at?->format('M d, Y'),
+                'guests' => $booking->guests_count ?? null,
+                'status' => $booking->status,
+            ];
+        }) : [];
+
         return [
-            'id' => $this->id,
-            'start_date' => $this->start_date,
-            'end_date' => $this->end_date,
 
-            'package' => [
-                'id' => $this->package->id,
-                'name' => $this->package->translations->first()?->name,
-                'no_of_nights' => $this->package->no_of_nights,
-                'min_capacity' => $this->package->min_capacity,
-                'max_capacity' => $this->package->max_capacity,
-                'gallery' => $this->package->gallery->map(function ($image) {
-                    return $this->getImageFullObj($image->id);
-                })->toArray(),
-                'transfer_type' => $this->package->itineraries->map(function ($itinerary) {
-                    return [
-                        'id' => $itinerary->id,
-                        'transportation_type_name' => $itinerary->transportationType->translations->first()?->name,
-                        'transportation_type_capacity' => $itinerary->transportationType->capacity,
-                    ];
-                }),
+            'id' => $trip->id,
+            'number' => $trip->number,
+            'status' => $status,
+            'start_date' => $trip->start_date,
+            'end_date' => $trip->end_date,
+            'days' => $package?->no_of_nights ? $package->no_of_nights + 1 : null,
+            'location' =>  $hotel?->city?->translations->where('language_id', $lang_id)->first()?->name,
+            'booked_count' => $bookedCount,
+            'max_capacity' => $maxCapacity,
+            'bookings' => $bookings,
+            'hotel' => new HotelResource($hotel),
+            'transfer_types' => $transferTypes ,
 
-                'hotels' => $this->package->hotels->map(function ($hotel) {
-                    $hotel = Hotel::find($hotel->id);
-                    if ($hotel->roomPriceRanges) {
-                        $roomPriceRanges = $hotel->roomPriceRanges()
-                        ->where(function ($query) {
-                            $query->where('date_from', '<=', $this->start_date)
-                            ->where('date_to', '>=', $this->start_date);
-                        })
-                        ->orWhere(function ($query) {
-                            $query->where('date_from', '<=', $this->end_date)
-                            ->where('date_to', '>=', $this->end_date);
-                        })
-                        ->orWhere(function ($query) {
-                            $query->whereBetween('date_from', [$this->start_date, $this->end_date])
-                            ->orWhereBetween('date_to', [$this->start_date, $this->end_date]);
-                        })
-                        ->with('roomPrices')
-                        ->first() ?? null;
-                        $roomPrice = $roomPriceRanges->roomPrices->first();
-                    }
-                    if ($roomPriceRanges) {
-                        $singlePrice = $roomPrice->single_price ?? null;
-                        $doublePrice = $roomPrice->double_price ?? null;
-                        $triplePrice = $roomPrice->triple_price ?? null;
-                        $quadruplePrice = $roomPrice->quadruple_price ?? null;
-                        $firstChildPrice = $roomPrice->first_child_price ?? null;
-                        $secondChildPrice = $roomPrice->second_child_price ?? null;
-                    }
-                    return [
-                        'id' => $hotel->id,
-                        'name' => $hotel->translations->first()?->name,
-                        'city' => $hotel->city->translations->first()?->name ??  null,
-                        'rooms' => $hotel->rooms->map(function ($room) {
-                            return [
-                                'id' => $room->id ?? null,
-                                'adults_capacity' => $room->adults_capacity ?? null,
-                                'children_capacity' => $room->children_capacity ?? null,
-                            ];
-                        })->toArray(),
+            'package' => [
+                'thumb_image' => $this->getImageFullObj($package->thumb_image_id),
+                'name' => $packageTranslation?->name ,
+                'description' => $packageTranslation?->description,
+            ],
 
-                        'roomPrice' => $roomPriceRanges ? [
-                            'id' => $roomPriceRanges->id,
-                            'single_price' => $singlePrice,
-                            'double_price' => $doublePrice,
-                            'triple_price' => $triplePrice,
-                            'quadruple_price' => $quadruplePrice,
-                            'first_child_price' => $firstChildPrice,
-                            'second_child_price' => $secondChildPrice,
-                        ] : null,
-                    ];
-                })->toArray(),
+            'price_breakdown' => [
```
**nadermohamed1998:** Please handle the translation with better way, and add the quad  items.
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/200#discussion_r2192624845</sub>

### `Modules/Packages/app/Transformers/SingleTripResource.php`:69 — nadermohamed1998 · 2025-07-08T14:03:07Z
```diff
@@ -5,86 +5,88 @@
 use App\Http\Traits\UploadFileTrait;
 use Illuminate\Http\Resources\Json\JsonResource;
 use Modules\Accommodations\Models\Hotel;
+use Modules\Accommodations\Transformers\HotelResource;
 
 class SingleTripResource extends JsonResource
 {
     use UploadFileTrait;
     public function toArray($request)
     {
+        $trip = $this;
+        $lang_id = session('language_id');
+
+        $package = $trip->package;
+        $packageTranslation = $package->translations->where('language_id', $lang_id)->first();
+        $packageHotel = $package?->hotels?->first();
+        $hotel = $packageHotel ? $packageHotel->hotel : null;
+        $roomPriceRanges = $hotel ? $hotel->roomPriceRanges()->forTripDates($trip->start_date, $trip->end_date)->with('roomPrices')->first() : null;
+        $roomPrice = $roomPriceRanges ? $roomPriceRanges->roomPrices->first() : null;
+
+        $maxCapacity = $package->max_capacity ;
+        $bookedCount = method_exists($trip, 'bookings') ? $trip->bookings()->count() : 0;
+        $status = $bookedCount == $maxCapacity ? 'Sold Out' : ($trip->start_date > now() ? 'Confirmed' : 'Scheduled');
+
+        $transferTypes = $package && $package->itineraries ? $package->itineraries->map(function ($itinerary) {
+            return [
+                'id' => $itinerary->id,
+                'transportation_type_name' => $itinerary->transportationType->translations->first()?->name ?? null,
+                'transportation_type_capacity' => $itinerary->transportationType->capacity ?? null,
+            ];
+        }) : [];
+        $bookings = method_exists($trip, 'bookings') ? $trip->bookings()->get()->map(function ($booking) {
+            return [
+                'id' => $booking->id,
+                'customer' => $booking->user?->name,
+                'date' => $booking->created_at?->format('M d, Y'),
+                'guests' => $booking->guests_count ?? null,
+                'status' => $booking->status,
+            ];
+        }) : [];
+
         return [
-            'id' => $this->id,
-            'start_date' => $this->start_date,
-            'end_date' => $this->end_date,
 
-            'package' => [
-                'id' => $this->package->id,
-                'name' => $this->package->translations->first()?->name,
-                'no_of_nights' => $this->package->no_of_nights,
-                'min_capacity' => $this->package->min_capacity,
-                'max_capacity' => $this->package->max_capacity,
-                'gallery' => $this->package->gallery->map(function ($image) {
-                    return $this->getImageFullObj($image->id);
-                })->toArray(),
-                'transfer_type' => $this->package->itineraries->map(function ($itinerary) {
-                    return [
-                        'id' => $itinerary->id,
-                        'transportation_type_name' => $itinerary->transportationType->translations->first()?->name,
-                        'transportation_type_capacity' => $itinerary->transportationType->capacity,
-                    ];
-                }),
+            'id' => $trip->id,
+            'number' => $trip->number,
+            'status' => $status,
+            'start_date' => $trip->start_date,
+            'end_date' => $trip->end_date,
+            'days' => $package?->no_of_nights ? $package->no_of_nights + 1 : null,
+            'location' =>  $hotel?->city?->translations->where('language_id', $lang_id)->first()?->name,
+            'booked_count' => $bookedCount,
+            'max_capacity' => $maxCapacity,
+            'bookings' => $bookings,
+            'hotel' => new HotelResource($hotel),
+            'transfer_types' => $transferTypes ,
 
-                'hotels' => $this->package->hotels->map(function ($hotel) {
-                    $hotel = Hotel::find($hotel->id);
-                    if ($hotel->roomPriceRanges) {
-                        $roomPriceRanges = $hotel->roomPriceRanges()
-                        ->where(function ($query) {
-                            $query->where('date_from', '<=', $this->start_date)
-                            ->where('date_to', '>=', $this->start_date);
-                        })
-                        ->orWhere(function ($query) {
-                            $query->where('date_from', '<=', $this->end_date)
-                            ->where('date_to', '>=', $this->end_date);
-                        })
-                        ->orWhere(function ($query) {
-                            $query->whereBetween('date_from', [$this->start_date, $this->end_date])
-                            ->orWhereBetween('date_to', [$this->start_date, $this->end_date]);
-                        })
-                        ->with('roomPrices')
-                        ->first() ?? null;
-                        $roomPrice = $roomPriceRanges->roomPrices->first();
-                    }
-                    if ($roomPriceRanges) {
-                        $singlePrice = $roomPrice->single_price ?? null;
-                        $doublePrice = $roomPrice->double_price ?? null;
-                        $triplePrice = $roomPrice->triple_price ?? null;
-                        $quadruplePrice = $roomPrice->quadruple_price ?? null;
-                        $firstChildPrice = $roomPrice->first_child_price ?? null;
-                        $secondChildPrice = $roomPrice->second_child_price ?? null;
-                    }
-                    return [
-                        'id' => $hotel->id,
-                        'name' => $hotel->translations->first()?->name,
-                        'city' => $hotel->city->translations->first()?->name ??  null,
-                        'rooms' => $hotel->rooms->map(function ($room) {
-                            return [
-                                'id' => $room->id ?? null,
-                                'adults_capacity' => $room->adults_capacity ?? null,
-                                'children_capacity' => $room->children_capacity ?? null,
-                            ];
-                        })->toArray(),
+            'package' => [
```
**nadermohamed1998:** Add the package ID
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/200#discussion_r2192625331</sub>

### `Modules/Packages/app/Transformers/SingleTripResource.php`:31 — nadermohamed1998 · 2025-07-08T14:03:32Z
```diff
@@ -5,86 +5,88 @@
 use App\Http\Traits\UploadFileTrait;
 use Illuminate\Http\Resources\Json\JsonResource;
 use Modules\Accommodations\Models\Hotel;
+use Modules\Accommodations\Transformers\HotelResource;
 
 class SingleTripResource extends JsonResource
 {
     use UploadFileTrait;
     public function toArray($request)
     {
+        $trip = $this;
+        $lang_id = session('language_id');
+
+        $package = $trip->package;
+        $packageTranslation = $package->translations->where('language_id', $lang_id)->first();
+        $packageHotel = $package?->hotels?->first();
+        $hotel = $packageHotel ? $packageHotel->hotel : null;
+        $roomPriceRanges = $hotel ? $hotel->roomPriceRanges()->forTripDates($trip->start_date, $trip->end_date)->with('roomPrices')->first() : null;
+        $roomPrice = $roomPriceRanges ? $roomPriceRanges->roomPrices->first() : null;
+
+        $maxCapacity = $package->max_capacity ;
+        $bookedCount = method_exists($trip, 'bookings') ? $trip->bookings()->count() : 0;
+        $status = $bookedCount == $maxCapacity ? 'Sold Out' : ($trip->start_date > now() ? 'Confirmed' : 'Scheduled');
+
+        $transferTypes = $package && $package->itineraries ? $package->itineraries->map(function ($itinerary) {
+            return [
+                'id' => $itinerary->id,
```
**nadermohamed1998:** Why itinarary ID ????????????????
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/200#discussion_r2192626235</sub>

## كومنتات المحادثة

### nadermohamed1998 · 2025-07-09T07:47:58Z
@yossef-ashraf-MD Why isn't the ticket not in the "In Review" column ?

### yossef-ashraf-MD · 2025-07-09T08:24:30Z
@nadermohamed1998 ok i'll make sure the ticket when end implement in "In Review" column, now i put last change here

### yossef-ashraf-MD · 2025-07-09T08:25:04Z
Last change :-

The check-hotel-availability endpoint isn’t returning the standard response format, which is causing an error on the frontend. Please check and confirm the response structure.
