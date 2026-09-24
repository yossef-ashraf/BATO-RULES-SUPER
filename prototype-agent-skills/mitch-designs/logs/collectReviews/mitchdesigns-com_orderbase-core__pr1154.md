# mitchdesigns-com/orderbase-core #1154 — Task/abandoned cart layered notifications

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/1154
- **اتعمل:** 2025-06-30T07:23:44Z · **آخر تحديث:** 2025-07-01T09:58:54Z
- **الكومنتات:** 1 ملخّص مراجعة، 0 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2025-06-30T11:55:46Z
- Make sure to handle that the notifications is being set with the first item added to the cart
- Don't delete the jobs from the queue unless the cart items are 0 (cart is empty)
