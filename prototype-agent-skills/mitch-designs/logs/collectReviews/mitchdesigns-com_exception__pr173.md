# mitchdesigns-com/exception #173 — Revert "feat: Refactor performance and security,"

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/exception/pull/173
- **اتعمل:** 2026-01-08T15:01:03Z · **آخر تحديث:** 2026-01-08T15:07:38Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-08T15:01:42Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/exception/commit/7ca7b0f19e891922be507229e9e4d9410fd0e370 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=2>🔴</td>
<td><details><summary><strong>Missing CSRF controls
</strong></summary><br>

<b>Description:</b> Multiple privileged AJAX handlers (e.g., <code>MD_view_branch_details</code>, <code>MD_destroy_session</code>, <br><code>MD_change_product_status</code>, and the login handler) accept <code>$_POST</code> input and modify session <br>state and product meta without any visible nonce/CSRF protection or capability checks, <br>enabling CSRF and potentially unauthorized state changes (e.g., forcing a victim admin to <br>change product availability via <code>MD_change_product_status</code>).<br> <strong><a href='https://github.com/mitchdesigns-com/exception/pull/173/files#diff-71885e1099b11ee3628f7a98a2eeb464651f0c88f2b47f8026d02d35dfe536b6R5-R267'>dashboard-functions.php [5-267]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
add_action('wp_ajax_MD_custom_dashboard_login', 'MD_custom_dashboard_login');
add_action('wp_ajax_nopriv_MD_custom_dashboard_login', 'MD_custom_dashboard_login');
function MD_custom_dashboard_login(){

    $branches = get_all_branches();
    $credentials_array = [];
    foreach($branches as $one_branch){
        $data =  [
            'branch_id' => $one_branch->branch_id ,
            "password" => $one_branch->branch_password , 
            'user_state' => "notmaster"
        ]; 

        $credentials_array[$one_branch->branch_username] = $data ; 
    }

    $data =  [
            'branch_id' => 0,
            'password' => 'sHgLvFqMmY00',
            'user_state' => "master"
        ]; 


 ... (clipped 242 lines)
```

</details></details></td></tr>
<tr><td><details><summary><strong>Hardcoded credentials
</strong></summary><br>

<b>Description:</b> A hardcoded master password (<code>sHgLvFqMmY00</code>) is embedded in source code for <br><code>exception_master_admin</code>, which can be extracted from the repository/deployment and used to <br>gain unauthorized dashboard access.<br> <strong><a href='https://github.com/mitchdesigns-com/exception/pull/173/files#diff-71885e1099b11ee3628f7a98a2eeb464651f0c88f2b47f8026d02d35dfe536b6R21-R27'>dashboard-functions.php [21-27]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$data =  [
        'branch_id' => 0,
        'password' => 'sHgLvFqMmY00',
        'user_state' => "master"
    ]; 

$credentials_array['exception_master_admin'] = $data ; 
```

</details></details></td></tr>
<tr><td rowspan=2>⚪</td>
<td><details><summary><strong>SQL injection
</strong></summary><br>

<b>Description:</b> <code>$branch_id</code> from the session is interpolated directly into SQL (<code>... WHERE branch_id = </code><br><code>{$branch_id}</code>) without prepared statements, which can become SQL injection if an attacker <br>can influence <code>$_SESSION['admin_dashboard']</code> (e.g., via the unprotected session-updating <br>AJAX endpoint).<br> <strong><a href='https://github.com/mitchdesigns-com/exception/pull/173/files#diff-60cb2e41461f7c954873b6a35f771c04b6764a7bf910621188156194d3b4ff22R2-R6'>specific-branch.php [2-6]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
global $wbdb;
$session_info = explode('-', $_SESSION['admin_dashboard']);
$branch_id = $session_info[2];
$matched_branch =  $wpdb->get_row("SELECT * FROM pwa_branches WHERE branch_id = {$branch_id}");
?>
```

</details></details></td></tr>
<tr><td><details><summary><strong>Reflected XSS
</strong></summary><br>

<b>Description:</b> Unescaped <code>$_GET['search']</code> is echoed into an HTML attribute (<code>value="..."</code>) which can enable <br>reflected XSS if a crafted query string injects quotes/HTML/JS into the rendered page.<br> <strong><a href='https://github.com/mitchdesigns-com/exception/pull/173/files#diff-24c6718788c5849f20aa2c44a94f21e6bd8690e3a81344885bbf43ac0d8e75b2R24-R27'>categories-dropdown.php [24-27]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
<div class="input_search">
    <input type="search" onkeydown="search(this)" placeholder="البحث في المنتجات" autocomplete="off" value="<?php if (isset($_GET['search'])) {
                                                                                                                echo $_GET["search"];
                                                                                                            } ?>">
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
<tr><td rowspan=5>🔴</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:**  🏷️<br><a href='https://github.com/mitchdesigns-com/exception/pull/173/files#diff-71885e1099b11ee3628f7a98a2eeb464651f0c88f2b47f8026d02d35dfe536b6R199-R267'><strong>Missing action logging</strong></a>: Critical state-changing actions (e.g., <code>MD_change_product_status</code> updates product <br>availability and session-changing endpoints) are performed without audit logging that <br>records actor, timestamp, action, and outcome.<br>
<details open><summary>Referred Code</summary>

```php
function MD_view_branch_details(){

    $branch_id = $_POST['branch_id'] ;
    session_start(); 
    $session_info = explode('-', $_SESSION['admin_dashboard']);  
    $Session_data = $session_info[0]. '-' . $session_info[1] . '-' . $branch_id;
    $_SESSION['admin_dashboard'] = $Session_data ;
    $response =array('status' => "success" , 'msg' => "Session Updated");
    echo json_encode($response);
    wp_die();

}

add_action('wp_ajax_MD_destroy_session', 'MD_destroy_session');
add_action('wp_ajax_nopriv_MD_destroy_session', 'MD_destroy_session');
function MD_destroy_session(){

    session_start(); 
    unset($_SESSION['admin_dashboard']);
    session_destroy();



 ... (clipped 48 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Meaningful Naming and Self-Documenting Code</strong></summary><br>

**Objective:** Ensure all identifiers clearly express their purpose and intent, making code <br>self-documenting<br>

**Status:**  🏷️<br><a href='https://github.com/mitchdesigns-com/exception/pull/173/files#diff-60cb2e41461f7c954873b6a35f771c04b6764a7bf910621188156194d3b4ff22R2-R5'><strong>Misnamed global variable</strong></a>: The new code declares <code>global $wbdb;</code> (likely intended <code>global $wpdb;</code>), which is <br>misleading/incorrect and reduces readability and correctness.<br>
<details open><summary>Referred Code</summary>

```php
global $wbdb;
$session_info = explode('-', $_SESSION['admin_dashboard']);
$branch_id = $session_info[2];
$matched_branch =  $wpdb->get_row("SELECT * FROM pwa_branches WHERE branch_id = {$branch_id}");
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:**  🏷️<br><a href='https://github.com/mitchdesigns-com/exception/pull/173/files#diff-e32d9721ce045880567457dc41fd65fdc14e952992f5912c0941f97deb9c31dbR12-R33'><strong>No error handling</strong></a>: The new code performs database access, date parsing, and SMS sending without validating <br>inputs/return values or handling failures (e.g., potential <code>null</code> from <code>createFromFormat</code>, <br>missing meta, SMS send failures), leading to silent or fatal errors.<br>
<details open><summary>Referred Code</summary>

```php
global $wpdb ;
$all_users = $wpdb->get_results($wpdb->prepare("SELECT ID FROM ".$wpdb->prefix."users"));
foreach ($all_users as $user) {
    $currentDateTime = new DateTime('now');
    $current_day = $currentDateTime->format('d');
    $current_month = $currentDateTime->format('m');
    //User Data
    $phone = get_user_meta($user->ID, "phone_number", true);
    $first_name = get_user_meta($user->ID, "first_name", true);
    $last_name = get_user_meta($user->ID, "last_name", true);
    $user_birth_day = (get_user_meta($user->ID, "birth_day", true));
    $user_birth_month = (get_user_meta($user->ID, "birth_month", true));
    $user_birth_month++;
    $user_birthday = DateTime::createFromFormat('d-m', sprintf('%02d-%02d', $user_birth_day, $user_birth_month));
    $user_birthday->modify('-1 day');
    $birthday_day_before = $user_birthday->format('d');
    $birthday_month_before = $user_birthday->format('m');

    if ($current_month == $birthday_month_before && $current_day == $birthday_day_before) {
        $response = (send_sms_vl("عيد ميلادك بكره ! كل سنة وانت طيب إكسبشن دايما فكرك بالحلو وعشان الحلو للحلو اطلب تورتة عيد ميلادك من ويب سايت إكسبشن www.exception-group.com", "ar", rand(999, 99999), $phone, "9"));
        log_message("Birthday message sent to " . $first_name . " " . $last_name . " user ID " . $user->ID . " with response " . $response);


 ... (clipped 1 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:**  🏷️<br><a href='https://github.com/mitchdesigns-com/exception/pull/173/files#diff-e32d9721ce045880567457dc41fd65fdc14e952992f5912c0941f97deb9c31dbR4-R33'><strong>PII in plaintext logs</strong></a>: <code>log_message(...)</code> writes user-identifying data (full name, user ID, and SMS provider <br>response) to an unstructured text file, risking exposure of PII/sensitive content in logs.<br>
<details open><summary>Referred Code</summary>

```php
function log_message($message) {
    $log_file = __DIR__ . '/../logs/birthday-logs.txt';
    $currentDateTime = new DateTime('now');
    $formattedDateTime = $currentDateTime->format('Y-m-d H:i:s');
    $log_entry = $formattedDateTime . " - " . $message . "\n";
    file_put_contents($log_file, $log_entry, FILE_APPEND);
}

global $wpdb ;
$all_users = $wpdb->get_results($wpdb->prepare("SELECT ID FROM ".$wpdb->prefix."users"));
foreach ($all_users as $user) {
    $currentDateTime = new DateTime('now');
    $current_day = $currentDateTime->format('d');
    $current_month = $currentDateTime->format('m');
    //User Data
    $phone = get_user_meta($user->ID, "phone_number", true);
    $first_name = get_user_meta($user->ID, "first_name", true);
    $last_name = get_user_meta($user->ID, "last_name", true);
    $user_birth_day = (get_user_meta($user->ID, "birth_day", true));
    $user_birth_month = (get_user_meta($user->ID, "birth_month", true));
    $user_birth_month++;


 ... (clipped 9 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:**  🏷️<br><a href='https://github.com/mitchdesigns-com/exception/pull/173/files#diff-71885e1099b11ee3628f7a98a2eeb464651f0c88f2b47f8026d02d35dfe536b6R21-R28'><strong>Hardcoded secret password</strong></a>: The new login credential map embeds a hardcoded master password (<code>&#x27;sHgLvFqMmY00&#x27;</code>) <br>in source code rather than using secure secret storage and validation, creating a <br>high-risk credential exposure issue.<br>
<details open><summary>Referred Code</summary>

```php
$data =  [
        'branch_id' => 0,
        'password' => 'sHgLvFqMmY00',
        'user_state' => "master"
    ]; 

$credentials_array['exception_master_admin'] = $data ; 
// $credentials_array = array(
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details>
<summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:**  🏷️<br><a href='https://github.com/mitchdesigns-com/exception/pull/173/files#diff-71885e1099b11ee3628f7a98a2eeb464651f0c88f2b47f8026d02d35dfe536b6R7-R267'><strong>Unhandled runtime failures</strong></a>: Multiple AJAX handlers (<code>MD_custom_dashboard_login</code>, <code>MD_view_branch_details</code>, <br><code>MD_change_product_status</code>) use unsanitized inputs and can trigger PHP notices/fatal errors <br>(e.g., non-array meta in <code>array_search</code>/<code>foreach</code>) which may leak implementation details <br>depending on server error display settings.<br>
<details open><summary>Referred Code</summary>

```php
function MD_custom_dashboard_login(){

    $branches = get_all_branches();
    $credentials_array = [];
    foreach($branches as $one_branch){
        $data =  [
            'branch_id' => $one_branch->branch_id ,
            "password" => $one_branch->branch_password , 
            'user_state' => "notmaster"
        ]; 

        $credentials_array[$one_branch->branch_username] = $data ; 
    }

    $data =  [
            'branch_id' => 0,
            'password' => 'sHgLvFqMmY00',
            'user_state' => "master"
        ]; 

    $credentials_array['exception_master_admin'] = $data ; 


 ... (clipped 240 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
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

### qodo-code-review[bot] · 2026-01-08T15:03:11Z
## PR Code Suggestions ✨

<!-- 7ca7b0f -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=5>Possible issue</td>
<td>



<details><summary>Fix incorrect birthday month calculation</summary>

___

**Remove the incorrect increment of <code>$user_birth_month</code> to fix the birthday reminder <br>logic.**

[dashboard/birthday.php [23-25]](https://github.com/mitchdesigns-com/exception/pull/173/files#diff-e32d9721ce045880567457dc41fd65fdc14e952992f5912c0941f97deb9c31dbR23-R25)

```diff
 $user_birth_month = (get_user_meta($user->ID, "birth_month", true));
-$user_birth_month++;
 $user_birthday = DateTime::createFromFormat('d-m', sprintf('%02d-%02d', $user_birth_day, $user_birth_month));
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 10</summary>

__

Why: This suggestion correctly identifies a critical bug where incrementing the birth month causes birthday reminders to be sent on the wrong date, or not at all for December birthdays.

</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Fix database global variable</summary>

___

**Correct the typo in the global database variable from `$wbdb` to `$wpdb`.**

[dashboard/components/specific-branch.php [2-5]](https://github.com/mitchdesigns-com/exception/pull/173/files#diff-60cb2e41461f7c954873b6a35f771c04b6764a7bf910621188156194d3b4ff22R2-R5)

```diff
-global $wbdb;
+global $wpdb;
 $session_info = explode('-', $_SESSION['admin_dashboard']);
 $branch_id = $session_info[2];
 $matched_branch =  $wpdb->get_row("SELECT * FROM pwa_branches WHERE branch_id = {$branch_id}");
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 10</summary>

__

Why: The suggestion correctly identifies a typo (`$wbdb` instead of `$wpdb`) that would cause a fatal PHP error, breaking the page completely.

</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Avoid database queries inside loops</summary>

___

**Optimize performance by fetching all user metadata in a single query outside the <br>loop, instead of making multiple database calls for each user inside the loop.**

[dashboard/birthday.php [13-34]](https://github.com/mitchdesigns-com/exception/pull/173/files#diff-e32d9721ce045880567457dc41fd65fdc14e952992f5912c0941f97deb9c31dbR13-R34)

```diff
-$all_users = $wpdb->get_results($wpdb->prepare("SELECT ID FROM ".$wpdb->prefix."users"));
-foreach ($all_users as $user) {
-    $currentDateTime = new DateTime('now');
-    $current_day = $currentDateTime->format('d');
-    $current_month = $currentDateTime->format('m');
-    //User Data
-    $phone = get_user_meta($user->ID, "phone_number", true);
-    $first_name = get_user_meta($user->ID, "first_name", true);
-    $last_name = get_user_meta($user->ID, "last_name", true);
-    $user_birth_day = (get_user_meta($user->ID, "birth_day", true));
-    $user_birth_month = (get_user_meta($user->ID, "birth_month", true));
-    $user_birth_month++;
+global $wpdb;
+
+// Fetch all user meta in a more optimized way. This is a simplified example.
+// A better approach would be a single JOIN query if possible.
+$query = "
+    SELECT u.ID, um.meta_key, um.meta_value
+    FROM {$wpdb->users} u
+    LEFT JOIN {$wpdb->usermeta} um ON u.ID = um.user_id
+    WHERE um.meta_key IN ('phone_number', 'first_name', 'last_name', 'birth_day', 'birth_month')
+";
+$all_meta = $wpdb->get_results($query);
+
+$users_data = [];
+foreach ($all_meta as $meta) {
+    $users_data[$meta->ID][$meta->meta_key] = $meta->meta_value;
+}
+
+$currentDateTime = new DateTime('now');
+$current_day = $currentDateTime->format('d');
+$current_month = $currentDateTime->format('m');
+
+foreach ($users_data as $user_id => $data) {
+    $phone = $data['phone_number'] ?? null;
+    $first_name = $data['first_name'] ?? '';
+    $last_name = $data['last_name'] ?? '';
+    $user_birth_day = $data['birth_day'] ?? null;
+    $user_birth_month = $data['birth_month'] ?? null;
+
+    if (!$user_birth_day || !$user_birth_month) {
+        continue;
+    }
+
     $user_birthday = DateTime::createFromFormat('d-m', sprintf('%02d-%02d', $user_birth_day, $user_birth_month));
     ...
 }
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a major performance regression (N+1 query problem) introduced in the PR and provides a valid, optimized alternative that significantly improves efficiency.

</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Validate excluded branches array</summary>

___

**Initialize <code>$Excluded_branches</code> to an empty array if it's not already an array to <br>prevent potential fatal errors.**

[dashboard/dashboard-functions.php [239-258]](https://github.com/mitchdesigns-com/exception/pull/173/files#diff-71885e1099b11ee3628f7a98a2eeb464651f0c88f2b47f8026d02d35dfe536b6R239-R258)

```diff
 $Excluded_branches = get_post_meta($product_id, '_branches', true);
+$Excluded_branches = is_array($Excluded_branches) ? $Excluded_branches : [];
 if($isChecked == 'true'){
     //Remove From Excluded Array 
     $index = array_search($branch_id, $Excluded_branches);
     ...
 } else {
-    $new_excluded = array();
-    foreach($Excluded_branches as $one_branch){
-        $new_excluded[] = $one_branch;
-    }
+    $new_excluded = $Excluded_branches;
     $new_excluded[] = intval($branch_id);
     update_post_meta($product_id, '_branches', $new_excluded);
 }
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: This suggestion correctly identifies a potential fatal error if `get_post_meta` returns a non-array value, and provides a robust fix by ensuring `$Excluded_branches` is always an array.

</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Remove incorrect prepare call</summary>

___

**Remove the unnecessary <code>$wpdb->prepare</code> call for the static SQL query to improve <br>code quality.**

[dashboard/birthday.php [13]](https://github.com/mitchdesigns-com/exception/pull/173/files#diff-e32d9721ce045880567457dc41fd65fdc14e952992f5912c0941f97deb9c31dbR13-R13)

```diff
-$all_users = $wpdb->get_results($wpdb->prepare("SELECT ID FROM ".$wpdb->prefix."users"));
+$all_users = $wpdb->get_results("SELECT ID FROM {$wpdb->prefix}users");
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=4 -->


<details><summary>Suggestion importance[1-10]: 3</summary>

__

Why: The suggestion correctly points out the misuse of `$wpdb->prepare` for a query with no variables, which is a valid but minor code quality issue.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
