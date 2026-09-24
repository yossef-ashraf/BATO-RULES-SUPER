# mitchdesigns-com/AbuAuf-Titan-BE #66 — Add new ERP configuration settings

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/AbuAuf-Titan-BE/pull/66
- **اتعمل:** 2026-08-30T14:31:36Z · **آخر تحديث:** 2026-08-30T15:43:24Z
- **الكومنتات:** 1 ملخّص مراجعة، 6 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-08-30T15:08:16Z

## كومنتات على الكود

### `app/Jobs/SyncOrderStatusToErpJob.php`:1 — nadermohamed1998 · 2026-08-30T14:50:41Z
**nadermohamed1998:** No need for this extra condition, or this new extra column "erp_last_synced_status"
<sub>https://github.com/mitchdesigns-com/AbuAuf-Titan-BE/pull/66#discussion_r3889681046</sub>

### `app/Services/Implementation/Erp/CategoryServiceImplementation.php`:1 — nadermohamed1998 · 2026-08-30T14:52:36Z
**nadermohamed1998:** Code is not readable at all!
<sub>https://github.com/mitchdesigns-com/AbuAuf-Titan-BE/pull/66#discussion_r3889685464</sub>

### `app/Services/Implementation/Erp/OrderServiceImplementation.php`:1 — nadermohamed1998 · 2026-08-30T15:02:28Z
**nadermohamed1998:** - Used design pattern was broken! please use the repo class when dealing with the DB transactions like 
$order = Order::where(function ($query) use ($orderNo) { ....
- No need for the try{} catch(){} snippet in the function, we already have formValidationClass!
- Replace the order number param to accept the order ID 
- No need for this column in the DB "erp_last_synced_status"
<sub>https://github.com/mitchdesigns-com/AbuAuf-Titan-BE/pull/66#discussion_r3889707654</sub>

### `routes/erp.php`:33 — nadermohamed1998 · 2026-08-30T15:03:22Z
```diff
@@ -42,13 +28,15 @@
         Route::group(['prefix' => 'inventory'], function () {
             Route::put('/', [InventoryController::class, 'update']);
         });
+
+        Route::group(['prefix' => 'orders'], function () {
+            Route::post('status', [OrderController::class, 'updateStatus']);
```
**nadermohamed1998:** Update this API to be PUT and accept the ID as a url param not in the request body
<sub>https://github.com/mitchdesigns-com/AbuAuf-Titan-BE/pull/66#discussion_r3889709643</sub>

### `Services/Implementation/Erp/ProductServiceImplementation.php`:1 — nadermohamed1998 · 2026-08-30T15:07:50Z
**nadermohamed1998:** Please keep the old implementation for updating the product data
<sub>https://github.com/mitchdesigns-com/AbuAuf-Titan-BE/pull/66#discussion_r3889719713</sub>

### `app/Http/Requests/Erp/UpdateProductRequest.php`:1 — nadermohamed1998 · 2026-08-30T15:08:12Z
**nadermohamed1998:** name, prices fields are required
<sub>https://github.com/mitchdesigns-com/AbuAuf-Titan-BE/pull/66#discussion_r3889720451</sub>
