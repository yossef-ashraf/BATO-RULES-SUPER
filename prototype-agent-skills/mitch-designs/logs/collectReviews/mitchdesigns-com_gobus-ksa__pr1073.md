# mitchdesigns-com/gobus-ksa #1073 — Enhance trip capacity validation and add bookings report module

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/gobus-ksa/pull/1073
- **اتعمل:** 2026-05-12T12:36:32Z · **آخر تحديث:** 2026-05-14T14:32:36Z
- **الكومنتات:** 3 ملخّص مراجعة، 1 على الكود، 3 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-05-13T08:23:39Z
@yossef-ashraf-MD I've reviewed your code and I see that the structure is not the best one, It's recommended to create generic classes for the reports with this structure:
- ReportsController 
- ReportsService
- Use the existing repositories for the model you want to get it's data

This structure will be more readable and scalable as all the reports are being collected in one class. Only new function for each new report.

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-05-14T08:57:21Z
@yossef-ashraf-MD 
- Move the files into the Reports module
- Separate the APIs to be API per section

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-05-14T12:01:04Z

## كومنتات على الكود

### `Modules/Reports/app/Http/Services/Admin/BookingsReportService.php`:1 — nadermohamed1998 · 2026-05-14T12:00:46Z
**nadermohamed1998:** Move the DB transactions inside the bookingRepository class
<sub>https://github.com/mitchdesigns-com/gobus-ksa/pull/1073#discussion_r3241167866</sub>

## كومنتات المحادثة

### yossef-ashraf-MD · 2026-05-12T12:37:13Z
# Bookings Report API

## Endpoint

```
GET /admin/dashboard/bookings-report
```

## Authentication

Requires JWT token in Authorization header

## Query Parameters

| Parameter             | Type    | Description                    | Example    |
| --------------------- | ------- | ------------------------------ | ---------- |
| `date_from`         | date    | Filter by booking date from    | 2026-01-01 |
| `date_to`           | date    | Filter by booking date to      | 2026-12-31 |
| `trip_date_from`    | date    | Filter by trip start date from | 2026-06-01 |
| `trip_date_to`      | date    | Filter by trip start date to   | 2026-06-30 |
| `status`            | string  | Filter by booking status       | confirmed  |
| `payment_status`    | string  | Filter by payment status       | fully-paid |
| `package_id`        | integer | Filter by package ID           | 5          |
| `payment_method_id` | integer | Filter by payment method ID    | 2          |
| `per_page`          | integer | Results per page (max 100)     | 20         |

### Valid Status Values

- `pending-payment` - Waiting for payment
- `in-review` - Under review
- `confirmed` - Confirmed booking
- `completed` - Trip completed
- `cancelled` - Cancelled by customer/admin
- `declined` - Declined by admin

### Valid Payment Status Values

- `pending` - Payment pending
- `not-paid` - Not paid yet
- `fully-paid` - Fully paid

## Response Structure

```json
{
  "status": 200,
  "message": "Bookings report retrieved successfully.",
  "data": {
    "bookings": [
      {
        "id": 1,
        "booking_id": "BK-2026-001",
        "booking_date": "2026-05-10",
        "customer_name": "Ahmed Mohamed",
        "customer_email": "ahmed@example.com",
        "customer_phone": "+20123456789",
        "package_name": "Cairo & Alexandria Tour",
        "trip_date": "2026-06-15",
        "trip_end_date": "2026-06-20",
        "status": "confirmed",
        "payment_status": "fully-paid",
        "payment_method": "Credit Card",
        "total_amount": 5000.00,
        "currency": "EGP",
        "currency_symbol": "ج.م",
        "adults_count": 2,
        "child_count": 1,
        "total_travelers": 3
      }
    ],
    "summary": {
      "total_bookings": 150,
      "total_revenue": 750000.00,
      "confirmed_bookings": 120,
      "pending_bookings": 25,
      "completed_bookings": 100,
      "no_show_bookings": 5
    },
    "bookings_graph": [
      {
        "date": "Mon, Nov 10",
        "count": 5
      },
      {
        "date": "Tue, Nov 11",
        "count": 8
      }
    ],
    "pagination": {
      "current_page": 1,
      "per_page": 20,
      "total": 150,
      "last_page": 8,
      "from": 1,
      "to": 20
    }
  }
}
```

## Summary Statistics Explained

### `confirmed_bookings`

Bookings with status = `confirmed`

### `pending_bookings`

Bookings with status = `pending-payment` OR `in-review`

### `completed_bookings`

Bookings with status = `completed`

### `no_show_bookings`

Bookings with status = `cancelled` OR `declined`

## Frontend Usage Examples

### 1. Display Statistics Cards

```javascript
const { summary } = response.data;

// Total Bookings Card
<Card value={summary.total_bookings} />

// Total Revenue Card
<Card value={summary.total_revenue} />

// Confirmed Card
<Card value={summary.confirmed_bookings} />

// Pending Card
<Card value={summary.pending_bookings} />
```

### 2. Display Bookings Graph

```javascript
const { bookings_graph } = response.data;

// For Chart.js or similar
const chartData = {
  labels: bookings_graph.map(item => item.date),
  datasets: [{
    label: 'Bookings Count',
    data: bookings_graph.map(item => item.count)
  }]
};
```

### 3. Display Bookings Table

```javascript
const { bookings } = response.data;

bookings.map(booking => (
  <TableRow>
    <td>{booking.booking_id}</td>
    <td>{booking.customer_name}</td>
    <td>{booking.package_name}</td>
    <td>{booking.trip_date}</td>
    <td><Badge status={booking.status} /></td>
    <td><Badge status={booking.payment_status} /></td>
    <td>{booking.total_amount} {booking.currency_symbol}</td>
    <td>{booking.booking_date}</td>
  </TableRow>
))
```

### 4. Filter Bookings

```javascript
// Filter by date range
GET /admin/dashboard/bookings-report?date_from=2026-01-01&date_to=2026-12-31

// Filter by status
GET /admin/dashboard/bookings-report?status=confirmed

// Filter by payment status
GET /admin/dashboard/bookings-report?payment_status=fully-paid

// Combined filters
GET /admin/dashboard/bookings-report?date_from=2026-01-01&status=confirmed&per_page=50
```

## Notes

- All dates are in `Y-m-d` format
- All monetary values are floats with 2 decimal places
- Graph data is grouped by booking creation date
- Pagination is automatic (default 20 per page)

### yossef-ashraf-MD · 2026-05-12T12:38:12Z
<img width="843" height="647" alt="image" src="https://github.com/user-attachments/assets/606da65f-18e6-4505-8083-71e3f2ba7659" />
<img width="782" height="858" alt="image" src="https://github.com/user-attachments/assets/b423feb1-ba61-4a1b-8af2-f7f81fc30671" />
```
curl --location 'https://holidayers.test/admin/dashboard/bookings-report' \
--header 'Accept: application/json' \
--header 'Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL2hvbGlkYXllcnMudGVzdC9hZG1pbi9hdXRoL2xvZ2luIiwiaWF0IjoxNzc4NTg3NzI0LCJleHAiOjE3ODExNzk3MjQsIm5iZiI6MTc3ODU4NzcyNCwianRpIjoicnlzNUlwaWk2OHFrRURxOCIsInN1YiI6IjMiLCJwcnYiOiIyM2JkNWM4OTQ5ZjYwMGFkYjM5ZTcwMWM0MDA4NzJkYjdhNTk3NmY3In0.SEdDIEKhQGcq-WSb7QyyZ9rMgb5_xa4-yzl_LTDMb4U'
```

### yossef-ashraf-MD · 2026-05-14T11:57:05Z
@nadermohamed1998 Done
