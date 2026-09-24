# agent-aac37e50387674879

- **المشروع:** subagents
- **الجلسة:** `agent-aac37e50387674879`
- **من:** 2026-08-13T11:10:37.370Z → 2026-08-13T11:12:48.315Z
- **الرسائل:** 60

---

## 👤 إنت

This is a multi-tenant Laravel app (Titan core + Modules/{TenantName} per deployment, only one module active per deployment via APP_NAME env var, using nwidart/laravel-modules). I already know `Modules/SaleSucre/Services/Implementation/Mobile/OrderServiceImplementation.php` exists (legacy top-level layout, not under `app/`) and `App\Services\Implementation\Mobile\OrderServiceImplementation` exists as the core/shared default. I need to know EXACTLY how the app decides which one actually runs for a given HTTP request, read-only research only, no changes.

Please investigate and report:

1. Find every place `App\Services\Implementation\Mobile\OrderServiceImplementation` (the core class) is referenced/injected — e.g. `app/Http/Controllers/Apis/Mobile/OrderController.php` or wherever the mobile order-placement route is handled. Show exactly how it's resolved: plain constructor type-hint of the concrete class? Bound to an interface in a service provider? Resolved via `App::make()`/`app()` with a dynamic class string? Show the exact code.

2. Read `Modules/SaleSucre/Services/Implementation/Mobile/OrderServiceImplementation.php` in full — does it `extends App\Services\Implementation\Mobile\OrderServiceImplementation`, or is it a standalone class implementing some shared interface? What methods does it override?

3. Search the whole app (`app/`, `Modules/SaleSucre/app/Providers/*`, `bootstrap/providers.php`, any `AppServiceProvider.php`) for a container binding that swaps `App\Services\Implementation\Mobile\OrderServiceImplementation` for the module's version — e.g. `$this->app->bind(...)`, `$this->app->singleton(...)`, or a use of `ModuleResolver::resolve('Services\\Implementation\\Mobile\\OrderServiceImplementation')` somewhere that decides which concrete class actually gets instantiated per request. Show the exact binding code and which service provider it's in.

4. Same question but for `App\Http\Traits\CheckoutTrait` — is there any module-specific override/extension of this trait, or of any trait used by `Mobile\OrderServiceImplementation`? Check if `Modules/SaleSucre` has its own `CheckoutTrait` or similar.

5. Does `Modules/SaleSucre/Services/Implementation/Mobile/OrderServiceImplementation.php` have its own `placeOrder()` method that duplicates/reimplements the whole order-creation flow, or does it just add a couple of override methods on top of the parent?

6. Check `app/Providers/AppServiceProvider.php` (or wherever `ModuleResolver::resolve(...)` is used to swap Service/Implementation classes generally, similar to how `App\Models\Product` gets swapped for `Modules\SaleSucre\Models\Product`) — is there a generic mechanism, or is each swap hand-written per class?

Report organized by these 6 points, with exact file paths, exact code snippets (not paraphrased), and a clear final summary of the resolution mechanism: how does a request to the mobile order-placement API end up running SaleSucre-specific logic instead of (or in addition to) the core logic?

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rn \"OrderServiceImplementation\" app/ Modules/SaleSucre --include=\"*.php\" | grep -v \"vendor\""
}
```

<sub>↳ نتيجة أداة:</sub>

```
app/Http/Controllers/Apis/GetOrderController.php:9:use App\Services\Implementation\GetOrderServiceImplementation;
app/Http/Controllers/Apis/GetOrderController.php:21:    public function __construct(protected GetOrderServiceImplementation $getOrderServiceImplementation) {}
app/Http/Controllers/Apis/GetOrderController.php:25:        $data = $this->getOrderServiceImplementation->getOrders();
app/Http/Controllers/Apis/GetOrderController.php:35:        $data = $this->getOrderServiceImplementation->cancelOrderById($request->validated(), $id);
app/Http/Controllers/Apis/GetOrderController.php:45:        $data = $this->getOrderServiceImplementation->getOrderById($id);
app/Http/Controllers/Apis/GetOrderController.php:55:        $data = $this->getOrderServiceImplementation->getOrderByIdFromMyAccount($id);
app/Http/Controllers/Apis/GetOrderController.php:64:        $data = $this->getOrderServiceImplementation->placeOrder($request->validated());
app/Http/Controllers/Apis/Mobile/OrderController.php:10:use App\Services\Implementation\Mobile\OrderServiceImplementation;
app/Http/Controllers/Apis/Mobile/OrderController.php:18:    public function __construct(protected OrderServiceImplementation $orderServiceImplementation) {}
app/Http/Controllers/Apis/deliveryApp/OrderController.php:10:use App\Services\Implementation\deliveryApp\OrderServiceImplementation;
app/Http/Controllers/Apis/deliveryApp/OrderController.php:17:    public function __construct(protected OrderServiceImplementation $orderServiceImplementation) {}
app/Services/Implementation/GetOrderServiceImplementation.php:34:class GetOrderServiceImplementation
app/Services/Implementation/deliveryApp/OrderServiceImplementation.php:15:class OrderServiceImplementation
app/Services/Implementation/Mobile/OrderServiceImplementation.php:37:class OrderServiceImplementation
Modules/SaleSucre/app/Http/Controllers/Apis/Mobile/OrderController.php:7:use Modules\SaleSucre\Services\Implementation\Mobile\OrderServiceImplementation;
Modules/SaleSucre/app/Http/Controllers/Apis/Mobile/OrderController.php:11:    public function __construct(protected OrderServiceImplementation $orderServiceImplementation) {}
Modules/SaleSucre/Services/Implementation/OrderServiceImplementation.php:31:class OrderServiceImplementation implements PlaceOrderInterface
Modules/SaleSucre/Services/Implementation/Mobile/OrderServiceImplementation.php:30:class OrderServiceImplementation implements PlaceOrderInterface
Modules/SaleSucre/app/Http/Controllers/Apis/OrderController.php:7:use Modules\SaleSucre\Services\Implementation\OrderServiceImplementation;
Modules/SaleSucre/app/Http/Controllers/Apis/OrderController.php:12:    public function __construct(protected OrderServiceImplementation $orderServiceImplementation) {}
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "find . -path ./vendor -prune -o -iname \"*OrderServiceImplementation*\" -print 2>/dev/null"
}
```

<sub>↳ نتيجة أداة:</sub>

```
./app/Services/Implementation/GetOrderServiceImplementation.php
./app/Services/Implementation/deliveryApp/OrderServiceImplementation.php
./app/Services/Implementation/Mobile/OrderServiceImplementation.php
./Modules/SaleSucre/Services/Implementation/OrderServiceImplementation.php
./Modules/SkySaint/Services/Implementation/OrderServiceImplementation.php
./Modules/SallyHelmy/Services/Implementation/OrderServiceImplementation.php
./Modules/Axton/Services/Implementation/OrderServiceImplementation.php
./Modules/Exception/app/Services/Implementation/OrderServiceImplementation.php
./Modules/Exception/app/Services/Implementation/WpMobile/OrderServiceImplementation.php
./Modules/SaleSucre/Services/Implementation/Mobile/OrderServiceImplementation.php
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== Core Mobile OrderController ===\"; cat -n app/Http/Controllers/Apis/Mobile/OrderController.php\necho \"=== Module Mobile OrderController ===\"; cat -n Modules/SaleSucre/app/Http/Controllers/Apis/Mobile/OrderController.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== Core Mobile OrderController ===
     1	<?php
     2	
     3	namespace App\Http\Controllers\Apis\Mobile;
     4	
     5	use App\Http\Controllers\Controller;
     6	use App\Http\Requests\Mobile\Orders\CheckoutFromPreviewRequest;
     7	use App\Http\Requests\Mobile\Orders\OrderAgainRequest;
     8	use App\Http\Requests\Mobile\ReviewOrderRequest;
     9	use App\Http\Requests\OrderReviewRequest;
    10	use App\Services\Implementation\Mobile\OrderServiceImplementation;
    11	use App\Http\Resources\Mobile\OrdersResource;
    12	use App\Http\Resources\Mobile\SingleOrderResource;
    13	use Illuminate\Http\Request;
    14	
    15	
    16	class OrderController extends Controller
    17	{
    18	    public function __construct(protected OrderServiceImplementation $orderServiceImplementation) {}
    19	
    20	    public function getUserOrders(Request $request)
    21	    {
    22	        $data = $this->orderServiceImplementation->getUserOrders($request);
    23	
    24	        return $this->apiResponse(200, $data['message'], null, new OrdersResource($data['data']), $data['pagination']);
    25	    }
    26	
    27	    public function reviewOrder(ReviewOrderRequest $request)
    28	    {
    29	        $id = $request->route('id');
    30	        $data = $this->orderServiceImplementation->reviewOrder($id, $request->validated());
    31	
    32	        if ($data['error']) {
    33	            return $this->apiResponse(422, $data['message']);
    34	        }
    35	
    36	        return $this->apiResponse(200, $data['message']);
    37	    }
    38	
    39	    public function createTempOrder(OrderReviewRequest $request)
    40	    {
    41	        $jwtToken = $request->bearerToken();
    42	        $orderData = $request->validated();
    43	        $data = $this->orderServiceImplementation->createTempOrder($orderData, $jwtToken);
    44	        if ($data['error']) {
    45	            return $this->apiResponse(422, $data['message']);
    46	        }
    47	        return $this->apiResponse(200, $data['message'], null, $data['data']);
    48	    }
    49	
    50	    public function placeOrder(CheckoutFromPreviewRequest $request)
    51	    {
    52	        $data = $this->orderServiceImplementation->placeOrder($request->validated());
    53	        if ($data['error']) {
    54	            return $this->apiResponse(500, $data['message']);
    55	        }
    56	        return $this->apiResponse(200, $data['message'], null, $data['data']);
    57	    }
    58	
    59	    public function getTempOrder($token)
    60	    {
    61	        return $this->orderServiceImplementation->getTempOrder($token);
    62	    }
    63	
    64	    public function getCheckoutSections($token)
    65	    {
    66	        $data = $this->orderServiceImplementation->getCheckoutSections($token);
    67	        if ($data['error']) {
    68	            return $this->apiResponse(422, $data['message']);
    69	        }
    70	        return $this->apiResponse(200, $data['message'], null, $data['data']);
    71	    }
    72	
    73	    public function getOrderById(Request $request)
    74	    {
    75	        $id = $request->route('id');
    76	        $data = $this->orderServiceImplementation->getOrderById($id);
    77	        if ($data['error']) {
    78	            return $this->apiResponse(422, $data['message']);
    79	        }
    80	        return $this->apiResponse(200, $data['message'], null, new SingleOrderResource($data['data']));
    81	    }
    82	
    83	    public function getFailedCcOrderById(Request $request)
    84	    {
    85	        $id = $request->route('id');
    86	        $data = $this->orderServiceImplementation->getFailedCcOrderById($id);
    87	        if ($data['error']) {
    88	            return $this->apiResponse(422, $data['message']);
    89	        }
    90	        return $this->apiResponse(200, $data['message'], null, new SingleOrderResource($data['data']));
    91	    }
    92	
    93	    public function orderAgain(OrderAgainRequest $request)
    94	    {
    95	        $id = $request->route('id');
    96	        $data = $this->orderServiceImplementation->orderAgain($request->validated(), $id);
    97	        if ($data['error']) {
    98	            return $this->apiResponse(422, $data['message']);
    99	        }
   100	        return $this->apiResponse(200, $data['message'], null,  $data['data']);
   101	    }
   102	
   103	    public function getLatestCompletedOrder()
   104	    {
   105	        $data = $this->orderServiceImplementation->getLatestCompletedOrder();
   106	
   107	        return $this->apiResponse(200, $data['message'], null, $data['data']);
   108	    }
   109	}
=== Module Mobile OrderController ===
     1	<?php
     2	
     3	namespace Modules\SaleSucre\Http\Controllers\Apis\Mobile;
     4	
     5	use App\Http\Controllers\Controller;
     6	use App\Http\Requests\Mobile\Orders\CheckoutFromPreviewRequest;
     7	use Modules\SaleSucre\Services\Implementation\Mobile\OrderServiceImplementation;
     8	
     9	class OrderController extends Controller
    10	{
    11	    public function __construct(protected OrderServiceImplementation $orderServiceImplementation) {}
    12	
    13	    public function placeOrder(CheckoutFromPreviewRequest $request)
    14	    {
    15	        $result = $this->orderServiceImplementation->placeOrder($request->validated());
    16	        if ($result['error']) {
    17	            return $this->apiResponse(422, $result['message']);
    18	        }
    19	        return $this->apiResponse(200, $result['message'], null, $result['data']);
    20	    }
    21	}
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rn \"order\" routes/ Modules/SaleSucre/routes/ 2>/dev/null -i | grep -i mobile"
}
```

<sub>↳ نتيجة أداة:</sub>

```
routes/mobile.php:8:use App\Http\Controllers\Apis\Mobile\OrderController as MobileOrderController;
routes/mobile.php:89:        Route::group(['prefix' => 'orders'], function () use ($withNames) {
routes/mobile.php:91:                Route::get('/latest-completed', [MobileOrderController::class, 'getLatestCompletedOrder']);
routes/mobile.php:92:                Route::get('/my-orders', [MobileOrderController::class, 'getUserOrders']);
routes/mobile.php:93:                Route::get('/{id}', [MobileOrderController::class, 'getOrderById']);
routes/mobile.php:94:                Route::get('/failed/{id}', [MobileOrderController::class, 'getFailedCcOrderById']);
routes/mobile.php:96:                $checkoutRoute = Route::post('/checkout', [MobileOrderController::class, 'placeOrder']);
routes/mobile.php:99:                Route::post('/checkout/preview', [MobileOrderController::class, 'createTempOrder']);
routes/mobile.php:100:                Route::post('/{id}/again', [MobileOrderController::class, 'orderAgain']);
routes/mobile.php:101:                Route::put('/{id}/review', [MobileOrderController::class, 'reviewOrder']);
routes/mobile.php:103:            Route::get('/checkout/sections/{token}', [MobileOrderController::class, 'getCheckoutSections']);
routes/web.php:4:use App\Http\Controllers\Apis\Mobile\OrderController;
Modules/SaleSucre/routes/mobile.php:5:use Modules\SaleSucre\Http\Controllers\Apis\Mobile\OrderController;
Modules/SaleSucre/routes/mobile.php:13://   1. No prefix        → /api/orders/...     (Egypt, default country)
Modules/SaleSucre/routes/mobile.php:14://   2. {country_code}/  → /api/sa/orders/...  (country-specific)
Modules/SaleSucre/routes/mobile.php:21:    Route::group(["prefix" => "orders"], function () use ($withNames) {
Modules/SaleSucre/routes/mobile.php:23:            $checkout = Route::post('/checkout', [OrderController::class, 'placeOrder']);
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/routes/mobile.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	use App\Http\Controllers\Apis\Mobile\RewardController;
4	use App\Http\Middleware\SetCountryContext;
5	use Illuminate\Support\Facades\Route;
6	use App\Http\Controllers\Apis\Mobile\AuthController as MobileAuthController;
7	use App\Http\Controllers\Apis\Mobile\HistoryNotificationController;
8	use App\Http\Controllers\Apis\Mobile\OrderController as MobileOrderController;
9	use App\Http\Controllers\Apis\Mobile\CartItemController as MobileCartItemController;
10	use App\Http\Controllers\Apis\Mobile\FormController;
11	use App\Http\Controllers\Apis\Mobile\PageController as MobilePageController;
12	use App\Http\Controllers\Apis\Mobile\ProductController as MobileProductController;
13	use App\Http\Controllers\Apis\Mobile\ShopCategoryController as MobileShopCategoryController;
14	use App\Http\Controllers\Apis\Mobile\ReviewController as MobileReviewController;
15	use App\Http\Controllers\Apis\Mobile\UserController as MobileUserController;
16	use App\Http\Controllers\Apis\Mobile\WishlistController as MobileWishlistController;
17	use App\Http\Controllers\Apis\Mobile\SearchKeywordController;
18	use App\Http\Controllers\Apis\Mobile\SettingController as MobileSettingController;
19	use App\Http\Controllers\Apis\PaymentController;
20	
21	// =============================================================================
22	// Payment callback — fixed URL, no country prefix (same as payment routes in
23	// api.php — callback URLs are registered with the provider and must not change).
24	// =============================================================================
25	
26	Route::prefix('mobile/payment/mpgs')->group(function () {
27	    Route::any('/mobile/callback', [PaymentController::class, 'mpgsMobileCallback'])
28	        ->name('payment.mpgs.mobile.pay');
29	});
30	
31	// =============================================================================
32	// All country-scoped mobile routes.
33	//
34	// Registered TWICE:
35	//   1. No prefix        → /api/mobile/...        (Egypt, default country)
36	//   2. {country_code}/  → /api/sa/mobile/...     (country-specific)
37	//
38	// $withNames = true  on the first (no-prefix) registration so that named-route
39	// helpers (route('checkout.submit') etc.) continue to resolve to the default-
40	// country URLs, which is the expected behaviour.
41	// The country-prefixed registration omits names to avoid duplicate-name errors.
42	// =============================================================================
43	
44	$mobileCountryRoutes = function (bool $withNames = true) {
45	    Route::group(['prefix' => 'mobile'], function () use ($withNames) {
46	        Route::group(['prefix' => 'auth'], function () {
47	            Route::post('register', [MobileAuthController::class, 'register']);
48	            Route::post('/register/otp/verify', [MobileAuthController::class, 'verifyAccount']);
49	            Route::post('login', [MobileAuthController::class, 'login']);
50	            Route::post('login/otp/verify', [MobileAuthController::class, 'verifyLoginOTP']);
51	            Route::post('login/otp/resend', [MobileAuthController::class, 'resendLoginOTP']);
52	            Route::post('social-login', [MobileAuthController::class, 'socialLogin']);
53	
54	            Route::post('/register/otp/resend', [MobileAuthController::class, 'resendOTP']);
55	
56	            Route::post('/password/forget', [MobileAuthController::class, 'forgetPassword']);
57	            Route::post('/password/otp/verify', [MobileAuthController::class, 'verifyOTP']);
58	            Route::post('/password/reset', [MobileAuthController::class, 'resetPassword']);
59	            Route::middleware(['JwtMiddleware'])->group(function () {
60	                Route::post('/devices-token', [MobileAuthController::class, 'updateDevicesToken']);
61	                Route::post('/logout', [MobileAuthController::class, 'logout']);
62	                Route::post('/profile/complete', [MobileAuthController::class, 'completeProfile']);
63	                Route::get('/language', [MobileAuthController::class, 'getLanguage']);
64	                Route::put('/language', [MobileAuthController::class, 'updateLanguage']);
65	
66	                Route::delete('/account/delete', [MobileAuthController::class, 'deleteAccount']);
67	
68	                Route::put('social-login/referral', [MobileAuthController::class, 'setReferralCodeInSocialLogin']);
69	
70	                Route::post('/email/verify/otp/send', [MobileAuthController::class, 'sendOtpToVerifyEmail']);
71	                Route::post('/email/verify', [MobileAuthController::class, 'verifyEmail']);
72	
73	                Route::post('/phone/change/otp/send', [MobileAuthController::class, 'sendOTPToChangePhone']);
74	                Route::put('/phone/change', [MobileAuthController::class, 'changePhone']);
75	
76	                Route::group(['prefix' => 'notifications'], function () {
77	                    Route::get('/', [HistoryNotificationController::class, 'getAllNotifications']);
78	                    Route::post('/read/all', [HistoryNotificationController::class, 'markAllAsRead']);
79	                    Route::post('/read/{id}', [HistoryNotificationController::class, 'markAsRead']);
80	                    Route::get('/unread-count', [HistoryNotificationController::class, 'getUnreadCount']);
81	                });
82	            });
83	        });
84	
85	        Route::group(['prefix' => 'pages'], function () {
86	            Route::get('/{slug}', [MobilePageController::class, 'getPageBySlug'])->middleware('optionalLogin');
87	        });
88	
89	        Route::group(['prefix' => 'orders'], function () use ($withNames) {
90	            Route::middleware(['JwtMiddleware'])->group(function () use ($withNames) {
91	                Route::get('/latest-completed', [MobileOrderController::class, 'getLatestCompletedOrder']);
92	                Route::get('/my-orders', [MobileOrderController::class, 'getUserOrders']);
93	                Route::get('/{id}', [MobileOrderController::class, 'getOrderById']);
94	                Route::get('/failed/{id}', [MobileOrderController::class, 'getFailedCcOrderById']);
95	
96	                $checkoutRoute = Route::post('/checkout', [MobileOrderController::class, 'placeOrder']);
97	                if ($withNames) $checkoutRoute->name('checkout.submit');
98	
99	                Route::post('/checkout/preview', [MobileOrderController::class, 'createTempOrder']);
100	                Route::post('/{id}/again', [MobileOrderController::class, 'orderAgain']);
101	                Route::put('/{id}/review', [MobileOrderController::class, 'reviewOrder']);
102	            });
103	            Route::get('/checkout/sections/{token}', [MobileOrderController::class, 'getCheckoutSections']);
104	        });
105	
106	        Route::group(['prefix' => 'products'], routes: function () {
107	            Route::get('filters', [MobileProductController::class, 'getGlobalFilters']);
108	            Route::get('all', [MobileProductController::class, 'pagination']);
109	            Route::get('{id}/related', [MobileProductController::class, 'getRelatedProducts']);
110	            Route::get('/{id}/{branch_id?}', [MobileProductController::class, 'getById']);
111	        });
112	
113	        Route::group(['prefix' => 'reviews'], routes: function () {
114	            Route::get('/', [MobileReviewController::class, 'getAllReviews']);
115	            Route::middleware(['JwtMiddleware'])->group(function () {
116	                Route::post('/', [MobileReviewController::class, 'create']);
117	            });
118	        });
119	
120	        Route::group(['prefix' => 'points'], routes: function () {
121	            Route::middleware(['JwtMiddleware'])->group(function () {
122	                Route::get('/', [MobileUserController::class, 'getCurrentPoints']);
123	                Route::get('/history', [MobileUserController::class, 'getPointsWithHistory']);
124	            });
125	        });
126	
127	        Route::group(['prefix' => 'wallet'], routes: function () {
128	            Route::middleware(['JwtMiddleware'])->group(function () {
129	                Route::get('/history', [MobileUserController::class, 'getWalletHistories']);
130	            });
131	        });
132	
133	        Route::group(['prefix' => 'cart'], routes: function () use ($withNames) {
134	            Route::middleware(['JwtMiddleware'])->group(function () use ($withNames) {
135	                $getAll = Route::get('/', [MobileCartItemController::class, 'getAllCart']);
136	                $add    = Route::post('/', [MobileCartItemController::class, 'addToCart']);
137	                $update = Route::put('/{id}', [MobileCartItemController::class, 'updateCartItem']);
138	                $delete = Route::delete('/{id}', [MobileCartItemController::class, 'deleteCartItem']);
139	
140	                if ($withNames) {
141	                    $getAll->name('cart.getAll');
142	                    $add->name('cart.add');
143	                    $update->name('cart.update');
144	                    $delete->name('cart.delete');
145	                }
146	
147	                Route::get('/related', [MobileCartItemController::class, 'getRelatedCartItems']);
148	                Route::post('/bulk', [MobileCartItemController::class, 'bulkStore']);
149	                Route::post('/calculate', [MobileCartItemController::class, 'calculateCart']);
150	                Route::delete('/clear', [MobileCartItemController::class, 'clearCart']);
151	            });
152	        });
153	
154	        Route::group(['prefix' => 'wishlists'], routes: function () {
155	            Route::middleware(['JwtMiddleware'])->group(function () {
156	                Route::get('/', [MobileWishlistController::class, 'getWishlists']);
157	                Route::post('/', [MobileWishlistController::class, 'createWishlist']);
158	                Route::delete('/', [MobileWishlistController::class, 'deleteWishlist']);
159	            });
160	        });
161	
162	        Route::group(['prefix' => 'search'], function () {
163	            Route::get('/', [SearchKeywordController::class, 'pagination']);
164	            Route::post('/', [SearchKeywordController::class, 'search']);
165	            Route::middleware(['JwtMiddleware'])->group(function () {
166	                Route::get('/recent', [SearchKeywordController::class, 'getRecent']);
167	            });
168	        });
169	
170	        Route::group(['prefix' => 'shopCategories'], function () {
171	            Route::get('/{id}', [MobileShopCategoryController::class, 'getShopCategoryByID']);
172	        });
173	
174	        Route::group(['prefix' => 'user'], routes: function () {
175	            Route::middleware(['JwtMiddleware'])->group(function () {
176	                Route::get('/coupon', [MobileUserController::class, 'getUserCoupons']);
177	            });
178	        });
179	
180	        Route::group(['prefix' => 'forms'], function () {
181	            Route::middleware(['JwtMiddleware'])->group(function () {
182	                Route::post('/contact-us', [FormController::class, 'storeContactUs']);
183	            });
184	        });
185	
186	        Route::group(['prefix' => 'rewards'], function () {
187	            Route::get('/', [RewardController::class, 'pagination']);
188	        });
189	
190	        Route::group(['prefix' => 'setting'], function () {
191	            Route::get('/workingHours', [MobileSettingController::class, 'getWorkingHours']);
192	        });
193	    });
194	};
195	
196	// Registration 1: No prefix → Egypt (default country), names assigned
197	Route::middleware([SetCountryContext::class])->group(fn() => $mobileCountryRoutes(true));
198	
199	// Registration 2: /{country_code}/ prefix → country-specific, no duplicate names
200	Route::prefix('{country_code}')
201	    ->where(['country_code' => '[a-z]{2,3}'])
202	    ->middleware([SetCountryContext::class])
203	    ->group(fn() => $mobileCountryRoutes(false));
204	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/Modules/SaleSucre/routes/mobile.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	use App\Http\Middleware\SetCountryContext;
4	use Illuminate\Support\Facades\Route;
5	use Modules\SaleSucre\Http\Controllers\Apis\Mobile\OrderController;
6	use Modules\SaleSucre\Http\Controllers\Apis\Mobile\ProductController;
7	use Modules\SaleSucre\app\Http\Controllers\Apis\Mobile\AddressController;
8	
9	// =============================================================================
10	// All country-scoped SaleSucre mobile routes.
11	//
12	// Registered TWICE:
13	//   1. No prefix        → /api/orders/...     (Egypt, default country)
14	//   2. {country_code}/  → /api/sa/orders/...  (country-specific)
15	//
16	// Names are only assigned on the first (no-prefix) registration to prevent
17	// duplicate-name errors from the second registration.
18	// =============================================================================
19	
20	$mobileCountryRoutes = function (bool $withNames = true) {
21	    Route::group(["prefix" => "orders"], function () use ($withNames) {
22	        Route::middleware(['JwtMiddleware'])->group(function () use ($withNames) {
23	            $checkout = Route::post('/checkout', [OrderController::class, 'placeOrder']);
24	            if ($withNames) $checkout->name('mobile.checkout.submit');
25	        });
26	    });
27	
28	    Route::group(["prefix" => "/products"], function () {
29	        Route::middleware(['JwtMiddleware'])->group(function () {
30	            Route::get('/most-purchased', [ProductController::class, 'getMostPurchasedProducts']);
31	        });
32	    });
33	
34	    Route::group(["prefix" => "address"], function () {
35	        Route::middleware(['JwtMiddleware'])->group(function () {
36	            Route::post('/', [AddressController::class, 'createAddress']);
37	            Route::put('/{id}', [AddressController::class, 'updateAddress']);
38	        });
39	    });
40	};
41	
42	// Registration 1: No prefix → Egypt (default country), names assigned
43	Route::middleware([SetCountryContext::class])->group(fn() => $mobileCountryRoutes(true));
44	
45	// Registration 2: /{country_code}/ prefix → country-specific, no duplicate names
46	Route::prefix('{country_code}')
47	    ->where(['country_code' => '[a-z]{2,3}'])
48	    ->middleware([SetCountryContext::class])
49	    ->group(fn() => $mobileCountryRoutes(false));
50	
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rln \"routes/mobile.php\\|routes/mobile\\.php\\|mobile.php\" bootstrap/ app/Providers/ Modules/SaleSucre/app/Providers/ 2>/dev/null\necho \"---\"\nfind . -path ./vendor -prune -o -iname \"RouteServiceProvider.php\" -print 2>/dev/null"
}
```

<sub>↳ نتيجة أداة:</sub>

```
bootstrap/app.php
app/Providers/RouteServiceProvider.php
Modules/SaleSucre/app/Providers/RouteServiceProvider.php
---
./app/Providers/RouteServiceProvider.php
./Modules/Exception/app/Providers/RouteServiceProvider.php
./Modules/AbuAuf/app/Providers/RouteServiceProvider.php
./Modules/SkySaint/app/Providers/RouteServiceProvider.php
./Modules/Test/app/Providers/RouteServiceProvider.php
./Modules/SallyHelmy/app/Providers/RouteServiceProvider.php
./Modules/Axton/app/Providers/RouteServiceProvider.php
./Modules/Ninecrimes/app/Providers/RouteServiceProvider.php
./Modules/kouider/app/Providers/RouteServiceProvider.php
./Modules/Asn/app/Providers/RouteServiceProvider.php
./Modules/SaleSucre/app/Providers/RouteServiceProvider.php
./Modules/SmartLight/app/Providers/RouteServiceProvider.php
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/RouteServiceProvider.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace App\Providers;
4	
5	// use Illuminate\Support\ServiceProvider;
6	use Illuminate\Support\Facades\Route;
7	use Illuminate\Foundation\Support\Providers\RouteServiceProvider as ServiceProvider;
8	
9	
10	class RouteServiceProvider extends ServiceProvider
11	{
12	    /**
13	     * Register services.
14	     */
15	    public function register(): void
16	    {
17	        //
18	    }
19	
20	    /**
21	     * Bootstrap services.
22	     */
23	    public function boot(): void
24	    {
25	        $this->mapModuleRoutes();
26	    }
27	
28	    protected function mapModuleRoutes()
29	    {
30	        // Module Name
31	        $module = config('app.name');
32	
33	        // Skip if module is null or in the excluded list
34	        if ($module === null || in_array($module, ['Laravel', 'Titan', 'localhost', 'mysql'])) {
35	            return;
36	        }
37	
38	        // Make sure $module is a string before proceeding
39	        $module = (string) $module;
40	
41	        // Module Path
42	        $modulePath = module_path($module);
43	
44	        // Web Routes
45	        $webRoutesPath = $modulePath . '/routes/web.php';
46	        if (file_exists($webRoutesPath)) {
47	            Route::middleware('web')
48	                ->namespace("Modules\\$module\\Controllers")
49	                ->group($webRoutesPath);
50	        }
51	
52	        // API Routes
53	        $apiRoutesPath = $modulePath . '/routes/api.php';
54	        if (file_exists($apiRoutesPath)) {
55	            Route::prefix('api')
56	                ->middleware('api')
57	                ->namespace("Modules\\$module\\Controllers")
58	                ->group($apiRoutesPath);
59	        }
60	
61	        $modulePrefix = strtolower(str_replace('-', '', (string) $module));
62	
63	        $mobileRoutesPath = $modulePath . '/routes/mobile.php';
64	
65	        if (file_exists($mobileRoutesPath)) {
66	            Route::prefix("api/{$modulePrefix}/mobile")
67	                ->middleware('api')
68	                ->namespace("Modules\\{$module}\\Controllers")
69	                ->group($mobileRoutesPath);
70	        }
71	    }
72	}
73	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/Modules/SaleSucre/app/Providers/RouteServiceProvider.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\SaleSucre\Providers;
4	
5	use Illuminate\Support\Facades\Route;
6	use Illuminate\Foundation\Support\Providers\RouteServiceProvider as ServiceProvider;
7	
8	class RouteServiceProvider extends ServiceProvider
9	{
10	    protected string $name = 'SaleSucre';
11	
12	    /**
13	     * Called before routes are registered.
14	     *
15	     * Register any model bindings or pattern based filters.
16	     */
17	    public function boot(): void
18	    {
19	        parent::boot();
20	    }
21	
22	    /**
23	     * Define the routes for the application.
24	     */
25	    public function map(): void
26	    {
27	        $this->mapApiRoutes();
28	        $this->mapWebRoutes();
29	        $this->mapMobileRoutes();
30	    }
31	
32	    /**
33	     * Define the "web" routes for the application.
34	     *
35	     * These routes all receive session state, CSRF protection, etc.
36	     */
37	    protected function mapWebRoutes(): void
38	    {
39	        Route::middleware('web')->group(module_path($this->name, '/routes/web.php'));
40	    }
41	
42	    /**
43	     * Define the "api" routes for the application.
44	     *
45	     * These routes are typically stateless.
46	     */
47	    protected function mapApiRoutes(): void
48	    {
49	        Route::middleware('api')->prefix('api')->name('api.')->group(module_path($this->name, '/routes/api.php'));
50	    }
51	
52	    /**
53	     * Define the "mobile" routes for the application.
54	     *
55	     * These routes are typically stateless.
56	     */
57	    protected function mapMobileRoutes(): void
58	    {
59	        Route::middleware('api')->prefix('api/salesucre/mobile')->group(module_path($this->name, '/routes/mobile.php'));
60	    }
61	}
62	
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -n \"mobile\\|withRouting\\|Module\" /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/bootstrap/app.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
13:$mobileRoutePath = __DIR__ . '/../routes/mobile.php';
16:if (file_exists($mobileRoutePath)) {
17:    $apiRoutes[] = $mobileRoutePath;
21:    ->withRouting(
25:            ->when(file_exists(__DIR__ . '/../routes/mobile.php'), function ($routes) {
26:                return $routes->push(__DIR__ . '/../routes/mobile.php');
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rln \"ModuleResolver\" /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/Modules/SaleSucre 2>/dev/null"
}
```

<sub>↳ نتيجة أداة:</sub>

```
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/Filament/AdminPanelProvider.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Models/Order.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Filament/Resources/SettingResource.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/OrderBulkChangeStatusTrait.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleProductResource.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Support/ModuleResolver.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/PageResource.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/ShopCategoryResource.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/AllProductsResource.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/AddressResource.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/AttributeResource.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Components/ProductVariationResource.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/ProductResource.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/ShopCategoryResource.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/HeaderResource.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Observers/ProductObserver.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Payment/MpgsService.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Queries/ProductQueries.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Filament/FilamentHelper.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Payment/GeideaService.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Queries/AddressQueries.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Queries/RfqQueries.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Export/SimpleProductsExport.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Implementation/Mobile/OrderServiceImplementation.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Import/ProductVariationImport.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Import/WooCommerceProductVariationImport.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Export/VariableProductsExport.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Import/WooCommerceProductImport.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Import/ProductImport.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Import/CustomerImport.php
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "find /Users/yossefashraf/Documents/CodexMitchDesigns/Titan -iname \"ModuleResolver.php\" -not -path \"*/vendor/*\""
}
```

<sub>↳ نتيجة أداة:</sub>

```
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Support/ModuleResolver.php
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Support/ModuleResolver.php"
}
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Implementation/Mobile/OrderServiceImplementation.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace App\Support;
4	
5	use Illuminate\Support\Facades\View;
6	
7	class ModuleResolver
8	{
9	    private const EXCLUDED_NAMES = ['Laravel', 'Titan', 'mysql', 'localhost'];
10	
11	    public static function moduleName(): ?string
12	    {
13	        $domain = config('app.name');
14	
15	        if (empty($domain) || in_array($domain, self::EXCLUDED_NAMES)) {
16	            return null;
17	        }
18	
19	        return ucfirst(str_replace(' ', '', $domain));
20	    }
21	
22	    /**
23	     * Resolve a class from the active module namespace.
24	     *
25	     * Accepts a relative path within the module (e.g. "Transformers\AllProductsResource")
26	     * and returns the fully-qualified class name if it exists inside the current module,
27	     * or null when no module is active / the class is not found there.
28	     */
29	    public static function resolve(string $relativePath): ?string
30	    {
31	        $moduleName = self::moduleName();
32	
33	        if (!$moduleName) {
34	            return null;
35	        }
36	
37	        $className = '\\Modules\\' . $moduleName . '\\' . ltrim(str_replace('/', '\\', $relativePath), '\\');
38	
39	        return class_exists($className) ? $className : null;
40	    }
41	
42	    /**
43	     * Resolve a module-namespaced view name.
44	     *
45	     * Accepts a default view name (e.g. "mobile.order.checkout") and returns
46	     * "{ModuleName}::{viewName}" if that view exists in the active module,
47	     * or null when no module is active / the view is not registered there.
48	     */
49	    public static function resolveView(string $viewName): ?string
50	    {
51	        $moduleName = self::moduleName();
52	
53	        if (!$moduleName) {
54	            return null;
55	        }
56	
57	        $namespacedView = "{$moduleName}::{$viewName}";
58	
59	        return View::exists($namespacedView) ? $namespacedView : null;
60	    }
61	}
62	
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace App\Services\Implementation\Mobile;
4	
5	use App\Enums\OrderStatus;
6	use App\Http\Resources\Mobile\SingleOrderResource;
7	use App\Http\Resources\Mobile\SingleCartItemResource;
8	use App\Http\Resources\PaymentMethodResource;
9	use App\Http\Traits\ActivityTrait;
10	use App\Http\Traits\CheckoutTrait;
11	use App\Http\Traits\ParseUserAgentTrait;
12	use App\Http\Traits\StockTrait;
13	use App\Models\Address;
14	use App\Models\BranchProducts;
15	use App\Models\Product;
16	use App\Services\FlashSale\FlashSaleService;
17	use App\Services\Implementation\Mobile\CartItemServiceImplementation as CartItemServiceImplementationMobile;
18	use App\Services\Queries\OrderQueries;
19	use App\Services\Queries\ProductQueries;
20	use App\Services\Queries\UserQueries;
21	use App\Services\WhatsApp\WhatsappService;
22	use Illuminate\Support\Facades\Auth;
23	use Illuminate\Support\Facades\DB;
24	use Illuminate\Support\Facades\Log;
25	use Illuminate\Support\Str;
26	use Exception;
27	use App\Services\Queries\BranchQueries;
28	use App\Services\Payment\PaymentContext;
29	use App\Services\Payment\PaymentResponse;
30	use App\Services\Queries\AddressQueries;
31	use App\Services\Queries\PaymentMethodQueries;
32	use App\Support\ModuleResolver;
33	use Carbon\Carbon;
34	use App\Services\CountryContext;
35	use App\Services\Queries\SettingQueries;
36	
37	class OrderServiceImplementation
38	{
39	    use ActivityTrait, CheckoutTrait, ParseUserAgentTrait, StockTrait;
40	
41	    public function __construct(
42	        protected BranchProducts $branchProducts,
43	        protected BranchQueries $branchQueries,
44	        protected OrderQueries $orderQueries,
45	        protected UserQueries $userQueries,
46	        protected ProductQueries $productQueries,
47	        protected AddressQueries $addressQueries,
48	        protected CartItemServiceImplementationMobile $cartItemServiceImplementationMobile,
49	        protected WhatsappService $whatsappService,
50	        protected PaymentMethodQueries $paymentMethodQueries,
51	        protected SettingQueries $settingsQueries,
52	        protected FlashSaleService $flashSaleService
53	    ) {}
54	
55	    public function getUserOrders($request)
56	    {
57	        $conditions = $request->get('conditions', []);
58	        $limit = (int) $request->get('limit', 15);
59	        $page = (int) $request->get('page', 1);
60	        $skip = (int) $request->get('skip', 0);
61	        $conditions['user_id'] = Auth::id();
62	        $conditions['status'] = ['!=', OrderStatus::PENDING->value];
63	
64	        $orders = $this->orderQueries->getUserOrders($conditions, $limit, $page, $skip, 'new_arrivals');
65	        $pagination = [
66	            'total' => $orders->total(),
67	            'count' => $orders->count(),
68	            'per_page' => $orders->perPage(),
69	            'current_page' => $orders->currentPage(),
70	            'total_pages' => $orders->lastPage(),
71	        ];
72	
73	        return [
74	            'message' => 'Orders fetched successfully',
75	            'data' => $orders,
76	            'error' => false,
77	            'pagination' => $pagination
78	        ];
79	    }
80	
81	    public function placeOrder($orderData)
82	    {
83	        try {
84	            return DB::transaction(function () use ($orderData) {
85	                $orderData = $this->parseUserAgent($orderData);
86	                $previewUuid = $orderData['uuid'];
87	                $preview = $this->orderQueries->findCheckoutPreviewByToken($previewUuid);
88	                if (!$preview) {
89	                    return [
90	                        'error' => true,
91	                        'message' => 'checkout_session_not_found',
92	                        'data' => []
93	                    ];
94	                }
95	                $previewData = json_decode($preview->data, true);
96	                $orderData = array_merge($previewData, [
97	                    'uuid'        => $previewUuid,
98	                    'user_agent'  => $orderData['user_agent'],
99	                    'device_info' => $orderData['device_info'],
100	                    'payment'     => $orderData['payment'],
101	                    'coupon'      => $previewData['coupon'] ?? null,
102	                ]);
103	
104	                $order_date = Carbon::parse($orderData['shipping']['date']);
105	                $customer = $this->userQueries->findById(Auth::id());
106	
107	                $createOrderData = [
108	                    'notes' => isset($orderData['notes']) ? strip_tags($orderData['notes']) : null,
109	                    'date' => $order_date->format('Y-m-d H:i:s'),
110	                    'user_id' => Auth::id(),
111	                    'uuid' => $orderData['uuid'],
112	                    'source' => 'mobile-application',
113	                    'user_agent' => $orderData['user_agent'],
114	                    'device_info' => $orderData['device_info'],
115	                    'created_at' => now()
116	                ];
117	                $order = $this->orderQueries->create($createOrderData);
118	
119	                // 2. Add Order Items
120	                $branch_id = $orderData['shipping']['branch_id'] ?? null;
121	                $orderSubAmount = 0;
122	                $cartItems = $customer->cartItems()->with('cartItemExtra')->get();
123	
124	                foreach ($cartItems as $item) {
125	                    $quantity = (int) $item->quantity;
126	                    $variationId = $item->product_variation_id;
127	                    $productId = $item->product_id;
128	                    $extras = $item->cartItemExtra->pluck('id')->toArray();
129	
130	                    $product_type = (isset($variationId) && !empty($variationId)) ? 'variable' : 'simple';
131	                    $variation = null;
132	
133	                    if ($product_type == 'variable') {
134	                        $variation = $this->productQueries->getVariationById($variationId);
135	                    }
136	                    $product = $this->productQueries->getProductById($productId);
137	
138	                    if (!$product->is_active || $product->status != 'published') {
139	                        DB::rollBack();
140	                        return [
141	                            'error' => true,
142	                            'message' => "Product {$product->name} is no longer available"
143	                        ];
144	                    }
145	
146	                    // Stock Check
147	                    $isProductStockAvailable = $this->isProductStockAvailable($product, $quantity, $branch_id, $variationId);
148	                    if (!$isProductStockAvailable) {
149	                        DB::rollBack();
150	                        return [
151	                            'error' => true,
152	                            'message' => "Product {$product->name} is out of stock"
153	                        ];
154	                    }
155	
156	                    $flashSale = $this->flashSaleService->applicableSale($product, $variation?->id);
157	                    $flashSalePrice = $flashSale ? $this->flashSaleService->price($product, $variation?->id) : null;
158	                    $price = $flashSalePrice ?? (!empty($variation) ? $variation->sale_price ?? $variation->regular_price : $product->sale_price ?? $product->price);
159	                    $createItem = [
160	                        'order_id' => $order->id,
161	                        'product_id' => $product->id,
162	                        'product_variation_id' => $variation->id ?? null,
163	                        'price' => $price,
164	                        'flash_sale_id' => $flashSalePrice !== null ? $flashSale?->id : null,
165	                        'quantity' => $quantity,
166	                        'total_amount' => $price * $quantity,
167	                    ];
168	                    $createdOrderItem = $this->orderQueries->createOrderItem($order, $createItem);
169	                    $orderSubAmount += $createItem['total_amount'];
170	
171	                    if (!empty($extras)) {
172	                        $createdOrderItem->productExtra()->attach($extras);
173	                        $extrasPrice = $createdOrderItem->productExtra()->sum('price') * $quantity;
174	                        $orderSubAmount += $extrasPrice;
175	                        $createdOrderItem->total_amount += $extrasPrice;
176	                        $createdOrderItem->save();
177	                    }
178	
179	                    // Stock Update
180	                    if ($createdOrderItem) {
181	                        if ($product_type == 'variable') {
182	                            if ($variation->manage_stock == 1) {
183	                                $variation->stock_qtn -= $quantity;
184	                                $variation->save();
185	                            }
186	                        } else {
187	                            if ($product->manage_stock == 1) {
188	                                $product->stock_qtn -= $quantity;
189	                                $product->save();
190	                            }
191	                        }
192	                    }
193	                }
194	
195	                // 3. Shipping Data
196	                $shipping = $orderData['shipping'];
197	                $shipping_type = $shipping['type'];
198	                $country_id = $this->addressQueries->findFirstCountry()->id;
199	                $shipping_fees = 0;
200	                $deliveryAddress = null;
201	                $area_id = null;
202	                $district_id = null;
203	
204	                if ($shipping_type == 'delivery') {
205	                    if (isset($shipping['address_id'])) {
206	                        $deliveryAddress = $this->addressQueries->getAddressById($shipping['address_id'], Auth::id());
207	                    } else {
208	                        $deliveryAddress = $this->addressQueries->updateOrCreateUserAddress(
209	                            Auth::id(),
210	                            ['user_id' => Auth::id()],
211	                            [
212	                                'country_id' => $country_id,
213	                                'city_id' => $shipping['address_info']['city_id'],
214	                                'area_id' => $shipping['address_info']['area_id'],
215	                                'district_id' => $shipping['address_info']['district_id'] ?? null,
216	                                'name' => $shipping['address_info']['name'],
217	                                'street' => $shipping['address_info']['street'],
218	                                'building_type' => $shipping['address_info']['building_type'] ?? '',
219	                                'building_number' => $shipping['address_info']['building_number'] ?? '',
220	                                'floor' => $shipping['address_info']['floor'] ?? '',
221	                                'apartment_number' => $shipping['address_info']['apartment_number'] ?? '',
222	                            ]
223	                        );
224	                    }
225	
226	                    $branch = $deliveryAddress->District?->branch;
227	                    if (!$branch) {
228	                        $areaBranches = $deliveryAddress->Area->branches;
229	                        $branch = $areaBranches->where('is_main', 1)->first() ?? $areaBranches->first();
230	                    }
231	                    $branch_id = $branch->id;
232	                    $districtRate = $deliveryAddress->District?->rate;
233	                    if ($districtRate > 0) {
234	                        $shipping_fees = $districtRate;
235	                    } else {
236	                        $shipping_fees = $deliveryAddress->Area?->rate > 0 ? $deliveryAddress->Area->rate : $deliveryAddress->City?->rate;
237	                    }
238	                    $this->mirrorAddressData($order, $deliveryAddress);
239	                } else {
240	                    $branch_id = $shipping['branch_id'] ?? null;
241	                    $area_id = $shipping['area_id'] ?? null;
242	                    $district_id = $shipping['district_id'] ?? null;
243	                }
244	
245	                $order->update([
246	                    'subtotal' => $orderSubAmount,
247	                    'shipping_fees' => $shipping_fees,
248	                    'total_amount' => $orderSubAmount + $shipping_fees,
249	                ]);
250	                // 5. Traits
251	                $order = $this->applyOrderOffer($order);
252	                $order = $this->applyTaxes($order);
253	                if (isset($orderData['coupon'])) {
254	                    try {
255	                        $order = $this->applyCoupon($order, $orderData['coupon']);
256	                    } catch (Exception $e) {
257	                        DB::rollBack();
258	                        return [
259	                            'error' => true,
260	                            'message' => $e->getMessage(),
261	                        ];
262	                    }
263	                }
264	                if (isset($orderData['gift'])) {
265	                    $order = $this->applyIsGift($order, $orderData['gift']);
266	                }
267	
268	                // 6. Payment Method
269	                $payment = $orderData['payment'];
270	                $paymentMethodCode = $payment['method'];
271	                $paymentMethod = $this->paymentMethodQueries->findByColumn('code', $paymentMethodCode);
272	
273	                $orderUpdateData = [
274	                    'number' => str_pad($order->id, 7, '0', STR_PAD_LEFT),
275	                    'delivery_type' => $shipping_type,
276	                    'address_id' => $deliveryAddress?->id,
277	                    'branch_id' => $branch_id,
278	                    'area_id' => $deliveryAddress?->area_id ?? $area_id,
279	                    'district_id' => $deliveryAddress?->district_id ?? $district_id,
280	                    'taxes' => 0,
281	                    'shipping_fees' => $order->shipping_fees,
282	                    'time_slot' => isset($shipping['time_slot']) ? $shipping['time_slot'] : null,
283	                    'total_amount' => $order->total_amount,
284	                    'payment_method_id' => $paymentMethod->id,
285	                    'is_mobile' => true,
286	                ];
287	
288	                $paymentContext = new PaymentContext($paymentMethodCode);
289	                $response = $paymentContext->pay($order, $payment, $orderUpdateData);
290	
291	                $paymentResponse = PaymentResponse::from($response);
292	                if ($paymentResponse->isError()) {
293	                    Log::error('Payment Method Error : ', ['trace' => $paymentResponse->getError()]);
294	                    DB::rollBack();
295	                    return [
296	                        'error' => true,
297	                        'message' => $paymentResponse->getMessage(),
298	                        'data' => []
299	                    ];
300	                }
301	
302	                // 7. Finalize
303	                $responseData = $paymentResponse->toResponseData(new SingleOrderResource($order));
304	
305	                $this->clearCart(Auth::id());
306	                $this->orderQueries->deleteTempOrder($orderData['uuid']);
307	                $this->activityCreateOrder($order);
308	
309	                return [
310	                    'error' => false,
311	                    'message' => 'order_created_successfully',
312	                    'data' => $responseData
313	                ];
314	            });
315	        } catch (Exception $e) {
316	            Log::error('Order Creation Error: ' . $e->getMessage(), ['trace' => $e->getTraceAsString()]);
317	
318	            return [
319	                'error' => true,
320	                'message' => 'error_creation_order',
321	                'data' => []
322	            ];
323	        }
324	    }
325	
326	    public function createTempOrder($orderData, $jwt_token)
327	    {
328	        $uuid = Str::uuid();
329	        $orderData['uuid'] = $uuid;
330	        $orderData['user_id'] = Auth::id();
331	        $orderData['lang'] = $orderData['lang'] ?? 'en';
332	        $customer = $this->userQueries->findById(Auth::id());
333	
334	        if (isset($orderData['payment']['wallet_used']) && (int) $orderData['payment']['wallet_used'] > 0) {
335	            $orderData['payment']['wallet_discount'] = true;
336	        }
337	        $cartItemsCount = $customer->cartItems()->count();
338	
339	        if ($cartItemsCount === 0) {
340	            return [
341	                'error' => true,
342	                'message' => 'Your cart is empty. Please add items before placing an order.',
343	                'data' => []
344	            ];
345	        }
346	
347	        $orderData['items'] = $customer->cartItems();
348	        $CheckProductsInCart = $this->productsInCart($orderData);
349	        if ($CheckProductsInCart) {
350	            return [
351	                'error' => true,
352	                'message' => 'Some products in the cart are not available.',
353	                'data' => []
354	            ];
355	        }
356	
357	        $cartItemsProductsIDs = $customer->cartItems()->pluck('product_id');
358	        $itemsDoNotAcceptCashPayment = Product::whereIn('id', $cartItemsProductsIDs)->where('dont_accept_cash_payment', 1)->count();
359	        $orderData['doNotAcceptCashPayment'] = $itemsDoNotAcceptCashPayment > 0 ? true : false;
360	
361	        $orderData['acceptWalletPaymentMethod'] = $customer->wallet >= $orderData['payment']['total_amount'];
362	        if ($orderData['acceptWalletPaymentMethod']) {
363	            $orderData['wallet_balance'] = $customer->wallet;
364	        }
365	
366	        $this->orderQueries->createTempOrder([
367	            'token' => $uuid,
368	            'data' => json_encode($orderData),
369	            'jwt_token' => $jwt_token
370	        ]);
371	
372	        return [
373	            'error' => false,
374	            'message' => 'Temp order created successfully',
375	            'data' => [
376	                'url'   => config('services.frontend.url') . '/payment-webview?lang=' . $orderData['lang'] . '&token=' . $uuid,
377	            ]
378	        ];
379	    }
380	
381	    public function getTempOrder($token)
382	    {
383	        $preview = $this->orderQueries->findCheckoutPreviewByToken($token);
384	        if (!$preview) {
385	            return [
386	                'error' => true,
387	                'message' => 'Temp order not found',
388	                'data' => []
389	            ];
390	        }
391	        $data = json_decode($preview->data, true);
392	
393	        $user = $this->userQueries->findById($data['user_id'], ['cartItems.product.productVariations', 'Address']);
394	        $shipping_type = $data['shipping']['type'];
395	        $address = null;
396	        if ($shipping_type == 'delivery') {
397	            if (isset($data['shipping']['address_id'])) {
398	                $address = $user->Address->where('id', $data['shipping']['address_id'])->first();
399	                if ($address) {
400	                    $address->load(['city', 'area']);
401	                }
402	            } else {
403	                if (isset($data['shipping']['address_info'])) {
404	                    $addressInfo = $data['shipping']['address_info'];
405	                    $address = new Address($addressInfo);
406	                    $address->city_id = $addressInfo['city_id'] ?? null;
407	                    $address->area_id = $addressInfo['area_id'] ?? null;
408	                    $address->district_id = $addressInfo['district_id'] ?? null;
409	                }
410	            }
411	        }
412	        $branch = $shipping_type == 'local_pickup' ? $this->branchQueries->findById($data['shipping']['branch_id'], ['areas']) : null;
413	        $payment = $data['payment'];
414	        $cartItems = $user->cartItems;
415	        $jwtToken = $preview->jwt_token;
416	        $ccPaymentMethod = $this->paymentMethodQueries->findByColumn('code', 'cc');
417	        $codPaymentMethod = $this->paymentMethodQueries->findByColumn('code', 'cod');
418	        $networkPaymentMethod = $this->paymentMethodQueries->findByColumn('code', 'network');
419	        $walletPaymentMethod = $this->paymentMethodQueries->findByColumn('code', 'wallet');
420	
421	        $viewName = $this->resolveCheckoutView();
422	
423	        return view($viewName, compact('data', 'user', 'address', 'branch', 'cartItems', 'payment', 'jwtToken', 'ccPaymentMethod', 'codPaymentMethod', 'networkPaymentMethod', 'walletPaymentMethod'));
424	    }
425	
426	    private function resolveCheckoutView(): string
427	    {
428	        $defaultView = 'mobile.order.checkout';
429	        return ModuleResolver::resolveView($defaultView) ?? $defaultView;
430	    }
431	
432	    public function getCheckoutSections(string $token): array
433	    {
434	        $preview = $this->orderQueries->findCheckoutPreviewByToken($token);
435	        if (!$preview) {
436	            return [
437	                'error' => true,
438	                'message' => 'Checkout session not found',
439	                'data' => []
440	            ];
441	        }
442	
443	        $data = json_decode((string) $preview->data, true);
444	        // if ($data['user_id'] !== Auth::id()) {
445	        //     return [
446	        //         'error' => true,
447	        //         'message' => 'Unauthorized',
448	        //         'data' => []
449	        //     ];
450	        // }
451	
452	        $country = app(CountryContext::class)->get();
453	        $currency    = $this->settingsQueries->getFieldByKeyName('default_currency');
454	        $lang        = $data['lang'] ?? 'en';
455	        $payment     = $data['payment'];
456	        $payment['currency'] = $currency;
457	        $hasGift     = isset($data['gift']);
458	        $noCash      = (bool) ($data['doNotAcceptCashPayment'] ?? false);
459	        $acceptWallet = (bool) ($data['acceptWalletPaymentMethod'] ?? false);
460	
461	        // --- Payment methods from DB ---
462	        $paymentConditions = ['status' => 'active'];
463	        if ($noCash) {
464	            $paymentConditions['exclude']['code'][] = 'cod';
465	        }
466	        if (!$acceptWallet) {
467	            $paymentConditions['exclude']['code'][] = 'wallet';
468	        }
469	        $paymentConditions['in'] = [
470	            'code' => match (strtolower($country->code)) {
471	                'eg'  => ['cc', 'cod', 'wallet'],
472	                'uae' => ['network_international', 'cod', 'wallet']
473	            },
474	        ];
475	        $paymentMethods = $this->paymentMethodQueries->getAllWithCond($paymentConditions);
476	
477	        // --- Delivery section ---
478	        $shippingType    = $data['shipping']['type'];
479	        $deliverySection = [
480	            'type'    => $shippingType,
481	            'address' => null,
482	            'branch'  => null,
483	            'date'    => $data['shipping']['date'],
484	        ];
485	        if ($shippingType === 'delivery') {
486	            $address = null;
487	            $user    = $this->userQueries->findById($data['user_id'], ['Address']);
488	            if (isset($data['shipping']['address_id'])) {
489	                $address = $user->Address()->where('id', $data['shipping']['address_id'])->first();
490	            } elseif (isset($data['shipping']['address_info'])) {
491	                $address = new Address($data['shipping']['address_info']);
492	            }
493	            if (isset($address->branch_id) && $address->branch_id !== null) {
494	                $branch = $this->branchQueries->findById($address->branch_id);
495	            }
496	            $area = $branch->areas()->first() ?? $address->Area;
497	            $deliverySection['address'] = [
498	                'label'        => $address->name,
499	                'street'       => $address->street,
500	                'area'         => $area?->name ?? '',
501	                'city'         => $area?->City->name ?? $address->City->name,
502	                'full_address' => implode(', ', array_filter([$address->street, $area?->name ?? '', ($area?->City->name ?? $address->City->name)])),
503	            ];
504	        } else {
505	            $branchId = $data['shipping']['branch_id'];
506	            $branch = $this->branchQueries->findById($branchId);
507	            $deliverySection['branch'] = [
508	                'name' => $branch->name,
509	            ];
510	        }
511	
512	        // --- Gift section ---
513	        $giftSection = null;
514	        if ($hasGift) {
515	            $giftSection = [
516	                'recipient_name'  => $data['gift']['gift_recipient_name'],
517	                'recipient_phone' => $data['gift']['gift_recipient_phone']['country_code'] . $data['gift']['gift_recipient_phone']['number'],
518	            ];
519	        }
520	
521	        return [
522	            'error'   => false,
523	            'message' => 'Checkout sections fetched successfully',
524	            'data'    => [
525	                'lang'            => $lang,
526	                'jwtToken'        => $preview->jwt_token,
527	                'uuid'            => $data['uuid'],
528	                'payment_methods' => PaymentMethodResource::collection($paymentMethods),
529	                'delivery'        => $deliverySection,
530	                'gift'            => $giftSection,
531	                'payment_summary' => $payment,
532	            ],
533	        ];
534	    }
535	
536	    public function getOrderById($id)
537	    {
538	        $order = $this->orderQueries->findById($id);
539	        if ($order && $order->user_id == Auth::id()) {
540	            return [
541	                'error' => false,
542	                'message' => 'Order fetched successfully',
543	                'data' => $order
544	            ];
545	        }
546	        return [
547	            'error' => true,
548	            'message' => 'Order Not Found',
549	            'data' => []
550	        ];
551	    }
552	
553	    public function getFailedCcOrderById($id)
554	    {
555	        $order = $this->orderQueries->findById($id, ['orderItems', 'orderItems.productExtra']); //getSingleData
556	        $orderData = $order;
557	        if ($order && $order->status == 'pending') {
558	            if ($order && $order->user_id == Auth::user()->id) {
559	                $items = $order->orderItems;
560	                foreach ($items as $item) {
561	                    $cartItemData = [
562	                        'product_id' => $item->product_id,
563	                        'product_variation_id' => $item->product_variation_id,
564	                        'quantity' => $item->quantity,
565	                        'extras' => $item->productExtra->pluck('id')->toArray(),
566	                        'is_mobile' => 1,
567	                    ];
568	                    $data = $this->cartItemServiceImplementationMobile->addToCart($cartItemData);
569	                    if ($data['error']) {
570	                        return [
571	                            'error' => true,
572	                            'message' => 'Some items could not added to cart',
573	                            'data' => []
574	                        ];
575	                    }
576	                }
577	                $order->delete(); // delete the not needed order
578	                return [
579	                    'error' => false,
580	                    'message' => 'Cart recreated successfully and order details returned successfully',
581	                    'data' => $orderData
582	                ];
583	            }
584	            return [
585	                'error' => true,
586	                'message' => 'Order not found',
587	                'data' => []
588	            ];
589	        }
590	        return [
591	            'error' => true,
592	            'message' => 'This order has no retry attempts',
593	            'data' => []
594	        ];
595	    }
596	
597	    public function getLatestCompletedOrder()
598	    {
599	        $user = Auth::user();
600	
601	        $lastOrder = $user->order
602	            ->where('status', 'completed')
603	            ->where('is_showed_for_mobile_bottom_sheet', false)
604	            ->sortByDesc('created_at')
605	            ->first();
606	
607	        if (!$lastOrder) {
608	            return [
609	                'error' => false,
610	                'message' => __('no_orders_found'),
611	                'data' => null,
612	            ];
613	        }
614	
615	        $lastOrder->update(['is_showed_for_mobile_bottom_sheet' => true]);
616	        $allOrders = $user->order;
617	        foreach ($allOrders as $order) {
618	            $order->update(['is_showed_for_mobile_bottom_sheet' => true]);
619	        }
620	        return [
621	            'error' => false,
622	            'data' => [
623	                'order_id' => $lastOrder->id,
624	                'order_number' => $lastOrder->number,
625	                'rewarded_points' => $lastOrder->gained_points,
626	            ],
627	            'message' => __('data_retrieved_successfully'),
628	        ];
629	    }
630	
631	    public function orderAgain($cartAction, $orderId)
632	    {
633	        try {
634	            $order = $this->orderQueries->findById($orderId);
635	
636	            if (!$order || $order->user_id !== Auth::id()) {
637	                return [
638	                    'error' => true,
639	                    'message' => 'Order not found',
640	                    'data' => []
641	                ];
642	            }
643	
644	            $result = $this->reorderItems($order, $cartAction);
645	
646	            if ($result['success']) {
647	                return [
648	                    'error' => false,
649	                    'message' => 'Items added to cart successfully',
650	                    'data' => $result['items']
651	                ];
652	            }
653	            return [
654	                'error' => true,
655	                'message' => $result['reasons'] ?? 'Failed to add items to cart',
656	                'data' => []
657	            ];
658	        } catch (Exception $e) {
659	            Log::error('Order Again Error: ' . $e->getMessage(), ['trace' => $e->getTraceAsString()]);
660	            return [
661	                'error' => true,
662	                'message' => 'Something went wrong while processing your request.',
663	                'data' => []
664	            ];
665	        }
666	    }
667	
668	    public function reorderItems($order, $cartAction)
669	    {
670	        if ($cartAction['cart_action'] === 'replace') {
671	            $this->cartItemServiceImplementationMobile->clearCart();
672	        }
673	
674	        if ($order->delivery_type == 'delivery' && $order->address_id) {
675	            $address = $this->addressQueries->findById($order->address_id, ['City', 'Area']);
676	            if (!$address) {
677	                return [
678	                    'success' => false,
679	                    'reason' => 'Invalid delivery address'
680	                ];
681	            }
682	        } elseif ($order->branch_id) {
683	            $branch = $this->branchQueries->findById($order->branch_id);
684	            if (!$branch || !$branch->is_active || (isset($branch->is_stock_available) && !$branch->is_stock_available)) {
685	                return [
686	                    'success' => false,
687	                    'reason' => 'Selected branch is not available'
688	                ];
689	            }
690	        }
691	        $orderItems = $order->orderItems()->with(['product', 'productExtra', 'productVariation'])->get();
692	
693	        $results = [
694	            'reasons' => [],
695	            'success' => true,
696	            'items' => []
697	        ];
698	        $addedItems = [];
699	        foreach ($orderItems as $item) {
700	            $reason = $this->verifyProduct($item, $order->branch_id);
701	            if (!$reason) {
702	                $cartItemData = [
703	                    'user_id' => Auth::id(),
704	                    'product_id' => $item->product_id,
705	                    'product_variation_id' => $item->product_variation_id,
706	                    'quantity' => $item->quantity,
707	                ];
708	
709	                $createdCartItem = $this->cartItemServiceImplementationMobile->addToCart($cartItemData);
710	                $result = SingleCartItemResource::make($createdCartItem['data']);
711	                $result['reason'] = null;
712	                $addedItems[] = $result;
713	            } else {
714	                $results['reasons'][] = $reason;
715	            }
716	        }
717	        $results['items'] = $addedItems;
718	        if (!empty($results['reasons'])) {
719	            $results['reasons'] = 'The products ' . implode(',', $results['reasons']) . ' are out of stock for now';
720	        }
721	
722	        if (count($results['items']) === 0) {
723	            $results['success'] = false;
724	            $results['reasons'] = $results['reasons'] ?? 'No items could be added to cart';
725	        }
726	
727	        return $results;
728	    }
729	
730	    public function verifyProduct($item, $branchId)
731	    {
732	        $product = $this->productQueries->getProductById($item->product_id);
733	
734	        if (!$product) {
735	            return 'Product not found or inactive';
736	        }
737	
738	        if (!$product->is_active || $product->status !== 'published') {
739	            return $product->name;
740	        }
741	
742	        if ($item->product_variation_id) {
743	            $variation = $item->productVariation;
744	            if (!$variation) {
745	                return $product->name;
746	            }
747	
748	            $branchProduct = $this->branchProducts->where('product_id', $item->product_id)
749	                ->where('variation_id', $item->product_variation_id)
750	                ->where('branch_id', $branchId)
751	                ->first();
752	
753	            if (!$variation->stock_status || ($branchProduct && !$branchProduct->is_available)) {
754	                return $product->name;
755	            }
756	
757	            if ($variation->manage_stock == 1) {
758	                if ($branchProduct && $branchProduct->is_available == 0) {
759	                    return $product->name;
760	                } elseif ($variation->stock_qtn < $item->quantity) {
761	                    return $product->name;
762	                }
763	            } elseif ($branchProduct && $branchProduct->is_available == 0) {
764	                return $product->name;
765	            }
766	        } else {
767	            $branchProduct = $this->branchProducts->where('product_id', $item->product_id)
768	                ->where('branch_id', $branchId)
769	                ->whereNull('variation_id')
770	                ->first();
771	            if ($product->in_stock != 1) {
772	                return $product->name;
773	            }
774	            if ($product->manage_stock != 1) {
775	                return null;
776	            }
777	            if ($branchProduct && $branchProduct->is_available == 0) {
778	                return $product->name;
779	            } elseif ($product->stock_qtn < $item->quantity) {
780	                return $product->name;
781	            } else {
782	                return $product->name;
783	            }
784	        }
785	
786	        return null;
787	    }
788	
789	    public function reviewOrder($id, $request)
790	    {
791	        $order = $this->orderQueries->findById($id);
792	        if (!$order || $order->user_id != Auth::id()) {
793	            return [
794	                'error' => true,
795	                'message' => 'order_not_found',
796	                'data' => []
797	            ];
798	        }
799	
800	        if ($order->status != 'completed') {
801	            return [
802	                'error' => true,
803	                'message' => 'order_not_complete',
804	                'data' => []
805	            ];
806	        }
807	
808	        $order->orderReview()->updateOrCreate([
809	            'order_id' => $order->id,
810	        ], [
811	            'rating' => $request['rating'],
812	            'review' => $request['review']
813	        ]);
814	
815	        return [
816	            'error' => false,
817	            'message' => 'review_submitted_successfully',
818	            'data' => [$order->orderReview]
819	        ];
820	    }
821	}
822	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/Modules/SaleSucre/Services/Implementation/Mobile/OrderServiceImplementation.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Modules\SaleSucre\Services\Implementation\Mobile;
4	
5	use App\Http\Resources\Mobile\SingleOrderResource;
6	use App\Http\Traits\ActivityTrait;
7	use App\Http\Traits\ApiResponseTrait;
8	use App\Http\Traits\CheckoutTrait;
9	use App\Http\Traits\ParseUserAgentTrait;
10	use App\Interfaces\PlaceOrderInterface;
11	use App\Services\FlashSale\FlashSaleService;
12	use App\Services\Implementation\ProductServiceImplementation;
13	use App\Services\Payment\PaymentContext;
14	use App\Services\Payment\PaymentResponse;
15	use App\Services\Queries\AddressQueries;
16	use App\Services\Queries\BranchQueries;
17	use App\Services\Queries\CityQueries;
18	use App\Services\Queries\OrderQueries;
19	use App\Services\Queries\PaymentMethodQueries;
20	use App\Services\Queries\ProductQueries;
21	use App\Services\Queries\SettingQueries;
22	use App\Services\Queries\UserQueries;
23	use App\Services\WhatsApp\WhatsappService;
24	use Carbon\Carbon;
25	use Exception;
26	use Illuminate\Support\Facades\Auth;
27	use Illuminate\Support\Facades\DB;
28	use Illuminate\Support\Facades\Log;
29	
30	class OrderServiceImplementation implements PlaceOrderInterface
31	{
32	    use ApiResponseTrait, ActivityTrait, ParseUserAgentTrait, CheckoutTrait;
33	
34	    public function __construct(
35	        protected OrderQueries $orderQueries,
36	        protected ProductServiceImplementation $productServiceImplementation,
37	        protected ProductQueries $productQueries,
38	        protected SettingQueries $settingQueries,
39	        protected UserQueries $customerQueries,
40	        protected AddressQueries $addressQueries,
41	        protected CityQueries $cityQueries,
42	        protected BranchQueries $branchQueries,
43	        protected PaymentMethodQueries $paymentMethodsQueries,
44	        protected WhatsappService $whatsappService,
45	        protected FlashSaleService $flashSaleService,
46	    ) {}
47	
48	    public function placeOrder($orderData)
49	    {
50	        try {
51	            return DB::transaction(function () use ($orderData) {
52	                $orderData = $this->parseUserAgent($orderData);
53	                $previewUuid = $orderData['uuid'];
54	                $preview = $this->orderQueries->findCheckoutPreviewByToken($previewUuid);
55	                if (!$preview) {
56	                    return [
57	                        'error' => true,
58	                        'message' => 'checkout_session_not_found',
59	                        'data' => []
60	                    ];
61	                }
62	                $previewData = json_decode($preview->data, true);
63	                $orderData = array_merge($previewData, [
64	                    'uuid'        => $previewUuid,
65	                    'user_agent'  => $orderData['user_agent'],
66	                    'device_info' => $orderData['device_info'],
67	                    'payment'     =>  $orderData['payment'],
68	                    'coupon'      => $previewData['coupon'] ?? null,
69	                    'distance'    => $previewData['distance'] ?? null,
70	                ]);
71	
72	                $preparationTime = $this->settingQueries->getFieldByKeyName('preparation_time') ?? 2;
73	                $orderDate = match ($orderData['shipping']['date']) {
74	                    'now' => now()->addHours($preparationTime),
75	                    'today' => today(),
76	                    default => Carbon::parse($orderData['shipping']['date'])->startOfDay(),
77	                };
78	
79	                $createOrderData = [
80	                    'user_id' => Auth::id(),
81	                    'uuid' => $previewUuid,
82	                    'notes' => isset($orderData['notes']) ? strip_tags($orderData['notes']) : '',
83	                    'date' => $orderDate->format('Y-m-d H:i:s'),
84	                    'source' => 'mobile-application',
85	                    'user_agent' => $orderData['user_agent'],
86	                    'device_info' => $orderData['device_info'],
87	                    'created_at' => now(),
88	                ];
89	
90	                $order = $this->orderQueries->create($createOrderData);
91	                if (!$order) {
92	                    return [
93	                        'error' => true,
94	                        'message' => 'Failed to create order',
95	                        'data' => []
96	                    ];
97	                }
98	
99	                $customer = Auth::user();
100	                $items = $customer->cartItems;
101	                $orderSubAmount = 0;
102	                $orderTotalPointsSpent = 0;
103	                foreach ($items as $item) {
104	                    $variation = null;
105	                    $itemPointsValue = 0;
106	                    $quantity = $item['quantity'];
107	                    $isPurchasedWithPoints = $item['purchased_with_points'] ?? false;
108	                    $product = $this->productQueries->getProductById($item['product_id']);
109	                    $productType = $product->type;
110	
111	                    if ($productType == 'variable') {
112	                        $variation = $this->productQueries->getVariationById($item['product_variation_id']);
113	                    }
114	
115	                    if ($isPurchasedWithPoints) {
116	                        $itemPointsValue = (!empty($variation) ? ($variation->points_value ?? 0) : ($product->points_value ?? 0));
117	                    }
118	
119	                    $flashSale = $this->flashSaleService->applicableSale($product, $variation->id ?? null);
120	                    $flashSalePrice = $flashSale ? $this->flashSaleService->price($product, $variation->id ?? null) : null;
121	                    $price = $flashSalePrice
122	                        ?? (!empty($variation)
123	                            ? ($variation->sale_price ?? $variation->regular_price)
124	                            : ($product->sale_price ?? $product->price));
125	
126	                    $effectivePrice = $isPurchasedWithPoints ? 0 : $price;
127	                    $totalAmount = $effectivePrice * $quantity;
128	                    $totalPoints = $itemPointsValue * $quantity;
129	
130	                    $orderSubAmount += $totalAmount;
131	                    $orderTotalPointsSpent += $totalPoints;
132	
133	                    $createItem = [
134	                        'order_id' => $order->id,
135	                        'product_id' => $product->id,
136	                        'product_variation_id' => $variation->id ?? null,
137	                        'price' => $effectivePrice,
138	                        'flash_sale_id' => $flashSalePrice !== null ? $flashSale?->id : null,
139	                        'quantity' => $quantity,
140	                        'special_instructions' => $item['special_instructions'] ?? null,
141	                        'total_amount' => $totalAmount,
142	                        'points' => $itemPointsValue,
143	                        'total_points' => $totalPoints,
144	                        'is_purchased_with_points' => $isPurchasedWithPoints,
145	                    ];
146	                    $createdOrderItem = $this->orderQueries->createOrderItem($order, $createItem);
147	
148	                    $extras = $item['extras'] ?? null;
149	                    if ($extras) {
150	                        $createdOrderItem->productExtra()->attach($extras);
151	                    }
152	
153	                    if ($productType == 'variable') {
154	                        if ($variation->manage_stock == 1) {
155	                            $variation->stock_qtn -= $quantity;
156	                            $variation->save();
157	                        }
158	                    } else {
159	                        if ($product->manage_stock == 1) {
160	                            $product->stock_qtn -= $quantity;
161	                            $product->save();
162	                        }
163	                    }
164	                }
165	
166	                $shipping = $orderData['shipping'];
167	                $shippingType = $shipping['type'];
168	                $timeSlot = $shipping['time_slot'] ?? null;
169	                $shippingFees = 0;
170	                $deliveryAddress = $branchId = $areaId = $districtId = null;
171	
172	                if ($shippingType == 'delivery') {
173	                    if (isset($shipping['address_id'])) {
174	                        $deliveryAddress = $this->addressQueries->findById($shipping['address_id'], ['Country', 'City', 'Area', 'Area.branches', 'District', 'District.branch']);
175	                        $branchId = $deliveryAddress->District?->branch?->id;
176	
177	                        $districtRate = $deliveryAddress->District?->rate;
178	                        if ($districtRate > 0) {
179	                            $shippingFees = $districtRate;
180	                        } else {
181	                            $shippingFees = $deliveryAddress->Area?->rate > 0 ? $deliveryAddress->Area->rate : $deliveryAddress->City?->rate;
182	                        }
183	                    } else {
184	                        $branch = $this->branchQueries->findById($shipping['address_info']['branch_id']);
185	                        $branchId = $branch->id;
186	                        $countryId = $branch->country->id;
187	                        $area = $branch->areas?->where('is_main', 1)->first() ?? $branch->areas?->first();
188	                        $values = [
189	                            'user_id' => $customer->id,
190	                            'country_id' => $countryId,
191	                            'city_id' => $area?->City->id,
192	                            'name' => $shipping['address_info']['name'],
193	                            'street' => $shipping['address_info']['street'],
194	                            'building_type' => $shipping['address_info']['building_type'] ?? '',
195	                            'building_number' => $shipping['address_info']['building_number'] ?? '',
196	                            'floor' => $shipping['address_info']['floor'] ?? '',
197	                            'apartment_number' => $shipping['address_info']['apartment_number'] ?? '',
198	                        ];
199	                        $deliveryAddress = $this->addressQueries->create($values);
200	
201	                        $distance = $orderData['distance'];
202	                        $distance = is_numeric($distance) ? (float)$distance : (float)str_replace(' km', '', strtolower($distance));
203	
204	                        $minShippingKm = (float)($branch->min_shipping_km ?? 3);
205	                        $minShippingFee = (float)($branch->min_shipping_fee ?? 30);
206	                        $extraKmFee = (float)($branch->extra_km_fee ?? 10);
207	                        $maxShippingKm = (float)($branch->max_shipping_km ?? 15);
208	
209	                        $billableDistance = min($distance, $maxShippingKm);
210	                        $extraDistance = max(0, $billableDistance - $minShippingKm);
211	                        $shippingFees = $minShippingFee + ($extraKmFee * $extraDistance);
212	                    }
213	
214	                    $deliveryAddress->delivery_type = $shippingType;
215	                    $this->mirrorAddressData($order, $deliveryAddress);
216	                } else {
217	                    $branchId = $shipping['branch_id'];
218	                    $areaId = $shipping['area_id'] ?? null;
219	                    $districtId = $shipping['district_id'] ?? null;
220	                }
221	                $order->update([
222	                    'number' => str_pad($order->id, 7, '0', STR_PAD_LEFT),
223	                    'subtotal' => $orderSubAmount,
224	                    'delivery_type' => $shippingType,
225	                    'address_id' => $deliveryAddress?->id,
226	                    'branch_id' => $branchId,
227	                    'area_id' => $deliveryAddress?->area_id ?? $areaId,
228	                    'district_id' => $deliveryAddress?->district_id ?? $districtId,
229	                    'shipping_fees' => $shippingFees,
230	                    'time_slot' => $timeSlot,
231	                    'total_amount' => $orderSubAmount + $shippingFees,
232	                    'points_spent' => $orderTotalPointsSpent,
233	                ]);
234	
235	                $order = $this->applyTaxes($order);
236	                if (isset($orderData['coupon']) && !empty($orderData['coupon'])) {
237	                    try {
238	                        $order = $this->applyCoupon($order, $orderData['coupon']);
239	                    } catch (Exception $e) {
240	                        return [
241	                            'error' => true,
242	                            'message' => $e->getMessage(),
243	                            'data' => []
244	                        ];
245	                    }
246	                }
247	                if (isset($orderData['gift'])) {
248	                    $order = $this->applyIsGift($order, $orderData['gift']);
249	                }
250	
251	                $payment = $orderData['payment'];
252	                $paymentMethodCode = $payment['method'];
253	                $paymentMethod = $this->paymentMethodsQueries->findByColumn('code', $paymentMethodCode);
254	
255	                $paymentContext = new PaymentContext($paymentMethodCode);
256	                $orderUpdateData = [
257	                    'is_mobile' => true,
258	                    'payment_method_id' => $paymentMethod->id,
259	                ];
260	                $response = $paymentContext->pay($order, $payment, $orderUpdateData);
261	
262	                $paymentResponse = PaymentResponse::from($response);
263	                if ($paymentResponse->isError()) {
264	                    Log::error('Payment Method Error : ', ['trace' => $paymentResponse->getError()]);
265	                    DB::rollBack();
266	                    return [
267	                        'error' => true,
268	                        'message' => $paymentResponse->getMessage(),
269	                        'data' => []
270	                    ];
271	                }
272	                $responseData = $paymentResponse->toResponseData(new SingleOrderResource($order));
273	
274	                $this->clearCart(Auth::id());
275	                $this->deleteTempOrder($previewUuid);
276	                $this->activityCreateOrder($order);
277	                // $this->sendWhatsappMessage($order);
278	
279	                return [
280	                    'error' => false,
281	                    'message' => 'order_created_successfully',
282	                    'data' => $responseData
283	                ];
284	            });
285	        } catch (Exception $e) {
286	            Log::channel('mobile_orders')->error('Order Creation Error: ' . $e->getMessage(), ['trace' => $e->getTraceAsString()]);
287	
288	            return [
289	                'error' => true,
290	                'message' => 'order_creation_failed',
291	                'data' => []
292	            ];
293	        }
294	    }
295	}
296	
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "find /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/Modules/SaleSucre -iname \"PlaceOrderInterface.php\"\nfind /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/Modules/SaleSucre -iname \"*CheckoutTrait*\"\necho \"---core interface---\"\nfind /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app -iname \"PlaceOrderInterface.php\""
}
```

<sub>↳ نتيجة أداة:</sub>

```
---core interface---
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Interfaces/PlaceOrderInterface.php
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Interfaces/PlaceOrderInterface.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace App\Interfaces;
4	
5	interface PlaceOrderInterface
6	{
7	    public function placeOrder($data);
8	
9	    // public function getOrderById($id);
10	}
11	
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "find /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits -iname \"CheckoutTrait.php\"\necho \"---\"\ncat -n /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php 2>/dev/null | head -100"
}
```

<sub>↳ نتيجة أداة:</sub>

```
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php
---
     1	<?php
     2	
     3	namespace App\Http\Traits;
     4	
     5	use App\Models\CartItem;
     6	use App\Models\CheckoutPreview;
     7	use App\Models\Coupon;
     8	use App\Models\FlashSale;
     9	use App\Models\OrderAddress;
    10	use App\Models\Product;
    11	use App\Models\SettingKV;
    12	use App\Models\WalletHistory;
    13	use App\Services\Offers\OfferService;
    14	use Exception;
    15	
    16	trait CheckoutTrait
    17	{
    18	    use ActivityTrait;
    19	    public function productsInCart($request)
    20	    {
    21	        $items = $request['items'] ?? [];
    22	        $errors = [];
    23	        foreach ($items as $index => $item) {
    24	            $product = Product::with('bundleProducts')->find($item['product_id']);
    25	
    26	            if (!$product) {
    27	                $errors[] = "Product not found.";
    28	                continue;
    29	            }
    30	
    31	            if (!$product->is_active || $product->status != 'published') {
    32	                $errors[] = "Product {$product->name} is no longer available.";
    33	            }
    34	
    35	            if ($product->type === 'bundle') {
    36	                $bundleItems = $item['bundle_items'] ?? [];
    37	                if (empty($bundleItems)) {
    38	                    $errors[] = "Bundle {$product->name} requires you to select {$product->require_quantity} products.";
    39	                    continue;
    40	                }
    41	                $totalSelected = array_sum(array_column($bundleItems, 'quantity'));
    42	                if ((int) $totalSelected !== (int) $product->require_quantity) {
    43	                    $errors[] = "Bundle {$product->name} requires exactly {$product->require_quantity} products, you selected {$totalSelected}.";
    44	                    continue;
    45	                }
    46	                $allowedProductIds = $product->bundleProducts->pluck('id')->toArray();
    47	                foreach ($bundleItems as $bundleItem) {
    48	                    if (!in_array($bundleItem['product_id'], $allowedProductIds)) {
    49	                        $errors[] = "Product ID {$bundleItem['product_id']} is not part of bundle {$product->name}.";
    50	                        continue;
    51	                    }
    52	                    $selectedProduct = Product::find($bundleItem['product_id']);
    53	                    if (!$selectedProduct || !$selectedProduct->in_stock) {
    54	                        $errors[] = "A selected product in bundle {$product->name} is out of stock.";
    55	                    }
    56	                }
    57	                continue;
    58	            }
    59	
    60	            // Validate minimum quantity
    61	            if ((!is_null($product->enable_min_qty) && ($product->enable_min_qty) != 0) && $item['quantity'] < $product->min_qty) {
    62	                $errors[] = "The quantity for product {$product->name} must be at least {$product->min_qty}.";
    63	            }
    64	
    65	            // Validate maximum quantity
    66	            if ((!is_null($product->enable_max_qty) && $product->enable_max_qty != 0) && $item['quantity'] > $product->max_qty) {
    67	                $errors[] = "The quantity for product {$product->name} must not exceed {$product->max_qty}.";
    68	            }
    69	
    70	            // Validate available stock quantity
    71	            $requestedQty = (int) $item['quantity'];
    72	            $variationId = $item['variation_id'] ?? null;
    73	            if ($product->type === 'variable' && $variationId) {
    74	                $variation = $product->productVariations()->find($variationId);
    75	                if ($variation && $variation->manage_stock && $variation->stock_qtn < $requestedQty) {
    76	                    $errors[] = $variation->stock_qtn > 0
    77	                        ? "Only {$variation->stock_qtn} item(s) of {$product->name} are available in stock."
    78	                        : "Product {$product->name} is out of stock.";
    79	                }
    80	            } elseif ($product->manage_stock && $product->stock_qtn < $requestedQty) {
    81	                $errors[] = $product->stock_qtn > 0
    82	                    ? "Only {$product->stock_qtn} item(s) of {$product->name} are available in stock."
    83	                    : "Product {$product->name} is out of stock.";
    84	            }
    85	        }
    86	
    87	        return $errors;
    88	    }
    89	
    90	    public function applyIsGift($order, $gift)
    91	    {
    92	        if ($gift) {
    93	            $updateOrder = array(
    94	                'is_gift' => true,
    95	                'gift_recipient_name' => $gift['gift_recipient_name'],
    96	                'gift_recipient_phone' => $gift['gift_recipient_phone']['number'],
    97	                'gift_phone_iso_code' => $gift['gift_recipient_phone']['iso_code'],
    98	                'gift_phone_country_code' => $gift['gift_recipient_phone']['country_code'],
    99	                'gift_recipient_address' => $gift['gift_recipient_address'],
   100	            );
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -n \"bind\\|singleton\\|ModuleResolver\" /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
27:use App\Support\ModuleResolver;
48:        $this->app->singleton(CountryContext::class);
49:        $this->app->singleton(FlashSaleService::class);
64:        $moduleProduct = ModuleResolver::resolve('Models\Product');
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace App\Providers;
4	
5	use App\Models\Branch;
6	use App\Models\CartItem;
7	use App\Models\Coupon;
8	use App\Services\CountryContext;
9	use App\Services\FlashSale\FlashSaleService;
10	use App\Models\FlashSale;
11	use App\Models\Order;
12	use App\Models\Product;
13	use App\Models\ProductVariation;
14	use App\Models\User;
15	use App\Models\Voucher;
16	use App\Models\ShopCategory;
17	use App\Observers\BranchObserver;
18	use App\Observers\ProductVariationObserver;
19	use App\Observers\ShopCategoryObserver;
20	use App\Observers\CartItemObserver;
21	use App\Observers\CouponObserver;
22	use App\Observers\FlashSaleObserver;
23	use App\Observers\OrderObserver;
24	use App\Observers\ProductObserver;
25	use App\Observers\UserObserver;
26	use App\Observers\VoucherObserver;
27	use App\Support\ModuleResolver;
28	use Dedoc\Scramble\Scramble;
29	use Dedoc\Scramble\Support\Generator\OpenApi;
30	use Dedoc\Scramble\Support\Generator\SecurityScheme;
31	use Filament\Support\Colors\Color;
32	use Filament\Support\Facades\FilamentColor;
33	use Filament\Support\Facades\FilamentView;
34	use Filament\View\PanelsRenderHook;
35	use Illuminate\Support\Facades\Gate;
36	use Illuminate\Support\Facades\Route;
37	use Illuminate\Support\ServiceProvider;
38	use Illuminate\View\View;
39	use Livewire\Livewire;
40	
41	class AppServiceProvider extends ServiceProvider
42	{
43	    /**
44	     * Register any application services.
45	     */
46	    public function register(): void
47	    {
48	        $this->app->singleton(CountryContext::class);
49	        $this->app->singleton(FlashSaleService::class);
50	    }
51	
52	    /**
53	     * Bootstrap any application services.
54	     */
55	    public function boot(): void
56	    {
57	        Branch::observe(BranchObserver::class);
58	        User::observe(UserObserver::class);
59	        Order::observe(OrderObserver::class);
60	        // Order::observe(ReferralObserver::class);
61	        Coupon::observe(CouponObserver::class);
62	        FlashSale::observe(FlashSaleObserver::class);
63	        Product::observe(ProductObserver::class);
64	        $moduleProduct = ModuleResolver::resolve('Models\Product');
65	        if ($moduleProduct) {
66	            $moduleProduct::observe(ProductObserver::class);
67	        }
68	        ProductVariation::observe(ProductVariationObserver::class);
69	        Voucher::observe(VoucherObserver::class);
70	        CartItem::observe(app(CartItemObserver::class));
71	        ShopCategory::observe(ShopCategoryObserver::class);
72	        Gate::define('viewApiDocs', function (User $user) {
73	            return in_array($user->role, ['admin']);
74	        });
75	
76	        Scramble::afterOpenApiGenerated(function (OpenApi $openApi) {
77	            $openApi->secure(
78	                SecurityScheme::http('bearer', 'JWT')
79	            );
80	        });
81	
82	        Livewire::setScriptRoute(function ($handle) {
83	            return Route::get('/vendor/livewire/livewire.js', $handle);
84	        });
85	
86	        FilamentView::registerRenderHook(
87	            PanelsRenderHook::USER_MENU_BEFORE,
88	            fn(): View => view('country_switcher'),
89	        );
90	        FilamentView::registerRenderHook(
91	            PanelsRenderHook::USER_MENU_BEFORE,
92	            fn(): View => view('nav_bar'),
93	        );
94	
95	        FilamentView::registerRenderHook(
96	            PanelsRenderHook::RESOURCE_PAGES_LIST_RECORDS_TABLE_AFTER,
97	            fn(): View => view('archived-customer-link'),
98	            scopes: \App\Filament\Resources\CustomerResource\Pages\ListUsers::class,
99	        );
100	
101	        FilamentView::registerRenderHook(
102	            PanelsRenderHook::USER_MENU_AFTER,
103	            fn(): View => view('profile_arrow'),
104	        );
105	
106	        FilamentView::registerRenderHook(
107	            PanelsRenderHook::AUTH_LOGIN_FORM_BEFORE,
108	            fn(): View => view('login_separator'),
109	        );
110	
111	        FilamentColor::register([
112	            'orange' => Color::Orange,
113	            'indigo' => Color::Indigo,
114	            'green' => Color::hex('#1e7e34'),
115	        ]);
116	    }
117	}
118	
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rn \"PlaceOrderInterface\\|Mobile\\\\\\\\OrderServiceImplementation\\|OrderServiceImplementation::class\" /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/Modules/SaleSucre/app/Providers /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/bootstrap 2>/dev/null\necho \"--- any bind() of Services\\\\Implementation namespace anywhere ---\"\ngrep -rn \"app->bind\\|app->singleton\" /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/Modules/SaleSucre 2>/dev/null | grep -v vendor"
}
```

<sub>↳ نتيجة أداة:</sub>

```
--- any bind() of Services\Implementation namespace anywhere ---
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php:48:        $this->app->singleton(CountryContext::class);
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php:49:        $this->app->singleton(FlashSaleService::class);
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "cat -n /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/Modules/SaleSucre/app/Providers/*.php 2>/dev/null | grep -n \"class\\|namespace\" "
}
```

<sub>↳ نتيجة أداة:</sub>

```
3:     3	namespace Modules\SaleSucre\Providers;
7:     7	class EventServiceProvider extends ServiceProvider
33:     3	namespace Modules\SaleSucre\Providers;
38:     8	class RouteServiceProvider extends ServiceProvider
94:     3	namespace Modules\SaleSucre\Providers;
100:     9	class SaleSucreServiceProvider extends ServiceProvider
126:    35	        $this->app->register(EventServiceProvider::class);
127:    36	        $this->app->register(RouteServiceProvider::class);
131:    40	     * Register commands in the format of Command::class
144:    53	        //     $schedule = $this->app->make(Schedule::class);
186:    95	        $componentNamespace = $this->module_namespace($this->name, $this->app_path(config('modules.paths.generator.component-class.path')));
```

## 🤖 كلود

Confirmed: no container binding anywhere swaps `App\Services\Implementation\Mobile\OrderServiceImplementation` for the module class, and no generic resolver mechanism is used for this pair. This is a route-level split, not a container-level override. Let me do one last check on how `config('app.name')` / `APP_NAME` gets set and verify module enable/activation to close the loop on point 6's "generic mechanism" question.

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rn \"moduleName\\|ModuleResolver::resolve\" /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app --include=\"*.php\" | grep -v \"vendor\" "
}
```

<sub>↳ نتيجة أداة:</sub>

```
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/Filament/AdminPanelProvider.php:120:        if (($class = ModuleResolver::resolve('Filament\\Panel\\PanelConfig')) && method_exists($class, 'getNavigationGroups')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/Filament/AdminPanelProvider.php:137:        if (($class = ModuleResolver::resolve('Filament\\Panel\\PanelConfig')) && method_exists($class, 'getNavigationItems')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php:64:        $moduleProduct = ModuleResolver::resolve('Models\Product');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Models/Order.php:52:        return $this->hasMany(ModuleResolver::resolve('Models\\OrderItem') ?? 'App\\Models\\OrderItem');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Filament/Resources/SettingResource.php:23:        if ($class = ModuleResolver::resolve('Filament\\Pages\\ManageSettings')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/OrderBulkChangeStatusTrait.php:24:        if ($class = ModuleResolver::resolve('Enums\\OrderStatus')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleProductResource.php:28:        if ($class = ModuleResolver::resolve('Transformers\\SingleProductResource')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/AllProductsResource.php:23:        if ($class = ModuleResolver::resolve('Transformers\\AllProductsResource')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php:22:        if ($class = ModuleResolver::resolve('Transformers\\OrderResource')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/PageResource.php:31:        if ($class = ModuleResolver::resolve('app\\Transformers\\PageResource')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Support/ModuleResolver.php:11:    public static function moduleName(): ?string
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Support/ModuleResolver.php:31:        $moduleName = self::moduleName();
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Support/ModuleResolver.php:33:        if (!$moduleName) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Support/ModuleResolver.php:37:        $className = '\\Modules\\' . $moduleName . '\\' . ltrim(str_replace('/', '\\', $relativePath), '\\');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Support/ModuleResolver.php:51:        $moduleName = self::moduleName();
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Support/ModuleResolver.php:53:        if (!$moduleName) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Support/ModuleResolver.php:57:        $namespacedView = "{$moduleName}::{$viewName}";
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/ShopCategoryResource.php:22:        if ($class = ModuleResolver::resolve('Transformers\\ShopCategoryResource')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/AddressResource.php:22:        if ($class = ModuleResolver::resolve('Transformers\\AddressResource')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/AttributeResource.php:20:        if ($class = ModuleResolver::resolve('Transformers\\AttributeResource')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php:23:        if ($class = ModuleResolver::resolve('Transformers\\Mobile\\OrderResource')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Components/ProductVariationResource.php:23:        if ($class = ModuleResolver::resolve('Transformers\\Components\\ProductVariationResource')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/HeaderResource.php:24:        if ($class = ModuleResolver::resolve('Transformers\\HeaderResource')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/ProductResource.php:77:        if ($class = ModuleResolver::resolve('Transformers\\Mobile\\ProductResource')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/ProductResource.php:104:        if ($class = ModuleResolver::resolve('Transformers\\Mobile\\ProductResource')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/ShopCategoryResource.php:21:        if ($class = ModuleResolver::resolve('Transformers\\Mobile\\ShopCategoryResource')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Payment/MpgsService.php:398:        if ($class = ModuleResolver::resolve('Services\\Payment\\MpgsService')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Payment/GeideaService.php:134:        if ($class = ModuleResolver::resolve('Services\\Payment\\GeideaService')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Observers/ProductObserver.php:62:            $productModel = ModuleResolver::resolve('Models\Product') ?? Product::class;
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Queries/ProductQueries.php:49:        if ($class = ModuleResolver::resolve('Models\\Product')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Queries/ProductQueries.php:138:        if ($class = ModuleResolver::resolve('Services\\Queries\\ProductQueries')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Queries/AddressQueries.php:30:        if ($class = ModuleResolver::resolve('Models\\Address')) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Filament/FilamentHelper.php:18:        $resource = ModuleResolver::resolve('Filament\Resources\\' . $name . 'Resource') ?? $defaultResource;
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Queries/RfqQueries.php:20:        $this->Model = ($class = ModuleResolver::resolve('Models\\Rfq')) ? new $class() : $rfq;
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Implementation/Mobile/OrderServiceImplementation.php:429:        return ModuleResolver::resolveView($defaultView) ?? $defaultView;
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Export/VariableProductsExport.php:80:        $exportClass = ModuleResolver::resolve('Services\Export\ProductExport');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Export/VariableProductsExport.php:156:        $exportClass = ModuleResolver::resolve('Services\Export\ProductExport');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Import/ProductImport.php:53:                $importClass = ModuleResolver::resolve('Services\Import\ProductImport');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Import/ProductImport.php:285:        $importClass = ModuleResolver::resolve('Services\Import\ProductImport');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Import/ProductVariationImport.php:85:                    $importClass = ModuleResolver::resolve('Services\Import\ProductVariationImport');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Import/ProductVariationImport.php:170:        $importClass = ModuleResolver::resolve('Services\Import\ProductVariationImport');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Import/WooCommerceProductImport.php:59:        $importClass = ModuleResolver::resolve('Services\Import\WooCommerceProductImport');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Import/WooCommerceProductImport.php:694:        $importClass = ModuleResolver::resolve('Services\Import\WooCommerceProductImport');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Import/WooCommerceProductImport.php:887:        $importClass = ModuleResolver::resolve('Services\Import\WooCommerceProductImport');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Import/WooCommerceProductImport.php:892:        $moduleProductClass = ModuleResolver::resolve('Models\Product');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Import/CustomerImport.php:49:        $importClass = ModuleResolver::resolve('Services\Import\CustomerImport');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Export/SimpleProductsExport.php:75:        $exportClass = ModuleResolver::resolve('Services\Export\ProductExport');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Export/SimpleProductsExport.php:143:        $exportClass = ModuleResolver::resolve('Services\Export\ProductExport');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceApi.php:15:    protected $signature = 'app:create-service-api {name} {moduleName?}';
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceApi.php:30:        $moduleName = $this->argument('moduleName');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceApi.php:32:        if ($moduleName) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceApi.php:33:            $this->generateFilesForModule($name, $moduleName);
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceApi.php:61:    private function generateFilesForModule($name, $moduleName)
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceApi.php:63:        $modulePath = base_path("Modules/{$moduleName}");
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceApi.php:66:        Artisan::call("module:make-controller Apis/{$name}Controller $moduleName");
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceApi.php:68:        // dd($name, $moduleName, $modulePath);
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceApi.php:75:        $this->createFile($serviceImplementationPath, $this->getServiceImplementationTemplate($name, $moduleName));
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceApi.php:76:        $this->createFile($queriesPath, $this->getQueriesTemplate($name, $moduleName));
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceApi.php:98:    private function getServiceImplementationTemplate($name, $moduleName = null)
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceApi.php:100:        $namespacePrefix = $moduleName ? "Modules\\{$moduleName}\\" : 'App\\';
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceApi.php:124:    private function getQueriesTemplate($name, $moduleName = null)
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceApi.php:126:        $namespacePrefix = $moduleName ? "Modules\\{$moduleName}\\" : 'App\\';
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Import/WooCommerceProductVariationImport.php:129:        $importClass = ModuleResolver::resolve('Services\Import\WooCommerceProductImport');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Import/WooCommerceProductVariationImport.php:338:        $importClass = ModuleResolver::resolve('Services\Import\WooCommerceProductImport');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Import/WooCommerceProductVariationImport.php:918:        $importClass = ModuleResolver::resolve('Services\Import\WooCommerceProductImport');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Import/WooCommerceProductVariationImport.php:923:        $moduleProductClass = ModuleResolver::resolve('Models\Product');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceMobile.php:16:    protected $signature = 'app:create-service-mobile {name} {moduleName?}';
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceMobile.php:32:        $moduleName = $this->argument('moduleName');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceMobile.php:34:        if ($moduleName) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceMobile.php:36:            $this->generateFilesForModule($name, $moduleName);
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceMobile.php:65:    private function generateFilesForModule($name, $moduleName)
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceMobile.php:67:        $modulePath = base_path("Modules/{$moduleName}");
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceMobile.php:70:        Artisan::call("module:make-controller Apis/Mobile/{$name}Controller $moduleName");
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceMobile.php:72:        // dd($name, $moduleName, $modulePath);
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceMobile.php:79:        $this->createFile($serviceImplementationPath, $this->getServiceImplementationTemplate($name, $moduleName));
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceMobile.php:80:        $this->createFile($queriesPath, $this->getQueriesTemplate($name, $moduleName));
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceMobile.php:102:    private function getServiceImplementationTemplate($name, $moduleName = null)
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceMobile.php:104:        $namespacePrefix = $moduleName ? "Modules\\{$moduleName}\\" : 'App\\';
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceMobile.php:136:    private function getQueriesTemplate($name, $moduleName = null)
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Console/Commands/createServiceMobile.php:138:        $namespacePrefix = $moduleName ? "Modules\\{$moduleName}\\" : 'App\\';
```

## 🤖 كلود

## Summary of Findings

The mobile order-placement flow is split by **routing**, not by a container binding or class inheritance. There is no place where `App\Services\Implementation\Mobile\OrderServiceImplementation` gets swapped out for the SaleSucre version. Instead, SaleSucre ships an **entirely separate controller class, on a separate URL prefix, injecting its own separate concrete service class** that duplicates (with variations) the checkout logic. Both endpoints exist simultaneously in a SaleSucre deployment.

---

### 1. Where the core class is referenced/resolved

`/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Controllers/Apis/Mobile/OrderController.php`:
```php
use App\Services\Implementation\Mobile\OrderServiceImplementation;
...
class OrderController extends Controller
{
    public function __construct(protected OrderServiceImplementation $orderServiceImplementation) {}
    ...
    public function placeOrder(CheckoutFromPreviewRequest $request)
    {
        $data = $this->orderServiceImplementation->placeOrder($request->validated());
        ...
    }
}
```
This is a **plain constructor type-hint of the concrete class** — no interface, no `App::make()`/`app()` dynamic string. Laravel's container just autowires the concrete `App\Services\Implementation\Mobile\OrderServiceImplementation` because that's literally the type declared. There is no binding for it anywhere (confirmed by grepping every provider — see point 3/6).

Registered in `/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/routes/mobile.php`:
```php
$checkoutRoute = Route::post('/checkout', [MobileOrderController::class, 'placeOrder']);
if ($withNames) $checkoutRoute->name('checkout.submit');
```
inside `Route::group(['prefix' => 'mobile'] ... 'prefix' => 'orders')`, registered twice (no-country-prefix and `{country_code}` prefix) → final URLs: **`POST /api/mobile/orders/checkout`** and **`POST /api/{country_code}/mobile/orders/checkout`**.

### 2. `Modules/SaleSucre/Services/Implementation/Mobile/OrderServiceImplementation.php`

It is a **standalone class**, not extending the core one. It implements the same shared interface used by the core deliveryApp/other implementations:
```php
namespace Modules\SaleSucre\Services\Implementation\Mobile;
...
use App\Interfaces\PlaceOrderInterface;
...
class OrderServiceImplementation implements PlaceOrderInterface
{
    use ApiResponseTrait, ActivityTrait, ParseUserAgentTrait, CheckoutTrait;
```
Note: the **core** `App\Services\Implementation\Mobile\OrderServiceImplementation` does *not* implement `PlaceOrderInterface` at all (it's declared as a bare `class OrderServiceImplementation` with no `implements`). So `PlaceOrderInterface` isn't even a shared contract between the two — it's coincidental reuse of an interface that exists in `App\Interfaces`.

It only has **one public method**: `placeOrder($orderData)` — no other overrides, no shared methods with the core class beyond what the traits provide.

### 3. Container-binding search — result: none

Searched `app/Providers/*`, `Modules/SaleSucre/app/Providers/*`, `bootstrap/providers.php`, `bootstrap/app.php`:
```
$ grep -rn "app->bind\|app->singleton" app/Providers Modules/SaleSucre
app/Providers/AppServiceProvider.php:48: $this->app->singleton(CountryContext::class);
app/Providers/AppServiceProvider.php:49: $this->app->singleton(FlashSaleService::class);
```
Neither `OrderServiceImplementation` nor `PlaceOrderInterface` appears in any `bind`/`singleton` call anywhere in the codebase. `App\Providers\AppServiceProvider::boot()` only uses `ModuleResolver::resolve('Models\Product')` to attach an observer to the module's Product model — completely unrelated to order services. **There is no swap mechanism for this pair of classes.**

### 4. `App\Http\Traits\CheckoutTrait` — no module override

```
$ find Modules/SaleSucre -iname "*CheckoutTrait*"
(no results)
```
The module's `Mobile\OrderServiceImplementation` does `use App\Http\Traits\CheckoutTrait;` directly (imports the **core** trait, unmodified) — see the `use` block and the trait-use line quoted in point 2. No SaleSucre-specific trait exists anywhere in the module.

### 5. Does the module's `placeOrder()` duplicate the whole flow?

Yes — **full reimplementation, not a couple of overrides**. Both files at `/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Implementation/Mobile/OrderServiceImplementation.php` and `/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/Modules/SaleSucre/Services/Implementation/Mobile/OrderServiceImplementation.php` each independently implement the entire `placeOrder()` flow inside a `DB::transaction()`: fetch checkout preview by uuid, create the order, loop cart items building order items with flash-sale pricing and stock decrements, compute shipping (delivery vs local pickup), apply taxes/coupon/gift via `CheckoutTrait`, resolve payment method, call `PaymentContext::pay()`, clear cart, log/return response. The SaleSucre version adds its own extras not in core (loyalty-points accounting per item, `preparation_time`-based order date via `SettingQueries`, distance-based shipping-fee formula with `min_shipping_km`/`extra_km_fee`/`max_shipping_km`) but it is a ground-up rewrite of the same ~250-line method, sharing no code with the core class except via the common `CheckoutTrait`/`ActivityTrait`/`ParseUserAgentTrait` traits.

### 6. `ModuleResolver::resolve()` — a generic mechanism, but hand-applied per call site, and **not used for this class**

`/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Support/ModuleResolver.php` provides a generic helper:
```php
public static function resolve(string $relativePath): ?string
{
    $moduleName = self::moduleName(); // derived from config('app.name')/APP_NAME
    if (!$moduleName) return null;
    $className = '\\Modules\\' . $moduleName . '\\' . ltrim(str_replace('/', '\\', $relativePath), '\\');
    return class_exists($className) ? $className : null;
}
```
It's genuinely reused across the codebase (`Models\Product`, `Services\Queries\ProductQueries`, `Transformers\*Resource`, `Services\Payment\MpgsService`, `Services\Import\*`, `Filament\Resources\*`, etc.) — but every single usage is **hand-written at the call site of the class that might be overridden**, i.e. each core class checks for its own module counterpart itself (self-referential "does a module version of *me* exist?" pattern), e.g. in `ProductQueries.php`:
```php
if ($class = ModuleResolver::resolve('Services\\Queries\\ProductQueries')) { ... }
```
There is **no central registry/provider** doing this once for all classes. And critically, `Mobile\OrderServiceImplementation` was **not wired into this pattern at all** — the one `ModuleResolver` call inside it (`resolveCheckoutView()`) only resolves a Blade *view* name, not the service class itself.

---

## How a mobile checkout request actually ends up running SaleSucre logic

There is **no runtime "decision"** inside a single code path (no interface binding switch, no `ModuleResolver::resolve('Services\Implementation\Mobile\OrderServiceImplementation')`, no inheritance/override). Instead:

1. `app/Providers/RouteServiceProvider::mapModuleRoutes()` (always active) reads `config('app.name')` (i.e. `APP_NAME` env) and, when it equals `SaleSucre`, additionally mounts `Modules/SaleSucre/routes/mobile.php` under prefix `api/salesucre/mobile` (and `Modules/SaleSucre/app/Providers/RouteServiceProvider::mapMobileRoutes()` does the same registration a second time — redundant but harmless, same URI/handler).
2. This produces a **second, additional URL**, `POST /api/salesucre/mobile/orders/checkout` (plus its `{country_code}` variant), completely distinct from the core `POST /api/mobile/orders/checkout`.
3. That SaleSucre-prefixed URL routes to `Modules\SaleSucre\Http\Controllers\Apis\Mobile\OrderController::placeOrder`, which constructor-injects `Modules\SaleSucre\Services\Implementation\Mobile\OrderServiceImplementation` directly by type-hint (plain autowiring again, no binding involved).
4. The core `POST /api/mobile/orders/checkout` endpoint (routing to `App\Http\Controllers\Apis\Mobile\OrderController` → core `OrderServiceImplementation`) **still exists and is still reachable** in a SaleSucre deployment — it isn't disabled or overridden.

So "SaleSucre-specific logic instead of core logic" only runs if the **mobile client explicitly calls the `salesucre`-prefixed checkout URL** rather than the generic `mobile` one. It is a URL-level fork maintained by hand (two controllers, two service classes, duplicated business logic), not a dependency-injection override of the shared `App\...\OrderServiceImplementation` class.
