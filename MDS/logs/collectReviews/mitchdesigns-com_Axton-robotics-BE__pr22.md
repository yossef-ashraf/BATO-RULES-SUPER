# mitchdesigns-com/Axton-robotics-BE #22 — Add weight range retrieval endpoint for robotic arm

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Axton-robotics-BE/pull/22
- **اتعمل:** 2026-03-30T14:24:45Z · **آخر تحديث:** 2026-03-31T09:34:38Z
- **الكومنتات:** 1 ملخّص مراجعة، 4 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-03-30T14:41:23Z

## كومنتات على الكود

### `routes/api.php`:1 — nadermohamed1998 · 2026-03-30T14:41:01Z
**nadermohamed1998:** - remove /machine-arms API
- rename /machine-arms/weight-range API to be /weight-range
<sub>https://github.com/mitchdesigns-com/Axton-robotics-BE/pull/22#discussion_r3010269494</sub>

### `app/Services/Implementation/RoboticArmServiceImplementation.php`:15 — nadermohamed1998 · 2026-03-30T14:41:16Z
```diff
@@ -0,0 +1,64 @@
+<?php
+
+namespace Modules\Axton\Services\Implementation;
+
+use Modules\Axton\Services\Queries\RoboticArmQueries;
+use Illuminate\Support\Facades\Log;
+
+class RoboticArmServiceImplementation
+{
+    public function __construct(protected RoboticArmQueries $roboticArmQueries)
+    {
+    }
+
+    public function getAllRoboticArms($request): array
+    {
```
**nadermohamed1998:** remove this function
<sub>https://github.com/mitchdesigns-com/Axton-robotics-BE/pull/22#discussion_r3010270977</sub>

### `routes/api.php`:1 — yossef-ashraf-MD · 2026-03-30T14:59:13Z
**yossef-ashraf-MD:** done
<sub>https://github.com/mitchdesigns-com/Axton-robotics-BE/pull/22#discussion_r3010388338</sub>

### `app/Services/Implementation/RoboticArmServiceImplementation.php`:15 — yossef-ashraf-MD · 2026-03-30T14:59:17Z
```diff
@@ -0,0 +1,64 @@
+<?php
+
+namespace Modules\Axton\Services\Implementation;
+
+use Modules\Axton\Services\Queries\RoboticArmQueries;
+use Illuminate\Support\Facades\Log;
+
+class RoboticArmServiceImplementation
+{
+    public function __construct(protected RoboticArmQueries $roboticArmQueries)
+    {
+    }
+
+    public function getAllRoboticArms($request): array
+    {
```
**yossef-ashraf-MD:** done
<sub>https://github.com/mitchdesigns-com/Axton-robotics-BE/pull/22#discussion_r3010388743</sub>
