# agent-a5807752bb773c7c3

- **المشروع:** subagents
- **الجلسة:** `agent-a5807752bb773c7c3`
- **من:** 2026-08-18T08:18:04.403Z → 2026-08-18T08:18:23.220Z
- **الرسائل:** 14

---

## 👤 إنت

In this Laravel PHP codebase, search for the booking status constants/enum definitions specifically. I'm looking for where booking statuses like "pending", "rejected", "in_review" (or "in review", "under_review") are defined — likely a PHP enum class, or constants in a Booking model, or a config file.

Search for: "in_review", "in review", "under_review", "InReview", status enum classes near "Booking" model, and the Booking model itself (find its file path).

Report back just the file paths, the enum/constant names and values, and a short code excerpt (under 300 words total). Don't write any code.

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "find . -iname \"*Booking*\" -not -path \"*/vendor/*\" -not -path \"*/node_modules/*\" 2>/dev/null",
  "description": "Find Booking related files"
}
```

<sub>↳ نتيجة أداة:</sub>

```
./Modules/Booking
./database/migrations/2026_01_20_153053_update_payment_status_enum_in_bookings_table.php
./app/Console/Commands/ProcessRentalBookingsCommand.php
./app/Console/Commands/UpdateExpiredRentalBookings.php
./app/Console/Commands/SyncBookingTripStatusesCommand.php
./app/Console/Commands/ProcessLimousineBookingsCommand.php
./tests/Feature/RentalBookingDepositOnPickupTest.php
./.kiro/specs/unread-booking-indicators
./storage/app/public/bookings
./.git/logs/refs/heads/booking-extension-validation
./.git/refs/heads/fix/booking-activity-log-cancellation
./.git/refs/heads/fix/booking-module-security-hardening
./.git/refs/heads/fix/vehicle-booking-availability-status-filter
./.git/refs/heads/fixbug/booking-confirmation-sender-email
./resources/views/emails/templates/customers/bookings
./resources/views/emails/templates/admins/bookings
./Modules/Setting/app/Transformers/RentalBookingOfficeResource.php
./Modules/Booking/database/migrations/2025_10_13_120000_add_is_read_to_rental_bookings_table.php
./Modules/Booking/database/migrations/2026_02_05_000001_add_terminal_fields_to_rental_bookings_table.php
./Modules/Booking/database/migrations/2025_10_13_120001_add_is_read_to_limousine_bookings_table.php
./Modules/Booking/database/migrations/2025_12_02_111903_add_wallet_discount_to_limousine_bookings_table.php
./Modules/Booking/database/migrations/2025_11_13_183636_add_promo_code_id_to_rental_bookings_table.php
./Modules/Booking/database/migrations/2026_01_12_180722_add_late_fees_to_rental_bookings_table.php
./Modules/Booking/database/migrations/2026_01_04_145800_update_status_enum_in_rental_booking_trips_table.php
./Modules/Booking/database/migrations/2025_09_22_000001_create_limousine_booking_trips_table.php
./Modules/Booking/database/migrations/2026_08_02_000001_add_deposit_on_pickup_to_rental_bookings_table.php
./Modules/Booking/database/migrations/2025_08_14_134623_create_rental_booking_trips_table.php
./Modules/Booking/database/migrations/2025_11_15_234053_add_missing_fields_to_limousine_bookings_table.php
./Modules/Booking/database/migrations/2025_08_14_134546_create_booking_admin_notes_table.php
./Modules/Booking/database/migrations/2025_12_22_143725_add_wallet_discount_to_limousine_bookings_table.php
./Modules/Booking/database/migrations/2025_11_01_193319_add_missing_columns_to_rental_bookings_table.php
./Modules/Booking/database/migrations/2025_12_09_152701_add_lat_and_lng_columns_to_rental_bookings_table.php
./Modules/Booking/database/migrations/2026_08_17_120001_change_status_column_in_limousine_booking_trips_table.php
./Modules/Booking/database/migrations/2026_08_17_120000_change_status_column_in_rental_booking_trips_table.php
./Modules/Booking/database/migrations/2025_10_02_000000_add_offer_fields_to_rental_bookings_table.php
./Modules/Booking/database/migrations/2026_01_15_153914_add_is_read_column_to_limousine_bookings_table.php
./Modules/Booking/database/migrations/2025_08_14_134553_create_booking_extras_table.php
./Modules/Booking/database/migrations/2025_08_26_141605_create_limousine_bookings_table.php
./Modules/Booking/database/migrations/2026_01_28_135355_update_limousine_bookings_service_type_enum.php
./Modules/Booking/database/migrations/2026_06_02_000001_add_final_invoice_to_rental_bookings_table.php
./Modules/Booking/database/migrations/2026_02_01_120905_add_promo_code_fields_to_limousine_bookings_table.php
./Modules/Booking/database/migrations/2025_10_01_135813_add_airport_to_rental_bookings_table.php
./Modules/Booking/database/migrations/2025_11_27_165626_add_cancellation_option_to_bookings_table.php
./Modules/Booking/database/migrations/2025_11_26_201020_remove_taxes_column_from_booking_tables.php
./Modules/Booking/database/migrations/2025_10_07_123608_add_trip_id_to_booking_extras_table.php
./Modules/Booking/database/migrations/2026_05_06_000001_update_eight_hours_to_ten_hours_in_limousine_bookings.php
./Modules/Booking/database/migrations/2026_06_02_000002_add_final_invoice_to_limousine_bookings_table.php
./Modules/Booking/database/migrations/2025_11_18_130306_change_status_column_in_limousine_bookings_table.php
./Modules/Booking/database/migrations/2025_11_18_130306_change_status_column_in_rental_bookings_table.php
./Modules/Booking/database/migrations/2025_12_09_152746_add_lat_and_lng_columns_to_limousine_booking_trips_table.php
./Modules/Booking/database/migrations/2025_08_14_134540_create_rental_bookings_table.php
./Modules/Booking/database/seeders/BookingDatabaseSeeder.php
./Modules/Booking/app/Providers/BookingServiceProvider.php
./Modules/Booking/app/Enums/LimousineBookingStatusEnum.php
./Modules/Booking/app/Enums/RentalBookingStatusEnum.php
./Modules/Booking/app/Models/RentalBooking.php
./Modules/Booking/app/Models/LimousineBooking.php
./Modules/Booking/app/Models/LimousineBookingTrip.php
./Modules/Booking/app/Models/BookingAdminNote.php
./Modules/Booking/app/Models/RentalBookingTrip.php
./Modules/Booking/app/Models/BookingExtra.php
./Modules/Booking/app/Transformers/LimousineBookingResource.php
./Modules/Booking/app/Transformers/RentalBookingResource.php
./Modules/Booking/app/Jobs/SendLimousineBookingEmailJob.php
./Modules/Booking/app/Jobs/SendRentalBookingEmailJob.php
./Modules/Booking/app/Jobs/SendAdminBookingNotificationsJob.php
./Modules/Booking/app/Jobs/SendCustomerBookingNotificationsJob.php
./Modules/Booking/app/Events/BookingCreated.php
./Modules/Booking/app/Events/BookingUpdated.php
./Modules/Booking/app/Observers/LimousineBookingObserver.php
./Modules/Booking/app/Observers/RentalBookingObserver.php
./Modules/Dashboard/app/Transformers/RecentBookingResource.php
./Modules/Authentications/app/Http/Resources/LimousineBookingListResource.php
./Modules/Authentications/app/Http/Resources/RentalBookingListResource.php
./Modules/Authentications/app/Http/Requests/BookingFilterRequest.php
./Modules/Reports/app/Http/Requests/LimousineBookingReportRequest.php
./Modules/Reports/app/Http/Requests/RentalBookingReportRequest.php
./Modules/Reports/app/Http/Services/RentalBookingReportService.php
./Modules/Reports/app/Http/Services/LimousineBookingReportService.php
./Modules/Booking/app/Transformers/Admin/SingleRentalBookingResource.php
./Modules/Booking/app/Transformers/Admin/SingleLimousineBookingResource.php
./Modules/Booking/app/Transformers/Admin/LimousineBookingTripResource.php
./Modules/Booking/app/Transformers/Site/SingleRentalBookingResource.php
./Modules/Booking/app/Transformers/Site/SingleLimousineBookingResource.php
./Modules/Booking/app/Transformers/Site/LimousineBookingTripResource.php
./Modules/Booking/app/Http/Repositories/LimousineBookingRepository.php
./Modules/Booking/app/Http/Repositories/RentalBookingRepository.php
./Modules/Booking/app/Http/Requests/CancelBookingRequest.php
./Modules/Booking/app/Http/Requests/CancelRentalSiteBookingRequest.php
./Modules/Booking/app/Http/Requests/RentalBooking
./Modules/Booking/app/Http/Requests/CancelLimousineSiteBookingRequest.php
./Modules/Booking/app/Http/Requests/LimousineBooking
./Modules/Booking/resources/lang/en/Booking.php
./Modules/Booking/resources/lang/en/RentalBooking.php
./Modules/Booking/resources/lang/en/limousineBooking.php
./.git/refs/remotes/origin/task/BookingRefactoring
./.git/refs/remotes/origin/task/allowBookingExtentionWhenInProgress
./.git/refs/remotes/origin/task/addLastBookingDateToCustomers
./.git/refs/remotes/origin/task/booking-module-security-hardening
./.git/refs/remotes/origin/fixbug/rentalBookingAddressInDashboard
./.git/refs/remotes/origin/fixbug/booking-completion-document-validation
./.git/refs/remotes/origin/fixbug/booking-confirmation-sender-email
./.git/refs/remotes/origin/feature/booking-notification-redirect
./Modules/Booking/resources/lang/ar/Booking.php
./Modules/Booking/resources/lang/ar/RentalBooking.php
./Modules/Booking/resources/lang/ar/limousineBooking.php
./Modules/Reports/app/Http/Controllers/Admin/LimousineBookingReportController.php
./Modules/Reports/app/Http/Controllers/Admin/RentalBookingReportController.php
./Modules/Booking/app/Classes/Actions/Limo/PrepareLimousineBookingDataAction.php
./Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php
./Modules/Booking/app/Http/Controllers/Admin/LimousineBookingController.php
./Modules/Booking/app/Http/Controllers/Site/RentalBookingController.php
./Modules/Booking/app/Http/Controllers/Site/LimousineBookingController.php
./.git/logs/refs/heads/hotfix/limousine-booking-datetime-validation
./.git/logs/refs/heads/hotfix/booking-validation-message
./.git/logs/refs/heads/hotfix/booking-total-amount-calculation
./.git/logs/refs/heads/hotfix/booking-email-notifications
./.git/logs/refs/heads/hotfix/limousine-booking-amenities
./.git/logs/refs/heads/hotfix/limousine-booking-airport-city-validation
./.git/logs/refs/heads/hotfix/booking-extension-validation
./.git/logs/refs/heads/hotfix/booking-search-optimization
./.git/logs/refs/heads/hotfix/limousine-booking-loyalty-points-calculation
./.git/logs/refs/heads/hotfix/booking-calculation-logic-transformer
./.git/logs/refs/heads/hotfix/booking-read-status-handling
./.git/logs/refs/heads/hotfix/booking-driver-relation-trip-data
./.git/logs/refs/heads/hotfix/rental-booking-office-filter
./.git/logs/refs/heads/hotfix/booking-payment-status-calculation-extras
./.git/logs/refs/heads/hotfix/booking-pricing-validation
./.git/logs/refs/heads/hotfix/change-booking-status
./.git/logs/refs/heads/hotfix/limousine-booking-site-resources
./.git/logs/refs/heads/feat/booking-airport-fees-calculation
./.git/logs/refs/heads/fix/booking-completion-check
./.git/logs/refs/heads/fix/booking-activity-log-cancellation
./.git/logs/refs/heads/fix/booking-pickup-location
./.git/logs/refs/heads/fix/booking-duration-validation
./.git/logs/refs/heads/fix/booking-module-security-hardening
./.git/logs/refs/heads/fix/vehicle-booking-availability-status-filter
./.git/logs/refs/heads/task/update-limousine-booking-apis
./.git/logs/refs/heads/task/fix-rentalBookingCalculateTotal-logic
./.git/logs/refs/heads/task/booking-add-office-id
./.git/logs/refs/heads/task/restructure-limousine-booking-request-service
./.git/logs/refs/heads/hotix/booking-location-translations
./.git/logs/refs/heads/fixbug/booking-confirmation-sender-email
./.git/logs/refs/heads/feature/limousine-booking-customer-search
./.git/logs/refs/heads/feature/booking-read-status-tracking
./.git/logs/refs/heads/feature/booking-payment-status-update-extras
./.git/logs/refs/heads/feature/booking-trip-status-cancellation
./.git/logs/refs/heads/feature/auth-booking-pagination-dropoff-details
./.git/logs/refs/heads/feature/rental-booking-update-validation
./.git/logs/refs/heads/feature/offers-rental-bookings
./.git/logs/refs/heads/feature/booking
./.git/logs/refs/heads/feature/booking-update-extras
./.git/logs/refs/heads/feature/extra-bookingextras-relation
./.git/logs/refs/heads/feature/limousine-booking-update-endpoint
./.git/logs/refs/heads/feature/booking-remaining-payment
./.git/logs/refs/heads/feature/booking-vehicle-availability-validation
./.git/logs/refs/heads/feature/rental-bookings-crud-api
./.git/logs/refs/heads/feature/booking-payments-handling
./.git/logs/refs/heads/feature/limousine-booking-total-breakdown
./.git/logs/refs/heads/feature/booking-extras-location-options
./.git/logs/refs/heads/feature/booking-extend-pricing-recalculation
./.git/logs/refs/heads/feature/booking-promo-wallet-calculation
./.git/logs/refs/heads/feature/booking-extend-requests
./.git/logs/refs/heads/feature/booking-offer-support
./.git/logs/refs/heads/feature/limousine-booking-resource-transformer
./.git/logs/refs/heads/feature/booking-missing-management-apis
./.git/logs/refs/heads/feature/rental-booking-total-calculation-endpoint
./.git/logs/refs/heads/feature/limousine-booking-discount-update
./.git/logs/refs/heads/feature/booking-vehicle-translations
./.git/logs/refs/heads/feature/rental-booking-total-amount-api
./.git/logs/refs/heads/feature/booking-remove-vehicle
./.git/logs/refs/heads/feature/booking-location-areas
./.git/logs/refs/heads/feature/booking-availability-filtering
./.git/logs/refs/heads/feature/limousine-booking-site-resources
./.git/logs/refs/heads/refactor/booking-use-rentalBookingRepository
./.git/logs/refs/remotes/origin/booking-remove-vat
./.git/refs/remotes/origin/hotfix/bookingTripStatusSync
./.git/refs/remotes/origin/hotfix/createRentalBookingBugs
./.git/refs/remotes/origin/hotfix/classImageInMyBookings
./.git/refs/remotes/origin/fix/booking-extension-remote-city-pricing
./.git/refs/remotes/origin/fix/booking-activity-log-cancellation
./.git/refs/remotes/origin/fix/booking-module-security-hardening
./.git/refs/remotes/origin/fix/vehicle-booking-availability-status-filter
./resources/views/emails/templates/admins/bookings/limousine/new-booking.blade.php
./resources/views/emails/templates/admins/bookings/rental/new-booking.blade.php
./Modules/Booking/app/Http/Services/Admin/RentalBookingService.php
./Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php
./Modules/Booking/app/Http/Services/Site/RentalBookingService.php
./Modules/Booking/app/Http/Services/Site/LimousineBookingService.php
./Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCalculateTotalAmountRequest.php
./Modules/Booking/app/Http/Requests/RentalBooking/Admin/ExtendRentalBookingRequest.php
./Modules/Booking/app/Http/Requests/RentalBooking/Admin/RentalBookingCreateRequest.php
./Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCalculateTotalRequest.php
./Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingUpdateRequest.php
./Modules/Booking/app/Http/Requests/RentalBooking/Site/RentalBookingCreateRequest.php
./Modules/Booking/app/Http/Requests/LimousineBooking/Admin/LimousineBookingCalculateTotalRequest.php
./Modules/Booking/app/Http/Requests/LimousineBooking/Admin/ExtendLimousineBookingRequest.php
./Modules/Booking/app/Http/Requests/LimousineBooking/Admin/LimousineBookingCreateRequest.php
./Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingCalculateTotalRequest.php
./Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingUpdateRequest.php
./Modules/Booking/app/Http/Requests/LimousineBooking/Site/LimousineBookingCreateRequest.php
./.git/logs/refs/remotes/origin/hotfix/limousine-booking-datetime-validation
./.git/logs/refs/remotes/origin/hotfix/booking-validation-message
./.git/logs/refs/remotes/origin/hotfix/bookingTripStatusSync
./.git/logs/refs/remotes/origin/hotfix/booking-total-amount-calculation
./.git/logs/refs/remotes/origin/hotfix/booking-email-notifications
./.git/logs/refs/remotes/origin/hotfix/createRentalBookingBugs
./.git/logs/refs/remotes/origin/hotfix/limousine-booking-amenities
./.git/logs/refs/remotes/origin/hotfix/booking-cancellation-refund
./.git/logs/refs/remotes/origin/hotfix/limousine-booking-airport-city-validation
./.git/logs/refs/remotes/origin/hotfix/booking-extension-validation
./.git/logs/refs/remotes/origin/hotfix/booking-search-optimization
./.git/logs/refs/remotes/origin/hotfix/limousine-booking-loyalty-points-calculation
./.git/logs/refs/remotes/origin/hotfix/booking-calculation-logic-transformer
./.git/logs/refs/remotes/origin/hotfix/booking-read-status-handling
./.git/logs/refs/remotes/origin/hotfix/booking-driver-relation-trip-data
./.git/logs/refs/remotes/origin/hotfix/rental-booking-office-filter
./.git/logs/refs/remotes/origin/hotfix/booking-payment-status-calculation-extras
./.git/logs/refs/remotes/origin/hotfix/booking-pricing-validation
./.git/logs/refs/remotes/origin/hotfix/classImageInMyBookings
./.git/logs/refs/remotes/origin/hotfix/change-booking-status
./.git/logs/refs/remotes/origin/hotfix/limousine-booking-site-resources
./.git/logs/refs/remotes/origin/feat/booking-airport-fees-calculation
./.git/logs/refs/remotes/origin/fix/booking-extension-remote-city-pricing
./.git/logs/refs/remotes/origin/fix/booking-completion-check
./.git/logs/refs/remotes/origin/fix/booking-activity-log-cancellation
./.git/logs/refs/remotes/origin/fix/limousine-booking-update-data
./.git/logs/refs/remotes/origin/fix/booking-activity-logs
./.git/logs/refs/remotes/origin/fix/booking-cancellation-refund-method
./.git/logs/refs/remotes/origin/fix/booking-pickup-location
./.git/logs/refs/remotes/origin/fix/booking-duration-validation
./.git/logs/refs/remotes/origin/fix/booking-payment-status-partial-wallet
./.git/logs/refs/remotes/origin/fix/booking-module-security-hardening
./.git/logs/refs/remotes/origin/fix/vehicle-booking-availability-status-filter
./.git/logs/refs/remotes/origin/task/update-limousine-booking-apis
./.git/logs/refs/remotes/origin/task/BookingRefactoring
./.git/logs/refs/remotes/origin/task/allowBookingExtentionWhenInProgress
./.git/logs/refs/remotes/origin/task/updateLimoBookingCreation
./.git/logs/refs/remotes/origin/task/addLastBookingDateToCustomers
./.git/logs/refs/remotes/origin/task/booking-module-security-hardening
./.git/logs/refs/remotes/origin/task/fix-rentalBookingCalculateTotal-logic
./.git/logs/refs/remotes/origin/task/booking-add-office-id
./.git/logs/refs/remotes/origin/task/CalculateLimousineBookingApi
./.git/logs/refs/remotes/origin/task/restructure-limousine-booking-request-service
./.git/logs/refs/remotes/origin/hotix/booking-location-translations
./.git/logs/refs/remotes/origin/fixbug/addPaymentMethodTransactionToLimoBooking
./.git/logs/refs/remotes/origin/fixbug/rentalBookingAddressInDashboard
./.git/logs/refs/remotes/origin/fixbug/booking-completion-document-validation
./.git/logs/refs/remotes/origin/fixbug/rental-booking-auto-decline-expired
./.git/logs/refs/remotes/origin/fixbug/limousine-booking-details-response
./.git/logs/refs/remotes/origin/fixbug/booking-confirmation-sender-email
./.git/logs/refs/remotes/origin/fixbug/limousine-booking-wallet-promo-calculations
./.git/logs/refs/remotes/origin/feature/booking-error-handling-improvements
./.git/logs/refs/remotes/origin/feature/limousine-booking-customer-search
./.git/logs/refs/remotes/origin/feature/booking-read-status-tracking
./.git/logs/refs/remotes/origin/feature/booking-payment-status-update-extras
./.git/logs/refs/remotes/origin/feature/booking-trip-status-cancellation
./.git/logs/refs/remotes/origin/feature/booking-dropoff-location-resource
./.git/logs/refs/remotes/origin/feature/auth-booking-pagination-dropoff-details
./.git/logs/refs/remotes/origin/feature/rental-booking-update-validation
./.git/logs/refs/remotes/origin/feature/offers-rental-bookings
./.git/logs/refs/remotes/origin/feature/booking
./.git/logs/refs/remotes/origin/feature/booking-update-extras
./.git/logs/refs/remotes/origin/feature/extra-bookingextras-relation
./.git/logs/refs/remotes/origin/feature/limousine-booking-update-endpoint
./.git/logs/refs/remotes/origin/feature/booking-remaining-payment
./.git/logs/refs/remotes/origin/feature/booking-vehicle-availability-validation
./.git/logs/refs/remotes/origin/feature/rental-bookings-crud-api
./.git/logs/refs/remotes/origin/feature/booking-payments-handling
./.git/logs/refs/remotes/origin/feature/limousine-booking-total-breakdown
./.git/logs/refs/remotes/origin/feature/booking-extras-location-options
./.git/logs/refs/remotes/origin/feature/booking-extend-pricing-recalculation
./.git/logs/refs/remotes/origin/feature/booking-promo-wallet-calculation
./.git/logs/refs/remotes/origin/feature/booking-extend-requests
./.git/logs/refs/remotes/origin/feature/booking-offer-support
./.git/logs/refs/remotes/origin/feature/limousine-booking-resource-transformer
./.git/logs/refs/remotes/origin/feature/booking-missing-management-apis
./.git/logs/refs/remotes/origin/feature/optimize-limousine-booking-api-response
./.git/logs/refs/remotes/origin/feature/rental-booking-total-calculation-endpoint
./.git/logs/refs/remotes/origin/feature/booking-improvements
./.git/logs/refs/remotes/origin/feature/limousine-booking-discount-update
./.git/logs/refs/remotes/origin/feature/booking-vehicle-translations
./.git/logs/refs/remotes/origin/feature/booking-loyalty-points
./.git/logs/refs/remotes/origin/feature/rental-booking
./.git/logs/refs/remotes/origin/feature/rental-booking-total-amount-api
./.git/logs/refs/remotes/origin/feature/booking-remove-vehicle
./.git/logs/refs/remotes/origin/feature/booking-notification-redirect
./.git/logs/refs/remotes/origin/feature/booking-location-areas
./.git/logs/refs/remotes/origin/feature/booking-availability-filtering
./.git/logs/refs/remotes/origin/feature/enhance-limousine-booking-confirmation-email
./.git/logs/refs/remotes/origin/feature/limousine-booking-site-resources
./.git/logs/refs/remotes/origin/refactor/rental-booking
./.git/logs/refs/remotes/origin/refactor/booking-use-rentalBookingRepository
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rniE \"in_review|in review|under_review|InReview|UnderReview\" --include=\"*.php\" . 2>/dev/null | grep -v vendor",
  "description": "Search for review status keywords"
}
```

<sub>↳ نتيجة أداة:</sub>

```
app/Console/Commands/ProcessRentalBookingsCommand.php:46:        $bookings = RentalBooking::where('status', RentalBookingStatusEnum::IN_REVIEW->value)
app/Console/Commands/UpdateExpiredRentalBookings.php:23:                ->where('status', RentalBookingStatusEnum::IN_REVIEW->value)
resources/views/emails/templates/customers/bookings/rental/in-review.blade.php:5:    <title>Booking In Review</title>
resources/views/emails/templates/customers/bookings/rental/in-review.blade.php:38:            <h1>Booking In Review</h1>
Modules/Authentications/app/Http/Resources/RentalBookingListResource.php:96:            RentalBookingStatusEnum::IN_REVIEW->value => 'In Review',
Modules/Authentications/app/Http/Services/Site/AuthenticationService.php:551:                    $conditions['in']['status'] = [RentalBookingStatusEnum::IN_PROGRESS->value, RentalBookingStatusEnum::CONFIRMED->value, RentalBookingStatusEnum::IN_REVIEW->value];
Modules/Booking/app/Jobs/SendRentalBookingEmailJob.php:43:            if (!in_array($this->rentalBooking->status, [RentalBookingStatusEnum::IN_REVIEW->value, RentalBookingStatusEnum::CONFIRMED->value, RentalBookingStatusEnum::CANCELLED->value])) {
Modules/Booking/app/Jobs/SendRentalBookingEmailJob.php:50:                RentalBookingStatusEnum::IN_REVIEW->value => 'Rental Booking In Review',
Modules/Booking/app/Jobs/SendRentalBookingEmailJob.php:56:                RentalBookingStatusEnum::IN_REVIEW->value => 'in-review',
Modules/Booking/app/Enums/RentalBookingStatusEnum.php:7:    case IN_REVIEW = 'in-review';
Modules/Booking/app/Transformers/Site/SingleRentalBookingResource.php:35:            'is_editable' => in_array($this->status, [RentalBookingStatusEnum::IN_REVIEW->value, RentalBookingStatusEnum::CONFIRMED->value]),
Modules/Booking/app/Http/Services/Site/RentalBookingService.php:100:                default => RentalBookingStatusEnum::IN_REVIEW->value,
Modules/Booking/app/Http/Services/Site/RentalBookingService.php:507:        if (!in_array($booking->status, [RentalBookingStatusEnum::IN_REVIEW->value, RentalBookingStatusEnum::CONFIRMED->value])) {
Modules/Booking/app/Http/Services/Admin/RentalBookingService.php:202:                'status' => !$this->customerRepository->findById($customerId)->documents()->invalid()->exists() ? RentalBookingStatusEnum::CONFIRMED->value : RentalBookingStatusEnum::IN_REVIEW->value,
Modules/Booking/app/Http/Services/Admin/RentalBookingService.php:480:            if (!in_array($booking->status, [RentalBookingStatusEnum::IN_REVIEW->value, RentalBookingStatusEnum::CONFIRMED->value])) {
Modules/Booking/app/Http/Services/Admin/RentalBookingService.php:591:            if (!in_array($booking->status, [RentalBookingStatusEnum::IN_REVIEW->value, RentalBookingStatusEnum::CONFIRMED->value])) {
Modules/Payment/app/Http/Services/Site/MpgsService.php:313:                default => RentalBookingStatusEnum::IN_REVIEW->value,
Modules/Dashboard/app/Http/Repositories/DashboardRepository.php:235:                ->whereIn('status', [RentalBookingStatusEnum::CONFIRMED->value, RentalBookingStatusEnum::IN_REVIEW->value])
Modules/Booking/app/Jobs/SendCustomerBookingNotificationsJob.php:128:                RentalBookingStatusEnum::IN_REVIEW->value => 'Rental Booking In Review',
Modules/Booking/app/Jobs/SendCustomerBookingNotificationsJob.php:136:                    RentalBookingStatusEnum::IN_REVIEW->value => 'in-review',
Modules/Users/app/Http/Services/Admin/CustomerService.php:284:                default => RentalBookingStatusEnum::IN_REVIEW->value,
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Booking/app/Enums/RentalBookingStatusEnum.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Booking\Enums;
4	
5	enum RentalBookingStatusEnum: string
6	{
7	    case IN_REVIEW = 'in-review';
8	    case CONFIRMED = 'confirmed';
9	    case IN_PROGRESS = 'in-progress';
10	    case COMPLETED = 'completed';
11	    case CANCELLED = 'cancelled';
12	    case REJECTED = 'rejected';
13	    case DECLINED = 'declined';
14	
15	    public static function values(): array
16	    {
17	        return array_column(self::cases(), 'value');
18	    }
19	}
20	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Booking/app/Enums/LimousineBookingStatusEnum.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Booking\Enums;
4	
5	enum LimousineBookingStatusEnum: string
6	{
7	    case CONFIRMED = 'confirmed';
8	    case IN_PROGRESS = 'in-progress';
9	    case COMPLETED = 'completed';
10	    case CANCELLED = 'cancelled';
11	    case DECLINED = 'declined';
12	
13	    public static function values(): array
14	    {
15	        return array_column(self::cases(), 'value');
16	    }
17	}
18	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Booking/app/Models/RentalBooking.php",
  "limit": 30
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\Booking\Models;
4	
5	use App\Models\User;
6	use Modules\Offer\Models\Offer;
7	use Modules\Setting\Models\Area;
8	use Modules\Setting\Models\City;
9	use Modules\Setting\Models\Office;
10	use Modules\Setting\Models\Airport;
11	use Illuminate\Database\Eloquent\Model;
12	use Modules\Vehicles\Models\RentalClass;
13	use Illuminate\Database\Eloquent\Relations\HasMany;
14	use Modules\Payment\Models\PaymentMethodTransaction;
15	use Illuminate\Database\Eloquent\Relations\BelongsTo;
16	use Illuminate\Database\Eloquent\Factories\HasFactory;
17	use Modules\Offer\Models\PromoCode;
18	use Illuminate\Database\Eloquent\Relations\MorphMany;
19	use Modules\Payment\Enums\PaymentStatusEnum;
20	use Spatie\Activitylog\Models\Activity;
21	
22	class RentalBooking extends Model
23	{
24	    use HasFactory;
25	
26	    protected $fillable = [
27	        'number',
28	        'customer_id',
29	        'rental_class_id',
30	        'duration',
```

## 🤖 كلود

No "pending" or "under_review" status exists — the codebase uses `in-review` instead. Here are the findings:

**Enum files (PHP 8.1 backed enums, namespace `Modules\Booking\Enums`):**

`/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Booking/app/Enums/RentalBookingStatusEnum.php`
```php
enum RentalBookingStatusEnum: string
{
    case IN_REVIEW = 'in-review';
    case CONFIRMED = 'confirmed';
    case IN_PROGRESS = 'in-progress';
    case COMPLETED = 'completed';
    case CANCELLED = 'cancelled';
    case REJECTED = 'rejected';
    case DECLINED = 'declined';

    public static function values(): array { ... }
}
```

`/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Booking/app/Enums/LimousineBookingStatusEnum.php`
```php
enum LimousineBookingStatusEnum: string
{
    case CONFIRMED = 'confirmed';
    case IN_PROGRESS = 'in-progress';
    case COMPLETED = 'completed';
    case CANCELLED = 'cancelled';
    case DECLINED = 'declined';

    public static function values(): array { ... }
}
```
Note: limousine bookings have no `IN_REVIEW` or `REJECTED` case — only rental bookings do.

**Model files:**
- `/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Booking/app/Models/RentalBooking.php` (namespace `Modules\Booking\Models`, `status` is a plain string column, not cast to the enum)
- `/Users/yossefashraf/Documents/CodexMitchDesigns/Ecral/Modules/Booking/app/Models/LimousineBooking.php`

`IN_REVIEW` (value `'in-review'`, displayed as "In Review") is used extensively throughout `Modules/Booking`, `Modules/Authentications`, `Modules/Payment`, `Modules/Dashboard`, `Modules/Users`, and `app/Console/Commands` (e.g. `RentalBookingStatusEnum::IN_REVIEW->value`). No matches exist for `under_review`, `UnderReview`, or `pending` as status terms — `in-review` is the codebase's equivalent term.
