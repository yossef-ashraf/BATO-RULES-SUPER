# mitchdesigns-com/Ecral-be #431 — fix(LimousineBookingService): calculate loyalty points only for fully-paid bookings

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/431
- **اتعمل:** 2025-10-12T13:45:42Z · **آخر تحديث:** 2025-12-09T09:08:01Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-12T13:46:48Z
## PR Code Suggestions ✨

<!-- b65e51a -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Prevent error on missing customer ID</summary>

___

**Add a check to ensure <code>$request['customer_id']</code> exists before using it to <br>calculate loyalty points, preventing a potential fatal error.**

[Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [179-184]](https://github.com/mitchdesigns-com/Ecral-be/pull/431/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R179-R184)

```diff
 // Calculate earned points only if payment is fully paid
 $earnedPoints = 0;
-if (($paymentAndNotes['payment_status'] ?? 'not-paid') === 'fully-paid') {
+if (
+    ($paymentAndNotes['payment_status'] ?? 'not-paid') === 'fully-paid' &&
+    !empty($request['customer_id'])
+) {
     $earnedPoints = $this->handleLoyaltyPoints($request['customer_id'], $total_amount, $this->customerService);
 }
 $bookingData['earned_points'] = $earnedPoints;
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies that accessing `$request['customer_id']` without a check could lead to a fatal "Undefined array key" error, preventing the creation of a booking for users without a customer ID.

</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>

### qodo-code-review[bot] · 2025-11-05T21:21:41Z
## CI Feedback 🧐

A test triggered by this PR failed. Here is an AI-generated analysis of the failure:

<table><tr><td>

**Action:** Laravel (PHP 8.3)</td></tr>
<tr><td>

**Failed stage:** [Install Composer dependencies](https://github.com/mitchdesigns-com/Ecral-be/actions/runs/18444807524/job/54627385451) [❌]

</td></tr>
<tr><td>

**Failure summary:**

The action failed during Composer’s post-autoload-dump hook when running <code>@php artisan </code><br><code>package:discover --ansi</code>. Laravel threw a <code>QueryException</code> originating at <br><code>vendor/laravel/framework/src/Illuminate/Database/Connection.php:824</code> while constructing <br><code>Modules\Setting\Http\Repositories\CurrencyRepository::__construct()</code>, invoked from <br><code>app/Http/Abstract/BaseRepository.php:25</code> via <code>Illuminate\Database\Eloquent\Builder::value()</code>. This <br>indicates application code executed a database query during package discovery without a valid <br>database/connection, causing the artisan command to error and the CI job to exit with code 1.<br>

</td></tr>
<tr><td>

<details><summary>Relevant error logs:</summary>


```yaml
1:  ##[group]Runner Image Provisioner
2:  Hosted Compute Agent
...

710:  - Downloading symfony/polyfill-php84 (v1.33.0)
711:  - Downloading symfony/polyfill-php83 (v1.33.0)
712:  - Downloading symfony/polyfill-intl-normalizer (v1.33.0)
713:  - Downloading symfony/polyfill-intl-idn (v1.33.0)
714:  - Downloading symfony/mime (v7.3.4)
715:  - Downloading psr/container (2.0.2)
716:  - Downloading symfony/service-contracts (v3.6.0)
717:  - Downloading psr/event-dispatcher (1.0.0)
718:  - Downloading symfony/event-dispatcher-contracts (v3.6.0)
719:  - Downloading symfony/event-dispatcher (v7.3.3)
720:  - Downloading psr/log (3.0.2)
721:  - Downloading doctrine/lexer (3.0.1)
722:  - Downloading egulias/email-validator (4.0.4)
723:  - Downloading symfony/mailer (v7.3.4)
724:  - Downloading symfony/http-foundation (v7.3.4)
725:  - Downloading symfony/error-handler (v7.3.4)
726:  - Downloading symfony/http-kernel (v7.3.4)
...

834:  - Installing symfony/polyfill-php84 (v1.33.0): Extracting archive
835:  - Installing symfony/polyfill-php83 (v1.33.0): Extracting archive
836:  - Installing symfony/polyfill-intl-normalizer (v1.33.0): Extracting archive
837:  - Installing symfony/polyfill-intl-idn (v1.33.0): Extracting archive
838:  - Installing symfony/mime (v7.3.4): Extracting archive
839:  - Installing psr/container (2.0.2): Extracting archive
840:  - Installing symfony/service-contracts (v3.6.0): Extracting archive
841:  - Installing psr/event-dispatcher (1.0.0): Extracting archive
842:  - Installing symfony/event-dispatcher-contracts (v3.6.0): Extracting archive
843:  - Installing symfony/event-dispatcher (v7.3.3): Extracting archive
844:  - Installing psr/log (3.0.2): Extracting archive
845:  - Installing doctrine/lexer (3.0.1): Extracting archive
846:  - Installing egulias/email-validator (4.0.4): Extracting archive
847:  - Installing symfony/mailer (v7.3.4): Extracting archive
848:  - Installing symfony/http-foundation (v7.3.4): Extracting archive
849:  - Installing symfony/error-handler (v7.3.4): Extracting archive
850:  - Installing symfony/http-kernel (v7.3.4): Extracting archive
...

949:  at vendor/laravel/framework/src/Illuminate/Database/Connection.php:824
950:  820▕                     $this->getName(), $query, $this->prepareBindings($bindings), $e
951:  821▕                 );
952:  8***▕             }
953:  823▕ 
954:  ➜ 824▕             throw new QueryException(
955:  825▕                 $this->getName(), $query, $this->prepareBindings($bindings), $e
956:  826▕             );
957:  827▕         }
958:  828▕     }
959:  1   [internal]:0
960:  Modules\Setting\Http\Repositories\CurrencyRepository::__construct()
961:  [2m+13 vendor frames [***m
962:  15  app/Http/Abstract/BaseRepository.php:25
963:  Illuminate\Database\Eloquent\Builder::value()
964:  Script @php artisan package:discover --ansi handling the post-autoload-dump event returned with error code 1
965:  ##[error]Process completed with exit code 1.
966:  Post job cleanup.

```
</details></td></tr></table>
