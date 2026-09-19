# mitchdesigns-com/exception #175 — Feat/branch admin dashboard (with STG)

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/exception/pull/175
- **اتعمل:** 2026-01-10T14:18:04Z · **آخر تحديث:** 2026-01-11T09:39:45Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-10T14:18:54Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/exception/commit/d1989928444b0b91307f481e303974106ffd73af -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=4>🔴</td>
<td><details><summary><strong>Unauthenticated AJAX actions
</strong></summary><br>

<b>Description:</b> Multiple sensitive AJAX handlers are exposed to unauthenticated users via <code>wp_ajax_nopriv_*</code> <br>and lack nonce/capability checks, enabling anyone to log in brute-force <br>(<code>MD_custom_dashboard_login</code>), switch branch context (<code>MD_view_branch_details</code>), destroy <br>sessions (<code>MD_destroy_session</code>), and modify product branch exclusion metadata <br>(<code>MD_change_product_status</code>).<br> <strong><a href='https://github.com/mitchdesigns-com/exception/pull/175/files#diff-71885e1099b11ee3628f7a98a2eeb464651f0c88f2b47f8026d02d35dfe536b6R195-R464'>dashboard-functions.php [195-464]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
add_action('wp_ajax_MD_custom_dashboard_login', 'MD_custom_dashboard_login');
add_action('wp_ajax_nopriv_MD_custom_dashboard_login', 'MD_custom_dashboard_login');
function MD_custom_dashboard_login()
{

    $branches = get_all_branches();
    $credentials_array = [];
    foreach ($branches as $one_branch) {
        $data = [
            'branch_id' => $one_branch->branch_id,
            "password" => $one_branch->branch_password,
            'user_state' => "notmaster"
        ];

        $credentials_array[$one_branch->branch_username] = $data;
    }

    $data = [
        'branch_id' => 0,
        'password' => 'sHgLvFqMmY00',
        'user_state' => "master"


 ... (clipped 249 lines)
```

</details></details></td></tr>
<tr><td><details><summary><strong>Hardcoded admin secret
</strong></summary><br>

<b>Description:</b> A hardcoded master admin password (<code>sHgLvFqMmY00</code>) is embedded in code, which is a <br>credential disclosure risk if the repository, deployments, logs, or error output are ever <br>exposed.<br> <strong><a href='https://github.com/mitchdesigns-com/exception/pull/175/files#diff-71885e1099b11ee3628f7a98a2eeb464651f0c88f2b47f8026d02d35dfe536b6R212-R219'>dashboard-functions.php [212-219]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$data = [
    'branch_id' => 0,
    'password' => 'sHgLvFqMmY00',
    'user_state' => "master"
];

$credentials_array['exception_master_admin'] = $data;
// $credentials_array = array(
```

</details></details></td></tr>
<tr><td><details><summary><strong>Missing route authorization
</strong></summary><br>

<b>Description:</b> The router directly includes dashboard endpoints (including <code>birthday.php</code>) for any request <br>under <code>/dashboard/</code> without enforcing authentication/authorization, allowing unauthenticated <br>triggering of privileged actions like sending birthday SMS batches if the file is <br>routable.<br> <strong><a href='https://github.com/mitchdesigns-com/exception/pull/175/files#diff-3045d790200c775be308e0ef083de437ab10614770740c4fd0d79cb24cd77fbaR1-R39'>router.php [1-39]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
<?php
add_action('init', 'MD_dashboard_router');
function MD_dashboard_router()
{
    global $theme_settings; // Fix: Expose theme settings to included files

    // Only trigger if request is for dashboard
    if (strpos($_SERVER['REQUEST_URI'], '/dashboard/') === false) {
        return;
    }

    $request_path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

    // Normalize path to get the filename segment
    // /dashboard/login-branch -> login-branch
    $segment = basename($request_path);

    // If empty (just /dashboard/), default to branch
    if ($segment == 'dashboard' || empty($segment)) {
        $segment = 'branch';
    }


 ... (clipped 18 lines)
```

</details></details></td></tr>
<tr><td><details><summary><strong>Unprotected admin script
</strong></summary><br>

<b>Description:</b> A maintenance script under a web-accessible path loads WordPress and updates product <br>metadata for all products without any access control, so an attacker who can reach the <br>file can trigger bulk updates and data corruption.<br> <strong><a href='https://github.com/mitchdesigns-com/exception/pull/175/files#diff-7cb9b97388f3b4779100c78fb46cb599257388a5705044cfb8f0a8d78c003aa3R1-R23'>fix-branches-product.php [1-23]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
<?php
require_once("../../wp-load.php");


$args = array('limit' => -1);
$products = wc_get_products($args);


foreach ($products as $product) {
    echo 'معرف المنتج: ' . $product->get_id() . '<br>';
    $excluded_branches = get_post_meta($product->get_id(), '_branches', true);
    $branches = get_post_meta($product->get_id(), '_branches_ids', true);
    if (is_array($excluded_branches)) {
        $array = implode(',', $excluded_branches);
        echo 'الفروع المستثناة تم تحديثها: ' . $branches ?? '' . '<br> <br>';
        update_post_meta($product->get_id(), '_branches_ids', (','.$array.','));
        echo 'الفروع المستثناة تم تحديثها: ' . (','.$array.',') . '<br>';
    } else {
        echo 'لا توجد فروع مستثناة أو الفروع ليست مصفوفة<br>';
    }
    echo '<br>';


 ... (clipped 2 lines)
```

</details></details></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details><summary><strong>SQL injection risk
</strong></summary><br>

<b>Description:</b> SQL is built with direct interpolation (<code>WHERE branch_id = {$branch_id}</code>) where <code>branch_id</code> <br>originates from session data that can be set by the unauthenticated <code>MD_view_branch_details</code> <br>endpoint, creating a realistic SQL injection path unless <code>branch_id</code> is strictly <br>cast/validated and the query is parameterized.<br> <strong><a href='https://github.com/mitchdesigns-com/exception/pull/175/files#diff-60cb2e41461f7c954873b6a35f771c04b6764a7bf910621188156194d3b4ff22R2-R6'>specific-branch.php [2-6]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
global $wpdb;
$session_info = explode('-', $_SESSION['admin_dashboard']);
$branch_id = $session_info[2];
$matched_branch = $wpdb->get_row("SELECT * FROM pwa_branches WHERE branch_id = {$branch_id}");
?>
```

</details></details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary>🎫 <strong>No ticket provided </strong></summary>


- [ ] Create ticket/issue <!-- /create_ticket --create_ticket=true -->

</details></td></tr>
<tr><td colspan='2'><strong>Codebase Duplication Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>Codebase context is not defined </strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/core-abilities/rag_context_enrichment/'>guide</a> to enable codebase context checks.

</details></td></tr>
<tr><td colspan='2'><strong>Custom Compliance</strong></td></tr>
<tr><td rowspan=6>🔴</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/175/files#diff-71885e1099b11ee3628f7a98a2eeb464651f0c88f2b47f8026d02d35dfe536b6R197-R463'><strong>Missing audit logs</strong></a>: Critical admin actions (login, session switching, and product availability changes) are <br>performed without any audit logging capturing actor, timestamp, action, and outcome.<br>
<details open><summary>Referred Code</summary>

```php
function MD_custom_dashboard_login()
{

    $branches = get_all_branches();
    $credentials_array = [];
    foreach ($branches as $one_branch) {
        $data = [
            'branch_id' => $one_branch->branch_id,
            "password" => $one_branch->branch_password,
            'user_state' => "notmaster"
        ];

        $credentials_array[$one_branch->branch_username] = $data;
    }

    $data = [
        'branch_id' => 0,
        'password' => 'sHgLvFqMmY00',
        'user_state' => "master"
    ];



 ... (clipped 246 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Meaningful Naming and Self-Documenting Code</strong></summary><br>

**Objective:** Ensure all identifiers clearly express their purpose and intent, making code <br>self-documenting<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/175/files#diff-8cf3a4920316bdab4d3a94032637df4bf6c2a0f528976c3675342921491984a7R1-R6'><strong>Unclear misspelled names</strong></a>: The new identifier <code>full_quries</code> is misspelled and reduces clarity/self-documentation for <br>query-string handling.<br>
<details open><summary>Referred Code</summary>

```javascript
var full_quries = window.location.search;
var all_params = new URLSearchParams(full_quries);

// Use clean URLs without .php
var dashboardBase = 'branch';

```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/175/files#diff-71885e1099b11ee3628f7a98a2eeb464651f0c88f2b47f8026d02d35dfe536b6R390-R463'><strong>Missing input checks</strong></a>: Multiple AJAX handlers use raw <code>$_POST</code> values and assume expected data shapes (e.g., <br><code>_branches</code> always an array) without validation or guarded error responses, risking <br>warnings/failures and inconsistent state.<br>
<details open><summary>Referred Code</summary>

```php
function MD_view_branch_details()
{

    $branch_id = $_POST['branch_id'];
    session_start();
    $session_info = explode('-', $_SESSION['admin_dashboard']);
    $Session_data = $session_info[0] . '-' . $session_info[1] . '-' . $branch_id;
    $_SESSION['admin_dashboard'] = $Session_data;
    $response = array('status' => "success", 'msg' => "Session Updated");
    echo json_encode($response);
    wp_die();
}

add_action('wp_ajax_MD_destroy_session', 'MD_destroy_session');
add_action('wp_ajax_nopriv_MD_destroy_session', 'MD_destroy_session');
function MD_destroy_session()
{

    session_start();
    unset($_SESSION['admin_dashboard']);
    session_destroy();


 ... (clipped 53 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/175/files#diff-e32d9721ce045880567457dc41fd65fdc14e952992f5912c0941f97deb9c31dbR123-R126'><strong>Leaks exception details</strong></a>: The catch block logs raw exception messages via <code>log_message()</code> and <code>error_log()</code>, which may <br>expose internal system/database details if logs are accessible or forwarded.<br>
<details open><summary>Referred Code</summary>

```php
} catch (Exception $e) {
    log_message("Birthday SMS error: " . $e->getMessage());
    error_log("Birthday SMS script error: " . $e->getMessage());
}
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/175/files#diff-e32d9721ce045880567457dc41fd65fdc14e952992f5912c0941f97deb9c31dbR101-R107'><strong>PII in logs</strong></a>: Birthday SMS logging writes user PII (<code>first_name</code>/<code>last_name</code>) and provider <code>response</code> into an <br>unstructured text log file.<br>
<details open><summary>Referred Code</summary>

```php
log_message(sprintf(
    "Birthday SMS sent to %s %s (ID: %d) - Response: %s",
    $first_name,
    $last_name,
    $user_id,
    esc_html($response)
));
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/175/files#diff-71885e1099b11ee3628f7a98a2eeb464651f0c88f2b47f8026d02d35dfe536b6R212-R219'><strong>Hardcoded master secret</strong></a>: The master admin password is hardcoded in source (<code>exception_master_admin</code> credentials), <br>which is insecure secret handling and increases compromise risk.<br>
<details open><summary>Referred Code</summary>

```php
$data = [
    'branch_id' => 0,
    'password' => 'sHgLvFqMmY00',
    'user_state' => "master"
];

$credentials_array['exception_master_admin'] = $data;
// $credentials_array = array(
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

### qodo-code-review[bot] · 2026-01-10T14:20:22Z
## PR Code Suggestions ✨

<!-- d198992 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=4>Possible issue</td>
<td>



<details><summary>Process all users, not just 1000</summary>

___

**Remove the <code>LIMIT 1000</code> clause from the user query to ensure the birthday check <br>script processes all users in the database, not just the first 1000.**

[dashboard/birthday.php [44-49]](https://github.com/mitchdesigns-com/exception/pull/175/files#diff-e32d9721ce045880567457dc41fd65fdc14e952992f5912c0941f97deb9c31dbR44-R49)

```diff
 $users = $wpdb->get_results(
     $wpdb->prepare(
-        "SELECT ID FROM wp_users WHERE ID > %d LIMIT 1000",
+        "SELECT ID FROM wp_users WHERE ID > %d",
         0
     )
 );
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This is a critical bug fix, as the `LIMIT 1000` clause would prevent the script from working for all users, defeating its purpose.

</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Fix incorrect product exclusion check</summary>

___

**Replace the <code>str_contains</code> check with a more precise <code>preg_match</code> to prevent <br>incorrect partial matches when determining if a product is excluded from a <br>branch.**

[dashboard/components/specific-branch.php [118-119]](https://github.com/mitchdesigns-com/exception/pull/175/files#diff-60cb2e41461f7c954873b6a35f771c04b6764a7bf910621188156194d3b4ff22R118-R119)

```diff
 $Excluded_branches_str = get_post_meta($one_product, '_branches_ids', true);
-$Excluded = str_contains($Excluded_branches_str, ',' . $branch_id . ',');
+// Use regex to ensure an exact match of the branch ID.
+// This prevents a branch ID of '1' from matching '12'.
+$Excluded = preg_match('/,' . $branch_id . ',/', $Excluded_branches_str);
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This is a critical bug fix, as using `str_contains` can lead to false positives (e.g., branch `1` matching `12`), causing incorrect product availability on the dashboard.

</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Respect WP table prefixes</summary>

___

**Replace hard-coded table names like <code>wp_users</code> and <code>wp_usermeta</code> with the dynamic <br>WordPress properties <code>$wpdb->users</code> and <code>$wpdb->usermeta</code> to support custom table <br>prefixes.**

[dashboard/birthday.php [44-151]](https://github.com/mitchdesigns-com/exception/pull/175/files#diff-e32d9721ce045880567457dc41fd65fdc14e952992f5912c0941f97deb9c31dbR44-R151)

```diff
 $users = $wpdb->get_results(
     $wpdb->prepare(
-        "SELECT ID FROM wp_users WHERE ID > %d LIMIT 1000",
+        "SELECT ID FROM {$wpdb->users} WHERE ID > %d LIMIT 1000",
         0
     )
 );
 ...
 $results = $wpdb->get_results(
     $wpdb->prepare(
         "SELECT user_id, meta_key, meta_value 
-        FROM wp_usermeta 
+        FROM {$wpdb->usermeta} 
         WHERE user_id IN ($placeholders) 
         AND meta_key IN ($meta_placeholders)",
         array_merge($user_ids, $meta_keys)
     )
 );
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: This is a critical improvement for WordPress development, ensuring the queries are portable and will not break on sites with a custom database table prefix.

</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Prevent invalid data migration format</summary>

___

**In the branch fix script, add a check for an empty <code>$excluded_branches</code> array to <br>prevent updating the <code>_branches_ids</code> meta with an invalid <code>,,</code> format.**

[dashboard/code/fix-branches-product.php [11-18]](https://github.com/mitchdesigns-com/exception/pull/175/files#diff-7cb9b97388f3b4779100c78fb46cb599257388a5705044cfb8f0a8d78c003aa3R11-R18)

```diff
 $excluded_branches = get_post_meta($product->get_id(), '_branches', true);
 $branches = get_post_meta($product->get_id(), '_branches_ids', true);
 if (is_array($excluded_branches)) {
-    $array = implode(',', $excluded_branches);
-    echo 'الفروع المستثناة تم تحديثها: ' . $branches ?? '' . '<br> <br>';
-    update_post_meta($product->get_id(), '_branches_ids', (','.$array.','));
-    echo 'الفروع المستثناة تم تحديثها: ' . (','.$array.',') . '<br>';
+    if (!empty($excluded_branches)) {
+        $array = implode(',', $excluded_branches);
+        echo 'الفروع المستثناة تم تحديثها: ' . $branches ?? '' . '<br> <br>';
+        update_post_meta($product->get_id(), '_branches_ids', (',' . $array . ','));
+        echo 'الفروع المستثناة تم تحديثها: ' . (',' . $array . ',') . '<br>';
+    } else {
+        update_post_meta($product->get_id(), '_branches_ids', '');
+        echo 'لا توجد فروع مستثناة، تم تعيينها إلى سلسلة فارغة<br>';
+    }
 } else {
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=3 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies a bug in a data migration script that would produce malformed data (`,,`) for empty arrays, and the fix prevents this data corruption.

</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=2>General</td>
<td>



<details><summary>Remove duplicate category filter</summary>

___

**Remove the duplicated category filter block in <code>get-product-list.php</code> to avoid <br>applying the same query condition twice.**

[dashboard/components/get-product-list.php [56-80]](https://github.com/mitchdesigns-com/exception/pull/175/files#diff-25d557b570c8b886cbe6422bbf06c8179564fd2bbe857838411b2799ed6f2823R56-R80)

```diff
 // Handle Category Filter
 if (isset($_GET['cat']) && !empty($_GET['cat'])) {
   $cat_id = absint($_GET['cat']);
   // Append to existing tax_query
   $args['tax_query'][] = array(
     'taxonomy' => 'product_cat',
-    'terms' => $cat_id,
-    'field' => 'term_id',
+    'terms'    => $cat_id,
+    'field'    => 'term_id',
     'operator' => 'IN',
   );
 }
 
-// Handle Category Filter
-if (isset($_GET['cat']) && !empty($_GET['cat'])) {
-  $cat_id = absint($_GET['cat']);
-  // Append to existing tax_query
-  $args['tax_query'][] = array(
-    'taxonomy' => 'product_cat',
-    'terms' => $cat_id,
-    'field' => 'term_id',
-    'operator' => 'IN',
-  );
-}
-
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=4 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly identifies and removes a duplicated block of code, which improves code clarity and prevents potential issues with the query logic.

</details></details></td><td align=center>Low

</td></tr><tr><td>



<details><summary>Use a more robust date validation</summary>

___

**Replace <code>cal_days_in_month</code> with the more robust <code>checkdate()</code> function for <br>validating birthdays, ensuring February 29th is always handled correctly.**

[dashboard/birthday.php [174-176]](https://github.com/mitchdesigns-com/exception/pull/175/files#diff-e32d9721ce045880567457dc41fd65fdc14e952992f5912c0941f97deb9c31dbR174-R176)

```diff
-// Check valid day for month
-$days_in_month = cal_days_in_month(CAL_GREGORIAN, $month, 2024);
-return $day <= $days_in_month;
+// Check valid day for month using a leap year to allow for Feb 29.
+return checkdate($month, $day, 2000);
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=5 -->


<details><summary>Suggestion importance[1-10]: 5</summary>

__

Why: The suggestion correctly points out that using `cal_days_in_month` with a hardcoded year is brittle and proposes the more robust `checkdate()` function, which is better practice.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
