# mitchdesigns-com/Ecral-be #400 — Feature/currency multi currency support

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/400
- **اتعمل:** 2025-10-07T16:56:11Z · **آخر تحديث:** 2025-10-12T14:35:26Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-07T16:56:52Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/44fd3fe7168da3a1dc12306bf96f3d67799e40e6 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=2>⚪</td>
<td><details><summary><strong>External API misuse
</strong></summary><br>

<b>Description:</b> External exchange rate API is called without authentication or request signing despite an <br>API key configuration, which may allow unauthenticated requests and make the integration <br>brittle or susceptible to misuse; ensure proper authenticated requests and error handling <br>based on provider requirements.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/400/files#diff-2b8e34d3ec009de80dc8e2717af00724c5f2fd0f8f45ae8f2c71d5dd9914bb9aR151-R177'>CurrencyService.php [151-177]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
public function updateExchangeRates()
{
    try {
        $baseCurrency = $this->currencyRepository->getBaseCurrency();
        if (! $baseCurrency) {
            return [
                'error' => true,
                'message' => __('Setting::lang.currency.base_not_found'),
            ];
        }
        $response = Http::timeout(30)->get("{$this->apiUrl}{$baseCurrency->code}");
        if (! $response->successful()) {
            return [
                'error' => true,
                'message' => __('Setting::lang.currency.api_failed'),
            ];
        }

        $data = $response->json();
        $rates = $data['rates'] ?? [];
        $this->currencyRepository->updateExchangeRates($rates);


 ... (clipped 6 lines)
```

</details></details></td></tr>
<tr><td><details><summary><strong>Hardcoded API key default
</strong></summary><br>

<b>Description:</b> A default exchange rate API key value is embedded via env fallback, risking accidental use <br>of a shared or placeholder key in non-local environments; require explicit configuration <br>without hardcoded defaults.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/400/files#diff-a7bf72e66282b81a3685555cf2fa6fbb80ba61953539e8d6e80b603eb58e0709R42-R45'>services.php [42-45]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
'exchange_rate' => [
    'api_key' => env('EXCHANGE_RATE_API_KEY','16a87f9eedbc79104b2c2966'),
    'api_url' => env('EXCHANGE_RATE_API_URL', 'https://api.exchangerate-api.com/v4/latest/'),
],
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

### qodo-code-review[bot] · 2025-10-07T16:58:42Z
## PR Code Suggestions ✨

<!-- 44fd3fe -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Booking prices are not converted</summary>

___

**The booking creation logic fails to convert calculated prices into the selected <br>currency. This should be fixed by integrating the new currency conversion <br>service into the price calculation flow before saving booking data.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/400/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R145-R153">Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [145-153]</a>
</summary>



```php
            $defaultCurrency = $this->currencyService->getDefaultCurrency();
            $currencyCode = $defaultCurrency ? $defaultCurrency->code : 'EGP';

            $bookingData = [
                'currency_code' => $currencyCode ,
                'limousine_class_id' => $serviceSelection['limousine_class_id'],
                'customer_id' => $request['customer_id'],
                'service_type' => $serviceType,
                'duration' => $serviceData['duration'] ?? null,
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/400/files#diff-b7ee227bb29387cc3528b5874e77e08abb72740509906247d3c1d30299f5a8b6R150-R161">Modules/Booking/app/Http/Services/Admin/RentalBookingService.php [150-161]</a>
</summary>



```php
            $defaultCurrency = $this->currencyService->getDefaultCurrency();
            $currencyCode = $defaultCurrency ? $defaultCurrency->code : 'EGP';

            $bookingData =  [
                'number' => $this->generateBookingNumber(),
                'customer_id' => $customerId,
                'rental_class_id' => $data['rental_class_id'],
                'currency_code' => $currencyCode ,
                // Pricing
                'total_amount' => $calculatedData['total_amount'],

 ... (clipped 2 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
class LimousineBookingService
{
    public function create($request)
    {
        // Price calculation is done without considering currency
        // For example, in a trait:
        // $total_amount = calculateLimousineBookingPrice($request);

        // The code gets the default currency, not the one from the request
        $defaultCurrency = $this->currencyService->getDefaultCurrency();
        $currencyCode = $defaultCurrency ? $defaultCurrency->code : 'EGP';

        // The booking is created with the unconverted amount
        $bookingData = [
            'currency_code' => $currencyCode,
            'total_amount' => $total_amount, // Incorrect if currencyCode is not the base currency
            // ...
        ];
        // ...
    }
}

```



#### After:
```php
class LimousineBookingService
{
    public function create($request)
    {
        // 1. Get the target currency from the request, or use default
        $currencyCode = $request['currency_code'] ?? $this->currencyService->getDefaultCurrency()->code;

        // 2. Calculate base price (assuming calculation logic returns base currency amounts)
        // $base_total_amount = calculateLimousineBookingPrice($request);

        // 3. Convert the price to the target currency
        $conversionResult = $this->currencyService->convert($base_total_amount, 'EGP', $currencyCode);
        $converted_total_amount = $conversionResult['data']['converted_amount'];

        // 4. Create booking with the correct, converted amount
        $bookingData = [
            'currency_code' => $currencyCode,
            'total_amount' => $converted_total_amount,
            // ...
        ];
        // ...
    }
}

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: This is a critical flaw that undermines the PR's goal of multi-currency support, as it stores incorrect booking amounts by failing to convert prices to the selected currency.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Ensure consistent return format<!-- not_implemented --></summary>

___

**Ensure the <code>convert</code> method returns a consistent data type. It should always <br>return an array, even when the <code>from</code> and <code>to</code> currencies are the same, to avoid <br>potential issues in the calling code.**

[Modules/Setting/app/Http/Services/Admin/CurrencyService.php [186-190]](https://github.com/mitchdesigns-com/Ecral-be/pull/400/files#diff-2b8e34d3ec009de80dc8e2717af00724c5f2fd0f8f45ae8f2c71d5dd9914bb9aR186-R190)

```diff
 public function convert($amount, $fromCurrency, $toCurrency)
 {
     if ($fromCurrency === $toCurrency) {
-        return $amount;
+        return [
+            'error' => false,
+            'data' => [
+                'original_amount' => $amount,
+                'from_currency' => $fromCurrency,
+                'to_currency' => $toCurrency,
+                'converted_amount' => $amount,
+                'exchange_rate' => 1,
+            ],
+        ];
     }
     ...
 }
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies that the `convert` method has inconsistent return types, which is a significant code quality issue. Standardizing the return format to always be an array makes the method's contract clearer and safer for consumers.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=2>General</td>
<td>



<details><summary>Use configurable timeout for API calls<!-- not_implemented --></summary>

___

**Replace the hardcoded API timeout value with a configurable one by using the <br><code>EXCHANGE_RATE_API_TIMEOUT</code> environment variable.**

[Modules/Setting/app/Http/Services/Admin/CurrencyService.php [161]](https://github.com/mitchdesigns-com/Ecral-be/pull/400/files#diff-2b8e34d3ec009de80dc8e2717af00724c5f2fd0f8f45ae8f2c71d5dd9914bb9aR161-R161)

```diff
-$response = Http::timeout(30)->get("{$this->apiUrl}{$baseCurrency->code}");
+$timeout = config('services.exchange_rate.timeout', 30);
+$response = Http::timeout($timeout)->get("{$this->apiUrl}{$baseCurrency->code}");
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly points out that the hardcoded timeout of `30` should be configurable, especially since an `EXCHANGE_RATE_API_TIMEOUT` variable was added to `.env.example` for this purpose.


</details></details></td><td align=center>Medium

</td></tr><tr><td>



<details><summary>Use configuration for currency fallback</summary>

___

**Replace the hardcoded 'EGP' currency fallback with a value from the <br>configuration to improve maintainability and consistency.**

[Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [145-146]](https://github.com/mitchdesigns-com/Ecral-be/pull/400/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R145-R146)

```diff
 $defaultCurrency = $this->currencyService->getDefaultCurrency();
-$currencyCode = $defaultCurrency ? $defaultCurrency->code : 'EGP';
+$currencyCode = $defaultCurrency ? $defaultCurrency->code : config('app.default_currency', 'EGP');
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=3 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly identifies that the hardcoded fallback `EGP` should be replaced with a configuration value, which aligns with the new `DEFAULT_CURRENCY` environment variable introduced in the PR, improving maintainability.


</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
