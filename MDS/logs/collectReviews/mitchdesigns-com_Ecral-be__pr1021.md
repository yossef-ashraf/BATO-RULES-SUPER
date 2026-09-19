# mitchdesigns-com/Ecral-be #1021 — Add WhatsApp notifications for payment status updates

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/1021
- **اتعمل:** 2026-03-31T23:57:50Z · **آخر تحديث:** 2026-04-19T10:03:36Z
- **الكومنتات:** 1 ملخّص مراجعة، 2 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-04-01T10:45:29Z

## كومنتات على الكود

### `Modules/Payment/app/Http/Services/Site/MpgsService.php`:1 — nadermohamed1998 · 2026-04-01T10:45:24Z
**nadermohamed1998:** - Recommended to move the job inside the observer to group all the jobs inside one class not to be separated in many places
- Also there is no case named "payment_failed" in the SendWhatsAppNotificationJob or a function that handles this case inside WhatsAppService
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1021#discussion_r3021281288</sub>

### `Modules/Payment/app/Http/Services/Site/MpgsService.php`:1 — yossef-ashraf-MD · 2026-04-01T11:28:36Z
**yossef-ashraf-MD:** ### The case `"payment_failed"` exists

**In the file:** `app/Jobs/SendWhatsAppNotificationJob.php` (lines 48–50)

```php
case 'payment_failed':
    $whatsAppService->sendPaymentFailedWhatsApp($booking, $this->language);
    break;
```
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1021#discussion_r3021478312</sub>
