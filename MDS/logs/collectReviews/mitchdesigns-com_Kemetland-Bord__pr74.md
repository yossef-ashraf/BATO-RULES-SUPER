# mitchdesigns-com/Kemetland-Bord #74 — Feature/display location names

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Kemetland-Bord/pull/74
- **اتعمل:** 2026-01-28T18:06:12Z · **آخر تحديث:** 2026-02-03T13:25:44Z
- **الكومنتات:** 2 ملخّص مراجعة، 8 على الكود، 0 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-02-02T12:54:29Z

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-02-03T11:26:02Z

## كومنتات على الكود

### `app/Filament/Resources/DisplayCities/Pages/ListDisplayCities.php`:1 — nadermohamed1998 · 2026-02-02T12:49:36Z
**nadermohamed1998:** Enhance the Button label
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/74#discussion_r2754177637</sub>

### `app/Filament/Resources/DisplayStates/Pages/ListDisplayStates.php`:1 — nadermohamed1998 · 2026-02-02T12:49:46Z
**nadermohamed1998:** Enhance the Button label
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/74#discussion_r2754178292</sub>

### `app/Models/DisplayCityRelation.php`:1 — nadermohamed1998 · 2026-02-02T12:53:50Z
**nadermohamed1998:** No need for this model, better to delete it
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/74#discussion_r2754194202</sub>

### `app/Models/DisplayStateRelation.php`:1 — nadermohamed1998 · 2026-02-02T12:53:53Z
**nadermohamed1998:** No need for this model, better to delete it
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/74#discussion_r2754194479</sub>

### `app/Filament/Resources/DisplayCities/Pages/EditDisplayCity.php`:16 — nadermohamed1998 · 2026-02-03T11:24:51Z
```diff
@@ -0,0 +1,20 @@
+<?php
+
+namespace App\Filament\Resources\DisplayCities\Pages;
+
+use App\Filament\Resources\DisplayCities\DisplayCityResource;
+use Filament\Actions;
+use Filament\Resources\Pages\EditRecord;
+
+class EditDisplayCity extends EditRecord
+{
+    protected static string $resource = DisplayCityResource::class;
+
+    protected function getHeaderActions(): array
+    {
+        return [
+            Actions\DeleteAction::make(),
```
**nadermohamed1998:** Remove the delete button, if any of them deleted after being used in the reservations this will cause major issues
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/74#discussion_r2758593828</sub>

### `app/Filament/Resources/DisplayStates/Pages/EditDisplayState.php`:16 — nadermohamed1998 · 2026-02-03T11:25:24Z
```diff
@@ -0,0 +1,20 @@
+<?php
+
+namespace App\Filament\Resources\DisplayStates\Pages;
+
+use App\Filament\Resources\DisplayStates\DisplayStateResource;
+use Filament\Actions;
+use Filament\Resources\Pages\EditRecord;
+
+class EditDisplayState extends EditRecord
+{
+    protected static string $resource = DisplayStateResource::class;
+
+    protected function getHeaderActions(): array
+    {
+        return [
+            Actions\DeleteAction::make(),
```
**nadermohamed1998:** Remove the delete button, if any of them deleted after being used in the reservations this will cause major issues
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/74#discussion_r2758595767</sub>

### `app/Filament/Resources/DisplayCities/Pages/EditDisplayCity.php`:16 — yossef-ashraf-MD · 2026-02-03T11:31:27Z
```diff
@@ -0,0 +1,20 @@
+<?php
+
+namespace App\Filament\Resources\DisplayCities\Pages;
+
+use App\Filament\Resources\DisplayCities\DisplayCityResource;
+use Filament\Actions;
+use Filament\Resources\Pages\EditRecord;
+
+class EditDisplayCity extends EditRecord
+{
+    protected static string $resource = DisplayCityResource::class;
+
+    protected function getHeaderActions(): array
+    {
+        return [
+            Actions\DeleteAction::make(),
```
**yossef-ashraf-MD:** What is the relationship between the display name and the reservations? It’s just a name, nothing more. It will show the city name that comes from Hostaway.
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/74#discussion_r2758620076</sub>

### `app/Filament/Resources/DisplayStates/Pages/EditDisplayState.php`:16 — yossef-ashraf-MD · 2026-02-03T11:31:28Z
```diff
@@ -0,0 +1,20 @@
+<?php
+
+namespace App\Filament\Resources\DisplayStates\Pages;
+
+use App\Filament\Resources\DisplayStates\DisplayStateResource;
+use Filament\Actions;
+use Filament\Resources\Pages\EditRecord;
+
+class EditDisplayState extends EditRecord
+{
+    protected static string $resource = DisplayStateResource::class;
+
+    protected function getHeaderActions(): array
+    {
+        return [
+            Actions\DeleteAction::make(),
```
**yossef-ashraf-MD:** What is the relationship between the display name and the reservations? It’s just a name, nothing more. It will show the city name that comes from Hostaway.
<sub>https://github.com/mitchdesigns-com/Kemetland-Bord/pull/74#discussion_r2758620132</sub>
