# mitchdesigns-com/Ecral-be #525 — make minimum deposit percentage configurable

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/525
- **اتعمل:** 2025-11-06T15:42:48Z · **آخر تحديث:** 2025-11-09T09:44:26Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-11-06T15:43:18Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/ae728c6e514ec2c5145d69ea213bd3aff3687527 -->
#### (Compliance updated until commit https://github.com/mitchdesigns-com/Ecral-be/commit/ae728c6e514ec2c5145d69ea213bd3aff3687527)
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td>🟢</td><td><details><summary><strong>No security concerns identified</strong></summary>
No security vulnerabilities detected by AI analysis. Human verification advised for critical code.
</details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary>🎫 <strong>No ticket provided </summary></strong>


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

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/525/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R358-R379'><strong>Missing Audit Logs</strong></a>: New calculations and booking updates (including payment-related minimum deposit values) <br>are performed without explicit audit logging of the action context, user, and outcome in <br>the added lines.<br>
<details open><summary>Referred Code</summary>

```php
public function calculateBookingTotal($request)
{
    try {
        $calculationResult = $this->calculate_limousine_booking($request);
        $subtotal = $calculationResult['subtotal'];
        $extrasAmount = $calculationResult['extra_amount'];
        $taxes = $subtotal * 0.14;


        $totalAmount = $subtotal + $extrasAmount + $taxes;
        $minDepositPercentage = SystemConfiguration::where('field_key', 'payment_min_deposit_percentage')->value('field_value') ?? 30;
        $minDepositAmount = round($totalAmount * ($minDepositPercentage / 100), 2);

        $responseData = [
            'total_amount' => $totalAmount,
            'taxes' => $taxes,
            'subtotal' => $subtotal,
            'extras_fees' => $extrasAmount,
            'currency' => 'EGP',
            'min_deposit_percentage' => (int) $minDepositPercentage,
            'min_deposit_amount' => $minDepositAmount,


 ... (clipped 1 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/525/files#diff-985fe4d6bf176ff4ea9ef355e673bb9451546921c98d0115b3ab23baadb706f6R78-R86'><strong>Edge Case Handling</strong></a>: The new minimum deposit calculation does not validate that the configured percentage is a <br>valid numeric within expected bounds (e.g., 0–100), which could cause incorrect validation <br>behavior.<br>
<details open><summary>Referred Code</summary>

```php
$minDepositPercentage = SystemConfiguration::where('field_key', 'payment_min_deposit_percentage')->value('field_value') ?? 30;
$minimumDeposit = round($total * ($minDepositPercentage / 100), 2);
if ($paid < $minimumDeposit) {
    $fail(__('Booking::validation.minimum_deposit_required', [
        'percentage' => $minDepositPercentage,
        'minimum_amount' => number_format($minimumDeposit, 2),
        'currency' => 'EGP'
    ]));
}
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/525/files#diff-d2ff4dab2f3850c3b0e5436cce981e8c4ece5d47b2e008cfa3c9c78ef8dae4c7R365-R373'><strong>Config Input Trust</strong></a>: The code trusts <code>SystemConfiguration</code> value for <code>payment_min_deposit_percentage</code> without <br>sanitizing or constraining it to a safe numeric range, which could allow misconfiguration <br>to affect validation logic.<br>
<details open><summary>Referred Code</summary>

```php
$minDepositPercentage = SystemConfiguration::where('field_key', 'payment_min_deposit_percentage')->value('field_value') ?? 30;
$minimumDeposit = round($total * ($minDepositPercentage / 100), 2);
if ($paid < $minimumDeposit) {
    $fail(__('Booking::validation.minimum_deposit_required', [
        'percentage' => $minDepositPercentage,
        'minimum_amount' => number_format($minimumDeposit, 2),
        'currency' => 'EGP'
    ]));
}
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

___

#### Previous compliance checks

<details>
<summary>Compliance check up to commit <a href='https://github.com/mitchdesigns-com/Ecral-be/commit/ae728c6e514ec2c5145d69ea213bd3aff3687527'>ae728c6</a></summary><br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=4>⚪</td>
<td><details><summary><strong>Hardcoded currency
</strong></summary><br>

<b>Description:</b> The currency code 'EGP' is hardcoded in validation messages, risking incorrect currency <br>display if system currency differs from EGP.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/525/files#diff-d2ff4dab2f3850c3b0e5436cce981e8c4ece5d47b2e008cfa3c9c78ef8dae4c7R365-R373'>LimousineBookingCreateRequest.php [365-373]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$minDepositPercentage = SystemConfiguration::where('field_key', 'payment_min_deposit_percentage')->value('field_value') ?? 30;
$minimumDeposit = round($total * ($minDepositPercentage / 100), 2);
if ($paid < $minimumDeposit) {
    $fail(__('Booking::validation.minimum_deposit_required', [
        'percentage' => $minDepositPercentage,
        'minimum_amount' => number_format($minimumDeposit, 2),
        'currency' => 'EGP'
    ]));
}
```

</details></details></td></tr>
<tr><td><details><summary><strong>Currency mismatch
</strong></summary><br>

<b>Description:</b> The response includes hardcoded 'EGP' currency while configuration seed sets default <br>currency to 'USD', which may cause inconsistent client-side assumptions and potential <br>payment mismatches.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/525/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R371-R379'>LimousineBookingService.php [371-379]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$responseData = [
    'total_amount' => $totalAmount,
    'taxes' => $taxes,
    'subtotal' => $subtotal,
    'extras_fees' => $extrasAmount,
    'currency' => 'EGP',
    'min_deposit_percentage' => (int) $minDepositPercentage,
    'min_deposit_amount' => $minDepositAmount,
];
```

</details></details></td></tr>
<tr><td><details><summary><strong>Unvalidated config input
</strong></summary><br>

<b>Description:</b> The minimum deposit percentage is read from configuration without validation or bounds <br>checking, allowing extreme values (e.g., 0 or >100) that could weaken required prepayment <br>controls.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/525/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R373-R376'>RentalBookingService.php [373-376]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$minDepositPercentage = SystemConfiguration::where('field_key', 'payment_min_deposit_percentage')->value('field_value') ?? 30;
$minDepositAmount = round($calculatedData['total_amount'] * ($minDepositPercentage / 100), 2);
$calculatedData['min_deposit_percentage'] = (int) $minDepositPercentage;
$calculatedData['min_deposit_amount'] = $minDepositAmount;
```

</details></details></td></tr>
<tr><td><details><summary><strong>Unvalidated config input
</strong></summary><br>

<b>Description:</b> The minimum deposit percentage from configuration is used without sanitization, enabling <br>misconfiguration to set deposit below intended thresholds or exceed total.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/525/files#diff-cb7997a13f203c99c0f0899738d289ec5ddd39dc39b24740b68e571f17fc836dR280-R283'>RentalBookingService.php [280-283]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$minDepositPercentage = SystemConfiguration::where('field_key', 'payment_min_deposit_percentage')->value('field_value') ?? 30;
$minDepositAmount = round($calculatedData['total_amount'] * ($minDepositPercentage / 100), 2);
$calculatedData['min_deposit_percentage'] = (int) $minDepositPercentage;
$calculatedData['min_deposit_amount'] = $minDepositAmount;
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
<tr><td rowspan=3>🟢</td><td>
<details><summary><strong>Generic: Meaningful Naming and Self-Documenting Code</strong></summary><br>

**Objective:** Ensure all identifiers clearly express their purpose and intent, making code <br>self-documenting<br>

**Status:** Passed<br>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:** Passed<br>
</details></td></tr>
<tr><td>
<details><summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** Passed<br>
</details></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/525/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R358-R518'><strong>Missing audit logs</strong></a>: New critical actions that affect booking totals and payment thresholds (e.g., calculating <br>totals and updating extras which changes amount and status) were added without explicit <br>audit/event logging of actor, action, and outcome.<br>
<details open><summary>Referred Code</summary>

```php
public function calculateBookingTotal($request)
{
    try {
        $calculationResult = $this->calculate_limousine_booking($request);
        $subtotal = $calculationResult['subtotal'];
        $extrasAmount = $calculationResult['extra_amount'];
        $taxes = $subtotal * 0.14;


        $totalAmount = $subtotal + $extrasAmount + $taxes;
        $minDepositPercentage = SystemConfiguration::where('field_key', 'payment_min_deposit_percentage')->value('field_value') ?? 30;
        $minDepositAmount = round($totalAmount * ($minDepositPercentage / 100), 2);

        $responseData = [
            'total_amount' => $totalAmount,
            'taxes' => $taxes,
            'subtotal' => $subtotal,
            'extras_fees' => $extrasAmount,
            'currency' => 'EGP',
            'min_deposit_percentage' => (int) $minDepositPercentage,
            'min_deposit_amount' => $minDepositAmount,


 ... (clipped 140 lines)
```

</details></details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/525/files#diff-985fe4d6bf176ff4ea9ef355e673bb9451546921c98d0115b3ab23baadb706f6R78-R86'><strong>Edge cases missing</strong></a>: New minimum deposit logic does not validate that configuration percentage is within a safe <br>range (e.g., 0–100) or numeric, which may cause incorrect validation outcomes.<br>
<details open><summary>Referred Code</summary>

```php
$minDepositPercentage = SystemConfiguration::where('field_key', 'payment_min_deposit_percentage')->value('field_value') ?? 30;
$minimumDeposit = round($total * ($minDepositPercentage / 100), 2);
if ($paid < $minimumDeposit) {
    $fail(__('Booking::validation.minimum_deposit_required', [
        'percentage' => $minDepositPercentage,
        'minimum_amount' => number_format($minimumDeposit, 2),
        'currency' => 'EGP'
    ]));
}
```

</details></details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/525/files#diff-d2ff4dab2f3850c3b0e5436cce981e8c4ece5d47b2e008cfa3c9c78ef8dae4c7R365-R373'><strong>Unvalidated config</strong></a>: The <code>payment_min_deposit_percentage</code> is read from configuration and used in calculations <br>without validating type or bounds, which could allow unsafe values to affect payment <br>validation.<br>
<details open><summary>Referred Code</summary>

```php
$minDepositPercentage = SystemConfiguration::where('field_key', 'payment_min_deposit_percentage')->value('field_value') ?? 30;
$minimumDeposit = round($total * ($minDepositPercentage / 100), 2);
if ($paid < $minimumDeposit) {
    $fail(__('Booking::validation.minimum_deposit_required', [
        'percentage' => $minDepositPercentage,
        'minimum_amount' => number_format($minimumDeposit, 2),
        'currency' => 'EGP'
    ]));
}
```

</details></details></td></tr>

<tr><td align="center" colspan="2">

<!-- placeholder --> <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
</details>

### qodo-code-review[bot] · 2025-11-06T15:44:19Z
## PR Code Suggestions ✨

<!-- ae728c6 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Centralize duplicated configuration fetching logic</summary>

___

**The logic for fetching the minimum deposit percentage is duplicated across six <br>files using direct database queries. This should be centralized into a helper or <br>service in the <code>Setting</code> module to improve maintainability and adhere to the DRY <br>principle.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/525/files#diff-d2ff4dab2f3850c3b0e5436cce981e8c4ece5d47b2e008cfa3c9c78ef8dae4c7R365-R365">Modules/Booking/app/Http/Requests/LimousineBooking/Admin/LimousineBookingCreateRequest.php [365]</a>
</summary>



```php
                        $minDepositPercentage = SystemConfiguration::where('field_key', 'payment_min_deposit_percentage')->value('field_value') ?? 30;
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/525/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R368-R368">Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [368]</a>
</summary>



```php
            $minDepositPercentage = SystemConfiguration::where('field_key', 'payment_min_deposit_percentage')->value('field_value') ?? 30;
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In multiple Request and Service files...
class SomeRequestOrService
{
    public function someMethod()
    {
        // ...
        $minDepositPercentage = SystemConfiguration::where('field_key', 'payment_min_deposit_percentage')->value('field_value') ?? 30;
        $total = $this->input('payment_and_notes.total_amount');
        $minimumDeposit = round($total * ($minDepositPercentage / 100), 2);
        // ... more logic using the fetched value
    }
}

```



#### After:
```php
// In a new centralized service in the Setting module
class SystemConfigurationService
{
    public static function getMinDepositPercentage(): int
    {
        // Caching could be added here for performance
        return SystemConfiguration::where('field_key', 'payment_min_deposit_percentage')->value('field_value') ?? 30;
    }
}

// In multiple Request and Service files...
class SomeRequestOrService
{
    public function someMethod()
    {
        // ...
        $minDepositPercentage = SystemConfigurationService::getMinDepositPercentage();
        $total = $this->input('payment_and_notes.total_amount');
        $minimumDeposit = round($total * ($minDepositPercentage / 100), 2);
        // ... more logic using the fetched value
    }
}

```




<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a significant violation of the DRY principle, as the same database query for a configuration value is repeated in six different files, which will complicate future maintenance.


</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] More <!-- /improve --more_suggestions=true -->

</td><td></td></tr></tbody></table>
