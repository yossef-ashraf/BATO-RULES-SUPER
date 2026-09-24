# mitchdesigns-com/orderbase-core #1386 — feat(notifications): add order review reminder notification

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/1386
- **اتعمل:** 2025-09-07T09:55:41Z · **آخر تحديث:** 2025-09-07T10:04:02Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-09-07T09:56:08Z
## PR Reviewer Guide 🔍

Here are some key observations to aid the review process:

<table>
<tr><td>⏱️&nbsp;<strong>Estimated effort to review</strong>: 2 🔵🔵⚪⚪⚪</td></tr>
<tr><td>🧪&nbsp;<strong>No relevant tests</strong></td></tr>
<tr><td>🔒&nbsp;<strong>No security concerns identified</strong></td></tr>
<tr><td>⚡&nbsp;<strong>Recommended focus areas for review</strong><br><br>

<details><summary><a href='https://github.com/mitchdesigns-com/Titan-new/pull/1386/files#diff-779cb1f754f5239f0d3b3e16ed27498689077fa4b259ffc5ab409fca283b251fR21-R27'><strong>Serialization Risk</strong></a>

Passing a full Eloquent model into a queued job can cause stale data or serialization issues; consider passing the order ID and re-querying in handle().
</summary>

```php
public function __construct(Order $order)
{
    $this->order = $order;
    $this->notificationTemplate = new NotificationTemplate();
}

public function handle()
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Titan-new/pull/1386/files#diff-779cb1f754f5239f0d3b3e16ed27498689077fa4b259ffc5ab409fca283b251fR50-R58'><strong>Hardcoded Strings</strong></a>

The notification title and click action are hardcoded; consider using localized strings/config and consistent action constants to support i18n and clients.
</summary>

```php
    $this->notificationTemplate->sendNotificationFromTemplate(
        'Order Review Reminder',
        $user,
        $templateData,
        $notificationData,
        Order::class,
        $this->order->id
    );
}
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Titan-new/pull/1386/files#diff-953deacf30ffdef5786b74c809499b76ac0f038be924d5eee7b3377f819d2c79R44-R49'><strong>Delay Logic</strong></a>

Delay is set to 10 minutes on status update; validate idempotency and multiple status flips to avoid duplicate queued jobs (e.g., debounce or unique job logic).
</summary>

```php
if ($order->status === 'completed') {
    $this->logProductPurchaseActivity($order);

    SendOrderReviewNotification::dispatch($order)
        ->delay(now()->addMinutes(10));

```

</details>

</td></tr>
</table>

### qodo-code-review[bot] · 2025-09-07T09:57:31Z
## PR Code Suggestions ✨

<!-- 47c5462 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Use container injection in job</summary>

___

**Do not instantiate App\Services\Notifications\NotificationTemplate with new <br>inside the queued job; resolve it from the IoC container or type‑hint it in <br>handle so its dependencies (e.g., notification service) are correctly injected. <br>The current approach is likely to fail at runtime and prevent any review <br>reminders from being sent.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Titan-new/pull/1386/files#diff-779cb1f754f5239f0d3b3e16ed27498689077fa4b259ffc5ab409fca283b251fR21-R25">app/Jobs/SendOrderReviewNotification.php [21-25]</a>
</summary>



```php
    public function __construct(Order $order)
    {
        $this->order = $order;
        $this->notificationTemplate = new NotificationTemplate();
    }
```
</details>




### Solution Walkthrough:



#### Before:
```php
// app/Jobs/SendOrderReviewNotification.php
class SendOrderReviewNotification implements ShouldQueue
{
    protected $order;
    protected $notificationTemplate;

    public function __construct(Order $order)
    {
        $this->order = $order;
        // Bypasses Laravel's service container, dependencies will not be injected.
        $this->notificationTemplate = new NotificationTemplate();
    }

    public function handle()
    {
        // ...
        // This call will fail due to missing dependencies in notificationTemplate.
        $this->notificationTemplate->sendNotificationFromTemplate(...);
    }
}

```



#### After:
```php
// app/Jobs/SendOrderReviewNotification.php
class SendOrderReviewNotification implements ShouldQueue
{
    protected $order;

    public function __construct(Order $order)
    {
        $this->order = $order;
    }

    // NotificationTemplate is correctly injected by the service container.
    public function handle(NotificationTemplate $notificationTemplate)
    {
        // ...
        // This call will now succeed.
        $notificationTemplate->sendNotificationFromTemplate(...);
    }
}

```




<details><summary>Suggestion importance[1-10]: 10</summary>

__

Why: This suggestion correctly identifies a critical bug. Manually instantiating `NotificationTemplate` bypasses dependency injection, which will cause the job to fail at runtime, completely breaking the new feature.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=2>Possible issue</td>
<td>



<details><summary>Use relation to detect review</summary>

___

**Avoid relying on a possibly non-existent <code>reviewed_at</code> column. Check the presence <br>of an order review via the relation to prevent false positives and duplicate <br>notifications.**

[app/Jobs/SendOrderReviewNotification.php [29-32]](https://github.com/mitchdesigns-com/Titan-new/pull/1386/files#diff-779cb1f754f5239f0d3b3e16ed27498689077fa4b259ffc5ab409fca283b251fR29-R32)

```diff
 // Check if the order is still completed and hasn't been reviewed yet
-if ($this->order->status !== 'completed' || $this->order->reviewed_at !== null) {
+if ($this->order->status !== 'completed' || $this->order->orderReview()->exists()) {
     return;
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a potential issue where the code relies on a `reviewed_at` column that does not exist on the `Order` model, and proposes using the `orderReview` relationship, which is a more robust and accurate way to check for an existing review.


</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Inject service in job handler</summary>

___

**Do not instantiate and store services inside queued jobs. It can break <br>serialization and bypass container dependencies. Inject the notification service <br>into the <code>handle</code> method so it is resolved from the container at runtime.**

[app/Jobs/SendOrderReviewNotification.php [18-58]](https://github.com/mitchdesigns-com/Titan-new/pull/1386/files#diff-779cb1f754f5239f0d3b3e16ed27498689077fa4b259ffc5ab409fca283b251fR18-R58)

```diff
 protected $order;
-protected $notificationTemplate;
 
 public function __construct(Order $order)
 {
     $this->order = $order;
-    $this->notificationTemplate = new NotificationTemplate();
 }
 
-public function handle()
+public function handle(NotificationTemplate $notificationTemplate)
 {
     ...
-    $this->notificationTemplate->sendNotificationFromTemplate(
+    $notificationTemplate->sendNotificationFromTemplate(
         'Order Review Reminder',
         $user,
         $templateData,
         $notificationData,
         Order::class,
         $this->order->id
     );
 }
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly points out that services should be injected into the `handle` method of a queued job, which is a Laravel best practice to avoid serialization issues and correctly use the service container.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
