# mitchdesigns-com/Ecral-be #451 — fix(CurrencyService): set default values for currency creation and update

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/451
- **اتعمل:** 2025-10-14T11:57:19Z · **آخر تحديث:** 2025-10-14T15:02:37Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-14T11:57:39Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/f1763ae795bfd8ad8a95a6f44fcc0aff13a065b1 -->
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

### qodo-code-review[bot] · 2025-10-14T11:58:43Z
## PR Code Suggestions ✨

<!-- f1763ae -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>✅ <s>Fix bug in default currency creation</s></summary>

___

<details><summary><b>Suggestion Impact:</b></summary>The commit changed the logic to only set is_default=false when a default currency already exists, allowing the first currency to become default. It also adjusted handling of is_default later in the method.


code diff:

```diff
-       $request['is_default'] = false;
+        $defaultCurrencies = $this->currencyRepository->getAll()->where('is_default', true);
+        if ($defaultCurrencies->count() >= 1) {
+           $request['is_default'] = false;
+        }
```

</details>


___

**Modify the <code>create</code> method to automatically set a new currency as default if no <br>default currency exists, instead of always setting <code>is_default</code> to <code>false</code>.**

[Modules/Setting/app/Http/Services/Admin/CurrencyService.php [66-74]](https://github.com/mitchdesigns-com/Ecral-be/pull/451/files#diff-2b8e34d3ec009de80dc8e2717af00724c5f2fd0f8f45ae8f2c71d5dd9914bb9aR66-R74)

```diff
 public function create($request)
 {
-       $request['is_default'] = false;
+        if (!isset($request['is_default'])) {
+            $defaultExists = Currency::where('is_default', true)->exists();
+            $request['is_default'] = !$defaultExists;
+        }
 
         if (!isset($request['last_updated_at'])) {
             $request['last_updated_at'] = now();
         }
 
         $data = $this->currencyRepository->create($request);
 ...
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a significant logic flaw introduced in the PR that prevents the creation of a default currency, and it proposes a robust fix to handle this case, especially for the first currency entry.

</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Move model-specific logic into the model</summary>

___

**Move business logic for setting default values and updating timestamps from the <br><code>CurrencyService</code> to the <code>Currency</code> Eloquent model. This can be achieved using model <br>events like <code>creating</code> and <code>updating</code> for better encapsulation.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/451/files#diff-2b8e34d3ec009de80dc8e2717af00724c5f2fd0f8f45ae8f2c71d5dd9914bb9aR68-R72">Modules/Setting/app/Http/Services/Admin/CurrencyService.php [68-72]</a>
</summary>



```php
       $request['is_default'] = false;

        if (!isset($request['last_updated_at'])) {
            $request['last_updated_at'] = now();
        }
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/451/files#diff-2b8e34d3ec009de80dc8e2717af00724c5f2fd0f8f45ae8f2c71d5dd9914bb9aR105-R107">Modules/Setting/app/Http/Services/Admin/CurrencyService.php [105-107]</a>
</summary>



```php
        if (isset($request['exchange_rate']) && !isset($request['last_updated_at'])) {
            $request['last_updated_at'] = now();
        }
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In CurrencyService.php
class CurrencyService
{
    public function create($request)
    {
        $request['is_default'] = false;
        if (!isset($request['last_updated_at'])) {
            $request['last_updated_at'] = now();
        }
        $this->currencyRepository->create($request);
        // ...
    }

    public function update($id, $request)
    {
        if (isset($request['exchange_rate']) && !isset($request['last_updated_at'])) {
            $request['last_updated_at'] = now();
        }
        $this->currencyRepository->update($id, $request);
        // ...
    }
}

```



#### After:
```php
// In Currency.php (Eloquent Model)
class Currency extends Model
{
    protected static function booted()
    {
        static::creating(function ($currency) {
            $currency->is_default = false;
            if (is_null($currency->last_updated_at)) {
                $currency->last_updated_at = now();
            }
        });

        static::updating(function ($currency) {
            if ($currency->isDirty('exchange_rate') && !$currency->isDirty('last_updated_at')) {
                $currency->last_updated_at = now();
            }
        });
    }
}

```




<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: This is a strong architectural suggestion that correctly identifies business logic misplaced in a service layer, proposing to move it to the model layer for better encapsulation and consistency, which is a best practice in Laravel.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Update timestamp only on value change<!-- not_implemented --></summary>

___

**Update the <code>last_updated_at</code> timestamp only when the <code>exchange_rate</code> value has <br>changed, not just when it is present in the request.**

[Modules/Setting/app/Http/Services/Admin/CurrencyService.php [105-107]](https://github.com/mitchdesigns-com/Ecral-be/pull/451/files#diff-2b8e34d3ec009de80dc8e2717af00724c5f2fd0f8f45ae8f2c71d5dd9914bb9aR105-R107)

```diff
-if (isset($request['exchange_rate']) && !isset($request['last_updated_at'])) {
+if (isset($request['exchange_rate']) && $data->exchange_rate != $request['exchange_rate']) {
     $request['last_updated_at'] = now();
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion improves the logic to update the `last_updated_at` timestamp only when the `exchange_rate` value actually changes, making the timestamp more accurate.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
