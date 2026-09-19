# mitchdesigns-com/Kemetland-Bord #85 — feat(auth): Add email-based OTP verification and resend functionality

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Kemetland-Bord/pull/85
- **اتعمل:** 2026-02-02T10:18:40Z · **آخر تحديث:** 2026-02-05T10:17:51Z
- **الكومنتات:** 2 ملخّص مراجعة، 6 على الكود، 2 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-02-02T12:44:41Z

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-02-02T14:59:01Z

## كومنتات على الكود

### `app/Http/Requests/Auth/VerifyOtpRequest.php`:1 — nadermohamed1998 · 2026-02-02T12:41:21Z
**nadermohamed1998:** Combine the 2 keys "email" & "phone" into one key named "data", this key could contains the phone OR email and you should verify which type is sent
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/85#discussion_r2754147948</sub>

### `app/Http/Requests/Auth/ResetPasswordRequest.php`:1 — nadermohamed1998 · 2026-02-02T12:41:29Z
**nadermohamed1998:** Combine the 2 keys "email" & "phone" into one key named "data", this key could contains the phone OR email and you should verify which type is sent
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/85#discussion_r2754148340</sub>

### `app/Http/Requests/Auth/ResendOtpRequest.php`:17 — nadermohamed1998 · 2026-02-02T12:41:53Z
```diff
@@ -0,0 +1,31 @@
+<?php
+
+namespace App\Http\Requests\Auth;
+
+use Illuminate\Foundation\Http\FormRequest;
+
+class ResendOtpRequest extends FormRequest
+{
+    public function authorize(): bool
+    {
+        return true;
+    }
+
+    public function rules(): array
+    {
+        return [
+            'email' => 'required_without:phone|string|email|exists:users,email',
```
**nadermohamed1998:** Combine the 2 keys "email" & "phone" into one key named "data", this key could contains the phone OR email and you should verify which type is sent
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/85#discussion_r2754149758</sub>

### `app/Http/Requests/Auth/ForgotPasswordRequest.php`:1 — nadermohamed1998 · 2026-02-02T12:43:44Z
**nadermohamed1998:** This class can be deleted and use the new Request "ResendOtpRequest" to send all the otps, and rename it to be SendOtpRequest".
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/85#discussion_r2754156156</sub>

### `app/Http/Controllers/Api/AuthController.php`:70 — nadermohamed1998 · 2026-02-02T12:44:36Z
```diff
@@ -63,15 +64,57 @@ public function register(RegisterRequest $request): JsonResponse
     }
 
     /**
-     * Verify User Phone.
+     * Resend OTP to User's Email or Phone.
+     * Next Step: Use /api/auth/verify to verify the OTP.
+     */
+    public function resendOtp(ResendOtpRequest $request): JsonResponse
```
**nadermohamed1998:** Enhance this function to accepts the new key "data" and handles the value type if it's email or phone number
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/85#discussion_r2754159253</sub>

### `routes/api.php`:1 — nadermohamed1998 · 2026-02-02T14:58:57Z
**nadermohamed1998:** Enhance the forget password scenario to use the already existed verify API
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/85#discussion_r2754773258</sub>

## كومنتات المحادثة

### yossef-ashraf-MD · 2026-02-02T13:43:52Z
@nadermohamed1998 i was using "filter_var($this->input('data'), FILTER_VALIDATE_EMAIL) ? 'email' : 'phone';" cuz that is butter to handles the value type if it's email or phone number 
<img width="1172" height="208" alt="Screenshot 2026-02-02 at 3 43 43 PM" src="https://github.com/user-attachments/assets/c0ce63af-a3e4-4386-b4e8-0e47069cc3f5" />

### nadermohamed1998 · 2026-02-02T14:18:06Z
@yossef-ashraf-MD 
Using FILTER_VALIDATE_EMAIL is fine, but treating every non-email value as a phone is risky.

It’s better to explicitly validate both email and phone formats and reject invalid input, instead of assuming not email = phone.

e.g. 
$data = $this->input('data');

if (filter_var($data, FILTER_VALIDATE_EMAIL)) {
    $type = 'email';
} elseif (preg_match('/^\+?[0-9]{7,15}$/', $data)) {
    $type = 'phone';
} else {
    throw ValidationException::withMessages([
        'data' => 'The data must be a valid email or phone number.',
    ]);
}
