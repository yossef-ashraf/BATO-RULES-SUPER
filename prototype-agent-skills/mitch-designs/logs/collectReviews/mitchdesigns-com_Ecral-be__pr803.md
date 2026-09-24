# mitchdesigns-com/Ecral-be #803 — Feature/enhance activity logging

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/803
- **اتعمل:** 2026-01-18T11:06:18Z · **آخر تحديث:** 2026-01-22T10:54:21Z
- **الكومنتات:** 2 ملخّص مراجعة، 8 على الكود، 2 في المحادثة
- **المراجعين:** nadermohamed1998, qodo-code-review[bot]

---

## ملخّصات المراجعات

### nadermohamed1998 — `COMMENTED` · 2026-01-18T11:38:54Z
I've noticed these 3 notes, can you please answer me on them:
- Can you please describe why is the activityLog trait is imported in the models but without being used?
- Why is there a Trait has a logic of saving the Logs while there is already a service for it?
- Can you please attache some screenshots for the returned data this will help me alot.

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-01-18T14:45:09Z

## كومنتات على الكود

### `Modules/Payment/app/Http/Services/Admin/PaymentMethodService.php`:19 — nadermohamed1998 · 2026-01-18T14:40:04Z
```diff
@@ -5,14 +5,18 @@
 use Modules\Payment\Http\Repositories\PaymentMethodRepository;
 use Illuminate\Support\Facades\DB;
 use Illuminate\Support\Facades\Log;
+use App\Services\ActivityLogService;
 use Exception;
 
 class PaymentMethodService
 {
-    public function __construct(protected PaymentMethodRepository $paymentMethodRepository) {}
+    public function __construct(protected PaymentMethodRepository $paymentMethodRepository)
+    {
+    }
 
     public function pagination($request)
     {
+        // ... (existing code)
```
**nadermohamed1998:** Remove the comment please
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/803#discussion_r2702471368</sub>

### `Modules/Setting/app/Http/Services/Admin/AirportService.php`:16 — nadermohamed1998 · 2026-01-18T14:40:44Z
```diff
@@ -3,13 +3,17 @@
 namespace Modules\Setting\Http\Services\Admin;
 
 use Modules\Setting\Http\Repositories\AirportRepository;
+use App\Services\ActivityLogService;
 
 class AirportService
 {
-    public function __construct(protected AirportRepository $AirportRepository) {}
+    public function __construct(protected AirportRepository $AirportRepository)
+    {
+    }
 
     public function pagination($request)
     {
+        // ... (existing code)
```
**nadermohamed1998:** Remove the comment please
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/803#discussion_r2702471888</sub>

### `Modules/Setting/app/Http/Services/Admin/AreaService.php`:16 — nadermohamed1998 · 2026-01-18T14:41:20Z
```diff
@@ -3,13 +3,17 @@
 namespace Modules\Setting\Http\Services\Admin;
 
 use Modules\Setting\Http\Repositories\AreaRepository;
+use App\Services\ActivityLogService;
 
 class AreaService
 {
-    public function __construct(protected AreaRepository $areaRepository) {}
+    public function __construct(protected AreaRepository $areaRepository)
+    {
+    }
 
     public function pagination($request)
     {
+        // ... (existing code)
```
**nadermohamed1998:** Remove the comment please
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/803#discussion_r2702472262</sub>

### `Modules/Setting/app/Http/Services/Admin/CityService.php`:16 — nadermohamed1998 · 2026-01-18T14:41:32Z
```diff
@@ -3,13 +3,17 @@
 namespace Modules\Setting\Http\Services\Admin;
 
 use Modules\Setting\Http\Repositories\CityRepository;
+use App\Services\ActivityLogService;
 
 class CityService
 {
-    public function __construct(protected CityRepository $cityRepository) {}
+    public function __construct(protected CityRepository $cityRepository)
+    {
+    }
 
     public function pagination($request)
     {
+        // ... (existing code)
```
**nadermohamed1998:** Remove the comment please
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/803#discussion_r2702472360</sub>

### `Modules/Setting/app/Http/Services/Admin/CurrencyService.php`:22 — nadermohamed1998 · 2026-01-18T14:41:42Z
```diff
@@ -18,6 +19,7 @@ public function __construct(protected CurrencyRepository $currencyRepository)
 
     public function pagination($request)
     {
+        // ... (existing code)
```
**nadermohamed1998:** Remove the comment please
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/803#discussion_r2702472473</sub>

### `Modules/Setting/app/Http/Services/Admin/NationalityService.php`:20 — nadermohamed1998 · 2026-01-18T14:42:16Z
```diff
@@ -5,15 +5,19 @@
 use Modules\Setting\Http\Repositories\NationalityRepository;
 use App\Http\Traits\UploadFileTrait;
 use Illuminate\Http\UploadedFile;
+use App\Services\ActivityLogService;
 
 class NationalityService
 {
     use UploadFileTrait;
 
-    public function __construct(protected NationalityRepository $nationalityRepository) {}
+    public function __construct(protected NationalityRepository $nationalityRepository)
+    {
+    }
 
     public function pagination($request)
     {
+        // ... (existing code)
```
**nadermohamed1998:** Remove the comment please
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/803#discussion_r2702472835</sub>

### `Modules/Setting/app/Http/Services/Admin/SegmentService.php`:16 — nadermohamed1998 · 2026-01-18T14:42:36Z
```diff
@@ -3,13 +3,17 @@
 namespace Modules\Setting\Http\Services\Admin;
 
 use Modules\Setting\Http\Repositories\SegmentRepository;
+use App\Services\ActivityLogService;
 
 class SegmentService
 {
-    public function __construct(protected SegmentRepository $segmentRepository) {}
+    public function __construct(protected SegmentRepository $segmentRepository)
+    {
+    }
 
     public function pagination($request)
     {
+        // ... (existing code)
```
**nadermohamed1998:** Remove the comment please
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/803#discussion_r2702473041</sub>

### `Modules/Vehicles/app/Http/Services/Maker/Admin/MakerService.php`:16 — nadermohamed1998 · 2026-01-18T14:43:35Z
```diff
@@ -3,13 +3,17 @@
 namespace Modules\Vehicles\Http\Services\Maker\Admin;
 
 use Modules\Vehicles\Http\Repositories\MakerRepository;
+use App\Services\ActivityLogService;
 
 class MakerService
 {
-    public function __construct(protected MakerRepository $makerRepository) {}
+    public function __construct(protected MakerRepository $makerRepository)
+    {
+    }
 
     public function pagination($request)
     {
+        // ... (existing code)
```
**nadermohamed1998:** Remove the comment please
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/803#discussion_r2702473772</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-18T11:07:08Z
<pre>ⓘ Your approaching your monthly quota for Qodo. <a href="https://www.qodo.ai/pricing">Upgrade your plan</a></pre>

## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/609878c8d7f72024377a706f4486c1b0320be77a -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details><summary><strong>Sensitive data logging</strong></summary><br>

<b>Description:</b> Activity properties are logged using <code>$this->toArray()</code> or <code>$this->getChanges()</code>, which can <br>unintentionally persist sensitive/PII fields (e.g., phone/email, internal flags, tokens, <br>or other confidential attributes) into the activity log store if those attributes exist on <br>the model.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/803/files#diff-25587c1d781df065d400bf04b23c3cfe805cdce97ee195010a25dac8cdd5a4acR9-R45'>ActivityTrait.php [9-45]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
public function logToActivity($event)
{
    $name = $this->number ?? $this->booking_number ?? $this->title ?? $this->name ?? $this->translations->first()?->name ?? $this->code ?? $this->id;
    if ($this->first_name)
        $name = trim($this->first_name . ' ' . $this->last_name);

    $class = class_basename($this);
    $channel = match (true) { str_contains($class, 'Booking') => 'Bookings', $class === 'User' => 'Customers', default => 'Pre-sets'};
    $label = $class === 'User' ? 'Customer' : trim(preg_replace('/(?<!\ )[A-Z]/', ' $0', $class));
    $causer = Auth::user();
    $actor = $causer ? " by {$causer->first_name} {$causer->last_name}" : "";

    $desc = ucfirst($event) . " {$label} {$name}{$actor}";

    if ($event === 'updated') {
        if ($this->wasChanged('status'))
            $desc = "{$label} {$name} status was updated to '{$this->status}'{$actor}";
        elseif ($this->wasChanged('payment_status'))
            $desc = "{$label} {$name} payment status updated to '{$this->payment_status}'{$actor}";
        elseif ($this->wasChanged('is_active'))
            $desc = "{$label} {$name} was set to be " . ($this->is_active ? 'Active' : 'Inactive') . "{$actor}";


 ... (clipped 16 lines)
```

</details></details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>🟡</td>
<td>
<details>
<summary>🎫 <a href=https://github.com/mitchdesigns-com/Ecral-be/issues/792>#792</a></summary>
<table width='100%'><tbody>
<tr><td rowspan=4>🔴</td>
<td>Implement comprehensive activity logging for important system actions, including pre-sets <br>(create, update, delete).</td></tr>
<tr><td>Implement comprehensive activity logging for bookings actions (create, update, status <br>changes, cancel, etc.).</td></tr>
<tr><td>Implement comprehensive activity logging for customer actions (create, update, deactivate, <br>etc.).</td></tr>
<tr><td>Ensure cross-entity logging where relevant (e.g., when a customer creates a booking, a log <br>appears on the customer entity and also on the booking entity with brief data).</td></tr>
<tr><td rowspan=1>⚪</td>
<td>Ensure every entity has its own activity logs returned in the admin API for dashboard <br>display.</td></tr>
</tbody></table>
</details>
</td></tr>
<tr><td colspan='2'><strong>Codebase Duplication Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>Codebase context is not defined </strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/core-abilities/rag_context_enrichment/'>guide</a> to enable codebase context checks.

</details></td></tr>
<tr><td colspan='2'><strong>Custom Compliance</strong></td></tr>
<tr><td rowspan=2>🟢</td><td>
<details><summary><strong>Generic: Meaningful Naming and Self-Documenting Code</strong></summary><br>

**Objective:** Ensure all identifiers clearly express their purpose and intent, making code <br>self-documenting<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=2>🔴</td>
<td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/803/files#diff-25587c1d781df065d400bf04b23c3cfe805cdce97ee195010a25dac8cdd5a4acR11-R16'><strong>Unhandled model edge-cases</strong></a>: <code>logToActivity()</code> directly accesses potentially undefined properties/relations (e.g., <br><code>$this-&gt;first_name</code>, <code>$this-&gt;translations</code>) without guards, which can cause runtime <br>errors and prevent activity logging from completing.<br>
<details open><summary>Referred Code</summary>

```php
$name = $this->number ?? $this->booking_number ?? $this->title ?? $this->name ?? $this->translations->first()?->name ?? $this->code ?? $this->id;
if ($this->first_name)
    $name = trim($this->first_name . ' ' . $this->last_name);

$class = class_basename($this);
$channel = match (true) { str_contains($class, 'Booking') => 'Bookings', $class === 'User' => 'Customers', default => 'Pre-sets'};
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/803/files#diff-25587c1d781df065d400bf04b23c3cfe805cdce97ee195010a25dac8cdd5a4acR41-R45'><strong>Logs may include PII</strong></a>: The activity log stores full model state via <code>$this-&gt;toArray()</code> (and <br><code>$this-&gt;getChanges()</code> for updates), which can capture and persist sensitive/PII fields <br>into logs.<br>
<details open><summary>Referred Code</summary>

```php
activity($channel)
    ->performedOn($this)
    ->causedBy($causer)
    ->withProperties($event === 'updated' ? $this->getChanges() : $this->toArray())
    ->log($desc);
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=2>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/803/files#diff-25587c1d781df065d400bf04b23c3cfe805cdce97ee195010a25dac8cdd5a4acR9-R46'><strong>Audit scope unclear</strong></a>: The new <code>ActivityTrait</code> provides generic model activity logging, but the diff does not show <br>that all critical actions (including sensitive reads/permission changes/auth events) are <br>consistently logged with required context/outcome across the system.<br>
<details open><summary>Referred Code</summary>

```php
public function logToActivity($event)
{
    $name = $this->number ?? $this->booking_number ?? $this->title ?? $this->name ?? $this->translations->first()?->name ?? $this->code ?? $this->id;
    if ($this->first_name)
        $name = trim($this->first_name . ' ' . $this->last_name);

    $class = class_basename($this);
    $channel = match (true) { str_contains($class, 'Booking') => 'Bookings', $class === 'User' => 'Customers', default => 'Pre-sets'};
    $label = $class === 'User' ? 'Customer' : trim(preg_replace('/(?<!\ )[A-Z]/', ' $0', $class));
    $causer = Auth::user();
    $actor = $causer ? " by {$causer->first_name} {$causer->last_name}" : "";

    $desc = ucfirst($event) . " {$label} {$name}{$actor}";

    if ($event === 'updated') {
        if ($this->wasChanged('status'))
            $desc = "{$label} {$name} status was updated to '{$this->status}'{$actor}";
        elseif ($this->wasChanged('payment_status'))
            $desc = "{$label} {$name} payment status updated to '{$this->payment_status}'{$actor}";
        elseif ($this->wasChanged('is_active'))
            $desc = "{$label} {$name} was set to be " . ($this->is_active ? 'Active' : 'Inactive') . "{$actor}";


 ... (clipped 17 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/803/files#diff-ee1937cee242cb5339e05d7c9878c1c80bf9582a97607a05aa04624fefc4e8f9R39-R48'><strong>Potential log data exposure</strong></a>: The API resources now always include <code>activity_logs</code> via <br><code>ActivityLogService::getEntityActivityLogs($this-&gt;resource)</code> without any visible <br>authorization/role checks in the diff, which may expose sensitive operational/audit data <br>to unauthorized clients.<br>
<details open><summary>Referred Code</summary>

```php
    'customer' => [
        'name' => $this->customer->first_name . ' ' . $this->customer->last_name,
        'phone' => $this->customer->phone,
    ],
    'office' => $this->pickupOffice ? [
        'id' => $this->pickupOffice->id,
        'name' => $this->pickupOffice->translations->where('language_id', $language_id)->first()?->name ?? $this->pickupOffice->name,
    ] : null,
    'activity_logs' => ActivityLogService::getEntityActivityLogs($this->resource),
];
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>

<tr><td align="center" colspan="2">

- [ ] Update <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
<details><summary>Compliance status legend</summary>
🟢 - Fully Compliant<br>
🟡 - Partial Compliant<br>
🔴 - Not Compliant<br>
⚪ - Requires Further Human Verification<br>
🏷️ - Compliance label<br>
</details>

### qodo-code-review[bot] · 2026-01-18T11:08:17Z
<pre>ⓘ Your approaching your monthly quota for Qodo. <a href="https://www.qodo.ai/pricing">Upgrade your plan</a></pre>

## PR Code Suggestions ✨

<!-- 609878c -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Replace custom trait with package features</summary>

___

**Instead of using a complex, custom <code>ActivityTrait</code> for logging, leverage the <br>built-in features of the <code>spatie/laravel-activitylog</code> package. Define logging <br>logic within each model using the <code>LogsActivity</code> trait and <code>getDescriptionForEvent</code> <br>method for a more decentralized and maintainable design.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/803/files#diff-25587c1d781df065d400bf04b23c3cfe805cdce97ee195010a25dac8cdd5a4acR9-R46">app/Traits/ActivityTrait.php [9-46]</a>
</summary>



```php
    public function logToActivity($event)
    {
        $name = $this->number ?? $this->booking_number ?? $this->title ?? $this->name ?? $this->translations->first()?->name ?? $this->code ?? $this->id;
        if ($this->first_name)
            $name = trim($this->first_name . ' ' . $this->last_name);

        $class = class_basename($this);
        $channel = match (true) { str_contains($class, 'Booking') => 'Bookings', $class === 'User' => 'Customers', default => 'Pre-sets'};
        $label = $class === 'User' ? 'Customer' : trim(preg_replace('/(?<!\ )[A-Z]/', ' $0', $class));
        $causer = Auth::user();

 ... (clipped 28 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// app/Traits/ActivityTrait.php
trait ActivityTrait {
    public function logToActivity($event) {
        // Complex, centralized logic to determine name, channel, and description
        $name = $this->number ?? $this->booking_number ?? $this->name ?? ...;
        $class = class_basename($this);
        $desc = "Default description";

        if ($event === 'updated') {
            if ($this->wasChanged('status')) {
                $desc = "{$class} {$name} status was updated...";
            } // ... more specific cases for different models
        } elseif (str_contains($class, 'Booking')) {
            // ... booking-specific description
        }
        
        activity()->performedOn($this)->log($desc);
    }
}

// In multiple models (e.g., LimousineBooking.php, User.php)
class SomeModel extends Model {
    use ActivityTrait;
    // No model-specific logging logic here
}

```



#### After:
```php
// No longer need app/Traits/ActivityTrait.php

// In each model, e.g., Modules/Booking/app/Models/LimousineBooking.php
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;

class LimousineBooking extends Model
{
    use LogsActivity;

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logFillable()
            ->setDescriptionForEvent(fn(string $eventName) => "Limousine Booking #{$this->booking_number} was {$eventName}");
    }
}

// In e.g., app/Models/User.php
class User extends Authenticatable
{
    use LogsActivity;

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->setDescriptionForEvent(fn(string $eventName) => "Customer {$this->first_name} was {$eventName}");
    }
}

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This is a critical architectural suggestion that correctly identifies a maintainability issue with the custom `ActivityTrait` and proposes a more robust, idiomatic solution using the features of the `spatie/laravel-activitylog` package already in use.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=3>General</td>
<td>



<details><summary>Hook trait into model events</summary>

___

**Implement a <code>bootActivityTrait</code> method to automatically register Eloquent model <br>event listeners for <code>created</code>, <code>updated</code>, and <code>deleted</code> events.**

[app/Traits/ActivityTrait.php [7-47]](https://github.com/mitchdesigns-com/Ecral-be/pull/803/files#diff-25587c1d781df065d400bf04b23c3cfe805cdce97ee195010a25dac8cdd5a4acR7-R47)

```diff
 trait ActivityTrait
 {
+    protected static function bootActivityTrait()
+    {
+        static::created(fn($model) => $model->logToActivity('created'));
+        static::updated(fn($model) => $model->logToActivity('updated'));
+        static::deleted(fn($model) => $model->logToActivity('deleted'));
+    }
+
     public function logToActivity($event)
     {
         // ... existing logic ...
         activity($channel)
             ->performedOn($this)
             ->causedBy($causer)
             ->withProperties($event === 'updated' ? $this->getChanges() : $this->toArray())
             ->log($desc);
     }
 }
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion provides a critical fix by implementing the necessary boot method to automatically register the model event listeners, which is essential for the trait to function as intended.

</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Optimize activity log property storage</summary>

___

**Optimize activity log storage by using <code>$this->getAttributes()</code> for 'created' <br>events and an empty array for 'deleted' events, instead of <code>$this->toArray()</code>.**

[app/Traits/ActivityTrait.php [44]](https://github.com/mitchdesigns-com/Ecral-be/pull/803/files#diff-25587c1d781df065d400bf04b23c3cfe805cdce97ee195010a25dac8cdd5a4acR44-R44)

```diff
-->withProperties($event === 'updated' ? $this->getChanges() : $this->toArray())
+->withProperties($event === 'updated' ? $this->getChanges() : ($event === 'created' ? $this->getAttributes() : []))
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion provides a significant optimization by reducing the amount of data logged, which improves performance and lowers database storage usage.

</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Add name and slug to logs</summary>

___

**Add <code>name</code> and <code>slug</code> fields to the <code>getEntityActivityLogs</code> method's response to align <br>its data structure with <code>getUserActivityLogs</code> for consistency.**

[app/Services/ActivityLogService.php [86-102]](https://github.com/mitchdesigns-com/Ecral-be/pull/803/files#diff-86d296c88cfaba173bca1d1b143a29b8546f3e61b0b42c1f80966cd9226369edR86-R102)

```diff
 public static function getEntityActivityLogs(Model $model, int $limit = 20): array
 {
     $activities = Activity::forSubject($model)
         ->orderBy('created_at', 'desc')
         ->limit($limit)
         ->get();
 
     return $activities->map(fn($activity) => [
         'id' => $activity->id,
+        'name' => $activity->properties['name'] ?? 'Activity',
+        'slug' => $activity->properties['slug'] ?? $activity->log_name,
         'description' => $activity->description,
         'causer' => $activity->causer ? ($activity->causer->first_name . ' ' . $activity->causer->last_name) : 'System',
         'time_ago' => $activity->created_at->diffForHumans(),
         'created_at' => $activity->created_at->toISOString(),
         'event' => $activity->event,
         'log_name' => $activity->log_name,
     ])->toArray();
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=3 -->


<details><summary>Suggestion importance[1-10]: 5</summary>

__

Why: The suggestion improves consistency between two different API endpoints in the same service, which is good for maintainability and frontend development.

</details></details></td><td align=center>Low

</td></tr><tr><td rowspan=2>Possible issue</td>
<td>



<details><summary>Prevent errors from unsafe property access</summary>

___

**Add a type check to ensure the <code>causer</code> is a <code>User</code> before accessing <code>first_name</code> and <br><code>last_name</code> properties to prevent potential fatal errors.**

[app/Services/ActivityLogService.php [96]](https://github.com/mitchdesigns-com/Ecral-be/pull/803/files#diff-86d296c88cfaba173bca1d1b143a29b8546f3e61b0b42c1f80966cd9226369edR96-R96)

```diff
-'causer' => $activity->causer ? ($activity->causer->first_name . ' ' . $activity->causer->last_name) : 'System',
+'causer' => $activity->causer ? ($activity->causer instanceof \App\Models\User ? ($activity->causer->first_name . ' ' . $activity->causer->last_name) : class_basename($activity->causer) . ':' . $activity->causer->id) : 'System',
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=4 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a potential fatal error due to unsafe property access on a polymorphic relationship and provides a robust fix.

</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Avoid potential N+1 query issues</summary>

___

**To avoid potential N+1 query issues, remove the reliance on the <code>translations</code> <br>relationship when determining the model's name for logging.**

[app/Traits/ActivityTrait.php [11]](https://github.com/mitchdesigns-com/Ecral-be/pull/803/files#diff-25587c1d781df065d400bf04b23c3cfe805cdce97ee195010a25dac8cdd5a4acR11-R11)

```diff
-$name = $this->number ?? $this->booking_number ?? $this->title ?? $this->name ?? $this->translations->first()?->name ?? $this->code ?? $this->id;
+$name = $this->number ?? $this->booking_number ?? $this->title ?? $this->name ?? $this->code ?? $this->id;
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=5 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies a potential N+1 query performance issue in the new `ActivityTrait` and proposes a sensible fix to prevent it.

</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
