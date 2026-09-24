# mitchdesigns-com/Ecral-be #667 — refactor(booking): reorder discount application logic and add zero-amount safeguards

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/667
- **اتعمل:** 2025-12-01T14:33:55Z · **آخر تحديث:** 2025-12-01T14:50:05Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-12-01T14:34:20Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/57f3946fae165a349af62366a009a5f84ee32a4e -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details><summary><strong>Authorization check
</strong></summary><br>

<b>Description:</b> Potential information exposure via business logic timing: using <code>Auth::user()</code> inside <br>pricing flow may leak wallet balance inference (via observable discount amounts) to <br>clients if the calculated <code>walletDiscount</code> or post-discount totals are returned to <br>unauthenticated or different-user contexts; ensure the user is authenticated, authorized <br>for this booking, and that wallet-based discounts are not exposed across users.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/667/files#diff-28acbd76959b9d1283fb221ddcc40b38c6e9492e1f4ec8002a3ecbadd6ff6110R114-R118'>HasPricingRentalCalculation.php [114-118]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
if (isset($data['use_wallet']) && ($data['use_wallet'] === true || $data['use_wallet'] === 'true')) {
    $customer = Auth::user();
    if ($customer && $customer->wallet > 0) {
        $walletDiscount = min($customer->wallet, $totalAmount);
        $totalAmount -= $walletDiscount;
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
<tr><td rowspan=3>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/667/files#diff-28acbd76959b9d1283fb221ddcc40b38c6e9492e1f4ec8002a3ecbadd6ff6110R107-R123'><strong>Missing audit logs</strong></a>: The new discount application and wallet usage logic modifies monetary amounts without <br>adding any audit or action logs capturing user, action, and outcome.<br>
<details open><summary>Referred Code</summary>

```php
    // Apply promo code discount
    $totalAmount -= $promoCodeDiscount;
}

// Ensure total doesn't go below zero after promo code
$totalAmount = max(0, $totalAmount);
$walletDiscount = 0;
if (isset($data['use_wallet']) && ($data['use_wallet'] === true || $data['use_wallet'] === 'true')) {
    $customer = Auth::user();
    if ($customer && $customer->wallet > 0) {
        $walletDiscount = min($customer->wallet, $totalAmount);
        $totalAmount -= $walletDiscount;
    }
}
$totalAmount = max(0, $totalAmount);
$minDepositPercentage = (int) SystemConfiguration::where('field_key', 'payment_min_deposit_percentage')->value('field_value') ?? 30;
$minDepositAmount = round($totalAmount * ($minDepositPercentage / 100), 2);
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/667/files#diff-28acbd76959b9d1283fb221ddcc40b38c6e9492e1f4ec8002a3ecbadd6ff6110R114-R123'><strong>Missing null checks</strong></a>: Access to Auth::user() and SystemConfiguration value retrieval lacks explicit null/empty <br>handling or fallback beyond simple defaulting, which may miss edge failures in runtime.<br>
<details open><summary>Referred Code</summary>

```php
if (isset($data['use_wallet']) && ($data['use_wallet'] === true || $data['use_wallet'] === 'true')) {
    $customer = Auth::user();
    if ($customer && $customer->wallet > 0) {
        $walletDiscount = min($customer->wallet, $totalAmount);
        $totalAmount -= $walletDiscount;
    }
}
$totalAmount = max(0, $totalAmount);
$minDepositPercentage = (int) SystemConfiguration::where('field_key', 'payment_min_deposit_percentage')->value('field_value') ?? 30;
$minDepositAmount = round($totalAmount * ($minDepositPercentage / 100), 2);
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/667/files#diff-28acbd76959b9d1283fb221ddcc40b38c6e9492e1f4ec8002a3ecbadd6ff6110R114-R121'><strong>Input assumptions</strong></a>: The new logic relies on $data[&#x27;use_wallet&#x27;] string/boolean values without <br>explicit normalization or validation of external input before use.<br>
<details open><summary>Referred Code</summary>

```php
if (isset($data['use_wallet']) && ($data['use_wallet'] === true || $data['use_wallet'] === 'true')) {
    $customer = Auth::user();
    if ($customer && $customer->wallet > 0) {
        $walletDiscount = min($customer->wallet, $totalAmount);
        $totalAmount -= $walletDiscount;
    }
}
$totalAmount = max(0, $totalAmount);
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

### qodo-code-review[bot] · 2025-12-01T14:35:18Z
## PR Code Suggestions ✨

<!-- 57f3946 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>General</td>
<td>



<details><summary>Remove redundant zero-amount safeguard</summary>

___

**Remove the redundant <code>max(0, $totalAmount)</code> call after applying the wallet <br>discount, as the logic already ensures the total amount will not be negative.**

[Modules/Booking/app/Traits/HasPricingRentalCalculation.php [114-121]](https://github.com/mitchdesigns-com/Ecral-be/pull/667/files#diff-28acbd76959b9d1283fb221ddcc40b38c6e9492e1f4ec8002a3ecbadd6ff6110R114-R121)

```diff
 if (isset($data['use_wallet']) && ($data['use_wallet'] === true || $data['use_wallet'] === 'true')) {
     $customer = Auth::user();
     if ($customer && $customer->wallet > 0) {
         $walletDiscount = min($customer->wallet, $totalAmount);
         $totalAmount -= $walletDiscount;
     }
 }
-$totalAmount = max(0, $totalAmount);
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=0 -->


<details><summary>Suggestion importance[1-10]: 5</summary>

__

Why: The suggestion correctly identifies a redundant line of code, as the logic preceding the final `max(0, $totalAmount)` call already ensures that `$totalAmount` will be non-negative.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
