# mitchdesigns-com/Exception-be #72 — feat(wp-mobile): add product reviews and wishlist APIs

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Exception-be/pull/72
- **اتعمل:** 2026-05-10T08:08:50Z · **آخر تحديث:** 2026-05-10T19:02:37Z
- **الكومنتات:** 1 ملخّص مراجعة، 2 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-05-10T09:38:10Z

## كومنتات على الكود

### `app/Models/Wishlist.php`:1 — nadermohamed1998 · 2026-05-10T08:47:22Z
**nadermohamed1998:** No need to this model, use the relation
<sub>https://github.com/mitchdesigns-com/Exception-be/pull/72#discussion_r3214588262</sub>

### `app/Http/Resources/WpMobile/Wishlist/WishlistProductResource.php`:32 — nadermohamed1998 · 2026-05-10T09:37:38Z
```diff
@@ -0,0 +1,41 @@
+<?php
+
+namespace Modules\Exception\Http\Resources\WpMobile\Wishlist;
+
+use Illuminate\Http\Resources\Json\JsonResource;
+
+class WishlistProductResource extends JsonResource
+{
+    public function toArray($request = null): array
+    {
+        $nameAr = '';
+        if (method_exists($this->resource, 'getTranslation')) {
+            $nameAr = $this->resource->getTranslation('name', 'ar') ?? '';
+        }
+        $averageRating = 0;
+        $reviews = $this->resource->reviews()->where('is_approved', true)->get();
+        if ($reviews->isNotEmpty()) {
+            $averageRating = round($reviews->avg('rating'), 1);
+        }
+
+        return [
+            'id' => (string) $this->resource->id,
+            'liked' => true,
+            'rating' => (string) $averageRating,
+            'slug' => $this->resource->slug,
+            'name_en' => $this->resource->name,
+            'name_ar' => $nameAr,
+            'subtitle_en' => '',
+            'subtitle_ar' => '',
+            'widget_note_text_en' => '',
+            'widget_note_text_ar' => '',
+            'image' => $this->resource->image ?? null,
```
**nadermohamed1998:** Make sure this returns the exact same value as the old API
<sub>https://github.com/mitchdesigns-com/Exception-be/pull/72#discussion_r3214646608</sub>
