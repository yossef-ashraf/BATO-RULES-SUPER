# mitchdesigns-com/gobus-ksa #5 — fix code architecture

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/gobus-ksa/pull/5
- **اتعمل:** 2025-03-25T09:52:40Z · **آخر تحديث:** 2025-03-25T10:26:52Z
- **الكومنتات:** 0 ملخّص مراجعة، 3 على الكود، 1 في المحادثة
- **المراجعين:** ezzatmakar, yossef-ashraf-MD

---

## كومنتات على الكود

### `Modules/Authentications/app/Http/Requests/RegisterRequest.php`:49 — ezzatmakar · 2025-03-25T10:21:28Z
```diff
@@ -31,4 +32,24 @@ public function authorize(): bool
     {
         return true;
     }
+
+    public function messages(): array
+    {
+        return [
+            'name.required' => __('authentications::auth.name_is_required'),
+            'first_name.required' => __('authentications::auth.name_is_required'),
+            'last_name.required' => __('authentications::auth.name_is_required'),
+            'phone.required' => __('authentications::auth.phone_is_required'),
+            'email.required' => __('authentications::auth.email_is_required'),
+            'password.required' => __('authentications::auth.password_is_required'),
+            'password.min' => __('authentications::auth.password_must_be_at_least_6_characters'),
+            'gender.string' => __('authentications::auth.gender_must_be_a_string'),
+            'dob_day.string' => __('authentications::auth.dobDay_must_be_a_string'),
+            'dob_month.string' => __('authentications::auth.dobMonth_must_be_a_string'),
+            'dob_year.string' => __('authentications::auth.dobYear_must_be_a_string'),
```
**ezzatmakar:** remove commented code
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/5#discussion_r2011777093</sub>

### `Modules/Authentications/app/Http/Requests/UpdateProfileRequest.php`:46 — ezzatmakar · 2025-03-25T10:21:41Z
```diff
@@ -31,4 +32,19 @@ public function authorize(): bool
     {
         return true;
     }
+
+
+    public function messages(): array
+    {
+        return [
+            'name.required' => __('authentications::auth.name_is_required'),
+            'last_name.required' => __('authentications::auth.last_name_is_required'),
+            'gender.string' => __('authentications::auth.gender_must_be_a_string'),
+            'dob_day.string' => __('authentications::auth.dobDay_must_be_a_string'),
+            'dob_month.string' => __('authentications::auth.dobMonth_must_be_a_string'),
+            'dob_year.string' => __('authentications::auth.dobYear_must_be_a_string'),
+            // 'phone.unique' => __('auth.phone_already_taken'),
```
**ezzatmakar:** remove all commented code
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/5#discussion_r2011777415</sub>

### `Modules/Authentications/resources/lang/ar/auth.php`:4 — ezzatmakar · 2025-03-25T10:21:58Z
```diff
@@ -0,0 +1,47 @@
+<?php
+
+return [
+    // // Role & Permission Messages
```
**ezzatmakar:** remove all of commented comment
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/5#discussion_r2011777858</sub>

## كومنتات المحادثة

### yossef-ashraf-MD · 2025-03-25T10:25:32Z
@ezzatmakar Done
