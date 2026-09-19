# mitchdesigns-com/orderbase-core #2268 — Add purchase validation and internationalization for reviews

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/2268
- **اتعمل:** 2026-05-04T10:08:02Z · **آخر تحديث:** 2026-05-11T09:46:24Z
- **الكومنتات:** 0 ملخّص مراجعة، 1 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات على الكود

### `app/Models/User.php`:217 — qodo-code-review[bot] · 2026-05-04T10:14:16Z
```diff
@@ -211,4 +211,8 @@ public function generateReferralCode()
         }
         return $this->referral_code;
     }
+    public function hasPurchasedProduct(int $productId): bool
+    {
+        return $this->order()->where('status', 'completed')->whereHas('orderItems', fn($q) => $q->where('product_id', $productId))->exists();
+    }
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

1\. Cod purchasers blocked reviewing <code>🐞 Bug</code> <code>≡ Correctness</code>

<pre>
<b><i>User::hasPurchasedProduct()</i></b> only checks orders with status <b><i>completed</i></b>, so users whose delivered
COD orders are in <b><i>to_be_settled</i></b> will fail both the review-create validation and the new can-review
endpoint even though they received the product.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
### Issue description
`User::hasPurchasedProduct()` currently considers only orders with `status = 'completed'` as purchases. However, COD-delivered orders are marked `to_be_settled`, so delivered COD customers are blocked from reviewing.

### Issue Context
The new review restriction is enforced in both ReviewRequest validators and in the new `canReviewProduct` endpoints, so this status mismatch affects both creating reviews and eligibility checks.

### Fix Focus Areas
- app/Models/User.php[214-217]
- app/Services/Implementation/deliveryApp/OrderServiceImplementation.php[21-34]
- app/Services/Implementation/deliveryApp/OrderServiceImplementation.php[280-292]

### Suggested fix
Update `hasPurchasedProduct()` to treat delivered COD orders as valid purchases by widening the status filter (e.g., `whereIn('status', ['completed', 'to_be_settled'])`), or centralize “purchase-complete” statuses in a shared constant/helper and reuse it here.
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/orderbase-core/pull/2268#discussion_r3180807563</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-05-04T10:08:17Z
<h3>Review Summary by Qodo</h3>

Add purchase validation and internationalization for product reviews

<code>✨ Enhancement</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>Walkthroughs</h3>

<details open>
<summary>Description</summary>

<br/>

<pre>
• Add purchase validation to restrict reviews to product buyers
• Implement <b><i>hasPurchasedProduct</i></b> method in User model for purchase verification
• Add <b><i>canReviewProduct</i></b> endpoint to check review eligibility
• Internationalize review validation messages in English and Arabic
• Register new routes for review eligibility checks in API and mobile
</pre>
</details>

<details>
<summary>Diagram</summary>

<br/>

>
```mermaid
flowchart LR
  User["User Model"]
  User -- "hasPurchasedProduct method" --> Validation["Purchase Validation"]
  Validation -- "checks completed orders" --> ReviewRequest["ReviewRequest Rules"]
  ReviewRequest -- "custom validation rule" --> Controller["ReviewController"]
  Controller -- "canReviewProduct endpoint" --> Response["API Response"]
  Response -- "translatable messages" --> i18n["i18n en.json & ar.json"]
```



</details>




<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>File Changes</h3>

<details>
<summary>1. app/Http/Controllers/Apis/ReviewController.php
 <code>✨ Enhancement</code> <code> +10/-2 </code>  </summary>  

<br/>

>Add canReviewProduct endpoint and format constructor
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2268/files#diff-c307c30f55c071b464b83b15b4add34030a9b241e3d0572ea9e98a5cadf33bb0'> app/Http/Controllers/Apis/ReviewController.php
 </a>
<hr/>

</details>

<details>
<summary>2. app/Http/Controllers/Apis/Mobile/ReviewController.php
 <code>✨ Enhancement</code> <code> +9/-1 </code>  </summary>  

<br/>

>Add canReviewProduct endpoint and format constructor
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2268/files#diff-fc57978fa947775da1c455ba8f9ef83265b6761f98eae23fa672998a0f806a43'> app/Http/Controllers/Apis/Mobile/ReviewController.php
 </a>
<hr/>

</details>

<details>
<summary>3. app/Http/Requests/Review/ReviewRequest.php
 <code>✨ Enhancement</code> <code> +2/-1 </code>  </summary>  

<br/>

>Add purchase validation rule with translation
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2268/files#diff-87bf6833407220d056f8743d28c14ac4c13b159dab979dbedc5cccbfab8c6a4e'> app/Http/Requests/Review/ReviewRequest.php
 </a>
<hr/>

</details>

<details><summary><ins><strong>View more (6)</strong></ins></summary><br/>
<details>
<summary>4. app/Http/Requests/Mobile/Review/ReviewRequest.php
 <code>✨ Enhancement</code> <code> +2/-1 </code>  </summary>  

<br/>

>Add purchase validation rule with translation
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2268/files#diff-27bbed4464339c13f47d240c447b1855710017f0413c111eea3cf43a81b96b32'> app/Http/Requests/Mobile/Review/ReviewRequest.php
 </a>
<hr/>

</details>

<details>
<summary>5. app/Models/User.php
 <code>✨ Enhancement</code> <code> +4/-0 </code>  </summary>  

<br/>

>Add hasPurchasedProduct method for purchase verification
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2268/files#diff-37a2d7d879a7de3f7d73b2975cd22be9f41ec10c334a0dda9ad1e869332e4ecb'> app/Models/User.php
 </a>
<hr/>

</details>

<details>
<summary>6. routes/api.php
 <code>⚙️ Configuration changes</code> <code> +1/-0 </code>  </summary>  

<br/>

>Register canReviewProduct route for API
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2268/files#diff-0e4323e6a03c91c9c8dc88afef15fdad09636468c0ac3550f497618372788b6d'> routes/api.php
 </a>
<hr/>

</details>

<details>
<summary>7. routes/mobile.php
 <code>⚙️ Configuration changes</code> <code> +1/-0 </code>  </summary>  

<br/>

>Register canReviewProduct route for mobile
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2268/files#diff-0d25bdc4e46d2533994239146b27fe8e02c71d17163d0f701be8fc147289e2e6'> routes/mobile.php
 </a>
<hr/>

</details>

<details>
<summary>8. lang/en.json
 <code> Internationalization </code> <code> +4/-0 </code>  </summary>  

<br/>

>Add English translations for review validation
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2268/files#diff-1d56632a2d162f99c901e53b79a6224e984c14501bca3188a85dbb4b4c5e6da1'> lang/en.json
 </a>
<hr/>

</details>

<details>
<summary>9. lang/ar.json
 <code> Internationalization </code> <code> +4/-0 </code>  </summary>  

<br/>

>Add Arabic translations for review validation
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2268/files#diff-1573f42dd736c3e8a24562172ab1a532a297888f38ba39812e00496a0498f402'> lang/ar.json
 </a>
<hr/>

</details>

</details>
<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<pre><b>ⓘ You are approaching your monthly quota for Qodo.</b> <a href="https://www.qodo.ai/pricing">Upgrade your plan</a></pre><!--qodo-trial-banner-->

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### qodo-code-review[bot] · 2026-05-04T10:08:18Z
<h3>Code Review by Qodo</h3>

<code>🐞 Bugs (1)</code>  <code>📘 Rule violations (0)</code>  <code>📎 Requirement gaps (0)</code>

<details><summary><strong>Context used</strong></summary>

<div>&#x2705; Tickets: <a href="https://github.com/mitchdesigns-com/Exception-be/issues/58"><code>🎫 Orders List-Add pages numbers  pagination on the pagination</code></a></div>
</details>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

<details>
<summary>  1.  COD purchasers blocked reviewing <code>🐞 Bug</code> <code>≡ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
><b><i>User::hasPurchasedProduct()</i></b> only checks orders with status <b><i>completed</i></b>, so users whose delivered
>COD orders are in <b><i>to_be_settled</i></b> will fail both the review-create validation and the new can-review
>endpoint even though they received the product.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[app/Models/User.php[R214-217]](https://github.com/mitchdesigns-com/Titan-new/pull/2268/files#diff-37a2d7d879a7de3f7d73b2975cd22be9f41ec10c334a0dda9ad1e869332e4ecbR214-R217)</code>
>
>```diff
>+    public function hasPurchasedProduct(int $productId): bool
>+    {
>+        return $this->order()->where('status', 'completed')->whereHas('orderItems', fn($q) => $q->where('product_id', $productId))->exists();
>+    }
>```
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
>The PR adds <b><i>hasPurchasedProduct()</i></b> with a strict <b><i>where(&#x27;status&#x27;,&#x27;completed&#x27;)</i></b> filter, and both
>ReviewRequest validators + the new <b><i>canReviewProduct</i></b> endpoints depend on it. Separately, the
>delivery COD flow updates delivered orders to <b><i>to_be_settled</i></b> (and the delivery app even counts
><b><i>to_be_settled</i></b> together with <b><i>completed</i></b> as completed orders), meaning a delivered COD customer
>will be incorrectly treated as not having purchased the product by the new review gate.
></pre>
>
> <code>[app/Models/User.php[214-217]](https://github.com/mitchdesigns-com/Titan-new/blob/1d3333f116a966b810306c33086241eb06c19a31/app/Models/User.php/#L214-L217)</code>
> <code>[app/Services/Implementation/deliveryApp/OrderServiceImplementation.php[21-34]](https://github.com/mitchdesigns-com/Titan-new/blob/1d3333f116a966b810306c33086241eb06c19a31/app/Services/Implementation/deliveryApp/OrderServiceImplementation.php/#L21-L34)</code>
> <code>[app/Services/Implementation/deliveryApp/OrderServiceImplementation.php[280-292]](https://github.com/mitchdesigns-com/Titan-new/blob/1d3333f116a966b810306c33086241eb06c19a31/app/Services/Implementation/deliveryApp/OrderServiceImplementation.php/#L280-L292)</code>
> <code>[app/Http/Requests/Review/ReviewRequest.php[20-28]](https://github.com/mitchdesigns-com/Titan-new/blob/1d3333f116a966b810306c33086241eb06c19a31/app/Http/Requests/Review/ReviewRequest.php/#L20-L28)</code>
> <code>[app/Http/Requests/Mobile/Review/ReviewRequest.php[20-27]](https://github.com/mitchdesigns-com/Titan-new/blob/1d3333f116a966b810306c33086241eb06c19a31/app/Http/Requests/Mobile/Review/ReviewRequest.php/#L20-L27)</code>
> <code>[app/Http/Controllers/Apis/ReviewController.php[43-47]](https://github.com/mitchdesigns-com/Titan-new/blob/1d3333f116a966b810306c33086241eb06c19a31/app/Http/Controllers/Apis/ReviewController.php/#L43-L47)</code>
> <code>[app/Http/Controllers/Apis/Mobile/ReviewController.php[36-40]](https://github.com/mitchdesigns-com/Titan-new/blob/1d3333f116a966b810306c33086241eb06c19a31/app/Http/Controllers/Apis/Mobile/ReviewController.php/#L36-L40)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>`User::hasPurchasedProduct()` currently considers only orders with `status = 'completed'` as purchases. However, COD-delivered orders are marked `to_be_settled`, so delivered COD customers are blocked from reviewing.
>
>### Issue Context
>The new review restriction is enforced in both ReviewRequest validators and in the new `canReviewProduct` endpoints, so this status mismatch affects both creating reviews and eligibility checks.
>
>### Fix Focus Areas
>- app/Models/User.php[214-217]
>- app/Services/Implementation/deliveryApp/OrderServiceImplementation.php[21-34]
>- app/Services/Implementation/deliveryApp/OrderServiceImplementation.php[280-292]
>
>### Suggested fix
>Update `hasPurchasedProduct()` to treat delivered COD orders as valid purchases by widening the status filter (e.g., `whereIn('status', ['completed', 'to_be_settled'])`), or centralize “purchase-complete” statuses in a shared constant/helper and reuse it here.
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<!-- https://github.com/mitchdesigns-com/Titan-new/commit/1d3333f116a966b810306c33086241eb06c19a31 -->

<pre><b>ⓘ You are approaching your monthly quota for Qodo.</b> <a href="https://www.qodo.ai/pricing">Upgrade your plan</a></pre><!--qodo-trial-banner-->

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>
