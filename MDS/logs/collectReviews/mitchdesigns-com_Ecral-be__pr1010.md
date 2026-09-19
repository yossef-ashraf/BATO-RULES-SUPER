# mitchdesigns-com/Ecral-be #1010 — Refactor rental pricing calculation and enhance booking duration validation

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/1010
- **اتعمل:** 2026-03-30T11:59:01Z · **آخر تحديث:** 2026-04-29T13:03:49Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 1 في المحادثة
- **المراجعين:** yossef-ashraf-MD

---

## كومنتات المحادثة

### yossef-ashraf-MD · 2026-03-30T15:17:59Z
```
curl --location 'https://ecral.test/api/rental-booking/calculate-total?lang=en' \
--header 'accept: application/json' \
--header 'accept-language: en-US,en;q=0.9,ar;q=0.8' \
--header 'content-type: application/json' \
--header 'origin: https://dev.ecral-rent.pages.dev' \
--header 'priority: u=1, i' \
--header 'referer: https://dev.ecral-rent.pages.dev/' \
--header 'sec-ch-ua: "Not:A-Brand";v="99", "Google Chrome";v="145", "Chromium";v="145"' \
--header 'sec-ch-ua-mobile: ?0' \
--header 'sec-ch-ua-platform: "macOS"' \
--header 'sec-fetch-dest: empty' \
--header 'sec-fetch-mode: cors' \
--header 'sec-fetch-site: cross-site' \
--header 'user-agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36' \
--data '{"rental_class_id":12,"pickup_date":"2026-04-01","dropoff_date":"2026-04-10","pickup_time":"02:00","dropoff_time":"02:00","use_wallet":false,"lang":"en","pickup_type":"office","pickup_office_id":1,"dropoff_type":"office","dropoff_office_id":1,"mileage_option":"standard_package","insurance_option":"basic_insurance"}'
```

IF AnyOne Need Test
