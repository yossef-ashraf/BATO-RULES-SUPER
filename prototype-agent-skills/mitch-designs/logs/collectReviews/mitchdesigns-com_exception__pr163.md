# mitchdesigns-com/exception #163 — refactor(dashboard): add Arabic translations and update routing to clean URLs

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/exception/pull/163
- **اتعمل:** 2026-01-08T13:18:28Z · **آخر تحديث:** 2026-01-08T13:20:26Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-08T13:19:08Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/exception/commit/e6e990a6bbd1e9e51a4414227ae2d71b3456a381 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details><summary><strong>Potential reflected XSS
</strong></summary><br>

<b>Description:</b> User-controlled input <code>ele.value</code> is concatenated into <code>window.location.href</code> without <br><code>encodeURIComponent</code>, which could enable injection into the query string and lead to <br>reflected XSS if the <code>search</code> parameter is later rendered unsafely server-side.<br> <strong><a href='https://github.com/mitchdesigns-com/exception/pull/163/files#diff-8cf3a4920316bdab4d3a94032637df4bf6c2a0f528976c3675342921491984a7R7-R11'>dashboard.js [7-11]</a></strong><br>

<details open><summary>Referred Code</summary>

```javascript
function search(ele) {
    if (window.event && window.event.key === 'Enter') {
        // alert(ele.value); 
        window.location.href = dashboardBaseUrl + "?search=" + ele.value;
    }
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
<tr><td rowspan=3>🟢</td><td>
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
<tr><td>
<details><summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=2>🔴</td>
<td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/163/files#diff-3045d790200c775be308e0ef083de437ab10614770740c4fd0d79cb24cd77fbaR8-R18'><strong>Unhandled route parsing</strong></a>: The router derives <code>$request_path</code> directly from <code>$_SERVER[&#x27;REQUEST_URI&#x27;]</code> <br>(including any query string) and splits on <code>/</code>, which can mis-parse segments like <br><code>branch?patch=day</code> and cause unexpected routing failures without a fallback or error <br>handling.<br>
<details open><summary>Referred Code</summary>

```php
$request_path = trim($_SERVER['REQUEST_URI'], '/');

// Check if this is a dashboard request
if (strpos($request_path, 'dashboard') !== 0) {
    return;
}

// Extract the segment after 'dashboard/'
$parts = explode('/', $request_path);
$segment = isset($parts[1]) && !empty($parts[1]) ? $parts[1] : 'branch';

```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/163/files#diff-8cf3a4920316bdab4d3a94032637df4bf6c2a0f528976c3675342921491984a7R7-R19'><strong>Missing URL encoding</strong></a>: User-controlled input (<code>ele.value</code> and <code>this.value</code>) is concatenated into <code>window.location.href</code> <br>without validation or <code>encodeURIComponent</code>, risking malformed URLs and potential injection <br>into downstream consumers of query parameters.<br>
<details open><summary>Referred Code</summary>

```javascript
function search(ele) {
    if (window.event && window.event.key === 'Enter') {
        // alert(ele.value); 
        window.location.href = dashboardBaseUrl + "?search=" + ele.value;
    }
}

$("#category").on("change", function () {
    if (this.value == '') {
        window.location.href = dashboardBaseUrl;
    } else {
        window.location.href = dashboardBaseUrl + "?page=1&cat=" + this.value;
    }
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/163/files#diff-8cf3a4920316bdab4d3a94032637df4bf6c2a0f528976c3675342921491984a7R144-R144'><strong>Debug console logging</strong></a>: A <code>console.log</code> statement was added which may be inappropriate for production environments <br>and can unintentionally expose runtime details depending on deployment practices.<br>
<details open><summary>Referred Code</summary>

```javascript
console.log("Dashboard Js Is Loaded");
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

### qodo-code-review[bot] · 2026-01-08T13:20:25Z
## PR Code Suggestions ✨

<!-- e6e990a -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Implement translations using a standard framework</summary>

___

**Replace the hardcoded translation arrays with WordPress's standard localization <br>functions, like <code>date_i18n()</code>, and manage translations with <code>.po</code> and <code>.mo</code> files. <br>This improves scalability and aligns with platform best practices.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/exception/pull/163/files#diff-72d4fc4f87b02f2d5c98ff7f822bac4a61174960575c4e64ad27b6cfbf759f1aR69-R92">dashboard/components/analytics-bar.php [69-92]</a>
</summary>



```php
$monthTranslations = [
    'January' => 'يناير',
    'February' => 'فبراير',
    'March' => 'مارس',
    'April' => 'أبريل',
    'May' => 'مايو',
    'June' => 'يونيو',
    'July' => 'يوليو',
    'August' => 'أغسطس',
    'September' => 'سبتمبر',

 ... (clipped 14 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// dashboard/components/analytics-bar.php

$monthTranslations = [
    'January' => 'يناير',
    'February' => 'فبراير',
    // ...
];

// ...

if ($_GET['patch'] == 'day') {
    $currentDay = $dayTranslations[date('l')];
    $currentMonth = $monthTranslations[date('F')];
    $currentDateArabic = $currentDay . ' ' . date('j') . ' ' . $currentMonth . ' ' . date('Y');
    echo $currentDateArabic;
}

```



#### After:
```php
// dashboard/components/analytics-bar.php
// (Translation arrays are removed)
// Assumes WordPress locale is set to 'ar' via load_theme_textdomain() or similar

// ...

if ($_GET['patch'] == 'day') {
    // Use WordPress's built-in date internationalization function
    $currentDateArabic = date_i18n('l j F Y');
    echo $currentDateArabic;
} else if (!isset($_GET['patch'])) {
    $translatedMonth = date_i18n('F');
    echo "خلال شهر " . $translatedMonth;
}

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies that hardcoding translation arrays is not a scalable practice and proposes using the standard WordPress internationalization framework, which is a critical improvement for maintainability.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=3>Possible issue</td>
<td>



<details><summary>Strip query string from request path</summary>

___

**Fix a routing bug by stripping the query string from the request URI before <br>parsing the path. Use <code>parse_url()</code> to ensure routes match correctly even when URL <br>parameters are present.**

[dashboard/router.php [8-17]](https://github.com/mitchdesigns-com/exception/pull/163/files#diff-3045d790200c775be308e0ef083de437ab10614770740c4fd0d79cb24cd77fbaR8-R17)

```diff
-$request_path = trim($_SERVER['REQUEST_URI'], '/');
-$parts = explode('/', $request_path);
-$segment = isset($parts[1]) && !empty($parts[1]) ? $parts[1] : 'branch';
+$request_path = trim(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), '/');
+$parts        = explode('/', $request_path);
+$segment      = isset($parts[1]) && !empty($parts[1]) ? $parts[1] : 'branch';
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This suggestion fixes a significant bug where URLs with query parameters would fail to match their routes. Using `parse_url` is the correct and robust way to handle this, preventing broken navigation.


</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Prevent errors from missing translations</summary>

___

**Prevent potential "Undefined index" errors when translating dates by providing a <br>fallback value. Use the null coalescing operator (<code>??</code>) to default to the English <br>date part if an Arabic translation is not found.**

[dashboard/components/analytics-bar.php [140-164]](https://github.com/mitchdesigns-com/exception/pull/163/files#diff-72d4fc4f87b02f2d5c98ff7f822bac4a61174960575c4e64ad27b6cfbf759f1aR140-R164)

```diff
-$translatedMonth = $monthTranslations[$currentMonth]; // Get the Arabic translation of the current month
+$translatedMonth = $monthTranslations[$currentMonth] ?? $currentMonth; // Get the Arabic translation of the current month
 ...
-$currentDay = $dayTranslations[date('l')]; // Get the Arabic translation of the current day
-$currentMonth = $monthTranslations[date('F')]; // Get the Arabic translation of the current month
+$currentDay = $dayTranslations[date('l')] ?? date('l'); // Get the Arabic translation of the current day
+$currentMonth = $monthTranslations[date('F')] ?? date('F'); // Get the Arabic translation of the current month
 ...
-$previousMonthArabic = $monthTranslations[$previousMonth]; // Get the Arabic translation of the previous month
+$previousMonthArabic = $monthTranslations[$previousMonth] ?? $previousMonth; // Get the Arabic translation of the previous month
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: This suggestion correctly identifies a potential "Undefined index" error if the server locale is not English, which would break date display. Using the null coalescing operator (`??`) provides a robust fallback, preventing crashes and ensuring functionality.


</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Fix non-standard event handling logic</summary>

___

**Improve cross-browser compatibility in the search function's event handling. <br>Pass the <code>event</code> object as a function argument instead of relying on the <br>non-standard <code>window.event</code>.**

[dashboard/dashboard.js [7-12]](https://github.com/mitchdesigns-com/exception/pull/163/files#diff-8cf3a4920316bdab4d3a94032637df4bf6c2a0f528976c3675342921491984a7R7-R12)

```diff
-function search(ele) {
-    if (window.event && window.event.key === 'Enter') {
+function search(ele, event) {
+    if (event.key === 'Enter') {
         // alert(ele.value); 
         window.location.href = dashboardBaseUrl + "?search=" + ele.value;
     }
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=3 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies that using `window.event` is not cross-browser compatible and proposes a standard, more reliable approach. This improves the robustness of the search functionality.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>Security</td>
<td>



<details><summary>Encode search query parameter</summary>

___

**Enhance security by encoding the user-provided search value before adding it to <br>a URL. Use <code>encodeURIComponent()</code> to prevent malformed URLs and potential <br>injection attacks.**

[dashboard/dashboard.js [10]](https://github.com/mitchdesigns-com/exception/pull/163/files#diff-8cf3a4920316bdab4d3a94032637df4bf6c2a0f528976c3675342921491984a7R10-R10)

```diff
-window.location.href = dashboardBaseUrl + "?search=" + ele.value;
+window.location.href = dashboardBaseUrl + "?search=" + encodeURIComponent(ele.value);
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=4 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This suggestion addresses a security vulnerability by recommending URL encoding for user input. This prevents malformed URLs and potential injection attacks, which is a critical improvement.


</details></details></td><td align=center>High

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
