# mitchdesigns-com/Ecral-be #968 — Enhance rental booking with offer details and mileage charges

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/968
- **اتعمل:** 2026-03-01T15:53:09Z · **آخر تحديث:** 2026-03-11T08:33:57Z
- **الكومنتات:** 0 ملخّص مراجعة، 3 على الكود، 1 في المحادثة
- **المراجعين:** qodo-code-review[bot], yossef-ashraf-MD

---

## كومنتات على الكود

### `Modules/Offer/app/Traits/OfferCalculationTrait.php`:61 — qodo-code-review[bot] · 2026-03-01T15:57:10Z
```diff
@@ -9,55 +9,87 @@
 trait OfferCalculationTrait
 {
     public function applyOfferOnRentalBooking(array $bookingData, float $subtotal): array
-    {
-        $pickupDate  = Carbon::parse($bookingData['booking_details']['pickup_date']);
-        $dropOffDate = Carbon::parse($bookingData['booking_details']['dropoff_date']);
-        $rentalDays  = $pickupDate->diffInDays($dropOffDate);
-        $offers = Offer::where('status', 'active')
-            ->where('type', 'rental')
-            ->where('start_date', '<=', $pickupDate)
-            ->where('end_date', '>=', $dropOffDate)
-            ->with('translations')
-            ->get()
-            ->filter(function ($offer) use ($rentalDays) {
-                $rules = OfferRule::where('offer_id', $offer->id)->get();
-                foreach ($rules as $rule) {
-                    if ($rule->rule_type === 'rental_duration') {
-                        $conditions = $rule->conditions ?? [];
-                        $min   = $conditions['min_days'] ?? 1;
-                        $max   = $conditions['max_days'] ?? 365;
-                        if ($rentalDays < $min || $rentalDays > $max) {
-                            return false;
+        {
+            $pickupDate  = Carbon::parse($bookingData['booking_details']['pickup_date']);
+            $dropOffDate = Carbon::parse($bookingData['booking_details']['dropoff_date']);
+            $rentalDays  = $pickupDate->diffInDays($dropOffDate);
+            $offers = Offer::where('status', 'active')
+                ->where('type', 'rental')
+                ->where(function ($query) use ($pickupDate, $dropOffDate) {
+                    $query->where('start_date', '<=', $dropOffDate)
+                          ->where('end_date', '>=', $pickupDate);
+                })
+                ->with('translations')
+                ->get()
+                ->filter(function ($offer) use ($rentalDays) {
+                    $rules = OfferRule::where('offer_id', $offer->id)->get();
+                    foreach ($rules as $rule) {
+                        if ($rule->rule_type === 'rental_duration') {
+                            $conditions = $rule->conditions ?? [];
+                            $min   = $conditions['min_days'] ?? 1;
+                            $max   = $conditions['max_days'] ?? 365;
+                            if ($rentalDays < $min || $rentalDays > $max) {
+                                return false;
+                            }
                         }
                     }
-                }
-                return true;
-            });
+                    return true;
+                });
+
+            if ($offers->isEmpty()) {
+                return [
+                    'id' => null,
+                    'discount' => 0,
+                    'name' => '',
+                    'type' => '',
+                    'value' => '',
+                    'eligible_days' => 0,
+                    'total_days' => $rentalDays,
+                ];
+            }
+
+            $offer = $offers->first();
+            $offerStartDate = Carbon::parse($offer->start_date);
+            $offerEndDate = Carbon::parse($offer->end_date);
+            $overlapStart = $pickupDate->greaterThan($offerStartDate) ? $pickupDate->copy() : $offerStartDate->copy();
+            $overlapEnd = $dropOffDate->lessThan($offerEndDate) ? $dropOffDate->copy() : $offerEndDate->copy();
+            $eligibleDays = 0;
+            $currentDate = $overlapStart->copy();
+            while ($currentDate->lt($overlapEnd)) {
+                $eligibleDays++;
+                $currentDate->addDay();
+            }
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2025/12/v2-action-required.svg" height="20" alt="Action required">

1\. <b><i>eligibledays</i></b> excludes offer end <code>📎 Requirement gap</code> <code>✓ Correctness</code>

<pre>
The overlap calculation sets <b><i>overlapEnd</i></b> to the offer end date but counts eligible days using
<b><i>lt($overlapEnd)</i></b>, excluding the day that falls on <b><i>overlapEnd</i></b>. This can cause eligible overlapping
days to miss the offer pricing, violating the required overlap boundaries.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
## Issue description
`eligibleDays` calculation excludes the `overlapEnd` boundary day because it uses `while ($currentDate->lt($overlapEnd))`, even though `overlapEnd` is set to the offer's `end_date` (or dropoff date). This can cause the offer not to be applied to a day that should be eligible.

## Issue Context
Compliance requires the offer to apply to all booking days that overlap the offer date range, matching the overlap boundaries.

## Fix Focus Areas
- Modules/Offer/app/Traits/OfferCalculationTrait.php[52-61]
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/968#discussion_r2869279385</sub>

### `Modules/Offer/app/Traits/OfferCalculationTrait.php`:139 — qodo-code-review[bot] · 2026-03-01T15:57:10Z
```diff
@@ -9,55 +9,87 @@
 trait OfferCalculationTrait
 {
     public function applyOfferOnRentalBooking(array $bookingData, float $subtotal): array
-    {
-        $pickupDate  = Carbon::parse($bookingData['booking_details']['pickup_date']);
-        $dropOffDate = Carbon::parse($bookingData['booking_details']['dropoff_date']);
-        $rentalDays  = $pickupDate->diffInDays($dropOffDate);
-        $offers = Offer::where('status', 'active')
-            ->where('type', 'rental')
-            ->where('start_date', '<=', $pickupDate)
-            ->where('end_date', '>=', $dropOffDate)
-            ->with('translations')
-            ->get()
-            ->filter(function ($offer) use ($rentalDays) {
-                $rules = OfferRule::where('offer_id', $offer->id)->get();
-                foreach ($rules as $rule) {
-                    if ($rule->rule_type === 'rental_duration') {
-                        $conditions = $rule->conditions ?? [];
-                        $min   = $conditions['min_days'] ?? 1;
-                        $max   = $conditions['max_days'] ?? 365;
-                        if ($rentalDays < $min || $rentalDays > $max) {
-                            return false;
+        {
+            $pickupDate  = Carbon::parse($bookingData['booking_details']['pickup_date']);
+            $dropOffDate = Carbon::parse($bookingData['booking_details']['dropoff_date']);
+            $rentalDays  = $pickupDate->diffInDays($dropOffDate);
+            $offers = Offer::where('status', 'active')
+                ->where('type', 'rental')
+                ->where(function ($query) use ($pickupDate, $dropOffDate) {
+                    $query->where('start_date', '<=', $dropOffDate)
+                          ->where('end_date', '>=', $pickupDate);
+                })
+                ->with('translations')
+                ->get()
+                ->filter(function ($offer) use ($rentalDays) {
+                    $rules = OfferRule::where('offer_id', $offer->id)->get();
+                    foreach ($rules as $rule) {
+                        if ($rule->rule_type === 'rental_duration') {
+                            $conditions = $rule->conditions ?? [];
+                            $min   = $conditions['min_days'] ?? 1;
+                            $max   = $conditions['max_days'] ?? 365;
+                            if ($rentalDays < $min || $rentalDays > $max) {
+                                return false;
+                            }
                         }
                     }
-                }
-                return true;
-            });
+                    return true;
+                });
+
+            if ($offers->isEmpty()) {
+                return [
+                    'id' => null,
+                    'discount' => 0,
+                    'name' => '',
+                    'type' => '',
+                    'value' => '',
+                    'eligible_days' => 0,
+                    'total_days' => $rentalDays,
+                ];
+            }
+
+            $offer = $offers->first();
+            $offerStartDate = Carbon::parse($offer->start_date);
+            $offerEndDate = Carbon::parse($offer->end_date);
+            $overlapStart = $pickupDate->greaterThan($offerStartDate) ? $pickupDate->copy() : $offerStartDate->copy();
+            $overlapEnd = $dropOffDate->lessThan($offerEndDate) ? $dropOffDate->copy() : $offerEndDate->copy();
+            $eligibleDays = 0;
+            $currentDate = $overlapStart->copy();
+            while ($currentDate->lt($overlapEnd)) {
+                $eligibleDays++;
+                $currentDate->addDay();
+            }
+            if ($eligibleDays === 0) {
+                return [
+                    'id' => null,
+                    'discount' => 0,
+                    'name' => '',
+                    'type' => '',
+                    'value' => '',
+                    'eligible_days' => 0,
+                    'total_days' => $rentalDays,
+                ];
+            }
+            $pricePerDay = $rentalDays > 0 ? $subtotal / $rentalDays : 0;
+            $eligibleAmount = $pricePerDay * $eligibleDays;
+            if ($offer->discount_type === 'percentage') {
+                $cost = ($eligibleAmount * $offer->discount_value) / 100;
+            } else {
+                $proportionalDiscount = ($eligibleDays / $rentalDays) * $offer->discount_value;
+                $cost = min($proportionalDiscount, $eligibleAmount);
+            }
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2025/12/v2-action-required.svg" height="20" alt="Action required">

2\. <b><i>eligibleamount</i></b> uses average price <code>📎 Requirement gap</code> <code>✓ Correctness</code>

<pre>
The discount is computed using an averaged <b><i>pricePerDay</i></b> (<b><i>$subtotal / $rentalDays</i></b>) rather than
summing the actual prices of the eligible overlap days. When daily prices vary by date/pricing
period, this can miscalculate the partial-overlap split and total.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
## Issue description
The partial-overlap offer discount is calculated from an average daily price (`subtotal / rentalDays`) instead of summing the actual eligible-day prices. If pricing varies by day (pricing periods), the discount and total will not match the required day-level split.

## Issue Context
Base pricing is computed by iterating day-by-day and summing `RentalPricingPeriod` rates, so eligible overlap computation should use the same day-level approach for accuracy.

## Fix Focus Areas
- Modules/Offer/app/Traits/OfferCalculationTrait.php[73-80]
- Modules/Booking/app/Traits/HasPricingRentalCalculation.php[303-331]
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/968#discussion_r2869279386</sub>

### `Modules/Booking/app/Http/Services/Site/RentalBookingService.php`:188 — qodo-code-review[bot] · 2026-03-01T15:57:10Z
```diff
@@ -176,6 +176,15 @@ public function create($data)
 
                 'offer_id' => $calculatedData['offer']['id'] ?? null,
                 'offer_discount' => $calculatedData['offer']['discount'],
+                'offer_details' => $calculatedData['offer']['id'] ? [
+                    'name' => $calculatedData['offer']['name'],
+                    'type' => $calculatedData['offer']['type'],
+                    'value' => $calculatedData['offer']['value'],
+                    'eligible_days' => $calculatedData['offer']['eligible_days'] ?? 0,
+                    'total_days' => $calculatedData['offer']['total_days'] ?? 0,
+                    'overlap_start' => $calculatedData['offer']['overlap_start'] ?? null,
+                    'overlap_end' => $calculatedData['offer']['overlap_end'] ?? null,
+                ] : null,
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2025/12/v2-action-required.svg" height="20" alt="Action required">

3\. <b><i>offer_details</i></b> missing eligible fields <code>📎 Requirement gap</code> <code>✓ Correctness</code>

<pre>
The booking <b><i>offer_details</i></b> are populated from <b><i>$calculatedData[&#x27;offer&#x27;]</i></b> fields like
<b><i>eligible_days</i></b> and <b><i>overlap_start</i></b>, but the pricing calculation response does not include these
keys. This will store <b><i>0</i></b>/<b><i>null</i></b> overlap metadata and can make the checkout summary breakdown
inconsistent with the partial-overlap pricing split.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
## Issue description
`offer_details` is populated using `$calculatedData['offer']['eligible_days']`, `total_days`, `overlap_start`, and `overlap_end`, but those keys are not included in the calculated pricing output, so stored/surfaced breakdown metadata becomes `0`/`null`.

## Issue Context
Checkout summary compliance requires the split shown (eligible vs remaining days) to match the partial-overlap pricing logic.

## Fix Focus Areas
- Modules/Booking/app/Http/Services/Site/RentalBookingService.php[179-187]
- Modules/Booking/app/Traits/HasPricingRentalCalculation.php[148-154]
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/968#discussion_r2869279387</sub>

## كومنتات المحادثة

### yossef-ashraf-MD · 2026-03-03T12:24:00Z
@nadermohamed1998 

# The Complete Solution – Applying the Offer Price Partially

## 📋 The Full Problem

### 1. First Issue: The Offer Is Not Applied on Partial Overlap

**Description:**

* When the booking is from 01/03/2026 to 10/03/2026 (9 days)
* And the offer ends on 05/03/2026
* The old system used to reject the offer entirely ❌
* Even though the days from 01/03 to 05/03 are within the offer period

**Reason:**

```php
// Old code
->where('start_date', '<=', $pickupDate)
->where('end_date', '>=', $dropOffDate)
```

This condition requires the booking to be بالكامل داخل فترة العرض.

**Result:**

* The customer loses the discount for days 01–05 even though they are eligible
* The system rejects the offer completely
* The customer pays the full price with no discount

---

### 2. Second Issue: The Last Day of the Offer Is Not Counted

**Description:**

* When calculating overlapping days
* The code was counting: 01, 02, 03, 04 = only 4 days ❌
* Required: 01, 02, 03, 04, 05 = 5 days ✅

**Reason:**

```php
// Old code
while ($currentDate->lt($overlapEnd)) {  // lt = less than
    $eligibleDays++;
    $currentDate->addDay();
}
```

Using `lt()` (less than) instead of `lte()` (less than or equal).

**Result:**

* The last day of the offer (05/03) is not counted
* The discount is less than expected
* Inaccurate calculation

---

### 3. Third Issue: Ignoring the "Only during offer date range" Setting

**Description:**

* There is a toggle in the frontend: "Only during offer date range"
* This setting is stored in `offer_rules.conditions.only_during_offer_date`
* The new code was completely ignoring this setting
* It always applied the new logic regardless of the user's choice

**Reason:**

* Not reading the setting from `offer_rules`
* Not applying the appropriate logic based on its value

**Result:**

* Loss of control over offer behavior
* Inability to use the old logic when needed
* Poor user experience

---

## ✅ The Complete Solution

### Solution 1: Allow Partial Overlap (While Respecting the Setting)

#### A) Modify the Offer Query Condition

**Old Code:**

```php
->where('start_date', '<=', $pickupDate)
->where('end_date', '>=', $dropOffDate)
```

**New Code:**

```php
// Read setting from offer_rules
$rentalDurationRule = $offer->rules->firstWhere('rule_type', 'rental_duration');
$onlyDuringOfferDate = false;

if ($rentalDurationRule) {
    $conditions = $rentalDurationRule->conditions ?? [];
    $onlyDuringOfferDate = $conditions['only_during_offer_date'] ?? false;
}

// Apply appropriate logic
if ($onlyDuringOfferDate) {
    // Old logic: all or nothing
    $fullyCovered = $offerStartDate->lte($pickupDate) 
                 && $offerEndDate->gte($dropOffDate);
    if (!$fullyCovered) {
        return false;  // Reject offer
    }
} else {
    // New logic: partial overlap allowed
    $hasOverlap = $offerStartDate->lte($dropOffDate) 
               && $offerEndDate->gte($pickupDate);
    if (!$hasOverlap) {
        return false;  // No overlap
    }
}
```

**Explanation:**

1. Read `only_during_offer_date` from `offer_rules`
2. If `true`: use old logic (requires full coverage)
3. If `false`: use new logic (allows partial overlap)

---

#### B) Calculate Overlapping Days

**New Code:**

```php
if ($onlyDuringOfferDate) {
    // Old logic: all days eligible
    $eligibleDays = $rentalDays;
    $overlapStart = $pickupDate->copy();
    $overlapEnd = $dropOffDate->copy();
} else {
    // New logic: calculate overlapping days
    $offerStartDate = Carbon::parse($offer->start_date);
    $offerEndDate = Carbon::parse($offer->end_date);
  
    // Determine overlap range
    $overlapStart = $pickupDate->greaterThan($offerStartDate) 
        ? $pickupDate->copy() 
        : $offerStartDate->copy();
  
    $overlapEnd = $dropOffDate->lessThan($offerEndDate) 
        ? $dropOffDate->copy() 
        : $offerEndDate->copy();
  
    // Count days (including last day)
    $currentDate = $overlapStart->copy();
    while ($currentDate->lte($overlapEnd)) {  // ← lte instead of lt
        if ($currentDate->lt($dropOffDate)) {
            $eligibleDays++;
        }
        $currentDate->addDay();
    }
}
```

**Explanation:**

1. If `only_during_offer_date = true`: all booking days are eligible
2. If `false`: only overlapping days are counted
3. Use `lte()` to ensure the last day is included

---

### Solution 2: Fix Last Day Calculation

**Old Code:**

```php
while ($currentDate->lt($overlapEnd)) {
    $eligibleDays++;
    $currentDate->addDay();
}
```

**Problem:**

* `lt()` means strictly less than
* The last day is excluded
* Example: 01/03 to 05/03 counts only 4 days

**New Code:**

```php
while ($currentDate->lte($overlapEnd)) {
    if ($currentDate->lt($dropOffDate)) {
        $eligibleDays++;
    }
    $currentDate->addDay();
}
```

**Explanation:**

1. `lte()` means less than or equal
2. Includes the last day
3. Ensures correct rental logic
4. Example: 01/03 to 05/03 counts 5 days ✅

---

### Solution 3: Save Full Details

**Added Code:**

```php
return [
    'id' => $offer->id,
    'discount' => $discount,
    'name' => $offer->translations->first()?->name,
    'type' => $offer->discount_type,
    'value' => $offer->discount_value,
    'eligible_days' => $eligibleDays,
    'total_days' => $rentalDays,
    'overlap_start' => $overlapStart->format('Y-m-d'),
    'overlap_end' => $overlapEnd->format('Y-m-d'),
    'only_during_offer_date' => $onlyDuringOfferDate,
];
```

**Explanation:**

* `eligible_days`: number of discounted days
* `total_days`: total booking days
* `overlap_start`: overlap start date
* `overlap_end`: overlap end date
* `only_during_offer_date`: applied logic mode

---

## 📝 Modified Files

### 1. `Modules/Offer/app/Models/Offer.php`

**Added:**

```php
public function rules(): HasMany
{
    return $this->hasMany(OfferRule::class);
}
```

---

### 2. `Modules/Offer/app/Traits/OfferCalculationTrait.php`

* Load `rules` relationship
* Read `only_during_offer_date`
* Apply strict or flexible logic
* Fix last day calculation (`lte` instead of `lt`)
* Return additional details

---

### 3. `Modules/Booking/app/Http/Services/Site/RentalBookingService.php`

**In `create()` and `update()`:**

```php
'only_during_offer_date' => $calculatedData['offer']['only_during_offer_date'] ?? false,
```

**Purpose:**

* Store applied logic mode in `offer_details`
* Useful for frontend display

---

## 🎯 Final Result

### Benefits:

1. **Full Flexibility:**

   * Use old or new logic as needed
   * Controlled via `only_during_offer_date`

2. **Accurate Calculations:**

   * Last day counted correctly
   * Overlapping days precisely calculated

3. **Full Transparency:**

   * All details saved in `offer_details`
   * Easy to display to customers

4. **Full Compatibility:**

   * No new migrations
   * No database changes
   * Default `false` supports new flexible logic

---
