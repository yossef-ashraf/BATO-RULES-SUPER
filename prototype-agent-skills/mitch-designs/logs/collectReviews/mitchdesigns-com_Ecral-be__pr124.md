# mitchdesigns-com/Ecral-be #124 — fix(BaseRepository): prevent deletion of models with relations

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/124
- **اتعمل:** 2025-08-13T14:00:55Z · **آخر تحديث:** 2025-08-14T08:08:58Z
- **الكومنتات:** 1 ملخّص مراجعة، 1 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998

---

## ملخّصات المراجعات

### nadermohamed1998 — `APPROVED` · 2025-08-14T08:08:43Z

## كومنتات على الكود

### `app/Http/Abstract/BaseRepository.php`:104 — nadermohamed1998 · 2025-08-13T14:10:50Z
```diff
@@ -90,18 +94,48 @@ public function update($id, array $data)
 
     public function delete($id)
     {
-        $record = $this->Model->find($id);
+            $record = $this->Model->find($id);
+            if (!$record) {
+                return null;
+            }
+            $relations = $this->getModelRelations($this->Model); 
+            foreach ($relations as $relation) {
+                if ($record->$relation()->exists() && $relation != 'translations') {
+                    throw new \Exception(__('lang.relation_error')." {$relation}");
```
**nadermohamed1998:** What will happen when the Exception will be thrown? not all the APIs is in try{}catch{} scope!
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/124#discussion_r2273602984</sub>
