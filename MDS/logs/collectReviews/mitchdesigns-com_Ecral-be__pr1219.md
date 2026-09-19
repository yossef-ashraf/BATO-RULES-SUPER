# mitchdesigns-com/Ecral-be #1219 — Remove unused avg_rating field from limousine booking report

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/1219
- **اتعمل:** 2026-06-01T12:43:10Z · **آخر تحديث:** 2026-06-01T12:53:29Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-06-01T12:43:21Z
<h3>Review Summary by Qodo</h3>

Remove unused avg_rating field from limousine report

<code>🐞 Bug fix</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>Walkthroughs</h3>

<details open>
<summary>Description</summary>

<br/>

<pre>
• Remove unused <b><i>avg_rating</i></b> field from limousine booking report
• Simplify report response by eliminating null field
• Reduce unnecessary data in API response payload
</pre>
</details>

<details>
<summary>Diagram</summary>

<br/>

```mermaid
flowchart LR
  A["LimousineBookingReportService"] -- "removes null field" --> B["Report Data Transformation"]
  B -- "cleaner response" --> C["API Response"]

```

</details>




<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>File Changes</h3>

<details>
<summary>1. Modules/Reports/app/Http/Services/LimousineBookingReportService.php
 <code>🐞 Bug fix</code> <code> +0/-1 </code>  </summary>  

<br/>

>Remove null avg_rating field from report mapping
><pre>
>• Removed <b><i>&#x27;avg_rating&#x27; =&gt; null</i></b> from the report data mapping
>• Simplified the report item structure by eliminating unused field
>• Reduces payload size in API responses
></pre>
>
><a href="https://github.com/mitchdesigns-com/Ecral-be/pull/1219/files#diff-e900f97aa25c8c2f5ff393cbd3eda4c4d3dc592a7ad1955989c083a9f278ad8e"> Modules/Reports/app/Http/Services/LimousineBookingReportService.php
 </a>
<hr/>

</details>


<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### qodo-code-review[bot] · 2026-06-01T12:43:23Z
<h3>Code Review by Qodo</h3>

<code>🐞 Bugs (1)</code>  <code>📘 Rule violations (0)</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/review-recommended.png" height="20" alt="Remediation recommended">

<details>
<summary>  1.  Breaking response schema <code>🐞 Bug</code> <code>≡ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
><b><i>LimousineBookingReportService::getList()</i></b> no longer includes the <b><i>avg_rating</i></b> key in each list
>item, and <b><i>LimousineBookingReportController::list()</i></b> returns these items directly in the API
>response, changing the endpoint’s response schema. Any consumer relying on a fixed item shape (e.g.,
>strict DTO/deserializer or fixed table columns) will now receive items without this key.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Reports/app/Http/Services/LimousineBookingReportService.php[26]](https://github.com/mitchdesigns-com/Ecral-be/pull/1219/files#diff-e900f97aa25c8c2f5ff393cbd3eda4c4d3dc592a7ad1955989c083a9f278ad8eL26-L26)</code>
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
>The service defines the exact per-item shape for the list endpoint, and the controller returns that
>array as the API payload; removing a key from the service mapping therefore removes it from the API
>response.
></pre>
>
> <code>[Modules/Reports/app/Http/Services/LimousineBookingReportService.php[15-27]](https://github.com/mitchdesigns-com/Ecral-be/blob/703874d2a899f1bece09b4e2c1b4058ddb174fc9/Modules/Reports/app/Http/Services/LimousineBookingReportService.php/#L15-L27)</code>
> <code>[Modules/Reports/app/Http/Controllers/Admin/LimousineBookingReportController.php[16-22]](https://github.com/mitchdesigns-com/Ecral-be/blob/703874d2a899f1bece09b4e2c1b4058ddb174fc9/Modules/Reports/app/Http/Controllers/Admin/LimousineBookingReportController.php/#L16-L22)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>The `/reports/limousine-bookings/list` endpoint response schema changed because the `avg_rating` key was removed from each item. Since the controller returns the service output directly, this is a backward-incompatible API change.
>
>## Issue Context
>Previously, each list item always included `avg_rating` (set to `null`). The PR removes it, so downstream consumers expecting the key may break.
>
>## Fix Focus Areas
>- Modules/Reports/app/Http/Services/LimousineBookingReportService.php[19-26]
>- Modules/Reports/app/Http/Controllers/Admin/LimousineBookingReportController.php[16-22]
>
>## Suggested fix
>Choose one:
>1) **Backward compatible**: Add `'avg_rating' => null` back to the list item mapping (and remove it later with a coordinated client update/deprecation).
>2) **Intentional breaking change**: Introduce an API versioning/deprecation mechanism for this endpoint and update any internal contract/tests/docs accordingly.
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/703874d2a899f1bece09b4e2c1b4058ddb174fc9 -->

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>
