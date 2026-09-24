# mitchdesigns-com/Ecral-be #403 — feat(LimousineBookingService): enhance booking total calculation with detailed breakdown

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/403
- **اتعمل:** 2025-10-08T09:23:11Z · **آخر تحديث:** 2025-10-08T09:26:50Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-08T09:23:37Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/b50490027bddcd873d0553c9b14b519a453fc37b -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=1>🔴</td>
<td><details><summary><strong>Undefined variable usage
</strong></summary><br>

<b>Description:</b> Variable <code>$offerDiscount</code> is used in total calculation without being defined, which can <br>cause runtime errors or incorrect totals and expose error details to clients.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/403/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R332-R334'>LimousineBookingService.php [332-334]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$totalAmount = $subtotal + $extrasAmount + $taxes - $offerDiscount;
$responseData = [
    'total_amount' => $totalAmount,
```

</details></details></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details><summary><strong>Sensitive information exposure
</strong></summary><br>

<b>Description:</b> Returns raw exception messages to clients, potentially exposing sensitive internal <br>details; better to use generic messages while logging specifics.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/403/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R352-R353'>LimousineBookingService.php [352-353]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
    'message' => __('Booking::LimousineBooking.error').' '.$e->getMessage(),
];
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
<tr><td>⚪</td><td><details><summary><strong>No custom compliance provided</strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/'>guide</a> to enable custom compliance check.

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

### qodo-code-review[bot] · 2025-10-08T09:24:39Z
## PR Code Suggestions ✨

<!-- b504900 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Avoid exposing raw exception messages</summary>

___

**Avoid including raw exception messages in API error responses to prevent <br>security vulnerabilities. Instead, use generic error messages for the client and <br>log detailed errors on the server.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/403/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R352-R352">Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [352]</a>
</summary>



```php
                'message' => __('Booking::LimousineBooking.error').' '.$e->getMessage(),
```
</details>




### Solution Walkthrough:



#### Before:
```php
try {
    // ... calculation logic
} catch (Exception $e) {
    Log::error('Error calculating total amount: '.$e->getMessage());

    return [
        'data' => null,
        'error' => true,
        'message' => __('Booking::LimousineBooking.error').' '.$e->getMessage(),
    ];
}

```



#### After:
```php
try {
    // ... calculation logic
} catch (Exception $e) {
    Log::error('Error calculating total amount: '.$e->getMessage());

    return [
        'data' => null,
        'error' => true,
        'message' => __('Booking::LimousineBooking.error'),
    ];
}

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a critical security vulnerability introduced in the PR by exposing raw exception messages, which can leak sensitive application details.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>✅ <s>Initialize undefined variable before use</s></summary>

___

<details><summary><b>Suggestion Impact:</b></summary>Instead of initializing $offerDiscount, the commit removed $offerDiscount from the total calculation, avoiding the undefined variable usage error.


code diff:

```diff
-            $totalAmount = $subtotal + $extrasAmount + $taxes - $offerDiscount;
+
+            $totalAmount = $subtotal + $extrasAmount + $taxes ;
             $responseData = [
```

</details>


___

**Initialize the undefined variable <code>$offerDiscount</code> before its use in the total <br>amount calculation to prevent an error.**

[Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [332]](https://github.com/mitchdesigns-com/Ecral-be/pull/403/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R332-R332)

```diff
+$offerDiscount = $calculationResult['offer_discount'] ?? 0;
 $totalAmount = $subtotal + $extrasAmount + $taxes - $offerDiscount;
```


`[Suggestion processed]`


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies that the variable `$offerDiscount` is used without being defined, which would cause a PHP error and an incorrect total calculation.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Avoid hardcoding the tax rate</summary>

___

**Replace the hardcoded tax rate of <code>0.14</code> with a value from a configuration file to <br>improve maintainability.**

[Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [320]](https://github.com/mitchdesigns-com/Ecral-be/pull/403/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R320-R320)

```diff
-$taxes = $subtotal * 0.14;
+$taxRate = config('booking.tax_rate', 0.14);
+$taxes = $subtotal * $taxRate;
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 5</summary>

__

Why: The suggestion correctly points out that hardcoding the tax rate is poor practice; moving it to a configuration file improves maintainability.


</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
