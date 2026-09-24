# mitchdesigns-com/Kemetland-Bord #237 — Implement global pricing management and financial tracking for reservations

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Kemetland-Bord/pull/237
- **اتعمل:** 2026-03-19T03:49:59Z · **آخر تحديث:** 2026-04-15T11:26:50Z
- **الكومنتات:** 1 ملخّص مراجعة، 2 على الكود، 3 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-04-02T09:03:37Z

## كومنتات على الكود

### `app/Http/Controllers/Api/ReservationController.php`:1 — nadermohamed1998 · 2026-04-02T08:51:17Z
**nadermohamed1998:** - There is multiple usage for this line $this->currencyService->convert($extraPersonFee, $propertyCurrency, $selectedCurrency); and it could be called once and used in all the lines
- Recommended better naming convention for the variables
- Recommended to implement a one simple line equation to calculate the total_amount
- Remove any un-wanted variables
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/237#discussion_r3026753456</sub>

### `app/Models/Reservation.php`:1 — nadermohamed1998 · 2026-04-02T08:51:52Z
**nadermohamed1998:** Remove any un-wanted columns that could case unnecessary headache
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/237#discussion_r3026756203</sub>

## كومنتات المحادثة

### yossef-ashraf-MD · 2026-03-19T03:51:04Z
```

curl --location 'https://kemetland-bord-clone-n.test/api/reservations' \
--header 'Content-Type: application/json' \
--header 'Accept: application/json' \
--data-raw '{
    "property_id": 468624,
    "check_in": "2026-08-21",
    "check_out": "2026-08-22",
    "guests_count": 1,
    "adults": 1,
    "children": 0,
    "infants": 0,
    "guest_name": "yoosef ashraf",
    "guest_email": "youssef.ashraf@mitchdesigns.com",
    "guest_phone": "01033661929",
    "payment_method_id": 1,
    "currency": "EGP",
    "session_id": "SESSION0002974399538I19623545E0"
}'


```

### yossef-ashraf-MD · 2026-03-19T03:51:17Z
## 🔵 Base Pricing (From API)

### `total_amount`

* **Source:** `pricing['total_price']` from `calculate-price` API
* **Description:** Final total price of the reservation
* **Formula:**

  ```
  base + fees + taxes - discounts
  ```
* **Currency:** Converted to the selected currency

---

### `sub_total`

* **Source:** `pricing['subtotal']`
* **Description:** Total amount before taxes
* **Currency:** Converted to selected currency

---

### `taxes`

* **Source:** `pricing['total_taxes']`
* **Description:** Sum of all taxes
* **Currency:** Converted to selected currency

---

### `discount`

* **Source:** `pricing['total_discounts']`
* **Description:** Total discounts applied
* **Currency:** Converted to selected currency

---

## 🟡 Markup Details

### `base_price_before_markup`

* **Source:** `pricing['base_rate_before_markup']`
* **Description:** Base accommodation price before markup
* **Currency:** Converted to selected currency

---

### `markup_percentage`

* **Source:** `GlobalSetting::getMarkup()`
* **Description:** Markup percentage
* **Currency:** Not converted (percentage)

---

### `markup_amount`

* **Source:** `pricing['markup_amount']`
* **Formula:**

  ```
  base_price_before_markup × markup_percentage ÷ 100
  ```
* **Currency:** Converted to selected currency

---

### `base_price_after_markup`

* **Source:** `pricing['base_rate_after_markup']`
* **Formula:**

  ```
  base_price_before_markup + markup_amount
  ```
* **Currency:** Converted to selected currency

---

## 🟢 Fees Breakdown

### `extra_person_fee`

* **Source:** `pricing['extra_person_fee']`
* **Description:** Extra guest fees
* **Currency:** Converted to selected currency

---

### `accommodation_total`

* **Source:** `pricing['accommodation_total']`
* **Formula:**

  ```
  base_price_after_markup + extra_person_fee
  ```
* **Currency:** Converted to selected currency

---

### `cleaning_fee`

* **Source:** `pricing['cleaning_fee']`
* **Description:** Cleaning fees
* **Currency:** Converted to selected currency

---

### `security_deposit`

* **Source:** `pricing['security_deposit']`
* **Description:** Security deposit (usually excluded from totals)
* **Currency:** Converted to selected currency

---

### `pet_fee`

* **Source:** `pricing['pet_fee']`
* **Description:** Pet fees
* **Currency:** Converted to selected currency

---

### `checkin_fee`

* **Source:** `pricing['checkin_fee']`
* **Description:** Check-in fees
* **Currency:** Converted to selected currency

---

### `other_fees`

* **Source:** `pricing['other_fees']`
* **Description:** Other miscellaneous fees
* **Currency:** Converted to selected currency

---

### `total_fees`

* **Source:** `pricing['total_fees']`
* **Formula:**

  ```
  cleaning_fee + checkin_fee + pet_fee + other_fees
  ```
* **Currency:** Converted to selected currency

---

## 🔴 Payment Calculations

### `gross_amount`

* **Source:** Same as `total_amount`
* **Description:** Total amount paid by the guest
* **Currency:** Selected currency

---

### `payment_fees_percentage`

* **Source:** `GlobalSetting::getPaymentFees()`
* **Description:** Payment processing fee percentage
* **Currency:** Not converted (percentage)

---

### `payment_fees_amount`

* **Source:** Calculated in `ReservationController`
* **Formula:**

  ```
  gross_amount × payment_fees_percentage ÷ 100
  ```
* **Currency:** Selected currency

---

### `net_amount`

* **Source:** Calculated in `ReservationController`
* **Formula:**

  ```
  gross_amount - payment_fees_amount
  ```
* **Currency:** Selected currency

---

## 🟣 Currency Information

### `currency`

* **Source:** Client request or property default
* **Description:** Reservation currency

---

### `exchange_rate`

* **Description:** Conversion rate used between base and selected currency

---

### yossef-ashraf-MD · 2026-04-07T03:39:31Z
# Comprehensive Guide to All Fields and Formulas in the Reservation System

## Table of Contents

1. Database Fields (Reservations Table)
2. Formulas in CalculatePriceDetailsService
3. Formulas in ReservationController
4. Hostaway Integration
5. Full Practical Example

---

## Database Fields

### 1. User & Property Information

```sql
user_id                 -- Customer ID
property_id             -- Property ID in local database
hostaway_reservation_id -- Reservation ID in Hostaway (after sync)
```

### 2. Primary Guest Information

```sql
primary_guest_name      -- Main guest name
primary_guest_email     -- Guest email
primary_guest_phone     -- Guest phone number
```

### 3. Reservation Details

```sql
check_in_date           -- Check-in date
check_out_date          -- Check-out date
nights                  -- Number of nights = check_out - check_in
guests_count            -- Total guests
adults                  -- Adults count
children                -- Children count
infants                 -- Infants count
guest_notes             -- Guest notes
```

---

## Financial Fields

### Base Price

```
Source: Hostaway API (with markup applied)

base_price = amount_total × (1 + markup_percentage / 100)
```

### Accommodation Total

```
accommodation_total = base_price + extra_person_fee
```

### Extra Person Fee

```
Fee for additional guests beyond allowed number
```

### Fees

```
cleaning_fee       -- Cleaning fee
security_deposit   -- Refundable deposit
pet_fee            -- Pet fee
checkin_fee        -- Late check-in fee
other_fees         -- Any additional fees
```

### Total Fees

```
total_fees = cleaning_fee + security_deposit + pet_fee + checkin_fee + other_fees
```

### Subtotal

```
sub_total = accommodation_total + total_fees - discount
```

### Taxes

```
taxes = sub_total × tax_percentage
```

### Discount

```
Total discount (coupon, weekly/monthly discount)
```

### Total Amount

```
total_amount = sub_total + taxes - discount
```

### Payment Fees

```
payment_fees_amount = total_amount × (payment_fees_percentage / 100)
```

### Net Amount

```
net_amount = total_amount - payment_fees_amount
```

---

## Currency & Exchange Rate

```sql
currency        -- Selected currency
exchange_rate   -- Conversion rate
```

```
converted_amount = original_amount × exchange_rate
```

---

## CalculatePriceDetailsService Logic

1. Call Hostaway API
2. Extract pricing components
3. Apply markup
4. Calculate subtotal
5. Calculate total price
6. Extract fees, taxes, and discounts

---

## ReservationController Logic

1. Get pricing data
2. Detect currency and exchange rate
3. Convert all amounts
4. Calculate total:

```
total_amount = sub_total + taxes - discount
```

5. Calculate fees and net:

```
payment_fees = total_amount × %
net_amount = total_amount - payment_fees
```

6. Save reservation

---

## Hostaway Integration

### Sent Fields

* `totalPrice`
* `currency`
* `financeField[]`

### Notes

* Discounts are sent as negative values
* Payment fees are negative but NOT included in total
* Total price remains what the customer paid

---

## Full Example

### Input

```
Base Price: 100 USD/night
Nights: 3
Markup: 10%
Cleaning Fee: 50 USD
Taxes: 15%
Discount: 10 USD
Payment Fees: 3%
Exchange Rate: 1 USD = 52 EGP
```

### Step 1 (USD)

```
amount_total = 300
base_price = 330
subtotal = 380
taxes = 57
total = 427 USD
```

### Step 2 (EGP)

```
subtotal = 19,760
taxes = 2,964
discount = 520

total_amount = 22,204 EGP
payment_fees = 666.12
net_amount = 21,537.88
```

---

## Final Result

```
Customer pays: 22,204 EGP
Payment fees: 666.12 EGP
Net received: 21,537.88 EGP
```

---

## Key Formulas Summary

```
base_price = amount_total × (1 + markup/100)
subtotal = base_price + fees - discount
total_amount = subtotal + taxes - discount
payment_fees = total_amount × %
net_amount = total_amount - payment_fees
converted_amount = amount × exchange_rate
```
