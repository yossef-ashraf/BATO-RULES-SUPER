# agent-aca3a3a338fe74cae

- **المشروع:** subagents
- **الجلسة:** `agent-aca3a3a338fe74cae`
- **من:** 2026-08-18T10:53:33.744Z → 2026-08-18T10:54:46.803Z
- **الرسائل:** 62

---

## 👤 إنت

This is a Laravel backend (Modules/ architecture with nwidart/laravel-modules) that serves both an admin dashboard (admin.ecral.com) and a public booking website frontend (via API). I need to find all the code involved in a specific bug:

BUG: "Rental / Limo Class Should Not Be Displayed When No Vehicle Is Available" — When a user searches for available rental/limo classes for a given booking period (dates/times, pickup/dropoff location), classes are shown even if they have zero available vehicles in that class for that period. Expected: only classes with at least one available vehicle for the requested period should be returned/displayed.

I need you to find and report back (file paths + relevant line numbers + short code snippets), specifically in `Modules/Vehicles` and `Modules/Booking` (and any relevant `app/Services`, `app/Http/Controllers`, routes files):

1. Where "Rental Classes" and "Limo Classes" (or "Limousine Classes") are defined as Eloquent models, and how they relate to Vehicles/VehicleTypes.
2. The API endpoint(s)/controller(s) that the PUBLIC WEBSITE frontend calls to search/list available rental classes or limo classes for a given date range + location (i.e. the "search availability" endpoint used in the booking flow). Look for controller methods with names like index, search, availableClasses, getAvailableRentalClasses, etc. Check routes/api.php or Modules/*/Routes/api.php.
3. Any existing "vehicle availability" logic — a service/repository method that checks whether a specific Vehicle is available for a date range (checking against existing bookings/rental bookings and status), e.g. something like VehicleAvailabilityService, isVehicleAvailable, or query scopes like scopeAvailable.
4. Whether the current rental-class listing query filters by vehicle availability at all, or just returns all active classes regardless of vehicle availability — quote the exact controller/service method involved.
5. Any existing similar filtering that IS already correct elsewhere (e.g. maybe the "Assign Vehicle to Order" admin modal already filters available vehicles correctly per the screenshot showing "No available vehicles found") — find that logic too since it may be reusable, in Modules/Booking (Admin side), maybe called from a controller like BookingController@assignVehicle or a VehicleAssignmentService.

For each finding give: file path, line numbers, and a short (a few lines) code excerpt. Do not modify any files — this is read-only research. Report back in a structured list grouped by the 5 numbered items above. Keep total report under 600 words of prose (code excerpts don't count against that).

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "find Modules/Vehicles Modules/Booking -maxdepth 3 -type d | sort",
  "description": "List directory structure of Vehicles and Booking modules"
}
```

<sub>↳ نتيجة أداة:</sub>

```
Modules/Booking
Modules/Booking/Listeners
Modules/Booking/app
Modules/Booking/app/Classes
Modules/Booking/app/Classes/Actions
Modules/Booking/app/Enums
Modules/Booking/app/Events
Modules/Booking/app/Http
Modules/Booking/app/Http/Controllers
Modules/Booking/app/Http/Helpers
Modules/Booking/app/Http/Repositories
Modules/Booking/app/Http/Requests
Modules/Booking/app/Http/Services
Modules/Booking/app/Jobs
Modules/Booking/app/Listeners
Modules/Booking/app/Models
Modules/Booking/app/Notifications
Modules/Booking/app/Observers
Modules/Booking/app/Providers
Modules/Booking/app/Transformers
Modules/Booking/app/Transformers/Admin
Modules/Booking/app/Transformers/Site
Modules/Booking/config
Modules/Booking/database
Modules/Booking/database/factories
Modules/Booking/database/migrations
Modules/Booking/database/seeders
Modules/Booking/docs
Modules/Booking/reports
Modules/Booking/resources
Modules/Booking/resources/lang
Modules/Booking/resources/lang/ar
Modules/Booking/resources/lang/en
Modules/Booking/routes
Modules/Booking/tests
Modules/Booking/tests/Unit
Modules/Vehicles
Modules/Vehicles/app
Modules/Vehicles/app/Enums
Modules/Vehicles/app/Http
Modules/Vehicles/app/Http/Controllers
Modules/Vehicles/app/Http/Repositories
Modules/Vehicles/app/Http/Requests
Modules/Vehicles/app/Http/Resources
Modules/Vehicles/app/Http/Services
Modules/Vehicles/app/Models
Modules/Vehicles/app/Providers
Modules/Vehicles/app/Transformers
Modules/Vehicles/config
Modules/Vehicles/database
Modules/Vehicles/database/factories
Modules/Vehicles/database/migrations
Modules/Vehicles/database/seeders
Modules/Vehicles/reports
Modules/Vehicles/resources
Modules/Vehicles/resources/lang
Modules/Vehicles/resources/lang/ar
Modules/Vehicles/resources/lang/en
Modules/Vehicles/routes
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rli \"rentalclass\\|rental_class\\|limoclass\\|limo_class\\|limousine\" Modules/ --include=\"*.php\" | sort",
  "description": "Find files mentioning rental class or limo class"
}
```

<sub>↳ نتيجة أداة:</sub>

```
Modules/Authentications/app/Http/Controllers/Site/AuthenticationController.php
Modules/Authentications/app/Http/Requests/BookingFilterRequest.php
Modules/Authentications/app/Http/Resources/LimousineBookingListResource.php
Modules/Authentications/app/Http/Resources/RentalBookingListResource.php
Modules/Authentications/app/Http/Services/Site/AuthenticationService.php
Modules/Authentications/routes/api.php
Modules/Authorization/database/seeders/RolesAndPermissionsSeeder.php
Modules/Booking/app/Classes/Actions/Limo/PrepareLimousineBookingDataAction.php
Modules/Booking/app/Classes/Actions/Limo/PrepareLimousineTripsDataAction.php
Modules/Booking/app/Classes/Actions/Limo/ResolveDistanceAction.php
Modules/Booking/app/Classes/Actions/Rental/BuildRentalCalculationDataAction.php
Modules/Booking/app/Classes/Actions/ResolveCustomerAction.php
Modules/Booking/app/Enums/LimousineBookingStatusEnum.php
Modules/Booking/app/Http/Controllers/Admin/LimousineBookingController.php
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php
Modules/Booking/app/Http/Controllers/Site/LimousineBookingController.php
Modules/Booking/app/Http/Controllers/Site/RentalBookingController.php
Modules/Booking/app/Http/Repositories/LimousineBookingRepository.php
Modules/Booking/app/Http/Repositories/RentalBookingRepository.php
Modules/Booking/app/Http/Requests/CalculateDistance/CalculateDistance.php
Modules/Booking/app/Http/Requests/CancelBookingRequest.php
Modules/Booking/app/Http/Requests/CancelLimousineSiteBookingRequest.php
Modules/Booking/app/Http/Requests/LimousineBooking/Admin/AdminNoteRequest.php
Modules/Booking/app/Http/Requests/LimousineBooking/Admin/AssignVehicleRequest.php
Modules/Booking/app/Http/Requests/LimousineBooking/Admin/CompleteRemainingPaymentRequest.php
Modules/Booking/app/Http/Requests/LimousineBooking/Admin/ExtendLimousineBookingRequest.php
Modules/Booking/app/Http/Requests/LimousineBooking/Admin/LimousineBookingCalculateTotalRequest.php
Modules/Booking/app/Http/Requests/LimousineBooking/Admin/LimousineBookingCreateRequest.php
Modules/Booking/app/Http/Requests/LimousineBooking/Admin/UploadFinalInvoiceRequest.php
Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingCalculateTotalRequest.php
Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingCreateRequest.php
Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingUpdateRequest.php
Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCalculateTotalAmountRequest.php
Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCreateRequest.php
Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalClassOptionsRequest.php
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCalculateTotalRequest.php
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingUpdateRequest.php
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalClassOptionsRequest.php
Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php
Modules/Booking/app/Http/Services/Admin/MapService.php
Modules/Booking/app/Http/Services/Admin/RentalBookingService.php
Modules/Booking/app/Http/Services/LimousineCalculatorService.php
Modules/Booking/app/Http/Services/RentalCalculatorService.php
Modules/Booking/app/Http/Services/Site/LimousineBookingService.php
Modules/Booking/app/Http/Services/Site/RentalBookingService.php
Modules/Booking/app/Jobs/SendAdminBookingNotificationsJob.php
Modules/Booking/app/Jobs/SendCustomerBookingNotificationsJob.php
Modules/Booking/app/Jobs/SendLimousineBookingEmailJob.php
Modules/Booking/app/Models/BookingExtra.php
Modules/Booking/app/Models/LimousineBooking.php
Modules/Booking/app/Models/LimousineBookingTrip.php
Modules/Booking/app/Models/RentalBooking.php
Modules/Booking/app/Observers/LimousineBookingObserver.php
Modules/Booking/app/Providers/BookingServiceProvider.php
Modules/Booking/app/Transformers/Admin/LimousineBookingTripResource.php
Modules/Booking/app/Transformers/Admin/SingleLimousineBookingResource.php
Modules/Booking/app/Transformers/Admin/SingleRentalBookingResource.php
Modules/Booking/app/Transformers/LimousineBookingResource.php
Modules/Booking/app/Transformers/RentalBookingResource.php
Modules/Booking/app/Transformers/Site/LimousineBookingTripResource.php
Modules/Booking/app/Transformers/Site/SingleLimousineBookingResource.php
Modules/Booking/app/Transformers/Site/SingleRentalBookingResource.php
Modules/Booking/database/migrations/2025_08_14_134540_create_rental_bookings_table.php
Modules/Booking/database/migrations/2025_08_26_141605_create_limousine_bookings_table.php
Modules/Booking/database/migrations/2025_09_22_000001_create_limousine_booking_trips_table.php
Modules/Booking/database/migrations/2025_10_13_120001_add_is_read_to_limousine_bookings_table.php
Modules/Booking/database/migrations/2025_11_01_193319_add_missing_columns_to_rental_bookings_table.php
Modules/Booking/database/migrations/2025_11_15_234053_add_missing_fields_to_limousine_bookings_table.php
Modules/Booking/database/migrations/2025_11_18_130306_change_status_column_in_limousine_bookings_table.php
Modules/Booking/database/migrations/2025_11_26_201020_remove_taxes_column_from_booking_tables.php
Modules/Booking/database/migrations/2025_11_27_165626_add_cancellation_option_to_bookings_table.php
Modules/Booking/database/migrations/2025_12_02_111903_add_wallet_discount_to_limousine_bookings_table.php
Modules/Booking/database/migrations/2025_12_09_152746_add_lat_and_lng_columns_to_limousine_booking_trips_table.php
Modules/Booking/database/migrations/2025_12_22_143725_add_wallet_discount_to_limousine_bookings_table.php
Modules/Booking/database/migrations/2026_01_15_153914_add_is_read_column_to_limousine_bookings_table.php
Modules/Booking/database/migrations/2026_01_28_135355_update_limousine_bookings_service_type_enum.php
Modules/Booking/database/migrations/2026_02_01_120905_add_promo_code_fields_to_limousine_bookings_table.php
Modules/Booking/database/migrations/2026_02_04_115504_add_deposit_on_pickup_to_rental_classes_table.php
Modules/Booking/database/migrations/2026_05_06_000001_update_eight_hours_to_ten_hours_in_limousine_bookings.php
Modules/Booking/database/migrations/2026_06_02_000002_add_final_invoice_to_limousine_bookings_table.php
Modules/Booking/database/migrations/2026_08_02_000000_change_deposit_on_pickup_to_decimal_on_rental_classes_table.php
Modules/Booking/database/migrations/2026_08_02_000001_add_deposit_on_pickup_to_rental_bookings_table.php
Modules/Booking/database/migrations/2026_08_17_120001_change_status_column_in_limousine_booking_trips_table.php
Modules/Booking/resources/lang/ar/RentalBooking.php
Modules/Booking/resources/lang/ar/limousineBooking.php
Modules/Booking/resources/lang/en/RentalBooking.php
Modules/Booking/resources/lang/en/limousineBooking.php
Modules/Booking/routes/admin.php
Modules/Booking/routes/api.php
Modules/Dashboard/app/Http/Repositories/DashboardRepository.php
Modules/Dashboard/app/Http/Requests/TimelineRequest.php
Modules/Dashboard/app/Http/Services/Admin/DashboardService.php
Modules/Dashboard/app/Http/Services/Admin/TimelineService.php
Modules/Dashboard/app/Transformers/DashboardCountersResource.php
Modules/Dashboard/app/Transformers/TimelineResource.php
Modules/Dashboard/resources/lang/ar/dashboard.php
Modules/Dashboard/resources/lang/ar/timeline.php
Modules/Dashboard/resources/lang/en/dashboard.php
Modules/Dashboard/resources/lang/en/timeline.php
Modules/Dashboard/tests/Feature/DashboardApiTest.php
Modules/Offer/app/Http/Requests/Promocode/Admin/PromoCodeCreateRequest.php
Modules/Offer/app/Http/Requests/Promocode/Admin/PromoCodeUpdateRequest.php
Modules/Offer/app/Traits/OfferCalculationTrait.php
Modules/Offer/database/migrations/2025_06_02_090601_create_promo_codes_table.php
Modules/Offer/database/migrations/2025_06_03_000000_create_offers_table.php
Modules/Payment/app/Http/Services/Site/MpgsService.php
Modules/Payment/app/Strategies/CreditCardStrategy.php
Modules/Reports/app/Http/Controllers/Admin/LimousineBookingReportController.php
Modules/Reports/app/Http/Repositories/RevenueReportRepository.php
Modules/Reports/app/Http/Requests/LimousineBookingReportRequest.php
Modules/Reports/app/Http/Services/LimousineBookingReportService.php
Modules/Reports/app/Http/Services/RevenueReportService.php
Modules/Reports/resources/lang/ar/reports.php
Modules/Reports/resources/lang/en/reports.php
Modules/Reports/routes/admin.php
Modules/Setting/app/Http/Controllers/Admin/ExtraController.php
Modules/Setting/app/Http/Repositories/DriverRepository.php
Modules/Setting/app/Http/Repositories/OfficeRepository.php
Modules/Setting/app/Http/Requests/Airport/Admin/AirportCreateRequest.php
Modules/Setting/app/Http/Requests/Airport/Admin/AirportUpdateRequest.php
Modules/Setting/app/Http/Requests/Extra/Admin/ExtraCreateRequest.php
Modules/Setting/app/Http/Requests/Extra/Admin/ExtraUpdateRequest.php
Modules/Setting/app/Http/Services/Admin/AirportService.php
Modules/Setting/app/Http/Services/Site/AirportService.php
Modules/Setting/app/Models/Airport.php
Modules/Setting/app/Models/Driver.php
Modules/Setting/app/Transformers/DriverResource.php
Modules/Setting/database/migrations/2025_05_29_105910_create_extras_table.php
Modules/Setting/database/migrations/2026_05_21_000000_add_service_type_to_airports_table.php
Modules/Setting/database/seeders/ExtraSeeder.php
Modules/Users/app/Transformers/CustomerResource.php
Modules/Users/app/Transformers/SingleCustomerResource.php
Modules/Vehicles/app/Enums/LimousineDurationEnum.php
Modules/Vehicles/app/Enums/LimousineServiceTypeEnum.php
Modules/Vehicles/app/Http/Controllers/Admin/LimousineClassController.php
Modules/Vehicles/app/Http/Controllers/Admin/LimousinePriceController.php
Modules/Vehicles/app/Http/Controllers/Admin/RentalClassController.php
Modules/Vehicles/app/Http/Controllers/Admin/RentalPriceController.php
Modules/Vehicles/app/Http/Controllers/Site/LimousineClassController.php
Modules/Vehicles/app/Http/Controllers/Site/RentalClassController.php
Modules/Vehicles/app/Http/Repositories/LimousineClassRepository.php
Modules/Vehicles/app/Http/Repositories/LimousinePriceRepository.php
Modules/Vehicles/app/Http/Repositories/RentalClassRepository.php
Modules/Vehicles/app/Http/Repositories/RentalPriceRepository.php
Modules/Vehicles/app/Http/Repositories/SupplierRepository.php
Modules/Vehicles/app/Http/Repositories/VehicleRepository.php
Modules/Vehicles/app/Http/Requests/LimousineClass/Admin/LimousineClassChangeVisibilityRequest.php
Modules/Vehicles/app/Http/Requests/LimousineClass/Admin/LimousineClassCreateRequest.php
Modules/Vehicles/app/Http/Requests/LimousineClass/Admin/LimousineClassUpdateRequest.php
Modules/Vehicles/app/Http/Requests/LimousineClass/Site/AvailableLimousineClassesRequest.php
Modules/Vehicles/app/Http/Requests/LimousinePrice/Admin/LimousinePriceCreateRequest.php
Modules/Vehicles/app/Http/Requests/LimousinePrice/Admin/LimousinePriceUpdateRequest.php
Modules/Vehicles/app/Http/Requests/RentalClass/Admin/RentalClassChangeVisibilityRequest.php
Modules/Vehicles/app/Http/Requests/RentalClass/Admin/RentalClassCreateRequest.php
Modules/Vehicles/app/Http/Requests/RentalClass/Admin/RentalClassUpdateRequest.php
Modules/Vehicles/app/Http/Requests/RentalClass/Site/GetAvailableRentalClassesRequest.php
Modules/Vehicles/app/Http/Requests/Vehicle/Admin/AvailableVehiclesRequest.php
Modules/Vehicles/app/Http/Requests/Vehicle/Admin/GetAvailableRentalClassesRequest.php
Modules/Vehicles/app/Http/Requests/Vehicle/Admin/VehicleCreateRequest.php
Modules/Vehicles/app/Http/Requests/Vehicle/Admin/VehicleUpdateRequest.php
Modules/Vehicles/app/Http/Resources/LimousineClass/Admin/LimousineClassResource.php
Modules/Vehicles/app/Http/Resources/LimousineClass/Site/AvailableLimousineClassResource.php
Modules/Vehicles/app/Http/Resources/LimousineClass/Site/LimousineClassResource.php
Modules/Vehicles/app/Http/Resources/LimousineClassVehicle/Admin/LimousineClassVehicleResource.php
Modules/Vehicles/app/Http/Resources/LimousinePricingPeriod/Admin/LimousinePriceResource.php
Modules/Vehicles/app/Http/Resources/LimousinePricingPeriod/Admin/LimousinePricingPeriodResource.php
Modules/Vehicles/app/Http/Resources/RentalClass/Admin/ListRentalClassResource.php
Modules/Vehicles/app/Http/Resources/RentalClass/Admin/PricingPeriodRentalClassResource.php
Modules/Vehicles/app/Http/Resources/RentalClass/Admin/RentalClassResource.php
Modules/Vehicles/app/Http/Resources/RentalClass/Admin/RentalPriceResource.php
Modules/Vehicles/app/Http/Resources/RentalClass/Site/AvailableRentalClassResource.php
Modules/Vehicles/app/Http/Resources/RentalClass/Site/RentalClassResource.php
Modules/Vehicles/app/Http/Services/LimousineClass/Admin/LimousineClassService.php
Modules/Vehicles/app/Http/Services/LimousineClass/Site/LimousineClassService.php
Modules/Vehicles/app/Http/Services/LimousinePrice/Admin/LimousinePriceService.php
Modules/Vehicles/app/Http/Services/RentalClass/Admin/RentalClassService.php
Modules/Vehicles/app/Http/Services/RentalClass/Site/RentalClassService.php
Modules/Vehicles/app/Http/Services/RentalPrice/Admin/RentalPriceService.php
Modules/Vehicles/app/Http/Services/Vehicle/Admin/VehicleService.php
Modules/Vehicles/app/Models/LimousineClass.php
Modules/Vehicles/app/Models/LimousineClassTranslation.php
Modules/Vehicles/app/Models/LimousinePrice.php
Modules/Vehicles/app/Models/LimousinePricingPeriod.php
Modules/Vehicles/app/Models/RentalClass.php
Modules/Vehicles/app/Models/RentalClassTranslation.php
Modules/Vehicles/app/Models/RentalPrice.php
Modules/Vehicles/app/Models/Vehicle.php
Modules/Vehicles/app/Models/VehicleType.php
Modules/Vehicles/database/migrations/2025_06_01_000005_create_vehicles_table.php
Modules/Vehicles/database/migrations/2025_06_01_000009_create_limousine_classes_table.php
Modules/Vehicles/database/migrations/2025_06_01_000009_create_limousine_prices_table.php
Modules/Vehicles/database/migrations/2025_06_01_000010_create_limousine_pricing_periods_table.php
Modules/Vehicles/database/migrations/2025_06_01_000011_create_limousine_class_vehicle_table.php
Modules/Vehicles/database/migrations/2025_06_28_000009_create_limousine_class_translations_table.php
Modules/Vehicles/database/migrations/2025_06_28_000009_create_rental_classes_table.php
Modules/Vehicles/database/migrations/2025_06_28_000010_create_rental_class_translations_table.php
Modules/Vehicles/database/migrations/2025_06_28_000010_create_rental_prices_table.php
Modules/Vehicles/database/migrations/2025_06_28_000012_create_rental_class_vehicles_table.php
Modules/Vehicles/database/migrations/2025_10_29_000001_add_vehicle_type_id_to_rental_classes_table.php
Modules/Vehicles/database/migrations/2025_11_05_000001_add_class_foreign_keys_to_vehicles_table.php
Modules/Vehicles/database/migrations/2025_11_05_000003_drop_pivot_tables.php
Modules/Vehicles/database/migrations/2025_11_15_205054_add_vehicle_type_id_to_limousine_classes_table.php
Modules/Vehicles/database/migrations/2026_02_08_131010_add_image_id_column_to_limousine_class_table.php
Modules/Vehicles/database/migrations/2026_02_08_131031_add_image_id_column_to_rental_class_table.php
Modules/Vehicles/database/migrations/2026_05_05_000001_rename_eight_hour_to_ten_hour_price.php
Modules/Vehicles/database/migrations/2026_05_17_120000_add_similar_hover_text_to_classes_translations_tables.php
Modules/Vehicles/database/migrations/2026_08_10_000001_add_is_visible_column_to_rental_classes_table.php
Modules/Vehicles/database/migrations/2026_08_10_000002_add_is_visible_column_to_limousine_classes_table.php
Modules/Vehicles/database/seeders/LimousineClassSeeder.php
Modules/Vehicles/database/seeders/LimousinePriceSeeder.php
Modules/Vehicles/database/seeders/LimousinePricingPeriodSeeder.php
Modules/Vehicles/database/seeders/RentalClassSeeder.php
Modules/Vehicles/database/seeders/RentalPriceSeeder.php
Modules/Vehicles/database/seeders/RentalPricingPeriodSeeder.php
Modules/Vehicles/database/seeders/VehicleSeeder.php
Modules/Vehicles/database/seeders/VehicleTypeSeeder.php
Modules/Vehicles/database/seeders/VehiclesDatabaseSeeder.php
Modules/Vehicles/resources/lang/ar/LimousinePrice.php
Modules/Vehicles/resources/lang/ar/RentalPrice.php
Modules/Vehicles/resources/lang/ar/Vehicle.php
Modules/Vehicles/resources/lang/en/LimousinePrice.php
Modules/Vehicles/resources/lang/en/RentalPrice.php
Modules/Vehicles/resources/lang/en/Vehicle.php
Modules/Vehicles/routes/admin.php
Modules/Vehicles/routes/api.php
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Models/RentalClass.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Vehicles\Models;
4	
5	use Modules\Setting\Models\Amenity;
6	use Illuminate\Database\Eloquent\Model;
7	use Modules\Booking\Models\RentalBooking;
8	use Illuminate\Database\Eloquent\Relations\HasMany;
9	use Modules\Vehicles\Models\RentalClassTranslation;
10	use Illuminate\Database\Eloquent\Relations\BelongsTo;
11	use Illuminate\Database\Eloquent\Factories\HasFactory;
12	use Illuminate\Database\Eloquent\Relations\MorphToMany;
13	use Illuminate\Database\Eloquent\Relations\HasOne;
14	use Modules\Media\Models\Media;
15	use App\Http\Traits\UploadFileTrait;
16	
17	class RentalClass extends Model
18	{
19	    use HasFactory, UploadFileTrait;
20	
21	    protected $fillable = [
22	        'vehicle_type_id',
23	        'extra_driver_price',
24	        'basic_insurance',
25	        'deposit_on_pickup',
26	        'full_coverage',
27	        'full_coverage_min_days',
28	        'image_id',
29	        'is_visible',
30	    ];
31	
32	    protected $casts = [
33	        'extra_driver_price' => 'decimal:2',
34	        'basic_insurance' => 'float',
35	        'deposit_on_pickup' => 'float',
36	        'full_coverage' => 'float',
37	        'full_coverage_min_days' => 'integer',
38	        'is_visible' => 'boolean',
39	    ];
40	
41	    public array $preventDeletionRelations = ['vehicles', 'rentalbookings'];
42	    public array $allowDeletionRelation = [];
43	    public array $relationsToBeDeleted = ['RentalPrices', 'translations'];
44	
45	    public function RentalPrices(): HasMany
46	    {
47	        return $this->hasMany(RentalPrice::class);
48	    }
49	
50	    public function vehicles(): HasMany
51	    {
52	        return $this->hasMany(Vehicle::class);
53	    }
54	
55	    public function rentalbookings(): HasMany
56	    {
57	        return $this->hasMany(RentalBooking::class);
58	    }
59	
60	    public function translations(): HasMany
61	    {
62	        return $this->hasMany(RentalClassTranslation::class);
63	    }
64	
65	    public function activeTranslation(): HasOne
66	    {
67	        $language_id = session('language_id');
68	        return $this->hasOne(RentalClassTranslation::class)->where('language_id', $language_id);
69	    }
70	
71	    public function amenities(): MorphToMany
72	    {
73	        return $this->morphToMany(
74	            Amenity::class,
75	            'booking_class',
76	            'class_amenity'
77	        );
78	    }
79	
80	    public function vehicleType(): BelongsTo
81	    {
82	        return $this->belongsTo(VehicleType::class);
83	    }
84	
85	    public function similarImages()
86	    {
87	        return $this->morphToMany(Media::class, 'class', 'class_similar_images')
88	            ->withPivot('order')
89	            ->orderBy('class_similar_images.order');
90	    }
91	}
92	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Models/LimousineClass.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Vehicles\Models;
4	
5	use App\Http\Traits\Translatable;
6	use Illuminate\Database\Eloquent\Factories\HasFactory;
7	use Illuminate\Database\Eloquent\Model;
8	use Illuminate\Database\Eloquent\Relations\BelongsTo;
9	use Illuminate\Database\Eloquent\Relations\HasMany;
10	use Illuminate\Database\Eloquent\Relations\HasManyThrough;
11	use Illuminate\Database\Eloquent\Relations\HasOne;
12	use Illuminate\Database\Eloquent\Relations\MorphToMany;
13	use Modules\Booking\Models\LimousineBooking;
14	use Modules\Setting\Models\Amenity;
15	use Modules\Media\Models\Media;
16	use App\Http\Traits\UploadFileTrait;
17	
18	class LimousineClass extends Model
19	{
20	    use HasFactory, Translatable, UploadFileTrait;
21	
22	    protected $guarded = [];
23	
24	    protected $casts = [
25	        'is_visible' => 'boolean',
26	    ];
27	
28	    protected $translatable = ['name', 'description', 'similar_hover_text'];
29	
30	    public array $preventDeletionRelations = ['limousineBookings', 'vehicles'];
31	    public array $relationsToBeDeleted = ['translations', 'pricingPeriods', 'limousinePrice'];
32	    public function translations(): HasMany
33	    {
34	        return $this->hasMany(LimousineClassTranslation::class);
35	    }
36	
37	    public function activeTranslation(): HasOne
38	    {
39	        $language_id = session('language_id');
40	        return $this->hasOne(LimousineClassTranslation::class)->where('language_id', $language_id);
41	    }
42	
43	    public function pricingPeriods(): HasManyThrough
44	    {
45	        return $this->hasManyThrough(
46	            LimousinePricingPeriod::class,  // Final model
47	            LimousinePrice::class, // Intermediate model
48	            'parent_model_id',     // Foreign key on limousine_prices table
49	            'limousine_price_id',  // Foreign key on pricing_periods table
50	            'id',                  // Local key on parent model
51	            'id'                   // Local key on limousine_prices table
52	        );
53	    }
54	
55	    public function limousinePrice(): HasMany
56	    {
57	        return $this->hasMany(LimousinePrice::class);
58	    }
59	
60	    public function vehicles(): HasMany
61	    {
62	        return $this->hasMany(Vehicle::class);
63	    }
64	
65	    public function limousineBookings(): HasMany
66	    {
67	        return $this->hasMany(LimousineBooking::class);
68	    }
69	
70	    public function amenities(): MorphToMany
71	    {
72	        return $this->morphToMany(
73	            Amenity::class,
74	            'booking_class',
75	            'class_amenity'
76	        );
77	    }
78	
79	    public function vehicleType(): BelongsTo
80	    {
81	        return $this->belongsTo(VehicleType::class);
82	    }
83	
84	    public function similarImages()
85	    {
86	        return $this->morphToMany(Media::class, 'class', 'class_similar_images')
87	            ->withPivot('order')
88	            ->orderBy('class_similar_images.order');
89	    }
90	}
91	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Models/Vehicle.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Vehicles\Models;
4	
5	use Modules\Media\Models\Media;
6	use Modules\Setting\Models\Office;
7	use Illuminate\Database\Eloquent\Model;
8	use Illuminate\Database\Eloquent\Builder;
9	use Modules\Booking\Models\RentalBookingTrip;
10	use Modules\Booking\Models\LimousineBookingTrip;
11	use Illuminate\Database\Eloquent\Relations\HasMany;
12	use Illuminate\Database\Eloquent\Relations\BelongsTo;
13	use Illuminate\Database\Eloquent\Factories\HasFactory;
14	use Illuminate\Database\Eloquent\Relations\BelongsToMany;
15	use Illuminate\Database\Eloquent\Relations\HasOne;
16	
17	class Vehicle extends Model
18	{
19	    use HasFactory;
20	
21	    protected $fillable = [
22	        'maker_id',
23	        'car_model_id',
24	        'office_id',
25	        'supplier_id',
26	        'vehicle_type_id',
27	        'rental_class_id',
28	        'limousine_class_id',
29	        'registration_number',
30	        'color',
31	        'year',
32	        'service_type',
33	        'ownership_type',
34	        'status',
35	        'contract_start_date',
36	        'contract_end_date',
37	        'license_holder_name',
38	    ];
39	
40	    protected $appends = ['name'];
41	
42	    public function getNameAttribute()
43	    {
44	        $translation = $this->translations->first();
45	        if ($translation && $translation->name) {
46	            return $translation->name;
47	        }
48	
49	        $makerName = $this->maker->translations->first()->name ?? '';
50	        $modelName = $this->model->translations->first()->name ?? '';
51	
52	        return trim("{$makerName} {$modelName} {$this->year}");
53	    }
54	
55	    protected $casts = [
56	        'year' => 'integer',
57	        'contract_start_date' => 'date',
58	        'contract_end_date' => 'date',
59	        'created_at' => 'datetime',
60	        'updated_at' => 'datetime'
61	    ];
62	
63	    public array $preventDeletionRelations = ['limousineClass', 'rentalClass'];
64	    public array $allowDeletionRelation = ['maker', 'model', 'office', 'supplier', 'vehicleType'];
65	    public array $relationsToBeDeleted = ['translations', 'maintenanceHistory', 'attachments'];
66	
67	    public function translations(): HasMany
68	    {
69	        return $this->hasMany(VehicleTranslation::class);
70	    }
71	
72	    public function activeTranslation(): HasOne
73	    {
74	        $language_id = session('language_id', 1);
75	        return $this->hasOne(VehicleTranslation::class)->where('language_id', $language_id);
76	    }
77	
78	    public function maker(): BelongsTo
79	    {
80	        return $this->belongsTo(Maker::class);
81	    }
82	
83	    public function model(): BelongsTo
84	    {
85	        return $this->belongsTo(CarModel::class, 'car_model_id');
86	    }
87	
88	    public function office(): BelongsTo
89	    {
90	        return $this->belongsTo(Office::class);
91	    }
92	
93	    public function supplier(): BelongsTo
94	    {
95	        return $this->belongsTo(Supplier::class);
96	    }
97	
98	    public function vehicleType(): BelongsTo
99	    {
100	        return $this->belongsTo(VehicleType::class);
101	    }
102	
103	    public function maintenanceHistory(): HasMany
104	    {
105	        return $this->hasMany(VehicleMaintenanceHistory::class);
106	    }
107	
108	    public function latestMaintenanceHistory(): HasOne
109	    {
110	        return $this->hasOne(VehicleMaintenanceHistory::class)->latestOfMany();
111	    }
112	
113	    public function attachments(): HasMany
114	    {
115	        return $this->hasMany(VehicleAttachment::class);
116	    }
117	
118	    public function media(): BelongsToMany
119	    {
120	        return $this->belongsToMany(Media::class, 'vehicle_attachments', 'vehicle_id', 'media_id')
121	            ->withPivot('type');
122	    }
123	
124	    public function limousineClass(): BelongsTo
125	    {
126	        return $this->belongsTo(LimousineClass::class);
127	    }
128	
129	    public function rentalClass(): BelongsTo
130	    {
131	        return $this->belongsTo(RentalClass::class);
132	    }
133	
134	    public function rentalBookingTrips(): HasMany
135	    {
136	        return $this->hasMany(RentalBookingTrip::class);
137	    }
138	
139	    public function limousineBookingTrips(): HasMany
140	    {
141	        return $this->hasMany(LimousineBookingTrip::class);
142	    }
143	
144	    // Scopes
145	    public function scopeAvailable(Builder $query): Builder
146	    {
147	        return $query->where('status', 'available');
148	    }
149	
150	    public function scopeBooked(Builder $query): Builder
151	    {
152	        return $query->where('status', 'booked');
153	    }
154	
155	    public function scopeInMaintenance(Builder $query): Builder
156	    {
157	        return $query->where('status', 'maintenance');
158	    }
159	
160	    public function scopeLimousineService(Builder $query): Builder
161	    {
162	        return $query->where('service_type', 'limousine_only')
163	            ->orWhere('service_type', 'both_services');
164	    }
165	
166	    public function scopeRentalService(Builder $query): Builder
167	    {
168	        return $query->where('service_type', 'rental_only')
169	            ->orWhere('service_type', 'both_services');
170	    }
171	
172	    public function scopeOwnedByEcral(Builder $query): Builder
173	    {
174	        return $query->where('ownership_type', 'owned_by_ecral');
175	    }
176	
177	    public function scopeOwnedBySupplier(Builder $query): Builder
178	    {
179	        return $query->where('ownership_type', 'owned_by_supplier');
180	    }
181	
182	    public function scopeByOffice(Builder $query, int $officeId): Builder
183	    {
184	        return $query->where('office_id', $officeId);
185	    }
186	
187	    public function scopeByMaker(Builder $query, int $makerId): Builder
188	    {
189	        return $query->where('maker_id', $makerId);
190	    }
191	
192	    public function scopeByModel(Builder $query, int $modelId): Builder
193	    {
194	        return $query->where('car_model_id', $modelId);
195	    }
196	
197	    public function scopeByVehicleType(Builder $query, int $vehicleTypeId): Builder
198	    {
199	        return $query->where('vehicle_type_id', $vehicleTypeId);
200	    }
201	
202	    public function scopeByYear(Builder $query, int $year): Builder
203	    {
204	        return $query->where('year', $year);
205	    }
206	
207	    public function scopeByYearRange(Builder $query, int $fromYear, int $toYear): Builder
208	    {
209	        return $query->whereBetween('year', [$fromYear, $toYear]);
210	    }
211	
212	    public function scopeOfServiceType($query, $type): Builder
213	    {
214	        return $query->where('service_type', $type);
215	    }
216	
217	    public function scopeOfOwnershipType($query, $type): Builder
218	    {
219	        return $query->where('ownership_type', $type);
220	    }
221	
222	    public function scopeOfStatus($query, $status): Builder
223	    {
224	        return $query->where('status', $status);
225	    }
226	
227	    public function scopeWithActiveContracts($query): Builder
228	    {
229	        return $query->whereNotNull('contract_start_date')
230	            ->whereNotNull('contract_end_date')
231	            ->where('contract_start_date', '<=', now())
232	            ->where('contract_end_date', '>=', now());
233	    }
234	
235	    // Helper methods for service type validation
236	    public function canBeAssignedToRentalClass(): bool
237	    {
238	        return in_array($this->service_type, ['rental_only', 'both_services']);
239	    }
240	
241	    public function canBeAssignedToLimousineClass(): bool
242	    {
243	        return in_array($this->service_type, ['limousine_only', 'both_services']);
244	    }
245	
246	    public function isAlreadyAssignedToRentalClass(?int $excludeClassId = null): bool
247	    {
248	        if ($excludeClassId && $this->rental_class_id == $excludeClassId) {
249	            return false;
250	        }
251	        return !is_null($this->rental_class_id);
252	    }
253	
254	    public function isAlreadyAssignedToLimousineClass(?int $excludeClassId = null): bool
255	    {
256	        if ($excludeClassId && $this->limousine_class_id == $excludeClassId) {
257	            return false;
258	        }
259	        return !is_null($this->limousine_class_id);
260	    }
261	}
262	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Controllers/Site/RentalClassController.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Vehicles\Http\Controllers\Site;
4	
5	use App\Http\Controllers\Controller;
6	use Modules\Vehicles\Http\Requests\RentalClass\Site\GetAvailableRentalClassesRequest;
7	use Modules\Vehicles\Http\Resources\RentalClass\Site\AvailableRentalClassResource;
8	use Modules\Vehicles\Http\Services\RentalClass\Site\RentalClassService;
9	use Modules\Vehicles\Http\Resources\VehicleType\Site\VehicleTypeResource;
10	
11	class RentalClassController extends Controller
12	{
13	    public function __construct(protected RentalClassService $rentalService)
14	    {
15	    }
16	
17	    public function getAvailableClasses(GetAvailableRentalClassesRequest $request)
18	    {
19	        try {
20	            $validatedData = $request->getValidatedData();
21	            $result = $this->rentalService->getAvailableRentalClasses($validatedData);
22	            if ($result['error']) {
23	                return $this->apiResponse(400, $result['message']);
24	            }
25	            $officeId = $this->rentalService->resolveOfficeId($validatedData);
26	            return $this->apiResponse(200, $result['message'], AvailableRentalClassResource::collection($result['data'])->additional(['office_id' => $officeId])->each->setOfficeId($officeId), null, $result['pagination']);
27	        } catch (\Exception $e) {
28	            return $this->apiResponse(500, __('Vehicles::RentalClass.error.general'));
29	        }
30	    }
31	
32	    public function usedVehicleTypes(GetAvailableRentalClassesRequest $request)
33	    {
34	        try {
35	            $requestData = $request->getValidatedData();
36	            // Ensure we get all rental classes by setting a high per_page value
37	            $requestData['per_page'] = 1000;
38	
39	            $rentalClasses = $this->rentalService->getAvailableRentalClasses($requestData);
40	            $usedVehicleTypes = collect($rentalClasses['data'])->pluck('vehicle_type_id')->toArray();
41	            $result = $this->rentalService->usedVehicleTypes($usedVehicleTypes);
42	            if ($result['error']) {
43	                return $this->apiResponse(400, $result['message']);
44	            }
45	
46	            return $this->apiResponse(200, $result['message'], VehicleTypeResource::collection($result['data']));
47	        } catch (\Exception $e) {
48	            return $this->apiResponse(500, __('Vehicles::RentalClass.error.general'));
49	        }
50	    }
51	
52	    public function getClassSimilarImages(int $id)
53	    {
54	        $result = $this->rentalService->getClassSimilarImages($id);
55	        if ($result['error']) {
56	            return $this->apiResponse(400, $result['message']);
57	        }
58	
59	        return $this->apiResponse(200, $result['message'], $result['data']);
60	    }
61	}
62	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Controllers/Site/LimousineClassController.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Vehicles\Http\Controllers\Site;
4	
5	use App\Http\Controllers\Controller;
6	use Exception;
7	use Modules\Booking\Http\Services\Admin\MapService;
8	use Modules\Vehicles\Http\Requests\LimousineClass\Site\AvailableLimousineClassesRequest;
9	use Modules\Vehicles\Http\Resources\LimousineClass\Site\AvailableLimousineClassResource;
10	use Modules\Vehicles\Http\Services\LimousineClass\Site\LimousineClassService;
11	use Modules\Vehicles\Http\Resources\VehicleType\Site\VehicleTypeResource;
12	
13	class LimousineClassController extends Controller
14	{
15	    public function __construct(protected LimousineClassService $limousineClassService, protected MapService $mapService) {}
16	
17	    public function getAvailableClasses(AvailableLimousineClassesRequest $request)
18	    {
19	        try {
20	            $validatedData = $request->validated();
21	            $result = $this->limousineClassService->getAvailableLimousineClasses($validatedData);
22	            if ($result['error']) {
23	                return $this->apiResponse(400, $result['message']);
24	            }
25	            $officeId = $this->limousineClassService->resolveOfficeId($validatedData);
26	            $distance = $this->limousineClassService->calculateInitialDistance($validatedData)['distance'];
27	            request()->merge([
28	                'distance' => $distance,
29	                'office_id' => $officeId
30	            ]);
31	            return $this->apiResponse(200, $result['message'], AvailableLimousineClassResource::collection($result['data']), null, $result['pagination']);
32	        } catch (Exception $e) {
33	            return $this->apiResponse(500, __('Vehicles::RentalClass.error.general'));
34	        }
35	    }
36	
37	    public function getClassSimilarImages(int $id)
38	    {
39	        $result = $this->limousineClassService->getClassSimilarImages($id);
40	        if ($result['error']) {
41	            return $this->apiResponse(400, $result['message']);
42	        }
43	
44	        return $this->apiResponse(200, $result['message'], $result['data']);
45	    }
46	
47	    public function usedVehicleTypes(AvailableLimousineClassesRequest $request)
48	    {
49	        try {
50	            $requestData = $request->validated();
51	            $requestData['per_page'] = 1000;
52	            $rentalClasses = $this->limousineClassService->getAvailableLimousineClasses($requestData);
53	            $data = $rentalClasses['data'] ?? null;
54	            $usedVehicleTypes = collect($data)->pluck('vehicle_type_id')->toArray();
55	            $result = $this->limousineClassService->usedVehicleTypes($usedVehicleTypes);
56	            if ($result['error']) {
57	                return $this->apiResponse(400, $result['message']);
58	            }
59	
60	            return $this->apiResponse(200, $result['message'], VehicleTypeResource::collection($result['data']));
61	        } catch (Exception $e) {
62	            return $this->apiResponse(500, __('Vehicles::RentalClass.error.general'));
63	        }
64	    }
65	}
66	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/routes/api.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	use Illuminate\Support\Facades\Route;
4	use Modules\Vehicles\Http\Controllers\Site\LimousineClassController;
5	use Modules\Vehicles\Http\Controllers\Site\RentalClassController;
6	
7	/*
8	 *--------------------------------------------------------------------------
9	 * API Routes
10	 *--------------------------------------------------------------------------
11	 *
12	 * Here is where you can register API routes for your application. These
13	 * routes are loaded by the RouteServiceProvider within a group which
14	 * is assigned the "api" middleware group. Enjoy building your API!
15	 *
16	 */
17	
18	Route::prefix('rental-classes')->group(function () {
19	    Route::get('available', [RentalClassController::class, 'getAvailableClasses']);
20	    Route::get('/{id}/popup-images', [RentalClassController::class, 'getClassSimilarImages']);
21	    Route::get('used/vehicle-types', [RentalClassController::class, 'usedVehicleTypes']);
22	});
23	
24	Route::prefix('limousine-classes')->group(function () {
25	    Route::get('available', [LimousineClassController::class, 'getAvailableClasses']);
26	    Route::get('/{id}/popup-images', [LimousineClassController::class, 'getClassSimilarImages']);
27	    Route::get('used/vehicle-types', [LimousineClassController::class, 'usedVehicleTypes']);
28	});
29	
```

## 🤖 كلود

Now let's dig into the service layer, which is the core logic.

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Services/RentalClass/Site/RentalClassService.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Vehicles\Http\Services\RentalClass\Site;
4	
5	use App\Http\Traits\UploadFileTrait;
6	use Exception;
7	use Illuminate\Support\Facades\Log;
8	use Modules\Booking\Http\Services\Admin\MapService;
9	use Modules\Vehicles\Http\Repositories\RentalClassRepository;
10	use Modules\Setting\Http\Repositories\OfficeRepository;
11	use Modules\Setting\Http\Repositories\AirportRepository;
12	use Modules\Setting\Http\Repositories\CityRepository;
13	
14	class RentalClassService
15	{
16	    use UploadFileTrait;
17	    public function __construct(
18	        protected RentalClassRepository $rentalClassRepository,
19	        protected OfficeRepository $officeRepository,
20	        protected AirportRepository $airportRepository,
21	        protected CityRepository $cityRepository,
22	        protected MapService $mapService
23	    ) {
24	    }
25	
26	    /**
27	     * Get available rental classes based on location (office/city/airport) and date range
28	     */
29	    public function getAvailableRentalClasses($request)
30	    {
31	        try {
32	            $start_date = $request['start_date'];
33	            $end_date = $request['end_date'];
34	
35	            // Determine office_id based on provided location parameters
36	            $office_id = $this->resolveOfficeId($request);
37	
38	            if (!$office_id) {
39	                return [
40	                    'data' => null,
41	                    'error' => true,
42	                    'message' => __('Vehicles::RentalClass.error.office_not_found')
43	                ];
44	            }
45	
46	            $rentalClasses = $this->rentalClassRepository->getAvailableClassesForDateRange(
47	                $office_id,
48	                $start_date,
49	                $end_date,
50	                $request['vehicle_type_id'] ?? null,
51	                $request['sort_by'] ?? null,
52	                $request['per_page'] ?? 10
53	            );
54	
55	            return [
56	                'data' => $rentalClasses->items(),
57	                'pagination' => [
58	                    'total' => $rentalClasses->total(),
59	                    'per_page' => $rentalClasses->perPage(),
60	                    'current_page' => $rentalClasses->currentPage(),
61	                    'last_page' => $rentalClasses->lastPage(),
62	                    'total_pages' => $rentalClasses->lastPage(),
63	                ],
64	                'error' => false,
65	                'message' => __('Vehicles::RentalClass.success')
66	            ];
67	        } catch (Exception $e) {
68	            Log::error('Error getting available rental classes: ' . $e->getMessage());
69	
70	            return [
71	                'data' => null,
72	                'error' => true,
73	                'message' => __('Vehicles::RentalClass.error.fetch_failed')
74	            ];
75	        }
76	    }
77	
78	    /**
79	     * Resolve office_id from different location parameters
80	     */
81	    public function resolveOfficeId($request)
82	    {
83	        if (!empty($request['office_id'])) {
84	            return $request['office_id'];
85	        }
86	        if (!empty($request['pickup_latitude']) && !empty($request['pickup_longitude'])) {
87	            return $this->mapService->getNearestOfficeByDistance($request['pickup_latitude'], $request['pickup_longitude'])?->id;
88	        }
89	        if (!empty($request['airport_id'])) {
90	            $airport = $this->airportRepository->findById($request['airport_id']);
91	            if ($airport?->city) {
92	                return $this->officeRepository->findByColumn('city_id', $airport->city->id)?->id;
93	            }
94	        }
95	        if (!empty($request['city_id'])) {
96	            $city = $this->cityRepository->findById($request['city_id']);
97	            if ($city->type === 'operational') {
98	                return $city->offices()->first()->id;
99	            } else {
100	                return $city->parentCity->offices()->first()->id;
101	            }
102	        }
103	        return null;
104	    }
105	
106	    public function usedVehicleTypes($usedVehicleTypes)
107	    {
108	        try {
109	            $usedVehicleTypes = $this->rentalClassRepository->getUsedVehicleTypes($usedVehicleTypes);
110	
111	            return [
112	                'data' => $usedVehicleTypes,
113	                'error' => false,
114	                'message' => __('Vehicles::RentalClass.used_vehicle_types_retrieved_successfully')
115	            ];
116	        } catch (Exception $e) {
117	            Log::error('Error getting used vehicle types: ' . $e->getMessage());
118	
119	            return [
120	                'data' => null,
121	                'error' => true,
122	                'message' => __('Vehicles::RentalClass.error.used_vehicle_types_fetch_failed')
123	            ];
124	        }
125	    }
126	
127	    public function getClassSimilarImages($id)
128	    {
129	        $rentalClassImages = $this->rentalClassRepository->findById($id, ['similarImages']);
130	        if (!$rentalClassImages) {
131	            return [
132	                'error' => true,
133	                'message' => __('Vehicles::RentalClass.failed')
134	            ];
135	        }
136	
137	        $images = collect();
138	        $vehicleImages = $rentalClassImages->similarImages?->map(function ($image) {
139	            return $this->getImageData($image->id);
140	        });
141	        $images = $images->merge($vehicleImages);
142	
143	        return [
144	            'data' => $images,
145	            'error' => false,
146	            'message' => __('Vehicles::RentalClass.success')
147	        ];
148	    }
149	}
150	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Services/LimousineClass/Site/LimousineClassService.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Vehicles\Http\Services\LimousineClass\Site;
4	
5	use App\Http\Traits\UploadFileTrait;
6	use Exception;
7	use Illuminate\Support\Facades\Log;
8	use Modules\Booking\Http\Services\Admin\MapService;
9	use Modules\Vehicles\Enums\LimousineServiceTypeEnum;
10	use Modules\Vehicles\Http\Repositories\LimousineClassRepository;
11	use Modules\Setting\Http\Repositories\AirportRepository;
12	use Modules\Setting\Http\Repositories\AreaRepository;
13	use Modules\Setting\Http\Repositories\CityRepository;
14	use Modules\Setting\Http\Repositories\OfficeRepository;
15	
16	class LimousineClassService
17	{
18	    use UploadFileTrait;
19	    public function __construct(
20	        protected LimousineClassRepository $limousineClassRepository,
21	        protected OfficeRepository $officeRepository,
22	        protected AirportRepository $airportRepository,
23	        protected CityRepository $cityRepository,
24	        protected AreaRepository $areaRepository,
25	        protected MapService $mapService
26	    ) {}
27	
28	    public function getAvailableLimousineClasses($request)
29	    {
30	        try {
31	            $office_id = $this->resolveOfficeId($request);
32	
33	            if (!$office_id) {
34	                return [
35	                    'data' => null,
36	                    'error' => true,
37	                    'message' => __('Vehicles::RentalClass.error.office_not_found')
38	                ];
39	            }
40	
41	            // Calculate distance and duration if not provided for travel trips
42	            if (($request['booking_type'] ?? null) == LimousineServiceTypeEnum::TRAVEL->value && !isset($request['distance'])) {
43	                $distanceData = $this->calculateInitialDistance($request);
44	                if ($distanceData['distance']) {
45	                    $request['distance'] = $distanceData['distance'];
46	                    request()->merge(['distance' => $distanceData['distance']]);
47	                }
48	            }
49	
50	            $LimousineClasses = $this->limousineClassRepository->getAvailableClassesBasedOnOffice(
51	                $office_id,
52	                $request['pickup_date'],
53	                $request['vehicle_type_id'] ?? null,
54	                $request['sort_by'] ?? null,
55	                $request['per_page'] ?? 10,
56	                $request['booking_type'] ?? null,
57	                $request['distance'] ?? null,
58	                $request['duration'] ?? null,
59	                $request['trip_type'] ?? null,
60	                true
61	            );
62	
63	            return [
64	                'data' => $LimousineClasses->items(),
65	                'pagination' => [
66	                    'total' => $LimousineClasses->total(),
67	                    'per_page' => $LimousineClasses->perPage(),
68	                    'current_page' => $LimousineClasses->currentPage(),
69	                    'last_page' => $LimousineClasses->lastPage(),
70	                    'total_pages' => $LimousineClasses->lastPage(),
71	                ],
72	                'error' => false,
73	                'message' => __('Vehicles::RentalClass.success')
74	            ];
75	        } catch (Exception $e) {
76	            Log::error('Error getting available rental classes: ' . $e->getMessage());
77	
78	            return [
79	                'data' => null,
80	                'error' => true,
81	                'message' => __('Vehicles::RentalClass.error.fetch_failed')
82	            ];
83	        }
84	    }
85	
86	    public function getClassSimilarImages($id)
87	    {
88	        $limousineClassImages = $this->limousineClassRepository->findById($id, ['similarImages']);
89	        if (!$limousineClassImages) {
90	            return [
91	                'error' => true,
92	                'message' => __('Vehicles::RentalClass.failed')
93	            ];
94	        }
95	
96	        $images = collect();
97	        $vehicleImages = $limousineClassImages->similarImages?->map(function ($image) {
98	            return $this->getImageData($image->id);
99	        });
100	        $images = $images->merge($vehicleImages);
101	
102	        return [
103	            'data' => $images,
104	            'error' => false,
105	            'message' => __('Vehicles::RentalClass.success')
106	        ];
107	    }
108	
109	    public function resolveOfficeId($request)
110	    {
111	        $bookingType = $request['booking_type'] ?? null;
112	
113	        if ($bookingType == LimousineServiceTypeEnum::CAIRO_RIDE->value) {
114	            if (!empty($request['city_id'])) {
115	                $office = $this->officeRepository->findByColumn('city_id', $request['city_id']);
116	                return $office?->id;
117	            }
118	            if (!empty($request['area_id'])) {
119	                $area = $this->areaRepository->findById($request['area_id']);
120	                if ($area?->city) {
121	                    $office = $this->officeRepository->findByColumn('city_id', $area->city->id);
122	                    return $office?->id;
123	                }
124	            }
125	        }
126	
127	        if ($bookingType == LimousineServiceTypeEnum::AIRPORT->value) {
128	            $tripDirection = $request['trip_direction'] ?? null;
129	            $airportID = $tripDirection == 'from_airport' ? $request['pickup_airport_id'] : $request['dropoff_airport_id'];
130	            if (!empty($airportID)) {
131	                $airport = $this->airportRepository->findById($airportID);
132	                if ($airport?->city) {
133	                    $office = $this->officeRepository->findByColumn('city_id', $airport->city->id);
134	                    return $office?->id;
135	                }
136	            }
137	            // if ($tripDirection == 'from_airport') {
138	            // }
139	            // if ($tripDirection == 'to_airport') {
140	            //     return $this->mapService->getNearestOfficeByDistance($request['pickup_latitude'], $request['pickup_longitude'])?->id;
141	            // }
142	        }
143	
144	        if ($bookingType == LimousineServiceTypeEnum::TRAVEL->value) {
145	            if (!empty($request['pickup_city_id'])) {
146	                $city = $this->cityRepository->findById($request['pickup_city_id']);
147	                if ($city->type === 'operational') {
148	                    $office = $this->officeRepository->findByColumn('city_id', $city->id);
149	                } else {
150	                    $office = $this->officeRepository->findByColumn('city_id', $city->parentCity->id);
151	                }
152	                return $office?->id;
153	            }
154	        }
155	
156	        return null;
157	    }
158	
159	    public function usedVehicleTypes($usedVehicleTypes)
160	    {
161	        try {
162	            $usedVehicleTypes = $this->limousineClassRepository->getUsedVehicleTypes($usedVehicleTypes);
163	
164	            return [
165	                'data' => $usedVehicleTypes,
166	                'error' => false,
167	                'message' => __('Vehicles::RentalClass.used_vehicle_types_retrieved_successfully')
168	            ];
169	        } catch (Exception $e) {
170	            Log::error('Error getting used vehicle types: ' . $e->getMessage());
171	
172	            return [
173	                'data' => null,
174	                'error' => true,
175	                'message' => __('Vehicles::RentalClass.error.used_vehicle_types_fetch_failed')
176	            ];
177	        }
178	    }
179	
180	    public function calculateInitialDistance($request)
181	    {
182	        $distance = null;
183	        $bookingType = $request['booking_type'] ?? null;
184	
185	        try {
186	            if ($bookingType == LimousineServiceTypeEnum::TRAVEL->value) {
187	                $pickupCityId = $request['pickup_city_id'] ?? null;
188	                $dropoffCityId = $request['dropoff_city_id'] ?? null;
189	
190	                if ($pickupCityId && $dropoffCityId) {
191	                    $pickupCity = $this->cityRepository->findById($pickupCityId);
192	                    $dropoffCity = $this->cityRepository->findById($dropoffCityId);
193	
194	                    // Get English names for API call
195	                    $pickupCityName = $pickupCity->translations()->where('language_id', 1)->first()?->name ?? $pickupCity->activeTranslation?->name;
196	                    $dropoffCityName = $dropoffCity->translations()->where('language_id', 1)->first()?->name ?? $dropoffCity->activeTranslation?->name;
197	
198	                    if ($pickupCityName && $dropoffCityName) {
199	                        $distanceResponse = $this->mapService->calculateDistanceByCityNames($pickupCityName, $dropoffCityName);
200	                        $distance = $distanceResponse['data']['distance'];
201	                    }
202	                }
203	            } elseif ($bookingType === LimousineServiceTypeEnum::AIRPORT->value) {
204	                $isFromAirport = $request['trip_direction'] === 'from_airport';
205	                if ($isFromAirport) {
206	                    $distanceData = [
207	                        'airport_id' => $request['pickup_airport_id'],
208	                        'destLat' => $request['dropoff_latitude'],
209	                        'destLng' => $request['dropoff_longitude'],
210	                    ];
211	                } else {
212	                    $distanceData = [
213	                        'airport_id' => $request['dropoff_airport_id'],
214	                        'destLat' => $request['pickup_latitude'],
215	                        'destLng' => $request['pickup_longitude'],
216	                    ];
217	                }
218	                $distanceResponse = $this->mapService->googleRouteCalculateDistance($distanceData);
219	                $distance = $distanceResponse['data']['distance'];
220	            }
221	        } catch (Exception $e) {
222	            Log::error('Error calculating initial distance: ' . $e->getMessage());
223	        }
224	
225	        return ['distance' => $distance];
226	    }
227	}
228	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Repositories/RentalClassRepository.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Vehicles\Http\Repositories;
4	
5	use App\Http\Abstract\BaseRepository;
6	use Modules\Vehicles\Models\RentalClassTranslation;
7	use Carbon\Carbon;
8	use Illuminate\Support\Facades\DB;
9	use Modules\Vehicles\Models\RentalClass;
10	
11	class RentalClassRepository extends BaseRepository
12	{
13	    protected const DEFAULT_CONDITIONS = [];
14	    protected const DEFAULT_RELATIONS = ['vehicles', 'translations', 'RentalPrices'];
15	
16	    public function __construct(RentalClass $model, RentalClassTranslation $translationModel)
17	    {
18	        parent::__construct($model, $translationModel);
19	    }
20	
21	    public function getAvailableClassesBasedOnOffice($office_id, $date)
22	    {
23	        return $this->Model
24	            ->whereHas('rentalPrices', function ($query) use ($office_id, $date) {
25	                $query->where('office_id', $office_id)
26	                    ->whereHas('pricingPeriods', function ($q) use ($date) {
27	                        $q->whereDate('start_date', '<=', $date)
28	                            ->whereDate('end_date', '>=', $date);
29	                    });
30	            })
31	            ->get();
32	    }
33	
34	    public function getAvailableClassesForDateRange($office_id, $start_date, $end_date, $vehicle_type_id = null, $sort_by = null, $per_page = null)
35	    {
36	        $query = $this->Model->with(['translations', 'amenities.translations', 'vehicles.media', 'vehicles.vehicleType.translations', 'rentalPrices.pricingPeriods', 'similarImages'])
37	            ->where('rental_classes.is_visible', true)
38	            ->when($vehicle_type_id, function ($q) use ($vehicle_type_id) {
39	                $q->where('vehicle_type_id', $vehicle_type_id);
40	            })
41	            ->whereHas('rentalPrices', function ($query) use ($office_id, $start_date, $end_date) {
42	                $query->where('office_id', $office_id)
43	                    ->whereHas('pricingPeriods', function ($q) use ($start_date, $end_date) {
44	                        $q->whereDate('start_date', '<=', $end_date)
45	                            ->whereDate('end_date', '>=', $start_date);
46	                    });
47	            })
48	            ->whereHas('vehicles', function ($query) use ($office_id) {
49	                $query->where('office_id', $office_id)
50	                    ->where('status', 'available');
51	            });
52	
53	        if ($vehicle_type_id !== null) {
54	            $query->where('rental_classes.vehicle_type_id', $vehicle_type_id);
55	        }
56	
57	        if (in_array($sort_by, ['cheapest', 'most_expensive'], true)) {
58	            $days = max(1, Carbon::parse($start_date)->diffInDays(Carbon::parse($end_date)));
59	
60	            $query->leftJoinSub(
61	                DB::table('rental_prices as rp')
62	                    ->join('rental_pricing_periods as rpp', 'rp.id', '=', 'rpp.rental_price_id')
63	                    ->where('rp.office_id', $office_id)
64	                    ->whereDate('rpp.start_date', '<=', $end_date)
65	                    ->whereDate('rpp.end_date', '>=', $start_date)
66	                    ->selectRaw("rp.rental_class_id, AVG(rpp.standard_package) * {$days} as base_price")
67	                    ->groupBy('rp.rental_class_id'),
68	                'price_calc',
69	                'rental_classes.id',
70	                '=',
71	                'price_calc.rental_class_id'
72	            )
73	                ->selectRaw("rental_classes.*, (COALESCE(price_calc.base_price, 0) + (COALESCE(rental_classes.basic_insurance, 0) * {$days})) as calculated_price");
74	        }
75	
76	        switch ($sort_by) {
77	            case 'most_popular':
78	                $query->withCount('rentalbookings')->orderByDesc('rentalbookings_count');
79	                break;
80	            case 'newest':
81	                $query->orderByDesc('rental_classes.created_at');
82	                break;
83	            case 'most_expensive':
84	                $query->orderByDesc('calculated_price');
85	                break;
86	            case 'cheapest':
87	                $query->orderBy('calculated_price');
88	                break;
89	        }
90	
91	        return $per_page ? $query->paginate($per_page) : $query->get();
92	    }
93	
94	    public function getUsedVehicleTypes($usedVehicleTypes)
95	    {
96	        return $this->Model
97	            ->with(['vehicleType.translations'])
98	            ->whereNotNull('vehicle_type_id')
99	            ->whereIn('vehicle_type_id', $usedVehicleTypes)
100	            ->distinct()
101	            ->get(['vehicle_type_id'])
102	            ->pluck('vehicleType')
103	            ->filter()
104	            ->unique('id')
105	            ->values();
106	    }
107	}
108	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Repositories/LimousineClassRepository.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Vehicles\Http\Repositories;
4	
5	use App\Http\Abstract\BaseRepository;
6	use Illuminate\Support\Facades\DB;
7	use Modules\Booking\Enums\TripStatusEnum;
8	use Modules\Vehicles\Enums\LimousineServiceTypeEnum;
9	use Modules\Vehicles\Enums\LimousineDurationEnum;
10	use Modules\Vehicles\Models\LimousineClass;
11	use Modules\Vehicles\Models\LimousineClassTranslation;
12	
13	class LimousineClassRepository extends BaseRepository
14	{
15	    public function __construct(LimousineClass $Model, LimousineClassTranslation $TranslationModel)
16	    {
17	        parent::__construct($Model, $TranslationModel);
18	    }
19	
20	    public function getAvailableClassesBasedOnOffice($office_id, $date, $vehicle_type_id = null, $sort_by = null, $per_page = null, $booking_type = null, $distance = null, $duration = null, $trip_type = null, $onlyVisible = false)
21	    {
22	        $query = $this->Model->with(['translations', 'amenities.translations', 'vehicles.media', 'vehicles.vehicleType.translations', 'limousinePrice.pricingPeriods', 'similarImages'])
23	            ->when($onlyVisible, function ($q) {
24	                $q->where('limousine_classes.is_visible', true);
25	            })
26	            ->whereHas('limousinePrice', function ($query) use ($office_id, $date) {
27	                $query->where('office_id', $office_id)
28	                    ->whereHas('pricingPeriods', function ($q) use ($date) {
29	                        $q->whereDate('start_date', '<=', $date)
30	                            ->whereDate('end_date', '>=', $date);
31	                    });
32	            })
33	            ->whereHas('vehicles', function ($query) use ($date) {
34	                $query->whereDoesntHave('limousineBookingTrips', function ($q) use ($date) {
35	                    $q->whereDate('date', $date)
36	                        ->whereIn('status', [TripStatusEnum::PENDING->value, TripStatusEnum::IN_PROGRESS->value]);
37	                });
38	            });
39	
40	        if ($vehicle_type_id !== null) {
41	            $query->where('vehicle_type_id', $vehicle_type_id);
42	        }
43	        if (in_array($sort_by, ['cheapest', 'most_expensive'], true)) {
44	            $priceColumn = 'lpp.one_hour_price';
45	            $multiplier = 1;
46	            if ($booking_type == LimousineServiceTypeEnum::CAIRO_RIDE->value && $duration) {
47	                $durationEnum = LimousineDurationEnum::from($duration);
48	                $priceColumn = 'lpp.' . $durationEnum->priceColumn();
49	            } elseif ($booking_type == LimousineServiceTypeEnum::AIRPORT->value) {
50	                $priceColumn = 'lpp.airport_price_per_kilometer';
51	                $multiplier = $distance ?? 1;
52	                if ($trip_type == 'round_trip') {
53	                    $multiplier *= 2;
54	                }
55	            } elseif ($booking_type == LimousineServiceTypeEnum::TRAVEL->value) {
56	                $priceColumn = 'lpp.travel_price_per_kilometer';
57	                $multiplier = $distance ?? 1;
58	            }
59	
60	            $query->leftJoinSub(
61	                DB::table('limousine_prices as lp')
62	                    ->join('limousine_pricing_periods as lpp', 'lp.id', '=', 'lpp.limousine_price_id')
63	                    ->where('lp.office_id', $office_id)
64	                    ->whereDate('lpp.start_date', '<=', $date)
65	                    ->whereDate('lpp.end_date', '>=', $date)
66	                    ->selectRaw("lp.limousine_class_id, AVG({$priceColumn} * {$multiplier}) as calculated_price")
67	                    ->groupBy('lp.limousine_class_id'),
68	                'price_calc',
69	                'limousine_classes.id',
70	                '=',
71	                'price_calc.limousine_class_id'
72	            )
73	                ->selectRaw('limousine_classes.*, price_calc.calculated_price');
74	        }
75	
76	        switch ($sort_by) {
77	            case 'most_popular':
78	                $query->withCount('limousineBookings')->orderByDesc('limousine_bookings_count');
79	                break;
80	            case 'newest':
81	                $query->orderByDesc('limousine_classes.created_at');
82	                break;
83	            case 'most_expensive':
84	                $query->orderByDesc('calculated_price');
85	                break;
86	            case 'cheapest':
87	                $query->orderBy('calculated_price');
88	                break;
89	        }
90	
91	        return $per_page ? $query->paginate($per_page) : $query->get();
92	    }
93	
94	    public function getUsedVehicleTypes($usedVehicleTypes)
95	    {
96	        return $this->Model
97	            ->with(['vehicleType.translations'])
98	            ->whereNotNull('vehicle_type_id')
99	            ->whereIn('vehicle_type_id', $usedVehicleTypes)
100	            ->distinct()
101	            ->get(['vehicle_type_id'])
102	            ->pluck('vehicleType')
103	            ->filter()
104	            ->unique('id')
105	            ->values();
106	    }
107	}
108	
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rn \"isVehicleAvailable\\|VehicleAvailability\\|scopeAvailable\\|availableVehicles\\|AvailableVehicles\\|isAvailable\\b\" Modules/ --include=\"*.php\" | grep -v \"/tests/\"",
  "description": "Search for vehicle availability checking logic"
}
```

<sub>↳ نتيجة أداة:</sub>

```
Modules/Booking/app/Http/Services/Admin/RentalBookingService.php:284:            $isAvailable = $this->vehicleService->isVehicleAvailable(
Modules/Booking/app/Http/Services/Admin/RentalBookingService.php:293:            if (!$isAvailable) {
Modules/Booking/app/Http/Services/Admin/RentalBookingService.php:499:                    $isVehicleAvailable = $this->vehicleService->isVehicleAvailable(
Modules/Booking/app/Http/Services/Admin/RentalBookingService.php:508:                    if (!$isVehicleAvailable) {
Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php:567:            $isAvailable = $this->vehicleService->isVehicleAvailable(
Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php:575:            if (!$isAvailable) {
Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php:653:                $isAvailable = $this->vehicleService->isDriverAvailable(
Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php:660:                if (!$isAvailable) {
Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php:674:                    $isAvailable = $this->vehicleService->isDriverAvailable(
Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php:681:                    if (!$isAvailable) {
Modules/Vehicles/app/Models/Vehicle.php:145:    public function scopeAvailable(Builder $query): Builder
Modules/Vehicles/app/Http/Repositories/VehicleRepository.php:26:    public function getAvailableVehicles($conditions, $with, $limit, $page, $skip, $sort)
Modules/Vehicles/app/Http/Requests/Vehicle/Admin/AvailableVehiclesRequest.php:8:class AvailableVehiclesRequest extends handlingResponseRequest
Modules/Vehicles/app/Http/Controllers/Admin/VehicleController.php:7:use Modules\Vehicles\Http\Requests\Vehicle\Admin\AvailableVehiclesRequest;
Modules/Vehicles/app/Http/Controllers/Admin/VehicleController.php:21:    public function pagination(AvailableVehiclesRequest $request)
Modules/Vehicles/app/Http/Services/Vehicle/Admin/VehicleService.php:41:        $data = $this->vehicleRepository->getAvailableVehicles($conditions, ['latestMaintenanceHistory'], $limit, $page, 0, $sort);
Modules/Vehicles/app/Http/Services/Vehicle/Admin/VehicleService.php:263:    public function isVehicleAvailable(int $vehicleId, string $startDate, string $endDate, ?int $excludeBookingId = null, ?string $excludeBookingType = null, bool $lockForUpdate = false): bool
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rn \"assignVehicle\\|AssignVehicle\" Modules/Booking --include=\"*.php\"",
  "description": "Search for assign vehicle logic in Booking module"
}
```

<sub>↳ نتيجة أداة:</sub>

```
Modules/Booking/app/Http/Requests/RentalBooking/Admin/AssignVehicleRequest.php:7:class AssignVehicleRequest extends handlingResponseRequest
Modules/Booking/app/Http/Requests/LimousineBooking/Admin/AssignVehicleRequest.php:7:class AssignVehicleRequest extends handlingResponseRequest
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:17:use Modules\Booking\Http\Requests\RentalBooking\Admin\AssignVehicleRequest;
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:79:    public function assignVehicle(AssignVehicleRequest $request, $id)
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:81:        $data = $this->rentalService->assignVehicle($request->validated(), $id);
Modules/Booking/app/Http/Controllers/Admin/LimousineBookingController.php:16:use Modules\Booking\Http\Requests\LimousineBooking\Admin\AssignVehicleRequest;
Modules/Booking/app/Http/Controllers/Admin/LimousineBookingController.php:115:    public function assignVehicle(AssignVehicleRequest $request, int $id, int $trip_id)
Modules/Booking/app/Http/Controllers/Admin/LimousineBookingController.php:120:        $data = $this->limousineBookingService->assignVehicle($id, $requestData);
Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php:516:    public function assignVehicle(int $id, array $data)
Modules/Booking/app/Http/Services/Admin/RentalBookingService.php:248:    public function assignVehicle($request, $bookingId): array
Modules/Booking/routes/admin.php:36:        Route::put('/{id}/assign-vehicle/{trip_id}', [LimousineBookingController::class, 'assignVehicle']);
Modules/Booking/routes/admin.php:55:        Route::put('/{id}/assign-vehicle', [RentalBookingController::class, 'assignVehicle']);
```

## 🤖 كلود

Excellent, found the key `isVehicleAvailable` method. Let's read it plus the assignVehicle service methods, and the RentalClassOptionsRequest that's used for the modal (finding available vehicles for a class in the admin assign modal).

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Services/Vehicle/Admin/VehicleService.php",
  "offset": 230,
  "limit": 100
}
```

<sub>↳ نتيجة أداة:</sub>

```
230	            $vehicle = $this->vehicleRepository->findById($id);
231	            if (!$vehicle) {
232	                DB::rollBack();
233	                return [
234	                    'data' => null,
235	                    'message' => __('Vehicles::Vehicle.not_found'),
236	                    'error' => true,
237	                ];
238	            }
239	            $syncData = [];
240	            foreach ($mediaIds as $mediaId) {
241	                $syncData[$mediaId] = ['type' => 'image'];
242	            }
243	            $vehicle->media()->sync($syncData);
244	            $vehicle->load('attachments.media');
245	            DB::commit();
246	            return [
247	                'data' => $vehicle->attachments,
248	                'message' => __('Vehicles::Vehicle.images_synced'),
249	                'error' => false,
250	            ];
251	        } catch (Exception $e) {
252	            DB::rollBack();
253	            Log::error('Error syncing vehicle images: ' . $e->getMessage());
254	
255	            return [
256	                'data' => [],
257	                'message' => __('Vehicles::Vehicle.images_sync_failed') . ' ' . $e->getMessage(),
258	                'error' => true,
259	            ];
260	        }
261	    }
262	
263	    public function isVehicleAvailable(int $vehicleId, string $startDate, string $endDate, ?int $excludeBookingId = null, ?string $excludeBookingType = null, bool $lockForUpdate = false): bool
264	    {
265	        $inactiveRentalStatuses = [
266	            RentalBookingStatusEnum::CANCELLED->value,
267	            RentalBookingStatusEnum::COMPLETED->value,
268	            RentalBookingStatusEnum::REJECTED->value,
269	            RentalBookingStatusEnum::DECLINED->value,
270	        ];
271	        $inactiveLimousineStatuses = [
272	            LimousineBookingStatusEnum::CANCELLED->value,
273	            LimousineBookingStatusEnum::COMPLETED->value,
274	            LimousineBookingStatusEnum::DECLINED->value,
275	        ];
276	
277	        try {
278	            $rentalConflicts = DB::table('rental_bookings')
279	                ->join('rental_booking_trips', 'rental_bookings.id', '=', 'rental_booking_trips.rental_booking_id')
280	                ->where('rental_booking_trips.vehicle_id', $vehicleId)
281	                ->whereNotIn('rental_bookings.status', $inactiveRentalStatuses)
282	                ->where(function ($query) use ($startDate, $endDate) {
283	                    $query->where(function ($q) use ($startDate, $endDate) {
284	                        $q->where('rental_bookings.pickup_date', '<=', $endDate)
285	                            ->where('rental_bookings.dropoff_date', '>=', $startDate);
286	                    });
287	                });
288	            if ($excludeBookingId && $excludeBookingType === 'rental') {
289	                $rentalConflicts->where('rental_bookings.id', '!=', $excludeBookingId);
290	            }
291	            if ($lockForUpdate) {
292	                $rentalConflicts->lockForUpdate();
293	            }
294	            if ($rentalConflicts->exists()) {
295	                return false;
296	            }
297	
298	            $limousineConflicts = DB::table('limousine_bookings')
299	                ->join('limousine_booking_trips', 'limousine_bookings.id', '=', 'limousine_booking_trips.booking_id')
300	                ->where('limousine_booking_trips.vehicle_id', $vehicleId)
301	                ->whereNotIn('limousine_bookings.status', $inactiveLimousineStatuses)
302	                ->whereNotIn('limousine_booking_trips.status', ['cancelled'])
303	                ->where(function ($query) use ($startDate, $endDate) {
304	                    $query->whereBetween('limousine_booking_trips.date', [$startDate, $endDate]);
305	                });
306	            if ($excludeBookingId && $excludeBookingType === 'limousine') {
307	                $limousineConflicts->where('limousine_bookings.id', '!=', $excludeBookingId);
308	            }
309	            if ($lockForUpdate) {
310	                $limousineConflicts->lockForUpdate();
311	            }
312	            if ($limousineConflicts->exists()) {
313	                return false;
314	            }
315	            return true;
316	        } catch (Exception $e) {
317	            Log::error('Error checking vehicle availability: ' . $e->getMessage());
318	            return false;
319	        }
320	    }
321	
322	    public function isDriverAvailable(int $driverId, string $startDate, string $endDate, ?int $excludeBookingId = null): bool
323	    {
324	        try {
325	            $limousineConflicts = DB::table('limousine_bookings')
326	                ->join('limousine_booking_trips', 'limousine_bookings.id', '=', 'limousine_booking_trips.booking_id')
327	                ->where('limousine_booking_trips.driver_id', $driverId)
328	                ->whereNotIn('limousine_bookings.status', ['cancelled', 'completed'])
329	                ->whereNotIn('limousine_booking_trips.status', ['cancelled', 'completed'])
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Booking/app/Http/Services/Admin/RentalBookingService.php",
  "offset": 230,
  "limit": 100
}
```

<sub>↳ نتيجة أداة:</sub>

```
230	            DB::commit();
231	            return [
232	                'data' => $rentalBooking,
233	                'error' => false,
234	                'message' => __('Booking::RentalBooking.success')
235	            ];
236	        } catch (Exception $e) {
237	            DB::rollBack();
238	            Log::error('Error creating record: ' . $e->getMessage());
239	
240	            return [
241	                'data' => null,
242	                'error' => true,
243	                'message' => $e->getMessage()
244	            ];
245	        }
246	    }
247	
248	    public function assignVehicle($request, $bookingId): array
249	    {
250	        try {
251	            DB::beginTransaction();
252	
253	            $booking = $this->rentalBookingRepository->findById($bookingId);
254	            if (!$booking) {
255	                DB::rollBack();
256	                return [
257	                    'data' => null,
258	                    'error' => true,
259	                    'message' => __('Booking::RentalBooking.not_found')
260	                ];
261	            }
262	
263	            $vehicleId = $request['vehicle_id'];
264	            $vehicle = $this->vehicleRepository->findById($vehicleId);
265	
266	            if (!$vehicle) {
267	                DB::rollBack();
268	                return [
269	                    'data' => null,
270	                    'error' => true,
271	                    'message' => __('Booking::RentalBooking.vehicle_not_found')
272	                ];
273	            }
274	
275	            if (!$vehicle->canBeAssignedToRentalClass()) {
276	                DB::rollBack();
277	                return [
278	                    'data' => null,
279	                    'error' => true,
280	                    'message' => __('Booking::RentalBooking.vehicle_not_for_rental_service')
281	                ];
282	            }
283	
284	            $isAvailable = $this->vehicleService->isVehicleAvailable(
285	                $vehicleId,
286	                $booking->pickup_date->format('Y-m-d H:i:s'),
287	                $booking->dropoff_date->format('Y-m-d H:i:s'),
288	                $bookingId,
289	                'rental',
290	                true
291	            );
292	
293	            if (!$isAvailable) {
294	                DB::rollBack();
295	                return [
296	                    'data' => null,
297	                    'error' => true,
298	                    'message' => __('Booking::RentalBooking.vehicle_not_available_in_period')
299	                ];
300	            }
301	
302	            $trip = $booking->trips->first();
303	            if (!$trip) {
304	                DB::rollBack();
305	                return [
306	                    'data' => null,
307	                    'error' => true,
308	                    'message' => __('Booking::LimousineBooking.no_trip_found')
309	                ];
310	            }
311	
312	            $tripOldVehicleId = $trip->vehicle_id;
313	            $trip->update([
314	                'vehicle_id' => $vehicleId,
315	            ]);
316	
317	            ActivityLogService::logEntityUpdate($booking, [
318	                'action' => 'vehicle_assigned',
319	                'trip_id' => $trip->id,
320	                'old_vehicle_id' => $tripOldVehicleId,
321	                'new_vehicle_id' => $vehicleId,
322	                'vehicle_name' => $vehicle->name
323	            ]);
324	
325	            DB::commit();
326	
327	            return [
328	                'data' => $booking->fresh()->load('trips.vehicle', 'trips.driver'),
329	                'error' => false,
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rn \"RentalClassOptionsRequest\\|getAvailableVehiclesForClass\\|classOptions\\|availableVehiclesForAssign\\|vehiclesForAssign\" Modules/Booking --include=\"*.php\" -A3 -B3 | head -150",
  "description": "Search for vehicle options logic used in assign vehicle modal"
}
```

<sub>↳ نتيجة أداة:</sub>

```
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalClassOptionsRequest.php-4-
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalClassOptionsRequest.php-5-use App\Http\Requests\handlingResponseRequest;
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalClassOptionsRequest.php-6-
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalClassOptionsRequest.php:7:class RentalClassOptionsRequest extends handlingResponseRequest
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalClassOptionsRequest.php-8-{
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalClassOptionsRequest.php-9-    public function authorize(): bool
Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalClassOptionsRequest.php-10-    {
Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalClassOptionsRequest.php-4-
Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalClassOptionsRequest.php-5-use App\Http\Requests\handlingResponseRequest;
Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalClassOptionsRequest.php-6-
Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalClassOptionsRequest.php:7:class RentalClassOptionsRequest extends handlingResponseRequest
Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalClassOptionsRequest.php-8-{
Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalClassOptionsRequest.php-9-    public function authorize(): bool
Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalClassOptionsRequest.php-10-    {
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php-18-use Modules\Booking\Http\Requests\RentalBooking\Admin\CompleteRemainingPaymentRequest;
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php-19-use Modules\Booking\Http\Requests\RentalBooking\Admin\RentalBookingCreateRequest;
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php-20-use Modules\Booking\Http\Requests\RentalBooking\Admin\RentalBookingCalculateTotalAmountRequest;
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:21:use Modules\Booking\Http\Requests\RentalBooking\Admin\RentalClassOptionsRequest;
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php-22-use Modules\Booking\Http\Requests\RentalBooking\Admin\UploadFinalInvoiceRequest;
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php-23-
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php-24-class RentalBookingController extends Controller
--
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php-178-        return $this->apiResponse(200, $data['message'], new SingleRentalBookingResource($data['data']));
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php-179-    }
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php-180-
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:181:    public function getRentalClassOptions(RentalClassOptionsRequest $request, int $rentalClassId)
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php-182-    {
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php-183-        $dateParams = $request->validated();
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php-184-
Modules/Booking/app/Http/Controllers/Site/RentalBookingController.php-11-use Dedoc\Scramble\Attributes\QueryParameter;
Modules/Booking/app/Http/Controllers/Site/RentalBookingController.php-12-use Modules\Booking\Http\Requests\CancelRentalSiteBookingRequest;
Modules/Booking/app/Http/Controllers/Site/RentalBookingController.php-13-use Modules\Booking\Http\Requests\RentalBooking\Site\RentalBookingCalculateTotalRequest;
Modules/Booking/app/Http/Controllers/Site/RentalBookingController.php:14:use Modules\Booking\Http\Requests\RentalBooking\Site\RentalClassOptionsRequest;
Modules/Booking/app/Http/Controllers/Site/RentalBookingController.php-15-use Modules\Booking\Transformers\Site\SingleRentalBookingResource;
Modules/Booking/app/Http/Controllers/Site/RentalBookingController.php-16-
Modules/Booking/app/Http/Controllers/Site/RentalBookingController.php-17-class RentalBookingController extends Controller
--
Modules/Booking/app/Http/Controllers/Site/RentalBookingController.php-41-        return $this->apiResponse(200, $data['message'], $data['data']);
Modules/Booking/app/Http/Controllers/Site/RentalBookingController.php-42-    }
Modules/Booking/app/Http/Controllers/Site/RentalBookingController.php-43-
Modules/Booking/app/Http/Controllers/Site/RentalBookingController.php:44:    public function getRentalClassOptions(RentalClassOptionsRequest $request, int $rentalClassId)
Modules/Booking/app/Http/Controllers/Site/RentalBookingController.php-45-    {
Modules/Booking/app/Http/Controllers/Site/RentalBookingController.php-46-        $dateParams = $request->validated();
Modules/Booking/app/Http/Controllers/Site/RentalBookingController.php-47-        $data = $this->rentalBookingService->getRentalClassOptions($rentalClassId, $dateParams);
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rn \"class RentalBookingController\\|function \" Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php",
  "description": "List methods in Admin RentalBookingController"
}
```

<sub>↳ نتيجة أداة:</sub>

```
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:24:class RentalBookingController extends Controller
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:26:    public function __construct(protected RentalBookingService $rentalService)
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:50:    public function pagination(Request $request)
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:57:    public function findById(int $id)
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:68:    public function create(RentalBookingCreateRequest $request)
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:79:    public function assignVehicle(AssignVehicleRequest $request, $id)
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:89:    public function addAdminNote(AdminNoteRequest $request, $id)
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:99:    public function sendEmailConfirmation(int $id, SendEmailRequest $request)
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:106:    public function calculateTotalAmount(RentalBookingCalculateTotalAmountRequest $request)
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:117:    public function extendBooking(ExtendRentalBookingRequest $request, int $id)
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:126:    public function cancelBooking(CancelBookingRequest $request, $type, int $id)
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:135:    public function changeDriver(ChangeDriverRequest $request, int $id)
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:144:    public function updateExtras(UpdateExtrasRequest $request, int $id)
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:153:    public function removeVehicle(int $id, int $trip_id)
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:162:    public function completeRemainingPayment(CompleteRemainingPaymentRequest $request, int $id)
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:172:    public function markBookingAsRead(int $id)
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:181:    public function getRentalClassOptions(RentalClassOptionsRequest $request, int $rentalClassId)
Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php:194:    public function uploadFinalInvoice(UploadFinalInvoiceRequest $request, int $id)
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Controllers/Admin/VehicleController.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Vehicles\Http\Controllers\Admin;
4	
5	use App\Http\Controllers\Controller;
6	use Dedoc\Scramble\Attributes\QueryParameter;
7	use Modules\Vehicles\Http\Requests\Vehicle\Admin\AvailableVehiclesRequest;
8	use Modules\Vehicles\Http\Services\Vehicle\Admin\VehicleService;
9	use Modules\Vehicles\Http\Resources\Vehicle\Admin\VehicleResource;
10	use Modules\Vehicles\Http\Requests\Vehicle\Admin\ChangeStatusRequest;
11	use Modules\Vehicles\Http\Requests\Vehicle\Admin\VehicleCreateRequest;
12	use Modules\Vehicles\Http\Requests\Vehicle\Admin\VehicleUpdateRequest;
13	use Modules\Vehicles\Http\Resources\Vehicle\Admin\VehicleResourceSingle;
14	use Modules\Vehicles\Http\Requests\Vehicle\Admin\VehicleImageSyncRequest;
15	use Modules\Vehicles\Http\Resources\Vehicle\Admin\VehicleAttachmentResource;
16	
17	class VehicleController extends Controller
18	{
19	    public function __construct(protected VehicleService $vehicleService) {}
20	
21	    public function pagination(AvailableVehiclesRequest $request)
22	    {
23	        $data = $this->vehicleService->pagination($request);
24	
25	        return $this->apiResponse(200, $data['message'], VehicleResource::collection($data['data']), null, $data['pagination']);
26	    }
27	
28	    public function findById(int $id)
29	    {
30	        $data = $this->vehicleService->findById($id);
31	
32	        if ($data['error']) {
33	            return $this->apiResponse(422, $data['message']);
34	        }
35	
36	        return $this->apiResponse(200,  $data['message'], new VehicleResourceSingle($data['data']));
37	    }
38	
39	    public function create(VehicleCreateRequest $request)
40	    {
41	        $data = $this->vehicleService->create($request->validated());
42	        if ($data['error']) {
43	            return $this->apiResponse(422, $data['message']);
44	        }
45	
46	        return $this->apiResponse(200,  $data['message'], new VehicleResource($data['data']));
47	    }
48	
49	    public function update(VehicleUpdateRequest $request, int $id)
50	    {
51	        $data = $this->vehicleService->update($id, $request->validated());
52	        if ($data['error']) {
53	            return $this->apiResponse(422, $data['message']);
54	        }
55	
56	        return $this->apiResponse(200, $data['message'], new VehicleResource($data['data']));
57	    }
58	
59	    public function changeAvailability(ChangeStatusRequest $request, int $id)
60	    {
61	        $data = $this->vehicleService->changeAvailability($id, $request->validated());
62	        if ($data['error']) {
63	            return $this->apiResponse(422, $data['message']);
64	        }
65	        return $this->apiResponse(200, $data['message'], new VehicleResourceSingle($data['data']));
66	    }
67	
68	    public function destroy(int $id)
69	    {
70	        $data = $this->vehicleService->destroy($id);
71	        if ($data['error']) {
72	            return $this->apiResponse(422, $data['message']);
73	        }
74	        return $this->apiResponse(200, $data['message']);
75	    }
76	
77	    public function syncImages(VehicleImageSyncRequest $request, int $id)
78	    {
79	        $data = $this->vehicleService->syncImages($id, $request->validated()['media_ids']);
80	
81	        if ($data['error']) {
82	            return $this->apiResponse(422, $data['message']);
83	        }
84	
85	        return $this->apiResponse(200, $data['message'], VehicleAttachmentResource::collection($data['data']));
86	    }
87	}
88	
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -n \"getRentalClassOptions\" -A40 /Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Booking/app/Http/Services/Admin/RentalBookingService.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
949:    public function getRentalClassOptions(int $rentalClassId, array $dateParams = []): array
950-    {
951-        try {
952-            $rentalClass = $this->rentalClassRepository->findById($rentalClassId);
953-            if (!$rentalClass) {
954-                return [
955-                    'data' => null,
956-                    'error' => true,
957-                    'message' => __('Vehicles::RentalClass.not_found')
958-                ];
959-            }
960-
961-            $rentalDays = 0;
962-            $openPackageAvailable = true;
963-            $pickupDate = !empty($dateParams['pickup_date']) ? $dateParams['pickup_date'] : null;
964-            $officeId = $dateParams['office_id'] ?? null;
965-            $mileagePrices = $this->getMileagePrices($rentalClassId, $pickupDate, $officeId);
966-            $minDaysRequired = $mileagePrices['min_days_required'];
967-            if (!empty($dateParams['pickup_date']) && !empty($dateParams['dropoff_date'])) {
968-                $rentalDays = $this->rentalCalculatorService->calculateRentalDays($dateParams['pickup_date'], $dateParams['dropoff_date']);
969-                $openPackageAvailable = $rentalDays >= $minDaysRequired;
970-            }
971-
972-            $standardPrice = $mileagePrices['standard_package'];
973-            $plusDiff = $mileagePrices['plus_package'] - $standardPrice;
974-            $openDiff = $mileagePrices['open_package'] - $standardPrice;
975-
976-            $mileageOptions = [
977-                [
978-                    'value' => 'standard_package',
979-                    'label' => __('Booking::RentalBooking.mileage_options.standard_package'),
980-                    'description' => __('Booking::RentalBooking.mileage_options.standard_package_desc'),
981-                    'price' => $rentalDays > 0 ? (float) ($standardPrice * $rentalDays) : (float) $standardPrice,
982-                    'is_included' => true,
983-                    'available' => true
984-                ],
985-                [
986-                    'value' => 'plus_package',
987-                    'label' => __('Booking::RentalBooking.mileage_options.plus_package'),
988-                    'description' => __('Booking::RentalBooking.mileage_options.plus_package_desc'),
989-                    'price' => (float) ($plusDiff * $rentalDays),
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Services/Vehicle/Admin/VehicleService.php",
  "offset": 1,
  "limit": 60
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Vehicles\Http\Services\Vehicle\Admin;
4	
5	use Exception;
6	use Modules\Booking\Enums\LimousineBookingStatusEnum;
7	use Modules\Booking\Enums\RentalBookingStatusEnum;
8	use Modules\Vehicles\Http\Repositories\VehicleRepository;
9	use Illuminate\Support\Facades\DB;
10	use Illuminate\Support\Facades\Log;
11	use App\Services\ActivityLogService;
12	
13	class VehicleService
14	{
15	    public function __construct(protected VehicleRepository $vehicleRepository)
16	    {
17	    }
18	
19	    public function pagination($request)
20	    {
21	        $validated = $request->validated();
22	
23	        $conditions = array_merge([
24	            'available'       => $validated['available'] ?? null,
25	            'start_date'      => $validated['start_date'] ?? null,
26	            'end_date'        => $validated['end_date'] ?? null,
27	            'class_id'        => $validated['class_id'] ?? null,
28	            'q'               => $validated['q'] ?? null,
29	        ], $validated['conditions'] ?? []);
30	
31	        // Simplified Office Filter logic
32	        if (isset($conditions['office_id'])) {
33	            $conditions['relation'] = ['office' => ['id', $conditions['office_id'], '=']];
34	            unset($conditions['office_id']);
35	        }
36	
37	        $limit = $validated['limit'] ?? 15;
38	        $page  = $validated['page'] ?? 1;
39	        $sort  = $validated['sort'] ?? ['id' => 'DESC'];
40	
41	        $data = $this->vehicleRepository->getAvailableVehicles($conditions, ['latestMaintenanceHistory'], $limit, $page, 0, $sort);
42	
43	        $pagination = [
44	            'total' => $data->total(),
45	            'count' => $data->count(),
46	            'per_page' => $data->perPage(),
47	            'current_page' => $data->currentPage(),
48	            'total_pages' => $data->lastPage(),
49	        ];
50	
51	        $response = [
52	            'data' => $data,
53	            'pagination' => $pagination,
54	            'message' => __('Vehicles::Vehicle.data_retrieved_successfully'),
55	            'error' => false,
56	        ];
57	        return $response;
58	    }
59	
60	    public function findById($id)
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Repositories/VehicleRepository.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Vehicles\Http\Repositories;
4	
5	use App\Http\Abstract\BaseRepository;
6	use Modules\Booking\Enums\LimousineBookingStatusEnum;
7	use Modules\Booking\Enums\RentalBookingStatusEnum;
8	use Modules\Vehicles\Models\Vehicle;
9	use Modules\Vehicles\Models\VehicleTranslation;
10	use Illuminate\Support\Facades\DB;
11	
12	class VehicleRepository extends BaseRepository
13	{
14	    protected const DEFAULT_CONDITIONS = [];
15	    protected const DEFAULT_RELATIONS = ['attachments.media'];
16	
17	    public function __construct(
18	        Vehicle $Model,
19	        VehicleTranslation $TranslationModel,
20	        protected LimousineClassRepository $limousineClassRepository,
21	        protected RentalClassRepository $rentalClassRepository
22	    ) {
23	        parent::__construct($Model, $TranslationModel);
24	    }
25	
26	    public function getAvailableVehicles($conditions, $with, $limit, $page, $skip, $sort)
27	    {
28	        $conditions = $conditions ?? [];
29	        $with = $with ?? [];
30	        $limit = $limit ?? 10;
31	        $page = $page ?? 1;
32	        $skip = $skip ?? 0;
33	
34	        $serviceType   = $conditions['available'] ?? null;
35	        $classId       = $conditions['class_id'] ?? null;
36	        $startDate     = $conditions['start_date'] ?? null;
37	        $endDate       = $conditions['end_date'] ?? null;
38	        $vehicleTypeId = $conditions['vehicle_type_id'] ?? null;
39	
40	        unset(
41	            $conditions['available'],
42	            $conditions['start_date'],
43	            $conditions['end_date'],
44	            $conditions['class_id'],
45	            $conditions['limousine_available'],
46	            $conditions['rental_available']
47	        );
48	
49	        $mode = null;
50	        if ($serviceType) {
51	            $mode = $classId ? 'bookingAvailability' : 'classAvailability';
52	        }
53	
54	        if ($mode === 'bookingAvailability') {
55	            $conditions['exclude']['status'] = ['maintenance', 'out_of_service'];
56	            switch ($serviceType) {
57	                case 'rental':
58	                    $conditions['in']['service_type'] = ['rental_only', 'both_services'];
59	                    $conditions['rental_class_id'] = $classId;
60	                    if (!$vehicleTypeId) {
61	                        $class = $this->rentalClassRepository->findById($classId);
62	                        $conditions['vehicle_type_id'] = $class->vehicle_type_id;
63	                    }
64	                    break;
65	
66	                case 'limo':
67	                    $conditions['in']['service_type'] = ['limousine_only', 'both_services'];
68	                    $conditions['limousine_class_id'] = $classId;
69	                    if (!$vehicleTypeId) {
70	                        $class = $this->limousineClassRepository->findById($classId);
71	                        $conditions['vehicle_type_id'] = $class->vehicle_type_id;
72	                    }
73	                    break;
74	            }
75	
76	            $rentalConflictIds = DB::table('rental_bookings')
77	                ->join('rental_booking_trips', 'rental_bookings.id', '=', 'rental_booking_trips.rental_booking_id')
78	                ->whereNotIn('rental_bookings.status', [
79	                    RentalBookingStatusEnum::CANCELLED->value,
80	                    RentalBookingStatusEnum::COMPLETED->value,
81	                    RentalBookingStatusEnum::REJECTED->value,
82	                    RentalBookingStatusEnum::DECLINED->value,
83	                ])
84	                ->where(function ($q) use ($startDate, $endDate) {
85	                    $q->where('rental_bookings.pickup_date', '<=', $endDate)
86	                        ->where('rental_bookings.dropoff_date', '>=', $startDate);
87	                })
88	                ->pluck('rental_booking_trips.vehicle_id')
89	                ->toArray();
90	
91	            $limousineConflictIds = DB::table('limousine_bookings')
92	                ->join('limousine_booking_trips', 'limousine_bookings.id', '=', 'limousine_booking_trips.booking_id')
93	                ->whereNotIn('limousine_bookings.status', [
94	                    LimousineBookingStatusEnum::CANCELLED->value,
95	                    LimousineBookingStatusEnum::COMPLETED->value,
96	                    LimousineBookingStatusEnum::DECLINED->value,
97	                ])
98	                ->whereNotIn('limousine_booking_trips.status', ['cancelled'])
99	                ->whereBetween('limousine_booking_trips.date', [$startDate, $endDate])
100	                ->pluck('limousine_booking_trips.vehicle_id')
101	                ->toArray();
102	
103	            $excludeIds = array_values(array_unique(array_merge(
104	                array_filter($rentalConflictIds),
105	                array_filter($limousineConflictIds)
106	            )));
107	            if (!empty($excludeIds)) {
108	                $conditions['exclude']['id'] = $excludeIds;
109	            }
110	        } elseif ($mode === 'classAvailability') {
111	            switch ($serviceType) {
112	                case 'rental':
113	                    $conditions['in']['service_type'] = ['rental_only', 'both_services'];
114	                    $conditions['rental_class_id'] = null;
115	                    break;
116	
117	                case 'limo':
118	                    $conditions['in']['service_type'] = ['limousine_only', 'both_services'];
119	                    $conditions['limousine_class_id'] = null;
120	                    break;
121	            }
122	        }
123	
124	
125	        $result = $this->getAllWithCond($conditions, $with, $limit, $page, $skip, $sort, [], ['translations.name']);
126	        if ($mode === 'bookingAvailability') {
127	            foreach ($result as $vehicle) {
128	                $vehicle->search_status = 'available';
129	            }
130	        }
131	        return $result;
132	    }
133	
134	    public function assignLimousineClass(Vehicle $vehicle, ?int $classId): void
135	    {
136	        $vehicle->update(['limousine_class_id' => $classId]);
137	    }
138	
139	    public function assignRentalClass(Vehicle $vehicle, ?int $classId): void
140	    {
141	        $vehicle->update(['rental_class_id' => $classId]);
142	    }
143	
144	    public function unassignLimousineClass(Vehicle $vehicle): void
145	    {
146	        $vehicle->update(['limousine_class_id' => null]);
147	    }
148	
149	    public function unassignRentalClass(Vehicle $vehicle): void
150	    {
151	        $vehicle->update(['rental_class_id' => null]);
152	    }
153	
154	    public function syncLimousineClassVehicles(int $limousineClassId, array $vehicleIds): void
155	    {
156	        $currentVehicles = $this->Model->where('limousine_class_id', $limousineClassId)->pluck('id')->toArray();
157	        $vehiclesToUnassign = array_diff($currentVehicles, $vehicleIds);
158	        if (!empty($vehiclesToUnassign)) {
159	            $this->Model->whereIn('id', $vehiclesToUnassign)->update(['limousine_class_id' => null]);
160	        }
161	        if (!empty($vehicleIds)) {
162	            $this->Model->whereIn('id', $vehicleIds)->update(['limousine_class_id' => $limousineClassId]);
163	        }
164	    }
165	
166	    public function syncRentalClassVehicles(int $rentalClassId, array $vehicleIds): void
167	    {
168	        $currentVehicles = $this->Model->where('rental_class_id', $rentalClassId)->pluck('id')->toArray();
169	        $vehiclesToUnassign = array_diff($currentVehicles, $vehicleIds);
170	        if (!empty($vehiclesToUnassign)) {
171	            $this->Model->whereIn('id', $vehiclesToUnassign)->update(['rental_class_id' => null]);
172	        }
173	        if (!empty($vehicleIds)) {
174	            $this->Model->whereIn('id', $vehicleIds)->update(['rental_class_id' => $rentalClassId]);
175	        }
176	    }
177	
178	    public function unassignAllFromLimousineClass(int $limousineClassId): void
179	    {
180	        $this->Model->where('limousine_class_id', $limousineClassId)->update(['limousine_class_id' => null]);
181	    }
182	
183	    public function unassignAllFromRentalClass(int $rentalClassId): void
184	    {
185	        $this->Model->where('rental_class_id', $rentalClassId)->update(['rental_class_id' => null]);
186	    }
187	
188	    public function getVehicleStats($startDate, $endDate)
189	    {
190	        $totalVehicles = $this->Model->count();
191	
192	        $vehiclesByStatus = $this->Model
193	            ->select('status', DB::raw('count(*) as count'))
194	            ->groupBy('status')
195	            ->pluck('count', 'status')
196	            ->map(fn($count, $status) => ['status' => $status, 'count' => $count])
197	            ->values();
198	
199	        $vehiclesByType = $this->Model
200	            ->select('vehicle_type_id', DB::raw('count(*) as count'))
201	            ->with(['vehicleType.translations'])
202	            ->groupBy('vehicle_type_id')
203	            ->get()
204	            ->map(fn($item) => [
205	                'type' => $item->vehicleType->translations->first()->name ?? 'Unknown',
206	                'count' => $item->count,
207	            ]);
208	
209	        $usedInRental = DB::table('rental_booking_trips')
210	            ->join('rental_bookings', 'rental_booking_trips.rental_booking_id', '=', 'rental_bookings.id')
211	            ->whereBetween('rental_bookings.created_at', [$startDate, $endDate])
212	            ->distinct('rental_booking_trips.vehicle_id')
213	            ->count('rental_booking_trips.vehicle_id');
214	
215	        $usedInLimousine = DB::table('limousine_booking_trips')
216	            ->join('limousine_bookings', 'limousine_booking_trips.booking_id', '=', 'limousine_bookings.id')
217	            ->whereBetween('limousine_bookings.created_at', [$startDate, $endDate])
218	            ->distinct('limousine_booking_trips.vehicle_id')
219	            ->count('limousine_booking_trips.vehicle_id');
220	
221	        $totalUsedVehicles = $usedInRental + $usedInLimousine;
222	        $utilizationRate = $totalVehicles > 0 ? round(($totalUsedVehicles / $totalVehicles) * 100, 2) : 0;
223	
224	        return [
225	            'total_vehicles' => $totalVehicles,
226	            'vehicles_by_status' => $vehiclesByStatus,
227	            'vehicles_by_type' => $vehiclesByType,
228	            'utilization_rate' => $utilizationRate,
229	        ];
230	    }
231	
232	    public function getVehiclesListForReport(array $filters = [], int $perPage = 20)
233	    {
234	        $langId = 1;
235	
236	        $query = DB::table('vehicle_types as vt')
237	            ->leftJoin('vehicle_type_translations as vtt', function ($join) use ($langId) {
238	                $join->on('vt.id', '=', 'vtt.vehicle_type_id')
239	                    ->where('vtt.language_id', '=', $langId);
240	            })
241	            ->leftJoin('vehicles as v', 'vt.id', '=', 'v.vehicle_type_id')
242	            ->leftJoin('rental_booking_trips as rbt', 'v.id', '=', 'rbt.vehicle_id')
243	            ->leftJoin('rental_bookings as rb', 'rbt.rental_booking_id', '=', 'rb.id')
244	            ->select(
245	                'vt.id',
246	                'vtt.name as vehicle_type',
247	                DB::raw('COUNT(DISTINCT v.id) as total_vehicles'),
248	                DB::raw('SUM(CASE WHEN v.status = "available" THEN 1 ELSE 0 END) as available_now'),
249	                DB::raw('COUNT(DISTINCT rbt.id) as total_rentals'),
250	                DB::raw('COALESCE(SUM(rb.total_amount), 0) as revenue_sar'),
251	                DB::raw('
252	                    CASE
253	                        WHEN SUM(CASE WHEN v.status = "booked"      THEN 1 ELSE 0 END) >= SUM(CASE WHEN v.status = "available"   THEN 1 ELSE 0 END)
254	                         AND SUM(CASE WHEN v.status = "booked"      THEN 1 ELSE 0 END) >= SUM(CASE WHEN v.status = "maintenance" THEN 1 ELSE 0 END)
255	                        THEN "booked"
256	                        WHEN SUM(CASE WHEN v.status = "maintenance" THEN 1 ELSE 0 END) >= SUM(CASE WHEN v.status = "available"   THEN 1 ELSE 0 END)
257	                        THEN "maintenance"
258	                        ELSE "available"
259	                    END as status
260	                ')
261	            )
262	            ->groupBy('vt.id', 'vtt.name')
263	            ->orderBy('total_rentals', 'desc');
264	
265	        if (!empty($filters['date_from']) && !empty($filters['date_to'])) {
266	            $query->whereBetween('rb.created_at', [$filters['date_from'], $filters['date_to']]);
267	        }
268	
269	        return $query->paginate($perPage);
270	    }
271	
272	    public function getVehiclesSummaryForReport(array $filters = []): object
273	    {
274	        $query = $this->Model->selectRaw('
275	            COUNT(*) as total_vehicles,
276	            SUM(CASE WHEN status = "available" THEN 1 ELSE 0 END) as available_vehicles,
277	            SUM(CASE WHEN status = "maintenance" THEN 1 ELSE 0 END) as maintenance
278	        ');
279	
280	        if (!empty($filters['date_from']) && !empty($filters['date_to'])) {
281	            $query->whereBetween('created_at', [$filters['date_from'], $filters['date_to']]);
282	        }
283	
284	        $summary = $query->first();
285	        $rentalVehicleIds = DB::table('rental_booking_trips as rbt')
286	            ->join('rental_bookings as rb', 'rbt.rental_booking_id', '=', 'rb.id')
287	            ->where('rb.status', 'confirmed')
288	            ->pluck('rbt.vehicle_id');
289	
290	        $limoVehicleIds = DB::table('limousine_booking_trips as lbt')
291	            ->join('limousine_bookings as lb', 'lbt.booking_id', '=', 'lb.id')
292	            ->where('lb.status', 'confirmed')
293	            ->pluck('lbt.vehicle_id');
294	        $summary->rented_vehicles = $rentalVehicleIds->merge($limoVehicleIds)->count();
295	        return $summary;
296	    }
297	
298	    public function getVehiclesGraphForReport(array $filters = [])
299	    {
300	        $langId = 1;
301	
302	        $query = DB::table('vehicle_types as vt')
303	            ->leftJoin('vehicle_type_translations as vtt', function ($join) use ($langId) {
304	                $join->on('vt.id', '=', 'vtt.vehicle_type_id')
305	                    ->where('vtt.language_id', '=', $langId);
306	            })
307	            ->leftJoin('vehicles as v', 'vt.id', '=', 'v.vehicle_type_id')
308	            ->leftJoin('rental_booking_trips as rbt', 'v.id', '=', 'rbt.vehicle_id')
309	            ->leftJoin('rental_bookings as rb', 'rbt.rental_booking_id', '=', 'rb.id')
310	            ->select(
311	                'vtt.name as vehicle_type',
312	                DB::raw('COUNT(DISTINCT rbt.id) as total_rentals'),
313	                DB::raw('COALESCE(SUM(rb.total_amount), 0) as revenue_sar')
314	            )
315	            ->groupBy('vt.id', 'vtt.name')
316	            ->orderBy('total_rentals', 'desc');
317	
318	        if (!empty($filters['date_from']) && !empty($filters['date_to'])) {
319	            $query->whereBetween('rb.created_at', [$filters['date_from'], $filters['date_to']]);
320	        }
321	
322	        return $query->get();
323	    }
324	}
325	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Requests/Vehicle/Admin/AvailableVehiclesRequest.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Vehicles\Http\Requests\Vehicle\Admin;
4	
5	use Illuminate\Validation\Rule;
6	use App\Http\Requests\handlingResponseRequest;
7	
8	class AvailableVehiclesRequest extends handlingResponseRequest
9	{
10	    /**
11	     * Get the validation rules that apply to the request.
12	     */
13	    public function rules(): array
14	    {
15	        return [
16	            'available' => ['nullable', 'string', 'in:rental,limo'],
17	            'q' => ['nullable', 'string'],
18	            'start_date' => ['required_with:class_id', 'date', 'after_or_equal:today'],
19	            'end_date' => ['required_with:class_id', 'date', 'after_or_equal:start_date'],
20	            'class_id' => [
21	                'nullable',
22	                'integer',
23	                Rule::when($this->available === 'rental', ['exists:rental_classes,id']),
24	                Rule::when($this->available === 'limo', ['exists:limousine_classes,id']),
25	            ],
26	            'page' => ['nullable', 'numeric'],
27	            'limit' => ['nullable', 'numeric'],
28	            'conditions' => ['nullable', 'array'],
29	        ];
30	    }
31	
32	    /**
33	     * Determine if the user is authorized to make this request.
34	     */
35	    public function authorize(): bool
36	    {
37	        return true;
38	    }
39	
40	    public function messages()
41	    {
42	        return [
43	            'available.in' => 'The available field must be either "rental" or "limo".',
44	            'start_date.after_or_equal' => 'The start date must be today or a future date.',
45	            'end_date.after_or_equal' => 'The end date must be a date after or equal to the start date.',
46	            'class_id.exists' => 'The selected class ID is invalid for the chosen service type.',
47	        ];
48	    }
49	}
50	
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -n \"pagination\\|vehicles\" Modules/Vehicles/routes/admin.php | head -30",
  "description": "Check vehicle admin routes for pagination endpoint"
}
```

<sub>↳ نتيجة أداة:</sub>

```
26:    Route::group(['prefix' => 'vehicles'], function () {
27:        Route::get('/', [VehicleController::class, 'pagination']);
37:        Route::get('/', [LimousineClassController::class, 'pagination'])->name('limousine-classes.index');
45:            Route::get('/', [LimousinePriceController::class, 'pagination'])->name('limousine-prices.index');
55:        Route::get('/', [CarModelController::class, 'pagination']);
63:        Route::get('/', [MakerController::class, 'pagination']);
71:        Route::get('/', [VehicleTypeController::class, 'pagination']);
79:        Route::get('/', [SupplierController::class, 'pagination']);
88:        Route::get('/', [RentalClassController::class, 'pagination']);
96:            Route::get('/', [RentalPriceController::class, 'pagination']);
```

## 🤖 كلود

This confirms `GET /admin/vehicles` (`VehicleController@pagination`) is the endpoint used for the "Assign Vehicle" vehicle picker, using the `bookingAvailability` mode which correctly excludes booking-conflicted vehicles. I now have everything needed for the report.

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Vehicles/app/Http/Requests/RentalClass/Site/GetAvailableRentalClassesRequest.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Vehicles\Http\Requests\RentalClass\Site;
4	
5	use App\Http\Requests\handlingResponseRequest;
6	use Carbon\Carbon;
7	
8	class GetAvailableRentalClassesRequest extends handlingResponseRequest
9	{
10	
11	    public function authorize(): bool
12	    {
13	        return true;
14	    }
15	
16	    public function rules(): array
17	    {
18	        return [
19	            'start_date' => 'required|date|after:today',
20	            'end_date'   => 'required|date',
21	            'office_id' => 'nullable|integer|exists:offices,id',
22	            'pickup_latitude' => 'nullable|numeric',
23	            'pickup_longitude' => 'nullable|numeric',
24	            'airport_id' => 'nullable|integer|exists:airports,id',
25	            'city_id' => 'nullable|integer|exists:cities,id',
26	            'vehicle_type_id' => 'nullable|integer|exists:vehicle_types,id',
27	            'sort_by' => 'nullable|string|in:most_popular,most_expensive,cheapest,newest',
28	            'page' => 'nullable|integer|min:1',
29	            'per_page' => 'nullable|integer|min:1|max:100'
30	        ];
31	    }
32	
33	    public function withValidator($validator)
34	    {
35	        $validator->after(function ($validator) {
36	
37	            if (!$this->office_id && !$this->pickup_latitude && !$this->pickup_longitude && !$this->airport_id && !$this->city_id) {
38	                $validator->errors()->add('location', __('Vehicles::RentalClass.validation.location_required'));
39	            }
40	
41	            if ($this->start_date && $this->end_date) {
42	                $start = Carbon::parse($this->start_date)->startOfDay();
43	                $end   = Carbon::parse($this->end_date)->startOfDay();
44	
45	                if ($end->lte($start)) {
46	                    $validator->errors()->add('end_date', __('Vehicles::RentalClass.validation.end_date_after_start'));
47	                }
48	            }
49	        });
50	    }
51	
52	    public function messages(): array
53	    {
54	        return [
55	            'office_id.integer' => __('Vehicles::RentalClass.validation.office_id_integer'),
56	            'office_id.exists' => __('Vehicles::RentalClass.validation.office_id_exists'),
57	            'airport_id.integer' => __('Vehicles::RentalClass.validation.airport_id_integer'),
58	            'airport_id.exists' => __('Vehicles::RentalClass.validation.airport_id_exists'),
59	            'vehicle_type_id.integer' => __('Vehicles::RentalClass.validation.vehicle_type_id.integer'),
60	            'vehicle_type_id.exists' => __('Vehicles::RentalClass.validation.vehicle_type_id.exists'),
61	            'start_date.required' => __('Vehicles::RentalClass.validation.start_date_required'),
62	            'start_date.date' => __('Vehicles::RentalClass.validation.start_date_date'),
63	            'start_date.after_or_equal' => __('Vehicles::RentalClass.validation.start_date_future'),
64	            'end_date.required' => __('Vehicles::RentalClass.validation.end_date_required'),
65	            'end_date.date' => __('Vehicles::RentalClass.validation.end_date_date'),
66	            'end_date.after' => __('Vehicles::RentalClass.validation.end_date_after_start'),
67	            'page.integer' => __('Vehicles::RentalClass.validation.page_integer'),
68	            'page.min' => __('Vehicles::RentalClass.validation.page_min'),
69	            'per_page.integer' => __('Vehicles::RentalClass.validation.per_page_integer'),
70	            'per_page.min' => __('Vehicles::RentalClass.validation.per_page_min'),
71	            'per_page.max' => __('Vehicles::RentalClass.validation.per_page_max'),
72	        ];
73	    }
74	
75	    /**
76	     * Get validated data with additional processing
77	     */
78	    public function getValidatedData(): array
79	    {
80	        $validated = $this->validated();
81	
82	        // Convert dates to Carbon instances for easier handling
83	        $validated['start_date'] = Carbon::parse($validated['start_date']);
84	        $validated['end_date'] = Carbon::parse($validated['end_date']);
85	
86	        return $validated;
87	    }
88	}
89	
```

## 🤖 كلود

I have everything needed. Here is the structured research report.

## 1. Rental/Limo Class models & vehicle relations

- `Modules/Vehicles/app/Models/RentalClass.php:50-53` — `vehicles(): HasMany` → `Vehicle::class` (FK `rental_class_id`)
- `Modules/Vehicles/app/Models/LimousineClass.php:60-63` — `vehicles(): HasMany` → `Vehicle::class` (FK `limousine_class_id`)
- `Modules/Vehicles/app/Models/Vehicle.php:124-132` — `limousineClass()`/`rentalClass()` `BelongsTo`; fillable includes `rental_class_id`, `limousine_class_id`, `status`
- `Vehicle.php:145-158` — `scopeAvailable`/`scopeBooked`/`scopeInMaintenance` operate only on the static `status` column (available/booked/maintenance), not on date-range bookings.

## 2. Public site "search availability" endpoints

- Routes: `Modules/Vehicles/routes/api.php:18-28` → `GET rental-classes/available` → `RentalClassController@getAvailableClasses`; `GET limousine-classes/available` → `LimousineClassController@getAvailableClasses`
- `Modules/Vehicles/app/Http/Controllers/Site/RentalClassController.php:17-30` → calls `RentalClassService::getAvailableRentalClasses`
- `Modules/Vehicles/app/Http/Controllers/Site/LimousineClassController.php:17-35` → calls `LimousineClassService::getAvailableLimousineClasses`
- Request validation: `Modules/Vehicles/app/Http/Requests/RentalClass/Site/GetAvailableRentalClassesRequest.php` (requires `start_date`,`end_date`, location)

## 3. Existing vehicle availability logic (per date-range)

The correct, reusable primitive already exists:
- `Modules/Vehicles/app/Http/Services/Vehicle/Admin/VehicleService.php:263-320` — `isVehicleAvailable($vehicleId,$startDate,$endDate,...)`: checks `rental_booking_trips`/`rental_bookings` and `limousine_booking_trips`/`limousine_bookings` for date overlap against non-cancelled/completed statuses.
- Used by `Modules/Booking/app/Http/Services/Admin/RentalBookingService.php:284-300` (`assignVehicle`) and `Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php:567-575`.

## 4. Current rental/limo-class listing does NOT filter by real availability

**RentalClass (bug):** `Modules/Vehicles/app/Http/Repositories/RentalClassRepository.php:34-51`
```php
->whereHas('vehicles', function ($query) use ($office_id) {
    $query->where('office_id', $office_id)
        ->where('status', 'available');
});
```
Only checks the static `vehicles.status` column at the office — never checks `rental_bookings`/`rental_booking_trips` for the requested `start_date`/`end_date`. A class with all vehicles already booked for that period (but `status` still `available`) is still returned.

**LimousineClass (partially better, still buggy):** `Modules/Vehicles/app/Http/Repositories/LimousineClassRepository.php:20-38`
```php
->whereHas('vehicles', function ($query) use ($date) {
    $query->whereDoesntHave('limousineBookingTrips', function ($q) use ($date) {
        $q->whereDate('date', $date)
            ->whereIn('status', [TripStatusEnum::PENDING->value, TripStatusEnum::IN_PROGRESS->value]);
    });
});
```
Does check trip-level conflicts, but the vehicle subquery is not scoped to `$office_id`, and it ignores vehicle `status` (maintenance/out_of_service) and doesn't use the same conflict logic (inactive statuses list) as `isVehicleAvailable`. Both repositories only require **class has >=1 whereHas match**, which is correct logically for "at least one vehicle available," but the underlying date/booking-overlap check is missing/inconsistent — so both endpoints can list a class with zero truly free vehicles for the requested period.

## 5. Existing CORRECT filtering (reusable) — Admin "Assign Vehicle" modal

`GET /admin/vehicles` → `Modules/Vehicles/app/Http/Controllers/Admin/VehicleController.php:21-26` (`pagination`) → `VehicleService::pagination` (`Modules/Vehicles/app/Http/Services/Vehicle/Admin/VehicleService.php:19-58`) → `VehicleRepository::getAvailableVehicles`:

`Modules/Vehicles/app/Http/Repositories/VehicleRepository.php:26-131`, `bookingAvailability` mode (lines 54-109):
```php
$rentalConflictIds = DB::table('rental_bookings')
    ->join('rental_booking_trips', ...)
    ->whereNotIn('rental_bookings.status', [CANCELLED, COMPLETED, REJECTED, DECLINED])
    ->where(fn($q) => $q->where('rental_bookings.pickup_date','<=',$endDate)
                         ->where('rental_bookings.dropoff_date','>=',$startDate))
    ->pluck('rental_booking_trips.vehicle_id')->toArray();
// ... same for limousine_bookings/limousine_booking_trips ...
$conditions['exclude']['id'] = $excludeIds; // vehicles with date-overlap conflicts excluded
```
This is exactly the date-overlap-conflict logic that should be reused (or `VehicleService::isVehicleAvailable`) inside `RentalClassRepository::getAvailableClassesForDateRange` and `LimousineClassRepository::getAvailableClassesBasedOnOffice`, replacing/augmenting the naive `status='available'` / date-only trip checks, so classes are excluded when their `whereHas('vehicles', ...)` conflict-exclusion leaves zero vehicles for that office + date range.
