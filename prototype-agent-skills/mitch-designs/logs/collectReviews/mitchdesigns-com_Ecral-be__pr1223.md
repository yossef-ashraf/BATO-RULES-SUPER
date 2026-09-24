# mitchdesigns-com/Ecral-be #1223 — Replace eight-hour pricing with ten-hour pricing for limousines

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/1223
- **اتعمل:** 2026-06-02T13:36:17Z · **آخر تحديث:** 2026-06-02T13:39:53Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-06-02T13:36:45Z
<h3>Review Summary by Qodo</h3>

Replace eight-hour pricing with ten-hour pricing for limousines

<code>✨ Enhancement</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>Walkthroughs</h3>

<details open>
<summary>Description</summary>

<br/>

<pre>
• Replace eight-hour pricing tier with ten-hour pricing for limousines
• Update validation rules and service layer for new pricing field
• Update API resource to return ten_hour_price instead of eight_hour_price
• Update database seeder with ten-hour pricing base values
• Update translation files for English and Arabic languages
</pre>
</details>

<details>
<summary>Diagram</summary>

<br/>

```mermaid
flowchart LR
  A["Pricing Field<br/>eight_hour_price"] -->|"Replace with"| B["ten_hour_price"]
  B --> C["Validation Rules"]
  B --> D["Service Layer"]
  B --> E["API Resource"]
  B --> F["Database Seeder"]
  B --> G["Translations<br/>EN & AR"]

```

</details>




<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>File Changes</h3>

<details>
<summary>1. Modules/Vehicles/app/Http/Requests/LimousinePrice/Admin/LimousinePriceUpdateRequest.php
 <code>✨ Enhancement</code> <code> +4/-4 </code>  </summary>  

<br/>

>Update limousine price validation rules
><pre>
>• Replaced <b><i>eight_hour_price</i></b> validation rule with <b><i>ten_hour_price</i></b>
>• Updated validation error messages to reference <b><i>ten_hour_price</i></b> field
>• Maintained all other pricing tier validations unchanged
></pre>
>
><a href="https://github.com/mitchdesigns-com/Ecral-be/pull/1223/files#diff-9d563c95ef8047c4e8c22d0ae189296656daeb21c99a97c1cb14eb1aea2374ca"> Modules/Vehicles/app/Http/Requests/LimousinePrice/Admin/LimousinePriceUpdateRequest.php
 </a>
<hr/>

</details>

<details>
<summary>2. Modules/Vehicles/app/Http/Resources/LimousinePricingPeriod/Admin/LimousinePricingPeriodResource.php
 <code>✨ Enhancement</code> <code> +1/-1 </code>  </summary>  

<br/>

>Update API resource pricing field
><pre>
>• Changed resource array key from <b><i>eight_hour_price</i></b> to <b><i>ten_hour_price</i></b>
>• Updated API response to return the new pricing field
></pre>
>
><a href="https://github.com/mitchdesigns-com/Ecral-be/pull/1223/files#diff-bd58078779bc6f4163e85bdf4aa191a3fbd85c67bed230920085bb18b6f05863"> Modules/Vehicles/app/Http/Resources/LimousinePricingPeriod/Admin/LimousinePricingPeriodResource.php
 </a>
<hr/>

</details>

<details>
<summary>3. Modules/Vehicles/app/Http/Services/LimousinePrice/Admin/LimousinePriceService.php
 <code>✨ Enhancement</code> <code> +2/-2 </code>  </summary>  

<br/>

>Update service layer pricing operations
><pre>
>• Updated <b><i>create()</i></b> method to use <b><i>ten_hour_price</i></b> from input data
>• Updated <b><i>update()</i></b> method to use <b><i>ten_hour_price</i></b> for pricing period updates
>• Changed field mapping in both create and update operations
></pre>
>
><a href="https://github.com/mitchdesigns-com/Ecral-be/pull/1223/files#diff-735db4ae24311cb48e91e5d004db6c8dca38ffb252682f8acc18dbe52b9fdf05"> Modules/Vehicles/app/Http/Services/LimousinePrice/Admin/LimousinePriceService.php
 </a>
<hr/>

</details>

<details><summary><ins><strong>View more (5)</strong></ins></summary><br/>
<details>
<summary>4. Modules/Vehicles/database/seeders/LimousinePricingPeriodSeeder.php
 <code>✨ Enhancement</code> <code> +1/-1 </code>  </summary>  

<br/>

>Update seeder base pricing values
><pre>
>• Replaced <b><i>eight_hour_price</i></b> key with <b><i>ten_hour_price</i></b> in base prices array
>• Maintained same price value (280.00) for the ten-hour tier
></pre>
>
><a href="https://github.com/mitchdesigns-com/Ecral-be/pull/1223/files#diff-8307ecc9b2a17b6605a46dabbd8425f1056fcdb1d2c5a21f83806d485224a27b"> Modules/Vehicles/database/seeders/LimousinePricingPeriodSeeder.php
 </a>
<hr/>

</details>

<details>
<summary>5. Modules/Vehicles/resources/lang/ar/LimousinePrice.php
 <code>📝 Documentation</code> <code> +5/-5 </code>  </summary>  

<br/>

>Update Arabic limousine pricing translations
><pre>
>• Updated validation messages from eight-hour to ten-hour Arabic translations
>• Changed attribute label from &quot;سعر الثماني ساعات&quot; to &quot;سعر العشر ساعات&quot;
>• Updated all three validation message types (required, numeric, min)
></pre>
>
><a href="https://github.com/mitchdesigns-com/Ecral-be/pull/1223/files#diff-bebbd15b2e33fd4afd8b2db7c2fd53f802a82bcffcbc20f610c8ff9bc33ac930"> Modules/Vehicles/resources/lang/ar/LimousinePrice.php
 </a>
<hr/>

</details>

<details>
<summary>6. Modules/Vehicles/resources/lang/ar/RentalPrice.php
 <code>📝 Documentation</code> <code> +5/-5 </code>  </summary>  

<br/>

>Update Arabic rental pricing translations
><pre>
>• Updated validation messages from eight-hour to ten-hour Arabic translations
>• Changed attribute label from &quot;سعر ثماني ساعات&quot; to &quot;سعر عشر ساعات&quot;
>• Updated all three validation message types (required, numeric, min)
></pre>
>
><a href="https://github.com/mitchdesigns-com/Ecral-be/pull/1223/files#diff-d08ded65ed5120eaa87a1a82aa39a3359cf0b31b687f5d80cb89df9bd502fd74"> Modules/Vehicles/resources/lang/ar/RentalPrice.php
 </a>
<hr/>

</details>

<details>
<summary>7. Modules/Vehicles/resources/lang/en/RentalPrice.php
 <code>📝 Documentation</code> <code> +5/-5 </code>  </summary>  

<br/>

>Update English rental pricing translations
><pre>
>• Updated validation messages from &quot;eight hour price&quot; to &quot;ten hour price&quot;
>• Changed attribute label from &quot;Eight Hour Price&quot; to &quot;Ten Hour Price&quot;
>• Updated all three validation message types (required, numeric, min)
></pre>
>
><a href="https://github.com/mitchdesigns-com/Ecral-be/pull/1223/files#diff-875d54ad0a1f0fa5265710316ac1865e8aa57774a0476d887d60d3252ac79a4e"> Modules/Vehicles/resources/lang/en/RentalPrice.php
 </a>
<hr/>

</details>

<details>
<summary>8. Modules/Vehicles/resources/lang/en/Vehicle.php
 <code>📝 Documentation</code> <code> +3/-3 </code>  </summary>  

<br/>

>Update English vehicle pricing translations
><pre>
>• Updated validation message from &quot;eight hour price&quot; to &quot;ten hour price&quot;
>• Changed model attribute label from &quot;Eight Hour Price&quot; to &quot;Ten Hour Price&quot;
>• Updated both validation and attribute translation entries
></pre>
>
><a href="https://github.com/mitchdesigns-com/Ecral-be/pull/1223/files#diff-f00b5adf2cdd024e6e0e30dcfa381b4033707329dfb9b6871f459bd9c972b8c9"> Modules/Vehicles/resources/lang/en/Vehicle.php
 </a>
<hr/>

</details>

</details>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<pre><b>ⓘ You are approaching your monthly quota for Qodo.</b> <a href="https://www.qodo.ai/pricing">Upgrade your plan</a></pre><!--qodo-trial-banner-->

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### qodo-code-review[bot] · 2026-06-02T13:36:46Z
<h3>Code Review by Qodo</h3>
<code>🐞 Bugs (0)</code>  <code>📘 Rule violations (0)</code>  <code>📎 Requirement gaps (0)</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<img src="https://www.qodo.ai/wp-content/uploads/2025/06/qodo-anteater.svg" width="12%">

<h3>Great, no issues found!</h3>
Qodo reviewed your code and found no material issues that require review

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/0ec3ddd04456fb4a5cb13b70e5a682e4b2bc3ebd -->

<pre><b>ⓘ You are approaching your monthly quota for Qodo.</b> <a href="https://www.qodo.ai/pricing">Upgrade your plan</a></pre><!--qodo-trial-banner-->

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>
