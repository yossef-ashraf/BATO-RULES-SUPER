# mitchdesigns-com/Ecral-be #26 — feat(authentication): add logout and getProfile methods, update user …

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/26
- **اتعمل:** 2025-06-10T14:43:43Z · **آخر تحديث:** 2025-06-11T09:25:25Z
- **الكومنتات:** 1 ملخّص مراجعة، 4 على الكود، 0 في المحادثة
- **المراجعين:** ezzatmakar, yossef-ashraf-MD

---

## ملخّصات المراجعات

### ezzatmakar — `COMMENTED` · 2025-06-11T07:55:50Z
@yossef-ashraf-MD

## كومنتات على الكود

### `Modules/Authentications/app/Http/Services/Admin/AuthenticationService.php`:44 — ezzatmakar · 2025-06-11T07:54:13Z
```diff
@@ -41,7 +41,7 @@ public function login($request)
     public function getAllUsers($request)
     {
         $conditions = $request->get('conditions', []);
-        $with = $request->get('with', []);
+        $with = array_merge($request->get('with', []), ['roles']);
```
**ezzatmakar:** @yossef-ashraf-MD don't use array_merge 

> Replace it with 
> $with = [...(array) $request->get('with', []), 'roles'];


1. Uses the spread operator (...) — clean, readable, and fast.
2. Ensures with is always treated as an array, even if not passed.
3. Avoids calling a function (array_merge) unnecessarily.
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/26#discussion_r2139462066</sub>

### `Modules/Authentications/app/Http/Services/Admin/AuthenticationService.php`:127 — ezzatmakar · 2025-06-11T07:55:27Z
```diff
@@ -115,4 +115,19 @@ public function deleteUser($id)
 
         return $this->apiResponse(200, __('Authentications::auth.user_deleted'));
     }
+
+    public function logout()
+    {
+        auth()->logout();
+        return $this->apiResponse(200, __('Authentications::auth.logout_success'));
+    }
+
+    public function getProfile()
+    {
+        $user = auth()->user();
```
**ezzatmakar:** Yes, you can and should use Auth::user() instead of auth()->user() in many cases for clarity, testability, and consistency.
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/26#discussion_r2139464217</sub>

### `Modules/Authentications/app/Http/Services/Admin/AuthenticationService.php`:127 — yossef-ashraf-MD · 2025-06-11T08:01:49Z
```diff
@@ -115,4 +115,19 @@ public function deleteUser($id)
 
         return $this->apiResponse(200, __('Authentications::auth.user_deleted'));
     }
+
+    public function logout()
+    {
+        auth()->logout();
+        return $this->apiResponse(200, __('Authentications::auth.logout_success'));
+    }
+
+    public function getProfile()
+    {
+        $user = auth()->user();
```
**yossef-ashraf-MD:** ok, but what different beeten Auth::user() - auth()->user() .
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/26#discussion_r2139476248</sub>

### `Modules/Authentications/app/Http/Services/Admin/AuthenticationService.php`:44 — yossef-ashraf-MD · 2025-06-11T08:02:25Z
```diff
@@ -41,7 +41,7 @@ public function login($request)
     public function getAllUsers($request)
     {
         $conditions = $request->get('conditions', []);
-        $with = $request->get('with', []);
+        $with = array_merge($request->get('with', []), ['roles']);
```
**yossef-ashraf-MD:** Done and thank u
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/26#discussion_r2139477406</sub>
