# mitchdesigns-com/orderbase-core #1534 — Feature/mobile working hours endpoint

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/1534
- **اتعمل:** 2025-10-26T10:07:19Z · **آخر تحديث:** 2025-10-26T11:22:41Z
- **الكومنتات:** 1 ملخّص مراجعة، 3 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2025-10-26T10:27:20Z

## كومنتات على الكود

### `routes/api.php`:1 — nadermohamed1998 · 2025-10-26T10:24:46Z
**nadermohamed1998:** mobile routes must be in the mobile's routes file
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/1534#discussion_r2463670038</sub>

### `routes/api.php`:133 — nadermohamed1998 · 2025-10-26T10:27:16Z
```diff
@@ -129,6 +129,10 @@
     Route::get('/workingHours', [SettingController::class, 'getWorkingHours']);
 });
 
+Route::group(['prefix' => 'mobile/setting'], function () {
+    Route::get('/workingHours', [\App\Http\Controllers\Apis\Mobile\SettingController::class, 'getWorkingHours']);
```
**nadermohamed1998:** init the file at the top of the class "use \App\Http\Controllers\Apis\Mobile\SettingController" don't use it directly here
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/1534#discussion_r2463675620</sub>

### `routes/api.php`:1 — yossef-ashraf-MD · 2025-10-26T11:08:48Z
**yossef-ashraf-MD:** done
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/1534#discussion_r2463735280</sub>
