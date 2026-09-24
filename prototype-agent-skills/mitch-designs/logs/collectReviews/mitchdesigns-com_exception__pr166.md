# mitchdesigns-com/exception #166 — fix(dashboard): disable canonical redirects and improve router initialization

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/exception/pull/166
- **اتعمل:** 2026-01-08T14:52:29Z · **آخر تحديث:** 2026-01-08T14:53:58Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-08T14:52:55Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/exception/commit/870d37e1f15425a4162553fb6f8333b71b42c8de -->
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
<tr><td rowspan=4>🟢</td><td>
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
<tr><td>
<details><summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** Passed<br>


> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=2>🔴</td>
<td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/166/files#diff-3045d790200c775be308e0ef083de437ab10614770740c4fd0d79cb24cd77fbaR6-R9'><strong>Missing edge-case guard</strong></a>: The new logic assumes <code>$_SERVER[&#x27;REQUEST_URI&#x27;]</code> is always set, which can trigger <br>notices or incorrect behavior in edge cases where it is missing or non-string.<br>
<details open><summary>Referred Code</summary>

```php
if (strpos($_SERVER['REQUEST_URI'], '/dashboard/') !== false) {
    return false;
}
return $redirect_url;
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/exception/pull/166/files#diff-3045d790200c775be308e0ef083de437ab10614770740c4fd0d79cb24cd77fbaR6-R9'><strong>Unvalidated external input</strong></a>: The filter checks raw <code>$_SERVER[&#x27;REQUEST_URI&#x27;]</code> without validating it is present <br>and a safe string, which is an external input and should be defensively validated before <br>use.<br>
<details open><summary>Referred Code</summary>

```php
if (strpos($_SERVER['REQUEST_URI'], '/dashboard/') !== false) {
    return false;
}
return $redirect_url;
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

### qodo-code-review[bot] · 2026-01-08T14:53:58Z
## PR Code Suggestions ✨

<!-- 870d37e -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Use WordPress Rewrite API for routing</summary>

___

**The current implementation, which disables canonical redirects and uses a <br>high-priority <code>init</code> hook, is fragile. A better approach is to use the standard <br>WordPress Rewrite API (<code>add_rewrite_rule</code>) and template hooks (<code>template_include</code>) <br>for more robust routing.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/exception/pull/166/files#diff-3045d790200c775be308e0ef083de437ab10614770740c4fd0d79cb24cd77fbaR2-R13">dashboard/router.php [2-13]</a>
</summary>



```php
// Fix: Disable canonical redirects for dashboard pages to prevent WP from guessing URLs
add_filter('redirect_canonical', 'MD_disable_canonical_redirect_for_dashboard');
function MD_disable_canonical_redirect_for_dashboard($redirect_url)
{
    if (strpos($_SERVER['REQUEST_URI'], '/dashboard/') !== false) {
        return false;
    }
    return $redirect_url;
}


 ... (clipped 2 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
<?php
// Disable canonical redirects for dashboard pages
add_filter('redirect_canonical', 'MD_disable_canonical_redirect_for_dashboard');
function MD_disable_canonical_redirect_for_dashboard($redirect_url)
{
    if (strpos($_SERVER['REQUEST_URI'], '/dashboard/') !== false) {
        return false; // Stop WP from "fixing" the URL
    }
    return $redirect_url;
}

// Call router on init with High Priority
add_action('init', 'MD_dashboard_router', 1);
function MD_dashboard_router() { ... }

```



#### After:
```php
<?php
function custom_rewrite_rules_init() {
    add_rewrite_rule(
        '^dashboard/([^/]*)/?$',
        'index.php?dashboard_page=$matches[1]',
        'top'
    );
}
add_action('init', 'custom_rewrite_rules_init');

function load_dashboard_template($template) {
    if (get_query_var('dashboard_page')) {
        $new_template = locate_template(['dashboard-template.php']);
        if ('' != $new_template) {
            return $new_template;
        }
    }
    return $template;
}
add_filter('template_include', 'load_dashboard_template');

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This suggestion addresses a fundamental architectural weakness in the PR's approach, proposing a more robust and standard WordPress solution that improves long-term stability and compatibility.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=2>General</td>
<td>



<details><summary>Extract request path before matching</summary>

___

**Parse the URI to use only its path component for the <code>strpos</code> check, avoiding <br>incorrect matches with query strings.**

[dashboard/router.php [6-8]](https://github.com/mitchdesigns-com/exception/pull/166/files#diff-3045d790200c775be308e0ef083de437ab10614770740c4fd0d79cb24cd77fbaR6-R8)

```diff
-if (strpos($_SERVER['REQUEST_URI'], '/dashboard/') !== false) {
+$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?: '';
+if (strpos($path, '/dashboard/') !== false) {
     return false;
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: This correctly identifies a potential bug where the check on `$_SERVER['REQUEST_URI']` could incorrectly match a query string, and the proposed fix using `parse_url` is robust.

</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Restrict filter to front‐end</summary>

___

**Add a check for <code>!is_admin()</code> to ensure the redirect filter only applies to <br>front-end requests.**

[dashboard/router.php [6-8]](https://github.com/mitchdesigns-com/exception/pull/166/files#diff-3045d790200c775be308e0ef083de437ab10614770740c4fd0d79cb24cd77fbaR6-R8)

```diff
-if (strpos($_SERVER['REQUEST_URI'], '/dashboard/') !== false) {
+if ( ! is_admin() && strpos($_SERVER['REQUEST_URI'], '/dashboard/') !== false) {
     return false;
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion to add an `!is_admin()` check is a good practice to prevent the filter from affecting the WordPress admin area, improving the code's robustness.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
