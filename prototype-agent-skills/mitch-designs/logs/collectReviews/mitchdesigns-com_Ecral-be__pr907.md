# mitchdesigns-com/Ecral-be #907 — feat: Implement dashboard reporting features for revenue, customer, and booking data with dedicated services, repositories, controllers, and API documentation.

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/907
- **اتعمل:** 2026-02-11T09:46:25Z · **آخر تحديث:** 2026-06-03T14:14:53Z
- **الكومنتات:** 1 ملخّص مراجعة، 0 على الكود، 1 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-02-11T10:17:20Z
Thanks for the great effort on this 🙌

I think it would be better not to create separate Controller, Service, and Repository classes for each individual report. Since these reports are all part of the same dashboard, it would be cleaner to have a single Controller and a single Service responsible for handling reports, while using the existing repositories to fetch the required data.

This approach would make the structure simpler, easier to maintain, and more scalable in the long run — especially if we plan to add more reports later.

## كومنتات المحادثة

### yossef-ashraf-MD · 2026-03-30T01:46:40Z
```markdown
# Dashboard Reports API - cURL Examples with Response Explanations

This document provides practical examples for using all dashboard report APIs, along with detailed explanations of the responses.

## Base URL
```

{{base_url}}/api/admin/dashboard

````

## Authentication
All requests require a Bearer Token:
```bash
Authorization: Bearer YOUR_ACCESS_TOKEN
````

---

## 1. Revenue Report

### cURL Request:

```bash
curl -X GET "{{base_url}}/api/admin/dashboard/revenue-report?start_date=2026-03-01&end_date=2026-03-29" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json"
```

### Response Example:

```json
{
  "status": 200,
  "message": "Revenue report data retrieved successfully",
  "data": {
    "overview": [
      {
        "date": "2026-03-01",
        "total_revenue": "2500.00",
        "currency": "EGP"
      },
      {
        "date": "2026-03-02",
        "total_revenue": "3200.00",
        "currency": "EGP"
      },
      {
        "date": "2026-03-03",
        "total_revenue": "1800.00",
        "currency": "EGP"
      }
    ],
    "payment_methods": [
      {
        "name": "Credit Card",
        "count": 45,
        "amount": "15000.00",
        "currency": "EGP"
      },
      {
        "name": "Cash",
        "count": 23,
        "amount": "8500.00",
        "currency": "EGP"
      },
      {
        "name": "Bank Transfer",
        "count": 12,
        "amount": "4200.00",
        "currency": "EGP"
      }
    ]
  }
}
```

### Response Explanation:

* **overview**: Daily breakdown of total revenue

  * `date`: Date
  * `total_revenue`: Total revenue for that day
  * `currency`: Currency used
* **payment_methods**: Revenue grouped by payment method

  * `name`: Payment method name
  * `count`: Number of transactions
  * `amount`: Total amount
  * `currency`: Currency

---

## 2. Customer Report

### cURL Request:

```bash
curl -X GET "{{base_url}}/api/admin/dashboard/customers-report?start_date=2026-03-01&end_date=2026-03-29" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json"
```

### Response Example:

```json
{
  "status": 200,
  "message": "Customer report data retrieved successfully",
  "data": {
    "demographics": [
      {
        "country": "Saudi Arabia",
        "count": 245
      },
      {
        "country": "United Arab Emirates",
        "count": 89
      },
      {
        "country": "Kuwait",
        "count": 67
      },
      {
        "country": "Qatar",
        "count": 34
      }
    ],
    "acquisition": [
      {
        "date": "2026-03-01",
        "count": 12
      },
      {
        "date": "2026-03-02",
        "count": 8
      },
      {
        "date": "2026-03-03",
        "count": 15
      },
      {
        "date": "2026-03-04",
        "count": 6
      }
    ]
  }
}
```

### Response Explanation:

* **demographics**: Customer distribution by nationality

  * `country`: Country/Nationality
  * `count`: Number of customers
* **acquisition**: New customer acquisition over time

  * `date`: Date
  * `count`: Number of new registered customers

---

## 3. Combined Bookings Report

### cURL Request:

```bash
curl -X GET "{{base_url}}/api/admin/dashboard/bookings-report" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json"
```

### Response Example:

```json
{
  "status": 200,
  "message": "Booking report data retrieved successfully",
  "data": {
    "status_distribution": [
      {
        "status": "completed",
        "count": 156
      },
      {
        "status": "pending",
        "count": 43
      },
      {
        "status": "confirmed",
        "count": 67
      },
      {
        "status": "cancelled",
        "count": 12
      }
    ],
    "bookings_over_time": [
      {
        "date": "2026-03-01",
        "count": 23
      },
      {
        "date": "2026-03-02",
        "count": 18
      },
      {
        "date": "2026-03-03",
        "count": 31
      }
    ]
  }
}
```

### Response Explanation:

* **status_distribution**: Distribution of bookings by status (combined from limousine and rental)

  * `status`: Booking status
  * `count`: Number of bookings
* **bookings_over_time**: Booking trend over time

  * `date`: Date
  * `count`: Number of bookings created

---

## 4. Rental Bookings Report

### Response Explanation:

* **status_distribution**: Rental booking distribution by status
* **bookings_over_time**: Rental booking trend over time

---

## 5. Limousine Bookings Report

### Response Explanation:

* **status_distribution**: Limousine booking distribution by status
* **bookings_over_time**: Limousine booking trend over time

---

## 6. Offices Report

### Response Explanation:

* **total_offices**: Total number of offices in the system
* **active_offices**: Number of active offices
* **offices_by_city**: Office distribution by city

  * `city`: City name
  * `count`: Number of offices
* **booking_performance**: Office performance based on bookings

  * `office_name`: Office name
  * `total_bookings`: Total bookings

---

## 7. Vehicles Report

### Response Explanation:

* **total_vehicles**: Total number of vehicles in the fleet
* **vehicles_by_status**: Vehicle distribution by status

  * `status`: Vehicle status (available, rented, maintenance, out_of_service)
  * `count`: Number of vehicles
* **vehicles_by_type**: Vehicle distribution by type

  * `type`: Vehicle type
  * `count`: Number of vehicles
* **utilization_rate**: Utilization rate (percentage of vehicles used in bookings)

---

## 8. Drivers Report

### Response Explanation:

* **total_drivers**: Total number of drivers
* **drivers_by_status**: Driver distribution by status

  * `status`: Driver status (active, inactive, suspended)
  * `count`: Number of drivers
* **driver_performance**: Driver performance (top drivers)

  * `driver_name`: Driver name
  * `total_trips`: Total completed trips
* **active_drivers_over_time**: Active drivers trend over time

  * `date`: Date
  * `count`: Number of active drivers

---

## 9. Vehicle Suppliers Report

### Response Explanation:

* **total_suppliers**: Total number of vehicle suppliers
* **suppliers_by_status**: Supplier distribution by status

  * `status`: Supplier status (active, inactive, suspended)
  * `count`: Number of suppliers
* **vehicles_per_supplier**: Number of vehicles per supplier

  * `supplier_name`: Supplier name
  * `vehicle_count`: Number of vehicles
* **supplier_performance**: Supplier performance based on bookings

  * `supplier_name`: Supplier name
  * `total_bookings`: Total bookings

---

## Error Handling

### Authentication Error Example:

```json
{
  "status": 401,
  "message": "Unauthorized. Bearer token is required.",
  "data": null
}
```

### Invalid Date Example:

```json
{
  "status": 422,
  "message": "The start date does not match the format Y-m-d.",
  "data": null
}
```

---

## Important Notes:

1. **Default Dates**: If no dates are provided, the last 30 days will be used
2. **Date Format**: Must be in YYYY-MM-DD format
3. **Authentication**: All requests require a valid Bearer Token
4. **Permissions**: Admin privileges are required
5. **Performance**: Queries are optimized for large databases

---

**Last Updated:** March 29, 2026
**API Version:** 1.0
**Status:** Fully Implemented

```
```
