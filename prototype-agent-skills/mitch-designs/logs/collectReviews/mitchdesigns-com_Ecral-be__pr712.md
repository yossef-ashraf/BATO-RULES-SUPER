# mitchdesigns-com/Ecral-be #712 — improve code consistency

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/712
- **اتعمل:** 2025-12-11T15:02:09Z · **آخر تحديث:** 2025-12-14T11:48:18Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 1 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-12-11T15:03:55Z
_You are nearing your monthly Qodo Merge usage quota. For more information, please visit [here](https://qodo-merge-docs.qodo.ai/installation/qodo_merge/#cloud-users)._

## PR Code Suggestions ✨

<!-- 7d61843 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Avoid mixed types for method parameters</summary>

___

**Refactor the <code>create</code> method to only accept an array parameter instead of both an <br>array and a <code>Request</code> object. The calling code should handle the conversion from a <br><code>Request</code> object to an array, improving type safety and decoupling the service <br>from the HTTP layer.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/712/files#diff-4259dbf840228021b9854d13530e875aed7d776d11005ba6e07c7314112b53ecR69-R73">Modules/Payment/app/Http/Services/Admin/PaymentMethodService.php [69-73]</a>
</summary>



```php
            if (is_array($request)) {
                $request['order'] = $order;
            } else {
                $request->merge(['order' => $order]);
            }
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In PaymentMethodService.php
public function create($request)
{
    // ...
    $order = $this->paymentMethodRepository->getMaxOrder() + 1;

    if (is_array($request)) {
        $request['order'] = $order;
    } else {
        $request->merge(['order' => $order]);
    }

    $data = $this->paymentMethodRepository->create($request);
    // ...
}

```



#### After:
```php
// In a Controller
public function store(Request $request)
{
    // ...
    $this->paymentMethodService->create($request->all());
    // ...
}

// In PaymentMethodService.php
public function create(array $data) // Enforce array type
{
    // ...
    $order = $this->paymentMethodRepository->getMaxOrder() + 1;
    $data['order'] = $order;

    $createdData = $this->paymentMethodRepository->create($data);
    // ...
}

```




<details><summary>Suggestion importance[1-10]: 8</summary>

__

Why: The suggestion correctly identifies a significant design flaw introduced in the `create` method, where allowing mixed types (`array` and `Request` object) violates clean architecture principles and increases complexity.


</details></details></td><td align=center>Medium

</td></tr><tr><td rowspan=1>General</td>
<td>



<details><summary>Normalize input to a consistent array</summary>

___

**Normalize the <code>$request</code> input in the <code>create</code> method to a consistent array format <br>before passing it to the repository.**

[Modules/Payment/app/Http/Services/Admin/PaymentMethodService.php [69-75]](https://github.com/mitchdesigns-com/Ecral-be/pull/712/files#diff-4259dbf840228021b9854d13530e875aed7d776d11005ba6e07c7314112b53ecR69-R75)

```diff
-if (is_array($request)) {
-    $request['order'] = $order;
-} else {
-    $request->merge(['order' => $order]);
-}
+$attributes = is_array($request) ? $request : $request->all();
+$attributes['order'] = $order;
 
-$data = $this->paymentMethodRepository->create($request);
+$data = $this->paymentMethodRepository->create($attributes);
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 6</summary>

__

Why: The suggestion correctly refactors the newly added logic to normalize the `$request` variable into an array, ensuring a consistent data type is passed to the repository, which improves code clarity and maintainability.

</details></details></td><td align=center>Low

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
