# mitchdesigns-com/orderbase-core #785 — Feature/notify

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/785
- **اتعمل:** 2025-04-28T15:40:00Z · **آخر تحديث:** 2025-04-28T16:15:41Z
- **الكومنتات:** 0 ملخّص مراجعة، 1 على الكود، 0 في المحادثة
- **المراجعين:** ezzatmakar

---

## كومنتات على الكود

### `routes/api.php`:243 — ezzatmakar · 2025-04-28T16:15:35Z
```diff
@@ -234,6 +234,8 @@
         Route::post('/register/otp/verify', [MobileAuthController::class, 'verifyOTP']);
         Route::post('login', [MobileAuthController::class, 'login']);
         Route::post('/register/otp/resend', [MobileAuthController::class, 'resendOTP']);
+        Route::post('/devices-token', [MobileAuthController::class, 'updateDevicesToken']);
```
**ezzatmakar:** Remove this space @yossef-ashraf-MD
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/785#discussion_r2064031132</sub>
