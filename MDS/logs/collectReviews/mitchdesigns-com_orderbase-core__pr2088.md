# mitchdesigns-com/orderbase-core #2088 — Add localization for order statuses and enhance status mapping

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/2088
- **اتعمل:** 2026-04-01T16:01:40Z · **آخر تحديث:** 2026-06-11T08:51:30Z
- **الكومنتات:** 1 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** nadermohamed1998, qodo-code-review[bot]

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-04-02T09:34:35Z
I recommend using an Enum (e.g., OrderStatusEnum) for order statuses instead of defining them statically in multiple places. Currently, the same status keys are repeated in getAllStatuses() and mapDescriptionToStatusKey(), which makes the code harder to maintain and prone to errors if anything changes. Moving them into an Enum would give us a single source of truth, cleaner code, and safer usage across the project.

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-04-01T16:05:44Z
<h3>Review Summary by Qodo</h3>

Add order status localization and intelligent status mapping

<code>✨ Enhancement</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>Walkthroughs</h3>

<details open>
<summary>Description</summary>

<br/>

<pre>
• Add <b><i>getAllStatuses()</i></b> endpoint to retrieve all order statuses with localized labels and
  descriptions
• Implement <b><i>mapDescriptionToStatusKey()</i></b> method to intelligently map activity descriptions to
  standardized status keys
• Enhance <b><i>OrderResource</i></b> to include status key and localized status label in activity timeline
• Create comprehensive Arabic and English translation files for order statuses, descriptions, and
  messages
</pre>
</details>

<details>
<summary>Diagram</summary>

<br/>

>
```mermaid
flowchart LR
  A["OrderController"] -->|"getAllStatuses()"| B["Status Array with Translations"]
  C["OrderResource"] -->|"mapDescriptionToStatusKey()"| D["Standardized Status Keys"]
  D -->|"__('order.status.')"| E["Localized Status Labels"]
  F["Translation Files<br/>en/order.php<br/>ar/order.php"] -->|"Provide translations"| E
  G["Activity Timeline"] -->|"Enhanced with"| H["Status Key + Localized Label"]
```



</details>




<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>File Changes</h3>

<details>
<summary>1. app/Http/Controllers/Apis/deliveryApp/OrderController.php
 <code>✨ Enhancement</code> <code> +97/-0 </code>  </summary>  

<br/>

>Add getAllStatuses endpoint with localized status data
><pre>
>• Add new <b><i>getAllStatuses()</i></b> method that returns array of 18 order statuses with localized labels
>  and descriptions
>• Each status includes key, label (using <b><i>__()</i></b> helper), and description (using <b><i>__()</i></b> helper)
>• Return API response with 200 status code and localized success message
></pre>
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2088/files#diff-25c97d2b5d5ad93d2ede4df3e092659d5e5e46900095031b36c74b3bd3a8c025'> app/Http/Controllers/Apis/deliveryApp/OrderController.php
 </a>
<hr/>

</details>

<details>
<summary>2. app/Http/Resources/DeliveryApp/OrderResource.php
 <code>✨ Enhancement</code> <code> +78/-0 </code>  </summary>  

<br/>

>Implement status mapping and enhance activity timeline
><pre>
>• Add <b><i>mapDescriptionToStatusKey()</i></b> private method with 20+ conditional checks to map activity
>  descriptions to standardized status keys
>• Enhance <b><i>handleLogs()</i></b> method to include <b><i>status_key</i></b> and localized <b><i>status</i></b> label in activity
>  timeline
>• Map method intelligently handles variations of status descriptions (e.g., &quot;order was created&quot;,
>  &quot;placed an order&quot; → &quot;order_placed&quot;)
>• Fallback to &#x27;order_update&#x27; status key if no match found
></pre>
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2088/files#diff-f8d74d50e6eef614955f16eceecc16a4377908d5a355b3d57fb77a6e597e0924'> app/Http/Resources/DeliveryApp/OrderResource.php
 </a>
<hr/>

</details>

<details>
<summary>3. lang/ar/order.php
 <code>📝 Documentation</code> <code> +99/-0 </code>  </summary>  

<br/>

>Create comprehensive Arabic order translations
><pre>
>• Create new Arabic translation file with 99 localization keys
>• Define 19 order status labels in Arabic (e.g., &#x27;تم تقديم الطلب&#x27;, &#x27;قيد المعالجة&#x27;)
>• Define 19 order status descriptions in Arabic with detailed explanations
>• Define 61 order-related messages in Arabic covering tracking, delivery, payment, and feedback
></pre>
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2088/files#diff-39e6189e598d725b491ded244ab922e4484433d9353340809467f5617ecd698d'> lang/ar/order.php
 </a>
<hr/>

</details>

<details><summary><ins><strong>View more (2)</strong></ins></summary><br/>
<details>
<summary>4. lang/en/order.php
 <code>📝 Documentation</code> <code> +99/-0 </code>  </summary>  

<br/>

>Create comprehensive English order translations
><pre>
>• Create new English translation file with 99 localization keys
>• Define 19 order status labels in English (e.g., &#x27;Order Placed&#x27;, &#x27;Processing&#x27;)
>• Define 19 order status descriptions in English with detailed explanations
>• Define 61 order-related messages in English covering tracking, delivery, payment, and feedback
></pre>
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2088/files#diff-c44502406c234ba423b8fb8b0f78f3a87a9e7bd9a63a23fc23615ac1d8e24124'> lang/en/order.php
 </a>
<hr/>

</details>

<details>
<summary>5. routes/deliveryApp.php
 <code>⚙️ Configuration changes</code> <code> +1/-0 </code>  </summary>  

<br/>

>Add getAllStatuses route to delivery app routes
><pre>
>• Add new route <b><i>GET /statuses</i></b> mapped to <b><i>OrderController@getAllStatuses</i></b>
>• Route placed before middleware group to allow unauthenticated access to status list
>• Enables delivery app to fetch available statuses without authentication
></pre>
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2088/files#diff-1a7d9d57b5540c33447209c0611fffdab93e9df7854f05a1d15f2cd8b5a11654'> routes/deliveryApp.php
 </a>
<hr/>

</details>

</details>
<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### qodo-code-review[bot] · 2026-04-01T16:11:36Z
<h3>Code Review by Qodo</h3>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/anteater-looking-at-ants-01-transparent-bg-croped-ezgif.com-optimize-1.gif" width="50%">

<h3>Looking for bugs?</h3>
Check back in a few minutes. An AI review agent is analyzing this pull request.
<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">
<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>
