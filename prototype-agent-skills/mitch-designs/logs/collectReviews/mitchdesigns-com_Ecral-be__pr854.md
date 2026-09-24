# mitchdesigns-com/Ecral-be #854 — feat: Add booking activity logs to single limousine and rental bookin…

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/854
- **اتعمل:** 2026-01-28T14:53:06Z · **آخر تحديث:** 2026-02-01T09:08:27Z
- **الكومنتات:** 1 ملخّص مراجعة، 5 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-01-28T15:03:11Z

## كومنتات على الكود

### `Modules/Booking/app/Transformers/Site/SingleLimousineBookingResource.php`:60 — nadermohamed1998 · 2026-01-28T14:59:01Z
```diff
@@ -56,6 +57,7 @@ public function toArray($request)
             'wallet_discount' => round($this->wallet_discount, 2),
 
             'earned_points' => $this->earned_points,
+            'activity_logs' => ActivityLogService::getBookingActivityLogs($this->resource),
```
**nadermohamed1998:** No need for this key in the website API
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/854#discussion_r2737040851</sub>

### `Modules/Booking/app/Transformers/Site/SingleRentalBookingResource.php`:67 — nadermohamed1998 · 2026-01-28T14:59:18Z
```diff
@@ -63,7 +64,7 @@ public function toArray($request)
 
             'promo_code' => $this->promo_code_id ? PromoCodeResource::make($this->promoCode) : null,
             'promo_code_discount' => round($this->promo_code_discount, 2),
-
+            'activity_logs' => ActivityLogService::getBookingActivityLogs($this->resource),
```
**nadermohamed1998:** No need for this key in the website API
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/854#discussion_r2737042167</sub>

### `Modules/Booking/app/Transformers/Admin/SingleLimousineBookingResource.php`:67 — nadermohamed1998 · 2026-01-28T15:02:38Z
```diff
@@ -65,6 +64,7 @@ public function toArray(Request $request): array
             'trips' => LimousineBookingTripResource::collection($this->trips),
             'documents' => DocumentResource::collection($this->customer?->documents),
             'admin_notes' => AdminNoteResource::collection($this->adminNotes),
+            'activity_logs' => ActivityLogService::getBookingActivityLogs($this->resource),
```
**nadermohamed1998:** ⚠️ It’s better to expose activity_logs via an Eloquent relationship, also use the activity log resource to map the rows.

This keeps the resource focused on data representation, avoids service calls inside resources, and allows proper eager loading for better performance.
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/854#discussion_r2737058146</sub>

### `Modules/Booking/app/Transformers/Admin/SingleRentalBookingResource.php`:84 — nadermohamed1998 · 2026-01-28T15:02:54Z
```diff
@@ -80,6 +81,7 @@ public function toArray($request)
             'extras' => ExtraResource::collection($extras),
             'admin_notes' => AdminNoteResource::collection($this->adminNotes),
             'documents' => DocumentResource::collection($this->customer->documents),
+            'activity_logs' => ActivityLogService::getBookingActivityLogs($this->resource),
```
**nadermohamed1998:** ⚠️ It’s better to expose activity_logs via an Eloquent relationship, also use the activity log resource to map the rows.

This keeps the resource focused on data representation, avoids service calls inside resources, and allows proper eager loading for better performance.
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/854#discussion_r2737059323</sub>

### `app/Services/ActivityLogService.php`:432 — nadermohamed1998 · 2026-01-28T15:03:06Z
```diff
@@ -75,381 +70,389 @@ public static function getUserActivityLogs(User $user, int $limit = 20)
             ->limit($limit)
             ->get();
 
-        return ActivityLogResource::collection($activities);
+        return $activities->map(fn($activity) => [
+            'id' => $activity->id,
+            'name' => $activity->properties['name'] ?? 'Activity',
+            'slug' => $activity->properties['slug'] ?? $activity->log_name,
+            'description' => $activity->properties['desc'] ?? $activity->description,
+            'time_ago' => $activity->created_at->diffForHumans(),
+            'created_at' => $activity->created_at->toISOString(),
+            'properties' => $activity->properties->toArray(),
+            'event' => $activity->event,
+            'log_name' => $activity->log_name,
+        ])->toArray();
     }
 
-    public static function getEntityActivityLogs(Model $model, int $limit = 20)
-    {
-        $activities = Activity::forSubject($model)
-            ->orderBy('created_at', 'desc')
-            ->limit($limit)
-            ->get();
-
-        return ActivityLogResource::collection($activities);
-    }
-
-
-
-    private static function getBookingDescription(Model $booking): string
-    {
-        if (str_contains(class_basename($booking), 'Limousine')) {
-            $tripType = $booking->trip_type ?? 'one way';
-
-            return $tripType === 'round_trip' ? 'round trip' : 'one way';
-        }
-
-        if (str_contains(class_basename($booking), 'Rental')) {
-            if (isset($booking->pickup_date, $booking->dropoff_date)) {
-                $days = $booking->pickup_date->diffInDays($booking->dropoff_date);
-
-                return "Economy car rental for {$days} day" . ($days > 1 ? 's' : '');
-            }
-        }
-
-        return '';
-    }
+    // === USER ACTIVITIES ===
 
     public static function logUserRegistration(User $user): void
     {
-        $actorName = trim($user->first_name . ' ' . $user->last_name);
-        $msg = "New customer '{$actorName}' registered to the system";
-
-        activity('Customers')
-            ->performedOn($user)
-            ->causedBy($user)
-            ->log($msg);
+        self::logUserActivity(
+            $user,
+            'User Activity',
+            'user_activity',
+            'Signed up',
+            null,
+            [
+                'ip_address' => request()->ip(),
+                'user_agent' => request()->userAgent(),
+            ]
+        );
     }
 
-    public static function logUserLogin(User $user, string $guard = 'web'): void
+    public static function logUserLogin(User $user): void
     {
-        $actorName = trim($user->first_name . ' ' . $user->last_name);
-        $time = now()->format('h:iA');
-        $msg = "Customer '{$actorName}' logged in at {$time}";
-
-        activity('Customers')
-            ->performedOn($user)
-            ->causedBy($user)
-            ->withProperties(['guard' => $guard])
-            ->log($msg);
+        self::logUserActivity(
+            $user,
+            'User Activity',
+            'user_activity',
+            'Logged in',
+            null,
+            [
+                'ip_address' => request()->ip(),
+                'user_agent' => request()->userAgent(),
+            ]
+        );
+
+        $user->update(['last_login_at' => now()]);
     }
 
     public static function logUserLogout(User $user): void
     {
-        $actorName = trim($user->first_name . ' ' . $user->last_name);
-        $msg = "Customer '{$actorName}' logged out";
-
-        activity('Customers')
-            ->performedOn($user)
-            ->causedBy($user)
-            ->log($msg);
+        self::logUserActivity(
+            $user,
+            'User Activity',
+            'user_activity',
+            'Logged out',
+            null,
+            [
+                'ip_address' => request()->ip(),
+            ]
+        );
     }
 
-    public static function logProfileUpdate(User $user, array $changes): void
+    public static function logProfileUpdate(User $user, array $updatedFields = []): void
     {
-        $actorName = trim($user->first_name . ' ' . $user->last_name);
-        $msg = "Customer '{$actorName}' updated their profile details";
-
-        activity('Customers')
-            ->performedOn($user)
-            ->causedBy($user)
-            ->withProperties(['changes' => $changes])
-            ->log($msg);
+        self::logUserActivity(
+            $user,
+            'User Activity',
+            'user_activity',
+            'Updated profile information',
+            null,
+            [
+                'updated_fields' => $updatedFields,
+            ]
+        );
     }
 
-    /**
-     * Log a booking creation event.
-     * Generates TWO logs:
-     * 1. On the Booking: "Booking was created by customer: [Name]..."
-     * 2. On the Customer: "Customer created a booking #[Ref]..."
-     */
-    public static function logBookingCreation(Model $booking, User $customer): void
+    public static function logEmailVerification(User $user): void
     {
-        $bookingRef = $booking->booking_number ?? $booking->id;
-        $amount = $booking->total_amount ?? 0;
-        $currency = $booking->currency_code ?? 'EGP';
-        $time = $booking->created_at ? $booking->created_at->format('h:iA') : now()->format('h:iA');
-
-        $customerName = trim($customer->first_name . ' ' . $customer->last_name);
-
-        $msgBooking = "Booking was created by customer: {$customerName} with total amount {$amount}{$currency} at {$time}";
-        activity('Bookings')
-            ->performedOn($booking)
-            ->causedBy($customer)
-            ->withProperties(['amount' => $amount, 'currency' => $currency])
-            ->log($msgBooking);
-
-        $msgCustomer = "Customer created a booking #{$bookingRef} with total amount {$amount}{$currency} at {$time}";
-        activity('Customers')
-            ->performedOn($customer)
-            ->causedBy($customer)
-            ->withProperties(['booking_id' => $booking->id, 'amount' => $amount])
-            ->log($msgCustomer);
+        self::logUserActivity(
+            $user,
+            'User Activity',
+            'user_activity',
+            'Email verified'
+        );
     }
 
-    public static function logBookingStatusChange(Model $booking, User $actor, string $oldStatus, string $newStatus): void
-    {
-        $bookingRef = $booking->booking_number ?? $booking->id;
-        $time = now()->format('h:iA');
-        $actorName = trim($actor->first_name . ' ' . $actor->last_name);
-
-        $msgBooking = "Booking status changed from '{$oldStatus}' to '{$newStatus}' by {$actorName} at {$time}";
-        activity('Bookings')
-            ->performedOn($booking)
-            ->causedBy($actor)
-            ->withProperties(['old_status' => $oldStatus, 'new_status' => $newStatus])
-            ->log($msgBooking);
-
-        if ($booking->customer_id) {
-            $msgCustomer = "Booking #{$bookingRef} status was updated to '{$newStatus}' by {$actorName} at {$time}";
-            if ($booking->customer) {
-                activity('Customers')
-                    ->performedOn($booking->customer)
-                    ->causedBy($actor)
-                    ->withProperties(['booking_id' => $booking->id, 'status' => $newStatus])
-                    ->log($msgCustomer);
-            }
-        }
-    }
+    // === DOCUMENT ACTIVITIES ===
 
-    public static function logBookingCancellation(Model $booking, User $actor, ?string $reason = null): void
+    public static function logDocumentUpload(User $user, $document): void
     {
-        self::logBookingStatusChange($booking, $actor, $booking->status ?? 'unknown', 'cancelled');
-
-        if ($reason) {
-            $actorName = trim($actor->first_name . ' ' . $actor->last_name);
-            $msg = "Booking cancellation reason: {$reason} (recorded by {$actorName})";
-            activity('Bookings')
-                ->performedOn($booking)
-                ->causedBy($actor)
-                ->withProperties(['reason' => $reason])
-                ->log($msg);
-        }
+        $documentType = $document->name ?? 'document';
+
+        self::logUserActivity(
+            $user,
+            'Document Activity',
+            'document_activity',
+            "Uploaded {$documentType}",
+            $document,
+            [
+                'document_type' => $documentType,
+                'document_id' => $document->id,
+            ]
+        );
     }
 
-    public static function logPaymentMade(Model $payment, Model $booking): void
+    public static function logDocumentVerification(User $user, $document): void
     {
-        $amount = $payment->amount;
-        $currency = $payment->currency ?? 'EGP';
-        $method = $payment->payment_method ?? 'Unknown';
-        $user = Auth::user();
-        $actorName = $user ? trim($user->first_name . ' ' . $user->last_name) : 'System';
-
-        $msg = "Payment of {$amount}{$currency} was made via {$method} by {$actorName}";
-        activity('Bookings')
-            ->performedOn($booking)
-            ->causedBy($user)
-            ->withProperties($payment->toArray())
-            ->log($msg);
+        self::logUserActivity(
+            $user,
+            'Document Activity',
+            'document_activity',
+            'Document verification completed',
+            $document,
+            [
+                'document_type' => $document->name,
+                'document_id' => $document->id,
+            ]
+        );
     }
 
-    public static function logPaymentFailed(Model $booking, string $reason, float $amount): void
+    // === BOOKING ACTIVITIES ===
+
+    public static function logBookingCreation(User $user, Model $booking): void
     {
-        $user = Auth::user();
-        $actorName = $user ? trim($user->first_name . ' ' . $user->last_name) : 'System';
+        $bookingId = $booking->booking_number ?? $booking->number ?? $booking->id;
+        $bookingType = class_basename($booking);
+        $description = self::getBookingDescription($booking);
+
+        // Format: "Started limousine booking - Economy car rental for 3 days"
+        $formattedDescription = 'Started ' . strtolower(str_replace('Booking', '', $bookingType)) . ' booking';
+        if ($description) {
+            $formattedDescription .= " - {$description}";
+        }
 
-        $msg = "Payment of {$amount} failed. Reason: {$reason}. Attempted by {$actorName}";
-        activity('Bookings')
-            ->performedOn($booking)
-            ->causedBy($user)
-            ->withProperties(['reason' => $reason, 'amount' => $amount])
-            ->log($msg);
+        self::logUserActivity(
+            $user,
+            'Booking Activity',
+            'booking_activity',
+            $formattedDescription,
+            $booking,
+            [
+                'booking_id' => $bookingId,
+                'booking_type' => $bookingType,
+                'amount' => $booking->total_amount ?? 0,
+            ]
+        );
     }
 
-    public static function logDocumentUpload(User $user, string $documentType): void
+    public static function logBookingCompletion(User $user, Model $booking): void
     {
-        $actorName = trim($user->first_name . ' ' . $user->last_name);
-        $msg = "Customer '{$actorName}' uploaded a new document: {$documentType}";
-
-        activity('Customers')
-            ->performedOn($user)
-            ->causedBy($user)
-            ->withProperties(['document_type' => $documentType])
-            ->log($msg);
+        $bookingId = $booking->booking_number ?? $booking->number ?? $booking->id;
+
+        self::logUserActivity(
+            $user,
+            'Booking Activity',
+            'booking_activity',
+            "Completed booking #{$bookingId}",
+            $booking,
+            [
+                'booking_id' => $bookingId,
+                'booking_type' => class_basename($booking),
+                'amount' => $booking->total_amount ?? 0,
+            ]
+        );
     }
 
-    public static function logDocumentVerification(User $user, string $documentType, string $status, User $verifier): void
+    public static function logBookingCancellation(User $user, Model $booking, string $reason = ''): void
     {
-        $verifierName = trim($verifier->first_name . ' ' . $verifier->last_name);
-        $customerName = trim($user->first_name . ' ' . $user->last_name);
-
-        $msg = "Document '{$documentType}' for customer '{$customerName}' was marked as '{$status}' by {$verifierName}";
-
-        activity('Customers')
-            ->performedOn($user)
-            ->causedBy($verifier)
-            ->withProperties(['document_type' => $documentType, 'status' => $status])
-            ->log($msg);
+        $bookingId = $booking->booking_number ?? $booking->number ?? $booking->id;
+
+        self::logUserActivity(
+            $user,
+            'Booking Activity',
+            'booking_activity',
+            "Cancelled booking #{$bookingId}",
+            $booking,
+            [
+                'booking_id' => $bookingId,
+                'booking_type' => class_basename($booking),
+                'cancellation_reason' => $reason,
+            ]
+        );
     }
 
-    private static function getChannelForModel(Model $model): string
+    public static function logBookingModification(User $user, Model $booking, array $modifiedFields = []): void
     {
-        $class = class_basename($model);
-
-        if (str_contains($class, 'Booking')) {
-            return 'Bookings';
-        }
+        $bookingId = $booking->booking_number ?? $booking->number ?? $booking->id;
 
-        if (str_contains($class, 'User') || str_contains($class, 'Customer')) {
-            return 'Customers';
+        // Format: "Requested booking modification" or "Changed pickup time for booking #56782"
+        $description = 'Requested booking modification';
+        if (in_array('pickup_time', $modifiedFields) || in_array('time', $modifiedFields)) {
+            $description = "Changed pickup time for booking #{$bookingId}";
         }
 
-        return 'Pre-sets';
+        self::logUserActivity(
+            $user,
+            'Booking Activity',
+            'booking_activity',
+            $description,
+            $booking,
+            [
+                'booking_id' => $bookingId,
+                'booking_type' => class_basename($booking),
+                'modified_fields' => $modifiedFields,
+            ]
+        );
     }
 
-    public static function logEntityCreation(Model $model): void
+    private static function getBookingDescription(Model $booking): string
     {
-        $name = self::getLoggableName($model);
-        $class = self::getReadableClassName($model);
-        $user = Auth::user();
-        $actorName = trim($user->first_name . ' ' . $user->last_name);
-        $channel = self::getChannelForModel($model);
-
-        $msg = "{$class} '{$name}' was added to the system by {$actorName}";
+        if (str_contains(class_basename($booking), 'Limousine')) {
+            $tripType = $booking->trip_type ?? 'one way';
 
-        activity($channel)
-            ->performedOn($model)
-            ->causedBy($user)
-            ->withProperties($model->toArray())
-            ->log($msg);
-    }
+            return $tripType === 'round_trip' ? 'round trip' : 'one way';
+        }
 
-    public static function logEntityUpdate(Model $model, array $changes = []): void
-    {
-        $name = self::getLoggableName($model);
-        $class = self::getReadableClassName($model);
-        $user = Auth::user();
-        $actorName = $user ? trim($user->first_name . ' ' . $user->last_name) : 'System';
-        $channel = self::getChannelForModel($model);
+        if (str_contains(class_basename($booking), 'Rental')) {
+            if (isset($booking->pickup_date, $booking->dropoff_date)) {
+                $days = $booking->pickup_date->diffInDays($booking->dropoff_date);
 
-        $msg = "{$class} '{$name}' details were updated by {$actorName}";
+                return "Economy car rental for {$days} day" . ($days > 1 ? 's' : '');
+            }
+        }
 
-        activity($channel)
-            ->performedOn($model)
-            ->causedBy($user)
-            ->withProperties(['changes' => $changes])
-            ->log($msg);
+        return '';
     }
 
-    public static function logEntityDeletion(Model $model): void
-    {
-        $name = self::getLoggableName($model);
-        $class = self::getReadableClassName($model);
-        $user = Auth::user();
-        $actorName = $user ? trim($user->first_name . ' ' . $user->last_name) : 'System';
-        $channel = self::getChannelForModel($model);
+    // === PAYMENT ACTIVITIES ===
 
-        $msg = "{$class} '{$name}' was removed from the system by {$actorName}";
-
-        activity($channel)
-            ->performedOn($model)
-            ->causedBy($user)
-            ->withProperties($model->toArray())
-            ->log($msg);
-    }
-
-    // ... helpers ...
+    public static function logPaymentMade(
+        User $user,
+        float $amount,
+        string $currency = 'EGP',
+        ?string $bookingId = null,
+        array $additionalProperties = []
+    ): void {
+        $formattedAmount = $currency . ' ' . number_format($amount, 2);
+
+        // Format: "EGP 1,850 for booking #56782" or just "EGP 1,850"
+        $description = $formattedAmount;
+        if ($bookingId) {
+            $description .= " for booking #{$bookingId}";
+        }
 
-    public static function logDriverStatusChange(Model $driver, string $newStatus): void
-    {
-        $name = $driver->full_name ?? 'Driver';
-        $user = Auth::user();
-        $actorName = $user ? trim($user->first_name . ' ' . $user->last_name) : 'System';
+        $properties = array_merge([
+            'amount' => $amount,
+            'currency' => $currency,
+            'formatted_amount' => $formattedAmount,
+        ], $additionalProperties);
 
-        $msg = "Driver '{$name}' status was updated to '{$newStatus}' by {$actorName}";
+        if ($bookingId) {
+            $properties['booking_id'] = $bookingId;
+        }
 
-        activity('Pre-sets')
-            ->performedOn($driver)
-            ->causedBy($user)
-            ->withProperties(['status' => $newStatus])
-            ->log($msg);
+        self::logUserActivity(
+            $user,
+            'Made payment',
+            'payment_made',
+            $description,
+            null,
+            $properties
+        );
     }
 
-    public static function logOfferCreation(Model $model): void
-    {
-        $name = self::getLoggableName($model);
-        $class = self::getReadableClassName($model);
-        $user = Auth::user();
+    public static function logPaymentFailed(
+        User $user,
+        float $amount,
+        string $reason,
+        ?string $bookingId = null
+    ): void {
+        $formattedAmount = 'EGP ' . number_format($amount, 2);
+        $description = "Payment failed - {$formattedAmount}";
+        if ($bookingId) {
+            $description .= " for booking #{$bookingId}";
+        }
 
-        $value = $model->amount ?? $model->value ?? $model->discount_value ?? null;
-        $valueStr = $value ? " with value {$value}" : "";
+        $properties = [
+            'amount' => $amount,
+            'currency' => 'EGP',
+            'failure_reason' => $reason,
+        ];
 
-        $msg = "{$class} '{$name}' created{$valueStr}";
+        if ($bookingId) {
+            $properties['booking_id'] = $bookingId;
+        }
 
-        activity('Offer Management')
-            ->performedOn($model)
-            ->causedBy($user)
-            ->withProperties($model->toArray())
-            ->log($msg);
+        self::logUserActivity(
+            $user,
+            'Payment Failed',
+            'payment_failed',
+            $description,
+            null,
+            $properties
+        );
     }
 
-    public static function logOfferUpdate(Model $model, array $changes = []): void
-    {
-        $name = self::getLoggableName($model);
-        $class = self::getReadableClassName($model);
-        $user = Auth::user();
-
-        $value = $model->amount ?? $model->value ?? $model->discount_value ?? null;
-        $valueStr = $value ? " with value {$value}" : "";
-
-        $msg = "{$class} '{$name}' updated{$valueStr}";
+    public static function logRefund(
+        User $user,
+        float $amount,
+        ?string $bookingId = null,
+        string $reason = ''
+    ): void {
+        $formattedAmount = 'EGP ' . number_format($amount, 2);
+        $description = "Received refund - {$formattedAmount}";
+        if ($bookingId) {
+            $description .= " for booking #{$bookingId}";
+        }
 
-        activity('Offer Management')
-            ->performedOn($model)
-            ->causedBy($user)
-            ->withProperties(['changes' => $changes])
-            ->log($msg);
-    }
+        $properties = [
+            'amount' => $amount,
+            'currency' => 'EGP',
+            'formatted_amount' => $formattedAmount,
+            'refund_reason' => $reason,
+        ];
 
-    public static function logOfferDeletion(Model $model): void
-    {
-        $name = self::getLoggableName($model);
-        $class = self::getReadableClassName($model);
-        $user = Auth::user();
-
-        $msg = "{$class} deleted";
+        if ($bookingId) {
+            $properties['booking_id'] = $bookingId;
+        }
 
-        activity('Offer Management')
-            ->performedOn($model)
-            ->causedBy($user)
-            ->withProperties($model->toArray())
-            ->log($msg);
+        self::logUserActivity(
+            $user,
+            'Received Refund',
+            'refund_received',
+            $description,
+            null,
+            $properties
+        );
     }
 
-    public static function logPriceUpdate(Model $priceModel, float $oldPrice, float $newPrice): void
-    {
-        $class = self::getReadableClassName($priceModel);
-        $user = Auth::user();
-        $actorName = $user ? trim($user->first_name . ' ' . $user->last_name) : 'System';
+    // === HELPER METHODS ===
 
-        $msg = "{$class} price changed from {$oldPrice} to {$newPrice} by {$actorName}";
-
-        activity('Pre-sets')
-            ->performedOn($priceModel)
-            ->causedBy($user)
-            ->withProperties(['old_price' => $oldPrice, 'new_price' => $newPrice])
-            ->log($msg);
-    }
-
-    // ... helpers ...
+    /**
+     * Smart logging method that auto-enriches context
+     */
+    public static function log(
+        string $name,
+        string $slug,
+        string $desc,
+        ?User $user = null,
+        ?Model $subject = null,
+        array $context = []
+    ): Activity {
+        // Auto-detect user if not provided
+        if (!$user && auth()->check()) {
+            $user = auth()->user();
+        }
 
-    private static function getReadableClassName(Model $model): string
-    {
-        $class = class_basename($model);
-        // "RentalBooking" -> "Rental Booking"
-        return trim(preg_replace('/(?<!\ )[A-Z]/', ' $0', $class));
+        // Auto-enrich context with common data
+        $context = array_merge([
+            'ip_address' => request()->ip(),
+            'user_agent' => request()->userAgent(),
+            'timestamp' => now()->toISOString(),
+        ], $context);
+
+        // Log as user or system activity
+        return $user
+            ? self::logUserActivity($user, $name, $slug, $desc, $subject, $context)
+            : self::logSystemActivity($name, $slug, $desc, $subject, $context);
     }
 
-    private static function getLoggableName(Model $model): string
+    public static function getBookingActivityLogs(Model $booking): array
```
**nadermohamed1998:** No need for this function
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/854#discussion_r2737060274</sub>
