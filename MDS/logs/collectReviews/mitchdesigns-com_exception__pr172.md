# mitchdesigns-com/exception #172 — Revert "refactor(dashboard): add Arabic translations and update routing to clean URLs"

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/exception/pull/172
- **اتعمل:** 2026-01-08T14:58:20Z · **آخر تحديث:** 2026-01-08T15:07:39Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-08T14:59:02Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/exception/commit/380a0d861be1f2e43eb7e67d1b33445c3cce9b2c -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td>🟢</td><td><details><summary><strong>No security concerns identified</strong></summary>
No security vulnerabilities detected by AI analysis. Human verification advised for critical code.
</details></td></tr>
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
<details><summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Meaningful Naming and Self-Documenting Code</strong></summary><br>

**Objective:** Ensure all identifiers clearly express their purpose and intent, making code <br>self-documenting<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=2>🔴</td>
<td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/172/files#diff-72d4fc4f87b02f2d5c98ff7f822bac4a61174960575c4e64ad27b6cfbf759f1aR112-R143'><strong>Undefined translations</strong></a>: The code uses <code>$monthTranslations</code>/<code>$dayTranslations</code> for date rendering without defining them <br>in this file, which can cause runtime notices/fatal errors and broken UI for certain <code>patch</code> <br>values.<br>
<details open><summary>Referred Code</summary>

```php
    <?php
    $currentMonth = date('F'); // Get the current month in English
    $translatedMonth = $monthTranslations[$currentMonth]; // Get the Arabic translation of the current month
    ?>

    <p class="date"> خلال شهر <?php echo $translatedMonth; ?></p>
<?php } else if ($_GET['patch'] == 'day') { ?>
        <?php
        global $dayTranslations;
        global $monthTranslations;
        $currentDay = $dayTranslations[date('l')]; // Get the Arabic translation of the current day
        $currentMonth = $monthTranslations[date('F')]; // Get the Arabic translation of the current month
        $currentYear = date('Y'); // Get the current year
        $currentDateArabic = $currentDay . ' ' . date('j') . ' ' . $currentMonth . ' ' . $currentYear;
        ?>
        <p class="date"> <?php echo $currentDateArabic; ?></p>

<?php } else if ($_GET['patch'] == 'week') { ?>
        <?php

        $startDateWeek = date('Y-m-d', strtotime('-8 days'));


 ... (clipped 11 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/172/files#diff-8cf3a4920316bdab4d3a94032637df4bf6c2a0f528976c3675342921491984a7R3-R7'><strong>Unencoded URL input</strong></a>: User-controlled input <code>ele.value</code> is concatenated into <code>window.location.href</code> without <br><code>encodeURIComponent</code>, which can lead to malformed URLs and potential injection issues in <br>downstream consumers of the query string.<br>
<details open><summary>Referred Code</summary>

```javascript
function search(ele) {
    if(event.key === 'Enter') {
       // alert(ele.value); 
       window.location.href = "branch.php?search=" + ele.value ;
    }
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=2>⚪</td>
<td><details>
<summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/172/files#diff-72d4fc4f87b02f2d5c98ff7f822bac4a61174960575c4e64ad27b6cfbf759f1aR112-R143'><strong>Potential notice leakage</strong></a>: If <code>$monthTranslations</code>/<code>$dayTranslations</code> are undefined, PHP notices may be emitted to users <br>depending on environment configuration, potentially exposing internal details.<br>
<details open><summary>Referred Code</summary>

```php
    <?php
    $currentMonth = date('F'); // Get the current month in English
    $translatedMonth = $monthTranslations[$currentMonth]; // Get the Arabic translation of the current month
    ?>

    <p class="date"> خلال شهر <?php echo $translatedMonth; ?></p>
<?php } else if ($_GET['patch'] == 'day') { ?>
        <?php
        global $dayTranslations;
        global $monthTranslations;
        $currentDay = $dayTranslations[date('l')]; // Get the Arabic translation of the current day
        $currentMonth = $monthTranslations[date('F')]; // Get the Arabic translation of the current month
        $currentYear = date('Y'); // Get the current year
        $currentDateArabic = $currentDay . ' ' . date('j') . ' ' . $currentMonth . ' ' . $currentYear;
        ?>
        <p class="date"> <?php echo $currentDateArabic; ?></p>

<?php } else if ($_GET['patch'] == 'week') { ?>
        <?php

        $startDateWeek = date('Y-m-d', strtotime('-8 days'));


 ... (clipped 11 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/172/files#diff-8cf3a4920316bdab4d3a94032637df4bf6c2a0f528976c3675342921491984a7R140-R140'><strong>Console logging</strong></a>: A new <code>console.log</code> statement was added which is unstructured and may leak information in <br>production depending on build/deployment practices.<br>
<details open><summary>Referred Code</summary>

```javascript
console.log("Dashboard Js Is Loaded") ;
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

### qodo-code-review[bot] · 2026-01-08T15:00:21Z
## PR Code Suggestions ✨

<!-- 380a0d8 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=2>Possible issue</td>
<td>



<details><summary>Fix routing for URLs with extensions</summary>

___

**Fix the routing logic to handle URLs with <code>.php</code> extensions by stripping the <br>extension from the request path segment before matching it against the defined <br>routes.**

[dashboard/router.php [2-36]](https://github.com/mitchdesigns-com/exception/pull/172/files#diff-3045d790200c775be308e0ef083de437ab10614770740c4fd0d79cb24cd77fbaR2-R36)

```diff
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
-        $segment = basename($request_path);
+        $segment = basename($request_path, '.php');
 
         // If empty (just /dashboard/), default to branch
         if ($segment == 'dashboard' || empty($segment)) {
             $segment = 'branch';
         }
 
         // Map segments to actual files
         $routes = [
             'login-branch' => __DIR__ . '/login-branch.php',
             'branch' => __DIR__ . '/branch.php',
             'birthday' => __DIR__ . '/birthday.php',
         ];
 
         if (array_key_exists($segment, $routes)) {
             if (file_exists($routes[$segment])) {
                 include $routes[$segment];
                 exit(); // Stop WordPress from continuing
             }
         }
     }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This suggestion correctly identifies a critical bug in the router logic that prevents it from handling the `.php` URLs introduced in this PR, effectively breaking all dashboard navigation.


</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Define translation arrays before use</summary>

___

**Re-introduce the <code>$monthTranslations</code> and <code>$dayTranslations</code> arrays, as they were <br>removed but are still referenced, which will cause undefined variable errors.**

[dashboard/components/analytics-bar.php [105-117]](https://github.com/mitchdesigns-com/exception/pull/172/files#diff-72d4fc4f87b02f2d5c98ff7f822bac4a61174960575c4e64ad27b6cfbf759f1aR105-R117)

```diff
 <?php
+// Arabic translations for months and days
+$monthTranslations = [
+    'January'   => 'يناير',
+    'February'  => 'فبراير',
+    // ... add other months ...
+    'December'  => 'ديسمبر',
+];
+$dayTranslations = [
+    'Monday'    => 'الإثنين',
+    'Tuesday'   => 'الثلاثاء',
+    // ... add other days ...
+    'Sunday'    => 'الأحد',
+];
 $date = new DateTime();
 $formattedDate = strftime('%B %Y %e', $date->getTimestamp());
 ?>
 <?php if (!isset($_GET['patch'])) { ?>
     <?php
-    $currentMonth = date('F'); // Get the current month in English
-    $translatedMonth = $monthTranslations[$currentMonth]; // Get the Arabic translation of the current month
+    $currentMonth = date('F');
+    $translatedMonth = $monthTranslations[$currentMonth];
     ?>
     <p class="date"> خلال شهر <?php echo $translatedMonth; ?></p>
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This suggestion correctly identifies a critical bug where translation arrays are used after being deleted in the PR, which would cause fatal PHP errors and break the component.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>Security</td>
<td>



<details><summary>Escape URLs before output</summary>

___

**Prevent a potential XSS vulnerability by wrapping the URL output in the <br><code>esc_url()</code> function to ensure it is properly sanitized.**

[dashboard/components/analytics-bar.php [75]](https://github.com/mitchdesigns-com/exception/pull/172/files#diff-72d4fc4f87b02f2d5c98ff7f822bac4a61174960575c4e64ad27b6cfbf759f1aR75-R75)

```diff
-<a href="<?php echo $theme_settings['site_url'] . '/dashboard/branch.php' ?>">
+<a href="<?php echo esc_url( $theme_settings['site_url'] . '/dashboard/branch.php' ); ?>">
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: This is a valid and important security suggestion to prevent potential XSS vulnerabilities by properly escaping a URL before it is rendered in an `href` attribute.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
