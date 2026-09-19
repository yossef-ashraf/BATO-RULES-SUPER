# mitchdesigns-com/orderbase-core #1395 — feat(reports): add revenue analytics table and reorganize widgets

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/1395
- **اتعمل:** 2025-09-09T07:55:30Z · **آخر تحديث:** 2025-09-09T08:25:04Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-09-09T07:56:05Z
## PR Reviewer Guide 🔍

Here are some key observations to aid the review process:

<table>
<tr><td>⏱️&nbsp;<strong>Estimated effort to review</strong>: 3 🔵🔵🔵⚪⚪</td></tr>
<tr><td>🧪&nbsp;<strong>No relevant tests</strong></td></tr>
<tr><td>🔒&nbsp;<strong>No security concerns identified</strong></td></tr>
<tr><td>⚡&nbsp;<strong>Recommended focus areas for review</strong><br><br>

<details><summary><a href='https://github.com/mitchdesigns-com/Titan-new/pull/1395/files#diff-5c346bd74e736f886b310f79ab8c627f08966129456cd5a2c985136b7c62b1a2R33-R36'><strong>Permission Check</strong></a>

The new canAccess implementation uses hasPermissionTo and assumes an authenticated user; ensure this aligns with your auth/permissions stack and that unauthenticated access returns false without side effects across all contexts (e.g., console, queues).
</summary>

```php
public static function canAccess(): bool
{
    return Auth::check() && Auth::user()->hasPermissionTo('view reports');
}
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Titan-new/pull/1395/files#diff-af0fdeb199c1ff9a4c685b38f2567f87f328f2a6ccd80da4a569e17e784b6451R160-R181'><strong>SQL Portability</strong></a>

Using DATE() and DATE_FORMAT() in joins may be inefficient and database-specific; consider range predicates on indexed columns to avoid function calls on the left side for better performance and portability.
</summary>

```php
->fromSub($periodsQuery, 'p')
->leftJoin('orders', function($join) {
    $join->on(DB::raw('DATE(orders.created_at)'), '=', 'p.period');
})
->select([
    'p.period',
    'p.date_label',
    DB::raw('COUNT(DISTINCT orders.id) as total_orders'),
    DB::raw('COUNT(DISTINCT orders.user_id) as unique_users'),
    DB::raw('COALESCE(SUM(orders.total_amount), 0) as total_amount'),
    DB::raw('COALESCE(ROUND(AVG(NULLIF(orders.total_amount, 0)), 2), 0) as avg_order_amount'),
    DB::raw('MAX(orders.total_amount) as highest_order_amount'),
    DB::raw('MIN(CASE WHEN orders.total_amount > 0 THEN orders.total_amount END) as lowest_order_amount'),
    DB::raw('CASE 
        WHEN COUNT(DISTINCT orders.user_id) > 0 
        THEN COALESCE(SUM(orders.total_amount) / COUNT(DISTINCT orders.user_id), 0)
        ELSE 0 
    END as avg_revenue_per_customer'),
    DB::raw('COUNT(CASE WHEN orders.status = "completed" THEN 1 END) as completed_orders'),
    DB::raw('COUNT(CASE WHEN orders.status = "refunded" THEN 1 END) as refunded_orders'),
    DB::raw('COUNT(CASE WHEN orders.status = "cancelled" THEN 1 END) as cancelled_orders'),
    DB::raw('COUNT(CASE WHEN orders.status = "processing" THEN 1 END) as processing_orders'),
```

</details>

<details><summary><a href='https://github.com/mitchdesigns-com/Titan-new/pull/1395/files#diff-e6a427c30942d0170d81cb7c7a18a64501f3b8045fad3e9e21c23e36a280b8f4R324-R355'><strong>Tooltip Config</strong></a>

The tooltip config is now provided via RawJs; confirm Chart.js expects an object under plugins.tooltip and that the filter callback receives the expected signature for your Filament/Chart.js version.
</summary>

```php
protected function getOptions(): array
{
    return [
        'plugins' => [
            'title' => [
                'display' => true,
                'text' => 'Orders Analysis' . ($this->compareEnabled ? ' with Comparison' : ''),
            ],
            'legend' => [
                'display' => true,
                'position' => 'top',
            ],
            'tooltip' => RawJs::make('({
                mode: "index",
                intersect: false,
                filter: function(tooltipItem) {
                    return tooltipItem.dataset && tooltipItem.dataset.label !== "Orders Trend";
                }
            })'),
        ],
        'scales' => [
            'x' => [
                'stacked' => false,
                'grid' => ['display' => true],
            ],
            'y' => [
                'stacked' => false,
                'grid' => ['display' => true],
                'beginAtZero' => true,
            ],
        ],
    ];
```

</details>

</td></tr>
</table>

### qodo-code-review[bot] · 2025-09-09T07:58:44Z
## PR Code Suggestions ✨

<!-- 8e9ee01 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Add missing processing_orders column<!-- not_implemented --></summary>

___

**The processing_orders column is missing from the weekly report query. This <br>inconsistency could cause table display issues when switching between period <br>types.**

[app/Filament/Widgets/RevenueAnalyticsTable.php [226-249]](https://github.com/mitchdesigns-com/Titan-new/pull/1395/files#diff-af0fdeb199c1ff9a4c685b38f2567f87f328f2a6ccd80da4a569e17e784b6451R226-R249)

```diff
+DB::raw('COUNT(CASE WHEN orders.status = "processing" THEN 1 END) as processing_orders'),
 
-
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies that the `processing_orders` column is missing from the `generateWeeklyReport` query, which would cause an error since the table definition expects it.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Standardize permission checks</summary>

___

**RevenuePage switched to Auth::user()->hasPermissionTo('view reports') while <br>other pages use can('view reports'), causing inconsistent access control and <br>potential runtime exceptions if the permission is missing or guard mismatches. <br>Align all pages to a single approach (prefer can(...) or a centralized <br>policy/gate) to ensure consistent behavior and avoid unexpected 500s.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Titan-new/pull/1395/files#diff-5c346bd74e736f886b310f79ab8c627f08966129456cd5a2c985136b7c62b1a2R35-R35">app/Filament/Pages/RevenuePage.php [35]</a>
</summary>



```php
        return Auth::check() && Auth::user()->hasPermissionTo('view reports');
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In app/Filament/Pages/RevenuePage.php
class RevenuePage extends Page
{
    public static function canAccess(): bool
    {
        return Auth::check() && Auth::user()->hasPermissionTo('view reports');
    }
    // ...
}

// In other pages like app/Filament/Pages/OrderPage.php
class OrderPage extends Page
{
    public static function canAccess(): bool
    {
        return Auth::user()->can('view reports');
    }
    // ...
}

```



#### After:
```php
// In app/Filament/Pages/RevenuePage.php
class RevenuePage extends Page
{
    public static function canAccess(): bool
    {
        // Standardized to use Laravel's `can` method
        return Auth::user()->can('view reports');
    }
    // ...
}

// In other pages like app/Filament/Pages/OrderPage.php
class OrderPage extends Page
{
    public static function canAccess(): bool
    {
        return Auth::user()->can('view reports');
    }
    // ...
}

```




<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly identifies an authorization logic inconsistency introduced in `RevenuePage.php`, which is a valid design concern that could lead to future maintenance issues and subtle bugs.

</details></details></td><td align=center>Low

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Simplify authentication and permission check</summary>

___

**The permission check is redundant since <code>Auth::user()</code> already implies <br><code>Auth::check()</code>. If the user is not authenticated, <code>Auth::user()</code> returns null and <br>calling methods on it would throw an error.**

[app/Filament/Pages/RevenuePage.php [35]](https://github.com/mitchdesigns-com/Titan-new/pull/1395/files#diff-5c346bd74e736f886b310f79ab8c627f08966129456cd5a2c985136b7c62b1a2R35-R35)

```diff
-return Auth::check() && Auth::user()->hasPermissionTo('view reports');
+return Auth::user()?->hasPermissionTo('view reports') ?? false;
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 5</summary>

__

Why: The suggestion correctly proposes using the null-safe operator to simplify the authentication check, making the code more concise and robust against potential errors if the user is not authenticated.


</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
