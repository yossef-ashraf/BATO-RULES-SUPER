# mitchdesigns-com/Ecral-be #373 — Feature/activity logging system

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/373
- **اتعمل:** 2025-10-01T12:47:44Z · **آخر تحديث:** 2025-10-02T07:56:40Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-01T12:48:30Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/74d9eafe157fc906d4e65b4fe1fc48ebad249dee -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details><summary><strong>Silent exception handling
</strong></summary><br>

<b>Description:</b> Activity logging swallows all exceptions and returns an empty array, potentially hiding <br>failures and leading to silent data loss or missed audit logs.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/373/files#diff-de203f024d54b02fce3882eb4b3901eb5b783aeb421ef07ea9312f79c5ca73e3R11-R28'>ActivityTrait.php [11-28]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
public function logActivity($subject = null, string $description, string $logName = 'default', array $properties = [])
{
    try{

        $causer = Auth::user();

        return ActivityLog::create([
            'log_name' => $logName,
            'description' => $description,
            'subject_type' => $subject ? get_class($subject) : null,
            'subject_id' => $subject ? $subject->getKey() : null,
            'causer_type' => $causer ? get_class($causer) : null,
            'causer_id' => $causer ? $causer->getKey() : null,
            'properties' => $properties,
        ]);
    }catch (\Exception $e){
        return [];
    }
```

</details></details></td></tr>
<tr><td><details><summary><strong>Insufficient audit context
</strong></summary><br>

<b>Description:</b> The delete operation logs activity without verifying authorization or auditing who <br>initiated the delete beyond Auth user, risking insufficient audit context if Auth is null <br>or spoofed in system contexts.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/373/files#diff-965c2bf592738b6c4031e8924daeba7bedbd792245f897fdad9e09481661c22aR242-R261'>CustomerService.php [242-261]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
try {
    $customer = $this->customerRepository->findById($id);

    if (!$customer) {
        return ['data' => null, 'error' => true, 'message' => __('Users::customer.not_found')];
    }

    $this->logActivity(null, 'Customer deleted', 'customer', [
        'customer_id' => $customer->id,
        'email' => $customer->email,
        'action' => 'delete'
    ]);

    $this->customerRepository->delete($id);

    return ['data' => null, 'error' => false, 'message' => __('Users::customer.deleted')];
} catch (Exception $e) {
    Log::error($e->getMessage());
    return ['data' => null, 'error' => true, 'message' => __('Users::customer.delete_error')];
}
```

</details></details></td></tr>
<tr><td><details><summary><strong>Misleading audit logs
</strong></summary><br>

<b>Description:</b> Using wasChanged on relationship-like properties (e.g., 'vehicles') may never trigger as <br>expected and can produce misleading audit logs, potentially obscuring real relationship <br>changes.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/373/files#diff-cea07001958c4f5bb1be0eca5dce46c95d897cb94d2bc01d92e87fbbc4f0b603R32-R39'>LimousineClassObserver.php [32-39]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
// Log relationship changes
if ($limousineClass->wasChanged('vehicles')) {
    $limousineClass->logActivity(
        $limousineClass,
        'Limousine class vehicles relationship has been modified',
        'limousine_class_vehicles_updated'
    );
}
```

</details></details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary>🎫 <strong>No ticket provided </summary></strong>


- [ ] Create ticket/issue <!-- /create_ticket --create_ticket=true -->

</details></td></tr>
<tr><td colspan='2'><strong>Codebase Duplication Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>Codebase context is not defined </strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/core-abilities/rag_context_enrichment/'>guide</a> to enable codebase context checks.

</details></td></tr>
<tr><td colspan='2'><strong>Custom Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>No custom compliance provided</strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/'>guide</a> to enable custom compliance check.

</details></td></tr>

<tr><td align="center" colspan="2">

<!-- placeholder --> <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
<details><summary>Compliance status legend</summary>
🟢 - Fully Compliant<br>
🟡 - Partial Compliant<br>
🔴 - Not Compliant<br>
⚪ - Requires Further Human Verification<br>
🏷️ - Compliance label<br>
</details>

### qodo-code-review[bot] · 2025-10-01T12:49:49Z
## PR Code Suggestions ✨

<!-- 74d9eaf -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Use a standard logging package</summary>

___

**Instead of building a custom activity logging system from scratch, adopt a <br>standard, feature-rich package like <code>spatie/laravel-activitylog</code>. This would <br>simplify the code, reduce maintenance, and provide more robust functionality.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/373/files#diff-de203f024d54b02fce3882eb4b3901eb5b783aeb421ef07ea9312f79c5ca73e3R8-R46">app/Http/Traits/ActivityTrait.php [8-46]</a>
</summary>



```php
trait ActivityTrait
{

    public function logActivity($subject = null, string $description, string $logName = 'default', array $properties = [])
    {
        try{

            $causer = Auth::user();
            
            return ActivityLog::create([

 ... (clipped 29 lines)
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/373/files#diff-3f9cb162826c97814fdb7396bf74ebd40cdab174ba6f3e308cbc9a368393e48eR32-R40">app/Providers/AppServiceProvider.php [32-40]</a>
</summary>



```php
    public function boot(): void
    {
        RentalClass::observe(RentalClassObserver::class);
        LimousineClass::observe(LimousineClassObserver::class);
        Vehicle::observe(VehicleObserver::class);
        Driver::observe(DriverObserver::class);
        LimousineBooking::observe(LimousineBookingObserver::class);
        RentalBooking::observe(RentalBookingObserver::class);
    }
```
</details>




### Solution Walkthrough:



#### Before:
```php
// app/Http/Traits/ActivityTrait.php
trait ActivityTrait
{
    public function logActivity(...) {
        ActivityLog::create([...]);
    }
}

// app/Observers/DriverObserver.php
class DriverObserver
{
    public function created(Driver $driver): void
    {
        $driver->logActivity($driver, 'New driver has been created', ...);
    }
    // ... updated, deleted events
}

// app/Providers/AppServiceProvider.php
public function boot(): void
{
    Driver::observe(DriverObserver::class);
    // ... and for 5 other models
}

```



#### After:
```php
// (No custom ActivityTrait, ActivityLog model, or Observers needed)

// In a model, e.g., Modules/Setting/app/Models/Driver.php
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;

class Driver extends Model
{
    use HasFactory, LogsActivity;

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logFillable() // Automatically log fillable attributes
            ->logOnlyDirty() // Only log when attributes actually change
            ->setDescriptionForEvent(fn(string $eventName) => "Driver has been {$eventName}");
    }
}

// (No registration needed in AppServiceProvider)

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This is a critical architectural suggestion that correctly identifies the PR is "reinventing the wheel" by creating a custom logging system, and proposes using a mature, standard library which would improve maintainability, reduce boilerplate, and provide more robust features.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=2>Possible issue</td>
<td>



<details><summary>Prevent incorrect deletion activity logging</summary>

___

**Log customer deletion activity only after the deletion is successfully <br>confirmed, and handle potential errors returned by the <code>delete</code> method.**

[Modules/Users/app/Http/Services/Admin/CustomerService.php [240-262]](https://github.com/mitchdesigns-com/Ecral-be/pull/373/files#diff-965c2bf592738b6c4031e8924daeba7bedbd792245f897fdad9e09481661c22aR240-R262)

```diff
 public function destroy($id)
 {
     try {
         $customer = $this->customerRepository->findById($id);
 
         if (!$customer) {
             return ['data' => null, 'error' => true, 'message' => __('Users::customer.not_found')];
         }
 
+        $deleteResult = $this->customerRepository->delete($id);
+
+        if (is_array($deleteResult) && isset($deleteResult['error']) && $deleteResult['error']) {
+            return $deleteResult;
+        }
+
         $this->logActivity(null, 'Customer deleted', 'customer', [
             'customer_id' => $customer->id,
             'email' => $customer->email,
             'action' => 'delete'
         ]);
-
-        $this->customerRepository->delete($id);
 
         return ['data' => null, 'error' => false, 'message' => __('Users::customer.deleted')];
     } catch (Exception $e) {
         Log::error($e->getMessage());
         return ['data' => null, 'error' => true, 'message' => __('Users::customer.delete_error')];
     }
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a race condition where an activity is logged before the action is confirmed, and also points out that the return value from the `delete` method is not being checked, which could lead to unhandled errors. This improves the correctness and robustness of the delete logic.


</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Fix incorrect relationship change detection</summary>

___

**The <code>wasChanged()</code> method will not detect changes to the <code>vehicles</code> relationship. To <br>fix this, move the change detection logic to the <code>saved</code> event handler.**

[app/Observers/LimousineClassObserver.php [32-39]](https://github.com/mitchdesigns-com/Ecral-be/pull/373/files#diff-cea07001958c4f5bb1be0eca5dce46c95d897cb94d2bc01d92e87fbbc4f0b603R32-R39)

```diff
-// Log relationship changes
-if ($limousineClass->wasChanged('vehicles')) {
-    $limousineClass->logActivity(
-        $limousineClass,
-        'Limousine class vehicles relationship has been modified',
-        'limousine_class_vehicles_updated'
-    );
+// This observer method should be added to the LimousineClassObserver class.
+/**
+ * Handle the LimousineClass "saved" event.
+ */
+public function saved(LimousineClass $limousineClass): void
+{
+    // Log relationship changes
+    if ($limousineClass->wasChanged('vehicles')) {
+        $limousineClass->logActivity(
+            $limousineClass,
+            'Limousine class vehicles relationship has been modified',
+            'limousine_class_vehicles_updated'
+        );
+    }
 }
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 5</summary>

__

Why: The suggestion correctly identifies that `wasChanged()` does not work for relationships, pointing out a bug where logging will not occur. However, the proposed solution of moving the code to a `saved` event handler is incorrect as it does not fix the underlying issue.


</details></details></td><td align=center>Low

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Log exceptions instead of swallowing them</summary>

___

**Instead of silently catching and ignoring exceptions in the <code>logActivity</code> method, <br>log the exception message to improve debuggability.**

[app/Http/Traits/ActivityTrait.php [11-29]](https://github.com/mitchdesigns-com/Ecral-be/pull/373/files#diff-de203f024d54b02fce3882eb4b3901eb5b783aeb421ef07ea9312f79c5ca73e3R11-R29)

```diff
 public function logActivity($subject = null, string $description, string $logName = 'default', array $properties = [])
 {
     try{
 
         $causer = Auth::user();
         
         return ActivityLog::create([
             'log_name' => $logName,
             'description' => $description,
             'subject_type' => $subject ? get_class($subject) : null,
             'subject_id' => $subject ? $subject->getKey() : null,
             'causer_type' => $causer ? get_class($causer) : null,
             'causer_id' => $causer ? $causer->getKey() : null,
             'properties' => $properties,
         ]);
     }catch (\Exception $e){
-        return [];
+        \Illuminate\Support\Facades\Log::error('Failed to log activity: ' . $e->getMessage());
+        return null;
     }
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=3 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly points out that swallowing exceptions in the `logActivity` method hinders debugging. Logging the error instead of ignoring it is a significant improvement for maintainability and troubleshooting, without affecting the main application flow.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
