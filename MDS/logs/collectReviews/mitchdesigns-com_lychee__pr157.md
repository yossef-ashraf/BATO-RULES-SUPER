# mitchdesigns-com/lychee #157 — Feature/pipline stg

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/lychee/pull/157
- **اتعمل:** 2026-02-15T08:48:57Z · **آخر تحديث:** 2026-03-26T12:24:06Z
- **الكومنتات:** 1 ملخّص مراجعة، 1 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-03-26T12:20:00Z

## كومنتات على الكود

### `.scripts/deploy-stg.sh`:7 — nadermohamed1998 · 2026-03-26T12:19:41Z
```diff
@@ -0,0 +1,26 @@
+#!/bin/bash
+set -e
+
+# Configuration
+#pwd
+# /var/www/html/lycheeegypt.com
+REPO_PATH="/var/www/html/lycheeegypt.com/public_html" 
```
**nadermohamed1998:** Is this the correct path for the staging project!
<sub>https://github.com/mitchdesigns-com/lychee/pull/157#discussion_r2994492987</sub>
