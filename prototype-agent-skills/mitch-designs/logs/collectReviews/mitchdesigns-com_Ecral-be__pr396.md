# mitchdesigns-com/Ecral-be #396 — feat(payment): enhance transaction management with search, stats and relations

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/396
- **اتعمل:** 2025-10-05T13:39:53Z · **آخر تحديث:** 2025-10-06T15:05:06Z
- **الكومنتات:** 1 ملخّص مراجعة، 5 على الكود، 2 في المحادثة
- **المراجعين:** nadermohamed1998, qodo-code-review[bot]

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2025-10-05T15:23:53Z

## كومنتات على الكود

### `Modules/Payment/app/Http/Controllers/Admin/PaymentMethodTransactionController.php`:30 — nadermohamed1998 · 2025-10-05T15:18:12Z
```diff
@@ -2,28 +2,42 @@
 
 namespace Modules\Payment\Http\Controllers\Admin;
 
-use Illuminate\Http\Request;
-use Illuminate\Http\Response;
 use App\Http\Controllers\Controller;
 use Dedoc\Scramble\Attributes\QueryParameter;
+use Modules\Payment\Transformers\PaymentTransactionListResource;
+use Modules\Payment\Transformers\PaymentMethodTransactionResource;
 use Modules\Payment\Http\Services\Admin\PaymentMethodTransactionService;
 use Modules\Payment\Http\Requests\PaymentMethodTransaction\Admin\PaymentMethodTransactionCreateRequest;
-use Modules\Payment\Http\Requests\PaymentMethodTransaction\Admin\PaymentMethodTransactionUpdateRequest;
-use Modules\Payment\Transformers\PaymentMethodTransactionResource;
+use Modules\Payment\Http\Requests\PaymentMethodTransaction\Admin\PaymentMethodTransactionSearchRequest;
 
 class PaymentMethodTransactionController extends Controller
 {
-    public function __construct(protected PaymentMethodTransactionService $PaymentMethodTransactionService){}
-
-    #[QueryParameter('conditions', description: 'Filter conditions for the query', type: 'array', default: [], example: ['country_id' => 1])]
-    #[QueryParameter('sort', description: 'Field to sort by', type: 'string', default: 'id', example: 'ASC')]
-    #[QueryParameter('limit', description: 'Number of items per page', type: 'integer', default: 10, example: 10)]
+    public function __construct(protected PaymentMethodTransactionService $PaymentMethodTransactionService) {}
+
+    /**
+     * Get all payment transactions with advanced search and filtering
+     */
+    #[QueryParameter('search', description: 'Search in transaction ID, session ID, auth transaction ID, or gateway code', type: 'string', example: 'TXN123')]
+    #[QueryParameter('payment_method_id', description: 'Filter by payment method ID', type: 'integer', example: 1)]
+    #[QueryParameter('payment_status', description: 'Filter by payment status', type: 'string', example: 'success')]
+    #[QueryParameter('booking_type', description: 'Filter by booking type', type: 'string', example: 'rental')]
+    #[QueryParameter('booking_id', description: 'Filter by booking ID', type: 'integer', example: 123)]
+    #[QueryParameter('min_amount', description: 'Minimum amount filter', type: 'number', example: 100)]
+    #[QueryParameter('max_amount', description: 'Maximum amount filter', type: 'number', example: 1000)]
+    #[QueryParameter('start_date', description: 'Start date filter (YYYY-MM-DD)', type: 'string', example: '2024-01-01')]
+    #[QueryParameter('end_date', description: 'End date filter (YYYY-MM-DD)', type: 'string', example: '2024-12-31')]
+    #[QueryParameter('sort', description: 'Sort field (id, payment_method_id, booking_id, paid_amount, payment_status, created_at) or predefined (amount_asc, amount_desc, date_asc, date_desc)', type: 'string', default: 'created_at', example: 'created_at')]
+    #[QueryParameter('direction', description: 'Sort direction (asc, desc)', type: 'string', default: 'desc', example: 'desc')]
```
**nadermohamed1998:** What is this key for ?
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/396#discussion_r2404530898</sub>

### `Modules/Payment/app/Http/Requests/PaymentMethodTransaction/Admin/PaymentMethodTransactionSearchRequest.php`:18 — nadermohamed1998 · 2025-10-05T15:19:27Z
```diff
@@ -0,0 +1,48 @@
+<?php
+
+namespace Modules\Payment\Http\Requests\PaymentMethodTransaction\Admin;
+
+use Illuminate\Foundation\Http\FormRequest;
+
+class PaymentMethodTransactionSearchRequest extends FormRequest
+{
+    public function authorize()
+    {
+        return true;
+    }
+
+    public function rules()
+    {
+        return [
+            'search' => 'nullable|string|max:255',
+            'payment_method_id' => 'nullable|integer|exists:payment_methods,id',
```
**nadermohamed1998:** wrong type for receiving the payment_method_id in the filter! can you check the dashboard please
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/396#discussion_r2404531473</sub>

### `Modules/Payment/app/Http/Requests/PaymentMethodTransaction/Admin/PaymentMethodTransactionSearchRequest.php`:1 — nadermohamed1998 · 2025-10-05T15:20:02Z
**nadermohamed1998:** Why all of these keys, the front-end dev only needs 2 key !
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/396#discussion_r2404531709</sub>

### `Modules/Payment/app/Http/Services/Admin/PaymentMethodTransactionService.php`:95 — nadermohamed1998 · 2025-10-05T15:21:56Z
```diff
@@ -29,15 +30,98 @@ public function pagination($request)
             'current_page' => $data->currentPage(),
             'total_pages' => $data->lastPage(),
         ];
-
+            $stats = $this->paymentMethodTransactionRepository->getTransactionStats();
         return [
             'data' => $data->items(),
+            'stats'=> $stats,
             'pagination' => $pagination,
             'error' => false,
-            'message' => __('Payment::transaction.paymentMethodTransaction.success')
+            'message' => __('Payment::transaction.paymentMethodTransaction.success'),
         ];
     }
 
+    private function buildSearchConditions($request)
+    {
+        $conditions = $request->get('conditions', []);
+        if ($search = $request->get('search')) {
+            $conditions['or'] = [
+                ['session_id', 'LIKE', '%'.$search.'%'],
+                ['auth_transaction_id', 'LIKE', '%'.$search.'%'],
+                ['pat_transaction_id', 'LIKE', '%'.$search.'%'],
+                ['gateway_code', 'LIKE', '%'.$search.'%'],
+            ];
+        }
+        if ($paymentMethodId = $request->get('payment_method_id')) {
+            $conditions['payment_method_id'] = $paymentMethodId;
+        }
+        if ($paymentStatus = $request->get('payment_status')) {
+            $conditions['payment_status'] = $paymentStatus;
+        }
+        if ($bookingType = $request->get('booking_type')) {
+            $conditions['booking_type'] = $bookingType;
+        }
+        if ($bookingId = $request->get('booking_id')) {
+            $conditions['booking_id'] = $bookingId;
+        }
+        if ($minAmount = $request->get('min_amount')) {
+            $conditions['paid_amount'] = ['>=', $minAmount];
+        }
+        if ($maxAmount = $request->get('max_amount')) {
+            if (isset($conditions['paid_amount'])) {
+                $conditions['between']['paid_amount'] = [$minAmount ?? 0, $maxAmount];
+                unset($conditions['paid_amount']);
+            } else {
+                $conditions['paid_amount'] = ['<=', $maxAmount];
+            }
+        }
+        if ($startDate = $request->get('start_date')) {
+            $conditions['created_at'] = ['>=', $startDate.' 00:00:00'];
+        }
+        if ($endDate = $request->get('end_date')) {
+            if (isset($conditions['created_at'])) {
+                $conditions['between']['created_at'] = [
+                    $startDate.' 00:00:00',
+                    $endDate.' 23:59:59',
+                ];
+                unset($conditions['created_at']);
+            } else {
+                $conditions['created_at'] = ['<=', $endDate.' 23:59:59'];
+            }
+        }
+
+        return $conditions;
+    }
+
+    private function buildSortConditions($request)
```
**nadermohamed1998:** No need for the sorting
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/396#discussion_r2404532622</sub>

### `Modules/Payment/app/Transformers/PaymentTransactionListResource.php`:1 — nadermohamed1998 · 2025-10-05T15:23:47Z
**nadermohamed1998:** Missing data in the response, click on the Transaction ID column 

<img width="1920" height="1080" alt="Screenshot 2025-10-05 at 6 23 04 PM" src="https://github.com/user-attachments/assets/a00fe6f0-bce9-445b-8056-c1a513819f2c" />
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/396#discussion_r2404533405</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-05T13:40:26Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/31529f7711495818afb55f041bc571879d3ab59b -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=2>⚪</td>
<td><details><summary><strong>Hardcoded currency
</strong></summary><br>

<b>Description:</b> Hardcoded currency 'EGP' in getTransactionStats() may leak incorrect financial reporting <br>across regions and could be manipulated if assumed authoritative; currency should be <br>derived from configuration or data.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/396/files#diff-a49f780177fa8084e12b8a410b8609999c3eeccd20aacc362d03e32b196d06e2R41-R52'>PaymentMethodTransactionRepository.php [41-52]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
public function getTransactionStats()
{
    $totalTransactions = $this->Model->count();
    $totalRevenue = $this->Model->where('payment_status', 'success')->sum('paid_amount');
    $pendingPayments = $this->Model->where('payment_status', 'pending')->count();

    return [
        'total_transactions' => $totalTransactions,
        'total_revenue' => $totalRevenue,
        'pending_payments' => $pendingPayments,
        'currency' => 'EGP', // You can make this dynamic based on your needs
    ];
```

</details></details></td></tr>
<tr><td><details><summary><strong>Insecure amount formatting
</strong></summary><br>

<b>Description:</b> Formatting monetary amounts via simple concatenation and number_format without <br>locale/currency validation can misrepresent values and enable injection of unexpected <br>currency codes from model data.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/396/files#diff-40f61b9bec62908a733ee440bd6dc13ffd96bc34f76a9fadc1b3f85d88c4258eR24-R31'>PaymentMethodTransactionResource.php [24-31]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
'original_amount' => $this->original_amount,
'paid_amount' => $this->paid_amount,
'remaining_amount' => $this->remaining_amount,
'currency' => $this->currency ?? 'EGP',
'formatted_amount' => $this->currency.' '.number_format($this->paid_amount, 2),
'session_id' => $this->session_id,
'auth_transaction_id' => $this->auth_transaction_id,
'pat_transaction_id' => $this->pat_transaction_id,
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

- [ ] Update <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
<details><summary>Compliance status legend</summary>
🟢 - Fully Compliant<br>
🟡 - Partial Compliant<br>
🔴 - Not Compliant<br>
⚪ - Requires Further Human Verification<br>
🏷️ - Compliance label<br>
</details>

### qodo-code-review[bot] · 2025-10-05T13:41:40Z
## PR Code Suggestions ✨

<!-- 31529f7 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=2>High-level</td>
<td>



<details><summary>Transaction statistics ignore search filters</summary>

___

**The transaction statistics are calculated globally and do not reflect the <br>applied search filters, leading to inaccurate and misleading results for the <br>user. The statistics calculation should be integrated with the filtered data <br>query.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/396/files#diff-2a0bb97de07a05e948842505ba6626866b43129dc4cacfdbddb4800bff396a2eR24-R33">Modules/Payment/app/Http/Services/Admin/PaymentMethodTransactionService.php [24-33]</a>
</summary>



```php
        $data = $this->paymentMethodTransactionRepository->getAllPaymentMethodTransactionsWithCond($conditions, $with, $limit, $page, $skip, $sort);

        $pagination = [
            'total' => $data->total(),
            'count' => $data->count(),
            'per_page' => $data->perPage(),
            'current_page' => $data->currentPage(),
            'total_pages' => $data->lastPage(),
        ];
            $stats = $this->paymentMethodTransactionRepository->getTransactionStats();
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/396/files#diff-a49f780177fa8084e12b8a410b8609999c3eeccd20aacc362d03e32b196d06e2R41-R53">Modules/Payment/app/Http/Repositories/PaymentMethodTransactionRepository.php [41-53]</a>
</summary>



```php
    public function getTransactionStats()
    {
        $totalTransactions = $this->Model->count();
        $totalRevenue = $this->Model->where('payment_status', 'success')->sum('paid_amount');
        $pendingPayments = $this->Model->where('payment_status', 'pending')->count();

        return [
            'total_transactions' => $totalTransactions,
            'total_revenue' => $totalRevenue,
            'pending_payments' => $pendingPayments,

 ... (clipped 3 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In PaymentMethodTransactionService
function pagination(request) {
    // 1. Build conditions from request filters
    conditions = this.buildSearchConditions(request);

    // 2. Get paginated data using the filters
    data = repository.getAllPaymentMethodTransactionsWithCond(conditions, ...);

    // 3. Get stats, but without passing any filters
    stats = repository.getTransactionStats(); // This queries the whole table

    return response with data and stats;
}

```



#### After:
```php
// In PaymentMethodTransactionService
function pagination(request) {
    // 1. Build conditions from request filters
    conditions = this.buildSearchConditions(request);

    // 2. Get both data and stats using the same filters
    result = repository.getFilteredTransactionsAndStats(conditions, ...);

    return response with result.data and result.stats;
}

// In PaymentMethodTransactionRepository
function getFilteredTransactionsAndStats(conditions, ...) {
    query = buildQueryWithConditions(conditions);

    // Calculate stats on the filtered query *before* pagination
    stats = calculateStatsFromQuery(query.clone());

    // Apply pagination and get data
    data = query.paginate(...);

    return { data, stats };
}

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This suggestion correctly identifies a significant functional bug where the new statistics feature provides misleading data by not respecting user-applied filters, making it a critical issue to fix.


</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Default eager loading causes performance issues</summary>

___

**The <code>paymentMethod</code> relation is being eager-loaded by default in the model, which <br>can hurt performance. This should be removed, as the relation is already being <br>loaded explicitly in the repository where it is needed.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/396/files#diff-3e6f6ea5e3e440634eb0b403358a296364c3174050fcb5c0061d584829fd668aR30-R30">Modules/Payment/app/Models/PaymentMethodTransaction.php [30]</a>
</summary>



```php
    protected $with = ['paymentMethod'];
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/396/files#diff-a49f780177fa8084e12b8a410b8609999c3eeccd20aacc362d03e32b196d06e2R12-R12">Modules/Payment/app/Http/Repositories/PaymentMethodTransactionRepository.php [12]</a>
</summary>



```php
    protected const DEFAULT_RELATIONS = ['paymentMethod', 'booking'];
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In PaymentMethodTransaction Model
class PaymentMethodTransaction extends Model
{
    // Forces 'paymentMethod' to be loaded for EVERY query on this model
    protected $with = ['paymentMethod'];

    // ...
}

// In PaymentMethodTransactionRepository
class PaymentMethodTransactionRepository extends BaseRepository
{
    // Also explicitly loads 'paymentMethod' for list views
    protected const DEFAULT_RELATIONS = ['paymentMethod', 'booking'];
    // ...
}

```



#### After:
```php
// In PaymentMethodTransaction Model
class PaymentMethodTransaction extends Model
{
    // Remove default eager loading to avoid loading it everywhere
    // protected $with = ['paymentMethod'];

    // ...
}

// In PaymentMethodTransactionRepository
class PaymentMethodTransactionRepository extends BaseRepository
{
    // Rely on explicit eager loading only where needed
    protected const DEFAULT_RELATIONS = ['paymentMethod', 'booking'];
    // ...
}

```




<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly points out a performance concern and a violation of best practices by using global eager loading, which is redundant given the explicit loading in the repository.


</details></details></td><td align=center>Low

</td></tr><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Fix undefined variable in search logic<!-- not_implemented --></summary>

___

**Fix a potential undefined variable error by fetching <code>min_amount</code> from the request <br>inside the <code>max_amount</code> check. This ensures <code>$minAmount</code> is always defined when <br>constructing a 'between' query condition.**

[Modules/Payment/app/Http/Services/Admin/PaymentMethodTransactionService.php [69-76]](https://github.com/mitchdesigns-com/Ecral-be/pull/396/files#diff-2a0bb97de07a05e948842505ba6626866b43129dc4cacfdbddb4800bff396a2eR69-R76)

```diff
 if ($maxAmount = $request->get('max_amount')) {
+    $minAmount = $request->get('min_amount');
     if (isset($conditions['paid_amount'])) {
-        $conditions['between']['paid_amount'] = [$minAmount ?? 0, $maxAmount];
+        $conditions['between']['paid_amount'] = [$minAmount, $maxAmount];
         unset($conditions['paid_amount']);
     } else {
         $conditions['paid_amount'] = ['<=', $maxAmount];
     }
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a potential `Undefined variable` error for `$minAmount` if `max_amount` is provided in a request without `min_amount`, which would cause a runtime failure.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=2>General</td>
<td>



<details><summary>Optimize stats query for better performance<!-- not_implemented --></summary>

___

**Optimize the <code>getTransactionStats</code> method by replacing three separate database <br>queries with a single, more efficient query using conditional aggregation with <br><code>selectRaw</code>.**

[Modules/Payment/app/Http/Repositories/PaymentMethodTransactionRepository.php [41-53]](https://github.com/mitchdesigns-com/Ecral-be/pull/396/files#diff-a49f780177fa8084e12b8a410b8609999c3eeccd20aacc362d03e32b196d06e2R41-R53)

```diff
 public function getTransactionStats()
 {
-    $totalTransactions = $this->Model->count();
-    $totalRevenue = $this->Model->where('payment_status', 'success')->sum('paid_amount');
-    $pendingPayments = $this->Model->where('payment_status', 'pending')->count();
+    $stats = $this->Model->selectRaw("
+            COUNT(*) as total_transactions,
+            SUM(CASE WHEN payment_status = 'success' THEN paid_amount ELSE 0 END) as total_revenue,
+            SUM(CASE WHEN payment_status = 'pending' THEN 1 ELSE 0 END) as pending_payments
+        ")->first();
 
     return [
-        'total_transactions' => $totalTransactions,
-        'total_revenue' => $totalRevenue,
-        'pending_payments' => $pendingPayments,
+        'total_transactions' => (int) $stats->total_transactions,
+        'total_revenue' => (float) $stats->total_revenue,
+        'pending_payments' => (int) $stats->pending_payments,
         'currency' => 'EGP', // You can make this dynamic based on your needs
     ];
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=3 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion offers a valid performance optimization by consolidating three database queries into a single, more efficient query using `selectRaw`, which is a good practice for database-heavy operations.


</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Prevent potential N+1 query problem<!-- not_implemented --></summary>

___

**Prevent a potential N+1 query issue in the <code>getCustomerInfo</code> method by adding a <br><code>relationLoaded('customer')</code> check before accessing the <code>customer</code> relationship on <br>the <code>booking</code> object.**

[Modules/Payment/app/Transformers/PaymentMethodTransactionResource.php [37-62]](https://github.com/mitchdesigns-com/Ecral-be/pull/396/files#diff-40f61b9bec62908a733ee440bd6dc13ffd96bc34f76a9fadc1b3f85d88c4258eR37-R62)

```diff
 private function getCustomerInfo()
 {
     if ($this->relationLoaded('booking') && $this->booking) {
         // Assuming booking has customer relationship
-        if (method_exists($this->booking, 'customer') && $this->booking->customer) {
+        if (method_exists($this->booking, 'customer') && $this->booking->relationLoaded('customer') && $this->booking->customer) {
             return [
                 'id' => $this->booking->customer->id,
                 'name' => $this->booking->customer->name ?? 'N/A',
                 'email' => $this->booking->customer->email ?? 'N/A',
             ];
         }
 
         // Fallback to booking user info if available
         if (isset($this->booking->user_name)) {
             return [
                 'name' => $this->booking->user_name,
                 'email' => $this->booking->user_email ?? 'N/A',
             ];
         }
     }
 
     return [
         'name' => 'N/A',
-        'email' => 'N/A',
+        'email' => 'NA',
     ];
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=4 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies a potential N+1 query problem and proposes using `relationLoaded('customer')` to prevent it, which is a valid and important performance optimization for Eloquent transformers.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
