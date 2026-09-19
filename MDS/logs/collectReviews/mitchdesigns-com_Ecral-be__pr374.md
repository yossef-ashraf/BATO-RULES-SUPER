# mitchdesigns-com/Ecral-be #374 — feat(booking): add offer support to booking models and trait

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/374
- **اتعمل:** 2025-10-01T15:47:30Z · **آخر تحديث:** 2025-10-02T07:56:54Z
- **الكومنتات:** 1 ملخّص مراجعة، 8 على الكود، 2 في المحادثة
- **المراجعين:** nadermohamed1998, qodo-code-review[bot]

---

## ملخّصات المراجعات

### nadermohamed1998 — `COMMENTED` · 2025-10-01T16:33:43Z
Overall feedback on the PR:
- this feature was implemented using AI without using the human brain to set the feature needs and way of work!
- You were informed that any AI code snippet or feature will be immediately closed
- Tomorrow at 10:30 AM if there was no clarification for all the asked questions, this PR will be closed immediately.

## كومنتات على الكود

### `Modules/Booking/app/Traits/OfferApplication.php`:1 — nadermohamed1998 · 2025-10-01T16:10:59Z
**nadermohamed1998:** Wrong naming convention for the Trait, please stick with the Laravel framework naming convention
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/374#discussion_r2395142004</sub>

### `Modules/Booking/app/Traits/OfferApplication.php`:40 — nadermohamed1998 · 2025-10-01T16:12:59Z
```diff
@@ -0,0 +1,186 @@
+<?php
+
+namespace Modules\Booking\Traits;
+
+use Carbon\Carbon;
+use Modules\Offer\Models\Offer;
+use Modules\Offer\Models\OfferRule;
+
+trait OfferApplication
+{
+    public function applyOffer(array $bookingData, string $bookingType, bool $getBestOffer = true): ?array
+    {
+        $now = Carbon::now();
+        $totalAmount = floatval($bookingData['total_amount'] ?? 0);
+
+        $offers = Offer::where('status', 'active')
+            ->where(function ($query) use ($now) {
+                $query->where(function ($q) {
+                    $q->whereNull('start_date')->whereNull('end_date');
+                })->orWhere(function ($q) use ($now) {
+                    $q->whereNull('start_date')->where('end_date', '>=', $now);
+                })->orWhere(function ($q) use ($now) {
+                    $q->where('start_date', '<=', $now)->whereNull('end_date');
+                })->orWhere(function ($q) use ($now) {
+                    $q->where('start_date', '<=', $now)->where('end_date', '>=', $now);
+                });
+            })
+            ->with('rules')
+            ->get();
+
+        if ($offers->isEmpty()) {
+            return null;
+        }
+
+        $bestOffer = null;
+        $highestDiscount = 0.0;
+
+        foreach ($offers as $offer) {
+            // keep original semantic: offer type must be 'all' or match booking type
+            if ($offer->type !== 'all' && $offer->type !== $bookingType) {
```
**nadermohamed1998:** using same condition "offer->type !== 'all' && $offer->type !== $bookingType" here and inside the function, then calling the function after the check.
This will cause a confusion and extra unneeded processing
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/374#discussion_r2395146200</sub>

### `Modules/Booking/app/Traits/OfferApplication.php`:66 — nadermohamed1998 · 2025-10-01T16:14:30Z
```diff
@@ -0,0 +1,186 @@
+<?php
+
+namespace Modules\Booking\Traits;
+
+use Carbon\Carbon;
+use Modules\Offer\Models\Offer;
+use Modules\Offer\Models\OfferRule;
+
+trait OfferApplication
+{
+    public function applyOffer(array $bookingData, string $bookingType, bool $getBestOffer = true): ?array
+    {
+        $now = Carbon::now();
+        $totalAmount = floatval($bookingData['total_amount'] ?? 0);
+
+        $offers = Offer::where('status', 'active')
+            ->where(function ($query) use ($now) {
+                $query->where(function ($q) {
+                    $q->whereNull('start_date')->whereNull('end_date');
+                })->orWhere(function ($q) use ($now) {
+                    $q->whereNull('start_date')->where('end_date', '>=', $now);
+                })->orWhere(function ($q) use ($now) {
+                    $q->where('start_date', '<=', $now)->whereNull('end_date');
+                })->orWhere(function ($q) use ($now) {
+                    $q->where('start_date', '<=', $now)->where('end_date', '>=', $now);
+                });
+            })
+            ->with('rules')
+            ->get();
+
+        if ($offers->isEmpty()) {
+            return null;
+        }
+
+        $bestOffer = null;
+        $highestDiscount = 0.0;
+
+        foreach ($offers as $offer) {
+            // keep original semantic: offer type must be 'all' or match booking type
+            if ($offer->type !== 'all' && $offer->type !== $bookingType) {
+                continue;
+            }
+
+            if ($this->isOfferValidForBooking($offer, $bookingData, $bookingType)) {
+                $discountAmount = $this->calculateDiscountAmount($offer, $totalAmount);
+
+                if (!$getBestOffer) {
+                    return $this->formatOfferResponse($offer, $bookingData, $discountAmount);
+                }
+
+                if ($discountAmount > $highestDiscount) {
+                    $highestDiscount = $discountAmount;
+                    $bestOffer = $offer;
+                }
+            }
+        }
+
+        if ($getBestOffer && $bestOffer) {
+            $discountAmount = $this->calculateDiscountAmount($bestOffer, $totalAmount);
+            return $this->formatOfferResponse($bestOffer, $bookingData, $discountAmount);
+        }
+
+        return null;
+    }
+
+    private function isOfferValidForBooking(Offer $offer, array $bookingData, string $bookingType): bool
```
**nadermohamed1998:** What is this function do ?? just calling another function !!
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/374#discussion_r2395149363</sub>

### `Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php`:1 — nadermohamed1998 · 2025-10-01T16:19:28Z
**nadermohamed1998:** There are no offer will be applied on the Limo Booking now (tester's fault)
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/374#discussion_r2395161179</sub>

### `Modules/Booking/app/Models/RentalBooking.php`:53 — nadermohamed1998 · 2025-10-01T16:21:31Z
```diff
@@ -47,12 +48,21 @@ class RentalBooking extends Model
         'cancelled_at',
         'cancelled_by',
         'earned_points',
+        'offer_id',
+        'offer_details',
+        'discount',
```
**nadermohamed1998:** Missing migration for this column
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/374#discussion_r2395165988</sub>

### `Modules/Booking/app/Traits/OfferApplication.php`:11 — nadermohamed1998 · 2025-10-01T16:24:51Z
```diff
@@ -0,0 +1,186 @@
+<?php
+
+namespace Modules\Booking\Traits;
+
+use Carbon\Carbon;
+use Modules\Offer\Models\Offer;
+use Modules\Offer\Models\OfferRule;
+
+trait OfferApplication
+{
+    public function applyOffer(array $bookingData, string $bookingType, bool $getBestOffer = true): ?array
```
**nadermohamed1998:** What is this "$getBestOffer" param used for?
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/374#discussion_r2395174575</sub>

### `Modules/Booking/app/Traits/OfferApplication.php`:88 — nadermohamed1998 · 2025-10-01T16:27:12Z
```diff
@@ -0,0 +1,186 @@
+<?php
+
+namespace Modules\Booking\Traits;
+
+use Carbon\Carbon;
+use Modules\Offer\Models\Offer;
+use Modules\Offer\Models\OfferRule;
+
+trait OfferApplication
+{
+    public function applyOffer(array $bookingData, string $bookingType, bool $getBestOffer = true): ?array
+    {
+        $now = Carbon::now();
+        $totalAmount = floatval($bookingData['total_amount'] ?? 0);
+
+        $offers = Offer::where('status', 'active')
+            ->where(function ($query) use ($now) {
+                $query->where(function ($q) {
+                    $q->whereNull('start_date')->whereNull('end_date');
+                })->orWhere(function ($q) use ($now) {
+                    $q->whereNull('start_date')->where('end_date', '>=', $now);
+                })->orWhere(function ($q) use ($now) {
+                    $q->where('start_date', '<=', $now)->whereNull('end_date');
+                })->orWhere(function ($q) use ($now) {
+                    $q->where('start_date', '<=', $now)->where('end_date', '>=', $now);
+                });
+            })
+            ->with('rules')
+            ->get();
+
+        if ($offers->isEmpty()) {
+            return null;
+        }
+
+        $bestOffer = null;
+        $highestDiscount = 0.0;
+
+        foreach ($offers as $offer) {
+            // keep original semantic: offer type must be 'all' or match booking type
+            if ($offer->type !== 'all' && $offer->type !== $bookingType) {
+                continue;
+            }
+
+            if ($this->isOfferValidForBooking($offer, $bookingData, $bookingType)) {
+                $discountAmount = $this->calculateDiscountAmount($offer, $totalAmount);
+
+                if (!$getBestOffer) {
+                    return $this->formatOfferResponse($offer, $bookingData, $discountAmount);
+                }
+
+                if ($discountAmount > $highestDiscount) {
+                    $highestDiscount = $discountAmount;
+                    $bestOffer = $offer;
+                }
+            }
+        }
+
+        if ($getBestOffer && $bestOffer) {
+            $discountAmount = $this->calculateDiscountAmount($bestOffer, $totalAmount);
+            return $this->formatOfferResponse($bestOffer, $bookingData, $discountAmount);
+        }
+
+        return null;
+    }
+
+    private function isOfferValidForBooking(Offer $offer, array $bookingData, string $bookingType): bool
+    {
+        if ($offer->type !== 'all' && $offer->type !== $bookingType) {
+            return false;
+        }
+
+        foreach ($offer->rules as $rule) {
+            if (!$this->isRuleValid($rule, $bookingData, $bookingType)) {
+                return false;
+            }
+        }
+
+        return true;
+    }
+
+    private function isRuleValid(OfferRule $rule, array $bookingData, string $bookingType): bool
+    {
+        $conditions = is_array($rule->conditions) ? $rule->conditions : json_decode($rule->conditions ?? '[]', true);
+        if (!is_array($conditions)) {
+            $conditions = [];
+        }
+
+        switch ($rule->rule_type) {
```
**nadermohamed1998:** From where did you get all of these rules ?
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/374#discussion_r2395180291</sub>

### `Modules/Booking/app/Traits/OfferApplication.php`:127 — nadermohamed1998 · 2025-10-01T16:29:25Z
```diff
@@ -0,0 +1,186 @@
+<?php
+
+namespace Modules\Booking\Traits;
+
+use Carbon\Carbon;
+use Modules\Offer\Models\Offer;
+use Modules\Offer\Models\OfferRule;
+
+trait OfferApplication
+{
+    public function applyOffer(array $bookingData, string $bookingType, bool $getBestOffer = true): ?array
+    {
+        $now = Carbon::now();
+        $totalAmount = floatval($bookingData['total_amount'] ?? 0);
+
+        $offers = Offer::where('status', 'active')
+            ->where(function ($query) use ($now) {
+                $query->where(function ($q) {
+                    $q->whereNull('start_date')->whereNull('end_date');
+                })->orWhere(function ($q) use ($now) {
+                    $q->whereNull('start_date')->where('end_date', '>=', $now);
+                })->orWhere(function ($q) use ($now) {
+                    $q->where('start_date', '<=', $now)->whereNull('end_date');
+                })->orWhere(function ($q) use ($now) {
+                    $q->where('start_date', '<=', $now)->where('end_date', '>=', $now);
+                });
+            })
+            ->with('rules')
+            ->get();
+
+        if ($offers->isEmpty()) {
+            return null;
+        }
+
+        $bestOffer = null;
+        $highestDiscount = 0.0;
+
+        foreach ($offers as $offer) {
+            // keep original semantic: offer type must be 'all' or match booking type
+            if ($offer->type !== 'all' && $offer->type !== $bookingType) {
+                continue;
+            }
+
+            if ($this->isOfferValidForBooking($offer, $bookingData, $bookingType)) {
+                $discountAmount = $this->calculateDiscountAmount($offer, $totalAmount);
+
+                if (!$getBestOffer) {
+                    return $this->formatOfferResponse($offer, $bookingData, $discountAmount);
+                }
+
+                if ($discountAmount > $highestDiscount) {
+                    $highestDiscount = $discountAmount;
+                    $bestOffer = $offer;
+                }
+            }
+        }
+
+        if ($getBestOffer && $bestOffer) {
+            $discountAmount = $this->calculateDiscountAmount($bestOffer, $totalAmount);
+            return $this->formatOfferResponse($bestOffer, $bookingData, $discountAmount);
+        }
+
+        return null;
+    }
+
+    private function isOfferValidForBooking(Offer $offer, array $bookingData, string $bookingType): bool
+    {
+        if ($offer->type !== 'all' && $offer->type !== $bookingType) {
+            return false;
+        }
+
+        foreach ($offer->rules as $rule) {
+            if (!$this->isRuleValid($rule, $bookingData, $bookingType)) {
+                return false;
+            }
+        }
+
+        return true;
+    }
+
+    private function isRuleValid(OfferRule $rule, array $bookingData, string $bookingType): bool
+    {
+        $conditions = is_array($rule->conditions) ? $rule->conditions : json_decode($rule->conditions ?? '[]', true);
+        if (!is_array($conditions)) {
+            $conditions = [];
+        }
+
+        switch ($rule->rule_type) {
+            case 'service_type':
+                if (!empty($conditions['service_types']) &&
+                    !in_array($bookingData['service_type'] ?? null, $conditions['service_types'])) {
+                    return false;
+                }
+                break;
+
+            case 'office':
+                if (!empty($conditions['office_ids']) &&
+                    !in_array($bookingData['office_id'] ?? null, $conditions['office_ids'])) {
+                    return false;
+                }
+                break;
+
+            case 'class':
+                $classIdKey = $bookingType === 'limousine' ? 'limousine_class_id' : 'rental_class_id';
+                if (!empty($conditions['class_ids']) &&
+                    !in_array($bookingData[$classIdKey] ?? null, $conditions['class_ids'])) {
+                    return false;
+                }
+                break;
+
+            case 'min_amount':
+                if (isset($conditions['min_amount']) &&
+                    (floatval($bookingData['total_amount'] ?? 0) < floatval($conditions['min_amount']))) {
+                    return false;
+                }
+                break;
+
+            case 'min_duration':
+                if (isset($conditions['min_duration']) &&
+                    (floatval($bookingData['duration'] ?? 0) < floatval($conditions['min_duration']))) {
+                    return false;
+                }
+                break;
+
+            case 'date_range':
+                if (!empty($conditions['start_date']) && !empty($conditions['end_date']) && !empty($bookingData['date'])) {
+                    try {
```
**nadermohamed1998:** Why using try{}catch{} ?
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/374#discussion_r2395185777</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-10-01T15:48:03Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/37a18f6d5a66fcc21e0c05680396e10b9c575121 -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details><summary><strong>Authorization/Access scope
</strong></summary><br>

<b>Description:</b> Offers are fetched without explicit tenant scoping or additional access constraints, which <br>could allow unintended cross-tenant or inactive/hidden offers to be applied if <br>multi-tenant or visibility rules are expected.<br> <strong><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/374/files#diff-c1696f18df00ea1cf39f8001ed4c3b020bf6a4cff00abffbe332b545ba28754fR16-R31'>OfferApplication.php [16-31]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$offers = Offer::where('status', 'active')
    ->where(function ($query) use ($now) {
        $query->where(function ($q) {
            $q->whereNull('start_date')->whereNull('end_date');
        })->orWhere(function ($q) use ($now) {
            $q->whereNull('start_date')->where('end_date', '>=', $now);
        })->orWhere(function ($q) use ($now) {
            $q->where('start_date', '<=', $now)->whereNull('end_date');
        })->orWhere(function ($q) use ($now) {
            $q->where('start_date', '<=', $now)->where('end_date', '>=', $now);
        });
    })
    ->with('rules')
    ->get();

if ($offers->isEmpty()) {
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

### qodo-code-review[bot] · 2025-10-01T15:49:17Z
## PR Code Suggestions ✨

<!-- 37a18f6 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Refactor offer logic for efficiency and consistency</summary>

___

**Refactor the offer logic to filter offers at the database level for better <br>performance. Unify the discount application logic across <code>LimousineBookingService</code> <br>and <code>RentalBookingService</code> to ensure loyalty points and payment amounts are <br>calculated consistently based on the final discounted price.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/374/files#diff-c1696f18df00ea1cf39f8001ed4c3b020bf6a4cff00abffbe332b545ba28754fR16-R56">Modules/Booking/app/Traits/OfferApplication.php [16-56]</a>
</summary>



```php
        $offers = Offer::where('status', 'active')
            ->where(function ($query) use ($now) {
                $query->where(function ($q) {
                    $q->whereNull('start_date')->whereNull('end_date');
                })->orWhere(function ($q) use ($now) {
                    $q->whereNull('start_date')->where('end_date', '>=', $now);
                })->orWhere(function ($q) use ($now) {
                    $q->where('start_date', '<=', $now)->whereNull('end_date');
                })->orWhere(function ($q) use ($now) {
                    $q->where('start_date', '<=', $now)->where('end_date', '>=', $now);

 ... (clipped 31 lines)
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/Ecral-be/pull/374/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R187-R213">Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [187-213]</a>
</summary>



```php
        $earnedPoints = $this->handleLoyaltyPoints($request['customer_id'], $total_amount, $this->customerService);
        $bookingData['earned_points'] = $earnedPoints;
        $bookingData['total_amount'] = $total_amount;
        $bookingData['payment_status'] = $paymentAndNotes['payment_status'] ?? 'not-paid';
        $bookingData['paid_amount'] = $paymentAndNotes['paid_amount'] ?? 0;

        $offer = $this->applyOffer($bookingData, 'limousine');
        if ($offer) {
           $bookingData['total_amount'] = $offer['final_price'];
        }

 ... (clipped 17 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// In OfferApplication.php
function applyOffer(array $bookingData, ...): ?array
{
    // 1. Fetches ALL active offers from DB
    $offers = Offer::where('status', 'active')->get();

    // 2. Filters offers in PHP
    foreach ($offers as $offer) {
        if ($this->isOfferValidForBooking($offer, $bookingData, ...)) {
            // ... find best offer
        }
    }
    // ...
}

// In LimousineBookingService.php
$total_amount = $calculatedData['price']; // Original price
$earnedPoints = $this->handleLoyaltyPoints(..., $total_amount, ...); // Uses original price
$offer = $this->applyOffer(...);
if ($offer) { $bookingData['total_amount'] = $offer['final_price']; }
// ...
$data->paymentTransactions()->create([
    'original_amount' => $total_amount, // Uses original price
    'remaining_amount' => $total_amount - $paid_amount, // Uses original price
]);

```



#### After:
```php
// In OfferApplication.php
function applyOffer(array $bookingData, ...): ?array
{
    // 1. Build a dynamic query based on booking context
    $query = Offer::query()->where('status', 'active');
    // ... add conditions for service_type, class_id, etc.

    // 2. Fetch only matching offers from DB
    $offers = $query->get();

    // 3. Find best offer from the pre-filtered list
    // ...
}

// In both LimousineBookingService.php and RentalBookingService.php
$total_amount = $calculatedData['price']; // Original price
$offer = $this->applyOffer(...);
$finalAmount = $offer['final_price'] ?? $total_amount;

$earnedPoints = $this->handleLoyaltyPoints(..., $finalAmount, ...); // Uses final price
$bookingData['total_amount'] = $finalAmount;
// ...
$data->paymentTransactions()->create([
    'original_amount' => $finalAmount, // Uses final price
    'remaining_amount' => $finalAmount - $paid_amount, // Uses final price
]);

```




<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a significant performance issue in the offer fetching logic and a critical bug where financial calculations (loyalty points, payment transactions) are inconsistent between services, leading to incorrect data.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Fix incorrect remaining amount calculation</summary>

___

**Update the <code>remaining_amount</code> calculation to use the final discounted total from <br><code>$bookingData['total_amount']</code> instead of the original pre-discount <code>$total_amount</code>.**

[Modules/Booking/app/Http/Services/Admin/LimousineBookingService.php [208-217]](https://github.com/mitchdesigns-com/Ecral-be/pull/374/files#diff-957e74e3951754920d27a4dfe633d04ccaf62c9c09b2e7530901121484f66a29R208-R217)

```diff
 if ($paymentAndNotes['payment_status'] !== 'not-paid') {
     $data->paymentTransactions()->create([
         'payment_method_id' => $paymentAndNotes['payment_method_id'],
         'original_amount' => $total_amount,
         'paid_amount' => $paymentAndNotes['paid_amount'],
-        'remaining_amount' => $total_amount - $paymentAndNotes['paid_amount'],
+        'remaining_amount' => $bookingData['total_amount'] - $paymentAndNotes['paid_amount'],
         'payment_status' => $paymentAndNotes['payment_status'],
         'currency' => 'EGP',
     ]);
 }
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a critical bug where the `remaining_amount` is calculated using the pre-discount total, which would lead to incorrect financial records if an offer is applied.


</details></details></td><td align=center>High

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
