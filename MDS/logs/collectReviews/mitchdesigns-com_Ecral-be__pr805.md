# mitchdesigns-com/Ecral-be #805 — Title: Install & Implement RabbitMQ for Notification Queues #791Feature/rabbit mq

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/805
- **اتعمل:** 2026-01-19T15:51:11Z · **آخر تحديث:** 2026-02-08T14:02:38Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-19T15:51:43Z
<pre>ⓘ Your approaching your monthly quota for Qodo. <a href="https://www.qodo.ai/pricing">Upgrade your plan</a></pre>

## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/bd088713658e38097dfc2ff1e12bcd70b3f247b6 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details><summary><strong>PII in logs
</strong></summary><br>

<b>Description:</b> The job logs recipients' email addresses (and subjects) on success/failure, which can <br>expose PII in centralized logs if log access/retention is not tightly controlled.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/805/files#diff-74d05b3f3dc9b1bb6eccdf41b2ecc2d2e72ca671e6cc29606a2d51fe5a4265a8R41-R58'>SendEmailJob.php [41-58]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
    if (!$response->was_successful()) {
        Log::error('CreateSend: Failed to send email via Job', [
            'email' => $this->to,
            'subject' => $this->subject,
            'error' => $response->response->Message ?? 'Unknown error'
        ]);
    } else {
        Log::info('CreateSend: Email sent successfully via Job', [
            'email' => $this->to,
            'subject' => $this->subject
        ]);
    }
} catch (Exception $e) {
    Log::error('Exception in SendEmailJob', [
        'email' => $this->to,
        'subject' => $this->subject,
        'error' => $e->getMessage()
    ]);
```

</details></details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>🟡</td>
<td>
<details>
<summary>🎫 <a href=https://github.com/mitchdesigns-com/Ecral-be/issues/791>#791</a></summary>
<table width='100%'><tbody>
<tr><td rowspan=1>🟢</td>
<td>Refactor the notification flow to publish messages to RabbitMQ instead of sending <br>synchronously.</td></tr>
<tr><td rowspan=1>🔴</td>
<td>Integrate RabbitMQ with the system so notifications are sent through queues.</td></tr>
<tr><td rowspan=2>⚪</td>
<td>Install and configure RabbitMQ for the application.</td></tr>
<tr><td>Process queued notifications asynchronously to improve reliability of delivery.</td></tr>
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
<tr><td rowspan=3>🔴</td>
<td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/805/files#diff-d8b5186107ca896bf51aa0aa5612ed9e19534285e20d5e55546bdf0f287cda6aR18-R35'><strong>Missing edge handling</strong></a>: <code>$template</code> is not set for unexpected <code>$rentalBooking-&gt;status</code> values and email dispatch is <br>performed without guarding against undefined template/failed rendering, which can cause <br>runtime errors.<br>
<details open><summary>Referred Code</summary>

```php
$customer = $rentalBooking->customer;
if ($rentalBooking->status == 'in-review') {
    $template = 'in-review';
} else if ($rentalBooking->status == 'confirmed') {
    $template = 'confirmed';
}
Log::info('booking created : ', ['customer' => $customer, 'booking' => $rentalBooking]);

$htmlContent = View::make("emails.templates.bookings.rental.{$template}", [
    'customer' => $customer,
    'rental_booking' => $rentalBooking,
])->render();

SendEmailJob::dispatch(
    $customer->email,
    "Rental Booking Creation",
    $htmlContent
);
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/805/files#diff-d8b5186107ca896bf51aa0aa5612ed9e19534285e20d5e55546bdf0f287cda6aR24-R24'><strong>PII in logs</strong></a>: The new logging statement writes full <code>customer</code> and <code>booking</code> objects to logs, which likely <br>includes PII and other sensitive fields.<br>
<details open><summary>Referred Code</summary>

```php
Log::info('booking created : ', ['customer' => $customer, 'booking' => $rentalBooking]);

```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/805/files#diff-d8b5186107ca896bf51aa0aa5612ed9e19534285e20d5e55546bdf0f287cda6aR18-R29'><strong>Unvalidated state handling</strong></a>: The code assumes only <code>&#x27;in-review&#x27;</code> or <code>&#x27;confirmed&#x27;</code> statuses and uses <br><code>$template</code> in the view path without validating/initializing it for other values, risking <br>incorrect behavior or errors.<br>
<details open><summary>Referred Code</summary>

```php
$customer = $rentalBooking->customer;
if ($rentalBooking->status == 'in-review') {
    $template = 'in-review';
} else if ($rentalBooking->status == 'confirmed') {
    $template = 'confirmed';
}
Log::info('booking created : ', ['customer' => $customer, 'booking' => $rentalBooking]);

$htmlContent = View::make("emails.templates.bookings.rental.{$template}", [
    'customer' => $customer,
    'rental_booking' => $rentalBooking,
])->render();
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/805/files#diff-74d05b3f3dc9b1bb6eccdf41b2ecc2d2e72ca671e6cc29606a2d51fe5a4265a8R32-R58'><strong>Audit scope unclear</strong></a>: The PR changes email delivery to async jobs but does not show whether the underlying <br>critical business actions that trigger these emails have adequate audit logging with user <br>context and outcomes, which cannot be verified from the diff alone.<br>
<details open><summary>Referred Code</summary>

```php
public function handle(CreateSendService $mailer): void
{
    try {
        $response = $mailer->send(
            $this->to,
            $this->subject,
            $this->htmlContent
        );

        if (!$response->was_successful()) {
            Log::error('CreateSend: Failed to send email via Job', [
                'email' => $this->to,
                'subject' => $this->subject,
                'error' => $response->response->Message ?? 'Unknown error'
            ]);
        } else {
            Log::info('CreateSend: Email sent successfully via Job', [
                'email' => $this->to,
                'subject' => $this->subject
            ]);
        }


 ... (clipped 6 lines)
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

### qodo-code-review[bot] · 2026-01-19T15:52:53Z
<pre>ⓘ Your approaching your monthly quota for Qodo. <a href="https://www.qodo.ai/pricing">Upgrade your plan</a></pre>

## PR Code Suggestions ✨

<!-- bd08871 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=2>Possible issue</td>
<td>



<details><summary>Ensure failed jobs are retried</summary>

___

**In the <code>SendEmailJob</code>'s <code>handle</code> method, throw an exception if sending the email <br>fails to enable automatic retries by the queue worker.**

[app/Jobs/SendEmailJob.php [32-63]](https://github.com/mitchdesigns-com/Ecral-be/pull/805/files#diff-74d05b3f3dc9b1bb6eccdf41b2ecc2d2e72ca671e6cc29606a2d51fe5a4265a8R32-R63)

```diff
 public function handle(CreateSendService $mailer): void
 {
     try {
         $response = $mailer->send(
             $this->to,
             $this->subject,
             $this->htmlContent
         );
 
         if (!$response->was_successful()) {
-            Log::error('CreateSend: Failed to send email via Job', [
-                'email' => $this->to,
-                'subject' => $this->subject,
-                'error' => $response->response->Message ?? 'Unknown error'
-            ]);
-        } else {
-            Log::info('CreateSend: Email sent successfully via Job', [
-                'email' => $this->to,
-                'subject' => $this->subject
-            ]);
+            $errorMessage = $response->response->Message ?? 'Unknown error';
+            // Throw an exception to let the queue know the job failed and should be retried.
+            throw new Exception('Failed to send email: ' . $errorMessage);
         }
+
+        Log::info('CreateSend: Email sent successfully via Job', [
+            'email' => $this->to,
+            'subject' => $this->subject
+        ]);
     } catch (Exception $e) {
-        Log::error('Exception in SendEmailJob', [
-            'email' => $this->to,
-            'subject' => $this->subject,
-            'error' => $e->getMessage()
-        ]);
-
-        // Optionally release the job back to the queue to retry
-        // $this->release(10); 
+        // Re-throw the exception to allow for retries and proper failure handling.
+        $this->fail($e);
     }
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This suggestion correctly identifies a critical flaw in the new queuing implementation; by not signaling failure, the job would not be retried, defeating a primary benefit of using queues.

</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Add exception handling around dispatch</summary>

___

**In <code>RentalBookingObserver</code>, wrap the <code>SendEmailJob::dispatch</code> call in a <code>try-catch</code> <br>block to handle and log potential dispatching errors.**

[Modules/Booking/app/Observers/RentalBookingObserver.php [31-35]](https://github.com/mitchdesigns-com/Ecral-be/pull/805/files#diff-d8b5186107ca896bf51aa0aa5612ed9e19534285e20d5e55546bdf0f287cda6aR31-R35)

```diff
-SendEmailJob::dispatch(
-    $customer->email,
-    "Rental Booking Creation",
-    $htmlContent
-);
+try {
+    SendEmailJob::dispatch(
+        $customer->email,
+        "Rental Booking Creation",
+        $htmlContent
+    );
+} catch (Exception $e) {
+    Log::error('Exception dispatching SendEmailJob in RentalBookingObserver', [
+        'email' => $customer->email,
+        'error' => $e->getMessage()
+    ]);
+}
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: This suggestion improves the application's robustness by ensuring that a failure to dispatch an email job (e.g., queue connection is down) is logged without crashing the primary booking creation process.

</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Ensure jobs dispatch after database transactions</summary>

___

**To prevent sending notifications for database operations that are later rolled <br>back, jobs should be dispatched only after the parent database transaction is <br>successfully committed. This can be done using <code>afterCommit()</code> or the <br><code>ShouldQueueAfterCommit</code> interface.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/805/files#diff-91839be62c619eb156c6813ac012970d24e597dce135c04c7662221a6a26bb2bR25-R29">Modules/Booking/app/Observers/LimousineBookingObserver.php [25-29]</a>
</summary>



```php
            SendEmailJob::dispatch(
                $customer->email,
                "Limousine Booking Creation",
                $htmlContent
            );
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/805/files#diff-740e773e9e158e5cf63ad110b747f5db5ff245356f7cf7b50c92bd73d835da18R30-R34">Modules/Users/app/Observers/UserObserver.php [30-34]</a>
</summary>



```php
                SendEmailJob::dispatch(
                    $user->email,
                    "Account Creation",
                    $htmlContent
                );
```
</details>




### Solution Walkthrough:



#### Before:
```php
// Modules/Booking/app/Observers/LimousineBookingObserver.php
class LimousineBookingObserver
{
    public function created(LimousineBooking $limousineBooking): void
    {
        // This observer is likely called within a DB transaction
        // that creates the booking.
        
        // The job is dispatched immediately.
        // If the transaction rolls back later, the email is still sent.
        SendEmailJob::dispatch(
            $customer->email,
            "Limousine Booking Creation",
            $htmlContent
        );
    }
}

```



#### After:
```php
// app/Jobs/SendEmailJob.php
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Contracts\Queue\ShouldQueueAfterCommit;

class SendEmailJob implements ShouldQueue, ShouldQueueAfterCommit
{
    // ...
}

// Modules/Booking/app/Observers/LimousineBookingObserver.php
class LimousineBookingObserver
{
    public function created(LimousineBooking $limousineBooking): void
    {
        // By implementing ShouldQueueAfterCommit on the job,
        // Laravel automatically defers dispatch until the transaction commits.
        SendEmailJob::dispatch(...);
    }
}

```




<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: This suggestion prevents a significant bug where notifications could be sent for failed operations, ensuring data consistency and improving the user experience by avoiding confusing or incorrect emails.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=2>General</td>
<td>



<details><summary>Limit job retries and duration</summary>

___

**In <code>SendEmailJob</code>, define the <code>$tries</code> and <code>$timeout</code> properties to control the <br>maximum number of retries and execution time for the job.**

[app/Jobs/SendEmailJob.php [14-16]](https://github.com/mitchdesigns-com/Ecral-be/pull/805/files#diff-74d05b3f3dc9b1bb6eccdf41b2ecc2d2e72ca671e6cc29606a2d51fe5a4265a8R14-R16)

```diff
 class SendEmailJob implements ShouldQueue
 {
     use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;
 
+    public $tries = 3;
+    public $timeout = 120;
+
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=3 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: This is a valuable suggestion for production-readiness, as it prevents failed jobs from being retried indefinitely or getting stuck, which could overload the queue.

</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Remove deprecated queue worker configuration</summary>

___

**Remove the deprecated <code>'worker'</code> option from the RabbitMQ queue configuration in <br><code>config/queue.php</code>.**

[config/queue.php [75-89]](https://github.com/mitchdesigns-com/Ecral-be/pull/805/files#diff-5f5ab803c8219b24e8693a69af3a27602ded739dc3ce1e6cf31ff717c673e52eR75-R89)

```diff
 'rabbitmq' => [
     'driver' => 'rabbitmq',
     'queue' => env('RABBITMQ_QUEUE', 'default'),
     'connection' => PhpAmqpLib\Connection\AMQPLazyConnection::class,
     'hosts' => [
         [
             'host' => env('RABBITMQ_HOST', '127.0.0.1'),
             'port' => env('RABBITMQ_PORT', 5672),
             'user' => env('RABBITMQ_USER', 'guest'),
             'password' => env('RABBITMQ_PASSWORD', 'guest'),
             'vhost' => env('RABBITMQ_VHOST', '/'),
         ],
     ],
-    'worker' => env('RABBITMQ_WORKER', 'default'),
 ],
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=4 -->


<details><summary>Suggestion importance[1-10]: 5</summary>

__

Why: The suggestion correctly points out a deprecated configuration option, and removing it improves code quality and prevents potential future issues.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
