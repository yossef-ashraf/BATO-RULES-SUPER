# mitchdesigns-com/orderbase-core #779 — feat(order): add functionality to reorder previous orders

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/779
- **اتعمل:** 2025-04-27T11:38:02Z · **آخر تحديث:** 2025-04-30T10:55:30Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 3 في المحادثة
- **المراجعين:** yossef-ashraf-MD, nadermohamed1998

---

## كومنتات المحادثة

### yossef-ashraf-MD · 2025-04-28T09:01:53Z
@nadermohamed1998 

![Screenshot 2025-04-28 at 12 01 34 PM](https://github.com/user-attachments/assets/0b82364a-6b4e-469a-a058-3948807fd5cd)

### nadermohamed1998 · 2025-04-28T11:17:42Z
We need response to be just like the getAllCart, and a hint message if there any out of stock products 
"The products Prod1, Prod2 are out of stock for now"

### yossef-ashraf-MD · 2025-04-28T13:21:17Z
![Screenshot 2025-04-28 at 4 19 54 PM](https://github.com/user-attachments/assets/0cb69bc5-868b-444d-8e8a-b18321bba503)

```
curl --location --request POST 'http://127.0.0.1:8000/api/mobile/orders/1/again' \
--header 'Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vMTI3LjAuMC4xOjgwMDAvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE3NDU4NDYwNTAsIm5iZiI6MTc0NTg0NjA1MCwianRpIjoidG5STEtaWDdnSU5WOGQ3eCIsInN1YiI6IjIiLCJwcnYiOiIyM2JkNWM4OTQ5ZjYwMGFkYjM5ZTcwMWM0MDA4NzJkYjdhNTk3NmY3In0.wrjITfV0iCyZZT595LpHe4ZOH4y7_yo6yGG1rEtq32Q' \
--header 'Accept: application/json'
```

@nadermohamed1998
