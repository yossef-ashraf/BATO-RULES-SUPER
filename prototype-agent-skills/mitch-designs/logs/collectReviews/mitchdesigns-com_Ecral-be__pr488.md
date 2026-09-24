# mitchdesigns-com/Ecral-be #488 — feat(user-points): Add user points tracking and retrieval functionality

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/488
- **اتعمل:** 2025-10-30T15:22:11Z · **آخر تحديث:** 2025-11-03T11:54:03Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 1 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-11-03T11:54:03Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/05afb93c7741d52a75ee12b2b5cd48af1383e7ff -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details><summary><strong>Inconsistent API response
</strong></summary><br>

<b>Description:</b> The getPoints controller method returns an error response on failure but does not return a <br>success response, which may expose internal behavior or cause inconsistent API responses <br>that clients could exploit to infer user existence or authentication states.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/488/files#diff-69d58fdc27b5d137c84354708b3ac3415514c155e80003bbbefaa661b9c7c9d9R39-R46'>AuthenticationController.php [39-46]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
public function getPoints()
{
    $data = $this->authenticationService->getUserPoints();

    if ($data['error']) {
        return $this->apiResponse(401, $data['message']);
    }
}
```

</details></details></td></tr>
<tr><td><details><summary><strong>Race condition on balance
</strong></summary><br>

<b>Description:</b> Points updates occur without locking or concurrency controls, so simultaneous addPoints <br>calls can race and produce incorrect balances and totals, enabling balance manipulation.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/488/files#diff-9b61cf5a07b46de3ee1728d05bef74c6bd51722895eb25574293b129854ab802R72-R111'>UserPointsHistoryService.php [72-111]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
public function addPoints($userId, $points, $description, $referenceType = null, $referenceId = null, $expiresAt = null)
{
    try {
        DB::beginTransaction();

        $user = $this->userRepository->findById($userId);
        if (!$user) {
            return [
                'data' => null,
                'error' => true,
                'message' => 'User not found'
            ];
        }

        $historyData = [
            'user_id' => $userId,
            'points' => $points,
            'total_points_after' => $user->points + $points,
            'description' => $description,
            'expires_at' => $expiresAt ?: now()->addYear()
        ];


 ... (clipped 19 lines)
```

</details></details></td></tr>
<tr><td><details><summary><strong>Authentication/authorization assumptions
</strong></summary><br>

<b>Description:</b> The /auth/points endpoint is exposed under JwtMiddleware only; if JwtMiddleware does not <br>enforce proper scopes or CSRF protections for state-changing actions elsewhere, token <br>leakage could allow unauthorized data access—verify middleware rigor and token handling.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/488/files#diff-f180f3077a450807a8e2cf26065a0e8d19ce7c199db0d007f99c8a5bd7c6abe1R20-R23'>api.php [20-23]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
Route::middleware(['JwtMiddleware'])->group(function () {
    Route::post('/logout', [AuthenticationController::class, 'logout']);
    Route::get('/points', [AuthenticationController::class,'getPoints']);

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
<tr><td rowspan=1>🟢</td><td>
<details><summary><strong>Generic: Meaningful Naming and Self-Documenting Code</strong></summary><br>

**Objective:** Ensure all identifiers clearly express their purpose and intent, making code <br>self-documenting<br>

**Status:** Passed<br>
</details></td></tr>
<tr><td rowspan=2>🔴</td>
<td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/488/files#diff-9b61cf5a07b46de3ee1728d05bef74c6bd51722895eb25574293b129854ab802R103-R109'><strong>Leaky Errors</strong></a>: The catch block returns the raw exception message in the response (&#x27;Failed to add <br>points: &#x27; . $e-&gt;getMessage()), exposing internal details and lacking safe, <br>actionable context for users.<br>
<details open><summary>Referred Code</summary>

```php
} catch (\Exception $e) {
    DB::rollBack();
    return [
        'data' => null,
        'error' => true,
        'message' => 'Failed to add points: ' . $e->getMessage()
    ];
```

</details></details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/488/files#diff-9b61cf5a07b46de3ee1728d05bef74c6bd51722895eb25574293b129854ab802R103-R109'><strong>Sensitive Details</strong></a>: User-facing error includes exception message content which may reveal internal system <br>details to the end-user in &#x27;addPoints&#x27;.<br>
<details open><summary>Referred Code</summary>

```php
} catch (\Exception $e) {
    DB::rollBack();
    return [
        'data' => null,
        'error' => true,
        'message' => 'Failed to add points: ' . $e->getMessage()
    ];
```

</details></details></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/488/files#diff-f180f3077a450807a8e2cf26065a0e8d19ce7c199db0d007f99c8a5bd7c6abe1R21-R23'><strong>Missing Auditing</strong></a>: The new points retrieval endpoint and points mutations lack explicit audit logging of <br>access or changes, making it unclear if critical actions are recorded with user, <br>timestamp, and outcome.<br>
<details open><summary>Referred Code</summary>

```php
Route::post('/logout', [AuthenticationController::class, 'logout']);
Route::get('/points', [AuthenticationController::class,'getPoints']);

```

</details></details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/488/files#diff-9b61cf5a07b46de3ee1728d05bef74c6bd51722895eb25574293b129854ab802R72-R110'><strong>No Logging</strong></a>: No structured or secure logging is present for points operations or errors, making it <br>unclear whether sensitive data is avoided and whether logs are usable for auditing.<br>
<details open><summary>Referred Code</summary>

```php
public function addPoints($userId, $points, $description, $referenceType = null, $referenceId = null, $expiresAt = null)
{
    try {
        DB::beginTransaction();

        $user = $this->userRepository->findById($userId);
        if (!$user) {
            return [
                'data' => null,
                'error' => true,
                'message' => 'User not found'
            ];
        }

        $historyData = [
            'user_id' => $userId,
            'points' => $points,
            'total_points_after' => $user->points + $points,
            'description' => $description,
            'expires_at' => $expiresAt ?: now()->addYear()
        ];


 ... (clipped 18 lines)
```

</details></details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/488/files#diff-69d58fdc27b5d137c84354708b3ac3415514c155e80003bbbefaa661b9c7c9d9R39-R46'><strong>Input Validation</strong></a>: The new points retrieval and addition paths show no explicit validation or authorization <br>checks beyond authentication to ensure parameters like $points and $userId are validated <br>and authorized.<br>
<details open><summary>Referred Code</summary>

```php
public function getPoints()
{
    $data = $this->authenticationService->getUserPoints();

    if ($data['error']) {
        return $this->apiResponse(401, $data['message']);
    }
}
```

</details></details></td></tr>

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
