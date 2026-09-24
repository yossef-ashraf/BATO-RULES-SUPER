# mitchdesigns-com/orderbase-core #2541 — Add checkout preview URL config and implement getCheckoutSections API

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/2541
- **اتعمل:** 2026-07-01T11:43:10Z · **آخر تحديث:** 2026-07-05T07:39:05Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-07-01T11:44:19Z
<h3>PR Summary by Qodo</h3>

Add configurable checkout preview URL and GET checkout sections endpoint

<code>✨ Enhancement</code> <code>⚙️ Configuration changes</code> <code>🕐 20-40 Minutes</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<details>
<summary>AI Description</summary>

<dl>
<dd>
<br/>

><pre>
>• Add configurable frontend checkout preview URL returned by checkout preview API.
>• Introduce GET /checkout/sections/{token} to fetch checkout UI sections from preview.
>• Format sections response via dedicated CheckoutSectionsResource.
></pre>

</dd>
</dl>

</details>

<details>
<summary>Diagram</summary>

<dl>
<dd>

<br/>

```mermaid
graph TD
  A(["Mobile app"]) --> B["Mobile API routes"] --> C["OrderController"] --> D["OrderService"] --> E[("Checkout preview")]
  D --> F[("Settings KV")]
  D --> G[("Payment methods")]

  subgraph Legend
    direction LR
    _client(["Client"]) ~~~ _svc["Service/Controller"] ~~~ _db[("Database")]
  end
```

</dd>
</dl>

</details>




<details>
<summary>High-Level Assessment</summary>

<dl>
<dd>

<br/>

>The following are alternative approaches to this PR:

<details>
<summary><b>1. Store computed sections at preview creation time</b></summary>

<dl>
<dd>

- ➕ GET /checkout/sections becomes a simple read (less DB/query work per request).
- ➕ Avoids drift if payment methods/settings change between preview and sections fetch.
- ➖ Requires versioning/migrations for stored payload shape.
- ➖ Can become stale if the user changes address/gift/payment inputs and expects recalculation.

</dd>
</dl>

</details>

<details>
<summary><b>2. Expose a backend-generated URL (route) plus separate frontend base</b></summary>

<dl>
<dd>

- ➕ Avoids coupling to a specific frontend querystring shape (?token=).
- ➕ Reduces risk of misconfiguration causing malformed URLs.
- ➖ May not match product requirement if the frontend must own the full URL format.
- ➖ Still needs environment-specific host configuration somewhere.

</dd>
</dl>

</details>

<details>
<summary><b>3. Move section assembly into dedicated DTO/resource classes per section</b></summary>

<dl>
<dd>

- ➕ Improves maintainability and testability (payment/delivery/gift become isolated units).
- ➕ Easier to extend with new sections without growing the service method.
- ➖ More files/structure upfront for a single endpoint.
- ➖ May be premature if the API won’t evolve further.

</dd>
</dl>

</details>

>**Recommendation:** Overall approach is reasonable: use the preview token as the source of truth and build UI-ready sections server-side. During review, validate URL configuration semantics: .env.example sets APP_FRONTEND_CHECKOUT_PREVIEW_URL with &#x27;.../checkout?token=&#x27; while createTempOrder appends &#x27;?token=&#x27; again, which can produce a double &#x27;?token=&#x27; unless the env value is changed to a base path without query parameters.

</dd>
</dl>

</details>

<details>
<summary> Files changed (6) <code> +164 / -1 </code> </summary>

<dl>
<dd>

<br/>

<details>
<summary>Enhancement (4) <code> +162 / -1 </code></summary>

<dl>
<dd>

<details>
<summary>OrderController.php<code>Add getCheckoutSections controller action</code> <code>+10/-0</code></summary>

<br/>

>Add getCheckoutSections controller action
>
><pre>
>• Adds a new controller method to fetch checkout sections by preview token. Returns 422 for errors and wraps success data in CheckoutSectionsResource.
></pre>
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2541/files#diff-a063533fb7d4bd8139a40b0224979dbc31ccfb6b376c4527a25d59b6914deadb'>app/Http/Controllers/Apis/Mobile/OrderController.php</a>

</details>

<details>
<summary>CheckoutSectionsResource.php<code>Introduce CheckoutSectionsResource response formatter</code> <code>+21/-0</code></summary>

<br/>

>Introduce CheckoutSectionsResource response formatter
>
><pre>
>• Adds a JSON resource to normalize the checkout sections payload. Exposes uuid, currency, payment methods, delivery, gift, and payment summary.
></pre>
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2541/files#diff-1b9a909e4c1575ec419d19e27ed3c73e56f010c68c8309aa847ec9b329b93ea3'>app/Http/Resources/Mobile/CheckoutSectionsResource.php</a>

</details>

<details>
<summary>OrderServiceImplementation.php<code>Generate preview URL from config and implement sections assembly</code> <code>+130/-1</code></summary>

<br/>

>Generate preview URL from config and implement sections assembly
>
><pre>
>• Updates temp-order creation to return a frontend URL derived from services.frontend.url_checkout_preview. Implements getCheckoutSections to validate token ownership, load currency/payment methods, build delivery/gift sections, and compute a payment summary.
></pre>
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2541/files#diff-290657d004ab4b9d1a446b26d90aa02e932640e1fb0019c49377c52b0c23e02b'>app/Services/Implementation/Mobile/OrderServiceImplementation.php</a>

</details>

<details>
<summary>mobile.php<code>Register GET /checkout/sections/{token} route</code> <code>+1/-0</code></summary>

<br/>

>Register GET /checkout/sections/{token} route
>
><pre>
>• Adds a new authenticated mobile route for fetching checkout sections using the preview token. Maps to MobileOrderController@getCheckoutSections.
></pre>
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2541/files#diff-0d25bdc4e46d2533994239146b27fe8e02c71d17163d0f701be8fc147289e2e6'>routes/mobile.php</a>

</details>

</dd>
</dl>

</details>

<details>
<summary>Other (2) <code> +2 / -0 </code></summary>

<dl>
<dd>

<details>
<summary>.env.example<code>Add APP_FRONTEND_CHECKOUT_PREVIEW_URL example setting</code> <code>+1/-0</code></summary>

<br/>

>Add APP_FRONTEND_CHECKOUT_PREVIEW_URL example setting
>
><pre>
>• Introduces a new env var for configuring the frontend checkout preview URL. The example value includes a token querystring placeholder.
></pre>
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2541/files#diff-a3046da0d15a27e89f2afe639b25748a7ad4d9290af3e7b1b6c1a5533c8f0a8c'>.env.example</a>

</details>

<details>
<summary>services.php<code>Add frontend.url_checkout_preview service config</code> <code>+1/-0</code></summary>

<br/>

>Add frontend.url_checkout_preview service config
>
><pre>
>• Extends the frontend services config with url_checkout_preview sourced from APP_FRONTEND_CHECKOUT_PREVIEW_URL. Enables environment-specific frontend checkout preview URL generation.
></pre>
>
><a href='https://github.com/mitchdesigns-com/Titan-new/pull/2541/files#diff-a7bf72e66282b81a3685555cf2fa6fbb80ba61953539e8d6e80b603eb58e0709'>config/services.php</a>

</details>

</dd>
</dl>

</details>

</dd>
</dl>

</details>

### qodo-code-review[bot] · 2026-07-01T11:47:21Z
<h3>Code Review by Qodo</h3>

<code>🐞 Bugs (4)</code>  <code>📘 Rule violations (0)</code>  <code>📜 Skill insights (0)</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<br/>

<img src="https://img.shields.io/badge/Action_required-634FD1?style=flat-square" height="20px" alt="Action required">

<details>
<summary>  1.  Malformed preview URL <code>🐞 Bug</code> <code>≡ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>createTempOrder concatenates a configured URL with &quot;?token=&quot; even though the new env example already
>includes &quot;?token=&quot;, producing malformed URLs like &quot;.../checkout?token=?token=&lt;uuid&gt;&quot;. If the env var
>is unset (defaults to empty string), the API will return a relative URL starting with &quot;?token=...&quot;,
>which is not a valid checkout URL.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[app/Services/Implementation/Mobile/OrderServiceImplementation.php[403]](https://github.com/mitchdesigns-com/Titan-new/pull/2541/files#diff-290657d004ab4b9d1a446b26d90aa02e932640e1fb0019c49377c52b0c23e02bR403-R403)</code>
>
>```diff
>+                'url'   => config('services.frontend.url_checkout_preview') . '?token=' . $uuid,
>```
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
>The PR changed URL generation to append &quot;?token=&quot; to a configurable value, but the repo’s env
>example already includes &quot;?token=&quot;, and the services config defaults the value to an empty string,
>so the resulting URL can be malformed or invalid.
></pre>
>
> <code>[.env.example[6-10]](https://github.com/mitchdesigns-com/Titan-new/blob/3f213e12bee61ef86275e6cd70435437bc6bf29b/.env.example/#L6-L10)</code>
> <code>[config/services.php[131-135]](https://github.com/mitchdesigns-com/Titan-new/blob/3f213e12bee61ef86275e6cd70435437bc6bf29b/config/services.php/#L131-L135)</code>
> <code>[app/Services/Implementation/Mobile/OrderServiceImplementation.php[399-405]](https://github.com/mitchdesigns-com/Titan-new/blob/3f213e12bee61ef86275e6cd70435437bc6bf29b/app/Services/Implementation/Mobile/OrderServiceImplementation.php/#L399-L405)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>`createTempOrder()` builds the checkout preview URL by string concatenation: `base + '?token=' + uuid`. With the new `.env.example` value already containing `?token=`, this yields duplicated query segments. Additionally, `config('services.frontend.url_checkout_preview')` defaults to an empty string, which can yield an invalid URL.
>
>### Issue Context
>- `.env.example` now sets `APP_FRONTEND_CHECKOUT_PREVIEW_URL` to a value that already contains `?token=`.
>- `config/services.php` defaults this config to `''`.
>
>### Fix Focus Areas
>- app/Services/Implementation/Mobile/OrderServiceImplementation.php[353-406]
>- config/services.php[131-135]
>- .env.example[6-10]
>
>### Implementation notes
>- Decide on one contract:
>  - **Option A (recommended):** `APP_FRONTEND_CHECKOUT_PREVIEW_URL` is a base URL without query params (e.g. `http://.../checkout`), and the code appends the token via proper query building.
>  - **Option B:** `APP_FRONTEND_CHECKOUT_PREVIEW_URL` is a template that already ends with `token=`; then code should append only the UUID (no extra `?token=`).
>- Ensure a safe fallback if config is empty (e.g., return a server route URL or throw a clear configuration error).
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  2.  Checkout data decode broken <code>🐞 Bug</code> <code>≡ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>getCheckoutSections casts <b><i>$preview-&gt;data</i></b> to string then <b><i>json_decode</i></b>s it, but <b><i>CheckoutPreview</i></b>
>casts <b><i>data</i></b> to <b><i>array</i></b>; casting an array to string yields &quot;Array&quot; and <b><i>json_decode</i></b> returns null.
>This can cause runtime failures when later accessing <b><i>$data[...]</i></b> (e.g., authorization check and
>section building).
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[app/Services/Implementation/Mobile/OrderServiceImplementation.php[R465-466]](https://github.com/mitchdesigns-com/Titan-new/pull/2541/files#diff-290657d004ab4b9d1a446b26d90aa02e932640e1fb0019c49377c52b0c23e02bR465-R466)</code>
>
>```diff
>+        $data = json_decode((string) $preview->data, true);
>+        if (($data['user_id'] ?? null) !== Auth::id()) {
>```
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
>The model explicitly casts <b><i>data</i></b> to an array, so the new `json_decode((string) $preview-&gt;data,
>true)` is incompatible and can turn valid preview data into null.
></pre>
>
> <code>[app/Models/CheckoutPreview.php[7-18]](https://github.com/mitchdesigns-com/Titan-new/blob/3f213e12bee61ef86275e6cd70435437bc6bf29b/app/Models/CheckoutPreview.php/#L7-L18)</code>
> <code>[app/Services/Queries/OrderQueries.php[49-57]](https://github.com/mitchdesigns-com/Titan-new/blob/3f213e12bee61ef86275e6cd70435437bc6bf29b/app/Services/Queries/OrderQueries.php/#L49-L57)</code>
> <code>[app/Services/Implementation/Mobile/OrderServiceImplementation.php[459-468]](https://github.com/mitchdesigns-com/Titan-new/blob/3f213e12bee61ef86275e6cd70435437bc6bf29b/app/Services/Implementation/Mobile/OrderServiceImplementation.php/#L459-L468)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>````
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>`CheckoutPreview::$casts` defines `data` as `array`, but `getCheckoutSections()` does `json_decode((string) $preview->data, true)`. If `$preview->data` is already an array, it becomes the string `'Array'` and decoding returns `null`, breaking the endpoint.
>
>### Issue Context
>`OrderQueries::findCheckoutPreviewByToken()` returns an Eloquent `CheckoutPreview` model instance, so casts apply.
>
>### Fix Focus Areas
>- app/Services/Implementation/Mobile/OrderServiceImplementation.php[459-468]
>- app/Models/CheckoutPreview.php[7-18]
>- app/Services/Queries/OrderQueries.php[49-57]
>
>### Implementation notes
>- Prefer: `$data = $preview->data;` (already an array due to casts).
>- If you need to support both raw strings and arrays safely:
>  ```php
>  $raw = $preview->getRawOriginal('data');
>  $data = is_array($preview->data) ? $preview->data : json_decode((string) $raw, true);
>  ```
>- After fixing, ensure `$data` is an array before reading offsets and return a structured error if it is not.
>````
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<br/>

<img src="https://img.shields.io/badge/Review_recommended-634FD1?style=flat-square" height="20px" alt="Remediation recommended">

<details>
<summary>  3.  Currency key unchecked <code>🐞 Bug</code> <code>☼ Reliability</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>getCheckoutSections directly reads <b><i>$settings[&#x27;default_currency&#x27;]</i></b> from <b><i>SettingKV::getAllAsArray()</i></b>
>without a fallback; if the key is absent, PHP will emit an undefined index warning and the response
>building may behave unpredictably. The codebase already provides <b><i>SettingKV::systemCurrency()</i></b> for a
>safe default.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[app/Services/Implementation/Mobile/OrderServiceImplementation.php[R469-471]](https://github.com/mitchdesigns-com/Titan-new/pull/2541/files#diff-290657d004ab4b9d1a446b26d90aa02e932640e1fb0019c49377c52b0c23e02bR469-R471)</code>
>
>```diff
>+        $settings    = SettingKV::getAllAsArray();
>+        $currency    = $settings['default_currency'];
>+        $payment     = $data['payment'];
>```
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
>The new code indexes <b><i>default_currency</i></b> directly, while <b><i>SettingKV::systemCurrency()</i></b> exists
>specifically to provide a default when the setting is missing.
></pre>
>
> <code>[app/Services/Implementation/Mobile/OrderServiceImplementation.php[469-476]](https://github.com/mitchdesigns-com/Titan-new/blob/3f213e12bee61ef86275e6cd70435437bc6bf29b/app/Services/Implementation/Mobile/OrderServiceImplementation.php/#L469-L476)</code>
> <code>[app/Models/SettingKV.php[44-47]](https://github.com/mitchdesigns-com/Titan-new/blob/3f213e12bee61ef86275e6cd70435437bc6bf29b/app/Models/SettingKV.php/#L44-L47)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>````
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>`$currency = $settings['default_currency'];` assumes the key always exists. If it doesn't, PHP will raise an undefined index warning and the API may produce an invalid currency.
>
>### Issue Context
>`SettingKV` already exposes `systemCurrency()` / `getValue('default_currency','EGP')` patterns used elsewhere in the repo.
>
>### Fix Focus Areas
>- app/Services/Implementation/Mobile/OrderServiceImplementation.php[469-476]
>- app/Models/SettingKV.php[44-47]
>
>### Implementation notes
>- Replace with:
>  ```php
>  $currency = SettingKV::systemCurrency();
>  ```
>  or:
>  ```php
>  $currency = $settings['default_currency'] ?? 'EGP';
>  ```
>````
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  4.  Possible null user crash <code>🐞 Bug</code> <code>☼ Reliability</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>In the delivery branch, getCheckoutSections dereferences <b><i>$user-&gt;Address</i></b> without checking if
><b><i>findById()</i></b> returned null; if the user record is missing, the endpoint will fatally error. This can
>happen if the preview references a deleted user or the stored user_id is invalid.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[app/Services/Implementation/Mobile/OrderServiceImplementation.php[R514-518]](https://github.com/mitchdesigns-com/Titan-new/pull/2541/files#diff-290657d004ab4b9d1a446b26d90aa02e932640e1fb0019c49377c52b0c23e02bR514-R518)</code>
>
>```diff
>+            $user    = $this->userQueries->findById($data['user_id'], ['Address']);
>+            $address = null;
>+            if (isset($data['shipping']['address_id'])) {
>+                $address = $user->Address->where('id', $data['shipping']['address_id'])->first();
>+                if ($address) {
>```
></details>

> <details>
><summary>Evidence</summary>
><br/>
>
><pre>
>The code dereferences <b><i>$user-&gt;Address</i></b> but the query layer’s <b><i>findById()</i></b> can return null, making
>the dereference unsafe.
></pre>
>
> <code>[app/Services/Implementation/Mobile/OrderServiceImplementation.php[513-520]](https://github.com/mitchdesigns-com/Titan-new/blob/3f213e12bee61ef86275e6cd70435437bc6bf29b/app/Services/Implementation/Mobile/OrderServiceImplementation.php/#L513-L520)</code>
> <code>[app/Services/Queries/BaseQueries.php[92-95]](https://github.com/mitchdesigns-com/Titan-new/blob/3f213e12bee61ef86275e6cd70435437bc6bf29b/app/Services/Queries/BaseQueries.php/#L92-L95)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>````
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>`$user = $this->userQueries->findById(...)` can return `null`, but the code immediately dereferences `$user->Address`, causing a fatal error.
>
>### Issue Context
>`BaseQueries::findById()` uses `->first()` and returns `null` when the row does not exist.
>
>### Fix Focus Areas
>- app/Services/Implementation/Mobile/OrderServiceImplementation.php[513-520]
>- app/Services/Queries/BaseQueries.php[92-95]
>
>### Implementation notes
>- Add a guard:
>  ```php
>  $user = $this->userQueries->findById(...);
>  if (!$user) {
>      return ['error' => true, 'message' => 'User not found', 'data' => []];
>  }
>  ```
>- Consider querying the address directly with `Address::where('user_id', $data['user_id'])->where('id', ...)->first()` to avoid relying on a possibly-missing relationship collection.
>````
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<!-- https://github.com/mitchdesigns-com/Titan-new/commit/3f213e12bee61ef86275e6cd70435437bc6bf29b -->

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>
