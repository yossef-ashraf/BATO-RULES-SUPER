# mitchdesigns-com/Kemetland-Bord #152 — Feature/hostaway webhooks implementations

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Kemetland-Bord/pull/152
- **اتعمل:** 2026-02-18T14:55:26Z · **آخر تحديث:** 2026-02-19T09:33:07Z
- **الكومنتات:** 1 ملخّص مراجعة، 3 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-02-18T15:27:34Z

## كومنتات على الكود

### `app/Services/Hostaway/Reservations/SyncReservationToHostawayService.php`:90 — nadermohamed1998 · 2026-02-18T15:22:50Z
```diff
@@ -88,9 +88,13 @@ protected function updateReservation(Reservation $reservation): array
     {
         $statusMap = [
             'pending' => 'new',
```
**nadermohamed1998:** - pending is not new, the pending status is refering for the un-paid reservations only "when the reservation is created and still in the payment process"
- remove the extra statuses values like "confirmed", only keep the values in Hostaway
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/152#discussion_r2822885625</sub>

### `app/Http/Controllers/Api/HostawayWebhookController.php`:20 — nadermohamed1998 · 2026-02-18T15:24:04Z
```diff
@@ -2,116 +2,85 @@
 
 namespace App\Http\Controllers\Api;
 
+use App\Http\Controllers\Controller;
 use App\Models\Reservation;
+use App\Services\Payment\MpgsService;
 use Illuminate\Http\Request;
 use Illuminate\Support\Facades\Log;
-use App\Http\Controllers\Controller;
 
 class HostawayWebhookController extends Controller
 {
-    public function log(Request $request)
+    protected MpgsService $mpgsService;
+
+    public function __construct(MpgsService $mpgsService)
     {
-        Log::build([
-            'driver' => 'single',
-            'path' => storage_path('logs/hostaway.log'),
-        ])->info('Hostaway Webhook Received', [
-            'payload' => $request
-        ]);
+        $this->mpgsService = $mpgsService;
     }
-    public function handleReservationWebhook(Request $request)
+
+    public function webhook(Request $request)
```
**nadermohamed1998:** The function should be void, not returning any response to anyone
and make sure that there is log line for every step happens while sync the data
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/152#discussion_r2822891483</sub>

### `app/Http/Controllers/Api/HostawayWebhookController.php`:68 — nadermohamed1998 · 2026-02-18T15:27:27Z
```diff
@@ -2,116 +2,85 @@
 
 namespace App\Http\Controllers\Api;
 
+use App\Http\Controllers\Controller;
 use App\Models\Reservation;
+use App\Services\Payment\MpgsService;
 use Illuminate\Http\Request;
 use Illuminate\Support\Facades\Log;
-use App\Http\Controllers\Controller;
 
 class HostawayWebhookController extends Controller
 {
-    public function log(Request $request)
+    protected MpgsService $mpgsService;
+
+    public function __construct(MpgsService $mpgsService)
     {
-        Log::build([
-            'driver' => 'single',
-            'path' => storage_path('logs/hostaway.log'),
-        ])->info('Hostaway Webhook Received', [
-            'payload' => $request
-        ]);
+        $this->mpgsService = $mpgsService;
     }
-    public function handleReservationWebhook(Request $request)
+
+    public function webhook(Request $request)
     {
-        try {
+        try{
             $payload = $request->all();
-
-            Log::info('Hostaway Webhook Received', [
-                'payload' => $payload
-            ]);
-
-            $eventType = $payload['event'] ?? null;
-            $reservationData = $payload['data'] ?? [];
-
-            if (!$eventType || empty($reservationData)) {
-                return response()->json(['error' => 'Invalid webhook payload'], 400);
+            $this->log($payload);
+            $data = $payload['data'] ?? $payload;
+            if (empty($data['hostawayReservationId'])) {
+                return response()->json(['status' => 'ignored', 'message' => 'Missing ID'], 200);
             }
-
-            $hostawayReservationId = $reservationData['id'] ?? null;
-
-            if (!$hostawayReservationId) {
-                return response()->json(['error' => 'Missing reservation ID'], 400);
-            }
-
-            $reservation = Reservation::where('hostaway_reservation_id', $hostawayReservationId)->first();
-
+            $hostawayId = $data['hostawayReservationId'];
+            $reservation = Reservation::where('hostaway_reservation_id', $hostawayId)->first();
             if (!$reservation) {
-                Log::warning('Reservation not found for Hostaway webhook', [
-                    'hostaway_reservation_id' => $hostawayReservationId
-                ]);
-                return response()->json(['message' => 'Reservation not found'], 404);
+                return response()->json(['status' => 'ignored', 'message' => 'Reservation not found'], 200);
             }
-
-            $this->updateReservationFromWebhook($reservation, $reservationData, $eventType);
-
-            return response()->json(['message' => 'Webhook processed successfully'], 200);
-
+            $status = $data['status'] ?? 'new';
+            if (in_array($status, ['cancelled', 'declined', 'failed', 'expired'])) {
+                $this->handleCancellation($reservation, $data);
+            } else {
+                $this->handleModification($reservation, $data);
+            }
+            return response()->json(['status' => 'success'], 200);
         } catch (\Exception $e) {
             Log::error('Hostaway Webhook Error', [
                 'error' => $e->getMessage(),
                 'trace' => $e->getTraceAsString()
             ]);
-
-            return response()->json(['error' => 'Internal server error'], 500);
+            return response()->json(['status' => 'error', 'message' => $e->getMessage()], 500);
         }
     }
-
-    protected function updateReservationFromWebhook(Reservation $reservation, array $data, string $eventType): void
+    protected function log($payload)
     {
-        $statusMap = [
-            'new' => 'pending',
-            'confirmed' => 'confirmed',
-            'cancelled' => 'cancelled',
-            'completed' => 'completed',
-            'inquiry' => 'pending',
-        ];
-
-        $updateData = [];
-
-        if (isset($data['status'])) {
-            $hostawayStatus = $data['status'];
-            $localStatus = $statusMap[$hostawayStatus] ?? 'pending';
-
-            if ($reservation->status !== $localStatus) {
-                $updateData['status'] = $localStatus;
-            }
-        }
-
-        if (isset($data['guestName']) && $reservation->primary_guest_name !== $data['guestName']) {
-            $updateData['primary_guest_name'] = $data['guestName'];
-        }
-
-        if (isset($data['guestEmail']) && $reservation->primary_guest_email !== $data['guestEmail']) {
-            $updateData['primary_guest_email'] = $data['guestEmail'];
-        }
-
-        if (isset($data['guestPhone']) && $reservation->primary_guest_phone !== $data['guestPhone']) {
-            $updateData['primary_guest_phone'] = $data['guestPhone'];
-        }
-
-        if (isset($data['numberOfGuests']) && $reservation->guests_count !== $data['numberOfGuests']) {
-            $updateData['guests_count'] = $data['numberOfGuests'];
-        }
+            Log::build([
+                'driver' => 'single',
+                'path' => storage_path('logs/hostaway.log'),
+            ])->info('Hostaway Webhook Received', [
+                'payload' => $payload
+            ]);  
+    }
 
-        if (isset($data['totalPrice']) && $reservation->total_amount != $data['totalPrice']) {
-            $updateData['total_amount'] = $data['totalPrice'];
+    protected function handleModification(Reservation $reservation, array $data)
+    {
+        if (!empty($data['status']) && $reservation->status !== $data['status']) {
+            $reservation->update(['status' => $data['status']]);
         }
+    }
 
-        if (!empty($updateData)) {
-            $reservation->updateQuietly($updateData);
-
-            Log::info('Reservation updated from Hostaway webhook', [
-                'reservation_id' => $reservation->id,
-                'event_type' => $eventType,
-                'updated_fields' => array_keys($updateData)
+    protected function handleCancellation(Reservation $reservation, array $data)
+    {
+        if ($reservation->status !== 'cancelled') {
```
**nadermohamed1998:** Updating the reservation status MUST be after the refund action not before, you MUST make sure that the refund action happened without any problems then update the status to be cancelled
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/152#discussion_r2822908708</sub>
