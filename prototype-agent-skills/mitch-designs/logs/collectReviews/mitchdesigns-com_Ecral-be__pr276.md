# mitchdesigns-com/Ecral-be #276 — feat(vehicles): add image management for vehicles

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/276
- **اتعمل:** 2025-09-21T13:26:45Z · **آخر تحديث:** 2025-09-22T14:10:40Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 4 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD

---

## كومنتات المحادثة

### nadermohamed1998 · 2025-09-21T14:08:08Z
@yossef-ashraf-MD 
All the images will be uploaded using the Media APIs then just attached to the Vehicle there is no need to re-implement the upload logic all over again inside the VehicleService !
And after the images are being uploaded in the media the front-end must send you the IDs only

### yossef-ashraf-MD · 2025-09-21T14:52:50Z
@nadermohamed1998 راجع و اتاكد ده المطلوب و لا لا و لو لا اكتب عربي بقي

### nadermohamed1998 · 2025-09-21T15:00:17Z
@yossef-ashraf-MD
الي مكتوب انهم محتاجين اوبشن ان اليوزر يقدر يرفع جالاري لكل عربية موجودة ، الي المفروض يتعمل ان الصور تترفع من خلال السيرفس بتاعتها الي فعليا ليها APIs بتاعت الميديا وبعد كده هو يبدا يختار من كومبوننت الميديا الصور الي هتبقي في الجالاري بتاع العربية وخلاص
وادي ايموشنز لحسن تفتكر اني بزعق ولا حاجة :joy::joy::joy::joy:

### nadermohamed1998 · 2025-09-22T10:20:09Z
@yossef-ashraf-MD 
Do not use AI without checking WTF he wrote
