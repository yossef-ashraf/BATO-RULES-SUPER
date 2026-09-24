# mitchdesigns-com/orderbase-core #1748 — feat: Add a notification enable/disable setting to the admin panel 

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/1748
- **اتعمل:** 2026-01-15T15:54:35Z · **آخر تحديث:** 2026-01-19T12:04:38Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-01-15T15:55:25Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Titan-new/commit/01f9aaa5d8382ae50bc7677399cc69a18916e14f -->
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
<tr><td rowspan=3>🟢</td><td>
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

**Status:** <br><a href='https://github.com/mitchdesigns-com/Titan-new/pull/1748/files#diff-d5cde7456490b66a19382c3d4c8323c3e489c787cf388503108fda54204fe30fR31-R34'><strong>Null settings crash</strong></a>: The new <code>notification_enabled</code> guard dereferences <code>$settings-&gt;notification_enabled</code> without <br>a null-safe operator, which can throw if <code>SettingKV::getAllAsObject()</code> returns null and also <br>returns <code>false</code> without any context/logging.<br>
<details open><summary>Referred Code</summary>

```php
$settings = SettingKV::getAllAsObject();
if (!($settings->notification_enabled ?? false)) {
    return false;
}
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Titan-new/pull/1748/files#diff-d5cde7456490b66a19382c3d4c8323c3e489c787cf388503108fda54204fe30fR31-R33'><strong>Missing null-safe access</strong></a>: The new code assumes <code>$settings</code> is always an object and can be safely accessed, but <br><code>$settings-&gt;notification_enabled</code> will error if settings are missing/null, so the check <br>should use null-safe access (e.g., <code>$settings?-&gt;notification_enabled ?? false</code>) and/or <br>validate settings existence.<br>
<details open><summary>Referred Code</summary>

```php
$settings = SettingKV::getAllAsObject();
if (!($settings->notification_enabled ?? false)) {
    return false;
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=1>⚪</td>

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

### qodo-code-review[bot] · 2026-01-15T15:56:39Z
## PR Code Suggestions ✨

<!-- 01f9aaa -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Optimize database query for performance</summary>

___

**Optimize the database query in <code>sendBulkNotifications</code> by using <br><code>SettingKV::getValue()</code> to fetch only the <code>notification_enabled</code> setting, instead of <br>all settings with <code>SettingKV::getAllAsObject()</code>.**

[app/Services/Notifications/FirebaseService.php [29-71]](https://github.com/mitchdesigns-com/Titan-new/pull/1748/files#diff-d5cde7456490b66a19382c3d4c8323c3e489c787cf388503108fda54204fe30fR29-R71)

```diff
 public static function sendBulkNotifications(array $tokens, array $title, array $body, array $data = [], int $badge = 0, $language = 'en')
 {
-    $settings = SettingKV::getAllAsObject();
-    if (!($settings->notification_enabled ?? false)) {
+    $notificationsEnabled = SettingKV::getValue('notification_enabled', false);
+    if (!$notificationsEnabled) {
         return false;
     }
 
     self::init();
     $singleLanguageBody = $body[$language];
     $singleLanguageTitle = $title[$language];
     $notification = Notification::create($singleLanguageTitle, $singleLanguageBody);
     $apnsConfig = ApnsConfig::fromArray([
         'payload' => [
             'aps' => [
                 'badge' => $badge,
             ],
         ],
     ]);
     $message = CloudMessage::new()
         ->withNotification($notification)
         ->withData($data)
         ->withApnsConfig($apnsConfig);
 
     try {
         self::$messaging->sendMulticast($message, $tokens);
     } catch (MessagingException | FirebaseException $e) {
         // Log the error or handle it as needed
         // For now, we'll just return false
         return false;
     }
 
     return true;
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies a performance issue where all settings are fetched from the database instead of just the required one, and proposes an effective optimization using an existing helper method.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=2>General</td>
<td>



<details><summary>Use distinct colors for states</summary>

___

**Improve user experience by using distinct colors for the helper text of the <br>'Notification Enabled' toggle to clearly indicate whether the setting is enabled <br>(e.g., green) or disabled (e.g., red).**

[app/Filament/Resources/SettingResource/Pages/ManageSettings.php [317-319]](https://github.com/mitchdesigns-com/Titan-new/pull/1748/files#diff-67948881e8346fb21340c5b1f0fd8e066c909da2c7dc99c1834ae0c68074d9cdR317-R319)

```diff
-->helperText(fn(callable $get) => $get('notification_enabled')
-    ? new HtmlString('<span style="color:rgba(90,140,231,1);">Notification is enabled</span>')
-    : new HtmlString('<span style="color:rgba(90,140,231,1);">Notification is disabled</span>'))
+->helperText(function (callable $get) {
+    if ($get('notification_enabled')) {
+        return new HtmlString('<span style="color: #22c55e;">Notification is enabled</span>');
+    }
 
+    return new HtmlString('<span style="color: #ef4444;">Notification is disabled</span>');
+})
+
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: This is a valid UX improvement. Using distinct colors for the 'enabled' and 'disabled' states provides clearer visual feedback to the user, which the current implementation lacks.


</details></details></td><td align=center>Low

</td></tr><tr><td>



<details><summary>Conditional field visibility</summary>

___

**Conditionally hide the 'Firebase Config Json' textarea when notifications are <br>disabled by adding <code>->hidden(fn(callable $get) => !$get('notification_enabled'))</code>.**

[app/Filament/Resources/SettingResource/Pages/ManageSettings.php [321]](https://github.com/mitchdesigns-com/Titan-new/pull/1748/files#diff-67948881e8346fb21340c5b1f0fd8e066c909da2c7dc99c1834ae0c68074d9cdR321-R321)

```diff
-Forms\Components\Textarea::make('notification_config')->label('Firebase Config Json')->rows(20),
+Forms\Components\Textarea::make('notification_config')
+    ->label('Firebase Config Json')
+    ->rows(20)
+    ->hidden(fn(callable $get) => !$get('notification_enabled')),
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 5</summary>

__

Why: This is a good suggestion for improving the user interface by conditionally hiding the `notification_config` field when it is not relevant, which declutters the form and prevents user confusion.


</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
