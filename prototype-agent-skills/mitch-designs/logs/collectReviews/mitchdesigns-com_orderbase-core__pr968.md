# mitchdesigns-com/orderbase-core #968 — Task/send notfiy

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/968
- **اتعمل:** 2025-05-27T12:11:40Z · **آخر تحديث:** 2025-07-15T10:12:00Z
- **الكومنتات:** 3 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** nadermohamed1998, Ahmed-Fathy-1, john0132, yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2025-05-27T15:37:11Z
- Clear the cart abandonment job (remove unnecessary data)
- In-activity job will be on the last login or the last order created
- Send reorder reminder query is not fulfilling the incomplete orders [order created but never completed]

### Ahmed-Fathy-1 — `APPROVED` · 2025-06-04T08:33:40Z

### john0132 — `APPROVED` · 2025-06-04T08:34:39Z

## كومنتات المحادثة

### yossef-ashraf-MD · 2025-06-03T10:06:39Z
@nadermohamed1998 I'll use this to https://github.com/mitchdesigns-com/Titan-new/issues/969

### yossef-ashraf-MD · 2025-06-03T12:26:28Z
```
curl --location --request PUT 'http://127.0.0.1:8000/api/mobile/auth/language' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vMTI3LjAuMC4xOjgwMDAvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE3NDg5NTMzMzYsIm5iZiI6MTc0ODk1MzMzNiwianRpIjoiTDdXbkMwYWVoQXRzcjBScSIsInN1YiI6IjIiLCJwcnYiOiIyM2JkNWM4OTQ5ZjYwMGFkYjM5ZTcwMWM0MDA4NzJkYjdhNTk3NmY3In0.GM74ZKUHnqc23nP0EHgWFvvL_YmTR85aJchE0CF42WM' \
--data '{
        "language": "ar"
}'
```


```
curl --location 'http://127.0.0.1:8000/api/mobile/auth/language' \
--header 'Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vMTI3LjAuMC4xOjgwMDAvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE3NDg5NTMzMzYsIm5iZiI6MTc0ODk1MzMzNiwianRpIjoiTDdXbkMwYWVoQXRzcjBScSIsInN1YiI6IjIiLCJwcnYiOiIyM2JkNWM4OTQ5ZjYwMGFkYjM5ZTcwMWM0MDA4NzJkYjdhNTk3NmY3In0.GM74ZKUHnqc23nP0EHgWFvvL_YmTR85aJchE0CF42WM'
```
