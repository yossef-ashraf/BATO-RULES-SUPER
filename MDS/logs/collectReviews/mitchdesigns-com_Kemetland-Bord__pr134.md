# mitchdesigns-com/Kemetland-Bord #134 — login based-OTP 

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Kemetland-Bord/pull/134
- **اتعمل:** 2026-02-17T09:26:05Z · **آخر تحديث:** 2026-02-17T16:20:16Z
- **الكومنتات:** 1 ملخّص مراجعة، 4 على الكود، 1 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-02-17T10:01:26Z

## كومنتات على الكود

### `app/Http/Controllers/Api/AuthController.php`:168 — nadermohamed1998 · 2026-02-17T09:59:16Z
```diff
@@ -148,19 +147,29 @@ public function verify(VerifyOtpRequest $request): JsonResponse
      * Login User.
      * Next Step: User is logged in. You can use Authenticated Endpoints (e.g., /api/auth/profile).
      */
+    /**
+     * Login User (Passwordless).
+     * Sends OTP to the user (currently enforced to Email).
+     * Next Step: Use /api/auth/verify with type='login' to authenticate.
+     */
     public function login(LoginRequest $request): JsonResponse
     {
         try {
-            $credentials = $request->only('email', 'password');
-            if (!Auth::attempt($credentials, $request->boolean('remember'))) {
-                return $this->apiResponse(401, 'Invalid credentials');
+            $data = $request->validated();
+            $dataType = $request->getDataType();
+            $user = User::where($dataType, $data['data'])->first();
+            if (!$user) {
+                return $this->apiResponse(404, 'User not found');
             }
-            $user = Auth::user();
-            $token = $user->createToken('auth_token')->plainTextToken;
-            return $this->apiResponse(200, 'Login successful', [
-                'user' => new UserResource($user),
-                'token' => $token,
+            $otpInfo = $this->otpService->sendOtp($user, 'login');
+            $message = $otpInfo['channel'] === 'phone'
+                ? "OTP sent to your phone ({$otpInfo['destination']})"
+                : "OTP sent to your email ({$otpInfo['destination']})";
+
+            return $this->apiResponse(200, $message, [
```
**nadermohamed1998:** Missing error handling if the OTP sending was not successful
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/134#discussion_r2816018446</sub>

### `app/Http/Controllers/Api/AuthController.php`:1 — nadermohamed1998 · 2026-02-17T10:00:29Z
**nadermohamed1998:** Missing error handling if the OTP sending was not successful in the register API too
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/134#discussion_r2816026403</sub>

### `routes/api.php`:1 — nadermohamed1998 · 2026-02-17T10:01:18Z
**nadermohamed1998:** - No need for the "forgot-password" & "reset-password"
- No need for the "send-otp" API, the OTP sending is already being sent via login and register APIs
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/134#discussion_r2816031525</sub>

### `routes/api.php`:1 — yossef-ashraf-MD · 2026-02-17T11:07:59Z
**yossef-ashraf-MD:** no we need the "send-otp" API , this is use to resend otp as ex " resend otp after 10 mins "
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/134#discussion_r2816435604</sub>

## كومنتات المحادثة

### nadermohamed1998 · 2026-02-17T10:02:14Z
@yossef-ashraf-MD Missing using the WhatsApp to send the OTP, please use it before trying to send it using SMS
