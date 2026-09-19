# mitchdesigns-com/Kemetland-Bord #25 — feat(payments): Add MPGS payment gateway integration with session management

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Kemetland-Bord/pull/25
- **اتعمل:** 2025-12-21T09:34:57Z · **آخر تحديث:** 2026-01-27T11:05:09Z
- **الكومنتات:** 1 ملخّص مراجعة، 4 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2025-12-22T09:29:24Z

## كومنتات على الكود

### `app/Models/PaymentMethodTransaction.php`:31 — nadermohamed1998 · 2025-12-22T09:21:29Z
```diff
@@ -0,0 +1,103 @@
+<?php
+
+namespace App\Models;
+
+use Illuminate\Database\Eloquent\Model;
+use Illuminate\Database\Eloquent\Relations\BelongsTo;
+use Illuminate\Database\Eloquent\Factories\HasFactory;
+
+class PaymentMethodTransaction extends Model
+{
+    use HasFactory;
+
+    protected $fillable = [
+        'payment_method_id',
+        'customer_id',
+        'reservation_id',
+        'original_amount',
+        'paid_amount',
+        'remaining_amount',
+        'currency',
+        'session_id',
+        'booking_ref',
+        'auth_transaction_id',
+        'gateway_code',
+        'pay_transaction_id',
+        'payment_status',
+        'pay_transaction_response',
+        'refund_transaction_id',
+        'refunded_amount',
+        'refund_transaction_response',
+        'refund_status',
```
**nadermohamed1998:** no need
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/25#discussion_r2639210157</sub>

### `app/Models/Reservation.php`:73 — nadermohamed1998 · 2025-12-22T09:22:37Z
```diff
@@ -70,6 +70,16 @@ public function payments(): HasMany
         return $this->hasMany(Payment::class);
     }
 
+    public function mpgsTransactions(): HasMany
```
**nadermohamed1998:** wrong naming convention
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/25#discussion_r2639215825</sub>

### `routes/api.php`:68 — nadermohamed1998 · 2025-12-22T09:24:02Z
```diff
@@ -59,3 +59,16 @@
 });
 
 Route::get('/payment-methods', [PaymentMethodController::class, 'index']);
+
+// ========================================
+// MPGS Payment Gateway Routes
+// ========================================
+Route::prefix('payment/mpgs')->group(function () {
+    // إنشاء Session جديد للدفع
+    Route::post('session', [\App\Http\Controllers\Api\PaymentController::class, 'createMpgsSession'])
```
**nadermohamed1998:** use the controller in the class
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/25#discussion_r2639223051</sub>

### `app/Services/Payment/MpgsService.php`:315 — nadermohamed1998 · 2025-12-22T09:28:22Z
```diff
@@ -0,0 +1,469 @@
+<?php
+
+namespace App\Http\Services;
+
+use Illuminate\Support\Facades\Http;
+use Illuminate\Support\Facades\Log;
+use App\Interfaces\PaymentInterface;
+use App\Models\PaymentMethodTransaction;
+use App\Models\Reservation;
+
+class MpgsService implements PaymentInterface
+{
+    public function initialize($data)
+    {
+        $merchantId = config('services.mpgs.merchant_id');
+        $currency = 'EGP';
+
+
+        $createSession = $this->sendRequest('POST', "/merchant/{$merchantId}/session", []);
+        if (!$createSession->successful()) {
+            $this->logErrors('Create Session Error.', $createSession->json());
+            return [
+                'error' => true,
+                'message' => 'Create Session Failed',
+                'data' => null,
+            ];
+        }
+        $session_id = $createSession['session']['id'];
+
+        $updateSessionWithAmountRequest = [
+            'order' => [
+                'amount' => $data['amount'],
+                'currency' => $currency,
+            ]
+        ];
+        $updatedSessionWithAmount = $this->sendRequest(
+            'PUT',
+            "/merchant/{$merchantId}/session/{$session_id}",
+            $updateSessionWithAmountRequest
+        );
+
+        if (!$updatedSessionWithAmount->successful()) {
+            $this->logErrors('Update Session Error.', $updatedSessionWithAmount->json());
+            return [
+                'error' => true,
+                'message' => 'Update Session Failed',
+                'data' => null,
+            ];
+        }
+
+        $session_id = $updatedSessionWithAmount['session']['id'];
+
+        $newPaymentTransaction = PaymentMethodTransaction::create([
+            'original_amount' => $data['amount'],
+            'payment_method_id' => null,
+            'paid_amount' => 0,
+            'remaining_amount' => 0,
+            'payment_status' => 'PENDING',
+            'currency' => $currency,
+            'session_id' => $session_id,
+            'created_at' => now(),
+        ]);
+
+        if (!$newPaymentTransaction) {
+            $this->logErrors('Error in creating payment transaction history', []);
+            return [
+                'error' => true,
+                'message' => 'Failed to save transaction',
+                'data' => null,
+            ];
+        }
+
+        return [
+            'error' => false,
+            'message' => 'Session Created Successfully',
+            'data' => ['session_id' => $session_id]
+        ];
+    }
+
+    public function otpCreation(Reservation $reservation, array $payment)
+    {
+        $merchantId = config('services.mpgs.merchant_id');
+        $session_id = $payment['session_id'];
+
+        if (!$session_id) {
+            return [
+                'error' => true,
+                'reservation' => $reservation,
+                'html' => null,
+                'message' => 'Missing session ID',
+            ];
+        }
+
+        $currency = 'EGP';
+        $reservation_id = $reservation->id;
+        $total_amount = $reservation->total_amount;
+        $booking_ref = "RESERVATION_{$reservation_id}_" . now()->format('ymdhis');
+        $auth_transaction_id = "TRX_{$reservation_id}_" . now()->format('ymdhis');
+
+        $transactionMoveFromDB = PaymentMethodTransaction::where('session_id', $session_id)->first();
+        $redirect_url = route('payment.mpgs.callback');
+
+
+        $initiateAuthenticationRequest = [
+            "apiOperation" => "INITIATE_AUTHENTICATION",
+            "session" => ["id" => $session_id],
+            "authentication" => [
+                "acceptVersions" => "3DS2",
+                "channel" => "PAYER_BROWSER",
+                "purpose" => "PAYMENT_TRANSACTION"
+            ],
+            "order" => [
+                "reference" => $booking_ref,
+                "currency" => $currency
+            ],
+        ];
+
+        $initiateAuth = $this->sendRequest(
+            'PUT',
+            "/merchant/{$merchantId}/order/{$booking_ref}/transaction/{$auth_transaction_id}",
+            $initiateAuthenticationRequest
+        );
+
+        if (!$initiateAuth->successful() || $initiateAuth['result'] !== 'SUCCESS') {
+            $this->logErrors("Initialize Auth For Reservation #{$reservation_id} => Error.", $initiateAuth->json());
+            return [
+                'error' => true,
+                'reservation' => $reservation,
+                'html' => null,
+                'message' => $initiateAuth->json(),
+            ];
+        }
+
+        $this->logInfo("Initialize Auth Response For Reservation #{$reservation_id}", $initiateAuth->json());
+
+        $authPayerRequest = [
+            "authentication" => [
+                "redirectResponseUrl" => $redirect_url
+            ],
+            "apiOperation" => "AUTHENTICATE_PAYER",
+            "device" => [
+                "browser" => "MOZILLA",
+                "browserDetails" => [
+                    "javaEnabled" => true,
+                    "language" => "en-US",
+                    "screenHeight" => 640,
+                    "screenWidth" => 480,
+                    "timeZone" => 120,
+                    "colorDepth" => 24,
+                    "3DSecureChallengeWindowSize" => "FULL_SCREEN",
+                    "acceptHeaders" => "application/json",
+                ]
+            ],
+            "session" => ["id" => $session_id],
+            "order" => [
+                'amount' => $total_amount,
+                "currency" => $currency,
+            ],
+        ];
+
+        $authenticatePayerResponse = $this->sendRequest(
+            'put',
+            "/merchant/{$merchantId}/order/{$booking_ref}/transaction/{$auth_transaction_id}",
+            $authPayerRequest
+        );
+
+        if (!$authenticatePayerResponse->successful()) {
+            $this->logErrors("Authenticate Payer For Reservation #{$reservation_id} => Error.", $authenticatePayerResponse->json());
+            return [
+                'error' => true,
+                'reservation' => $reservation,
+                'html' => null,
+                'message' => $authenticatePayerResponse->json(),
+            ];
+        }
+
+        $this->logInfo("Authenticate Payer Response For Reservation #{$reservation_id}", $authenticatePayerResponse->json());
+
+        $transactionMoveFromDB->update([
+            'payment_method_id' => $payment['payment_method_id'],
+            'customer_id' => $reservation->user_id ?? null,
+            'reservation_id' => $reservation_id,
+            'booking_ref' => $booking_ref,
+            'auth_transaction_id' => $auth_transaction_id,
+            'original_amount' => $total_amount,
+            'gateway_code' => $authenticatePayerResponse['response']['gatewayCode'],
+            'updated_at' => now()
+        ]);
+
+        if (
+            !isset($authenticatePayerResponse['response']['gatewayRecommendation'])
+            || !\in_array($authenticatePayerResponse['response']['gatewayRecommendation'], ['PROCEED'])
+        ) {
+            $this->logErrors(
+                "Auth Payer Gateway Code Not Approved For Reservation #{$reservation_id} => Gateway Code: " .
+                ($authenticatePayerResponse['response']['gatewayRecommendation'] ?? 'N/A'),
+                []
+            );
+            return [
+                'error' => true,
+                'reservation' => $reservation,
+                'html' => null,
+                'message' => $authenticatePayerResponse->json(),
+            ];
+        }
+
+        $htmlResponse = $authenticatePayerResponse['authentication']['redirect']['html'];
+
+        return [
+            'error' => false,
+            'reservation' => $reservation,
+            'html' => $htmlResponse
+        ];
+    }
+
+    public function callback($requestData)
+    {
+        $merchantId = config('services.mpgs.merchant_id');
+        $booking_ref = $requestData['order_id'];
+        $reservation_id = explode('_', $booking_ref)[1];
+
+        $reservation = Reservation::find($reservation_id);
+
+        if (!$reservation) {
+            $this->logErrors("Reservation not found: {$booking_ref}", []);
+            return response()->json(['error' => 'Reservation not found'], 404);
+        }
+
+        $transactionMoveFromDB = PaymentMethodTransaction::where('reservation_id', $reservation_id)
+            ->orderBy('id', 'desc')
+            ->first();
+
+        $this->logInfo("Gateway Response For Reservation #{$reservation_id}", $requestData->toArray());
+
+        // التحقق من Gateway Recommendation
+        if ($requestData['response_gatewayRecommendation'] !== 'PROCEED') {
+            $requestData = \is_array($requestData) ? $requestData : $requestData->toArray();
+            $this->logErrors("Gateway Recommendation From Auth Payer For Reservation #{$reservation_id}", $requestData);
+
+            $transactionMoveFromDB->update([
+                'payment_status' => 'FAILED',
+            ]);
+
+            $reservation->update([
+                'status' => 'declined',
+            ]);
+
+            return response()->json(['error' => 'Transaction declined'], 422);
+        }
+
+        $auth_transaction_id = $transactionMoveFromDB['auth_transaction_id'];
+        $original_amount = $transactionMoveFromDB['original_amount'];
+        $session_id = $transactionMoveFromDB['session_id'];
+        $currency = $transactionMoveFromDB['currency'];
+        $pay_transaction_id = "TRX_{$reservation_id}_" . now()->format('ymdhis');
+
+        $payRequest = [
+            "apiOperation" => "PAY",
+            "authentication" => [
+                "transactionId" => $auth_transaction_id
+            ],
+            "order" => [
+                "amount" => (float) $original_amount,
+                "currency" => $currency
+            ],
+            "session" => [
+                "id" => $session_id
+            ],
+            "sourceOfFunds" => [
+                "type" => "CARD"
+            ],
+        ];
+
+        $payResponse = $this->sendRequest(
+            'put',
```
**nadermohamed1998:** check if post
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/25#discussion_r2639237788</sub>
