# mitchdesigns-com/orderbase-core #726 — add getOrderById endpoint to retrieve order details by ID

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/726
- **اتعمل:** 2025-03-27T12:01:21Z · **آخر تحديث:** 2025-04-07T10:03:41Z
- **الكومنتات:** 2 ملخّص مراجعة، 0 على الكود، 1 في المحادثة
- **المراجعين:** nadermohamed1998, john0132

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2025-03-27T14:00:25Z
@yossef-ashraf-MD 
Why is the response has all the data !! and where is the attributes values for this variation 
The key called attributes ??

![Screenshot 2025-03-27 at 3 58 56 PM](https://github.com/user-attachments/assets/20e29814-a198-4bfa-a84e-24141c0b572f)

### nadermohamed1998 — `CHANGES_REQUESTED` · 2025-04-06T08:47:35Z
Mobile API:
![Screenshot 2025-04-06 at 10 43 46 AM](https://github.com/user-attachments/assets/a41bbbca-6955-473b-b5f6-a68c18ca0003)

Web API:
![Screenshot 2025-04-06 at 10 44 25 AM](https://github.com/user-attachments/assets/9353d251-71e7-413a-bfe2-1fc3d14ffbe0)


No need to return the whole attributes details it only needs the values of it, please return them as an array of objects that has id and value name just like the "product_variation_attribute_values" in the web API @john0132

## كومنتات المحادثة

### john0132 · 2025-04-06T11:21:48Z
@nadermohamed1998 you can check now
