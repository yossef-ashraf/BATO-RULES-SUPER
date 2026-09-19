# mitchdesigns-com/Ecral-be #1199 — Add revenue and vehicle supplier report modules with analytics

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/1199
- **اتعمل:** 2026-05-20T09:59:23Z · **آخر تحديث:** 2026-05-20T15:05:33Z
- **الكومنتات:** 1 ملخّص مراجعة، 1 على الكود، 2 في المحادثة
- **المراجعين:** nadermohamed1998, qodo-code-review[bot], yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-05-20T11:26:25Z

## كومنتات على الكود

### `Modules/Reports/app/Http/Services/RevenueReportService.php`:1 — nadermohamed1998 · 2026-05-20T11:26:20Z
**nadermohamed1998:** Move all the DB transaction inside a repository class please
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/1199#discussion_r3273508061</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-05-20T09:59:27Z
### Qodo reviews are paused for this user.

Troubleshooting steps vary by plan [Learn more →](https://docs.qodo.ai/subscription-plans#what-you%E2%80%99ll-see-when-reviews-are-paused)


**On a Teams plan?**
Reviews resume once this user has a paid seat *and* their Git account is linked in Qodo.
[Link Git account →](https://docs.qodo.ai/subscription-plans#linking-a-git-account)

**Using GitHub Enterprise Server, GitLab Self-Managed, or Bitbucket Data Center?**
These require an Enterprise plan - Contact us
[Contact us →](https://docs.qodo.ai/qodo-support#support)

### yossef-ashraf-MD · 2026-05-20T09:59:40Z
@nadermohamed1998 

```
GET /admin/reports/vehicle-suppliers/list
GET /admin/reports/vehicle-suppliers/summary
GET /admin/reports/vehicle-suppliers/graph
GET /admin/reports/revenue/list
GET /admin/reports/revenue/summary
GET /admin/reports/revenue/graph
```

**Vehicle Suppliers – Calculation Method (Important Information in the Report):**

* **maintenance_issues:**
  Calculated dynamically by counting the maintenance records (`vehicle_maintenance_history`) associated with the supplier’s vehicles.

* **active_contracts:**
  Calculated dynamically by counting the supplier’s active vehicle contracts (`contract_start_date` and `contract_end_date`).

* **revenue_share:**
  Calculated dynamically by summing the values of fully paid bookings (either limousine or car rental) that were made for vehicles belonging to this supplier.
