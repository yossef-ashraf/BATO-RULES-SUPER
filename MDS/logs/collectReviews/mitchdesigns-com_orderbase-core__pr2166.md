# mitchdesigns-com/orderbase-core #2166 — Refactor flash sale conflict detection and validation logic

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/2166
- **اتعمل:** 2026-04-20T15:49:33Z · **آخر تحديث:** 2026-04-20T16:10:39Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** yossef-ashraf-MD

---

## كومنتات المحادثة

### yossef-ashraf-MD · 2026-04-20T15:52:25Z
@nadermohamed1998 
Here's the English translation of the golden rule and all cases:

## 🎯 The Golden Rule:

**If there is one flash sale with `general = true` (Apply To All Products) and it's active, NO other flash sale can be active during the same time period - even if products/categories are excluded.**

---

## 📋 All Possible Cases (Products + Categories):

### ✅ **Case 1: Single General Flash Sale**
```
Flash Sale A (1-10 Jan):
- general = true
- is_active = true
- Result: ✅ Allowed
```

---

### ❌ **Case 2: General + Specific (Products) - Both Active**
```
Flash Sale A (1-10 Jan):
- general = true
- is_active = true

Flash Sale B (5-15 Jan):
- general = false
- products = [X, Y, Z]
- is_active = true
- Result: ❌ Not Allowed
- Reason: Cannot activate any flash sale when general is active
```

---

### ❌ **Case 3: General + Specific (Categories) - Both Active**
```
Flash Sale A (1-10 Jan):
- general = true
- is_active = true

Flash Sale B (5-15 Jan):
- general = false
- shopCategories = [Electronics, Clothing]
- is_active = true
- Result: ❌ Not Allowed
- Reason: Cannot activate any flash sale when general is active
```

---

### ❌ **Case 4: Two General Flash Sales Overlapping**
```
Flash Sale A (1-10 Jan):
- general = true
- is_active = true

Flash Sale B (5-15 Jan):
- general = true
- is_active = true
- Result: ❌ Not Allowed
- Reason: Cannot have two general flash sales active at the same time
```

---

### ✅ **Case 5: General Active + Specific Inactive**
```
Flash Sale A (1-10 Jan):
- general = true
- is_active = true

Flash Sale B (5-15 Jan):
- general = false
- products = [X, Y]
- is_active = false
- Result: ✅ Allowed
- Reason: B is inactive
```

---

### ✅ **Case 6: Multiple Specific Flash Sales (Products) - No General**
```
Flash Sale A (1-10 Jan):
- general = false
- products = [X, Y]
- is_active = true

Flash Sale B (1-10 Jan):
- general = false
- products = [Z, W]
- is_active = true
- Result: ✅ Allowed
- Reason: No active general, and products are different
```

---

### ✅ **Case 7: Multiple Specific Flash Sales (Categories) - No General**
```
Flash Sale A (1-10 Jan):
- general = false
- shopCategories = [Electronics]
- is_active = true

Flash Sale B (1-10 Jan):
- general = false
- shopCategories = [Clothing]
- is_active = true
- Result: ✅ Allowed
- Reason: No active general, and categories are different
```

---

### ❌ **Case 8: Specific Flash Sales with Same Products**
```
Flash Sale A (1-10 Jan):
- general = false
- products = [X, Y]
- is_active = true

Flash Sale B (5-15 Jan):
- general = false
- products = [X, Z]
- is_active = true
- Result: ❌ Not Allowed
- Reason: Product X is duplicated in both
```

---

### ❌ **Case 9: Specific Flash Sales with Same Categories**
```
Flash Sale A (1-10 Jan):
- general = false
- shopCategories = [Electronics, Clothing]
- is_active = true

Flash Sale B (5-15 Jan):
- general = false
- shopCategories = [Electronics, Shoes]
- is_active = true
- Result: ❌ Not Allowed
- Reason: Electronics category is duplicated in both
```

---

### ❌ **Case 10: General with Excluded Products + Specific for Excluded Products**
```
Flash Sale A (1-10 Jan):
- general = true
- excludedProducts = [X, Y]
- is_active = true

Flash Sale B (1-10 Jan):
- general = false
- products = [X]
- is_active = true
- Result: ❌ Not Allowed
- Reason: Even if X is excluded from Flash Sale A, Flash Sale A is still active and general. No other flash sale can be active while a general flash sale is active.
```

---

### ❌ **Case 11: General with Excluded Categories + Specific for Excluded Categories**
```
Flash Sale A (1-10 Jan):
- general = true
- excludedShopCategories = [Electronics]
- is_active = true

Flash Sale B (1-10 Jan):
- general = false
- shopCategories = [Electronics]
- is_active = true
- Result: ❌ Not Allowed
- Reason: Same logic as Case 10 - no other flash sale can be active while general is active
```

---

### ✅ **Case 12: Consecutive General Flash Sales (No Overlap)**
```
Flash Sale A (1-10 Jan):
- general = true
- is_active = true

Flash Sale B (11-20 Jan):
- general = true
- is_active = true
- Result: ✅ Allowed
- Reason: No date overlap
```

---

### ✅ **Case 13: General Inactive + Specific Active**
```
Flash Sale A (1-10 Jan):
- general = true
- is_active = false

Flash Sale B (1-10 Jan):
- general = false
- products = [X, Y]
- is_active = true
- Result: ✅ Allowed
- Reason: A is inactive
```

---

### ✅ **Case 14: Specific (Products + Categories) - No Overlap**
```
Flash Sale A (1-10 Jan):
- general = false
- products = [X, Y]
- is_active = true

Flash Sale B (1-10 Jan):
- general = false
- shopCategories = [Electronics]
- is_active = true
- Result: ✅ Allowed (if X, Y are not in Electronics category)
- Reason: No general active, and no product/category overlap
```

---

### ❌ **Case 15: Specific (Products + Categories) - With Overlap**
```
Flash Sale A (1-10 Jan):
- general = false
- products = [iPhone 15]
- is_active = true

Flash Sale B (1-10 Jan):
- general = false
- shopCategories = [Electronics]
- is_active = true
- Result: ❌ Not Allowed
- Reason: iPhone 15 would be in both (overlap)
```

---

### ❌ **Case 16: Attempting to Activate Specific While General is Active**
```
Flash Sale A (1-10 Jan):
- general = true
- is_active = true (already active)

User tries to activate Flash Sale B (5-15 Jan):
- general = false
- products = [X]
- Result: ❌ Activation must be rejected
- Message: "Cannot activate this flash sale. A general flash sale is already active from 1 Jan to 10 Jan"
```

---

### ✅ **Case 17: Multiple Specific Flash Sales (Mixed Products & Categories)**
```
Flash Sale A (1-10 Jan):
- general = false
- products = [X, Y]
- is_active = true

Flash Sale B (1-10 Jan):
- general = false
- shopCategories = [Shoes]
- is_active = true

Flash Sale C (1-10 Jan):
- general = false
- products = [Z]
- shopCategories = [Clothing]
- is_active = true
- Result: ✅ Allowed
- Reason: No general active, and no overlap
```

---

## 📊 Final Rules Summary:

### ✅ **Allowed:**
1. ✅ One general flash sale active at any time (with no other active flash sales)
2. ✅ Multiple specific flash sales active (with no general active, and completely different products/categories)
3. ✅ Inactive flash sales - any number and any overlap

### ❌ **Not Allowed:**
1. ❌ Activating **any** flash sale (even specific) if a general flash sale is active during the same period
2. ❌ Activating two general flash sales during the same period
3. ❌ Activating specific flash sales with the same products during the same period
4. ❌ Activating specific flash sales with the same categories during the same period
5. ❌ Activating a specific flash sale for products/categories excluded from an active general flash sale

---

## 🎯 The Ultimate Golden Rule:

```
IF (general flash sale is ACTIVE in overlapping period)
THEN 
    NO other flash sale can be ACTIVE in same period
    (regardless of products, categories, or exclusions)
ELSE IF (no general flash sale is ACTIVE)
THEN
    Multiple specific flash sales can be ACTIVE
    BUT products/categories must NOT overlap
```

### yossef-ashraf-MD · 2026-04-20T15:53:36Z
@nadermohamed1998 When u merge, I’ll add all these cases so Israa can test them.
