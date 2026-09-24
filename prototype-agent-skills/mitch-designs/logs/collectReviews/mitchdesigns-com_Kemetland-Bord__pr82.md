# mitchdesigns-com/Kemetland-Bord #82 — promo code logic 

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Kemetland-Bord/pull/82
- **اتعمل:** 2026-02-01T14:18:27Z · **آخر تحديث:** 2026-02-02T14:46:57Z
- **الكومنتات:** 2 ملخّص مراجعة، 3 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-02-02T12:24:26Z

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-02-02T14:39:00Z

## كومنتات على الكود

### `app/Services/Hostaway/Reservations/CreateReservationService.php`:1 — nadermohamed1998 · 2026-02-02T12:24:20Z
**nadermohamed1998:** ⚠️ getCouponIdByCode() is calling a 3rd-party API every time a reservation is created with a promo code.

This can cause performance issues, rate-limit problems, and unnecessary external dependency during booking flow.

Recommendation: sync Hostaway coupons using CronJob into the local DB (store id + code), resolve the coupon locally, and only use the external ID when sending the reservation request. This will make the flow faster, safer, and more reliable.
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/82#discussion_r2754085390</sub>

### `app/Http/Controllers/Api/PropertiesController.php`:467 — nadermohamed1998 · 2026-02-02T14:34:03Z
**nadermohamed1998:** Not used function! better to remove any un-used code
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/82#discussion_r2754646967</sub>

### `app/Jobs/SyncCouponsJob.php`:1 — nadermohamed1998 · 2026-02-02T14:35:08Z
**nadermohamed1998:** Un-used job class! better to remove any un-used code
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/82#discussion_r2754651941</sub>
