# mitchdesigns-com/Kemetland-Bord #72 — Feature/register hostaway webhook

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Kemetland-Bord/pull/72
- **اتعمل:** 2026-01-28T15:31:00Z · **آخر تحديث:** 2026-02-19T09:36:54Z
- **الكومنتات:** 1 ملخّص مراجعة، 6 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-02-16T16:18:04Z

## كومنتات على الكود

### `app/Console/Commands/RegisterHostawayWebhook.php`:1 — nadermohamed1998 · 2026-02-16T16:09:49Z
**nadermohamed1998:** There is no need for this command, please remove it
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/72#discussion_r2813155046</sub>

### `app/Jobs/SyncReservationsFromHostawayJob.php`:1 — nadermohamed1998 · 2026-02-16T16:15:44Z
**nadermohamed1998:** There is no need for this file, better to be deleted
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/72#discussion_r2813179150</sub>

### `app/Services/Hostaway/Reservations/SyncReservationToHostawayService.php`:1 — nadermohamed1998 · 2026-02-16T16:17:53Z
**nadermohamed1998:** There is no need for this file
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/72#discussion_r2813188140</sub>

### `app/Console/Commands/RegisterHostawayWebhook.php`:1 — yossef-ashraf-MD · 2026-02-17T14:36:17Z
**yossef-ashraf-MD:** removed
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/72#discussion_r2817366839</sub>

### `app/Jobs/SyncReservationsFromHostawayJob.php`:1 — yossef-ashraf-MD · 2026-02-17T14:40:57Z
**yossef-ashraf-MD:** removed
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/72#discussion_r2817393884</sub>

### `app/Services/Hostaway/Reservations/SyncReservationToHostawayService.php`:1 — yossef-ashraf-MD · 2026-02-17T14:52:22Z
**yossef-ashraf-MD:** This file is very important because it is responsible for syncing reservations with Hostaway.

Its main function is that once the reservation is confirmed in our system (for example, after a successful payment in the MPGS Callback – POST /api/payment/callback), it sends the reservation data to the Hostaway API to immediately block the dates in the calendar there.

I removed unnecessary cases such as the update scenario from our side and limited the sync to the actual required cases (reservation confirmation after payment).
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/72#discussion_r2817460131</sub>
