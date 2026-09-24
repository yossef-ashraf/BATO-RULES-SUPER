# mitchdesigns-com/exception #174 — Feat/branch admin dashboard (with master)

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/exception/pull/174
- **اتعمل:** 2026-01-10T14:17:06Z · **آخر تحديث:** 2026-01-11T09:39:45Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-10T14:17:48Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/exception/commit/d1989928444b0b91307f481e303974106ffd73af -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=3>🔴</td>
<td><details><summary><strong>Unauth AJAX state change
</strong></summary><br>

<b>Description:</b> Multiple state-changing AJAX endpoints are registered with <code>wp_ajax_nopriv_*</code> (e.g., <br><code>MD_view_branch_details</code>, <code>MD_destroy_session</code>, <code>MD_change_product_status</code>) and accept raw <br><code>$_POST</code> values without nonce/authorization checks, enabling unauthenticated users to change <br>branch context and update product meta (<code>_branches</code>, <code>_branches_ids</code>) for arbitrary <code>product_id</code> <br>(IDOR).<br> <strong><a href='https://github.com/mitchdesigns-com/exception/pull/174/files#diff-71885e1099b11ee3628f7a98a2eeb464651f0c88f2b47f8026d02d35dfe536b6R388-R464'>dashboard-functions.php [388-464]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
add_action('wp_ajax_MD_view_branch_details', 'MD_view_branch_details');
add_action('wp_ajax_nopriv_MD_view_branch_details', 'MD_view_branch_details');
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


 ... (clipped 56 lines)
```

</details></details></td></tr>
<tr><td><details><summary><strong>Hardcoded credentials
</strong></summary><br>

<b>Description:</b> A hardcoded master admin password is embedded in code (<code>'password' => 'sHgLvFqMmY00'</code> for <br><code>exception_master_admin</code>), which is easily extractable from the repository/deployment and <br>can lead to full dashboard compromise if the username is known.<br> <strong><a href='https://github.com/mitchdesigns-com/exception/pull/174/files#diff-71885e1099b11ee3628f7a98a2eeb464651f0c88f2b47f8026d02d35dfe536b6R212-R219'>dashboard-functions.php [212-219]</a></strong><br>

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
<tr><td><details><summary><strong>Exposed admin script
</strong></summary><br>

<b>Description:</b> A newly added web-accessible maintenance script loads WordPress <br>(<code>require_once("../../wp-load.php")</code>) and then iterates all products updating <code>_branches_ids</code> <br>while echoing product info, which can enable unauthorized bulk data modification and data <br>exposure if the file is reachable over HTTP.<br> <strong><a href='https://github.com/mitchdesigns-com/exception/pull/174/files#diff-7cb9b97388f3b4779100c78fb46cb599257388a5705044cfb8f0a8d78c003aa3R1-R23'>fix-branches-product.php [1-23]</a></strong><br>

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

<b>Description:</b> SQL is constructed via string interpolation in <code>$wpdb->get_row("SELECT * FROM pwa_branches </code><br><code>WHERE branch_id = {$branch_id}")</code> using <code>$branch_id</code> derived from <br><code>$_SESSION['admin_dashboard']</code>, creating a realistic SQL injection risk if the session value <br>is tampered with (should use casting + <code>$wpdb->prepare</code>).<br> <strong><a href='https://github.com/mitchdesigns-com/exception/pull/174/files#diff-60cb2e41461f7c954873b6a35f771c04b6764a7bf910621188156194d3b4ff22R2-R6'>specific-branch.php [2-6]</a></strong><br>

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
<tr><td rowspan=4>🔴</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/174/files#diff-71885e1099b11ee3628f7a98a2eeb464651f0c88f2b47f8026d02d35dfe536b6R195-R464'><strong>Missing audit logs</strong></a>: Critical actions (dashboard login, session changes, and product availability updates) are <br>performed without any audit logging of user identity, action, timestamp, and outcome.<br>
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

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/174/files#diff-71885e1099b11ee3628f7a98a2eeb464651f0c88f2b47f8026d02d35dfe536b6R350-R464'><strong>Missing input checks</strong></a>: Multiple AJAX handlers access <code>$_POST</code> keys directly (e.g., <code>branch_id</code>, <code>product_id</code>, <br><code>isChecked</code>, <code>form_data</code>) without presence checks, sanitization, or error handling for <br>invalid/missing input.<br>
<details open><summary>Referred Code</summary>

```php
$post_form_data = $_POST['form_data'];
parse_str($post_form_data, $form_data);

if (isset($credentials_array[$form_data['uname']])) {
    if ($form_data['psw'] == $credentials_array[$form_data['uname']]['password']) {

        // Create New Session For Logged In 
        session_start();
        $expiration = 2 * 24 * 60 * 60;
        // Set the session cookie lifetime to 15 days
        ini_set('session.cookie_lifetime', $expiration);

        $Session_data = $form_data['uname'] . '-' . $credentials_array[$form_data['uname']]['user_state'] . '-' . $credentials_array[$form_data['uname']]['branch_id'];
        $_SESSION['admin_dashboard'] = $Session_data;

        global $theme_settings;
        $response = array(
            'status' => 'success',
            'msg' => 'Logged In ',
            'redirection' => $theme_settings['site_url']
        );


 ... (clipped 94 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/174/files#diff-e32d9721ce045880567457dc41fd65fdc14e952992f5912c0941f97deb9c31dbR99-R125'><strong>PII in logs</strong></a>: The birthday SMS logging writes user-identifying data (e.g., <code>first_name</code>, <code>last_name</code>, user <br>ID and raw SMS provider <code>response</code>) to a plaintext log file, which can expose sensitive/PII <br>and is not structured.<br>
<details open><summary>Referred Code</summary>

```php
        if ($response) {
            $messages_sent++;
            log_message(sprintf(
                "Birthday SMS sent to %s %s (ID: %d) - Response: %s",
                $first_name,
                $last_name,
                $user_id,
                esc_html($response)
            ));
        } else {
            $messages_failed++;
            log_message(sprintf(
                "Failed to send birthday SMS to user ID: %d",
                $user_id
            ));
        }
    }
}

log_message(sprintf(
    "Birthday SMS batch complete - Sent: %d, Failed: %d",


 ... (clipped 6 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/174/files#diff-60cb2e41461f7c954873b6a35f771c04b6764a7bf910621188156194d3b4ff22R2-R6'><strong>SQL not prepared</strong></a>: The SQL query interpolates <code>$branch_id</code> directly into the statement instead of using <br><code>$wpdb-&gt;prepare</code>, leaving the code vulnerable if session data is tampered with.<br>
<details open><summary>Referred Code</summary>

```php
global $wpdb;
$session_info = explode('-', $_SESSION['admin_dashboard']);
$branch_id = $session_info[2];
$matched_branch = $wpdb->get_row("SELECT * FROM pwa_branches WHERE branch_id = {$branch_id}");
?>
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

### qodo-code-review[bot] · 2026-01-10T14:19:22Z
## PR Code Suggestions ✨

<!-- d198992 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Ensure all users receive birthday reminders</summary>

___

**Remove the <code>LIMIT 1000</code> clause from the user query to ensure all users are <br>processed for birthday reminders, not just the first 1000.**

[dashboard/birthday.php [44-49]](https://github.com/mitchdesigns-com/exception/pull/174/files#diff-e32d9721ce045880567457dc41fd65fdc14e952992f5912c0941f97deb9c31dbR44-R49)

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


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies that the hardcoded `LIMIT 1000` will cause the script to miss users on sites with more than 1000 users, which is a significant functional bug.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=3>Security</td>
<td>



<details><summary>Sanitize inputs and simplify array logic</summary>

___

**Sanitize the <code>product_id</code> from <code>$_POST</code> using <code>absint()</code> to prevent potential security <br>issues and improve the array manipulation logic for better robustness.**

[dashboard/dashboard-functions.php [420-464]](https://github.com/mitchdesigns-com/exception/pull/174/files#diff-71885e1099b11ee3628f7a98a2eeb464651f0c88f2b47f8026d02d35dfe536b6R420-R464)

```diff
 function MD_change_product_status()
 {
-     $product_id = $_POST['product_id'];
-    $isChecked = $_POST['isChecked'] ;
+    $product_id = isset($_POST['product_id']) ? absint($_POST['product_id']) : 0;
+    $isChecked = $_POST['isChecked'];
 
-    // isChecked = true -> Include into the Branch 
-    // isChecked = False -> Exclude From Branch 
+    if (!$product_id) {
+        wp_send_json_error(['msg' => 'Invalid Product ID']);
+    }
 
-    session_start(); 
-    $session_info = explode('-', $_SESSION['admin_dashboard']);   
-    $branch_id = $session_info[2] ;
-    $Excluded_branches = get_post_meta($product_id, '_branches', true); 
-    if($isChecked == 'true'){
-        //Remove From Excluded Array 
-        //array_push($Excluded_branches , $branch_id );
+    session_start();
+    $session_info = explode('-', $_SESSION['admin_dashboard']);
+    $branch_id = absint($session_info[2]);
+
+    $Excluded_branches = get_post_meta($product_id, '_branches', true);
+    if (!is_array($Excluded_branches)) {
+        $Excluded_branches = [];
+    }
+
+    if ($isChecked == 'true') {
+        // Remove branch from exclusion list
         $index = array_search($branch_id, $Excluded_branches);
         if ($index !== false) {
             array_splice($Excluded_branches, $index, 1);
-            update_post_meta($product_id, '_branches', $Excluded_branches);
-            // Sync _branches_ids
-            $ids_str = empty($Excluded_branches) ? '' : ',' . implode(',', $Excluded_branches) . ',';
-            update_post_meta($product_id, '_branches_ids', $ids_str);
         }
+    } else {
+        // Add branch to exclusion list if not already there
+        if (!in_array($branch_id, $Excluded_branches)) {
+            $Excluded_branches[] = $branch_id;
+        }
+    }
 
-    }else {
-        // Add the Branch to the Excluded Array 
-        $new_excluded = array();
-        if (is_array($Excluded_branches)) {
-            foreach($Excluded_branches as $one_branch){
-                $new_excluded[] = $one_branch;
-            }
-        }
-        $new_excluded[] = intval($branch_id);
-        update_post_meta($product_id, '_branches', $new_excluded);
-        // Sync _branches_ids
-        $ids_str = ',' . implode(',', $new_excluded) . ',';
-        update_post_meta($product_id, '_branches_ids', $ids_str);
-    }
-...
+    update_post_meta($product_id, '_branches', $Excluded_branches);
 
+    // Sync _branches_ids
+    $ids_str = empty($Excluded_branches) ? '' : ',' . implode(',', array_map('absint', $Excluded_branches)) . ',';
+    update_post_meta($product_id, '_branches_ids', $ids_str);
+
+    $response = array('status' => "success", 'msg' => "Product Avaliablity Updated ");
+    echo json_encode($response);
+    wp_die();
+}
+
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly points out a security vulnerability by not sanitizing `$_POST['product_id']` before using it in database-related functions, and the proposed fix is appropriate.


</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Use prepared statement for database query</summary>

___

**Use a prepared statement for the database query that fetches branch details to <br>prevent potential SQL injection vulnerabilities.**

[dashboard/components/specific-branch.php [5]](https://github.com/mitchdesigns-com/exception/pull/174/files#diff-60cb2e41461f7c954873b6a35f771c04b6764a7bf910621188156194d3b4ff22R5-R5)

```diff
-$matched_branch = $wpdb->get_row("SELECT * FROM pwa_branches WHERE branch_id = {$branch_id}");
+$matched_branch = $wpdb->get_row($wpdb->prepare("SELECT * FROM pwa_branches WHERE branch_id = %d", $branch_id));
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a SQL injection risk by not using a prepared statement and provides the correct fix, adhering to security best practices.


</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Escape user input in attributes<!-- not_implemented --></summary>

___

**Sanitize and escape the <code>$_GET['search']</code> value before echoing it into the search <br>input's <code>value</code> attribute to prevent XSS vulnerabilities.**

[dashboard/components/categories-dropdown.php [32-34]](https://github.com/mitchdesigns-com/exception/pull/174/files#diff-24c6718788c5849f20aa2c44a94f21e6bd8690e3a81344885bbf43ac0d8e75b2R32-R34)

```diff
-<input type="search" onkeydown="search(this)" placeholder="البحث في المنتجات" autocomplete="off" value="<?php if (isset($_GET['search'])) {
-                                                                                                             echo $_GET["search"];
-                                                                                                         } ?>">
+<input type="search" onkeydown="search(this)" placeholder="البحث في المنتجات" autocomplete="off"
+  value="<?php echo esc_attr( sanitize_text_field( $_GET['search'] ?? '' ) ); ?>">
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=3 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a cross-site scripting (XSS) vulnerability by echoing raw user input into an HTML attribute and provides the appropriate fix using `esc_attr()`.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=3>General</td>
<td>



<details><summary>Replace hard-coded table names</summary>

___

**Replace hard-coded table names like <code>wp_users</code> and <code>wp_usermeta</code> with the <br><code>$wpdb->users</code> and <code>$wpdb->usermeta</code> properties to support custom database prefixes.**

[dashboard/birthday.php [44-151]](https://github.com/mitchdesigns-com/exception/pull/174/files#diff-e32d9721ce045880567457dc41fd65fdc14e952992f5912c0941f97deb9c31dbR44-R151)

```diff
 $users = $wpdb->get_results(
     $wpdb->prepare(
-        "SELECT ID FROM wp_users WHERE ID > %d LIMIT 1000",
-        0
+        "SELECT ID FROM {$wpdb->users} WHERE ID > %d LIMIT %d",
+        0,
+        1000
     )
 );
 
 // …
 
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


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly recommends using `$wpdb` properties for table names, which is a WordPress best practice that improves code portability and robustness against custom table prefixes.


</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Eliminate duplicate filter block</summary>

___

**Remove the duplicated "Handle Category Filter" code block to eliminate <br>redundancy and improve code clarity.**

[dashboard/components/get-product-list.php [56-80]](https://github.com/mitchdesigns-com/exception/pull/174/files#diff-25d557b570c8b886cbe6422bbf06c8179564fd2bbe857838411b2799ed6f2823R56-R80)

```diff
 // Handle Category Filter
 if (isset($_GET['cat']) && !empty($_GET['cat'])) {
   $cat_id = absint($_GET['cat']);
   $args['tax_query'][] = array(
     'taxonomy' => 'product_cat',
     'terms'    => $cat_id,
     'field'    => 'term_id',
     'operator' => 'IN',
   );
 }
 
-// Handle Category Filter
-if (isset($_GET['cat']) && !empty($_GET['cat'])) {
-  $cat_id = absint($_GET['cat']);
-  $args['tax_query'][] = array(
-    'taxonomy' => 'product_cat',
-    'terms'    => $cat_id,
-    'field'    => 'term_id',
-    'operator' => 'IN',
-  );
-}
-
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=5 -->


<details><summary>Suggestion importance[1-10]: 5</summary>

__

Why: The suggestion correctly identifies a block of duplicated code. Removing it improves code maintainability and reduces redundancy.


</details></details></td><td align=center>Low

</td></tr><tr><td>



<details><summary>Simplify conditional CSS class</summary>

___

**Refactor the inline PHP <code>if</code> statement for setting the <code>active</code> class to a more <br>concise ternary expression.**

[dashboard/components/analytics-bar.php [98-100]](https://github.com/mitchdesigns-com/exception/pull/174/files#diff-72d4fc4f87b02f2d5c98ff7f822bac4a61174960575c4e64ad27b6cfbf759f1aR98-R100)

```diff
-<li class="<?php if (!isset($_GET['patch'])) {
-                echo 'active';
-            } ?>">
+<li class="<?php echo empty($_GET['patch']) ? 'active' : ''; ?>">
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=6 -->


<details><summary>Suggestion importance[1-10]: 3</summary>

__

Why: The suggestion is already implemented in the PR, as the code was refactored to use a more complex but functionally similar structure.


</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
