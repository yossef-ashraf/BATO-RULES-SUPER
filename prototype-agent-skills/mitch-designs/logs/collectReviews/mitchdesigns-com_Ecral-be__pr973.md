# mitchdesigns-com/Ecral-be #973 — Add support for similar images in vehicle classes

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/973
- **اتعمل:** 2026-03-04T11:59:39Z · **آخر تحديث:** 2026-03-12T13:31:49Z
- **الكومنتات:** 1 ملخّص مراجعة، 9 على الكود، 4 في المحادثة
- **المراجعين:** nadermohamed1998, qodo-code-review[bot], yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-03-11T08:38:56Z

## كومنتات على الكود

### `Modules/Vehicles/app/Http/Resources/LimousineClass/Site/AvailableLimousineClassResource.php`:110 — qodo-code-review[bot] · 2026-03-04T12:05:59Z
```diff
@@ -92,4 +93,20 @@ private function getPricingWithCalculations($request): float
 
         return round($basePrice, 2);
     }
+
+    protected function getDisplayImages()
+    {
+        $similarImages = $this->getSimilarImagesWithUrls();
+
+        if ($similarImages->isNotEmpty()) {
+            return $similarImages;
+        }
+
+        return $this->vehicles()
+            ->with('media')
+            ->get()
+            ->flatMap(function($vehicle) {
+                return $vehicle->media->map(fn($media) => $this->getImageData($media->id));
+            });
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2025/12/v2-action-required.svg" height="20" alt="Action required">

1\. Limousine display falls back vehicles <code>📎 Requirement gap</code> <code>✓ Correctness</code>

<pre>
The limousine &#x27;Similar&#x27; image gallery still falls back to assigned vehicle media when
<b><i>similar_images</i></b> is empty, so the &#x27;or Similar&#x27; flow can show vehicle images. This violates the
requirement to ignore vehicle images and rely on class-level similar images after implementation.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
## Issue description
The 'or Similar' image selection for limousine classes still falls back to assigned vehicle images when `similar_images` is empty, violating the requirement to ignore vehicle images.

## Issue Context
`getDisplayImages()` currently returns vehicle media when `getSimilarImagesWithUrls()` returns an empty collection.

## Fix Focus Areas
- Modules/Vehicles/app/Http/Resources/LimousineClass/Site/AvailableLimousineClassResource.php[97-112]
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/973#discussion_r2883438042</sub>

### `Modules/Vehicles/app/Http/Services/RentalClass/Admin/RentalClassService.php`:83 — qodo-code-review[bot] · 2026-03-04T12:05:59Z
```diff
@@ -67,13 +72,33 @@ public function findById($id)
     public function create($request)
     {
         try {
-            $rentalClass = $this->rentalClassRepository->create($request);
+            DB::beginTransaction();
+
+            $data = $request->except('similar_images');
+            $rentalClass = $this->rentalClassRepository->create($data);
+
+            if ($request->hasFile('similar_images')) {
+                $order = 0;
+                foreach ($request->file('similar_images') as $image) {
+                    $mediaId = $this->uploadFile($image, 'classes/similar/rental');
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2025/12/v2-action-required.svg" height="20" alt="Action required">

2\. Rentalservice input mismatch <code>🐞 Bug</code> <code>✓ Correctness</code>

<pre>
Admin RentalClassController passes a validated array into RentalClassService, but the service treats
it as a Request and calls -&gt;except()/-&gt;hasFile(), which will crash at runtime and break rental class
create/update.
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
### Issue description
Admin `RentalClassController` passes `$request->validated()` (array) into `RentalClassService::create/update`, but the service calls Request-only APIs (`except`, `hasFile`, `file`) on it, which will crash.

### Issue Context
`BaseRepository::create/update` APIs require `array $data`, and the controller already follows this pattern.

### Fix Focus Areas
- Modules/Vehicles/app/Http/Services/RentalClass/Admin/RentalClassService.php[72-137]
- Modules/Vehicles/app/Http/Controllers/Admin/RentalClassController.php[45-65]
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/973#discussion_r2883438047</sub>

### `Modules/Vehicles/app/Http/Services/LimousineClass/Admin/LimousineClassService.php`:96 — qodo-code-review[bot] · 2026-03-04T12:05:59Z
```diff
@@ -72,13 +77,35 @@ public function findById(int $id)
     public function create(array $data)
     {
         try {
+            DB::beginTransaction();
+
+            $similarImages = $data['similar_images'] ?? null;
+            unset($data['similar_images']);
+
             $limousineClass = $this->limousineClassRepository->create($data);
+
+            if (!empty($similarImages)) {
+                $order = 0;
+                foreach ($similarImages as $image) {
+                    $mediaId = $this->uploadFile($image, 'classes/similar/limousine');
+                    ClassSimilarImage::create([
+                        'class_type' => LimousineClass::class,
+                        'class_id' => $limousineClass->id,
+                        'media_id' => $mediaId,
+                        'order' => $order++,
+                    ]);
```
**qodo-code-review[bot]:** <img src="https://www.qodo.ai/wp-content/uploads/2025/12/v2-action-required.svg" height="20" alt="Action required">

3\. Wrong media_id stored <code>🐞 Bug</code> <code>✓ Correctness</code>

<pre>
Similar images are uploaded via UploadFileTrait::uploadFile() which returns a filename string, but
that value is written into class_similar_images.media_id which is a foreign key to media.id
(integer). This will cause FK/type errors on insert and later crashes when image data is resolved
via Media::find().
</pre>


<details>
<summary><strong>Agent Prompt</strong></summary>

```
### Issue description
`class_similar_images.media_id` is a FK to `media.id` (integer), but the code stores a filename string returned by `uploadFile()`. This will fail FK/type constraints and break `getImageData()`.

### Issue Context
The system already has a Media module that persists uploaded files into the `media` table with a numeric id.

### Fix Focus Areas
- Modules/Vehicles/app/Http/Services/RentalClass/Admin/RentalClassService.php[72-137]
- Modules/Vehicles/app/Http/Services/LimousineClass/Admin/LimousineClassService.php[77-157]
- app/Http/Traits/UploadFileTrait.php[26-36]
- database/migrations/2026_03_04_124638_create_class_similar_images_table.php[11-16]
- Modules/Media/app/Http/Services/Admin/MediaService.php[59-102]
```

<code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
</details>
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/973#discussion_r2883438053</sub>

### `Modules/Vehicles/app/Http/Requests/LimousineClass/Admin/LimousineClassCreateRequest.php`:30 — nadermohamed1998 · 2026-03-11T08:35:55Z
```diff
@@ -25,7 +25,9 @@ public function rules(): array
             ],
             'translations.description' => 'required|string',
             'image_id' => 'required|numeric|exists:media,id',
-            'vehicle_type_id' => 'required|numeric|exists:vehicle_types,id'
+            'vehicle_type_id' => 'required|numeric|exists:vehicle_types,id',
+            'similar_images' => 'nullable|array',
+            'similar_images.*' => 'image|mimes:jpeg,png,jpg,webp|max:5120',
```
**nadermohamed1998:** It should accept media IDs instead of the full object of the files
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/973#discussion_r2916748043</sub>

### `Modules/Vehicles/app/Http/Requests/LimousineClass/Admin/LimousineClassUpdateRequest.php`:63 — nadermohamed1998 · 2026-03-11T08:35:59Z
```diff
@@ -58,6 +58,9 @@ function ($attribute, $value, $fail) {
 
             'amenities_ids' => 'nullable|array',
             'amenities_ids.*' => 'required|exists:amenities,id',
+
+            'similar_images' => 'nullable|array',
+            'similar_images.*' => 'image|mimes:jpeg,png,jpg,webp|max:5120',
```
**nadermohamed1998:** It should accept media IDs instead of the full object of the files
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/973#discussion_r2916748409</sub>

### `Modules/Vehicles/app/Http/Requests/RentalClass/Admin/RentalClassCreateRequest.php`:39 — nadermohamed1998 · 2026-03-11T08:36:04Z
```diff
@@ -35,6 +35,8 @@ public function rules(): array
                     ->where(fn($q) => $q->where('language_id', session('language_id'))),
             ],
             'translations.description' => 'required|string',
+            'similar_images' => 'nullable|array',
+            'similar_images.*' => 'image|mimes:jpeg,png,jpg,webp|max:5120',
```
**nadermohamed1998:** It should accept media IDs instead of the full object of the files
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/973#discussion_r2916748856</sub>

### `Modules/Vehicles/app/Http/Requests/RentalClass/Admin/RentalClassUpdateRequest.php`:77 — nadermohamed1998 · 2026-03-11T08:36:08Z
```diff
@@ -72,6 +72,9 @@ function ($attribute, $value, $fail) {
 
             'amenities_ids' => 'nullable|array',
             'amenities_ids.*' => 'required|exists:amenities,id',
+
+            'similar_images' => 'nullable|array',
+            'similar_images.*' => 'image|mimes:jpeg,png,jpg,webp|max:5120',
```
**nadermohamed1998:** It should accept media IDs instead of the full object of the files
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/973#discussion_r2916749270</sub>

### `Modules/Vehicles/app/Http/Resources/LimousineClass/Admin/LimousineClassResource.php`:30 — nadermohamed1998 · 2026-03-11T08:36:51Z
```diff
@@ -26,7 +26,8 @@ public function toArray($request)
             'vehicle_type' => VehicleTypeResource::make($this->vehicleType),
             'vehicles' => VehicleResource::collection($this->vehicles),
             'prices' => LimousinePriceResource::collection($this->limousinePrice),
-            'amenities' => AmenityResource::collection($this->amenities)
+            'amenities' => AmenityResource::collection($this->amenities),
+            'similar_images' => $this->getSimilarImagesWithUrls(),
```
**nadermohamed1998:** Handle this function with the new implementation, after accepting media IDs in the requests
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/973#discussion_r2916752990</sub>

### `Modules/Vehicles/app/Models/ClassSimilarImage.php`:1 — nadermohamed1998 · 2026-03-11T08:38:34Z
**nadermohamed1998:** No need for this model
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/973#discussion_r2916762062</sub>

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-03-04T11:59:55Z
<pre>ⓘ You are approaching your monthly quota for Qodo. <a href="https://www.qodo.ai/pricing">Upgrade your plan</a></pre>

<h3>Review Summary by Qodo</h3>

Add similar images support for vehicle classes with polymorphic relationships

<code>✨ Enhancement</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>Walkthroughs</h3>

<details open>
<summary>Description</summary>

<br/>

<pre>
• Add similar images support for rental and limousine vehicle classes
• Implement polymorphic relationship via ClassSimilarImage model
• Add image upload and validation in request classes
• Expose similar images in admin and site API resources
• Implement fallback logic to display vehicle media when similar images unavailable
</pre>
</details>

<details>
<summary>Diagram</summary>

<br/>

>
```mermaid
flowchart LR
  A["RentalClass/LimousineClass"] -->|morphMany| B["ClassSimilarImage"]
  B -->|belongsTo| C["Media"]
  D["Request Classes"] -->|validate| E["similar_images files"]
  E -->|upload via Service| F["UploadFileTrait"]
  F -->|create| B
  G["Admin Resources"] -->|expose| H["getSimilarImagesWithUrls"]
  I["Site Resources"] -->|fallback via| J["getDisplayImages"]
  J -->|returns similar or| K["vehicle media"]
```



</details>




<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<h3>File Changes</h3>

<details>
<summary>1. Modules/Vehicles/app/Models/ClassSimilarImage.php
 <code>✨ Enhancement</code> <code> +32/-0 </code>  </summary>  

<br/>

>Create polymorphic model for class similar images
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/973/files#diff-0c60fad39f3fac4a811858cb87a72afa558b54829ad30fd8c5213163ee425053'> Modules/Vehicles/app/Models/ClassSimilarImage.php
 </a>
<hr/>

</details>

<details>
<summary>2. Modules/Vehicles/app/Models/RentalClass.php
 <code>✨ Enhancement</code> <code> +17/-1 </code>  </summary>  

<br/>

>Add similar images relationship and retrieval method
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/973/files#diff-d239dc1f976852fb23cd3e4965a20d92ad2e099bfd2d589362dc1ff7fd5f70f9'> Modules/Vehicles/app/Models/RentalClass.php
 </a>
<hr/>

</details>

<details>
<summary>3. Modules/Vehicles/app/Models/LimousineClass.php
 <code>✨ Enhancement</code> <code> +17/-1 </code>  </summary>  

<br/>

>Add similar images relationship and retrieval method
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/973/files#diff-9e30568135beae9d6ba4225010cb2780c3f6a10ff24fb9ffef5658697193de22'> Modules/Vehicles/app/Models/LimousineClass.php
 </a>
<hr/>

</details>

<details><summary><ins><strong>View more (11)</strong></ins></summary><br/>
<details>
<summary>4. database/migrations/2026_03_04_124638_create_class_similar_images_table.php
 <code> Database migration </code> <code> +24/-0 </code>  </summary>  

<br/>

>Create class_similar_images table with polymorphic keys
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/973/files#diff-422b0e5b307500861445a407a5d2fb43dd90e43c668b9d08f7c73073f802d0e9'> database/migrations/2026_03_04_124638_create_class_similar_images_table.php
 </a>
<hr/>

</details>

<details>
<summary>5. Modules/Vehicles/app/Http/Requests/RentalClass/Admin/RentalClassCreateRequest.php
 <code> Validation </code> <code> +2/-0 </code>  </summary>  

<br/>

>Add similar_images validation rules for creation
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/973/files#diff-87a9f5b4b742da24267ec22bd6a1437f9bb79b03395bdb1d649ba44bc654f5ac'> Modules/Vehicles/app/Http/Requests/RentalClass/Admin/RentalClassCreateRequest.php
 </a>
<hr/>

</details>

<details>
<summary>6. Modules/Vehicles/app/Http/Requests/RentalClass/Admin/RentalClassUpdateRequest.php
 <code> Validation </code> <code> +3/-0 </code>  </summary>  

<br/>

>Add similar_images validation rules for updates
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/973/files#diff-10df5cc450faf0dc655d9e6e7de40beb8c2983f1978c912872ee5fc4d5326794'> Modules/Vehicles/app/Http/Requests/RentalClass/Admin/RentalClassUpdateRequest.php
 </a>
<hr/>

</details>

<details>
<summary>7. Modules/Vehicles/app/Http/Requests/LimousineClass/Admin/LimousineClassCreateRequest.php
 <code> Validation </code> <code> +3/-1 </code>  </summary>  

<br/>

>Add similar_images validation rules for creation
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/973/files#diff-6203a119afef77480778448326adfb7efbfeb195ea954b9c28f85b1ca7319dcb'> Modules/Vehicles/app/Http/Requests/LimousineClass/Admin/LimousineClassCreateRequest.php
 </a>
<hr/>

</details>

<details>
<summary>8. Modules/Vehicles/app/Http/Requests/LimousineClass/Admin/LimousineClassUpdateRequest.php
 <code> Validation </code> <code> +3/-0 </code>  </summary>  

<br/>

>Add similar_images validation rules for updates
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/973/files#diff-7f32454348ba2814aef4b78e7fb25017173f78715d232335372432ec93b904c5'> Modules/Vehicles/app/Http/Requests/LimousineClass/Admin/LimousineClassUpdateRequest.php
 </a>
<hr/>

</details>

<details>
<summary>9. Modules/Vehicles/app/Http/Services/RentalClass/Admin/RentalClassService.php
 <code>✨ Enhancement</code> <code> +61/-2 </code>  </summary>  

<br/>

>Implement similar images upload and management logic
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/973/files#diff-b271dda3cd5267c5d94cc36f2003fa2164f88a85b31eb6ae556189b8d75d0517'> Modules/Vehicles/app/Http/Services/RentalClass/Admin/RentalClassService.php
 </a>
<hr/>

</details>

<details>
<summary>10. Modules/Vehicles/app/Http/Services/LimousineClass/Admin/LimousineClassService.php
 <code>✨ Enhancement</code> <code> +64/-0 </code>  </summary>  

<br/>

>Implement similar images upload and management logic
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/973/files#diff-e9c10eb7c77e9539c1ab0cceea029c7a32f57d0030798b7f017f6e09c4b237c4'> Modules/Vehicles/app/Http/Services/LimousineClass/Admin/LimousineClassService.php
 </a>
<hr/>

</details>

<details>
<summary>11. Modules/Vehicles/app/Http/Resources/RentalClass/Admin/RentalClassResource.php
 <code>✨ Enhancement</code> <code> +2/-1 </code>  </summary>  

<br/>

>Expose similar_images in admin resource response
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/973/files#diff-1ca753cc8cc2c0ac826970e233c173085af7e24ef2d667e2fa2a166190c0f921'> Modules/Vehicles/app/Http/Resources/RentalClass/Admin/RentalClassResource.php
 </a>
<hr/>

</details>

<details>
<summary>12. Modules/Vehicles/app/Http/Resources/RentalClass/Site/RentalClassResource.php
 <code>✨ Enhancement</code> <code> +17/-0 </code>  </summary>  

<br/>

>Add images field with fallback to vehicle media
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/973/files#diff-f680e447ed9f5b76f9200c149427325f756ff831380de2da06e6a420aa29dfab'> Modules/Vehicles/app/Http/Resources/RentalClass/Site/RentalClassResource.php
 </a>
<hr/>

</details>

<details>
<summary>13. Modules/Vehicles/app/Http/Resources/LimousineClass/Admin/LimousineClassResource.php
 <code>✨ Enhancement</code> <code> +2/-1 </code>  </summary>  

<br/>

>Expose similar_images in admin resource response
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/973/files#diff-b1deb07a3487a144fc8d8952c0937528ab9a0b84e1b281805ee292662a6d5678'> Modules/Vehicles/app/Http/Resources/LimousineClass/Admin/LimousineClassResource.php
 </a>
<hr/>

</details>

<details>
<summary>14. Modules/Vehicles/app/Http/Resources/LimousineClass/Site/AvailableLimousineClassResource.php
 <code>✨ Enhancement</code> <code> +17/-0 </code>  </summary>  

<br/>

>Add images field with fallback to vehicle media
>
><a href='https://github.com/mitchdesigns-com/Ecral-be/pull/973/files#diff-508702444b7dc6d4480c8850a9cb14ce4e84de8aa920d915507822ca39f2c6a8'> Modules/Vehicles/app/Http/Resources/LimousineClass/Site/AvailableLimousineClassResource.php
 </a>
<hr/>

</details>

</details>
<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### qodo-code-review[bot] · 2026-03-04T11:59:56Z
<h3>Code Review by Qodo</h3>

<code>🐞 Bugs (4)</code>  <code>📘 Rule violations (0)</code>  <code>📎 Requirement gaps (1)</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/action-required.png" height="20" alt="Action required">

<details>
<summary>  1.  Limousine display falls back vehicles <code>📎 Requirement gap</code> <code>✓ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>The limousine &#x27;Similar&#x27; image gallery still falls back to assigned vehicle media when
><b><i>similar_images</i></b> is empty, so the &#x27;or Similar&#x27; flow can show vehicle images. This violates the
>requirement to ignore vehicle images and rely on class-level similar images after implementation.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Vehicles/app/Http/Resources/LimousineClass/Site/AvailableLimousineClassResource.php[R97-110]](https://github.com/mitchdesigns-com/Ecral-be/pull/973/files#diff-508702444b7dc6d4480c8850a9cb14ce4e84de8aa920d915507822ca39f2c6a8R97-R110)</code>
>
>```diff
>+    protected function getDisplayImages()
>+    {
>+        $similarImages = $this->getSimilarImagesWithUrls();
>+
>+        if ($similarImages->isNotEmpty()) {
>+            return $similarImages;
>+        }
>+
>+        return $this->vehicles()
>+            ->with('media')
>+            ->get()
>+            ->flatMap(function($vehicle) {
>+                return $vehicle->media->map(fn($media) => $this->getImageData($media->id));
>+            });
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>Compliance requires &#x27;or Similar&#x27; to use class-level similar images and not use assigned vehicle
>images. The added <b><i>getDisplayImages()</i></b> method returns <b><i>$this-&gt;vehicles()-&gt;with(&#x27;media&#x27;)...</i></b> when
>class similar images are empty.
></pre>
>
> <code>[Frontend: Use class-level &#x27;Similar Images&#x27; when user clicks &#x27;or Similar&#x27;](https://github.com/mitchdesigns-com/Ecral-be/issues/957)</code>
> <code>[Frontend: Ignore assigned vehicle images for &#x27;Similar&#x27; display after feature implementation](https://github.com/mitchdesigns-com/Ecral-be/issues/957)</code>
> <code>[Modules/Vehicles/app/Http/Resources/LimousineClass/Site/AvailableLimousineClassResource.php[97-111]](https://github.com/mitchdesigns-com/Ecral-be/blob/935792e6ab8fbc178e3bbca1f93f1c08b020fef4/Modules/Vehicles/app/Http/Resources/LimousineClass/Site/AvailableLimousineClassResource.php/#L97-L111)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>## Issue description
>The &#x27;or Similar&#x27; image selection for limousine classes still falls back to assigned vehicle images when `similar_images` is empty, violating the requirement to ignore vehicle images.
>
>## Issue Context
>`getDisplayImages()` currently returns vehicle media when `getSimilarImagesWithUrls()` returns an empty collection.
>
>## Fix Focus Areas
>- Modules/Vehicles/app/Http/Resources/LimousineClass/Site/AvailableLimousineClassResource.php[97-112]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  2.  RentalService input mismatch <code>🐞 Bug</code> <code>✓ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>Admin RentalClassController passes a validated array into RentalClassService, but the service treats
>it as a Request and calls -&gt;except()/-&gt;hasFile(), which will crash at runtime and break rental class
>create/update.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Vehicles/app/Http/Services/RentalClass/Admin/RentalClassService.php[R72-83]](https://github.com/mitchdesigns-com/Ecral-be/pull/973/files#diff-b271dda3cd5267c5d94cc36f2003fa2164f88a85b31eb6ae556189b8d75d0517R72-R83)</code>
>
>```diff
>     public function create($request)
>     {
>         try {
>-            $rentalClass = $this->rentalClassRepository->create($request);
>+            DB::beginTransaction();
>+
>+            $data = $request->except('similar_images');
>+            $rentalClass = $this->rentalClassRepository->create($data);
>+
>+            if ($request->hasFile('similar_images')) {
>+                $order = 0;
>+                foreach ($request->file('similar_images') as $image) {
>+                    $mediaId = $this->uploadFile($image, 'classes/similar/rental');
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>The controller passes an array ($request-&gt;validated()), while the service calls Request-only methods
>on that parameter. BaseRepository create/update APIs also expect arrays, reinforcing that the
>service should accept arrays.
></pre>
>
> <code>[Modules/Vehicles/app/Http/Controllers/Admin/RentalClassController.php[45-59]](https://github.com/mitchdesigns-com/Ecral-be/blob/935792e6ab8fbc178e3bbca1f93f1c08b020fef4/Modules/Vehicles/app/Http/Controllers/Admin/RentalClassController.php/#L45-L59)</code>
> <code>[Modules/Vehicles/app/Http/Services/RentalClass/Admin/RentalClassService.php[72-83]](https://github.com/mitchdesigns-com/Ecral-be/blob/935792e6ab8fbc178e3bbca1f93f1c08b020fef4/Modules/Vehicles/app/Http/Services/RentalClass/Admin/RentalClassService.php/#L72-L83)</code>
> <code>[app/Http/Abstract/BaseRepository.php[39-67]](https://github.com/mitchdesigns-com/Ecral-be/blob/935792e6ab8fbc178e3bbca1f93f1c08b020fef4/app/Http/Abstract/BaseRepository.php/#L39-L67)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>Admin `RentalClassController` passes `$request-&gt;validated()` (array) into `RentalClassService::create/update`, but the service calls Request-only APIs (`except`, `hasFile`, `file`) on it, which will crash.
>
>### Issue Context
>`BaseRepository::create/update` APIs require `array $data`, and the controller already follows this pattern.
>
>### Fix Focus Areas
>- Modules/Vehicles/app/Http/Services/RentalClass/Admin/RentalClassService.php[72-137]
>- Modules/Vehicles/app/Http/Controllers/Admin/RentalClassController.php[45-65]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  3.  Wrong media_id stored <code>🐞 Bug</code> <code>✓ Correctness</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>Similar images are uploaded via UploadFileTrait::uploadFile() which returns a filename string, but
>that value is written into class_similar_images.media_id which is a foreign key to media.id
>(integer). This will cause FK/type errors on insert and later crashes when image data is resolved
>via Media::find().
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Vehicles/app/Http/Services/LimousineClass/Admin/LimousineClassService.php[R87-96]](https://github.com/mitchdesigns-com/Ecral-be/pull/973/files#diff-e9c10eb7c77e9539c1ab0cceea029c7a32f57d0030798b7f017f6e09c4b237c4R87-R96)</code>
>
>```diff
>+            if (!empty($similarImages)) {
>+                $order = 0;
>+                foreach ($similarImages as $image) {
>+                    $mediaId = $this->uploadFile($image, 'classes/similar/limousine');
>+                    ClassSimilarImage::create([
>+                        'class_type' => LimousineClass::class,
>+                        'class_id' => $limousineClass->id,
>+                        'media_id' => $mediaId,
>+                        'order' => $order++,
>+                    ]);
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>The migration constrains class_similar_images.media_id to media.id. However, uploadFile() returns a
>string filename, and services store that string in media_id. getImageData() then calls
>Media::find($image) and dereferences $media-&gt;path, which will fail when $image is a filename (no
>Media row).
></pre>
>
> <code>[database/migrations/2026_03_04_124638_create_class_similar_images_table.php[11-16]](https://github.com/mitchdesigns-com/Ecral-be/blob/935792e6ab8fbc178e3bbca1f93f1c08b020fef4/database/migrations/2026_03_04_124638_create_class_similar_images_table.php/#L11-L16)</code>
> <code>[Modules/Media/database/migrations/2024_01_02_124448_create_media_table.php[14-18]](https://github.com/mitchdesigns-com/Ecral-be/blob/935792e6ab8fbc178e3bbca1f93f1c08b020fef4/Modules/Media/database/migrations/2024_01_02_124448_create_media_table.php/#L14-L18)</code>
> <code>[app/Http/Traits/UploadFileTrait.php[26-36]](https://github.com/mitchdesigns-com/Ecral-be/blob/935792e6ab8fbc178e3bbca1f93f1c08b020fef4/app/Http/Traits/UploadFileTrait.php/#L26-L36)</code>
> <code>[Modules/Vehicles/app/Http/Services/LimousineClass/Admin/LimousineClassService.php[87-96]](https://github.com/mitchdesigns-com/Ecral-be/blob/935792e6ab8fbc178e3bbca1f93f1c08b020fef4/Modules/Vehicles/app/Http/Services/LimousineClass/Admin/LimousineClassService.php/#L87-L96)</code>
> <code>[app/Http/Traits/UploadFileTrait.php[14-23]](https://github.com/mitchdesigns-com/Ecral-be/blob/935792e6ab8fbc178e3bbca1f93f1c08b020fef4/app/Http/Traits/UploadFileTrait.php/#L14-L23)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>`class_similar_images.media_id` is a FK to `media.id` (integer), but the code stores a filename string returned by `uploadFile()`. This will fail FK/type constraints and break `getImageData()`.
>
>### Issue Context
>The system already has a Media module that persists uploaded files into the `media` table with a numeric id.
>
>### Fix Focus Areas
>- Modules/Vehicles/app/Http/Services/RentalClass/Admin/RentalClassService.php[72-137]
>- Modules/Vehicles/app/Http/Services/LimousineClass/Admin/LimousineClassService.php[77-157]
>- app/Http/Traits/UploadFileTrait.php[26-36]
>- database/migrations/2026_03_04_124638_create_class_similar_images_table.php[11-16]
>- Modules/Media/app/Http/Services/Admin/MediaService.php[59-102]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<br/>

<img src="https://www.qodo.ai/wp-content/uploads/2026/01/review-recommended.png" height="20" alt="Remediation recommended">

<details>
<summary>  4.  Extra queries &amp; wrong types <code>🐞 Bug</code> <code>➹ Performance</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>AvailableLimousineClassResource::getDisplayImages() issues per-class DB queries for vehicles/media
>even though the repository already eager-loads vehicles.media, and it returns all vehicle
>attachments (no pivot.type=&#x27;image&#x27; filter). This can hurt performance and return non-image files as
>&quot;images&quot;.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Vehicles/app/Http/Resources/LimousineClass/Site/AvailableLimousineClassResource.php[R97-110]](https://github.com/mitchdesigns-com/Ecral-be/pull/973/files#diff-508702444b7dc6d4480c8850a9cb14ce4e84de8aa920d915507822ca39f2c6a8R97-R110)</code>
>
>```diff
>+    protected function getDisplayImages()
>+    {
>+        $similarImages = $this->getSimilarImagesWithUrls();
>+
>+        if ($similarImages->isNotEmpty()) {
>+            return $similarImages;
>+        }
>+
>+        return $this->vehicles()
>+            ->with('media')
>+            ->get()
>+            ->flatMap(function($vehicle) {
>+                return $vehicle->media->map(fn($media) => $this->getImageData($media->id));
>+            });
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>The available-classes query already eager-loads vehicles.media, but the resource ignores the loaded
>relation and calls $this-&gt;vehicles()-&gt;with(&#x27;media&#x27;)-&gt;get() again (per class). Also, VehicleResource
>explicitly filters pivot.type=&#x27;image&#x27;, while getDisplayImages does not, so non-image attachments can
>leak into the images array.
></pre>
>
> <code>[Modules/Vehicles/app/Http/Resources/LimousineClass/Site/AvailableLimousineClassResource.php[97-110]](https://github.com/mitchdesigns-com/Ecral-be/blob/935792e6ab8fbc178e3bbca1f93f1c08b020fef4/Modules/Vehicles/app/Http/Resources/LimousineClass/Site/AvailableLimousineClassResource.php/#L97-L110)</code>
> <code>[Modules/Vehicles/app/Http/Repositories/LimousineClassRepository.php[17-21]](https://github.com/mitchdesigns-com/Ecral-be/blob/935792e6ab8fbc178e3bbca1f93f1c08b020fef4/Modules/Vehicles/app/Http/Repositories/LimousineClassRepository.php/#L17-L21)</code>
> <code>[Modules/Vehicles/app/Http/Resources/Vehicle/Site/VehicleResource.php[20-24]](https://github.com/mitchdesigns-com/Ecral-be/blob/935792e6ab8fbc178e3bbca1f93f1c08b020fef4/Modules/Vehicles/app/Http/Resources/Vehicle/Site/VehicleResource.php/#L20-L24)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>`getDisplayImages()` does redundant DB work and may return non-image attachments.
>
>### Issue Context
>Available classes repositories already eager-load `vehicles.media`; resources should reuse loaded data.
>
>### Fix Focus Areas
>- Modules/Vehicles/app/Http/Resources/LimousineClass/Site/AvailableLimousineClassResource.php[97-111]
>- Modules/Vehicles/app/Http/Repositories/LimousineClassRepository.php[17-21]
>- Modules/Vehicles/app/Http/Resources/Vehicle/Site/VehicleResource.php[15-25]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<details>
<summary>  5.  Eager-load wasted (N+1) <code>🐞 Bug</code> <code>➹ Performance</code></summary>

<br/>

> <details open>
><summary>Description</summary>
><br/>
>
><pre>
>getSimilarImagesWithUrls() eager-loads the media relation but then calls getImageData(media_id),
>which performs Media::find() per item, defeating eager-loading and adding extra queries.
></pre>
></details>

> <details open>
><summary>Code</summary>
><br/>
>
><code>[Modules/Vehicles/app/Models/LimousineClass.php[R86-92]](https://github.com/mitchdesigns-com/Ecral-be/pull/973/files#diff-9e30568135beae9d6ba4225010cb2780c3f6a10ff24fb9ffef5658697193de22R86-R92)</code>
>
>```diff
>+    public function getSimilarImagesWithUrls()
>+    {
>+        return $this->similarImages()
>+            ->with('media')
>+            ->get()
>+            ->map(fn($item) => $this->getImageData($item->media_id));
>+    }
>```
></details>

> <details >
><summary>Evidence</summary>
><br/>
>
><pre>
>The method loads media with with(&#x27;media&#x27;), but getImageData() re-fetches the Media row by id each
>time, creating an N+1 query pattern for similar images.
></pre>
>
> <code>[Modules/Vehicles/app/Models/LimousineClass.php[86-92]](https://github.com/mitchdesigns-com/Ecral-be/blob/935792e6ab8fbc178e3bbca1f93f1c08b020fef4/Modules/Vehicles/app/Models/LimousineClass.php/#L86-L92)</code>
> <code>[app/Http/Traits/UploadFileTrait.php[14-17]](https://github.com/mitchdesigns-com/Ecral-be/blob/935792e6ab8fbc178e3bbca1f93f1c08b020fef4/app/Http/Traits/UploadFileTrait.php/#L14-L17)</code>
></details>

> <details>
><summary>Agent prompt</summary>
><br/>
>
>```
>The issue below was found during a code review. Follow the provided context and guidance below and implement a solution
>
>### Issue description
>`getSimilarImagesWithUrls()` eager-loads `media` but still triggers per-item Media lookups via `getImageData()`.
>
>### Issue Context
>`UploadFileTrait::getImageData()` always calls `Media::find()`, so passing IDs in a loop negates eager loading.
>
>### Fix Focus Areas
>- Modules/Vehicles/app/Models/LimousineClass.php[81-92]
>- Modules/Vehicles/app/Models/RentalClass.php[81-92]
>- app/Http/Traits/UploadFileTrait.php[14-24]
>```
> <code>ⓘ Copy this prompt and use it to remediate the issue with your preferred AI generation tools</code>
></details>

<hr/>
</details>


<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">
<pre>ⓘ The new review experience is currently in Beta. <a href="https://docs.qodo.ai/qodo-documentation/code-review">Learn more</a></pre>
<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">


<!-- https://github.com/mitchdesigns-com/Ecral-be/commit/935792e6ab8fbc178e3bbca1f93f1c08b020fef4 -->

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>

### yossef-ashraf-MD · 2026-03-04T12:02:52Z
@nadermohamed1998 

# Similar Images API - cURL Examples

## Rental Classes

### 1. Create Rental Class with Similar Images

```bash
curl -X POST "http://localhost/api/admin/rental-classes" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: multipart/form-data" \
  -F "vehicle_type_id=1" \
  -F "deposit_on_pickup=200" \
  -F "extra_driver_price=50" \
  -F "basic_insurance=100" \
  -F "full_coverage=150" \
  -F "image_id=1" \
  -F "translations[name]=Economy Class" \
  -F "translations[description]=Affordable and comfortable" \
  -F "similar_images[]=@/path/to/image1.jpg" \
  -F "similar_images[]=@/path/to/image2.jpg" \
  -F "similar_images[]=@/path/to/image3.jpg"
```

---

### 2. Update Rental Class - Add Similar Images

```bash
curl -X PUT "http://localhost/api/admin/rental-classes/1" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: multipart/form-data" \
  -F "_method=PUT" \
  -F "vehicle_type_id=1" \
  -F "image_id=1" \
  -F "vehicles[]=1" \
  -F "vehicles[]=2" \
  -F "similar_images[]=@/path/to/new-image1.jpg" \
  -F "similar_images[]=@/path/to/new-image2.jpg"
```

---

### 3. Get Rental Class (Admin)

```bash
curl -X GET "http://localhost/api/admin/rental-classes/1" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Accept: application/json"
```

**Response:**

```json
{
  "data": {
    "id": 1,
    "name": "Economy Class",
    "description": "Affordable and comfortable",
    "image": {
      "id": 1,
      "src": "http://localhost/storage/classes/main.jpg",
      "alt": "Economy Class",
      "caption": "",
      "title": "Economy Class"
    },
    "similar_images": [
      {
        "id": 15,
        "src": "http://localhost/storage/classes/similar/rental/image1.jpg",
        "alt": "Similar Image 1",
        "caption": "",
        "title": ""
      },
      {
        "id": 16,
        "src": "http://localhost/storage/classes/similar/rental/image2.jpg",
        "alt": "Similar Image 2",
        "caption": "",
        "title": ""
      }
    ],
    "vehicle_type": {...},
    "vehicles": [...],
    "amenities": [...]
  }
}
```

---

### 4. Get Rental Class (Site/Frontend)

```bash
curl -X GET "http://localhost/api/rental-classes/1" \
  -H "Accept: application/json" \
  -H "Accept-Language: en"
```

**Response:**

```json
{
  "data": {
    "id": 1,
    "name": "Economy Class",
    "description": "Affordable and comfortable",
    "main_image": {
      "id": 1,
      "src": "http://localhost/storage/classes/main.jpg",
      "alt": "Economy Class",
      "caption": "",
      "title": "Economy Class"
    },
    "images": [
      {
        "id": 15,
        "src": "http://localhost/storage/classes/similar/rental/image1.jpg",
        "alt": "Similar Image 1",
        "caption": "",
        "title": ""
      },
      {
        "id": 16,
        "src": "http://localhost/storage/classes/similar/rental/image2.jpg",
        "alt": "Similar Image 2",
        "caption": "",
        "title": ""
      }
    ],
    "class_vehicle_type": {...},
    "amenities": [...]
  }
}
```

---

### 5. Delete Similar Image from Rental Class

```bash
curl -X DELETE "http://localhost/api/admin/rental-classes/1/similar-images/15" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Accept: application/json"
```

**Response:**

```json
{
  "data": null,
  "error": false,
  "message": "Success"
}
```

---

## Limousine Classes

### 1. Create Limousine Class with Similar Images

```bash
curl -X POST "http://localhost/api/admin/limousine-classes" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: multipart/form-data" \
  -F "vehicle_type_id=2" \
  -F "image_id=5" \
  -F "translations[name]=Luxury Sedan" \
  -F "translations[description]=Premium comfort and style" \
  -F "similar_images[]=@/path/to/limo1.jpg" \
  -F "similar_images[]=@/path/to/limo2.jpg" \
  -F "similar_images[]=@/path/to/limo3.jpg"
```

---

### 2. Update Limousine Class - Add Similar Images

```bash
curl -X PUT "http://localhost/api/admin/limousine-classes/1" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: multipart/form-data" \
  -F "_method=PUT" \
  -F "vehicle_type_id=2" \
  -F "image_id=5" \
  -F "vehicles[]=10" \
  -F "vehicles[]=11" \
  -F "similar_images[]=@/path/to/new-limo1.jpg" \
  -F "similar_images[]=@/path/to/new-limo2.jpg"
```

---

### 3. Get Limousine Class (Admin)

```bash
curl -X GET "http://localhost/api/admin/limousine-classes/1" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Accept: application/json"
```

**Response:**

```json
{
  "data": {
    "id": 1,
    "name": "Luxury Sedan",
    "description": "Premium comfort and style",
    "image": {
      "id": 5,
      "src": "http://localhost/storage/classes/main-limo.jpg",
      "alt": "Luxury Sedan",
      "caption": "",
      "title": "Luxury Sedan"
    },
    "similar_images": [
      {
        "id": 30,
        "src": "http://localhost/storage/classes/similar/limousine/image1.jpg",
        "alt": "Similar Limo 1",
        "caption": "",
        "title": ""
      },
      {
        "id": 31,
        "src": "http://localhost/storage/classes/similar/limousine/image2.jpg",
        "alt": "Similar Limo 2",
        "caption": "",
        "title": ""
      }
    ],
    "vehicle_type": {...},
    "vehicles": [...],
    "prices": [...],
    "amenities": [...]
  }
}
```

---

### 4. Get Available Limousine Classes (Site/Frontend)

```bash
curl -X POST "http://localhost/api/limousine-classes/available" \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -d '{
    "pickup_date": "2026-03-10",
    "office_id": 1,
    "booking_type": "cairo_ride",
    "duration": "four-hours"
  }'
```

**Response:**

```json
{
  "data": [
    {
      "id": 1,
      "name": "Luxury Sedan",
      "description": "Premium comfort and style",
      "main_image": {
        "id": 5,
        "src": "http://localhost/storage/classes/main-limo.jpg",
        "alt": "Luxury Sedan",
        "caption": "",
        "title": "Luxury Sedan"
      },
      "images": [
        {
          "id": 30,
          "src": "http://localhost/storage/classes/similar/limousine/image1.jpg",
          "alt": "Similar Limo 1",
          "caption": "",
          "title": ""
        },
        {
          "id": 31,
          "src": "http://localhost/storage/classes/similar/limousine/image2.jpg",
          "alt": "Similar Limo 2",
          "caption": "",
          "title": ""
        }
      ],
      "price": 500.00,
      "class_vehicle_type": {...},
      "vehicles": [...],
      "amenities": [...],
      "is_selectable": true
    }
  ]
}
```

---

### 5. Delete Similar Image from Limousine Class

```bash
curl -X DELETE "http://localhost/api/admin/limousine-classes/1/similar-images/30" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Accept: application/json"
```

**Response:**

```json
{
  "data": null,
  "error": false,
  "message": "Success"
}
```

---

### yossef-ashraf-MD · 2026-03-12T12:28:22Z
@nadermohamed1998 All u need updated 


# Similar Images API - cURL Examples (Updated Implementation)

## NEW WORKFLOW: Upload Media First, Then Use IDs

### Step 1: Upload Images to Media Module

```bash
curl -X POST "http://localhost/api/admin/media" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: multipart/form-data" \
  -F "files[]=@/path/to/image1.jpg" \
  -F "files[]=@/path/to/image2.jpg" \
  -F "files[]=@/path/to/image3.jpg" \
  -F "folder=classes/similar" \
  -F "type=image"
```

**Response:**

```json
{
  "data": [
    {"id": 15, "path": "https://example.com/storage/classes/similar/uuid1.jpg"},
    {"id": 16, "path": "https://example.com/storage/classes/similar/uuid2.jpg"},
    {"id": 17, "path": "https://example.com/storage/classes/similar/uuid3.jpg"}
  ]
}
```

## Rental Classes

### 1. Create Rental Class with Similar Images (Using Media IDs)

```bash
curl -X POST "http://localhost/api/admin/rental-classes" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "vehicle_type_id": 1,
    "deposit_on_pickup": 200,
    "extra_driver_price": 50,
    "basic_insurance": 100,
    "full_coverage": 150,
    "image_id": 1,
    "similar_images": [15, 16, 17],
    "translations": {
      "name": "Economy Class",
      "description": "Affordable and comfortable"
    }
  }'
```

---

### 2. Update Rental Class - Add Similar Images (Using Media IDs)

```bash
curl -X PUT "http://localhost/api/admin/rental-classes/1" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "vehicle_type_id": 1,
    "image_id": 1,
    "vehicles": [1, 2],
    "similar_images": [15, 16, 18, 19]
  }'
```

---

### 3. Get Rental Class (Admin)

```bash
curl -X GET "http://localhost/api/admin/rental-classes/1" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Accept: application/json"
```

**Response:**

```json
{
  "data": {
    "id": 1,
    "name": "Economy Class",
    "description": "Affordable and comfortable",
    "image": {
      "id": 1,
      "src": "http://localhost/storage/classes/main.jpg",
      "alt": "Economy Class",
      "caption": "",
      "title": "Economy Class"
    },
    "similar_images": [
      {
        "id": 15,
        "src": "http://localhost/storage/classes/similar/uuid1.jpg",
        "alt": "Similar Image 1",
        "caption": "",
        "title": ""
      },
      {
        "id": 16,
        "src": "http://localhost/storage/classes/similar/uuid2.jpg",
        "alt": "Similar Image 2",
        "caption": "",
        "title": ""
      }
    ],
    "vehicle_type": {...},
    "vehicles": [...],
    "amenities": [...]
  }
}
```

---

### 4. Get Rental Class (Site/Frontend)

```bash
curl -X GET "http://localhost/api/rental-classes/1" \
  -H "Accept: application/json" \
  -H "Accept-Language: en"
```

**Response:**

```json
{
  "data": {
    "id": 1,
    "name": "Economy Class",
    "description": "Affordable and comfortable",
    "main_image": {
      "id": 1,
      "src": "http://localhost/storage/classes/main.jpg",
      "alt": "Economy Class",
      "caption": "",
      "title": "Economy Class"
    },
    "images": [
      {
        "id": 15,
        "src": "http://localhost/storage/classes/similar/uuid1.jpg",
        "alt": "Similar Image 1",
        "caption": "",
        "title": ""
      },
      {
        "id": 16,
        "src": "http://localhost/storage/classes/similar/uuid2.jpg",
        "alt": "Similar Image 2",
        "caption": "",
        "title": ""
      }
    ],
    "class_vehicle_type": {...},
    "amenities": [...]
  }
}
```

---

### 5. Delete Similar Image from Rental Class

```bash
curl -X DELETE "http://localhost/api/admin/rental-classes/1/similar-images/15" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Accept: application/json"
```

**Response:**

```json
{
  "data": null,
  "error": false,
  "message": "Success"
}
```

---

## Limousine Classes

### 1. Create Limousine Class with Similar Images (Using Media IDs)

```bash
curl -X POST "http://localhost/api/admin/limousine-classes" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "vehicle_type_id": 2,
    "image_id": 5,
    "similar_images": [20, 21, 22],
    "translations": {
      "name": "Luxury Sedan",
      "description": "Premium comfort and style"
    }
  }'
```

---

### 2. Update Limousine Class - Add Similar Images (Using Media IDs)

```bash
curl -X PUT "http://localhost/api/admin/limousine-classes/1" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "vehicle_type_id": 2,
    "image_id": 5,
    "vehicles": [10, 11],
    "similar_images": [20, 21, 23, 24]
  }'
```

---

### 3. Get Limousine Class (Admin)

```bash
curl -X GET "http://localhost/api/admin/limousine-classes/1" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Accept: application/json"
```

**Response:**

```json
{
  "data": {
    "id": 1,
    "name": "Luxury Sedan",
    "description": "Premium comfort and style",
    "image": {
      "id": 5,
      "src": "http://localhost/storage/classes/main-limo.jpg",
      "alt": "Luxury Sedan",
      "caption": "",
      "title": "Luxury Sedan"
    },
    "similar_images": [
      {
        "id": 30,
        "src": "http://localhost/storage/classes/similar/uuid4.jpg",
        "alt": "Similar Limo 1",
        "caption": "",
        "title": ""
      },
      {
        "id": 31,
        "src": "http://localhost/storage/classes/similar/uuid5.jpg",
        "alt": "Similar Limo 2",
        "caption": "",
        "title": ""
      }
    ],
    "vehicle_type": {...},
    "vehicles": [...],
    "prices": [...],
    "amenities": [...]
  }
}
```

---

### 4. Get Available Limousine Classes (Site/Frontend)

```bash
curl -X POST "http://localhost/api/limousine-classes/available" \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -d '{
    "pickup_date": "2026-03-10",
    "office_id": 1,
    "booking_type": "cairo_ride",
    "duration": "four-hours"
  }'
```

**Response:**

```json
{
  "data": [
    {
      "id": 1,
      "name": "Luxury Sedan",
      "description": "Premium comfort and style",
      "main_image": {
        "id": 5,
        "src": "http://localhost/storage/classes/main-limo.jpg",
        "alt": "Luxury Sedan",
        "caption": "",
        "title": "Luxury Sedan"
      },
      "images": [
        {
          "id": 30,
          "src": "http://localhost/storage/classes/similar/uuid4.jpg",
          "alt": "Similar Limo 1",
          "caption": "",
          "title": ""
        },
        {
          "id": 31,
          "src": "http://localhost/storage/classes/similar/uuid5.jpg",
          "alt": "Similar Limo 2",
          "caption": "",
          "title": ""
        }
      ],
      "price": 500.00,
      "class_vehicle_type": {...},
      "vehicles": [...],
      "amenities": [...],
      "is_selectable": true
    }
  ]
}
```

---

### 5. Delete Similar Image from Limousine Class

```bash
curl -X DELETE "http://localhost/api/admin/limousine-classes/1/similar-images/30" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Accept: application/json"
```

**Response:**

```json
{
  "data": null,
  "error": false,
  "message": "Success"
}
```

---

## ملاحظات مهمة:

### 1. NEW WORKFLOW - Two Step Process:

**Step 1:** Upload images to Media module first
**Step 2:** Use returned media IDs in class creation/update

### 2. Authentication

استبدل `YOUR_TOKEN` بالـ JWT token الخاص بك:

```bash
# Get token first
curl -X POST "http://localhost/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password"
  }'
```

---

### 3. Media Upload Requirements

- الصور يجب أن تكون: jpeg, png, jpg, gif, webp, svg
- الحد الأقصى: 10MB لكل صورة
- يمكن رفع صور متعددة في نفس الوقت
- استخدم `folder` parameter لتنظيم الصور

---

### 4. Similar Images Data Format

الآن `similar_images` هو array من الـ media IDs:

```json
{
  "similar_images": [15, 16, 17]  // Media IDs only
}
```

بدلاً من رفع الصور مباشرة.

---

### 5. Priority Logic

الـ API يرجع الصور حسب الأولوية:

1. إذا كان `similar_images` موجود → يستخدمه
2. إذا كان `similar_images` فارغ → يستخدم صور المركبات

---

### 6. Update Behavior

عند التحديث، الصور الجديدة تستبدل الصور الموجودة بالكامل.
لحذف صورة معينة، استخدم DELETE endpoint أو أرسل array جديد بدون الصورة المطلوب حذفها.

---

### 7. Response Fields

#### Admin Response:

- `similar_images`: array من الصور مع URLs كاملة

#### Site Response:

- `images`: array من الصور (similar_images أو vehicle images)
  - كل صورة تحتوي على: `id`, `src`, `alt`, `caption`, `title`
- `main_image`: الصورة الرئيسية للـ class

---

## Complete Example Workflow

### 1. Upload Images First:

```bash
# Upload images to media
curl -X POST "http://localhost/api/admin/media" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "files[]=@image1.jpg" \
  -F "files[]=@image2.jpg" \
  -F "folder=classes/similar" \
  -F "type=image"

# Response: {"data": [{"id": 15}, {"id": 16}]}
```

### 2. Create Class with Media IDs:

```bash
# Create rental class with uploaded media IDs
curl -X POST "http://localhost/api/admin/rental-classes" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "vehicle_type_id": 1,
    "similar_images": [15, 16],
    "translations": {"name": "Economy", "description": "..."}
  }'
```

### 3. Update Similar Images:

```bash
# Replace all similar images with new ones
curl -X PUT "http://localhost/api/admin/rental-classes/1" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "similar_images": [17, 18, 19]
  }'
```

### 4. Remove All Similar Images:

```bash
# Set to empty array to remove all
curl -X PUT "http://localhost/api/admin/rental-classes/1" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "similar_images": []
  }'
```

---
