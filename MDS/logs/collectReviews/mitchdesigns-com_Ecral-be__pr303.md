# mitchdesigns-com/Ecral-be #303 — docs(controllers): update query parameter examples in multiple contro…

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/303
- **اتعمل:** 2025-09-23T14:35:01Z · **آخر تحديث:** 2025-09-25T11:24:34Z
- **الكومنتات:** 1 ملخّص مراجعة، 5 على الكود، 0 في المحادثة
- **المراجعين:** ezzatmakar

---

## ملخّصات المراجعات

### ezzatmakar — `CHANGES_REQUESTED` · 2025-09-23T14:42:55Z

## كومنتات على الكود

### `Modules/Booking/app/Http/Controllers/Admin/LimousineBookingController.php`:25 — ezzatmakar · 2025-09-23T14:41:27Z
```diff
@@ -21,7 +21,15 @@ class LimousineBookingController extends Controller
 {
     public function __construct(protected LimousineBookingService $limousineBookingService) {}
 
-    #[QueryParameter('conditions', description: 'Filter conditions for the query', type: 'array', default: [], example: ['country_id' => 1])]
+    #[QueryParameter('conditions', description: 'Filter conditions for the query', type: 'array', default: [], example: [
+        // 'in' => ['status' => ['pending', 'confirmed', 'completed', 'cancelled']],
```
**ezzatmakar:** remove commented  code
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/303#discussion_r2372563450</sub>

### `Modules/Booking/app/Http/Controllers/Admin/RentalBookingController.php`:29 — ezzatmakar · 2025-09-23T14:42:09Z
```diff
@@ -22,7 +22,15 @@ class RentalBookingController extends Controller
 {
     public function __construct(protected RentalBookingService $rentalService) {}
 
-    #[QueryParameter('conditions', description: 'Filter conditions for the query', type: 'array', default: [], example: ['date' => ['from' => '2025-10-08', 'to' => '2025-10-08']])]
+    #[QueryParameter('conditions', description: 'Filter conditions for the query', type: 'array', default: [], example: [
+        // 'in' => ['status' => ['pending', 'confirmed', 'completed', 'cancelled']],
+        // 'date' => ['from' => '2025-10-08', 'to' => '2025-10-08'],
+        // 'between' => ['total_amount' => [100, 500]],
+        'status' => 'pending',
```
**ezzatmakar:** Create ENUM Class and use the mapping data form it
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/303#discussion_r2372565699</sub>

### `Modules/Setting/app/Http/Controllers/Admin/SegmentController.php`:19 — ezzatmakar · 2025-09-23T14:42:30Z
```diff
@@ -14,7 +14,13 @@ class SegmentController extends Controller
 {
     public function __construct(protected SegmentService $segmentService) {}
 
-    #[QueryParameter('conditions', description: 'Filter conditions for the query', type: 'array', default: [], example: ['country_id' => 1])]
+    #[QueryParameter('conditions', description: 'Filter conditions for the query', type: 'array', default: [], example: [
+        // 'in' => ['status' => ['active', 'inactive']],
+        'status' => 'active',
```
**ezzatmakar:** Same here create Enum class
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/303#discussion_r2372566796</sub>

### `Modules/Users/app/Http/Controllers/Admin/CustomerController.php`:20 — ezzatmakar · 2025-09-23T14:42:38Z
```diff
@@ -15,11 +15,16 @@ class CustomerController extends Controller
 {
     public function __construct(protected CustomerService $customerService) {}
 
-    #[QueryParameter('conditions', description: 'Filter conditions for the query', type: 'array', default: [], example: '')]
+    #[QueryParameter('conditions', description: 'Filter conditions for the query', type: 'array', default: [], example: [
+        // 'in' => ['status' => ['active', 'inactive']],
+        'status' => 'active',
```
**ezzatmakar:** Same here
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/303#discussion_r2372567176</sub>

### `Modules/Vehicles/app/Http/Controllers/Admin/CarModelController.php`:19 — ezzatmakar · 2025-09-23T14:42:46Z
```diff
@@ -14,7 +14,13 @@ class CarModelController extends Controller
 {
     public function __construct(protected CarModelService $carModelService) {}
 
-    #[QueryParameter('conditions', description: 'Filter conditions for the query', type: 'array', default: [], example: ['country_id' => 1])]
+    #[QueryParameter('conditions', description: 'Filter conditions for the query', type: 'array', default: [], example: [
+        // 'in' => ['status' => ['active', 'inactive']],
+        'status' => 'active',
```
**ezzatmakar:** Same
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/303#discussion_r2372567532</sub>
