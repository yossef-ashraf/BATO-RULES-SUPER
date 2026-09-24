# agent-aec6b6b3704101eeb

- **المشروع:** subagents
- **الجلسة:** `agent-aec6b6b3704101eeb`
- **من:** 2026-08-10T13:56:26.491Z → 2026-08-10T13:59:55.535Z
- **الرسائل:** 50

---

## 👤 إنت

This is a Laravel (modular, some modules under Modules/) e-commerce/food-ordering backend called Titan. I need deep context to implement a "Notify Me" out-of-stock feature. There's a DB table `product_in_stock_notifications` (columns: id, email, product_id, timestamps, unique on email+product_id) defined in two migrations:
- /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations/2025_12_17_163302_create_product_in_stock_notifications_table.php
- /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/Modules/SaleSucre/database/migrations/2025_01_15_142926_create_product_in_stock_notifications_table.php

The feature: in the mobile app UI, when a product is out of stock OR the branch is "Busy" (can't take online orders), the customer sees a "Notify Me" button. I need to find:

1. Is there already an Eloquent model for `product_in_stock_notifications`? (search for `ProductInStockNotification` or similar class names, in app/Models, Modules/*/Entities, Modules/*/Models)
2. Is there already any controller/API route handling "notify me" / "notify" / "in stock notification" logic? grep for "NotifyMe", "notify-me", "InStockNotification", "in_stock_notification" across app/ and Modules/
3. How does the codebase currently represent "product is out of stock" and "branch is busy"? Look for a Product model, Branch model (or "Store"/"Restaurant" naming), and any existing "stock" / "is_busy" / "status" fields or scopes.
4. Is there an existing notification system already used elsewhere for customer-facing push notifications (e.g. via FCM/OneSignal, a `Notification` class extending Laravel's Notifiable, a `Notifications` table, a NotificationService, jobs/events like `ProductRestocked`, `BranchStatusChanged`)? Look for app/Notifications, app/Events, app/Listeners, app/Jobs directories and their contents (list files + short description of each).
5. Are there existing model observers or event listeners that fire when a product's stock or a branch's busy status changes (e.g. in a StockUpdated event, or an admin panel action that toggles branch busy status)? Find where "busy" status or product availability is toggled (search for "is_busy", "busy", "out_of_stock", "in_stock" as field/column names, and any Filament/Nova resource or admin controller that updates these).
6. Check whether the SaleSucre module and the main app are the same product/branch domain or separate — i.e., do they share the `products` table, or is SaleSucre's product_id referencing a different products table for a different tenant/brand?

Report back concisely (bullet points, file:line references) covering these six points so I can design the implementation without further blind exploration. Do not write any code — this is research only.

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== 1. Model search ===\" && grep -rli \"ProductInStockNotification\\|InStockNotification\\|product_in_stock_notification\" app/ Modules/ --include=\"*.php\" 2>/dev/null\necho \"=== 2. Controller/route search ===\" && grep -rniE \"NotifyMe|notify-me|InStockNotification|in_stock_notification|notify_me\" app/ Modules/ routes/ 2>/dev/null | grep -v vendor\n"
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== 1. Model search ===
app/Models/ProductInStockNotification.php
app/Models/Product.php
Modules/SaleSucre/database/migrations/2025_01_15_142926_create_product_in_stock_notifications_table.php
Modules/SaleSucre/app/Models/ProductInStockNotification.php
=== 2. Controller/route search ===
app/Models/ProductInStockNotification.php:7:class ProductInStockNotification extends Model
app/Models/Product.php:57:        return $this->hasMany(ProductInStockNotification::class);
app/Http/Requests/NotifyMeRequest.php:7:class NotifyMeRequest extends  FormRequest
app/Http/Controllers/Apis/ProductController.php:6:use App\Http\Requests\NotifyMeRequest;
app/Http/Controllers/Apis/ProductController.php:54:    public function notifyMe(NotifyMeRequest $request)
app/Http/Controllers/Apis/ProductController.php:56:        $data = $this->productServiceImplementation->notifyMe($request);
app/Observers/ProductObserver.php:86:                    $htmlContent = View::make('emails.templates.customers.products.notify-me-mail', [
app/Services/Implementation/ProductServiceImplementation.php:64:    public function notifyMe($request)
Modules/SaleSucre/app/Models/ProductInStockNotification.php:8:class ProductInStockNotification extends Model
Modules/SaleSucre/database/migrations/2025_01_15_142926_create_product_in_stock_notifications_table.php:14:        Schema::create('product_in_stock_notifications', function (Blueprint $table) {
Modules/SaleSucre/database/migrations/2025_01_15_142926_create_product_in_stock_notifications_table.php:29:        Schema::dropIfExists('product_in_stock_notifications');
Modules/SaleSucre/Filament/Resources/ProductResource/Pages/EditProduct.php:106:                    $htmlContent = View::make('emails.templates.customers.products.notify-me-mail', [
Modules/SaleSucre/app/Http/Requests/NotifyMeRequest.php:7:class NotifyMeRequest extends  FormRequest
routes/api.php:120:        Route::post('/notifyMe', [ProductController::class, 'notifyMe']);
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== migrations content ===\" && cat database/migrations/2025_12_17_163302_create_product_in_stock_notifications_table.php\necho \"---SaleSucre migration---\"\ncat Modules/SaleSucre/database/migrations/2025_01_15_142926_create_product_in_stock_notifications_table.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== migrations content ===
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        if (Schema::hasTable('product_in_stock_notifications')) {
            return;
        }

        Schema::create('product_in_stock_notifications', function (Blueprint $table) {
            $table->id();
            $table->string('email');
            $table->foreignId('product_id')->constrained('products');
            $table->timestamps();

            $table->unique(['email', 'product_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('product_in_stock_notifications');
    }
};
---SaleSucre migration---
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('product_in_stock_notifications', function (Blueprint $table) {
            $table->id();
            $table->string('email');
            $table->foreignId('product_id')->constrained('products');
            $table->timestamps();

            $table->unique(['email', 'product_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('product_in_stock_notifications');
    }
};
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Models/ProductInStockNotification.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace App\Models;
4	
5	use Illuminate\Database\Eloquent\Model;
6	
7	class ProductInStockNotification extends Model
8	{
9	    protected $guarded = [];
10	}
11	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Requests/NotifyMeRequest.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace App\Http\Requests;
4	
5	use Illuminate\Foundation\Http\FormRequest;
6	
7	class NotifyMeRequest extends  FormRequest
8	{
9	    public function authorize(): bool
10	    {
11	        return true;
12	    }
13	
14	    /**
15	     * Get the validation rules that apply to the request.
16	     *
17	     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
18	     */
19	    public function rules(): array
20	    {
21	        return [
22	            'product_id' => 'required|integer',
23	            'email' => 'required|email|max:255',
24	        ];
25	    }
26	}
27	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Implementation/ProductServiceImplementation.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace App\Services\Implementation;
4	
5	use App\Http\Traits\StockTrait;
6	use App\Models\Product;
7	use App\Services\Queries\AddressQueries;
8	use App\Services\Queries\AreaQueries;
9	use App\Services\Queries\DistrictQueries;
10	use App\Services\Queries\ProductQueries;
11	
12	class ProductServiceImplementation
13	{
14	    use StockTrait;
15	
16	    public function __construct(protected ProductQueries $productQueries, protected AreaQueries $areaQueries, protected DistrictQueries $districtQueries, protected AddressQueries $addressQueries) {}
17	
18	    public function getAllProduct($request)
19	    {
20	        $conditions = $request->get('conditions', []);
21	        $limit = (int)$request->get('limit', 15);
22	        $page = (int)$request->get('page', 1);
23	        $skip = (int)$request->get('skip', 0);
24	        $sort = $request->get('sort');
25	        $area_id = $request->get('area_id');
26	        $district_id = $request->get('district_id');
27	        $user_id = $request->get('user_id') ?? null;
28	        $branch_id = $conditions['branch'] ?? null;
29	        if (!$branch_id) {
30	            $branch_id = $this->districtQueries->findById($district_id, ['branch'])?->branch?->id;
31	            if (!$branch_id && $area_id) {
32	                $branch_id = $this->areaQueries->findById($area_id, ['branches'])?->branches->where('is_main', 1)->first()?->id;
33	            }
34	        }
35	
36	        $products = $this->productQueries->getAllProduct($conditions, $limit, $page, $skip, $sort);
37	
38	       $products->setCollection(
39	            $this->sortProductsByStockAvailability($products->getCollection(), $branch_id)
40	        );
41	
42	        // ✅ Inject extra data into request (clean way)
43	        $request->merge([
44	            'branch_id' => $branch_id,
45	            'user_id' => $user_id,
46	        ]);
47	
48	        $pagination = [
49	            'total' => $products->total(),
50	            'count' => $products->count(),
51	            'per_page' => $products->perPage(),
52	            'current_page' => $products->currentPage(),
53	            'total_pages' => $products->lastPage(),
54	        ];
55	
56	        return [
57	            'error' => false,
58	            'data' => $products->items(),
59	            'pagination' => $pagination,
60	            'message' => 'Products retrieved successfully',
61	        ];
62	    }
63	
64	    public function notifyMe($request)
65	    {
66	        $product = $this->productQueries->getProductById($request['product_id']);
67	
68	        if (empty($product)) {
69	            return [
70	                'error' => true,
71	                'message' => 'Product not found',
72	            ];
73	        } else if ($product->stockNotifications()->where('email', $request['email'])->exists()) {
74	            return [
75	                'error' => true,
76	                'message' => 'Email already subscribed',
77	            ];
78	        }
79	
80	        $product->stockNotifications()->create([
81	            'email' => $request['email'],
82	        ]);
83	        return [
84	            'error' => false,
85	            'message' => 'Success',
86	        ];
87	    }
88	
89	    public function getProductBySlug($slug, $request)
90	    {
91	        $product = $this->productQueries->getProductBySlug($slug);
92	        if (!$product) {
93	            return [
94	                'error' => true,
95	                'message' => 'Product not found',
96	            ];
97	        }
98	        $user_id = $request->get('user_id') ?? null;
99	        $branch_id = $request->get('branch_id') ?? null;
100	        $area_id = $request->get('area_id') ?? null;
101	        $district_id = $request->get('district_id') ?? null;
102	        if (!$branch_id) {
103	            $branch_id = $this->districtQueries->findById($district_id, ['branch'])?->branch?->id;
104	            if (!$branch_id) {
105	                $branch_id = $this->areaQueries->findById($area_id, ['branches'])?->branches->where('is_main', 1)->first()?->id;
106	            }
107	        }
108	        // ✅ Inject extra data into request (clean way)
109	        $request->merge([
110	            'branch_id' => $branch_id,
111	            'user_id' => $user_id,
112	        ]);
113	
114	        return [
115	            'error' => false,
116	            // 'data' => new ProductResource($product, $branch_id, true),
117	            'data' => $product,
118	            'message' => 'Product retrieved successfully',
119	        ];
120	    }
121	
122	    public function getSeoProductBySlug($slug)
123	    {
124	        $seoProduct = $this->productQueries->getSeoProductBySlug($slug);
125	        if (!$seoProduct) {
126	            return [
127	                'error' => true,
128	                'message' => 'This Is Slug Product Not Found',
129	            ];
130	        }
131	        return [
132	            'error' => false,
133	            'data' => $seoProduct,
134	            'message' => 'Product retrieved successfully',
135	        ];
136	    }
137	
138	    public function getProductsStatus(array $validated): array
139	    {
140	        $productIds = $validated['product_ids'];
141	        $branchId = $this->getBranchIDFromSource(
142	            $validated['branch_id'] ?? null,
143	            $validated['district_id'] ?? null,
144	            $validated['area_id'] ?? null,
145	            $validated['address_id'] ?? null
146	        );
147	
148	        $products = Product::whereIn('id', $productIds)->get()->keyBy('id');
149	
150	        $statuses = collect($productIds)->map(function ($id) use ($products, $branchId) {
151	            $product = $products->get($id);
152	            return [
153	                'id' => $id,
154	                'is_available' => $this->isProductAvailable($product, $branchId),
155	            ];
156	        })->values();
157	
158	        return [
159	            'error' => false,
160	            'data' => $statuses,
161	            'message' => 'Product availability retrieved successfully',
162	        ];
163	    }
164	
165	    public function getRelatedProducts($request, $slug)
166	    {
167	        $product = $this->productQueries->findBySlug($slug);
168	
169	        if (!$product) {
170	            return [
171	                'error' => true,
172	                'message' => 'Product not found',
173	            ];
174	        }
175	
176	        $conditions = $request->get('conditions', []);
177	        $branchId = $this->getBranchIDFromSource(
178	            $request->get('branch_id'),
179	            $request->get('district_id'),
180	            $request->get('area_id'),
181	            $request->get('address_id')
182	        );
183	
184	        $relatedQuery = $product->relatedProducts();
185	        $relatedProducts = $relatedQuery->get();
186	
187	        if ($relatedProducts->isEmpty()) {
188	            $category = $product->ShopCategory()
189	                ->orderByRaw('parent_id IS NOT NULL DESC')
190	                ->first();
191	
192	            if ($category) {
193	                $categoryProducts = $category->Product()
194	                    ->where('products.id', '!=', $product->id)
195	                    ->where('status', 'published')
196	                    ->where('is_active', 1)
197	                    ->where('in_stock', 1)
198	                    ->get();
199	
200	                $relatedProducts = $relatedProducts->merge($categoryProducts);
201	            }
202	        }
203	
204	        if ($relatedProducts->isEmpty()) {
205	            $fallbackConditions = array_merge($conditions, [
206	                'id' => ['!=', $product->id],
207	                'in_stock' => 1,
208	                'is_active' => 1,
209	                'status' => 'published'
210	            ]);
211	            $randomProducts = $this->productQueries->getAllProduct($fallbackConditions);
212	            $relatedProducts = $randomProducts;
213	        }
214	
215	        $relatedProducts = $this->filterAvailableProducts($relatedProducts, $branchId);
216	
217	        $limit = $request['limit'] ?? 3;
218	        $page = $request->get('page', 1);
219	        $skip = $request->get('skip', 0);
220	        $total = $relatedProducts->count();
221	        $offset = ($page - 1) * $limit + $skip;
222	        $paginated = $relatedProducts->slice($offset, $limit)->values();
223	
224	        $pagination = [
225	            'total' => $total,
226	            'count' => $paginated->count(),
227	            'per_page' => $limit,
228	            'current_page' => $page,
229	            'total_pages' => (int)ceil(($total - $skip) / $limit),
230	            'skip' => $skip,
231	        ];
232	
233	        return [
234	            'error' => false,
235	            'data' => $paginated,
236	            'pagination' => $pagination,
237	            'message' => 'Products retrieved successfully',
238	        ];
239	    }
240	}
241	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Observers/ProductObserver.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace App\Observers;
4	
5	use App\Jobs\SendWishlistItemDiscountNotification;
6	use App\Models\Branch;
7	use App\Models\Product;
8	use App\Models\SettingKV;
9	use App\Models\User;
10	use App\Services\Notifications\NotificationCase;
11	use App\Services\Notifications\NotificationService;
12	use App\Services\Emails\CampaignMonitorService as EmailsCampaignMonitorService;
13	use App\Support\ModuleResolver;
14	use Illuminate\Support\Facades\Log;
15	use Illuminate\Support\Facades\View;
16	
17	class ProductObserver
18	{
19	    public function __construct(protected NotificationService $notificationService) {}
20	
21	    public function created(Product $product): void
22	    {
23	        $branchIds = Branch::withoutGlobalScopes()
24	            ->where('country_id', $product->country_id)
25	            ->pluck('id');
26	
27	        if ($branchIds->isNotEmpty()) {
28	            $product->Branch()->sync($branchIds);
29	        }
30	    }
31	
32	    public function updated(Product $product): void
33	    {
34	        $wishlistUserIds = $product->wishlists()->pluck('user_id')->toArray();
35	
36	        if ($product->isDirty('sale_price') && $product->sale_price && $product->sale_price > 0 && $product->sale_price < $product->price) {
37	            SendWishlistItemDiscountNotification::dispatch(
38	                $product,
39	                $wishlistUserIds,
40	                $product->sale_price
41	            );
42	        }
43	
44	        if ($product->isDirty('type') && $product->getOriginal('type') === 'variable' && $product->type === 'simple') {
45	            $product->productVariations()->delete();
46	            $product->ProductAttribute()->delete();
47	        }
48	
49	        if ($product->in_stock == 1 && $product->getOriginal('in_stock') != 1) {
50	            $users = User::select(['id', 'name', 'language'])
51	                ->whereIn('id', $wishlistUserIds)
52	                ->get();
53	            $templateData = [
54	                'product_name' => $product->name,
55	            ];
56	            $notificationData = [
57	                'case' => NotificationCase::BACK_IN_STOCK_PRODUCT->value,
58	                'info' => $product->id,
59	                'click_action' => 'FLUTTER_NOTIFICATION_CLICK',
60	            ];
61	
62	            $productModel = ModuleResolver::resolve('Models\Product') ?? Product::class;
63	
64	            $this->notificationService->sendBulkNotificationFromTemplate(
65	                'Back in Stock',
66	                $users,
67	                $templateData,
68	                $notificationData,
69	                $productModel,
70	                $product->id
71	            );
72	
73	            $settings = SettingKV::getAllAsObject();
74	            if (!$settings || $settings->email_is_customer_active) {
75	                $notifications = $product->stockNotifications()->get()->toArray();
76	
77	                foreach ($notifications as $notification) {
78	                    $mailData = [
79	                        'emails' => $notification['email'],
80	                        'data' => array(
81	                            'product_name' => $product->name,
82	                            'email' => $notification['email'],
83	                        )
84	                    ];
85	                    $mailSender = new EmailsCampaignMonitorService();
86	                    $htmlContent = View::make('emails.templates.customers.products.notify-me-mail', [
87	                        'product_name' => $mailData['data']['product_name'],
88	                        'email' => $mailData['data']['email'],
89	                    ])->render();
90	                    $mailResponse = $mailSender->sendEmail($mailData, $htmlContent);
91	                    if (!$mailResponse->was_successful()) {
92	                        Log::error('Error sending email to customer', ['message' => $mailResponse->response->Message]);
93	                    } else {
94	                        $product->stockNotifications()->where('id', $notification['id'])->delete();
95	                    }
96	                }
97	            }
98	        }
99	    }
100	}
101	
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== StockTrait ===\" && find app -iname \"StockTrait*\"\necho \"=== ProductController notifyMe context ===\" && sed -n '1,70p' app/Http/Controllers/Apis/ProductController.php\necho \"=== routes/api.php around notifyMe ===\" && sed -n '90,140p' routes/api.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== StockTrait ===
app/Http/Traits/StockTrait.php
=== ProductController notifyMe context ===
<?php

namespace App\Http\Controllers\Apis;

use App\Http\Controllers\Controller;
use App\Http\Requests\NotifyMeRequest;
use App\Http\Requests\Product\ProductStatusRequest;
use App\Http\Resources\AllProductsResource;
use App\Http\Resources\SeoResource;
use App\Http\Resources\SingleProductResource;
use App\Services\Implementation\ProductServiceImplementation;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function __construct(protected ProductServiceImplementation $productServiceImplementation) {}

    public function pagination(Request $request)
    {
        $data = $this->productServiceImplementation->getAllProduct($request);

        return $this->apiResponse(200, $data['message'], null, AllProductsResource::collection($data['data']), $data['pagination']);
    }

    public function getRelatedProducts(Request $request)
    {
        $slug = $request->route('slug');

        $data = $this->productServiceImplementation->getRelatedProducts($request, $slug);
        if ($data['error']) {
            return $this->apiResponse(422, $data['message']);
        }
        return $this->apiResponse(200, $data['message'], null, AllProductsResource::collection($data['data']), $data['pagination']);
    }

    public function getBySlug(Request $request)
    {
        $slug = $request->route('slug');

        $data = $this->productServiceImplementation->getProductBySlug($slug, $request);
        if ($data['error']) {
            return $this->apiResponse(422, $data['message']);
        }
        return $this->apiResponse(200, $data['message'], null, SingleProductResource::make($data['data']));
    }

    public function checkStatus(ProductStatusRequest $request)
    {
        $data = $this->productServiceImplementation->getProductsStatus($request->validated());

        return $this->apiResponse(200, $data['message'], null, $data['data']);
    }

    public function notifyMe(NotifyMeRequest $request)
    {
        $data = $this->productServiceImplementation->notifyMe($request);
        if ($data['error']) {
            return $this->apiResponse(422, $data['message']);
        }
        return $this->apiResponse(200, $data['message']);
    }

    public function getSeoProductBySlug(Request $request)
    {
        $slug = $request->route('slug');

        $data = $this->productServiceImplementation->getSeoProductBySlug($slug);
        if ($data['error']) {
            return $this->apiResponse(422, $data['message']);
        }
=== routes/api.php around notifyMe ===
    Route::post('/webhook-card', [QuickTrelloController::class, 'webhookCard']);
});

Route::group(['prefix' => 'feeds'], function () {
    Route::get('/facebook/{lang}', [FeedController::class, 'facebookFeed'])->where('lang', 'en|ar');
    Route::get('/google/{lang}', [FeedController::class, 'googleFeed'])->where('lang', 'en|ar');
});

// =============================================================================
// All country-scoped routes.
//
// Registered TWICE:
//   1. No prefix        → /api/products/all        (Egypt, default country)
//   2. {country_code}/  → /api/sa/products/all     (country-specific)
//
// country_code is constrained to exactly 2 lowercase letters (ISO 3166-1 α-2)
// so it never conflicts with existing route-group prefixes (all 3+ chars).
// =============================================================================

$countryRoutes = function () {
    Route::group(['prefix' => 'seo'], function () {
        Route::get('/product/{slug}', [ProductController::class, 'getSeoProductBySlug']);
        Route::get('/shopCategory/{slugs}', [ShopCategoryController::class, 'getSeoShopCategoryBySlug']);
        Route::get('/blog/{slug}', [BlogController::class, 'getSeoBlogBySlug']);
        Route::get('/page/{slug}', [PageController::class, 'getSeoPageBySlug']);
    });

    Route::group(['prefix' => 'products'], function () {
        Route::get('all', [ProductController::class, 'pagination']);
        Route::post('/status', [ProductController::class, 'checkStatus']);
        Route::post('/notifyMe', [ProductController::class, 'notifyMe']);
        Route::get('/{slug}/related', [ProductController::class, 'getRelatedProducts']);
        Route::get('/{slug}', [ProductController::class, 'getBySlug'])->middleware('optionalLogin');
    });

    Route::group(['prefix' => 'shopCategories'], function () {
        Route::get('all', [ShopCategoryController::class, 'pagination']);
        Route::get('/tree', [ShopCategoryController::class, 'getShopCategoriesTree']);
        Route::get('/{slug}', [ShopCategoryController::class, 'getShopCategoryBySlug']);
        Route::get('/slugs/{slugs}', [ShopCategoryController::class, 'getCategoriesBySlugs']);
        Route::post('/view', [CategoryViewController::class, 'recordView']);
    });

    Route::group(['prefix' => 'address'], function () {
        Route::get('/google/location', [AddressController::class, 'getLocationByCoordinates'])->middleware('optionalLogin');
        Route::post('/expand-request', [AddressController::class, 'expandRequest'])->middleware('optionalLogin');
        Route::middleware(['JwtMiddleware'])->group(function () {
            Route::get('/', [AddressController::class, 'getAddresses']);
            Route::get('/get-default', [AddressController::class, 'getDefaultAddress']);
            Route::get('/{id}', [AddressController::class, 'getAddressById']);
            Route::post('/', [AddressController::class, 'createAddress']);
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== Branch model search for busy ===\" && grep -rniE \"is_busy|\\bbusy\\b\" app/Models/Branch.php 2>/dev/null\necho \"--- broader busy search ---\"\ngrep -rniE \"is_busy|'busy'|\\\"busy\\\"\" app/ Modules/ database/migrations/ --include=\"*.php\" 2>/dev/null | grep -v vendor\n"
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== Branch model search for busy ===
--- broader busy search ---
app/Http/Resources/BranchResource.php:30:            'is_busy_branch' => (bool) !$this->is_stock_available,
app/Http/Resources/AreaResource.php:60:                $data['is_busy_branch'] =   (bool) !$branch->is_stock_available;
app/Http/Resources/DistrictResource.php:22:      'is_busy_branch' => (bool) !$this->branch->is_stock_available,
app/Http/Resources/AddressResource.php:56:            $return['is_busy_branch'] = (bool) !$branch->is_stock_available;
Modules/SaleSucre/app/Http/Resources/Mobile/AddressResource.php:53:            $return['is_busy_branch'] = (bool) !$branch->is_stock_available;
Modules/SaleSucre/Transformers/AddressResource.php:47:            $return['is_busy_branch'] = (bool) !$branch->is_stock_available;
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== app/Models/Product.php in_stock/stock fields ===\" && grep -niE \"in_stock|stock_status|quantity|stockNotifications\" app/Models/Product.php\necho \"=== app/Models/Branch.php full ===\" \nwc -l app/Models/Branch.php\nsed -n '1,80p' app/Models/Branch.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== app/Models/Product.php in_stock/stock fields ===
55:    public function stockNotifications(): HasMany
145:            ->where('in_stock', 1)
=== app/Models/Branch.php full ===
      67 app/Models/Branch.php
<?php

namespace App\Models;

use App\Http\Traits\HasCountryScope;
use App\Http\Traits\Translatable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Spatie\Translatable\HasTranslations;

class Branch extends Model
{
    use HasFactory, HasTranslations, Translatable, HasCountryScope;
    protected $guarded = [];
    protected $hidden = ['location'];
    protected $translatable = [
        "name",
        "address"
    ];

    public function country()
    {
        return $this->hasOne(Country::class, 'id', 'country_id');
    }

    public function areas(): BelongsToMany
    {
        return $this->belongsToMany(Area::class, 'branch_area');
    }

    public function districts(): HasMany
    {
        return $this->hasMany(District::class);
    }

    public function deliveryFeeTiers(): HasMany
    {
        return $this->hasMany(BranchDeliveryFee::class)->orderBy('from_km');
    }

    public function expansionRequests(): BelongsToMany
    {
        return $this->belongsToMany(ExpansionRequest::class, 'expansion_request_branches')
            ->withPivot(['branch_name', 'distance_value', 'distance_text', 'duration_value', 'duration_text', 'rank'])
            ->withTimestamps();
    }

    public function Orders()
    {
        return $this->hasMany(Order::class, 'branch_id', 'id');
    }

    public function Products(): BelongsToMany
    {
        return $this->belongsToMany(Product::class, 'branch_products', 'branch_id', 'product_id');
    }

    public function scopeForCity($query, $cityIds)
    {
        $cityIds = is_array($cityIds) ? $cityIds : [$cityIds];
        return $query->whereHas('areas', function ($subQuery) use ($cityIds) {
            $subQuery->whereIn('city_id', $cityIds);
        });
    }
}
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== is_stock_available definition ===\" && grep -rn \"is_stock_available\\|isStockAvailable\\|getIsStockAvailable\" app/ Modules/ --include=\"*.php\" | grep -v vendor\necho \"=== StockTrait content ===\" \ncat app/Http/Traits/StockTrait.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== is_stock_available definition ===
app/Filament/Resources/BranchProductsResource/Pages/ListBranchProducts.php:44:            'is_stock_available' => (bool) ($branch?->is_stock_available ?? false),
app/Filament/Resources/BranchProductsResource/Pages/ListBranchProducts.php:56:                ->visible(fn() => !$branch?->is_stock_available && Auth::user()->can('edit branches'))
app/Filament/Resources/BranchProductsResource/Pages/ListBranchProducts.php:61:                    $branch->is_stock_available = true;
app/Filament/Resources/BranchProductsResource/Pages/ListBranchProducts.php:72:                    $this->branchForm['is_stock_available'] = true;
app/Filament/Resources/BranchProductsResource/Pages/ListBranchProducts.php:79:                ->visible(fn() => $branch?->is_stock_available && Auth::user()->can('edit branches'))
app/Filament/Resources/BranchProductsResource/Pages/ListBranchProducts.php:84:                    $branch->is_stock_available = false;
app/Filament/Resources/BranchProductsResource/Pages/ListBranchProducts.php:95:                    $this->branchForm['is_stock_available'] = false;
app/Filament/Resources/BranchProductsResource/Pages/ListBranchProducts.php:266:        return $branch->name . ($this->branchForm['is_stock_available'] ? '' : ' (Branch is shut down)');
app/Http/Traits/StockTrait.php:20:                    $q->where('is_stock_available', 1);
app/Http/Traits/StockTrait.php:72:                    $q->where('is_stock_available', 1);
app/Http/Traits/StockTrait.php:90:                    $q->where('is_stock_available', 1);
app/Http/Resources/BranchResource.php:30:            'is_busy_branch' => (bool) !$this->is_stock_available,
app/Http/Resources/AreaResource.php:60:                $data['is_busy_branch'] =   (bool) !$branch->is_stock_available;
app/Http/Resources/AddressResource.php:56:            $return['is_busy_branch'] = (bool) !$branch->is_stock_available;
app/Http/Requests/OrderRequest.php:212:                        ->where('is_stock_available', true)
app/Http/Requests/OrderRequest.php:226:                            ->where('branches.is_stock_available', true)
app/Http/Requests/OrderRequest.php:233:                            ->where('branches.is_stock_available', true)
app/Http/Resources/DistrictResource.php:22:      'is_busy_branch' => (bool) !$this->branch->is_stock_available,
app/Http/Requests/Mobile/Orders/OrderRequest.php:158:                    ->where('is_stock_available', true)
app/Http/Requests/Mobile/Orders/OrderRequest.php:171:                        ->where('branches.is_stock_available', true)
app/Http/Requests/Mobile/Orders/OrderRequest.php:180:                        ->where('branches.is_stock_available', true)
app/Services/Queries/BranchQueries.php:50:        return $this->Model->where('is_active', true)->where('is_stock_available', true)->exists();
app/Services/Implementation/CartItemServiceImplementation.php:173:        if ($branch && !$branch->is_stock_available) {
app/Services/Implementation/Mobile/OrderServiceImplementation.php:681:            if (!$branch || !$branch->is_active || (isset($branch->is_stock_available) && !$branch->is_stock_available)) {
Modules/SaleSucre/app/Http/Resources/Mobile/AddressResource.php:53:            $return['is_busy_branch'] = (bool) !$branch->is_stock_available;
Modules/SaleSucre/app/Http/Requests/OrderRequest.php:253:                ->where('is_stock_available', true)
Modules/SaleSucre/app/Http/Requests/OrderRequest.php:269:                    ->where('branches.is_stock_available', true)
Modules/SaleSucre/app/Http/Requests/OrderRequest.php:278:                    ->where('branches.is_stock_available', true)
Modules/SaleSucre/Transformers/AddressResource.php:47:            $return['is_busy_branch'] = (bool) !$branch->is_stock_available;
Modules/Exception/app/Http/Requests/OrderRequest.php:142:                    ->where('is_stock_available', true)
Modules/Exception/app/Http/Requests/OrderRequest.php:156:                        ->where('branches.is_stock_available', true)
Modules/Exception/app/Http/Requests/OrderRequest.php:163:                        ->where('branches.is_stock_available', true)
=== StockTrait content ===
<?php

namespace App\Http\Traits;

use App\Models\Branch;
use App\Models\BranchProducts;
use App\Models\Product;
use App\Models\ProductVariation;

trait StockTrait
{
    public function isProductStockAvailable($product, $quantity, $branchId = null, $variationId = null): bool
    {
        if ($branchId) {
            $existsInBranch = BranchProducts::where('product_id', $product->id)
                ->where('branch_id', $branchId)
                ->where('variation_id', $variationId)
                ->where('is_available', true)
                ->whereHas('branch', function ($q) {
                    $q->where('is_stock_available', 1);
                })->exists();
            if (!$existsInBranch) {
                return false;
            }
        }

        $productVariation = $variationId ? $product->productVariations()->find($variationId) : null;
        if (!$product->in_stock) {
            return false;
        }
        if ($productVariation) {
            if (!$productVariation->stock_status) {
                return false;
            }
            if (!$productVariation->manage_stock) {
                return true;
            }
        }
        if (!$product->manage_stock && !$variationId) {
            return true;
        }
        return is_null($productVariation) ? $product->stock_qtn >= $quantity : $productVariation->stock_qtn >= $quantity;
    }

    public function getStockProduct($value, $condition = 'id', $branch_id = null): string
    {
        $product = Product::where($condition, $value)->first();
        if ($branch_id) {
            $BranchProduct = BranchProducts::where([['branch_id', $branch_id], ['product_id', $product->id]])->first();
            return ($BranchProduct->is_available == 1 && $product->in_stock == 1)  ? 'instock' : 'outofstock';
        }
        return $product->in_stock == 1 ? 'instock' : 'outofstock';
    }

    public function getStockVariation($value, $condition = 'id', $branch_id = null): string
    {
        $variation = ProductVariation::where($condition, $value)->first();
        if ($branch_id) {
            $BranchProduct = BranchProducts::where([['branch_id', $branch_id], ['product_id', $variation->product_id]])->first();
            return ($BranchProduct->is_available == 1 && $variation->stock_status == 'instock')  ? 'instock' : 'outofstock';
        }
        return $variation->stock_status == 'instock' ? 'instock' : 'outofstock';
    }

    public function getStockProductForResources($row, $branch_id = null): string
    {
        if ($branch_id) {
            $hasActiveBranchProduct = $row->BranchProducts()
                ->where('is_available', 1)
                ->where('branch_id', $branch_id)
                ->whereHas('branch', function ($q) {
                    $q->where('is_stock_available', 1);
                })
                ->exists();

            return ($hasActiveBranchProduct && $row->in_stock == 1) ? 'instock' : 'outofstock';
        }
        return $row->in_stock == 1 ? 'instock' : 'outofstock';
    }

    public function getStockVariationForResources($data, $branch_id = null): string
    {
        if ($branch_id) {
            $product = $data->product;
            $hasActiveBranchProduct = $product->BranchProducts()
                ->where('branch_id', $branch_id)
                ->where('variation_id', $data->id)
                ->where('is_available', 1)
                ->whereHas('branch', function ($q) {
                    $q->where('is_stock_available', 1);
                })
                ->exists();

            return ($hasActiveBranchProduct && $data->stock_status == 1) ? 'instock' : 'outofstock';
        }
        return $data->stock_status == 1 ? 'instock' : 'outofstock';
    }

    public function sortProductsByStockAvailability($products, $branch_id = null)
    {
        return collect($products)
            ->sortBy(fn ($product) => $this->getStockProductForResources($product, $branch_id) === 'instock' ? 0 : 1)
            ->values();
    }

    public function isProductAvailable(?Product $product, ?int $branchId = null): bool
    {
        if (!$product) {
            return false;
        }

        if (!$product->is_active || $product->status !== 'published') {
            return false;
        }

        return $this->getStockProductForResources($product, $branchId) === 'instock';
    }

    public function filterAvailableProducts($products, ?int $branchId = null)
    {
        return $products->filter(function ($product) use ($branchId) {
            return $this->isProductAvailable($product, $branchId);
        })->values();
    }

    private function getBranchIDFromSource($branch_id, $district_id, $area_id, $address_id)
    {
        if (!$branch_id && $address_id) {
            $address = $this->addressQueries->findById($address_id, ['Area.branches']);
            $branch_id = $address?->Area?->branches?->where('is_main', 1)->first()?->id ?? $address?->Area?->branches?->first()?->id;
        }
        if (!$branch_id && $district_id) {
            $district = $this->districtQueries->findById($district_id);
            if ($district && $district->branch_id) {
                $branch_id = $district->branch_id;
            }
        }
        if (!$branch_id && $area_id) {
            $area = $this->areaQueries->findById($area_id, ['branches']);
            if ($area && $area->branches->isNotEmpty()) {
                $branch_id = $area->branches->where('is_main', 1)->first()?->id ?? $area->branches->first()?->id;
            }
        }

        return $branch_id;
    }
}
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== NotificationService ===\" && find app/Services/Notifications -type f\necho \"--- content ---\"\nfind app/Services/Notifications -type f -exec echo \"== {} ==\" \\; -exec cat {} \\;"
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== NotificationService ===
app/Services/Notifications/NotificationService.php
app/Services/Notifications/NotificationCase.php
app/Services/Notifications/FirebaseService.php
app/Services/Notifications/DeviceTokenService.php
--- content ---
== app/Services/Notifications/NotificationService.php ==
<?php

namespace App\Services\Notifications;

use App\Models\User;
use App\Models\HistoryNotification;
use App\Services\Queries\NotificationTemplateQueries;

class NotificationService
{
    public function __construct(protected FirebaseService $firebaseService, protected DeviceTokenService $deviceTokenService, protected NotificationTemplateQueries $notificationTemplateQueries) {}

    public function sendToUser(
        User   $user,
        array  $title,
        array  $body,
        array  $data = [],
        string $model = null,
        int    $modelId = null,
        bool   $saveDB = true
    ) {
        $tokens = $this->deviceTokenService->getTokensForUser($user);
        $currentUnreadCount = HistoryNotification::where('user_id', $user->id)
            ->where('is_read', false)
            ->count();
        $badgeCount = $saveDB ? $currentUnreadCount + 1 : $currentUnreadCount;

        $firebaseSuccess = true;
        $language = $user->language ?? $language ?? 'en';
        if (!empty($tokens)) {
            $firebaseSuccess = $this->firebaseService::sendBulkNotifications(
                $tokens,
                $title,
                $body,
                $data,
                $badgeCount,
                $language
            );
        }

        if ($saveDB) {
            if ($firebaseSuccess || empty($tokens)) {
                return $this->saveNotification($user->id, $title, $body, $data, $model, $modelId);
            }
        }

        return false;
    }

    public function sendToManyUsers(
        $users,
        array $title,
        array $body,
        array $data = [],
        string $model = null,
        int $modelId = null,
        bool $saveDB = true
    ) {
        if (is_array($users)) {
            $userIds = $users;
            $users = User::select(['id', 'name', 'language'])
                ->whereIn('id', $userIds)
                ->get();
        }

        if (empty($users)) {
            return collect();
        }

        $saved = collect();

        foreach ($users as $user) {
            $language = $user->language ?? $language ?? 'en';
            $tokens = $this->deviceTokenService->getTokensForUser($user);
            $currentUnreadCount = HistoryNotification::where('user_id', $user->id)
                ->where('is_read', false)
                ->count();
            $badgeCount = $saveDB ? $currentUnreadCount + 1 : $currentUnreadCount;

            if (!empty($tokens)) {
                $this->firebaseService::sendBulkNotifications(
                    $tokens,
                    $title,
                    $body,
                    $data,
                    $badgeCount,
                    $language
                );
            }

            if ($saveDB) {
                $saved->push(
                    $this->saveNotification($user->id, $title, $body, $data, $model, $modelId)
                );
            }
        }

        return $saved;
    }

    protected function saveNotification(int $userId, array $title, array $body, array $data = [], string $model = null, int $modelId = null)
    {
        $query = [
            'user_id' => $userId,
            'model' => $model,
            'model_id' => $modelId,
        ];

        $existing = HistoryNotification::where($query)->first();
        if ($existing) {
            $existing->update([
                'title' => $title,
                'body' => $body,
                'data' => $data,
                'is_read' => false,
                'updated_at' => now(),
            ]);
            return $existing;
        }

        return HistoryNotification::create([
            'user_id' => $userId,
            'title' => $title,
            'body' => $body,
            'data' => $data,
            'is_read' => false,
            'model' => $model,
            'model_id' => $modelId
        ]);
    }

    public function getDelayMinutes(string $templateName): int
    {
        $template = $this->notificationTemplateQueries->findByColumn('name', $templateName);

        if (!$template || !$template->notification_configuration) {
            return false;
        }

        $config = strtolower(trim($template->notification_configuration));

        if (preg_match('/after\s+(\d+)\s+(minute|minutes)/', $config, $matches)) {
            return (int)$matches[1];
        }

        if (preg_match('/after\s+(\d+)\s+(hour|hours)/', $config, $matches)) {
            return (int)$matches[1] * 60;
        }

        if (preg_match('/after\s+(\d+)\s+(day|days)/', $config, $matches)) {
            return (int)$matches[1] * 24 * 60;
        }
        if (preg_match('/before\s+(\d+)\s+(minute|minutes)/', $config, $matches)) {
            return (int)$matches[1]; // negative to indicate "before"
        }

        if (preg_match('/before\s+(\d+)\s+(hour|hours)/', $config, $matches)) {
            return (int)$matches[1] * 60;
        }

        if (preg_match('/before\s+(\d+)\s+(day|days)/', $config, $matches)) {
            return (int)$matches[1] * 24 * 60;
        }

        return 5;
    }

    public function getDelayMinutesArray(string $templateName): array
    {
        $template = $this->notificationTemplateQueries->findByColumn('name', $templateName);

        if (!$template || empty($template->notification_configuration)) {
            return [];
        }

        $configs = explode(',', $template->notification_configuration);

        $delays = [];

        foreach ($configs as $config) {
            $config = strtolower(trim($config));

            if (preg_match('/after\s+(\d+)\s+(minute|minutes)/', $config, $matches)) {
                $delays[] = (int)$matches[1];
            } elseif (preg_match('/after\s+(\d+)\s+(hour|hours)/', $config, $matches)) {
                $delays[] = (int)$matches[1] * 60;
            } elseif (preg_match('/after\s+(\d+)\s+(day|days)/', $config, $matches)) {
                $delays[] = (int)$matches[1] * 24 * 60;
            } elseif (preg_match('/before\s+(\d+)\s+(minute|minutes)/', $config, $matches)) {
                $delays[] = (int)$matches[1];
            } elseif (preg_match('/before\s+(\d+)\s+(hour|hours)/', $config, $matches)) {
                $delays[] = (int)$matches[1] * 60;
            } elseif (preg_match('/before\s+(\d+)\s+(day|days)/', $config, $matches)) {
                $delays[] = (int)$matches[1] * 24 * 60;
            }
        }

        return $delays;
    }

    public static function humanReadableDuration(int $minutes): string
    {
        if ($minutes < 60) {
            return $minutes . ' minutes';
        }
        $hours = intdiv($minutes, 60);
        $mins = $minutes % 60;
        if ($hours < 24) {
            if ($mins > 0) {
                return $hours . ' hours ' . $mins . ' minutes';
            }

            return $hours . ' hours';
        }
        $days = intdiv($hours, 24);
        $remHours = $hours % 24;
        if ($remHours === 0) {
            return $days . ' days';
        }

        return $days . ' days & ' . $remHours . ' hours';
    }

    protected function processTemplate($template, array $templateData): array
    {
        $titleData = $template->getTranslations('title');
        $bodyData = $template->getTranslations('body');


        // Ensure keys exist
        $titleEn = (string)($titleData['en'] ?? '');
        $titleAr = (string)($titleData['ar'] ?? '');
        $bodyEn = (string)($bodyData['en'] ?? '');
        $bodyAr = (string)($bodyData['ar'] ?? '');

        // Replace placeholders in both languages
        foreach ($templateData as $key => $value) {
            $placeholder = '{{' . $key . '}}';
            $valueStr = is_scalar($value) ? (string)$value : json_encode($value);

            $titleEn = str_replace($placeholder, $valueStr, $titleEn);
            $bodyEn = str_replace($placeholder, $valueStr, $bodyEn);
            $titleAr = str_replace($placeholder, $valueStr, $titleAr);
            $bodyAr = str_replace($placeholder, $valueStr, $bodyAr);
        }

        $title = [
            'en' => $titleEn,
            'ar' => $titleAr,
        ];
        $body = [
            'en' => $bodyEn,
            'ar' => $bodyAr,
        ];
        return [
            $title,
            $body
        ];
    }

    public function sendNotificationFromTemplate(string $templateName, $user, array $templateData, array $notificationData, $model, $id, bool $saveDB = true): void
    {
        $template = $this->notificationTemplateQueries->findByColumn('name', $templateName);
        if (!$template) {
            return;
        }
        [$title, $body] = $this->processTemplate($template, $templateData);
        $this->sendToUser(
            $user,
            $title,
            $body,
            $notificationData,
            $model,
            $id,
            $saveDB
        );
    }

    public function sendBulkNotificationFromTemplate(string $templateName, $users, array $baseTemplateData, array $notificationData, $model, $id, bool $saveDB = true): void
    {
        $template = $this->notificationTemplateQueries->findByColumn('name', $templateName);
        if (!$template || $users->isEmpty()) {
            return;
        }

        $usersByLanguage = $users->groupBy(function ($user) {
            return $user->language ?? 'en';
        });
        foreach ($usersByLanguage as $language => $languageUsers) {
            [$title, $body] = $this->processTemplate($template, $baseTemplateData);
            $this->sendToManyUsers(
                $languageUsers,
                $title,
                $body,
                $notificationData,
                $model,
                $id,
                $saveDB
            );
        }
    }
}
== app/Services/Notifications/NotificationCase.php ==
<?php

namespace App\Services\Notifications;

enum NotificationCase: string
{
    case ORDER_SHIPPED = 'order_shipped';
    case ORDER_DELIVERED = 'order_delivered';
    case ORDER_CANCELLED = 'order_cancelled';
    case ORDER_COMPLETED = 'order_completed';
    case ORDER_REFUND = 'order_refund';
    case POINTS = 'points';
    case REFERRAL = 'referral';
    case PROMO_CODE = 'promo_code';
    case VOUCHER = 'voucher';
    case FLASH_SALE_PRODUCT = 'flash_sale_product';
    case BIRTHDAY_GIFT = 'birthday_gift';
    case FLASH_SALE_ENDING_PRODUCT = 'flash_sale_ending_product';
    case CART_ABANDONMENT = 'cart_abandonment';
    case WISHLIST_ITEM_DISCOUNT = 'wishlist_item_discount';
    case REORDER_REMINDER = 'reorder_reminder';
    case INACTIVITY_USERS = 'inactivity_users';
    case BACK_IN_STOCK_PRODUCT = 'back_in_stock_product';
    case PRODUCT_REVIEW_REMINDER = 'product_review_reminder';
    case ORDER_REVIEW = 'order_review';
}== app/Services/Notifications/FirebaseService.php ==
<?php

namespace App\Services\Notifications;

use App\Models\SettingKV;
use Kreait\Firebase\Factory;
use Kreait\Firebase\Messaging\CloudMessage;
use Kreait\Firebase\Messaging\Notification;
use Kreait\Firebase\Messaging\ApnsConfig;
use Kreait\Firebase\Exception\FirebaseException;
use Kreait\Firebase\Exception\MessagingException;

class FirebaseService
{
    protected static $messaging;

    protected static function init()
    {
        $settings = SettingKV::getAllAsObject();
        $config = $settings?->notification_config;
        if (!self::$messaging) {
            $factory = (new Factory)
                ->withServiceAccount($config);

            self::$messaging = $factory->createMessaging();
        }
    }

    public static function sendBulkNotifications(array $tokens, array $title, array $body, array $data = [], int $badge = 0, $language = 'en')
    {
        if (!SettingKV::getValue('notification_is_active', false)) {
            return false;
        }

        self::init();
        $singleLanguageBody = $body[$language];
        $singleLanguageTitle = $title[$language];
        $notification = Notification::create($singleLanguageTitle, $singleLanguageBody);
        $apnsConfig = ApnsConfig::fromArray([
            'headers' => [
                'apns-priority' => '10',
                'apns-push-type' => 'alert',
            ],
            'payload' => [
                'aps' => [
                    'alert' => [
                        'title' => $singleLanguageTitle,
                        'body'  => $singleLanguageBody,
                    ],
                    'sound' => 'default',
                    'badge' => $badge,
                    'content-available' => 1,
                    'mutable-content' => 1,
                ],
            ],
        ]);

        $message = CloudMessage::new()
            ->withNotification($notification)
            ->withData($data)
            ->withApnsConfig($apnsConfig);

        try {
            return self::$messaging->sendMulticast($message, $tokens);
        } catch (MessagingException $e) {
            return false;
        } catch (FirebaseException $e) {
            return false;
        }
    }
}
== app/Services/Notifications/DeviceTokenService.php ==
<?php

namespace App\Services\Notifications;

use App\Models\DeviceToken;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class DeviceTokenService
{
    public function registerToken(User $user, string $token): DeviceToken
    {
        $existingToken = DeviceToken::where('token', $token)->first();
        if ($existingToken) {
            $existingToken->update([
                'user_id' => $user->id,
                'last_used_at' => Carbon::now(),
                'is_active' => true,
            ]);
            return $existingToken;
        }
        return DeviceToken::create([
            'user_id' => $user->id,
            'token' => $token,
            'last_used_at' => Carbon::now(),
        ]);
    }

    public function getTokensForUser(User $user): array
    {
        return $user->deviceTokens()
            ->where('is_active', true)
            ->pluck('token')
            ->toArray();
    }

    public function getBulkTokensForUsers(Collection $users): array
    {
        $userIds = $users->pluck('id')->toArray();
        return DB::table('device_tokens')
            ->whereIn('user_id', $userIds)
            ->where('is_active', true)
            ->pluck('token')
            ->toArray();
    }

    public function getTokensForEmail(string $email): array
    {
        $user = User::where('email', $email)->first();

        if (!$user) {
            return [];
        }

        return $this->getTokensForUser($user);
    }

    public function inActiveToken(string $token): bool
    {
        $DeviceToken = DeviceToken::where('token', $token)->first();
        if (!$DeviceToken) {
            return false;
        }
        $DeviceToken->update([
            'is_active' => false,
            'last_used_at' => Carbon::now(),
        ]);
        return true;
    }
}
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== app/Observers listing ===\" && ls -la app/Observers/\necho \"=== app/Events ===\" && ls -la app/Events/ 2>/dev/null\necho \"=== app/Listeners ===\" && ls -la app/Listeners/ 2>/dev/null\necho \"=== app/Jobs ===\" && ls -la app/Jobs/ 2>/dev/null"
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== app/Observers listing ===
total 104
drwxr-xr-x@ 13 yossefashraf  staff   416 Aug 10 16:42 .
drwxr-xr-x@ 21 yossefashraf  staff   672 Aug  3 14:57 ..
-rw-r--r--@  1 yossefashraf  staff  1214 Jul 28 11:29 BranchObserver.php
-rw-r--r--@  1 yossefashraf  staff  1817 Mar 30 15:44 CartItemObserver.php
-rw-r--r--@  1 yossefashraf  staff  5569 Jul 20 17:21 CouponObserver.php
-rw-r--r--@  1 yossefashraf  staff  5294 Aug  6 11:01 FlashSaleObserver.php
-rw-r--r--@  1 yossefashraf  staff  1295 Aug 10 16:42 OrderObserver.php
-rw-r--r--@  1 yossefashraf  staff  3866 Jul 28 11:29 ProductObserver.php
-rw-r--r--@  1 yossefashraf  staff   595 Jul 28 11:29 ProductVariationObserver.php
-rw-r--r--@  1 yossefashraf  staff  2469 Mar 30 15:44 ReferralObserver.php
-rw-r--r--@  1 yossefashraf  staff  1230 Aug  3 14:57 ShopCategoryObserver.php
-rw-r--r--@  1 yossefashraf  staff  1834 Jul 28 11:29 UserObserver.php
-rw-r--r--@  1 yossefashraf  staff  1384 Mar 30 15:44 VoucherObserver.php
=== app/Events ===
=== app/Listeners ===
total 0
drwxr-xr-x@  2 yossefashraf  staff   64 Jun 29  2025 .
drwxr-xr-x@ 21 yossefashraf  staff  672 Aug  3 14:57 ..
=== app/Jobs ===
total 104
drwxr-xr-x@ 11 yossefashraf  staff    352 Aug  3 14:57 .
drwxr-xr-x@ 21 yossefashraf  staff    672 Aug  3 14:57 ..
-rw-r--r--@  1 yossefashraf  staff  19079 Aug  3 14:57 HandleOrderAfterCommit.php
-rw-r--r--@  1 yossefashraf  staff   2200 Jul 20 17:21 SendCartAbandonmentNotification.php
-rw-r--r--@  1 yossefashraf  staff   2102 Jul 20 17:21 SendFlashSaleEndingNotificationsJob.php
-rw-r--r--@  1 yossefashraf  staff   2933 Jul 20 17:21 SendFlashSaleNotification.php
-rw-r--r--@  1 yossefashraf  staff   2208 Jul 20 17:21 SendNewPromoCodeNotification.php
-rw-r--r--@  1 yossefashraf  staff   1513 Jul 20 17:21 SendOrderReviewNotification.php
-rw-r--r--@  1 yossefashraf  staff   2102 Jul 28 15:18 SendOrderUpdatedEmail.php
-rw-r--r--@  1 yossefashraf  staff   1486 Jul 20 17:21 SendPointsEarnedNotification.php
-rw-r--r--@  1 yossefashraf  staff   1691 Jul 20 17:21 SendWishlistItemDiscountNotification.php
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== ModuleResolver ===\" && find app -iname \"ModuleResolver*\" -exec cat {} \\;\necho \"=== SaleSucre Product model ===\" && find Modules/SaleSucre -iname \"Product.php\" -path \"*Models*\"\necho \"=== SaleSucre module.json / composer ===\" && find Modules/SaleSucre -maxdepth 1 -type f"
}
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== SaleSucre migrations for products table ===\" && find Modules/SaleSucre/database/migrations -iname \"*product*\" | sort\necho \"=== does SaleSucre have its own products table migration (create) ===\" \ngrep -rl \"Schema::create('products'\" Modules/SaleSucre/database/migrations/ database/migrations/ 2>/dev/null"
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== ModuleResolver ===
<?php

namespace App\Support;

use Illuminate\Support\Facades\View;

class ModuleResolver
{
    private const EXCLUDED_NAMES = ['Laravel', 'Titan', 'mysql', 'localhost'];

    public static function moduleName(): ?string
    {
        $domain = config('app.name');

        if (empty($domain) || in_array($domain, self::EXCLUDED_NAMES)) {
            return null;
        }

        return ucfirst(str_replace(' ', '', $domain));
    }

    /**
     * Resolve a class from the active module namespace.
     *
     * Accepts a relative path within the module (e.g. "Transformers\AllProductsResource")
     * and returns the fully-qualified class name if it exists inside the current module,
     * or null when no module is active / the class is not found there.
     */
    public static function resolve(string $relativePath): ?string
    {
        $moduleName = self::moduleName();

        if (!$moduleName) {
            return null;
        }

        $className = '\\Modules\\' . $moduleName . '\\' . ltrim(str_replace('/', '\\', $relativePath), '\\');

        return class_exists($className) ? $className : null;
    }

    /**
     * Resolve a module-namespaced view name.
     *
     * Accepts a default view name (e.g. "mobile.order.checkout") and returns
     * "{ModuleName}::{viewName}" if that view exists in the active module,
     * or null when no module is active / the view is not registered there.
     */
    public static function resolveView(string $viewName): ?string
    {
        $moduleName = self::moduleName();

        if (!$moduleName) {
            return null;
        }

        $namespacedView = "{$moduleName}::{$viewName}";

        return View::exists($namespacedView) ? $namespacedView : null;
    }
}
=== SaleSucre Product model ===
Modules/SaleSucre/app/Models/Product.php
=== SaleSucre module.json / composer ===
Modules/SaleSucre/vite.config.js
Modules/SaleSucre/package.json
Modules/SaleSucre/module.json
Modules/SaleSucre/composer.json
```

<sub>↳ نتيجة أداة:</sub>

```
=== SaleSucre migrations for products table ===
Modules/SaleSucre/database/migrations/2024_12_23_150607_create_ingredient_product_table.php
Modules/SaleSucre/database/migrations/2024_12_23_150608_add_ingredients_to_products_table.php
Modules/SaleSucre/database/migrations/2025_01_15_142926_create_product_in_stock_notifications_table.php
Modules/SaleSucre/database/migrations/2025_12_30_175730_add_is_two_day_delivery_to_products_table.php
=== does SaleSucre have its own products table migration (create) ===
database/migrations/2024_08_01_075801_create_products_table.php
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Observers/BranchObserver.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace App\Observers;
4	
5	use App\Models\Branch;
6	use App\Models\Product;
7	use App\Models\ProductVariation;
8	use Illuminate\Support\Facades\DB;
9	
10	class BranchObserver
11	{
12	    public function created(Branch $branch): void
13	    {
14	        $productIds = Product::withoutGlobalScopes()
15	            ->where('country_id', $branch->country_id)
16	            ->pluck('id');
17	
18	        if ($productIds->isNotEmpty()) {
19	            $branch->Products()->sync($productIds);
20	        }
21	
22	        $variations = ProductVariation::withoutGlobalScopes()
23	            ->whereIn('product_id', $productIds)
24	            ->get(['id', 'product_id']);
25	
26	        if ($variations->isNotEmpty()) {
27	            $data = $variations->map(fn($v) => [
28	                'branch_id'    => $branch->id,
29	                'product_id'   => $v->product_id,
30	                'variation_id' => $v->id,
31	                'is_available' => true,
32	                'created_at'   => now(),
33	                'updated_at'   => now(),
34	            ])->toArray();
35	
36	            DB::table('branch_products')->upsert(
37	                $data,
38	                ['branch_id', 'product_id', 'variation_id'],
39	                ['is_available', 'updated_at']
40	            );
41	        }
42	    }
43	}
44	
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== SaleSucre Product model content ===\" && cat Modules/SaleSucre/app/Models/Product.php"
}
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== app/Models/Product.php full ===\" && cat app/Models/Product.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== SaleSucre Product model content ===
<?php

namespace Modules\SaleSucre\Models;


use App\Models\ProductExtra;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use App\Models\Product as TitanProduct;

class Product extends TitanProduct
{
    public function ingredients()
    {
        return $this->belongsToMany(Ingredient::class, 'ingredient_product', 'product_id', 'ingredient_id');
    }

    public function extras(): BelongsToMany
    {
        return $this->belongsToMany(ProductExtra::class, 'product_specific_extras', 'product_id', 'product_extra_id');
    }
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== app/Models/Product.php full ===
<?php

namespace App\Models;

use App\Http\Traits\HasCountryScope;
use App\Http\Traits\Translatable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Translatable\HasTranslations;

class Product extends Model
{
    use HasFactory, HasTranslations, SoftDeletes, Translatable, HasCountryScope;
    protected $guarded = [];
    protected $casts = [
        "image" => "array",
        "gallery" => "array",
        "og_image" => "array",
        "facebook_image" => "array",
        "twitter_image" => "array",
        'dont_accept_cash_payment' => 'boolean',
        'extra_fields' => 'array',
    ];

    protected $translatable = [
        'ingredient_title',
        'ingredient_description',
        "name",
        "description",
        "short_description",
        "meta_title",
        "meta_description",
        "og_title",
        "og_description",
        "twitter_title",
        "twitter_description",
        "facebook_title",
        "facebook_description",
        'specifications',
    ];

    public function getModelName()
    {
        return 'Product';
    }

    public function ShopCategory()
    {
        return $this->belongsToMany(ShopCategory::class, 'shop_category_products', 'product_id', 'shop_category_id');
    }

    public function stockNotifications(): HasMany
    {
        return $this->hasMany(ProductInStockNotification::class);
    }

    public function categories()
    {
        return $this->belongsToMany(
            ShopCategory::class,
            'shop_category_products',     // Pivot table
            'product_id',                 // Foreign key for Product
            'shop_category_id'            // Foreign key for ShopCategory
        );
    }

    public function ProductImage()
    {
        return $this->hasMany(ProductImage::class);
    }

    public function reviews()
    {
        return $this->hasMany(Review::class);
    }

    public function attributes()
    {
        return $this->belongsToMany(Attribute::class, 'product_attributes');
    }

    public function bulkPricing()
    {
        return $this->hasMany(BulkPricing::class);
    }

    public function productTags(): HasMany
    {
        return $this->hasMany(ProductTag::class);
    }

    public function attributeValues(): BelongsToMany
    {
        return $this->belongsToMany(AttributeValue::class, 'product_attribute_values')
            ->withPivot('attribute_id');
    }

    public function ProductAttribute()
    {
        return $this->hasMany(ProductAttribute::class);
    }

    public function ProductAttributeValue()
    {
        return $this->hasMany(ProductAttributeValue::class);
    }

    public function productVariations()
    {
        return $this->hasMany(ProductVariation::class);
    }

    public function ProductReview()
    {
        return $this->hasMany(ProductReview::class);
    }

    public function orderItem(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    public function Branch(): BelongsToMany
    {
        return $this->belongsToMany(Branch::class, 'branch_products', 'product_id', 'branch_id');
    }

    public function BranchProducts(): HasMany
    {
        return $this->hasMany(BranchProducts::class);
    }

    public function extras(): BelongsToMany
    {
        return $this->belongsToMany(ProductExtra::class, 'product_specific_extras', 'product_id', 'product_extra_id');
    }

    public function relatedProducts()
    {
        return $this->belongsToMany(Product::class, 'related_products', 'product_id', 'related_product_id')
            ->where('status', 'published')
            ->where('in_stock', 1)
            ->where('is_active', 1);
    }

    public function wishlists(): HasMany
    {
        return $this->hasMany(Wishlist::class);
    }

    public function callout()
    {
        return $this->belongsTo(Callout::class);
    }

    public function bundleProducts(): BelongsToMany
    {
        return $this->belongsToMany(self::class, 'bundle_products', 'bundle_id', 'product_id');
    }
}
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== SaleSucre EditProduct.php context ===\" && sed -n '1,140p' Modules/SaleSucre/Filament/Resources/ProductResource/Pages/EditProduct.php | grep -n \"in_stock\\|notify\\|stockNotifications\\|BACK_IN_STOCK\" -A3 -B3"
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== SaleSucre EditProduct.php context ===
45-            }
46-        }
47-
48:        $oldStockStatus = $this->record->getOriginal('in_stock');
49:        $newStockStatus = $data['in_stock'];
50-        if (!$oldStockStatus && $newStockStatus) {
51:            $data['notify_customers_with_new_stock'] = true;
52-        }
53-
54-        $this->data = $data;
--
89-        }
90-        $settings = SettingKV::getAllAsObject();
91-        if (!$settings || $settings->email_is_customer_active) {
92:            if (isset($data['notify_customers_with_new_stock']) && $data['notify_customers_with_new_stock']) {
93-                $product = $this->record;
94:                $notifications = $product->stockNotifications()->get()->toArray();
95-
96-                foreach ($notifications as $notification) {
97-                    $mailData = [
--
103-                        )
104-                    ];
105-                    $mailSender = new EmailsCampaignMonitorService();
106:                    $htmlContent = View::make('emails.templates.customers.products.notify-me-mail', [
107-                        'sku' => $mailData['data']['sku'],
108-                        'name' => $mailData['data']['name'],
109-                        'email' => $mailData['data']['email'],
110-                    ])->render();
111-                    $mailResponse = $mailSender->sendEmail($mailData, $htmlContent);
112:                    $product->stockNotifications()->where('id', $notification['id'])->delete();
113-                    if (!$mailResponse->was_successful()) {
114-                        Log::error('Error sending email to customer', ['message' => $mailResponse->response->Message]);
115-                    }
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== SaleSucre ProductInStockNotification model ===\" && cat Modules/SaleSucre/app/Models/ProductInStockNotification.php\necho \"=== SaleSucre NotifyMeRequest ===\" && cat Modules/SaleSucre/app/Http/Requests/NotifyMeRequest.php\necho \"=== does SaleSucre have its own notifyMe controller/route ===\" \ngrep -rn \"notifyMe\\|NotifyMeRequest\" Modules/SaleSucre --include=\"*.php\""
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== SaleSucre ProductInStockNotification model ===
<?php

namespace Modules\SaleSucre\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class ProductInStockNotification extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     */
    protected $guarded = [];
}
=== SaleSucre NotifyMeRequest ===
<?php

namespace Modules\SaleSucre\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class NotifyMeRequest extends  FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'product_id' => 'required|integer',
            'email' => 'required|email|max:255',
        ];
    }
}
=== does SaleSucre have its own notifyMe controller/route ===
Modules/SaleSucre/app/Http/Requests/NotifyMeRequest.php:7:class NotifyMeRequest extends  FormRequest
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== HistoryNotification model ===\" && cat app/Models/HistoryNotification.php 2>/dev/null\necho \"=== config/database default connection check for modules ===\" && grep -n \"connection\" Modules/SaleSucre/config/*.php 2>/dev/null\nfind Modules/SaleSucre -iname \"*.php\" -path \"*config*\""
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== HistoryNotification model ===
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class HistoryNotification extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'title',
        'body',
        'data',
        'is_read',
        'read_at',
        'model',
        'model_id'
    ];

    protected $casts = [
        'title' => 'array',
        'body' => 'array',
        'data' => 'array',
        'is_read' => 'boolean',
        'read_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
=== config/database default connection check for modules ===
Modules/SaleSucre/config/config.php
```

## 🤖 كلود

## Research Findings: "Notify Me" Out-of-Stock Feature

### 1. Existing Eloquent model — YES, already exists (twice)
- `/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Models/ProductInStockNotification.php:7` — `class ProductInStockNotification extends Model` with `protected $guarded = []`. No relations defined on it (relation lives on `Product` instead).
- `/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/Modules/SaleSucre/app/Models/ProductInStockNotification.php:8` — duplicate class in the `Modules\SaleSucre\Models` namespace, also `guarded = []`, unused by any controller (see point 6).
- `Product::stockNotifications()` relation: `app/Models/Product.php:55` — `hasMany(ProductInStockNotification::class)`.

### 2. Existing controller/route — YES, fully wired end-to-end already
- Route: `routes/api.php:120` — `Route::post('/notifyMe', [ProductController::class, 'notifyMe']);` inside the country-scoped `products` group (so it's live at `/api/products/notifyMe` and `/api/{country_code}/products/notifyMe`).
- Controller: `app/Http/Controllers/Apis/ProductController.php:54-60` — `notifyMe(NotifyMeRequest $request)` delegates to the service and returns 422 on error / 200 on success.
- Form request: `app/Http/Requests/NotifyMeRequest.php` — validates `product_id` (required|integer) and `email` (required|email|max:255). No auth required (`authorize()` returns true) — this is anonymous/email-based, not tied to a logged-in user.
- Service: `app/Services/Implementation/ProductServiceImplementation.php:64-87` — `notifyMe($request)`:
  - 404-equivalent if product not found.
  - Blocks duplicate subscription: `$product->stockNotifications()->where('email', ...)->exists()`.
  - Otherwise creates `$product->stockNotifications()->create(['email' => ...])`.
- A near-identical `Modules/SaleSucre/app/Http/Requests/NotifyMeRequest.php` exists but is **dead code** — no controller or route in the SaleSucre module references it (confirmed via grep).

**Bottom line: the backend "subscribe to notify me" endpoint is already fully implemented and live.** What's missing is only the "branch is busy" trigger (see point 5) and whatever the mobile client needs.

### 3. How "out of stock" and "branch busy" are represented
- **Product stock**: `products.in_stock` (boolean-ish column, checked as `== 1`), plus per-variation `stock_status`/`manage_stock`/`stock_qtn`, and per-branch availability via `BranchProducts` (`branch_products` pivot: `is_available`, keyed by `branch_id`+`product_id`+`variation_id`).
- **Branch busy**: `branches.is_stock_available` — when `false`/`0` the branch is "busy"/shut down and can't take orders. Exposed to clients as the inverted flag `is_busy_branch` in:
  - `app/Http/Resources/BranchResource.php:30`
  - `app/Http/Resources/AreaResource.php:60`
  - `app/Http/Resources/DistrictResource.php:22`
  - `app/Http/Resources/AddressResource.php:56` (and SaleSucre mirrors at `Modules/SaleSucre/app/Http/Resources/Mobile/AddressResource.php:53` and `Modules/SaleSucre/Transformers/AddressResource.php:47`)
- Central availability logic lives in `app/Http/Traits/StockTrait.php` (used by `ProductServiceImplementation`): `isProductStockAvailable()`, `getStockProductForResources()`, `isProductAvailable()`, `filterAvailableProducts()`, `sortProductsByStockAvailability()`. This is the trait to reuse/extend for "should Notify Me show" logic — it already accounts for both product `in_stock` and branch `is_stock_available`.
- Admin toggling of branch busy status happens in Filament: `app/Filament/Resources/BranchProductsResource/Pages/ListBranchProducts.php:56-95` — buttons that set `$branch->is_stock_available = true/false` directly (no dedicated action class, no event dispatched).
- Product `in_stock` is edited directly on the Product resource/model; no dedicated "set out of stock" action class found — just a form field.

### 4. Existing customer-facing notification infrastructure — YES, mature system already in place
- `app/Services/Notifications/NotificationService.php` — central service: `sendToUser()`, `sendToManyUsers()`, `sendNotificationFromTemplate()`, `sendBulkNotificationFromTemplate()`. Persists to `HistoryNotification` (DB-backed in-app notification list) and pushes via Firebase.
- `app/Services/Notifications/FirebaseService.php` — FCM push via `kreait/firebase-php`, gated by `SettingKV::getValue('notification_is_active')`.
- `app/Services/Notifications/DeviceTokenService.php` — manages `device_tokens` table (register/deactivate tokens per user).
- `app/Services/Notifications/NotificationCase.php` — enum of notification "cases" used as the `data.case` payload for deep-linking in the app (e.g. `ORDER_SHIPPED`, `WISHLIST_ITEM_DISCOUNT`, **`BACK_IN_STOCK_PRODUCT`** already exists — value `back_in_stock_product`). There is **no `BRANCH_AVAILABLE`/`BRANCH_BUSY` case yet** — would need to be added for the branch-busy notify-me flow.
- `app/Models/HistoryNotification.php` — the in-app notifications table model (`user_id`, `title`, `body`, `data`, `is_read`, `model`, `model_id`).
- `app/Jobs/` — no queued job for stock notifications currently (`SendWishlistItemDiscountNotification`, `SendCartAbandonmentNotification`, etc. exist for other flows, but back-in-stock email/push is done synchronously inline, not queued — see point 5).
- No `app/Events` or `app/Listeners` directory content exists (Listeners dir is empty, Events dir doesn't exist) — the codebase does this via Model **Observers**, not Laravel events/listeners.

### 5. Where product-restock / branch-busy toggling currently fires notifications
- **Product back-in-stock is already fully implemented**, dual entry points:
  - `app/Observers/ProductObserver.php:32-99` (`updated()` hook, fires on every `Product::save()`): when `in_stock` flips from not-1 to 1, it (a) sends push+DB notification via `NotificationService::sendBulkNotificationFromTemplate('Back in Stock', ...)` to **wishlist** users using `NotificationCase::BACK_IN_STOCK_PRODUCT`, and (b) separately, if `email_is_customer_active` setting is on, loops `$product->stockNotifications()->get()`, renders `emails.templates.customers.products.notify-me-mail`, sends via `EmailsCampaignMonitorService`, and **deletes** the notification row on successful send (line 94). This is the exact table/model this feature request is about.
  - `Modules/SaleSucre/Filament/Resources/ProductResource/Pages/EditProduct.php:48-115` — duplicates similar logic specifically for the SaleSucre Filament admin save flow (sets a `notify_customers_with_new_stock` flag when `in_stock` flips 0→1, then does the same email loop + delete).
- **Branch busy status has NO such hook.** `app/Observers/BranchObserver.php` only implements `created()` (syncs new branch to existing products) — there is **no `updated()` method**, so nothing fires when `is_stock_available` toggles back to `true` in `ListBranchProducts.php`. This is the gap: for the "branch busy → notify me" half of the feature, you'd need to add an `updated()` hook to `BranchObserver` (or a dedicated event) that detects `is_stock_available` flipping 0→1 and notifies subscribed emails/wishlisted users, mirroring the `ProductObserver` pattern. Currently `product_in_stock_notifications` only supports product-level subscriptions (no `branch_id` column), so branch-busy notify-me would need either a new table/column or reuse via a synthetic per-branch product association — this needs a design decision.
- Notification sending in `ProductObserver` is synchronous (not dispatched as a queued Job), which could be a performance concern if you extend it — worth queuing for the branch-busy fan-out case.

### 6. SaleSucre module vs main app — SAME domain, shared table, not a separate tenant
- SaleSucre migrations never `Schema::create('products', ...)` — only additive migrations against the existing table: `Modules/SaleSucre/database/migrations/2024_12_23_150608_add_ingredients_to_products_table.php` and `2025_12_30_175730_add_is_two_day_delivery_to_products_table.php`. The actual `products` table is created once, in the main app: `database/migrations/2024_08_01_075801_create_products_table.php`.
- `Modules/SaleSucre/app/Models/Product.php` literally `extends TitanProduct` (`App\Models\Product as TitanProduct`), adding only `ingredients()`/`extras()` relations — same table, same connection, no override of `$table`.
- No separate DB connection is configured for SaleSucre (`Modules/SaleSucre/config/config.php` has no `connection` key).
- The two `product_in_stock_notifications` migrations (`database/migrations/2025_12_17_163302_...` and `Modules/SaleSucre/database/migrations/2025_01_15_142926_...`) create **the same table** — the main-app one guards with `if (Schema::hasTable(...)) return;` (idempotent), the SaleSucre one does not. Since SaleSucre's migration timestamp (2025_01_15) predates the main app's (2025_12_17), whichever module runs first creates the table and the second is a no-op/skip. This is fragile duplicate-migration debt worth flagging but functionally harmless today.
- **Module selection mechanism**: `app/Support/ModuleResolver.php` picks the active module by `config('app.name')` (i.e., `APP_NAME` env var determines whether the SaleSucre-specific overrides — views, resources — are used), not by tenant/database switching. So this is a "white-label brand flavor" pattern, not multi-tenancy — confirmed by `ProductObserver.php:62` (`ModuleResolver::resolve('Models\Product') ?? Product::class`) which picks SaleSucre's `Product` subclass only for notification model-type tagging when SaleSucre is the active brand.

**Implication for your implementation**: you can build against `App\Models\Product`, `App\Models\Branch`, `App\Models\ProductInStockNotification`, and `App\Http\Traits\StockTrait` once — SaleSucre inherits it for free via the shared table/model inheritance. You should also delete or at least not extend the orphaned `Modules/SaleSucre/app/Models/ProductInStockNotification.php` and its unused `NotifyMeRequest`, since they're dead duplicates of the main-app classes.
