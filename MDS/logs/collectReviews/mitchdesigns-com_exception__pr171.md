# mitchdesigns-com/exception #171 — Revert "refactor(dashboard): improve router implementation and URL parsing"

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/exception/pull/171
- **اتعمل:** 2026-01-08T14:58:03Z · **آخر تحديث:** 2026-01-08T15:07:40Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-08T14:58:40Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/exception/commit/af94eef3315de2fc97bac76f1129cc8d36540764 -->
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
<details><summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=3>🔴</td>
<td><details>
<summary><strong>Generic: Meaningful Naming and Self-Documenting Code</strong></summary><br>

**Objective:** Ensure all identifiers clearly express their purpose and intent, making code <br>self-documenting<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/171/files#diff-8cf3a4920316bdab4d3a94032637df4bf6c2a0f528976c3675342921491984a7R1-R6'><strong>Unclear variable naming</strong></a>: The new variable name <code>full_quries</code> is misspelled and reduces <br>readability/self-documentation.<br>
<details open><summary>Referred Code</summary>

```javascript
var full_quries = window.location.search;
var all_params = new URLSearchParams(full_quries);

// Get base URL from current location
var dashboardBaseUrl = window.location.origin + '/dashboard/branch';

```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/171/files#diff-8cf3a4920316bdab4d3a94032637df4bf6c2a0f528976c3675342921491984a7R26-R138'><strong>Missing AJAX error handling</strong></a>: New AJAX requests add only <code>success</code> handlers and omit <code>error</code>/<code>fail</code> handling, which can lead <br>to silent failures and poor diagnosability on network/server errors.<br>
<details open><summary>Referred Code</summary>

```javascript
$("#login-branch").on("submit", function (e) {

    e.preventDefault();
    $.ajax({
        type: 'POST',
        dataType: 'JSON',
        url: mitch_ajax_url,
        data: {
            action: "MD_custom_dashboard_login",
            form_data: $(this).serialize(),
        },
        success: function (data) {
            if (data.status == 'error') {
                $('.message').html(data.msg);
                $('.error_msg').addClass('show');
            } else {
                window.location.href = window.location.origin + '/dashboard/branch';
            }


        }


 ... (clipped 92 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/171/files#diff-8cf3a4920316bdab4d3a94032637df4bf6c2a0f528976c3675342921491984a7R7-R20'><strong>Unencoded URL parameters</strong></a>: The new redirects build query strings from user-controlled values (e.g., <code>ele.value</code>, <br><code>this.value</code>) without <code>encodeURIComponent</code>, enabling malformed URLs and potential injection <br>into URLs.<br>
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

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/171/files#diff-8cf3a4920316bdab4d3a94032637df4bf6c2a0f528976c3675342921491984a7R144-R144'><strong>Production console logging</strong></a>: The added <code>console.log(&quot;Dashboard Js Is Loaded&quot;)</code> may create unnecessary <br>production logging and should be verified as acceptable for the deployment environment.<br>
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

### qodo-code-review[bot] · 2026-01-08T14:59:47Z
## PR Code Suggestions ✨

<!-- af94eef -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Fix routing logic for URLs with query parameters</summary>

___

**Fix the routing logic to correctly handle URLs with query parameters by <br>stripping the query string from the request URI before parsing the path segment.**

[dashboard/router.php [15-17]](https://github.com/mitchdesigns-com/exception/pull/171/files#diff-3045d790200c775be308e0ef083de437ab10614770740c4fd0d79cb24cd77fbaR15-R17)

```diff
 // Extract the segment after 'dashboard/'
-$parts = explode('/', $request_path);
+$request_path_only = strtok($request_path, '?');
+$parts = explode('/', $request_path_only);
 $segment = isset($parts[1]) && !empty($parts[1]) ? $parts[1] : 'branch';
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a functional bug in the new routing logic where URLs with query parameters would fail, and it provides a valid fix.

</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Use event parameter and encode input</summary>

___

**Refactor the <code>search</code> function to accept the <code>event</code> object as a parameter and use <br><code>encodeURIComponent()</code> on the search value to handle special characters.**

[dashboard/dashboard.js [7-12]](https://github.com/mitchdesigns-com/exception/pull/171/files#diff-8cf3a4920316bdab4d3a94032637df4bf6c2a0f528976c3675342921491984a7R7-R12)

```diff
-function search(ele) {
-    if (window.event && window.event.key === 'Enter') {
-        // alert(ele.value); 
-        window.location.href = dashboardBaseUrl + "?search=" + ele.value;
+function search(ele, event) {
+    if (event.key === 'Enter') {
+        window.location.href = dashboardBaseUrl + "?search=" + encodeURIComponent(ele.value);
     }
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion improves code quality by using the standard `event` object and enhances security and robustness by correctly encoding user input for the URL.

</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
