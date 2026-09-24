# mitchdesigns-com/Ecral-be #970 — Add rental duration rules and mileage allowance features

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/970
- **اتعمل:** 2026-03-02T13:00:06Z · **آخر تحديث:** 2026-03-02T13:06:44Z
- **الكومنتات:** 0 ملخّص مراجعة، 2 على الكود، 3 في المحادثة
- **المراجعين:** qodo-code-review[bot], yossef-ashraf-MD

---

## كومنتات على الكود

### `Modules/Offer/app/Http/Services/Admin/OfferService.php`:118 — qodo-code-review[bot] · 2026-03-02T13:06:44Z
```diff
@@ -80,13 +102,48 @@ public function update($id, $request): array
             ];
         }
 
-        $oldData = $data->toArray();
+        // Separate offer rules data from main offer data
+        $offerRulesData = [];
+        if (isset($request['min_days'])) {
+            $offerRulesData['min_days'] = $request['min_days'];
+            unset($request['min_days']);
+        }
+        if (isset($request['max_days'])) {
+            $offerRulesData['max_days'] = $request['max_days'];
+            unset($request['max_days']);
+        }
+        if (isset($request['only_during_offer_date'])) {
+            $offerRulesData['only_during_offer_date'] = $request['only_during_offer_date'];
+            unset($request['only_during_offer_date']);
+        }
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2025/12/v2-action-required.svg" height="20" alt="Action required">

1\. Null <b><i>min_days</i></b> not saved <code>📎 Requirement gap</code> <code>✓ Correctness</code>

<pre>
The update flow uses <b><i>isset($request[&#x27;min_days&#x27;])</i></b> / <b><i>isset($request[&#x27;max_days&#x27;])</i></b>, which evaluates
to false when the provided value is <b><i>null</i></b>, so clearing these fields will not update the stored
rental duration rule. This can cause the offer to show previously saved Min/Max Days values when
reopened after an update.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
## Issue description
The update logic uses `isset($request['min_days'])` / `isset($request['max_days'])`, which returns false when the key exists but the value is `null`. Since validation allows these fields to be `nullable`, clearing Min/Max Days will not be persisted, causing the offer to reopen with old values.

## Issue Context
We need Rental Duration Rule edits (Min Days/Max Days) to persist after updating an offer, including the case where an admin clears a value.

## Fix Focus Areas
- Modules/Offer/app/Http/Services/Admin/OfferService.php[105-141]
- Modules/Offer/app/Http/Services/Admin/OfferService.php[71-82]
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/970#discussion_r2872345369</sub>

### `Modules/Offer/app/Http/Services/Admin/OfferService.php`:135 — qodo-code-review[bot] · 2026-03-02T13:06:44Z
```diff
@@ -80,13 +102,48 @@ public function update($id, $request): array
             ];
         }
 
-        $oldData = $data->toArray();
+        // Separate offer rules data from main offer data
+        $offerRulesData = [];
+        if (isset($request['min_days'])) {
+            $offerRulesData['min_days'] = $request['min_days'];
+            unset($request['min_days']);
+        }
+        if (isset($request['max_days'])) {
+            $offerRulesData['max_days'] = $request['max_days'];
+            unset($request['max_days']);
+        }
+        if (isset($request['only_during_offer_date'])) {
+            $offerRulesData['only_during_offer_date'] = $request['only_during_offer_date'];
+            unset($request['only_during_offer_date']);
+        }
+
+        // Update the offer
         $data = $this->offerRepository->update($id, $request);
 
+        // Handle offer rules (min_days, max_days)
+        if (!empty($offerRulesData)) {
+            $existingRule = $this->offerRuleRepository->findByOfferAndType($id, 'rental_duration');
+            $conditions = $existingRule ? $existingRule->conditions : [];
+            if (isset($offerRulesData['min_days'])) {
+                $conditions['min_days'] = $offerRulesData['min_days'];
+            }
+            if (isset($offerRulesData['max_days'])) {
+                $conditions['max_days'] = $offerRulesData['max_days'];
+            }
+            if (isset($offerRulesData['only_during_offer_date'])) {
+                $conditions['only_during_offer_date'] = $offerRulesData['only_during_offer_date'];
+            }
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2025/12/v2-action-required.svg" height="20" alt="Action required">

2\. Null conditions fatal <code>🐞 Bug</code> <code>⛯ Reliability</code>

<pre>
If an existing OfferRule row has NULL <b><i>conditions</i></b> (column is nullable), <b><i>OfferService::update()</i></b>
assigns <b><i>$conditions = $existingRule-&gt;conditions</i></b> and then writes array offsets on it, which can
fatal at runtime and break offer updates.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
### Issue description
Updating an offer’s rental-duration rule can fatal when the existing `offer_rules.conditions` is `NULL`, because the code writes array offsets on a null value.

### Issue Context
The DB column is nullable, so NULL is a valid persisted state.

### Fix Focus Areas
- Modules/Offer/app/Http/Services/Admin/OfferService.php[124-140]
- Modules/Offer/database/migrations/2025_09_24_142714_create_offer_rules_table.php[14-20]
- Modules/Offer/app/Models/OfferRule.php[15-23]
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/970#discussion_r2872345372</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-03-02T13:00:23Z
<h3>Review Summary by Qodo</h3>

Fix offer rental duration rules persistence and API response

<code>🐞 Bug fix</code> <code>✨ Enhancement</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>Walkthroughs</h3>

<details open>
<summary>Description</summary>

<br/>

<pre>
• Fix min/max rental days and offer date rules not persisting during create/update operations
• Implement OfferRuleRepository for centralized rule management and persistence
• Add rental duration validation rules to offer create/update request classes
• Expose min_days, max_days, and only_during_offer_date in API responses via OfferResource
• Establish Offer-to-OfferRule relationship to prevent unintended date modifications
</pre>
</details>

<details>
<summary>Diagram</summary>

<br/>

>
```mermaid
flowchart LR
  A["Request Data<br/>min_days, max_days"] --> B["OfferService<br/>Separates rules from offer"]
  B --> C["OfferRepository<br/>Updates offer only"]
  B --> D["OfferRuleRepository<br/>Persists rules"]
  C --> E["Offer Model<br/>with rules relationship"]
  D --> F["OfferRule Model<br/>conditions JSON"]
  E --> G["OfferResource<br/>Extracts and exposes rules"]
  F --> G
```



</details>




<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>File Changes</h3>

<details>
<summary>1. Modules/Offer/app/Http/Repositories/OfferRuleRepository.php
 <code>✨ Enhancement</code> <code> +51/-0 </code>  </summary>  

<br/>

>Create OfferRuleRepository for rule persistence
><pre>
>• New repository class extending BaseRepository for OfferRule model
>• Implements findByOfferAndType() to query rules by offer_id and rule_type
>• Implements updateOrCreateRule() to persist or update rule conditions
>• Implements getRulesByOfferId() to retrieve all rules for an offer
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/970/files#diff-83a7e16236b6d2041c5e7b2826dc31e463bdc35e3c0210ed688b1051a4fa4305'> Modules/Offer/app/Http/Repositories/OfferRuleRepository.php
 </a>
<hr/>

</details>

<details>
<summary>2. Modules/Offer/app/Http/Requests/Offer/Admin/OfferCreateRequest.php
 <code>✨ Enhancement</code> <code> +14/-2 </code>  </summary>  

<br/>

>Add rental duration validation to create request
><pre>
>• Add validation rules for min_days (nullable, integer, min:1)
>• Add validation rules for max_days (nullable, integer, min:1, gte:min_days)
>• Add validation rules for only_during_offer_date (nullable, boolean)
>• Add corresponding validation error messages for all three new fields
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/970/files#diff-0dd2362fdf44a8c6c51e77c1f2d48a23c141fa933608a4584e0a44922d011d1c'> Modules/Offer/app/Http/Requests/Offer/Admin/OfferCreateRequest.php
 </a>
<hr/>

</details>

<details>
<summary>3. Modules/Offer/app/Http/Requests/Offer/Admin/OfferUpdateRequest.php
 <code>✨ Enhancement</code> <code> +12/-0 </code>  </summary>  

<br/>

>Add rental duration validation to update request
><pre>
>• Add validation rules for min_days (nullable, integer, min:1)
>• Add validation rules for max_days (nullable, integer, min:1, gte:min_days)
>• Add validation rules for only_during_offer_date (nullable, boolean)
>• Add corresponding validation error messages for all three new fields
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/970/files#diff-c7a8c4f216c36ff44f11fe43f71db1a262c6ab0517bbd90c7586654f97c463d5'> Modules/Offer/app/Http/Requests/Offer/Admin/OfferUpdateRequest.php
 </a>
<hr/>

</details>

<details><summary><ins><strong>View more (3)</strong></ins></summary><br/>
<details>
<summary>4. Modules/Offer/app/Http/Resources/OfferResource.php
 <code>✨ Enhancement</code> <code> +13/-0 </code>  </summary>  

<br/>

>Expose rental duration rules in API response
><pre>
>• Extract rental_duration rule from offer rules relationship
>• Parse min_days, max_days, and only_during_offer_date from rule conditions JSON
>• Include extracted rule fields in API response array
>• Handle null/missing conditions gracefully with default values
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/970/files#diff-e672d85fd038d7bb595aa080859193fcfaf7366f772d83327690634fde6c6acb'> Modules/Offer/app/Http/Resources/OfferResource.php
 </a>
<hr/>

</details>

<details>
<summary>5. Modules/Offer/app/Http/Services/Admin/OfferService.php
 <code>✨ Enhancement</code> <code> +62/-5 </code>  </summary>  

<br/>

>Implement rule persistence logic in OfferService
><pre>
>• Inject OfferRuleRepository dependency into constructor
>• Ensure rules relationship is always loaded in pagination() method
>• Load rules relationship in findById() method
>• Separate rule fields from offer data in create() before persisting
>• Create rental_duration rule with min_days, max_days, only_during_offer_date defaults
>• Separate rule fields from offer data in update() to prevent unintended modifications
>• Merge new rule values with existing conditions to preserve other rule data
>• Load rules relationship in responses for both create and update operations
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/970/files#diff-2ec9b9a2f58206c4ebcb1e0ee641ce0b26a22d40116b167a0775fc7c62564ce4'> Modules/Offer/app/Http/Services/Admin/OfferService.php
 </a>
<hr/>

</details>

<details>
<summary>6. Modules/Offer/app/Models/Offer.php
 <code>✨ Enhancement</code> <code> +5/-0 </code>  </summary>  

<br/>

>Add rules relationship to Offer model
><pre>
>• Add HasMany relationship to OfferRule model via rules() method
>• Enable eager loading and access to offer rules through model relationship
></pre>
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/970/files#diff-02d66a5855f4df8d1af74e020179453919640e35abf25ab2ce311bab36bdfe97'> Modules/Offer/app/Models/Offer.php
 </a>
<hr/>

</details>

</details>
<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### qodo-code-review[bot] · 2026-03-02T13:00:24Z
<h3>Code Review by Qodo</h3>

<code>🐞 Bugs (5)</code>  <code>📘 Rule violations (0)</code>  <code>📎 Requirement gaps (1)</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

<details>
<summary>  1.  Null <b><i>min_days</i></b> not saved <code>📎 Requirement gap</code> <code>✓ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>The update flow uses <b><i>isset($request[&#x27;min_days&#x27;])</i></b> / <b><i>isset($request[&#x27;max_days&#x27;])</i></b>, which evaluates
>to false when the provided value is <b><i>null</i></b>, so clearing these fields will not update the stored
>rental duration rule. This can cause the offer to show previously saved Min/Max Days values when
>reopened after an update.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Offer/app/Http/Services/Admin/OfferService.php[R105-118]](https://github.com/mitchdesigns-com/Ecral-be/pull/970/files#diff-2ec9b9a2f58206c4ebcb1e0ee641ce0b26a22d40116b167a0775fc7c62564ce4R105-R118)</code>
>
>```diff
>+        // Separate offer rules data from main offer data
>+        $offerRulesData = [];
>+        if (isset($request['min_days'])) {
>+            $offerRulesData['min_days'] = $request['min_days'];
>+            unset($request['min_days']);
>+        }
>+        if (isset($request['max_days'])) {
>+            $offerRulesData['max_days'] = $request['max_days'];
>+            unset($request['max_days']);
>+        }
>+        if (isset($request['only_during_offer_date'])) {
>+            $offerRulesData['only_during_offer_date'] = $request['only_during_offer_date'];
>+            unset($request['only_during_offer_date']);
>+        }
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>Compliance requires Min/Max Days edits to persist after updating an offer. The request explicitly
>allows <b><i>min_days</i></b>/<b><i>max_days</i></b> to be <b><i>nullable</i></b>, but the update logic only processes these fields when
><b><i>isset(...)</i></b> is true—meaning null updates (e.g., clearing a field) are ignored and the rule is not
>updated.
></pre>
>
> <code>[Offer rental duration rule (Min Days/Max Days) changes persist after updating an offer](https://github.com/mitchdesigns-com/Ecral-be/issues/956)</code>
> <code>[Modules/Offer/app/Http/Services/Admin/OfferService.php[105-118]](https://github.com/mitchdesigns-com/Ecral-be/blob/2bb7265dd5541e00e081e4544fad5f1c8e487f88/Modules/Offer/app/Http/Services/Admin/OfferService.php/#L105-L118)</code>
> <code>[Modules/Offer/app/Http/Requests/Offer/Admin/OfferUpdateRequest.php[49-55]](https://github.com/mitchdesigns-com/Ecral-be/blob/2bb7265dd5541e00e081e4544fad5f1c8e487f88/Modules/Offer/app/Http/Requests/Offer/Admin/OfferUpdateRequest.php/#L49-L55)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>The update logic uses `isset($request[&#x27;min_days&#x27;])` / `isset($request[&#x27;max_days&#x27;])`, which returns false when the key exists but the value is `null`. Since validation allows these fields to be `nullable`, clearing Min/Max Days will not be persisted, causing the offer to reopen with old values.
>
>## Issue Context
>We need Rental Duration Rule edits (Min Days/Max Days) to persist after updating an offer, including the case where an admin clears a value.
>
>## Fix Focus Areas
>- Modules/Offer/app/Http/Services/Admin/OfferService.php[105-141]
>- Modules/Offer/app/Http/Services/Admin/OfferService.php[71-82]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  2.  Null conditions fatal <code>🐞 Bug</code> <code>⛯ Reliability</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>If an existing OfferRule row has NULL <b><i>conditions</i></b> (column is nullable), <b><i>OfferService::update()</i></b>
>assigns <b><i>$conditions = $existingRule-&gt;conditions</i></b> and then writes array offsets on it, which can
>fatal at runtime and break offer updates.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Offer/app/Http/Services/Admin/OfferService.php[R125-135]](https://github.com/mitchdesigns-com/Ecral-be/pull/970/files#diff-2ec9b9a2f58206c4ebcb1e0ee641ce0b26a22d40116b167a0775fc7c62564ce4R125-R135)</code>
>
>```diff
>+            $existingRule = $this->offerRuleRepository->findByOfferAndType($id, 'rental_duration');
>+            $conditions = $existingRule ? $existingRule->conditions : [];
>+            if (isset($offerRulesData['min_days'])) {
>+                $conditions['min_days'] = $offerRulesData['min_days'];
>+            }
>+            if (isset($offerRulesData['max_days'])) {
>+                $conditions['max_days'] = $offerRulesData['max_days'];
>+            }
>+            if (isset($offerRulesData['only_during_offer_date'])) {
>+                $conditions['only_during_offer_date'] = $offerRulesData['only_during_offer_date'];
>+            }
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
><b><i>offer_rules.conditions</i></b> is nullable, so an existing rule may legitimately have <b><i>conditions = NULL</i></b>.
>The update path treats <b><i>$existingRule-&gt;conditions</i></b> as an array and writes <b><i>$conditions[&#x27;min_days&#x27;]</i></b>
>etc., which is unsafe when <b><i>$conditions</i></b> is null.
></pre>
>
> <code>[Modules/Offer/app/Http/Services/Admin/OfferService.php[124-140]](https://github.com/mitchdesigns-com/Ecral-be/blob/2bb7265dd5541e00e081e4544fad5f1c8e487f88/Modules/Offer/app/Http/Services/Admin/OfferService.php/#L124-L140)</code>
> <code>[Modules/Offer/database/migrations/2025_09_24_142714_create_offer_rules_table.php[14-20]](https://github.com/mitchdesigns-com/Ecral-be/blob/2bb7265dd5541e00e081e4544fad5f1c8e487f88/Modules/Offer/database/migrations/2025_09_24_142714_create_offer_rules_table.php/#L14-L20)</code>
> <code>[Modules/Offer/app/Models/OfferRule.php[15-23]](https://github.com/mitchdesigns-com/Ecral-be/blob/2bb7265dd5541e00e081e4544fad5f1c8e487f88/Modules/Offer/app/Models/OfferRule.php/#L15-L23)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>Updating an offer’s rental-duration rule can fatal when the existing `offer_rules.conditions` is `NULL`, because the code writes array offsets on a null value.
>
>### Issue Context
>The DB column is nullable, so NULL is a valid persisted state.
>
>### Fix Focus Areas
>- Modules/Offer/app/Http/Services/Admin/OfferService.php[124-140]
>- Modules/Offer/database/migrations/2025_09_24_142714_create_offer_rules_table.php[14-20]
>- Modules/Offer/app/Models/OfferRule.php[15-23]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/review-recommended.png" height="20" alt="Remediation recommended">

<details>
<summary>  3.  Rules not uniquely constrained <code>🐞 Bug</code> <code>✓ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>Repository logic assumes one rule per (offer_id, rule_type) via <b><i>updateOrCreate()</i></b> and <b><i>first()</i></b>,
>but the schema has no unique index; duplicates can lead to non-deterministic reads/updates and
>“phantom” rules.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Offer/app/Http/Repositories/OfferRuleRepository.php[R21-41]](https://github.com/mitchdesigns-com/Ecral-be/pull/970/files#diff-83a7e16236b6d2041c5e7b2826dc31e463bdc35e3c0210ed688b1051a4fa4305R21-R41)</code>
>
>```diff
>+    public function findByOfferAndType(int $offerId, string $ruleType): ?OfferRule
>+    {
>+        return $this->Model->where('offer_id', $offerId)
>+            ->where('rule_type', $ruleType)
>+            ->first();
>+    }
>+
>+    /**
>+     * Update or create offer rule
>+     */
>+    public function updateOrCreateRule(int $offerId, string $ruleType, array $conditions): OfferRule
>+    {
>+        return $this->Model->updateOrCreate(
>+            [
>+                'offer_id' => $offerId,
>+                'rule_type' => $ruleType
>+            ],
>+            [
>+                'conditions' => $conditions
>+            ]
>+        );
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
><b><i>updateOrCreate()</i></b> is only safe against duplicates when the match columns are uniquely constrained.
>The migration defines no unique key, and lookups use <b><i>first()</i></b>, so duplicates can cause the wrong
>row to be updated/returned.
></pre>
>
> <code>[Modules/Offer/app/Http/Repositories/OfferRuleRepository.php[21-26]](https://github.com/mitchdesigns-com/Ecral-be/blob/2bb7265dd5541e00e081e4544fad5f1c8e487f88/Modules/Offer/app/Http/Repositories/OfferRuleRepository.php/#L21-L26)</code>
> <code>[Modules/Offer/app/Http/Repositories/OfferRuleRepository.php[31-41]](https://github.com/mitchdesigns-com/Ecral-be/blob/2bb7265dd5541e00e081e4544fad5f1c8e487f88/Modules/Offer/app/Http/Repositories/OfferRuleRepository.php/#L31-L41)</code>
> <code>[Modules/Offer/database/migrations/2025_09_24_142714_create_offer_rules_table.php[14-20]](https://github.com/mitchdesigns-com/Ecral-be/blob/2bb7265dd5541e00e081e4544fad5f1c8e487f88/Modules/Offer/database/migrations/2025_09_24_142714_create_offer_rules_table.php/#L14-L20)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>The code assumes a single rule per `(offer_id, rule_type)`, but the database schema doesn’t enforce uniqueness. This can cause non-deterministic behavior when duplicates exist.
>
>### Issue Context
>`updateOrCreate` + `first()` behave predictably only when the matched columns are unique.
>
>### Fix Focus Areas
>- Modules/Offer/app/Http/Repositories/OfferRuleRepository.php[21-41]
>- Modules/Offer/database/migrations/2025_09_24_142714_create_offer_rules_table.php[14-20]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  4.  Non-atomic offer+rules writes <code>🐞 Bug</code> <code>⛯ Reliability</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>Offer create/update now performs multiple DB writes (offers + translations + offer_rules) without a
>transaction; failures mid-way can leave persisted offers with missing/stale rules.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Offer/app/Http/Services/Admin/OfferService.php[R71-82]](https://github.com/mitchdesigns-com/Ecral-be/pull/970/files#diff-2ec9b9a2f58206c4ebcb1e0ee641ce0b26a22d40116b167a0775fc7c62564ce4R71-R82)</code>
>
>```diff
>+        // Handle offer rules (min_days, max_days, only_during_offer_date)
>+        if (isset($request['min_days']) || isset($request['max_days']) || isset($request['only_during_offer_date'])) {
>+            $this->offerRuleRepository->updateOrCreateRule(
>+                $data->id,
>+                'rental_duration',
>+                [
>+                    'min_days' => $request['min_days'] ?? 1,
>+                    'max_days' => $request['max_days'] ?? 365,
>+                    'only_during_offer_date' => $request['only_during_offer_date'] ?? false,
>+                ]
>+            );
>+        }
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>Offer creation writes the offer first, then separately writes the rule. BaseRepository create is not
>wrapped in a transaction, so the overall operation isn’t atomic.
></pre>
>
> <code>[Modules/Offer/app/Http/Services/Admin/OfferService.php[68-82]](https://github.com/mitchdesigns-com/Ecral-be/blob/2bb7265dd5541e00e081e4544fad5f1c8e487f88/Modules/Offer/app/Http/Services/Admin/OfferService.php/#L68-L82)</code>
> <code>[app/Http/Abstract/BaseRepository.php[38-64]](https://github.com/mitchdesigns-com/Ecral-be/blob/2bb7265dd5541e00e081e4544fad5f1c8e487f88/app/Http/Abstract/BaseRepository.php/#L38-L64)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>Offer creation/update and offer rule upsert are separate writes without a transaction, risking partial persistence on failure.
>
>### Issue Context
>This PR increases multi-table writes in OfferService.
>
>### Fix Focus Areas
>- Modules/Offer/app/Http/Services/Admin/OfferService.php[68-82]
>- Modules/Offer/app/Http/Services/Admin/OfferService.php[105-141]
>- app/Http/Abstract/BaseRepository.php[38-64]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  5.  Dates not forced Y-m-d <code>🐞 Bug</code> <code>✓ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>OfferResource returns <b><i>start_date</i></b>/<b><i>end_date</i></b> directly from date casts (Carbon/date objects) rather
>than fixed <b><i>Y-m-d</i></b> strings; this contradicts the stated fix intent and can keep clients
>round-tripping date-times instead of date-only values.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Offer/app/Http/Resources/OfferResource.php[R38-40]](https://github.com/mitchdesigns-com/Ecral-be/pull/970/files#diff-e672d85fd038d7bb595aa080859193fcfaf7366f772d83327690634fde6c6acbR38-R40)</code>
>
>```diff
>             'start_date' => $this->start_date,
>             'end_date' => $this->end_date,
>             'status' => $this->status,
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>The Offer model still casts dates as <b><i>date</i></b> (not <b><i>date:Y-m-d</i></b>), and the resource returns those
>values directly. App timezone is non-UTC, increasing the risk of inconsistent client/server
>date-time interpretation when the client sends back serialized date-times.
></pre>
>
> <code>[Modules/Offer/app/Http/Resources/OfferResource.php[38-43]](https://github.com/mitchdesigns-com/Ecral-be/blob/2bb7265dd5541e00e081e4544fad5f1c8e487f88/Modules/Offer/app/Http/Resources/OfferResource.php/#L38-L43)</code>
> <code>[Modules/Offer/app/Models/Offer.php[24-27]](https://github.com/mitchdesigns-com/Ecral-be/blob/2bb7265dd5541e00e081e4544fad5f1c8e487f88/Modules/Offer/app/Models/Offer.php/#L24-L27)</code>
> <code>[config/app.php[60-69]](https://github.com/mitchdesigns-com/Ecral-be/blob/2bb7265dd5541e00e081e4544fad5f1c8e487f88/config/app.php/#L60-L69)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>Offer API responses still expose dates as date objects (not guaranteed `Y-m-d` strings), which can keep the original “unexpected end date change” class of bugs alive when clients round-trip values.
>
>### Issue Context
>The offer table stores DATE columns; the API should ideally speak date-only strings for these fields.
>
>### Fix Focus Areas
>- Modules/Offer/app/Models/Offer.php[24-27]
>- Modules/Offer/app/Http/Resources/OfferResource.php[31-47]
>- Modules/Offer/app/Http/Requests/Offer/Admin/OfferCreateRequest.php[38-44]
>- Modules/Offer/app/Http/Requests/Offer/Admin/OfferUpdateRequest.php[49-55]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/other.png" height="20" alt="Advisory comments">

<details>
<summary>  6.  Defaults vs validation mismatch <code>🐞 Bug</code> <code>✓ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>Service defaults <b><i>min_days</i></b> to 1 when omitted, but validation still ties <b><i>max_days</i></b> to <b><i>min_days</i></b>
>via <b><i>gte:min_days</i></b> while <b><i>min_days</i></b> is nullable; this can make some partial inputs unexpectedly fail
>validation (or validate inconsistently).
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Offer/app/Http/Services/Admin/OfferService.php[R72-81]](https://github.com/mitchdesigns-com/Ecral-be/pull/970/files#diff-2ec9b9a2f58206c4ebcb1e0ee641ce0b26a22d40116b167a0775fc7c62564ce4R72-R81)</code>
>
>```diff
>+        if (isset($request['min_days']) || isset($request['max_days']) || isset($request['only_during_offer_date'])) {
>+            $this->offerRuleRepository->updateOrCreateRule(
>+                $data->id,
>+                'rental_duration',
>+                [
>+                    'min_days' => $request['min_days'] ?? 1,
>+                    'max_days' => $request['max_days'] ?? 365,
>+                    'only_during_offer_date' => $request['only_during_offer_date'] ?? false,
>+                ]
>+            );
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>The service explicitly supports missing <b><i>min_days</i></b> by applying a default, but the request validation
>compares <b><i>max_days</i></b> against the raw request <b><i>min_days</i></b> value, not the service default, so the
>contract is inconsistent.
></pre>
>
> <code>[Modules/Offer/app/Http/Services/Admin/OfferService.php[71-80]](https://github.com/mitchdesigns-com/Ecral-be/blob/2bb7265dd5541e00e081e4544fad5f1c8e487f88/Modules/Offer/app/Http/Services/Admin/OfferService.php/#L71-L80)</code>
> <code>[Modules/Offer/app/Http/Requests/Offer/Admin/OfferCreateRequest.php[41-43]](https://github.com/mitchdesigns-com/Ecral-be/blob/2bb7265dd5541e00e081e4544fad5f1c8e487f88/Modules/Offer/app/Http/Requests/Offer/Admin/OfferCreateRequest.php/#L41-L43)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>Validation rules and service defaults disagree about whether `min_days` can be omitted when setting `max_days`.
>
>### Issue Context
>Service applies defaults for missing min/max when any rule field is present.
>
>### Fix Focus Areas
>- Modules/Offer/app/Http/Services/Admin/OfferService.php[68-82]
>- Modules/Offer/app/Http/Requests/Offer/Admin/OfferCreateRequest.php[38-44]
>- Modules/Offer/app/Http/Requests/Offer/Admin/OfferUpdateRequest.php[49-55]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">
<pre>ⓘ The new review experience is currently in Beta. <a href="https://docs.qodo.ai/qodo-documentation/code-review">Learn more</a></pre>
<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/2bb7265dd5541e00e081e4544fad5f1c8e487f88 -->

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### yossef-ashraf-MD · 2026-03-02T13:00:44Z
@nadermohamed1998 
## . Create New Offer

```bash
curl -X POST "http://localhost/api/admin/offers" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "translations": {
      "name": "Weekend Special",
      "description": "Special discount for weekend rentals"
    },
    "type": "rental",
    "discount_type": "percentage",
    "discount_value": 15,
    "start_date": "2024-03-01",
    "end_date": "2024-03-31",
    "status": "active",
    "min_days": 2,
    "max_days": 5,
    "only_during_offer_date": true
  }'
```
