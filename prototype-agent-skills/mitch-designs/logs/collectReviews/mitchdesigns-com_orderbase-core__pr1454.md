# mitchdesigns-com/orderbase-core #1454 — feat(coupon): add requires_login field to coupon system

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/1454
- **اتعمل:** 2025-09-22T15:15:41Z · **آخر تحديث:** 2025-09-23T17:01:13Z
- **الكومنتات:** 1 ملخّص مراجعة، 5 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2025-09-22T15:55:26Z

## كومنتات على الكود

### `app/Services/Implementation/CouponServiceImplementation.php`:19 — nadermohamed1998 · 2025-09-22T15:48:59Z
```diff
@@ -10,12 +10,14 @@ public function __construct(protected CouponQueries $couponQueries) {}
 
     public function getCouponByCode($code)
     {
-        $coupon = $this->couponQueries->getCouponByCode($code);
+        $user = auth()->user();
+        $isUserRegistered = $user && $user->role === 'registered';
+        $coupon = $this->couponQueries->getCouponByCode($code, $isUserRegistered);        
         if (!$coupon) {
             return [
-                'error' => false,
-                'message' => __('data_retrieved_successfully'),
-                'data' => $coupon
+                'error' => true,
+                'message' => $isUserRegistered ? 'Coupon not found' : 'Coupon not found or requires login',
```
**nadermohamed1998:** Please use the translation function
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/1454#discussion_r2369112381</sub>

### `app/Services/Implementation/CouponServiceImplementation.php`:14 — nadermohamed1998 · 2025-09-22T15:53:25Z
```diff
@@ -10,12 +10,14 @@ public function __construct(protected CouponQueries $couponQueries) {}
 
     public function getCouponByCode($code)
     {
-        $coupon = $this->couponQueries->getCouponByCode($code);
+        $user = auth()->user();
+        $isUserRegistered = $user && $user->role === 'registered';
```
**nadermohamed1998:** Please re-check the logic here to use the $user->role
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/1454#discussion_r2369132882</sub>

### `app/Services/Implementation/Mobile/CartItemServiceImplementation.php`:66 — nadermohamed1998 · 2025-09-22T15:54:06Z
```diff
@@ -63,9 +63,10 @@ public function calculateCart($request)
         }
 
         if ($couponCode) {
-            $coupon = $this->couponQueries->getCouponByCode($couponCode);
+            $isUserRegistered = $user && $user->role === 'registered';
```
**nadermohamed1998:** please re-check for this logic of using the $user->role == registered, it's not right
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/1454#discussion_r2369136264</sub>

### `app/Services/Implementation/Mobile/UserServiceImplementation.php`:98 — nadermohamed1998 · 2025-09-22T15:54:22Z
```diff
@@ -95,7 +95,8 @@ public function getUserCoupons($request)
         $user = Auth::user();
         $now = now()->format('Y-m-d H:i:s');
         $status = $request->get('status') ?? null;
-        $userCoupons = $this->couponQueries->getUserCoupons();
+        $isUserRegistered = $user && $user->role === 'registered';
```
**nadermohamed1998:** here too
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/1454#discussion_r2369137950</sub>

### `app/Services/Queries/CouponQueries.php`:1 — nadermohamed1998 · 2025-09-22T15:55:16Z
**nadermohamed1998:** excluding the coupons of user is logged in is not the task purpose
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/1454#discussion_r2369143577</sub>
