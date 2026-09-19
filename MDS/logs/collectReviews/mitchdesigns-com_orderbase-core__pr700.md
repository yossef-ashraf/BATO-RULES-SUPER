# mitchdesigns-com/orderbase-core #700 — Add endpoint to retrieve all reviews in mobile review API

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/700
- **اتعمل:** 2025-03-19T13:05:59Z · **آخر تحديث:** 2025-03-20T09:15:02Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 3 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD

---

## كومنتات المحادثة

### nadermohamed1998 · 2025-03-19T14:26:05Z
@yossef-ashraf-MD 
Why did you created another API to get all the reviews, the task comment was to add the pagination inside the get product reviews that you already made.

### yossef-ashraf-MD · 2025-03-20T08:34:20Z
@nadermohamed1998 my bad nader , it's fixed now

### yossef-ashraf-MD · 2025-03-20T08:50:10Z
```
curl --location --globoff 'http://127.0.0.1:8000/api/mobile/reviews?conditions[product_id]=37&limit=15&page=1&skip=0&sort=created_at' \
--header 'Content-Type: application/json' \
--data ''

```
