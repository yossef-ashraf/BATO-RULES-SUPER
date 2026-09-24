# mitchdesigns-com/orderbase-core #1426 — Feature/auto delete pending cc orders cronjob

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/1426
- **اتعمل:** 2025-09-17T08:42:17Z · **آخر تحديث:** 2025-09-17T09:09:35Z
- **الكومنتات:** 1 ملخّص مراجعة، 1 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2025-09-17T08:49:33Z

## كومنتات على الكود

### `app/Console/Commands/DeletePendingCreditCardOrders.php`:24 — nadermohamed1998 · 2025-09-17T08:47:47Z
```diff
@@ -0,0 +1,94 @@
+<?php
+
+namespace App\Console\Commands;
+
+use App\Models\Order;
+use App\Models\PaymentMethod;
+use App\Models\Setting;
+use Carbon\Carbon;
+use Illuminate\Console\Command;
+use Illuminate\Support\Facades\Log;
+
+class DeletePendingCreditCardOrders extends Command
+{
+    protected $signature = 'orders:delete-pending-credit-card';
+
+    protected $description = 'Delete all pending orders with credit card payment method after working hours';
+
+    public function handle()
+    {
+        $this->info('Starting deletion of pending credit card orders...');
+        $settings = Setting::first();
+        
+        if (!$settings || !$settings->working_hour_end) {
+          return 1;
```
**nadermohamed1998:** If there is no set working hours end, delete them at the end of the day at 12 AM
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/1426#discussion_r2354788381</sub>
