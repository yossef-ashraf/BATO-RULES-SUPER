# mitchdesigns-com/lychee #180 — Update Zero Greek Yoghurt pricing and dynamic calculations

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/lychee/pull/180
- **اتعمل:** 2026-04-26T11:03:21Z · **آخر تحديث:** 2026-05-10T12:57:48Z
- **الكومنتات:** 1 ملخّص مراجعة، 2 على الكود، 0 في المحادثة
- **المراجعين:** ezzatmakar

---

## ملخّصات المراجعات

### ezzatmakar — `APPROVED` · 2026-04-26T13:40:49Z

## كومنتات على الكود

### `wp-content/themes/storefront-child/assets/js/main.js`:3340 — ezzatmakar · 2026-04-26T11:49:07Z
```diff
@@ -3294,4 +3294,74 @@ $(document).ready(function () {
             $('.not_selected').css("display", "flex");
         }
     })
-});
\ No newline at end of file
+});
+
+
+// ========================================
+// تحديث سعر عرض الزبادي اليوناني (Product ID: 6081)
+// ديناميكياً عند تغيير الاختيارات من الـ dropdowns
+// ========================================
+(function ($) {
+    'use strict';
+    $(window).on('load', function () {
+        var productId = $('.single-product-page').data('product_id');
+        if (productId == 6081) {
+            var dropdownsCount = $('.display_attribute select').length;
+            function calculateGreekYogurtPrice() {
+                var totalPrice = 0;
+                var plainCount = 0;
+                var flavorCount = 0;
+                var selectedItems = [];
+                $('.display_attribute select').each(function () {
+                    var selectedValue = $(this).val();
+                    if (selectedValue && selectedValue != '' && selectedValue != '0') {
+                        selectedItems.push(selectedValue);
+                        if (selectedValue.toLowerCase().indexOf('plain') !== -1 ||
+                            selectedValue.toLowerCase().indexOf('zero greek yoghurt plain') !== -1) {
+                            totalPrice += 40;
+                            plainCount++;
+                        } else {
+                            totalPrice += 45;
+                            flavorCount++;
+                        }
+                    }
+                });
+                var totalItems = plainCount + flavorCount;
+                if (totalItems >= 5) {
+                    if (flavorCount >= 5) {
+                        totalPrice -= 45
+                    } else {
+                        totalPrice -= 40;
+                    }
+                }
+                return totalPrice;
+            }
+
+            function updateDisplayedPrice() {
```
**ezzatmakar:** Refactor this, make the code more readable 

use let and const instead of var


create seaprate function for each condition
<sub>https://github.com/mitchdesigns-com/lychee/pull/180#discussion_r3143427169</sub>

### `wp-content/themes/storefront-child/assets/js/main.js`:3300 — ezzatmakar · 2026-04-26T11:49:22Z
```diff
@@ -3294,4 +3294,74 @@ $(document).ready(function () {
             $('.not_selected').css("display", "flex");
         }
     })
-});
\ No newline at end of file
+});
+
+
+// ========================================
```
**ezzatmakar:** امسح الكومنت
<sub>https://github.com/mitchdesigns-com/lychee/pull/180#discussion_r3143427501</sub>
