# mitchdesigns-com/Ecral-be #696 — handle unpaid status in paid amount calculation

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/696
- **اتعمل:** 2025-12-09T09:34:58Z · **آخر تحديث:** 2025-12-31T15:09:24Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 1 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-12-09T09:36:44Z
## PR Code Suggestions ✨

<!-- 6b764bc -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>General</td>
<td>



<details><summary>Move duplicated logic to a model accessor</summary>

___

**Refactor the duplicated logic for calculating the paid amount by moving it into <br>an accessor on the base booking model. This will centralize the logic, remove <br>duplication, and improve maintainability.**

[Modules/Booking/app/Transformers/Site/SingleLimousineBookingResource.php [21]](https://github.com/mitchdesigns-com/Ecral-be/pull/696/files#diff-f0c17324eaf6df1e6b9173554890c5e456dcbba7b20f2067730f2d8658c2db53R21-R21)

```diff
-$paidAmount = $this->payment_status === 'not-paid' ? 0 : $this->paymentTransactions->sum('paid_amount');
+// In your Booking model (or a relevant base model/trait)
+// It's also recommended to define status constants
+public const PAYMENT_STATUS_NOT_PAID = 'not-paid';
 
+public function getCalculatedPaidAmountAttribute(): float
+{
+    if ($this->payment_status === self::PAYMENT_STATUS_NOT_PAID) {
+        return 0.0;
+    }
+
+    return (float) $this->paymentTransactions->sum('paid_amount');
+}
+
+// In SingleLimousineBookingResource.php
+$paidAmount = $this->calculated_paid_amount;
+
```



`[To ensure code accuracy, apply this suggestion manually]`


<details><summary>Suggestion importance[1-10]: 7</summary>

__

Why: The suggestion correctly identifies duplicated logic introduced in the PR and proposes a valid architectural improvement by moving business logic to a model accessor, which improves maintainability and code structure.

</details></details></td><td align=center>Medium

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
