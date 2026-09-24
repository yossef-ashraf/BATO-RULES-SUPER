# mitchdesigns-com/slae-scure-egp #169 — refactor(OrderQueries, OrderRequest): improve address handling and validation logic

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/slae-scure-egp/pull/169
- **اتعمل:** 2026-02-05T16:05:27Z · **آخر تحديث:** 2026-02-10T12:42:47Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 3 في المحادثة
- **المراجعين:** qodo-code-review[bot], yossef-ashraf-MD

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-02-05T16:05:43Z
<pre>ⓘ You are approaching your monthly quota for Qodo. <a href="https://www.qodo.ai/pricing">Upgrade your plan</a></pre>

<h3>Review Summary by Qodo</h3>

Improve address handling and validation in order shipping

<code>✨ Enhancement</code> <code>🐞 Bug fix</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>Walkthroughs</h3>

<details open>
<summary>Description</summary>

<br/>

<pre>
• Replace updateOrCreate with direct Address::create for cleaner address creation
• Change address validation from required_if to required_without for better flexibility
• Add latitude, longitude, and is_default fields to address validation
• Add integer type validation and max length constraints to address fields
• Make floor and apartment_number nullable for optional address details
• Use Auth::id() directly and fix code formatting inconsistencies
</pre>
</details>

<details>
<summary>Diagram</summary>

<br/>

>
```mermaid
flowchart LR
  A["Address Validation Rules"] -->|"Replace required_if"| B["Use required_without"]
  C["Address Creation"] -->|"Replace updateOrCreate"| D["Direct Address::create"]
  E["New Address Fields"] -->|"Add to validation"| F["latitude, longitude, is_default"]
  G["Field Constraints"] -->|"Add type & length"| H["integer, max length rules"]
  I["Optional Fields"] -->|"Make nullable"| J["floor, apartment_number"]
```



</details>




<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>File Changes</h3>

<details>
<summary>1. Services/Queries/Mobile/OrderQueries.php
 <code> Refactoring </code> <code> +18/-23 </code>  </summary>  

<br/>

>Refactor address creation and improve code clarity
><pre>
>• Replace updateOrCreate with direct Address::create call for new address creation
>• Use Auth::id() instead of Auth::user() for user_id assignment
>• Add latitude and longitude fields to address creation
>• Use is_default from address_info instead of hardcoding to 1
>• Separate load() call from creation for cleaner code flow
>• Remove commented-out code for delivery_type assignment
>• Fix spacing inconsistency in time_slot ternary operator
></pre>
>
><a href='https://github.com/mitchdesigns-com/SaleSucre-BE/pull/169/files#diff-bfa73dfc2b7d3dc1ebd89c4d7070e130ee466213438457670f54a1e6c4fec423'> Services/Queries/Mobile/OrderQueries.php
 </a>
<hr/>

</details>

<details>
<summary>2. app/Http/Requests/OrderRequest.php
 <code> Validation enhancement </code> <code> +16/-13 </code>  </summary>  

<br/>

>Enhance address validation rules and field constraints
><pre>
>• Change shipping.address_id from required_if to nullable with exists rule
>• Replace required_if with required_without for address_info fields
>• Add integer type validation for city_id, area_id, and district_id
>• Add max length constraints to string fields (street, building_type, building_number, floor,
>  apartment_number)
>• Add latitude, longitude, and is_default fields to validation rules
>• Make floor and apartment_number nullable instead of required
>• Fix conditional formatting in branch selection logic (elseif spacing)
></pre>
>
><a href='https://github.com/mitchdesigns-com/SaleSucre-BE/pull/169/files#diff-79f92388feeb5aebcf5b9dd6aed25ef907a4a38780ae7cd900cd07d56cfccf68'> app/Http/Requests/OrderRequest.php
 </a>
<hr/>

</details>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### yossef-ashraf-MD · 2026-02-05T16:05:48Z
@nadermohamed1998 @john0132 plz review

### qodo-code-review[bot] · 2026-02-05T16:11:05Z
<pre>ⓘ You are approaching your monthly quota for Qodo. <a href="https://www.qodo.ai/pricing">Upgrade your plan</a></pre>

<h3>Code Review by Qodo</h3>

<code>🐞 Bugs (2)</code>  <code>📘 Rule violations (3)</code>  <code>📎 Requirement gaps (0)</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

<details>
<summary>  1.  Unscoped <b><i>shipping.address_id</i></b> validation <code>📘 Rule violation</code> <code>⛨ Security</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>• The request validation only checks that <b><i>shipping.address_id</i></b> exists in <b><i>addresses</i></b> but does not
>   ensure it belongs to the authenticated user.
>• In the delivery flow, <b><i>addShippingData()</i></b> scopes the lookup to <b><i>Auth::user()-&gt;Address()</i></b>; if the
>   provided <b><i>address_id</i></b> belongs to another user, the lookup returns <b><i>null</i></b> and the code then
>   dereferences <b><i>$deliveryAddress</i></b>, risking a runtime error.
>• This violates the need for authorization-aware input validation and explicit handling of
>   null/invalid ownership edge cases.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[app/Http/Requests/OrderRequest.php[R54-58]](https://github.com/mitchdesigns-com/SaleSucre-BE/pull/169/files#diff-79f92388feeb5aebcf5b9dd6aed25ef907a4a38780ae7cd900cd07d56cfccf68R54-R58)</code>
>
>```diff
>+            'shipping.address_id' => ['nullable', Rule::exists('addresses', 'id')],
>+
>+            'shipping.address_info' => ['required_without:shipping.address_id', 'array'],
>+            'shipping.address_info.name' => ['required_without:shipping.address_id', 'string'],
>+            'shipping.address_info.city_id' => ['required_without:shipping.address_id', 'integer', 'exists:cities,id'],
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>Compliance requires security-first validation including authorization checks and robust edge-case
>handling. The new rule for <b><i>shipping.address_id</i></b> validates existence only, while the shipping logic
>scopes the address lookup to the current user and then uses <b><i>$deliveryAddress</i></b> without a null guard,
>which can fail when an address exists but is not owned by the user.
></pre>
>
> <code>Rule 6: Generic: Security-First Input Validation and Data Handling</code>
> <code>Rule 3: Generic: Robust Error Handling and Edge Case Management</code>
> <code>[app/Http/Requests/OrderRequest.php[54-58]](https://github.com/mitchdesigns-com/SaleSucre-BE/blob/452daa4e40ca2c9e2f790ff57e90738d9230c03a/app/Http/Requests/OrderRequest.php/#L54-L58)</code>
> <code>[Services/Queries/Mobile/OrderQueries.php[175-203]](https://github.com/mitchdesigns-com/SaleSucre-BE/blob/452daa4e40ca2c9e2f790ff57e90738d9230c03a/Services/Queries/Mobile/OrderQueries.php/#L175-L203)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>`shipping.address_id` is validated with a generic `exists` check that does not confirm ownership by the authenticated user. In `addShippingData()`, the address lookup is scoped to `Auth::user()-&gt;Address()`, so passing another user’s address ID yields `null` and later dereferences can crash.
>
>## Issue Context
>This is both an authorization/IDOR concern and a robustness issue (null dereference) in the delivery address flow.
>
>## Fix Focus Areas
>- app/Http/Requests/OrderRequest.php[54-58]
>- Services/Queries/Mobile/OrderQueries.php[175-203]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  2.  Local pickup validation broken <code>🐞 Bug</code> <code>✓ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>• <b><i>shipping.address_info.*</i></b> is now required whenever <b><i>shipping.address_id</i></b> is empty, regardless of
>   <b><i>shipping.type</i></b>.
>• For <b><i>shipping.type=local_pickup</i></b>, clients typically send only <b><i>shipping.pickup_from_store.*</i></b>; the
>   new rules will still require delivery address fields and reject valid local_pickup checkouts.
>• This can cause 422s and effectively disable the local_pickup path.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[app/Http/Requests/OrderRequest.php[R51-71]](https://github.com/mitchdesigns-com/SaleSucre-BE/pull/169/files#diff-79f92388feeb5aebcf5b9dd6aed25ef907a4a38780ae7cd900cd07d56cfccf68R51-R71)</code>
>
>```diff
>                 'regex:/^\d{1,2}(am|pm)\s*-\s*\d{1,2}(am|pm)$/i'
>             ],
> 
>-            'shipping.address_id' => ['required_if:user_logged_in,true', 'exists:addresses,id'],
>-
>-            'shipping.address_info' => ['required_if:user_logged_in,false', 'array'],
>-            'shipping.address_info.name' => ['required_if:user_logged_in,false', 'string'],
>-            'shipping.address_info.city_id' => ['required_if:user_logged_in,false', 'exists:cities,id'],
>-            'shipping.address_info.area_id' => ['required_if:user_logged_in,false', 'exists:areas,id'],
>-            'shipping.address_info.district_id' => ['required_if:user_logged_in,false', 'exists:districts,id'],
>-            'shipping.address_info.street' => ['required_if:user_logged_in,false', 'string'],
>-            'shipping.address_info.building_type' => ['required_if:user_logged_in,false', 'string'],
>-            'shipping.address_info.building_number' => ['required_if:user_logged_in,false', 'string'],
>-            'shipping.address_info.floor' => ['required_if:user_logged_in,false', 'string'],
>-            'shipping.address_info.apartment_number' => ['required_if:user_logged_in,false', 'string'],
>+            'shipping.address_id' => ['nullable', Rule::exists('addresses', 'id')],
>+
>+            'shipping.address_info' => ['required_without:shipping.address_id', 'array'],
>+            'shipping.address_info.name' => ['required_without:shipping.address_id', 'string'],
>+            'shipping.address_info.city_id' => ['required_without:shipping.address_id', 'integer', 'exists:cities,id'],
>+            'shipping.address_info.area_id' => ['required_without:shipping.address_id', 'integer', 'exists:areas,id'],
>+            'shipping.address_info.district_id' => ['nullable', 'integer', 'exists:districts,id'],
>+            'shipping.address_info.latitude' => ['nullable', 'string'],
>+            'shipping.address_info.longitude' => ['nullable', 'string'],
>+            'shipping.address_info.is_default' => ['nullable', 'boolean'],
>+            'shipping.address_info.street' => ['required_without:shipping.address_id', 'string', 'max:255'],
>+            'shipping.address_info.building_type' => ['required_without:shipping.address_id', 'string', 'max:50'],
>+            'shipping.address_info.building_number' => ['required_without:shipping.address_id', 'string', 'max:20'],
>+            'shipping.address_info.floor' => ['nullable', 'string', 'max:20'],
>+            'shipping.address_info.apartment_number' => ['nullable', 'string', 'max:20'],
> 
>             'shipping.pickup_from_store.city_id' => ['required_if:shipping.type,local_pickup', 'exists:cities,id'],
>             'shipping.pickup_from_store.area_id' => ['required_if:shipping.type,local_pickup', 'exists:areas,id'],
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>The rules explicitly support <b><i>local_pickup</i></b> and require pickup_from_store fields in that mode, but
>also require address_info whenever address_id is empty. Since local_pickup doesn’t necessarily send
>address_id, validation will fail even when all local pickup fields are present.
></pre>
>
> <code>[app/Http/Requests/OrderRequest.php[46-73]](https://github.com/mitchdesigns-com/SaleSucre-BE/blob/452daa4e40ca2c9e2f790ff57e90738d9230c03a/app/Http/Requests/OrderRequest.php/#L46-L73)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>`shipping.address_info` and its nested fields are required whenever `shipping.address_id` is empty, even for `shipping.type=local_pickup`. This likely breaks local pickup checkout.
>
>### Issue Context
>Local pickup already has its own required fields under `shipping.pickup_from_store.*`.
>
>### Fix Focus Areas
>- app/Http/Requests/OrderRequest.php[46-73]
>
>### Suggested fix
>Update the rules so delivery address fields apply only when `shipping.type` is `delivery`, e.g.:
>- Add `exclude_unless:shipping.type,delivery` to `shipping.address_id` and all `shipping.address_info.*` rules, and keep `required_without:shipping.address_id` for delivery only.
>  OR
>- Use `required_if:shipping.type,delivery` + `required_without:shipping.address_id` in combination so local_pickup skips these validations entirely.
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/review-recommended.png" height="20" alt="Remediation recommended">

<details>
<summary>  3.  <b><i>user_id</i></b> set via Auth <code>📘 Rule violation</code> <code>⛯ Reliability</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>• New address creation sets <b><i>user_id</i></b> using <b><i>Auth::id()</i></b> rather than the <b><i>$order-&gt;user_id</i></b>, coupling
>   persisted address ownership to the current auth context.
>• If this code path can be reached without a logged-in user (or when the order user differs from
>   <b><i>Auth::id()</i></b>), it can create orphan/misattributed addresses or trigger database errors.
>• This is an edge case that should be explicitly prevented (e.g., require auth) or handled safely.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Services/Queries/Mobile/OrderQueries.php[R178-183]](https://github.com/mitchdesigns-com/SaleSucre-BE/pull/169/files#diff-bfa73dfc2b7d3dc1ebd89c4d7070e130ee466213438457670f54a1e6c4fec423R178-R183)</code>
>
>```diff
>+                $deliveryAddress = Address::create([
>+                    'user_id' => Auth::id(),
>+                    'is_default' => $shipping['address_info']['is_default'] ?? 0,
>+                    'country_id' => $country_id,
>+                    'city_id' => $shipping['address_info']['city_id'],
>+                    'area_id' => $shipping['address_info']['area_id'],
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>Compliance requires robust handling of null/edge cases and secure handling of user-linked data. The
>new code assigns <b><i>user_id</i></b> from <b><i>Auth::id()</i></b> during address creation, which can be <b><i>null</i></b> or
>inconsistent with the order’s user identity depending on how the endpoint is called.
></pre>
>
> <code>Rule 3: Generic: Robust Error Handling and Edge Case Management</code>
> <code>Rule 6: Generic: Security-First Input Validation and Data Handling</code>
> <code>[Services/Queries/Mobile/OrderQueries.php[178-183]](https://github.com/mitchdesigns-com/SaleSucre-BE/blob/452daa4e40ca2c9e2f790ff57e90738d9230c03a/Services/Queries/Mobile/OrderQueries.php/#L178-L183)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>Address creation uses `Auth::id()` for `user_id`, which can be null or not match `$order-&gt;user_id` depending on request context. This can lead to misattributed/orphaned addresses or runtime failures.
>
>## Issue Context
>The shipping flow persists a new address record and then uses it to compute branch/rates and update the order; failures here can break checkout.
>
>## Fix Focus Areas
>- Services/Queries/Mobile/OrderQueries.php[178-195]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  4.  <b><i>latitude</i></b>/<b><i>longitude</i></b> accept strings <code>📘 Rule violation</code> <code>✓ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>• The new validation allows <b><i>shipping.address_info.latitude</i></b> and <b><i>shipping.address_info.longitude</i></b>
>   as arbitrary strings rather than numeric coordinates.
>• This weak validation increases the chance of storing invalid location data and can cause
>   downstream failures where numeric computations or geospatial logic are expected.
>• Strengthening validation helps meet security-first input handling expectations for external
>   user-provided fields.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[app/Http/Requests/OrderRequest.php[R61-62]](https://github.com/mitchdesigns-com/SaleSucre-BE/pull/169/files#diff-79f92388feeb5aebcf5b9dd6aed25ef907a4a38780ae7cd900cd07d56cfccf68R61-R62)</code>
>
>```diff
>+            'shipping.address_info.latitude' => ['nullable', 'string'],
>+            'shipping.address_info.longitude' => ['nullable', 'string'],
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>The compliance checklist requires external inputs to be validated and handled safely. Allowing
>arbitrary strings for coordinate fields is a gap in validation rigor for user-controlled input.
></pre>
>
> <code>Rule 6: Generic: Security-First Input Validation and Data Handling</code>
> <code>[app/Http/Requests/OrderRequest.php[61-62]](https://github.com/mitchdesigns-com/SaleSucre-BE/blob/452daa4e40ca2c9e2f790ff57e90738d9230c03a/app/Http/Requests/OrderRequest.php/#L61-L62)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>`latitude` and `longitude` are validated as `string`, allowing arbitrary user input that is not guaranteed to be a valid coordinate.
>
>## Issue Context
>These fields are persisted during address creation and may later be used for distance or serviceability checks.
>
>## Fix Focus Areas
>- app/Http/Requests/OrderRequest.php[61-62]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  5.  Mobile address semantics diverge <code>🐞 Bug</code> <code>⛯ Reliability</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>• Mobile checkout switched from <b><i>updateOrCreate</i></b> to unconditional <b><i>Address::create</i></b>, creating a new
>   address row for every delivery checkout using address_info.
>• Mobile also changes <b><i>is_default</i></b> behavior from forced default (<b><i>is_default =&gt; 1</i></b> in non-mobile) to
>   client-controlled, which may lead to no default address or multiple defaults.
>• This divergence from the non-mobile checkout path increases the risk of data integrity issues and
>   address table bloat/perf degradation.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Services/Queries/Mobile/OrderQueries.php[R178-193]](https://github.com/mitchdesigns-com/SaleSucre-BE/pull/169/files#diff-bfa73dfc2b7d3dc1ebd89c4d7070e130ee466213438457670f54a1e6c4fec423R178-R193)</code>
>
>```diff
>+                $deliveryAddress = Address::create([
>+                    'user_id' => Auth::id(),
>+                    'is_default' => $shipping['address_info']['is_default'] ?? 0,
>+                    'country_id' => $country_id,
>+                    'city_id' => $shipping['address_info']['city_id'],
>+                    'area_id' => $shipping['address_info']['area_id'],
>+                    'district_id' => $shipping['address_info']['district_id'] ?? null,
>+                    'name' => $shipping['address_info']['name'],
>+                    'street' => $shipping['address_info']['street'],
>+                    'building_type' => $shipping['address_info']['building_type'] ?? '',
>+                    'building_number' => $shipping['address_info']['building_number'] ?? '',
>+                    'floor' => $shipping['address_info']['floor'] ?? '',
>+                    'apartment_number' => $shipping['address_info']['apartment_number'] ?? '',
>+                    'latitude' => $shipping['address_info']['latitude'] ?? null,
>+                    'longitude' => $shipping['address_info']['longitude'] ?? null,
>+                ]);
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>The mobile path now always creates a new Address record (instead of updating an existing one), and
>takes <b><i>is_default</i></b> from input. The non-mobile path still updateOrCreate’s a single address and
>forces it default, so the system will behave differently depending on channel.
></pre>
>
> <code>[Services/Queries/Mobile/OrderQueries.php[174-194]](https://github.com/mitchdesigns-com/SaleSucre-BE/blob/452daa4e40ca2c9e2f790ff57e90738d9230c03a/Services/Queries/Mobile/OrderQueries.php/#L174-L194)</code>
> <code>[Services/Queries/OrderQueries.php[180-199]](https://github.com/mitchdesigns-com/SaleSucre-BE/blob/452daa4e40ca2c9e2f790ff57e90738d9230c03a/Services/Queries/OrderQueries.php/#L180-L199)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>Mobile checkout creates a fresh Address row for each delivery checkout (address_info) and allows client-controlled `is_default`, diverging from non-mobile checkout which uses `updateOrCreate` and forces `is_default=1`.
>
>### Issue Context
>This can lead to address table bloat and inconsistent default-address behavior across channels.
>
>### Fix Focus Areas
>- Services/Queries/Mobile/OrderQueries.php[174-194]
>- Services/Queries/OrderQueries.php[180-199]
>
>### Suggested fix options
>1. If the product requirement is **single primary address**:
>   - Revert mobile to `$order-&gt;user-&gt;Address()-&gt;updateOrCreate(...)` and force `is_default=1` (matching non-mobile).
>2. If the requirement is **multiple saved addresses**:
>   - Keep `create`, but when `is_default` is true, unset other defaults for the same user in a transaction.
>   - Consider rate-limiting/guardrails (e.g., avoid creating duplicates for identical address payloads).
>3. In either case, prefer `user_id =&gt; $order-&gt;user_id` (not `Auth::id()`) inside query classes to reduce hidden coupling to request auth context.
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">
<pre>ⓘ The new review experience is currently in Beta. <a href="https://docs.qodo.ai/qodo-documentation/code-review">Learn more</a></pre>
<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<!-- https://github.com/mitchdesigns-com/SaleSucre-BE/commit/452daa4e40ca2c9e2f790ff57e90738d9230c03a -->

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>
