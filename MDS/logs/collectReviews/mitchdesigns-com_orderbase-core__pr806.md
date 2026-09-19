# mitchdesigns-com/orderbase-core #806 — feat(auth): add device token management and logout functionality

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/806
- **اتعمل:** 2025-05-05T08:55:17Z · **آخر تحديث:** 2025-05-05T15:18:36Z
- **الكومنتات:** 1 ملخّص مراجعة، 0 على الكود، 1 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2025-05-05T10:28:43Z
- remove the logs change from this PR " app/Filament/Resources/CustomerResource.php"
- rename functions here "app/Services/DeviceTokenService.php"
- double check for the functions in this file "app/Services/DeviceTokenService.php" missing is_active
- create a variable inside the constructor and use it instead of creating $DeviceTokenService = new DeviceTokenService(); every time
-

## كومنتات المحادثة

### yossef-ashraf-MD · 2025-05-05T12:10:59Z
@nadermohamed1998
