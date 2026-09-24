# Mobile API docs

- **المشروع:** -Users-yossefashraf-Documents-CodexMitchDesigns-Titan
- **الجلسة:** `0d314f02-dab3-4717-8a0e-3a78cdf59ab1`
- **من:** 2026-09-08T07:38:03.221Z → 2026-09-08T07:53:53.644Z
- **الرسائل:** 131

---

## 👤 إنت

https://titan.test/docs/api
عاوز زيها للموبايل routes/mobile.php بس محتاج https://titan.test/docs/api تشيل منها mobile api

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "ls && echo \"---\" && cat composer.json | grep -iE \"scribe|swagger|docs|openapi\" && echo \"---routes---\" && ls routes/",
  "description": "Inspect project for API docs tooling"
}
```

<sub>↳ نتيجة أداة (خطأ):</sub>

```
Exit code 1
DEPLOYMENT.md
Modules
README.md
_DOCS
app
artisan
bootstrap
composer.json
composer.lock
config
database
docs
draft.yaml
lang
modules_statuses.json
node_modules
package-lock.json
package.json
phpunit.xml
postcss.config.js
public
resources
routes
scripts
storage
stubs
tailwind.config.js
tests
vendor
vite-module-loader.js
vite.config.js
yarn.lock
---
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -iE \"scribe|swagger|openapi|dedoc|knuckles\" composer.json; echo \"---routes---\"; ls -la routes/; echo \"---config---\"; ls config/ | grep -iE \"scribe|swagger|docs\"",
  "description": "Find docs tooling and routes"
}
```

<sub>↳ نتيجة أداة:</sub>

```
        "dedoc/scramble": "^0.12.5",
---routes---
total 96
drwxr-xr-x@  8 yossefashraf  staff    256 Sep  8 10:35 .
drwxr-xr-x@ 46 yossefashraf  staff   1472 Sep  8 10:36 ..
-rw-r--r--@  1 yossefashraf  staff  17195 Sep  8 10:35 api.php
-rw-r--r--@  1 yossefashraf  staff   2757 Sep  8 10:35 console.php
-rw-r--r--@  1 yossefashraf  staff   2301 Jul 20 17:21 deliveryApp.php
-rw-r--r--@  1 yossefashraf  staff  11283 Aug  3 17:37 mobile.php
-rw-r--r--@  1 yossefashraf  staff    340 Sep  6 16:48 n8n.php
-rw-r--r--@  1 yossefashraf  staff   2420 Jul 28 11:29 web.php
---config---
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "find . -path ./vendor -prune -o -name \"scramble.php\" -print; echo \"---\"; grep -rn \"Scramble::\" --include=\"*.php\" app/ config/ 2>/dev/null; echo \"---providers---\"; grep -rln \"Scramble\" app/ 2>/dev/null",
  "description": "Locate Scramble config and registration"
}
```

<sub>↳ نتيجة أداة:</sub>

```
./config/scramble.php
---
app/Providers/AppServiceProvider.php:84:        Scramble::afterOpenApiGenerated(function (OpenApi $openApi) {
app/Providers/AppServiceProvider.php:105:        Scramble::routes(function (RoutingRoute $route) {
config/scramble.php:8:     * If you need to change this behavior, you can add your custom routes resolver using `Scramble::routes()`.
---providers---
app/Providers/AppServiceProvider.php
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php"
}
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/config/scramble.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	use Dedoc\Scramble\Http\Middleware\RestrictedDocsAccess;
4	
5	return [
6	    /*
7	     * Your API path. By default, all routes starting with this path will be added to the docs.
8	     * If you need to change this behavior, you can add your custom routes resolver using `Scramble::routes()`.
9	     */
10	    'api_path' => 'api',
11	
12	    /*
13	     * Your API domain. By default, app domain is used. This is also a part of the default API routes
14	     * matcher, so when implementing your own, make sure you use this config if needed.
15	     */
16	    'api_domain' => null,
17	
18	    /*
19	     * The path where your OpenAPI specification will be exported.
20	     */
21	    'export_path' => 'api.json',
22	
23	    'info' => [
24	        /*
25	         * API version.
26	         */
27	        'version' => env('API_VERSION', '0.0.1'),
28	
29	        /*
30	         * Description rendered on the home page of the API documentation (`/docs/api`).
31	         */
32	        'description' => file_get_contents(__DIR__.'/../README.md'),
33	    ],
34	
35	    /*
36	     * Customize Stoplight Elements UI
37	     */
38	    'ui' => [
39	        /*
40	         * Define the title of the documentation's website. App name is used when this config is `null`.
41	         */
42	        'title' => 'TITAN',
43	
44	        /*
45	         * Define the theme of the documentation. Available options are `light` and `dark`.
46	         */
47	        'theme' => 'light',
48	
49	        /*
50	         * Hide the `Try It` feature. Enabled by default.
51	         */
52	        'hide_try_it' => false,
53	
54	        /*
55	         * URL to an image that displays as a small square logo next to the title, above the table of contents.
56	         */
57	        'logo' => '/images_v1/fav.png',
58	
59	        /*
60	         * Use to fetch the credential policy for the Try It feature. Options are: omit, include (default), and same-origin
61	         */
62	        'try_it_credentials_policy' => 'include',
63	    ],
64	
65	    /*
66	     * The list of servers of the API. By default, when `null`, server URL will be created from
67	     * `scramble.api_path` and `scramble.api_domain` config variables. When providing an array, you
68	     * will need to specify the local server URL manually (if needed).
69	     *
70	     * Example of non-default config (final URLs are generated using Laravel `url` helper):
71	     *
72	     * ```php
73	     * 'servers' => [
74	     *     'Live' => 'api',
75	     *     'Prod' => 'https://scramble.dedoc.co/api',
76	     * ],
77	     * ```
78	     */
79	    'servers' => null,
80	
81	    'middleware' => [
82	        'web',
83	        RestrictedDocsAccess::class,
84	    ],
85	
86	    'extensions' => [],
87	];
88	
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace App\Providers;
4	
5	use App\Models\Branch;
6	use App\Models\BranchProducts;
7	use App\Models\CartItem;
8	use App\Models\Coupon;
9	use App\Services\CountryContext;
10	use App\Services\FlashSale\FlashSaleService;
11	use App\Models\FlashSale;
12	use App\Models\Order;
13	use App\Models\Product;
14	use App\Models\ProductVariation;
15	use App\Models\User;
16	use App\Models\Voucher;
17	use App\Models\ShopCategory;
18	use App\Observers\BranchObserver;
19	use App\Observers\BranchProductsObserver;
20	use App\Observers\ProductVariationObserver;
21	use App\Observers\ShopCategoryObserver;
22	use App\Observers\CartItemObserver;
23	use App\Observers\CouponObserver;
24	use App\Observers\FlashSaleObserver;
25	use App\Observers\OrderObserver;
26	use App\Observers\ProductObserver;
27	use App\Observers\UserObserver;
28	use App\Observers\VoucherObserver;
29	use App\Support\ModuleResolver;
30	use Dedoc\Scramble\Scramble;
31	use Dedoc\Scramble\Support\Generator\OpenApi;
32	use Dedoc\Scramble\Support\Generator\SecurityScheme;
33	use Filament\Support\Colors\Color;
34	use Filament\Support\Facades\FilamentColor;
35	use Filament\Support\Facades\FilamentView;
36	use Filament\View\PanelsRenderHook;
37	use Illuminate\Routing\Route as RoutingRoute;
38	use Illuminate\Support\Facades\DB;
39	use Illuminate\Support\Facades\Gate;
40	use Illuminate\Support\Facades\Log;
41	use Illuminate\Support\Facades\Route;
42	use Illuminate\Support\ServiceProvider;
43	use Illuminate\Support\Str;
44	use Illuminate\View\View;
45	use Livewire\Livewire;
46	
47	class AppServiceProvider extends ServiceProvider
48	{
49	    /**
50	     * Register any application services.
51	     */
52	    public function register(): void
53	    {
54	        $this->app->singleton(CountryContext::class);
55	        $this->app->singleton(FlashSaleService::class);
56	    }
57	
58	    /**
59	     * Bootstrap any application services.
60	     */
61	    public function boot(): void
62	    {
63	        Branch::observe(BranchObserver::class);
64	        BranchProducts::observe(BranchProductsObserver::class);
65	        User::observe(UserObserver::class);
66	        Order::observe(OrderObserver::class);
67	        // Order::observe(ReferralObserver::class);
68	        Coupon::observe(CouponObserver::class);
69	        FlashSale::observe(FlashSaleObserver::class);
70	        Product::observe(ProductObserver::class);
71	        $moduleProduct = ModuleResolver::resolve('Models\Product');
72	        if ($moduleProduct) {
73	            $moduleProduct::observe(ProductObserver::class);
74	        }
75	        ProductVariation::observe(ProductVariationObserver::class);
76	        Voucher::observe(VoucherObserver::class);
77	        CartItem::observe(app(CartItemObserver::class));
78	        ShopCategory::observe(ShopCategoryObserver::class);
79	
80	        Gate::define('viewApiDocs', function (User $user) {
81	            return in_array($user->role, ['admin']);
82	        });
83	
84	        Scramble::afterOpenApiGenerated(function (OpenApi $openApi) {
85	            $openApi->secure(
86	                SecurityScheme::http('bearer', 'JWT')
87	            );
88	        });
89	
90	        DB::listen(function ($query) {
91	            if ($query->time > 500) {
92	                Log::channel('sql')->warning('Slow query detected', [
93	                    'sql' => $query->sql,
94	                    'bindings' => $query->bindings,
95	                    'time_ms' => $query->time,
96	                    'connection' => $query->connectionName,
97	                ]);
98	            }
99	        });
100	
101	        // routes/api.php registers every country-scoped route twice — once with
102	        // no prefix (default country) and once under {country_code}/ — so both
103	        // resolve to the same controller action. Without this filter, Scramble
104	        // documents both registrations and every endpoint shows up duplicated.
105	        Scramble::routes(function (RoutingRoute $route) {
106	            $prefix = config('scramble.api_path', 'api');
107	            $isApiRoute = ! $prefix || Str::startsWith($route->uri(), $prefix);
108	            $isCountryPrefixedDuplicate = Str::contains($route->uri(), '{country_code}');
109	
110	            return $isApiRoute && ! $isCountryPrefixedDuplicate;
111	        });
112	
113	        Livewire::setScriptRoute(function ($handle) {
114	            return Route::get('/vendor/livewire/livewire.js', $handle);
115	        });
116	
117	        FilamentView::registerRenderHook(
118	            PanelsRenderHook::USER_MENU_BEFORE,
119	            fn(): View => view('country_switcher'),
120	        );
121	        FilamentView::registerRenderHook(
122	            PanelsRenderHook::USER_MENU_BEFORE,
123	            fn(): View => view('nav_bar'),
124	        );
125	
126	        FilamentView::registerRenderHook(
127	            PanelsRenderHook::RESOURCE_PAGES_LIST_RECORDS_TABLE_AFTER,
128	            fn(): View => view('archived-customer-link'),
129	            scopes: \App\Filament\Resources\CustomerResource\Pages\ListUsers::class,
130	        );
131	
132	        FilamentView::registerRenderHook(
133	            PanelsRenderHook::USER_MENU_AFTER,
134	            fn(): View => view('profile_arrow'),
135	        );
136	
137	        FilamentView::registerRenderHook(
138	            PanelsRenderHook::AUTH_LOGIN_FORM_BEFORE,
139	            fn(): View => view('login_separator'),
140	        );
141	
142	        FilamentColor::register([
143	            'orange' => Color::Orange,
144	            'indigo' => Color::Indigo,
145	            'green' => Color::hex('#1e7e34'),
146	        ]);
147	    }
148	}
149	
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "cat bootstrap/app.php; echo \"==== mobile.php head ====\"; head -60 routes/mobile.php",
  "description": "Check route loading and mobile routes"
}
```

<sub>↳ نتيجة أداة:</sub>

```
<?php

use App\Http\Middleware\CacheApiResponse;
use App\Http\Middleware\ChangeLang;
use App\Http\Middleware\JwtMiddleware;
use App\Http\Middleware\optionalLogin;
use App\Http\Middleware\SanitizeInput;
use App\Http\Middleware\ApiPasswordMiddleware;
use App\Http\Middleware\SetCountryContext;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

$mobileRoutePath = __DIR__ . '/../routes/mobile.php';
$apiRoutes = [__DIR__ . '/../routes/api.php'];

if (file_exists($mobileRoutePath)) {
    $apiRoutes[] = $mobileRoutePath;
}

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__ . '/../routes/web.php',
        api: collect([__DIR__ . '/../routes/api.php'])
            ->merge(collect(glob(base_path('modules/*/routes/api.php'))))
            ->when(file_exists(__DIR__ . '/../routes/mobile.php'), function ($routes) {
                return $routes->push(__DIR__ . '/../routes/mobile.php');
            })
            ->when(file_exists(__DIR__ . '/../routes/deliveryApp.php'), function ($routes) {
                return $routes->push(__DIR__ . '/../routes/deliveryApp.php');
            })
            ->values()
            ->all(),
        commands: __DIR__ . '/../routes/console.php',
        health: '/up',
        apiPrefix: '/api',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->append(ChangeLang::class);

        $middleware->group('api', [
            SanitizeInput::class,
            SetCountryContext::class,
        ]);
        $middleware->alias([
            'JwtMiddleware' => JwtMiddleware::class,
            'optionalLogin' => optionalLogin::class,
            'api.password' => ApiPasswordMiddleware::class,
            'cache.response' => CacheApiResponse::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })
    ->create();
==== mobile.php head ====
<?php

use App\Http\Controllers\Apis\Mobile\RewardController;
use App\Http\Middleware\SetCountryContext;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Apis\Mobile\AuthController as MobileAuthController;
use App\Http\Controllers\Apis\Mobile\HistoryNotificationController;
use App\Http\Controllers\Apis\Mobile\OrderController as MobileOrderController;
use App\Http\Controllers\Apis\Mobile\CartItemController as MobileCartItemController;
use App\Http\Controllers\Apis\Mobile\FormController;
use App\Http\Controllers\Apis\Mobile\PageController as MobilePageController;
use App\Http\Controllers\Apis\Mobile\ProductController as MobileProductController;
use App\Http\Controllers\Apis\Mobile\ShopCategoryController as MobileShopCategoryController;
use App\Http\Controllers\Apis\Mobile\ReviewController as MobileReviewController;
use App\Http\Controllers\Apis\Mobile\UserController as MobileUserController;
use App\Http\Controllers\Apis\Mobile\WishlistController as MobileWishlistController;
use App\Http\Controllers\Apis\Mobile\SearchKeywordController;
use App\Http\Controllers\Apis\Mobile\SettingController as MobileSettingController;
use App\Http\Controllers\Apis\PaymentController;

// =============================================================================
// Payment callback — fixed URL, no country prefix (same as payment routes in
// api.php — callback URLs are registered with the provider and must not change).
// =============================================================================

Route::prefix('mobile/payment/mpgs')->group(function () {
    Route::any('/mobile/callback', [PaymentController::class, 'mpgsMobileCallback'])
        ->name('payment.mpgs.mobile.pay');
});

// =============================================================================
// All country-scoped mobile routes.
//
// Registered TWICE:
//   1. No prefix        → /api/mobile/...        (Egypt, default country)
//   2. {country_code}/  → /api/sa/mobile/...     (country-specific)
//
// $withNames = true  on the first (no-prefix) registration so that named-route
// helpers (route('checkout.submit') etc.) continue to resolve to the default-
// country URLs, which is the expected behaviour.
// The country-prefixed registration omits names to avoid duplicate-name errors.
// =============================================================================

$mobileCountryRoutes = function (bool $withNames = true) {
    Route::group(['prefix' => 'mobile'], function () use ($withNames) {
        Route::group(['prefix' => 'auth'], function () {
            Route::post('register', [MobileAuthController::class, 'register']);
            Route::post('/register/otp/verify', [MobileAuthController::class, 'verifyAccount']);
            Route::post('login', [MobileAuthController::class, 'login']);
            Route::post('login/otp/verify', [MobileAuthController::class, 'verifyLoginOTP']);
            Route::post('login/otp/resend', [MobileAuthController::class, 'resendLoginOTP']);
            Route::post('social-login', [MobileAuthController::class, 'socialLogin']);

            Route::post('/register/otp/resend', [MobileAuthController::class, 'resendOTP']);

            Route::post('/password/forget', [MobileAuthController::class, 'forgetPassword']);
            Route::post('/password/otp/verify', [MobileAuthController::class, 'verifyOTP']);
            Route::post('/password/reset', [MobileAuthController::class, 'resetPassword']);
            Route::middleware(['JwtMiddleware'])->group(function () {
                Route::post('/devices-token', [MobileAuthController::class, 'updateDevicesToken']);
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rn \"registerApi\\|function routes\\|extendOpenApi\\|public static function\" vendor/dedoc/scramble/src/Scramble.php | head -50; echo \"===\"; ls vendor/dedoc/scramble/src/",
  "description": "Inspect Scramble class API"
}
```

<sub>↳ نتيجة أداة:</sub>

```
vendor/dedoc/scramble/src/Scramble.php:50:    public static function ignoreDefaultRoutes(): void
vendor/dedoc/scramble/src/Scramble.php:55:    public static function registerApi(string $name, array $config = []): GeneratorConfig
vendor/dedoc/scramble/src/Scramble.php:60:    public static function configure(string $api = self::DEFAULT_API): GeneratorConfig
vendor/dedoc/scramble/src/Scramble.php:70:    public static function extendOpenApi(callable $openApiExtender)
vendor/dedoc/scramble/src/Scramble.php:78:    public static function afterOpenApiGenerated(callable $afterOpenApiGenerated)
vendor/dedoc/scramble/src/Scramble.php:83:    public static function routes(callable $routeResolver)
vendor/dedoc/scramble/src/Scramble.php:91:    public static function registerExtension(string $extensionClassName): void
vendor/dedoc/scramble/src/Scramble.php:99:    public static function registerExtensions(array $extensionClassNames): void
vendor/dedoc/scramble/src/Scramble.php:109:    public static function resolveTagsUsing(callable $tagResolver)
vendor/dedoc/scramble/src/Scramble.php:118:    public static function enforceSchema(callable $cb, string|callable $errorMessageGetter, array $ignorePaths = [], bool $throw = true)
vendor/dedoc/scramble/src/Scramble.php:123:    public static function preventSchema(string|array $schemaTypes, array $ignorePaths = [], bool $throw = true)
vendor/dedoc/scramble/src/Scramble.php:135:    public static function getSchemaValidator(): SchemaValidator
vendor/dedoc/scramble/src/Scramble.php:143:    public static function defineServerVariables(array $variables)
vendor/dedoc/scramble/src/Scramble.php:148:    public static function registerUiRoute(string $path, string $api = 'default'): Route
vendor/dedoc/scramble/src/Scramble.php:163:    public static function registerJsonSpecificationRoute(string $path, string $api = 'default'): Route
vendor/dedoc/scramble/src/Scramble.php:175:    public static function getGeneratorConfig(string $api)
vendor/dedoc/scramble/src/Scramble.php:180:    public static function infer(): Infer
vendor/dedoc/scramble/src/Scramble.php:186:    public static function getConfigurationsInstance(): GeneratorConfigCollection
vendor/dedoc/scramble/src/Scramble.php:191:    public static function throwOnError(bool $throw = true): void
vendor/dedoc/scramble/src/Scramble.php:196:    public static function shouldThrowOnError(): bool
===
AbstractOpenApiVisitor.php
Attributes
Configuration
Console
ContextReferences.php
ContextReferencesCollection.php
Contracts
DocumentTransformers
Exceptions
Extensions
Generator.php
GeneratorConfig.php
Http
Infer
Infer.php
OpenApiContext.php
OpenApiTraverser.php
OpenApiVisitor
OpenApiVisitor.php
PhpDoc
Reflection
SchemaValidator.php
Scramble.php
ScrambleServiceProvider.php
Support
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/vendor/dedoc/scramble/src/Scramble.php",
  "offset": 40,
  "limit": 120
}
```

<sub>↳ نتيجة أداة:</sub>

```
40	     * Whether to throw an exception during docs generation. When `false`,
41	     * documentation will be generated and issues added to the endpoint description
42	     * that failed generation. When `true`, the exception will be thrown and docs
43	     * generation will fail.
44	     */
45	    public static bool $throwOnError = false;
46	
47	    /**
48	     * Disables registration of default API documentation routes.
49	     */
50	    public static function ignoreDefaultRoutes(): void
51	    {
52	        static::$defaultRoutesIgnored = true;
53	    }
54	
55	    public static function registerApi(string $name, array $config = []): GeneratorConfig
56	    {
57	        return static::getConfigurationsInstance()->register($name, $config);
58	    }
59	
60	    public static function configure(string $api = self::DEFAULT_API): GeneratorConfig
61	    {
62	        return static::getGeneratorConfig($api);
63	    }
64	
65	    /**
66	     * Update open api document before finally rendering it.
67	     *
68	     * @deprecated
69	     */
70	    public static function extendOpenApi(callable $openApiExtender)
71	    {
72	        static::afterOpenApiGenerated($openApiExtender);
73	    }
74	
75	    /**
76	     * Update Open API document before finally rendering it.
77	     */
78	    public static function afterOpenApiGenerated(callable $afterOpenApiGenerated)
79	    {
80	        static::configure()->withDocumentTransformers($afterOpenApiGenerated);
81	    }
82	
83	    public static function routes(callable $routeResolver)
84	    {
85	        static::configure()->routes($routeResolver);
86	    }
87	
88	    /**
89	     * @param  class-string<ExceptionToResponseExtension|OperationExtension|TypeToSchemaExtension|InferExtension>  $extensionClassName
90	     */
91	    public static function registerExtension(string $extensionClassName): void
92	    {
93	        static::$extensions = array_values(array_unique(array_merge(static::$extensions, [$extensionClassName])));
94	    }
95	
96	    /**
97	     * @param  class-string<ExceptionToResponseExtension|OperationExtension|TypeToSchemaExtension|InferExtension>[]  $extensionClassNames
98	     */
99	    public static function registerExtensions(array $extensionClassNames): void
100	    {
101	        static::$extensions = array_values(array_unique(array_merge(static::$extensions, $extensionClassNames)));
102	    }
103	
104	    /**
105	     * Modify tag generation behaviour
106	     *
107	     * @param  callable(RouteInfo, Operation): string[]  $tagResolver
108	     */
109	    public static function resolveTagsUsing(callable $tagResolver)
110	    {
111	        static::$tagResolver = $tagResolver;
112	    }
113	
114	    /**
115	     * @param  bool  $throw  When `true` documentation won't be generated in case of the error. When `false`,
116	     *                       documentation will be generated but errors will be available in `scramble:analyze` command.
117	     */
118	    public static function enforceSchema(callable $cb, string|callable $errorMessageGetter, array $ignorePaths = [], bool $throw = true)
119	    {
120	        static::$enforceSchemaRules[] = [$cb, $errorMessageGetter, $ignorePaths, $throw];
121	    }
122	
123	    public static function preventSchema(string|array $schemaTypes, array $ignorePaths = [], bool $throw = true)
124	    {
125	        $forbiddenSchemas = Arr::wrap($schemaTypes);
126	
127	        static::enforceSchema(
128	            fn ($schema, $path) => ! in_array($schema::class, $forbiddenSchemas),
129	            fn ($schema) => 'Schema ['.$schema::class.'] is not allowed.',
130	            $ignorePaths,
131	            $throw,
132	        );
133	    }
134	
135	    public static function getSchemaValidator(): SchemaValidator
136	    {
137	        return new SchemaValidator(static::$enforceSchemaRules);
138	    }
139	
140	    /**
141	     * @param  array<string, ServerVariable>  $variables
142	     */
143	    public static function defineServerVariables(array $variables)
144	    {
145	        static::configure()->withServerVariables($variables);
146	    }
147	
148	    public static function registerUiRoute(string $path, string $api = 'default'): Route
149	    {
150	        $config = static::getGeneratorConfig($api);
151	
152	        return RouteFacade::get($path, function (Generator $generator) use ($api) {
153	            $config = static::getGeneratorConfig($api);
154	
155	            return view('scramble::docs', [
156	                'spec' => $generator($config),
157	                'config' => $config,
158	            ]);
159	        })
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -n \"registerUiRoute\\|registerJsonSpecificationRoute\\|docs/\\|api_path\\|ui.*path\\|config\\['\\|expose\\|->get\\b\" vendor/dedoc/scramble/src/ScrambleServiceProvider.php",
  "description": "Check default docs route registration"
}
```

<sub>↳ نتيجة أداة:</sub>

```
254:            Scramble::configure()->expose(false);
266:            $router = $this->app->get(Router::class);
271:                    : fn ($router, $action) => $router->get($generatorConfig->uiRoute, $action);
280:                })->middleware($generatorConfig->get('middleware', [RestrictedDocsAccess::class]));
286:                    : fn ($router, $action) => $router->get($generatorConfig->documentRoute, $action);
292:                })->middleware($generatorConfig->get('middleware', [RestrictedDocsAccess::class]));
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/vendor/dedoc/scramble/src/ScrambleServiceProvider.php",
  "offset": 240,
  "limit": 60
}
```

<sub>↳ نتيجة أداة:</sub>

```
240	
241	                $operationExtensions = array_values(array_filter(
242	                    $extensions,
243	                    fn ($e) => is_a($e, OperationExtension::class, true),
244	                ));
245	
246	                $transformers->append($operationExtensions);
247	            })
248	            ->withDocumentTransformers([
249	                AddDocumentTags::class,
250	                CleanupUnusedResponseReferencesTransformer::class,
251	            ]);
252	
253	        if (Scramble::$defaultRoutesIgnored) {
254	            Scramble::configure()->expose(false);
255	        }
256	
257	        $this->app->booted(function () {
258	            $this->registerRoutes();
259	        });
260	    }
261	
262	    private function registerRoutes(): void
263	    {
264	        foreach (Scramble::getConfigurationsInstance()->all() as $api => $generatorConfig) {
265	            /** @var Router $router */
266	            $router = $this->app->get(Router::class);
267	
268	            if ($generatorConfig->uiRoute) {
269	                $cb = is_callable($generatorConfig->uiRoute)
270	                    ? $generatorConfig->uiRoute
271	                    : fn ($router, $action) => $router->get($generatorConfig->uiRoute, $action);
272	
273	                $cb($router, function (Generator $generator) use ($api) {
274	                    $config = Scramble::getGeneratorConfig($api);
275	
276	                    return view('scramble::docs', [
277	                        'spec' => $generator($config),
278	                        'config' => $config,
279	                    ]);
280	                })->middleware($generatorConfig->get('middleware', [RestrictedDocsAccess::class]));
281	            }
282	
283	            if ($generatorConfig->documentRoute) {
284	                $cb = is_callable($generatorConfig->documentRoute)
285	                    ? $generatorConfig->documentRoute
286	                    : fn ($router, $action) => $router->get($generatorConfig->documentRoute, $action);
287	
288	                $cb($router, function (Generator $generator) use ($api) {
289	                    $config = Scramble::getGeneratorConfig($api);
290	
291	                    return response()->json($generator($config), options: JSON_PRETTY_PRINT);
292	                })->middleware($generatorConfig->get('middleware', [RestrictedDocsAccess::class]));
293	            }
294	        }
295	    }
296	}
297	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/vendor/dedoc/scramble/src/GeneratorConfig.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace Dedoc\Scramble;
4	
5	use Closure;
6	use Dedoc\Scramble\Configuration\DocumentTransformers;
7	use Dedoc\Scramble\Configuration\OperationTransformers;
8	use Dedoc\Scramble\Configuration\ParametersExtractors;
9	use Dedoc\Scramble\Configuration\ServerVariables;
10	use Dedoc\Scramble\Support\Generator\ServerVariable;
11	use Illuminate\Routing\Route;
12	use Illuminate\Routing\Router;
13	use Illuminate\Support\Arr;
14	use Illuminate\Support\Str;
15	use ReflectionFunction;
16	use ReflectionNamedType;
17	
18	class GeneratorConfig
19	{
20	    /**
21	     * @var (Closure(Router, mixed): Route)|string|null
22	     */
23	    public Closure|string|null $uiRoute = null;
24	
25	    /**
26	     * @var (Closure(Router, mixed): Route)|string|null
27	     */
28	    public Closure|string|null $documentRoute = null;
29	
30	    public function __construct(
31	        private array $config = [],
32	        private ?Closure $routeResolver = null,
33	        public readonly ParametersExtractors $parametersExtractors = new ParametersExtractors,
34	        public readonly OperationTransformers $operationTransformers = new OperationTransformers,
35	        public readonly DocumentTransformers $documentTransformers = new DocumentTransformers,
36	        public readonly ServerVariables $serverVariables = new ServerVariables,
37	    ) {}
38	
39	    public function config(array $config)
40	    {
41	        $this->config = $config;
42	
43	        return $this;
44	    }
45	
46	    public function routes(?Closure $routeResolver = null)
47	    {
48	        if (count(func_get_args()) === 0) {
49	            return $this->routeResolver ?: $this->defaultRoutesFilter(...);
50	        }
51	
52	        if ($routeResolver) {
53	            $this->routeResolver = $routeResolver;
54	        }
55	
56	        return $this;
57	    }
58	
59	    /**
60	     * @param  (Closure(Router, mixed): Route)|string|false  $ui
61	     * @param  (Closure(Router, mixed): Route)|string|false  $document
62	     */
63	    public function expose(Closure|string|false $ui = false, Closure|string|false $document = false): static
64	    {
65	        if (count(func_get_args()) === 1 && isset(func_get_args()[0]) && func_get_args()[0] === false) {
66	            $this->uiRoute = null;
67	            $this->documentRoute = null;
68	
69	            return $this;
70	        }
71	
72	        $this->uiRoute = $ui ?: null;
73	        $this->documentRoute = $document ?: null;
74	
75	        return $this;
76	    }
77	
78	    private function defaultRoutesFilter(Route $route)
79	    {
80	        $expectedDomain = $this->get('api_domain');
81	
82	        $isBaseMatching = ! ($prefix = $this->get('api_path', 'api')) || Str::startsWith($route->uri, $prefix);
83	
84	        return $isBaseMatching
85	            && (! $expectedDomain || $route->getDomain() === $expectedDomain);
86	    }
87	
88	    public function afterOpenApiGenerated(?callable $afterOpenApiGenerated = null)
89	    {
90	        if (count(func_get_args()) === 0) {
91	            return $this->documentTransformers->all();
92	        }
93	
94	        if ($afterOpenApiGenerated) {
95	            $this->documentTransformers->append($afterOpenApiGenerated);
96	        }
97	
98	        return $this;
99	    }
100	
101	    public function useConfig(array $config): static
102	    {
103	        $this->config = $config;
104	
105	        return $this;
106	    }
107	
108	    public function withParametersExtractors(callable $callback): static
109	    {
110	        $callback($this->parametersExtractors);
111	
112	        return $this;
113	    }
114	
115	    public function withOperationTransformers(array|string|callable $cb): static
116	    {
117	        if ($this->isOperationTransformerMapper($cb)) {
118	            $cb($this->operationTransformers);
119	
120	            return $this;
121	        }
122	
123	        $this->operationTransformers->append($cb);
124	
125	        return $this;
126	    }
127	
128	    private function isOperationTransformerMapper($cb): bool
129	    {
130	        if (! $cb instanceof Closure) {
131	            return false;
132	        }
133	
134	        $reflection = new ReflectionFunction($cb);
135	
136	        return count($reflection->getParameters()) === 1
137	            && $reflection->getParameters()[0]->getType() instanceof ReflectionNamedType
138	            && is_a($reflection->getParameters()[0]->getType()->getName(), OperationTransformers::class, true);
139	    }
140	
141	    public function withDocumentTransformers(array|string|callable $cb): static
142	    {
143	        if ($this->isDocumentTransformerMapper($cb)) {
144	            $cb($this->documentTransformers);
145	
146	            return $this;
147	        }
148	
149	        $this->documentTransformers->append($cb);
150	
151	        return $this;
152	    }
153	
154	    private function isDocumentTransformerMapper($cb): bool
155	    {
156	        if (! $cb instanceof Closure) {
157	            return false;
158	        }
159	
160	        $reflection = new ReflectionFunction($cb);
161	
162	        return count($reflection->getParameters()) === 1
163	            && $reflection->getParameters()[0]->getType() instanceof ReflectionNamedType
164	            && is_a($reflection->getParameters()[0]->getType()->getName(), DocumentTransformers::class, true);
165	    }
166	
167	    /**
168	     * @param  (callable(ServerVariables): void)|array<string, ServerVariable>  $variables
169	     */
170	    public function withServerVariables(callable|array $variables)
171	    {
172	        if (is_callable($variables)) {
173	            $variables($this->serverVariables);
174	
175	            return $this;
176	        }
177	
178	        $this->serverVariables->use($variables);
179	
180	        return $this;
181	    }
182	
183	    public function get(string $key, mixed $default = null)
184	    {
185	        return Arr::get($this->config, $key, $default);
186	    }
187	}
188	
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "find vendor/dedoc/scramble -name \"GeneratorConfigCollection.php\" -exec cat {} \\;",
  "description": "Read config collection"
}
```

<sub>↳ نتيجة أداة:</sub>

```
<?php

namespace Dedoc\Scramble\Configuration;

use Dedoc\Scramble\GeneratorConfig;
use Dedoc\Scramble\Scramble;
use Illuminate\Routing\Router;
use LogicException;

class GeneratorConfigCollection
{
    /**
     * @var array<string, GeneratorConfig>
     */
    private array $apis = [];

    public function __construct()
    {
        $this->apis[Scramble::DEFAULT_API] = $this->buildDefaultApiConfiguration();
    }

    private function buildDefaultApiConfiguration(): GeneratorConfig
    {
        return (new GeneratorConfig)
            ->expose(
                ui: fn (Router $router, $action) => $router->get('docs/api', $action)->name('scramble.docs.ui'),
                document: fn (Router $router, $action) => $router->get('docs/api.json', $action)->name('scramble.docs.document'),
            );
    }

    public function get(string $name): GeneratorConfig
    {
        if (! array_key_exists($name, $this->apis)) {
            throw new LogicException("$name API is not registered. Register the API using `Scramble::registerApi` first.");
        }

        return $this->apis[$name];
    }

    public function register(string $name, array $config): GeneratorConfig
    {
        $this->apis[$name] = $generatorConfig = new GeneratorConfig(
            config: array_merge(config('scramble') ?: [], $config),
            parametersExtractors: clone $this->apis[Scramble::DEFAULT_API]->parametersExtractors,
            operationTransformers: clone $this->apis[Scramble::DEFAULT_API]->operationTransformers,
            documentTransformers: clone $this->apis[Scramble::DEFAULT_API]->documentTransformers,
            serverVariables: clone $this->apis[Scramble::DEFAULT_API]->serverVariables,
        );

        return $generatorConfig;
    }

    public function all(): array
    {
        return $this->apis;
    }
}
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/vendor/dedoc/scramble/src/Scramble.php",
  "offset": 148,
  "limit": 40
}
```

<sub>↳ نتيجة أداة:</sub>

```
148	    public static function registerUiRoute(string $path, string $api = 'default'): Route
149	    {
150	        $config = static::getGeneratorConfig($api);
151	
152	        return RouteFacade::get($path, function (Generator $generator) use ($api) {
153	            $config = static::getGeneratorConfig($api);
154	
155	            return view('scramble::docs', [
156	                'spec' => $generator($config),
157	                'config' => $config,
158	            ]);
159	        })
160	            ->middleware($config->get('middleware', [RestrictedDocsAccess::class]));
161	    }
162	
163	    public static function registerJsonSpecificationRoute(string $path, string $api = 'default'): Route
164	    {
165	        $config = static::getGeneratorConfig($api);
166	
167	        return RouteFacade::get($path, function (Generator $generator) use ($api) {
168	            $config = static::getGeneratorConfig($api);
169	
170	            return response()->json($generator($config), options: JSON_PRETTY_PRINT);
171	        })
172	            ->middleware($config->get('middleware', [RestrictedDocsAccess::class]));
173	    }
174	
175	    public static function getGeneratorConfig(string $api)
176	    {
177	        return static::getConfigurationsInstance()->get($api);
178	    }
179	
180	    public static function infer(): Infer
181	    {
182	        return app(Infer::class);
183	    }
184	
185	    /** @internal */
186	    public static function getConfigurationsInstance(): GeneratorConfigCollection
187	    {
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -nE \"Route::(prefix|group|get|post|put|patch|delete|any|resource|apiResource)\\(\" routes/mobile.php | grep -vE \"mobile|country_code|\\\\\\$mobileCountryRoutes|function\" ; echo \"=== all prefixes ===\"; grep -nE \"prefix\" routes/mobile.php; echo \"=== deliveryApp ===\"; grep -nE \"prefix|Route::\" routes/deliveryApp.php | head -20",
  "description": "Verify all mobile routes under mobile prefix"
}
```

<sub>↳ نتيجة أداة:</sub>

```
47:            Route::post('register', [MobileAuthController::class, 'register']);
48:            Route::post('/register/otp/verify', [MobileAuthController::class, 'verifyAccount']);
49:            Route::post('login', [MobileAuthController::class, 'login']);
50:            Route::post('login/otp/verify', [MobileAuthController::class, 'verifyLoginOTP']);
51:            Route::post('login/otp/resend', [MobileAuthController::class, 'resendLoginOTP']);
52:            Route::post('social-login', [MobileAuthController::class, 'socialLogin']);
54:            Route::post('/register/otp/resend', [MobileAuthController::class, 'resendOTP']);
56:            Route::post('/password/forget', [MobileAuthController::class, 'forgetPassword']);
57:            Route::post('/password/otp/verify', [MobileAuthController::class, 'verifyOTP']);
58:            Route::post('/password/reset', [MobileAuthController::class, 'resetPassword']);
60:                Route::post('/devices-token', [MobileAuthController::class, 'updateDevicesToken']);
61:                Route::post('/logout', [MobileAuthController::class, 'logout']);
62:                Route::post('/profile/complete', [MobileAuthController::class, 'completeProfile']);
63:                Route::get('/language', [MobileAuthController::class, 'getLanguage']);
64:                Route::put('/language', [MobileAuthController::class, 'updateLanguage']);
66:                Route::delete('/account/delete', [MobileAuthController::class, 'deleteAccount']);
68:                Route::put('social-login/referral', [MobileAuthController::class, 'setReferralCodeInSocialLogin']);
70:                Route::post('/email/verify/otp/send', [MobileAuthController::class, 'sendOtpToVerifyEmail']);
71:                Route::post('/email/verify', [MobileAuthController::class, 'verifyEmail']);
73:                Route::post('/phone/change/otp/send', [MobileAuthController::class, 'sendOTPToChangePhone']);
74:                Route::put('/phone/change', [MobileAuthController::class, 'changePhone']);
77:                    Route::get('/', [HistoryNotificationController::class, 'getAllNotifications']);
78:                    Route::post('/read/all', [HistoryNotificationController::class, 'markAllAsRead']);
79:                    Route::post('/read/{id}', [HistoryNotificationController::class, 'markAsRead']);
80:                    Route::get('/unread-count', [HistoryNotificationController::class, 'getUnreadCount']);
86:            Route::get('/{slug}', [MobilePageController::class, 'getPageBySlug'])->middleware('optionalLogin');
91:                Route::get('/latest-completed', [MobileOrderController::class, 'getLatestCompletedOrder']);
92:                Route::get('/my-orders', [MobileOrderController::class, 'getUserOrders']);
93:                Route::get('/{id}', [MobileOrderController::class, 'getOrderById']);
94:                Route::get('/failed/{id}', [MobileOrderController::class, 'getFailedCcOrderById']);
96:                $checkoutRoute = Route::post('/checkout', [MobileOrderController::class, 'placeOrder']);
99:                Route::post('/checkout/preview', [MobileOrderController::class, 'createTempOrder']);
100:                Route::post('/{id}/again', [MobileOrderController::class, 'orderAgain']);
101:                Route::put('/{id}/review', [MobileOrderController::class, 'reviewOrder']);
103:            Route::get('/checkout/sections/{token}', [MobileOrderController::class, 'getCheckoutSections']);
107:            Route::get('filters', [MobileProductController::class, 'getGlobalFilters']);
108:            Route::get('all', [MobileProductController::class, 'pagination']);
109:            Route::get('{id}/related', [MobileProductController::class, 'getRelatedProducts']);
110:            Route::get('/{id}/{branch_id?}', [MobileProductController::class, 'getById']);
114:            Route::get('/', [MobileReviewController::class, 'getAllReviews']);
116:                Route::post('/', [MobileReviewController::class, 'create']);
122:                Route::get('/', [MobileUserController::class, 'getCurrentPoints']);
123:                Route::get('/history', [MobileUserController::class, 'getPointsWithHistory']);
129:                Route::get('/history', [MobileUserController::class, 'getWalletHistories']);
135:                $getAll = Route::get('/', [MobileCartItemController::class, 'getAllCart']);
136:                $add    = Route::post('/', [MobileCartItemController::class, 'addToCart']);
137:                $update = Route::put('/{id}', [MobileCartItemController::class, 'updateCartItem']);
138:                $delete = Route::delete('/{id}', [MobileCartItemController::class, 'deleteCartItem']);
147:                Route::get('/related', [MobileCartItemController::class, 'getRelatedCartItems']);
148:                Route::post('/bulk', [MobileCartItemController::class, 'bulkStore']);
149:                Route::post('/calculate', [MobileCartItemController::class, 'calculateCart']);
150:                Route::delete('/clear', [MobileCartItemController::class, 'clearCart']);
156:                Route::get('/', [MobileWishlistController::class, 'getWishlists']);
157:                Route::post('/', [MobileWishlistController::class, 'createWishlist']);
158:                Route::delete('/', [MobileWishlistController::class, 'deleteWishlist']);
163:            Route::get('/', [SearchKeywordController::class, 'pagination']);
164:            Route::post('/', [SearchKeywordController::class, 'search']);
166:                Route::get('/recent', [SearchKeywordController::class, 'getRecent']);
171:            Route::get('/{id}', [MobileShopCategoryController::class, 'getShopCategoryByID']);
176:                Route::get('/coupon', [MobileUserController::class, 'getUserCoupons']);
182:                Route::post('/contact-us', [FormController::class, 'storeContactUs']);
187:            Route::get('/', [RewardController::class, 'pagination']);
191:            Route::get('/workingHours', [MobileSettingController::class, 'getWorkingHours']);
=== all prefixes ===
22:// Payment callback — fixed URL, no country prefix (same as payment routes in
26:Route::prefix('mobile/payment/mpgs')->group(function () {
35://   1. No prefix        → /api/mobile/...        (Egypt, default country)
38:// $withNames = true  on the first (no-prefix) registration so that named-route
41:// The country-prefixed registration omits names to avoid duplicate-name errors.
45:    Route::group(['prefix' => 'mobile'], function () use ($withNames) {
46:        Route::group(['prefix' => 'auth'], function () {
76:                Route::group(['prefix' => 'notifications'], function () {
85:        Route::group(['prefix' => 'pages'], function () {
89:        Route::group(['prefix' => 'orders'], function () use ($withNames) {
106:        Route::group(['prefix' => 'products'], routes: function () {
113:        Route::group(['prefix' => 'reviews'], routes: function () {
120:        Route::group(['prefix' => 'points'], routes: function () {
127:        Route::group(['prefix' => 'wallet'], routes: function () {
133:        Route::group(['prefix' => 'cart'], routes: function () use ($withNames) {
154:        Route::group(['prefix' => 'wishlists'], routes: function () {
162:        Route::group(['prefix' => 'search'], function () {
170:        Route::group(['prefix' => 'shopCategories'], function () {
174:        Route::group(['prefix' => 'user'], routes: function () {
180:        Route::group(['prefix' => 'forms'], function () {
186:        Route::group(['prefix' => 'rewards'], function () {
190:        Route::group(['prefix' => 'setting'], function () {
196:// Registration 1: No prefix → Egypt (default country), names assigned
199:// Registration 2: /{country_code}/ prefix → country-specific, no duplicate names
200:Route::prefix('{country_code}')
=== deliveryApp ===
9:Route::group(['prefix' => 'delivery', 'middleware' => ['api.password']], function () {
10:    Route::group(['prefix' => 'auth'], function () {
11:        Route::post('login', [AuthController::class, 'login']);
12:        Route::post('forgot-password', [AuthController::class, 'forgotPassword']);
13:        Route::post('verify-otp', [AuthController::class, 'verifyOtp']);
14:        Route::post('reset-password', [AuthController::class, 'resetPassword']);
16:        Route::middleware(['JwtMiddleware'])->group(function () {
17:            Route::post('logout', [AuthController::class, 'logout']);
18:            Route::post('change-password', [AuthController::class, 'changePassword']);
20:            Route::group(['prefix' => 'profile'], function () {
21:                Route::get('/', [AuthController::class, 'profile']);
25:            Route::group(['prefix' => 'notifications'], function () {
26:                Route::get('/', [HistoryNotificationController::class, 'getAllNotifications']);
27:                Route::post('/read/all', [HistoryNotificationController::class, 'markAllAsRead']);
28:                Route::post('/read/{id}', [HistoryNotificationController::class, 'markAsRead']);
29:                Route::get('/unread-count', [HistoryNotificationController::class, 'getUnreadCount']);
34:    Route::group(['prefix' => 'orders'], function () {
35:        Route::middleware(['JwtMiddleware'])->group(function () {
36:            Route::get('/statistics', [OrderController::class, 'statistics']);
37:            Route::get('/', [OrderController::class, 'getOrders']);
```

## 🤖 كلود

<sub>🔧 Edit</sub>

```json
{
  "replace_all": false,
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php",
  "old_string": "        Scramble::afterOpenApiGenerated(function (OpenApi $openApi) {\n            $openApi->secure(\n                SecurityScheme::http('bearer', 'JWT')\n            );\n        });",
  "new_string": "        $secureWithJwt = function (OpenApi $openApi) {\n            $openApi->secure(\n                SecurityScheme::http('bearer', 'JWT')\n            );\n        };\n\n        Scramble::afterOpenApiGenerated($secureWithJwt);"
}
```

<sub>↳ نتيجة أداة:</sub>

```
The file /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php has been updated successfully. (file state is current in your context — no need to Read it back)
```

## 🤖 كلود

<sub>🔧 Edit</sub>

```json
{
  "replace_all": false,
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php",
  "old_string": "        // routes/api.php registers every country-scoped route twice — once with\n        // no prefix (default country) and once under {country_code}/ — so both\n        // resolve to the same controller action. Without this filter, Scramble\n        // documents both registrations and every endpoint shows up duplicated.\n        Scramble::routes(function (RoutingRoute $route) {\n            $prefix = config('scramble.api_path', 'api');\n            $isApiRoute = ! $prefix || Str::startsWith($route->uri(), $prefix);\n            $isCountryPrefixedDuplicate = Str::contains($route->uri(), '{country_code}');\n\n            return $isApiRoute && ! $isCountryPrefixedDuplicate;\n        });",
  "new_string": "        // routes/api.php registers every country-scoped route twice — once with\n        // no prefix (default country) and once under {country_code}/ — so both\n        // resolve to the same controller action. Without this filter, Scramble\n        // documents both registrations and every endpoint shows up duplicated.\n        $mobilePrefix = trim(config('scramble.api_path', 'api'), '/') . '/mobile';\n\n        Scramble::routes(function (RoutingRoute $route) use ($mobilePrefix) {\n            $prefix = config('scramble.api_path', 'api');\n            $isApiRoute = ! $prefix || Str::startsWith($route->uri(), $prefix);\n            $isCountryPrefixedDuplicate = Str::contains($route->uri(), '{country_code}');\n            $isMobileRoute = Str::startsWith($route->uri(), $mobilePrefix);\n\n            return $isApiRoute && ! $isCountryPrefixedDuplicate && ! $isMobileRoute;\n        });\n\n        // Dedicated docs area for routes/mobile.php, served at /docs/api/mobile\n        // and /docs/api/mobile.json, so the mobile API is documented separately\n        // from the main /docs/api site.\n        Scramble::registerApi('mobile', [\n            'api_path' => $mobilePrefix,\n            'info' => ['version' => env('MOBILE_API_VERSION', env('API_VERSION', '0.0.1'))],\n            'ui' => ['title' => 'TITAN Mobile API'],\n        ])->routes(function (RoutingRoute $route) use ($mobilePrefix) {\n            $isMobileRoute = Str::startsWith($route->uri(), $mobilePrefix);\n            $isCountryPrefixedDuplicate = Str::contains($route->uri(), '{country_code}');\n\n            return $isMobileRoute && ! $isCountryPrefixedDuplicate;\n        });\n\n        Scramble::configure('mobile')->afterOpenApiGenerated($secureWithJwt);\n\n        Scramble::registerUiRoute('docs/api/mobile', api: 'mobile');\n        Scramble::registerJsonSpecificationRoute('docs/api/mobile.json', api: 'mobile');"
}
```

<sub>↳ نتيجة أداة:</sub>

```
The file /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php has been updated successfully. (file state is current in your context — no need to Read it back)
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "php artisan route:list 2>&1 | grep -iE \"docs/api|scramble\" ; echo \"---\"; php artisan route:list --path=api/mobile 2>&1 | head -5",
  "description": "Check docs routes registered"
}
```

<sub>↳ نتيجة أداة:</sub>

```
  GET|HEAD        docs/api .................................. scramble.docs.ui
  GET|HEAD        docs/api.json ....................... scramble.docs.document
  GET|HEAD        docs/api/mobile ............................................ 
  GET|HEAD        docs/api/mobile.json ....................................... 
---

  DELETE    api/mobile/auth/account/delete Apis\Mobile\AuthController@deleteA…
  POST      api/mobile/auth/devices-token Apis\Mobile\AuthController@updateDe…
  POST      api/mobile/auth/email/verify Apis\Mobile\AuthController@verifyEma…
  POST      api/mobile/auth/email/verify/otp/send Apis\Mobile\AuthController@…
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "php artisan scramble:export --api=mobile --path=/private/tmp/claude-501/-Users-yossefashraf-Documents-CodexMitchDesigns-Titan/0d314f02-dab3-4717-8a0e-3a78cdf59ab1/scratchpad/mobile.json 2>&1 | tail -20; echo \"EXIT $?\"",
  "description": "Export mobile OpenAPI spec"
}
```

<sub>↳ نتيجة أداة:</sub>

```
  SQLSTATE[HY000] [2002] Connection refused (Connection: mysql, SQL: select column_name as `name`, data_type as `type_name`, column_type as `type`, collation_name as `collation`, is_nullable as `nullable`, column_default as `default`, column_comment as `comment`, generation_expression as `expression`, extra as `extra` from information_schema.columns where table_schema = 'mitch_titan_abuauf' and table_name = 'users' order by ordinal_position asc)

  at vendor/laravel/framework/src/Illuminate/Database/Connection.php:825
    821▕                     $this->getName(), $query, $this->prepareBindings($bindings), $e
    822▕                 );
    823▕             }
    824▕ 
  ➜ 825▕             throw new QueryException(
    826▕                 $this->getName(), $query, $this->prepareBindings($bindings), $e
    827▕             );
    828▕         }
    829▕     }

  1   [internal]:0
      Dedoc\Scramble\Infer\Services\TemplateTypesSolver::Dedoc\Scramble\Infer\Services\{closure}("data")

  2   [internal]:0
      Dedoc\Scramble\Generator::Dedoc\Scramble\{closure}(Object(Illuminate\Routing\Route))

EXIT 0
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "php -l app/Providers/AppServiceProvider.php",
  "description": "Lint the provider"
}
```

<sub>↳ نتيجة أداة:</sub>

```
No syntax errors detected in app/Providers/AppServiceProvider.php
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php",
  "offset": 84,
  "limit": 45
}
```

<sub>↳ نتيجة أداة:</sub>

```
84	        $secureWithJwt = function (OpenApi $openApi) {
85	            $openApi->secure(
86	                SecurityScheme::http('bearer', 'JWT')
87	            );
88	        };
89	
90	        Scramble::afterOpenApiGenerated($secureWithJwt);
91	
92	        DB::listen(function ($query) {
93	            if ($query->time > 500) {
94	                Log::channel('sql')->warning('Slow query detected', [
95	                    'sql' => $query->sql,
96	                    'bindings' => $query->bindings,
97	                    'time_ms' => $query->time,
98	                    'connection' => $query->connectionName,
99	                ]);
100	            }
101	        });
102	
103	        // routes/api.php registers every country-scoped route twice — once with
104	        // no prefix (default country) and once under {country_code}/ — so both
105	        // resolve to the same controller action. Without this filter, Scramble
106	        // documents both registrations and every endpoint shows up duplicated.
107	        $mobilePrefix = trim(config('scramble.api_path', 'api'), '/') . '/mobile';
108	
109	        Scramble::routes(function (RoutingRoute $route) use ($mobilePrefix) {
110	            $prefix = config('scramble.api_path', 'api');
111	            $isApiRoute = ! $prefix || Str::startsWith($route->uri(), $prefix);
112	            $isCountryPrefixedDuplicate = Str::contains($route->uri(), '{country_code}');
113	            $isMobileRoute = Str::startsWith($route->uri(), $mobilePrefix);
114	
115	            return $isApiRoute && ! $isCountryPrefixedDuplicate && ! $isMobileRoute;
116	        });
117	
118	        // Dedicated docs area for routes/mobile.php, served at /docs/api/mobile
119	        // and /docs/api/mobile.json, so the mobile API is documented separately
120	        // from the main /docs/api site.
121	        Scramble::registerApi('mobile', [
122	            'api_path' => $mobilePrefix,
123	            'info' => ['version' => env('MOBILE_API_VERSION', env('API_VERSION', '0.0.1'))],
124	            'ui' => ['title' => 'TITAN Mobile API'],
125	        ])->routes(function (RoutingRoute $route) use ($mobilePrefix) {
126	            $isMobileRoute = Str::startsWith($route->uri(), $mobilePrefix);
127	            $isCountryPrefixedDuplicate = Str::contains($route->uri(), '{country_code}');
128	
```

## 🤖 كلود

<sub>🔧 Edit</sub>

```json
{
  "replace_all": false,
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php",
  "old_string": "        // Dedicated docs area for routes/mobile.php, served at /docs/api/mobile\n        // and /docs/api/mobile.json, so the mobile API is documented separately\n        // from the main /docs/api site.\n        Scramble::registerApi('mobile', [\n            'api_path' => $mobilePrefix,\n            'info' => ['version' => env('MOBILE_API_VERSION', env('API_VERSION', '0.0.1'))],\n            'ui' => ['title' => 'TITAN Mobile API'],\n        ])->routes(function (RoutingRoute $route) use ($mobilePrefix) {",
  "new_string": "        // Dedicated docs area for routes/mobile.php, served at /docs/api/mobile\n        // and /docs/api/mobile.json, so the mobile API is documented separately\n        // from the main /docs/api site. Start from the base scramble config so the\n        // UI (logo, theme, Try It) matches the main docs, then override per-area.\n        $mobileConfig = config('scramble');\n        $mobileConfig['api_path'] = $mobilePrefix;\n        $mobileConfig['export_path'] = 'api-mobile.json';\n        $mobileConfig['ui']['title'] = 'TITAN Mobile API';\n\n        Scramble::registerApi('mobile', $mobileConfig)\n            ->routes(function (RoutingRoute $route) use ($mobilePrefix) {"
}
```

<sub>↳ نتيجة أداة:</sub>

```
The file /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php has been updated successfully. (file state is current in your context — no need to Read it back)
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php",
  "offset": 116,
  "limit": 24
}
```

<sub>↳ نتيجة أداة:</sub>

```
116	        });
117	
118	        // Dedicated docs area for routes/mobile.php, served at /docs/api/mobile
119	        // and /docs/api/mobile.json, so the mobile API is documented separately
120	        // from the main /docs/api site. Start from the base scramble config so the
121	        // UI (logo, theme, Try It) matches the main docs, then override per-area.
122	        $mobileConfig = config('scramble');
123	        $mobileConfig['api_path'] = $mobilePrefix;
124	        $mobileConfig['export_path'] = 'api-mobile.json';
125	        $mobileConfig['ui']['title'] = 'TITAN Mobile API';
126	
127	        Scramble::registerApi('mobile', $mobileConfig)
128	            ->routes(function (RoutingRoute $route) use ($mobilePrefix) {
129	            $isMobileRoute = Str::startsWith($route->uri(), $mobilePrefix);
130	            $isCountryPrefixedDuplicate = Str::contains($route->uri(), '{country_code}');
131	
132	            return $isMobileRoute && ! $isCountryPrefixedDuplicate;
133	        });
134	
135	        Scramble::configure('mobile')->afterOpenApiGenerated($secureWithJwt);
136	
137	        Scramble::registerUiRoute('docs/api/mobile', api: 'mobile');
138	        Scramble::registerJsonSpecificationRoute('docs/api/mobile.json', api: 'mobile');
139	
```

## 🤖 كلود

<sub>🔧 Edit</sub>

```json
{
  "replace_all": false,
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php",
  "old_string": "        Scramble::registerApi('mobile', $mobileConfig)\n            ->routes(function (RoutingRoute $route) use ($mobilePrefix) {\n            $isMobileRoute = Str::startsWith($route->uri(), $mobilePrefix);\n            $isCountryPrefixedDuplicate = Str::contains($route->uri(), '{country_code}');\n\n            return $isMobileRoute && ! $isCountryPrefixedDuplicate;\n        });",
  "new_string": "        Scramble::registerApi('mobile', $mobileConfig)\n            ->routes(function (RoutingRoute $route) use ($mobilePrefix) {\n                $isMobileRoute = Str::startsWith($route->uri(), $mobilePrefix);\n                $isCountryPrefixedDuplicate = Str::contains($route->uri(), '{country_code}');\n\n                return $isMobileRoute && ! $isCountryPrefixedDuplicate;\n            });"
}
```

<sub>↳ نتيجة أداة:</sub>

```
The file /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php has been updated successfully. (file state is current in your context — no need to Read it back)
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "php -l app/Providers/AppServiceProvider.php && php artisan route:list 2>&1 | grep -iE \"docs/api\"",
  "description": "Lint and confirm routes"
}
```

<sub>↳ نتيجة أداة:</sub>

```
No syntax errors detected in app/Providers/AppServiceProvider.php
  GET|HEAD        docs/api .................................. scramble.docs.ui
  GET|HEAD        docs/api.json ....................... scramble.docs.document
  GET|HEAD        docs/api/mobile ............................................ 
  GET|HEAD        docs/api/mobile.json .......................................
```

## 🤖 كلود

<sub>🔧 Edit</sub>

```json
{
  "replace_all": false,
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php",
  "old_string": "        Scramble::registerUiRoute('docs/api/mobile', api: 'mobile');\n        Scramble::registerJsonSpecificationRoute('docs/api/mobile.json', api: 'mobile');",
  "new_string": "        Scramble::registerUiRoute('docs/api/mobile', api: 'mobile')\n            ->name('scramble.docs.mobile.ui');\n        Scramble::registerJsonSpecificationRoute('docs/api/mobile.json', api: 'mobile')\n            ->name('scramble.docs.mobile.document');"
}
```

<sub>↳ نتيجة أداة:</sub>

```
The file /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php has been updated successfully. (file state is current in your context — no need to Read it back)
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "php -l app/Providers/AppServiceProvider.php && php artisan route:list 2>&1 | grep -iE \"docs/api\"",
  "description": "Verify"
}
```

<sub>↳ نتيجة أداة:</sub>

```
No syntax errors detected in app/Providers/AppServiceProvider.php
  GET|HEAD        docs/api .................................. scramble.docs.ui
  GET|HEAD        docs/api.json ....................... scramble.docs.document
  GET|HEAD        docs/api/mobile .................... scramble.docs.mobile.ui
  GET|HEAD        docs/api/mobile.json ......... scramble.docs.mobile.document
```

## 🤖 كلود

تم. عملت docs مستقلة للموبايل وشلت راوتس الموبايل من `/docs/api` الأساسية.

## التغييرات — [app/Providers/AppServiceProvider.php](app/Providers/AppServiceProvider.php)

1. **فلتر `/docs/api` الأساسي**: أضفت استثناء لأي راوت بيبدأ بـ `api/mobile` فمابقاش بيظهر في الدوكس الرئيسية.

2. **Scramble API جديد اسمه `mobile`**: بياخد نفس إعدادات الـ config الأساسية (اللوجو، الثيم، Try It، والـ `RestrictedDocsAccess` middleware — يعني برضه admin-only)، مع:
   - `api_path` = `api/mobile`
   - عنوان UI: `TITAN Mobile API`
   - نفس الـ JWT bearer security scheme
   - نفس استثناء الـ `{country_code}` المكرر

3. **راوتس جديدة**:
   | URL | Name |
   |---|---|
   | `/docs/api/mobile` | `scramble.docs.mobile.ui` |
   | `/docs/api/mobile.json` | `scramble.docs.mobile.document` |

الفلتر بيعتمد على أن كل راوتس [routes/mobile.php](routes/mobile.php) تحت البادئة `mobile/` (اتأكدت من ده — بما فيها الـ payment callback والنسخة المكررة بـ `{country_code}`).

## ملاحظة
مش قادر أعمل `scramble:export` كامل للتأكد من التوليد لأن الـ DB مش شغالة في البيئة دي (`Connection refused` — مش علاقة بالتعديل). التسجيل نفسه شغال والراوتس ظهرت صح. لما تفتح `titan.test` جرّب `https://titan.test/docs/api/mobile` وتأكد إن `https://titan.test/docs/api` مافيهاش موبايل.

<sub>⚙️ [system] subtype=stop_hook_summary level=suggestion ctx=</sub>

## 👤 إنت

https://titan.test/docs/api لسه فيها الموبايل

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "ls -la bootstrap/cache/ 2>/dev/null; echo \"---\"; php artisan config:clear; php artisan route:clear; php artisan cache:clear 2>&1 | tail -2; echo \"---scramble cache?---\"; grep -rn \"cache\" config/scramble.php; grep -rn \"Cache::\" vendor/dedoc/scramble/src/Generator.php vendor/dedoc/scramble/src/Http/ 2>/dev/null | head",
  "description": "Clear caches, check for scramble spec cache"
}
```

<sub>↳ نتيجة أداة:</sub>

```
total 184
drwxr-xr-x@ 9 yossefashraf  staff    288 Sep  8 10:36 .
drwxr-xr-x@ 5 yossefashraf  staff    160 Sep  8 10:35 ..
-rwxr-xr-x@ 1 yossefashraf  staff     14 Feb 24  2025 .gitignore
-rwxr-xr-x@ 1 yossefashraf  staff  41239 Aug 23 11:48 blade-icons.php
-rw-r--r--@ 1 yossefashraf  staff    923 Aug 23 11:48 events.php
drwxr-xr-x@ 3 yossefashraf  staff     96 Apr 14  2025 filament
-rwxr-xr-x@ 1 yossefashraf  staff   1563 Sep  8 10:08 modules.php
-rwxr-xr-x@ 1 yossefashraf  staff   7474 Sep  6 16:53 packages.php
-rwxr-xr-x@ 1 yossefashraf  staff  26478 Sep  8 10:36 services.php
---

   INFO  Configuration cache cleared successfully.  


   INFO  Route cache cleared successfully.  

   INFO  Application cache cleared successfully.  

---scramble cache?---
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "php -r '\nrequire \"vendor/autoload.php\";\n$app = require_once \"bootstrap/app.php\";\n$app->make(Illuminate\\Contracts\\Console\\Kernel::class)->bootstrap();\n$config = Dedoc\\Scramble\\Scramble::getGeneratorConfig(\"default\");\n$resolver = $config->routes();\n$routes = app(\"router\")->getRoutes()->getRoutes();\n$matched = 0; $mobileMatched = [];\nforeach ($routes as $r) {\n    if ($resolver($r)) {\n        $matched++;\n        if (str_contains($r->uri(), \"mobile\")) $mobileMatched[] = $r->uri();\n    }\n}\necho \"default matched: $matched\\n\";\necho \"mobile still in default: \" . count($mobileMatched) . \"\\n\";\nforeach (array_slice($mobileMatched,0,15) as $u) echo \"  $u\\n\";\n$mc = Dedoc\\Scramble\\Scramble::getGeneratorConfig(\"mobile\");\n$mr = $mc->routes();\n$mcount=0; foreach ($routes as $r) if ($mr($r)) $mcount++;\necho \"mobile api matched: $mcount\\n\";\n'",
  "description": "Test Scramble route resolvers"
}
```

<sub>↳ نتيجة أداة:</sub>

```
default matched: 267
mobile still in default: 4
  api/salesucre/mobile/orders/checkout
  api/salesucre/mobile/products/most-purchased
  api/salesucre/mobile/address
  api/salesucre/mobile/address/{id}
mobile api matched: 64
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -n \"salesucre\\|mobile\\|SaleSucre\\|most-purchased\" routes/api.php",
  "description": "Find salesucre mobile routes"
}
```

<sub>↳ نتيجة أداة:</sub>

```
(Bash completed with no output)
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rn \"salesucre\\|most-purchased\" routes/ modules/*/routes/ 2>/dev/null",
  "description": "Locate salesucre mobile routes across modules"
}
```

<sub>↳ نتيجة أداة:</sub>

```
modules/SaleSucre/routes/mobile.php:30:            Route::get('/most-purchased', [ProductController::class, 'getMostPurchasedProducts']);
modules/SaleSucre/routes/api.php:12://   1. No prefix        → /api/salesucre/...      (Egypt, default country)
modules/SaleSucre/routes/api.php:13://   2. {country_code}/  → /api/sa/salesucre/...   (country-specific)
modules/SaleSucre/routes/api.php:16:$domain = 'salesucre';
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "sed -n '1,60p' modules/SaleSucre/routes/mobile.php; echo \"...\"; grep -n \"prefix\\|mobile\\|require\\|group\" modules/SaleSucre/routes/mobile.php",
  "description": "Inspect SaleSucre mobile routes"
}
```

<sub>↳ نتيجة أداة:</sub>

```
<?php

use App\Http\Middleware\SetCountryContext;
use Illuminate\Support\Facades\Route;
use Modules\SaleSucre\Http\Controllers\Apis\Mobile\OrderController;
use Modules\SaleSucre\Http\Controllers\Apis\Mobile\ProductController;
use Modules\SaleSucre\app\Http\Controllers\Apis\Mobile\AddressController;

// =============================================================================
// All country-scoped SaleSucre mobile routes.
//
// Registered TWICE:
//   1. No prefix        → /api/orders/...     (Egypt, default country)
//   2. {country_code}/  → /api/sa/orders/...  (country-specific)
//
// Names are only assigned on the first (no-prefix) registration to prevent
// duplicate-name errors from the second registration.
// =============================================================================

$mobileCountryRoutes = function (bool $withNames = true) {
    Route::group(["prefix" => "orders"], function () use ($withNames) {
        Route::middleware(['JwtMiddleware'])->group(function () use ($withNames) {
            $checkout = Route::post('/checkout', [OrderController::class, 'placeOrder']);
            if ($withNames) $checkout->name('mobile.checkout.submit');
        });
    });

    Route::group(["prefix" => "/products"], function () {
        Route::middleware(['JwtMiddleware'])->group(function () {
            Route::get('/most-purchased', [ProductController::class, 'getMostPurchasedProducts']);
        });
    });

    Route::group(["prefix" => "address"], function () {
        Route::middleware(['JwtMiddleware'])->group(function () {
            Route::post('/', [AddressController::class, 'createAddress']);
            Route::put('/{id}', [AddressController::class, 'updateAddress']);
        });
    });
};

// Registration 1: No prefix → Egypt (default country), names assigned
Route::middleware([SetCountryContext::class])->group(fn() => $mobileCountryRoutes(true));

// Registration 2: /{country_code}/ prefix → country-specific, no duplicate names
Route::prefix('{country_code}')
    ->where(['country_code' => '[a-z]{2,3}'])
    ->middleware([SetCountryContext::class])
    ->group(fn() => $mobileCountryRoutes(false));
...
10:// All country-scoped SaleSucre mobile routes.
13://   1. No prefix        → /api/orders/...     (Egypt, default country)
16:// Names are only assigned on the first (no-prefix) registration to prevent
20:$mobileCountryRoutes = function (bool $withNames = true) {
21:    Route::group(["prefix" => "orders"], function () use ($withNames) {
22:        Route::middleware(['JwtMiddleware'])->group(function () use ($withNames) {
24:            if ($withNames) $checkout->name('mobile.checkout.submit');
28:    Route::group(["prefix" => "/products"], function () {
29:        Route::middleware(['JwtMiddleware'])->group(function () {
34:    Route::group(["prefix" => "address"], function () {
35:        Route::middleware(['JwtMiddleware'])->group(function () {
42:// Registration 1: No prefix → Egypt (default country), names assigned
43:Route::middleware([SetCountryContext::class])->group(fn() => $mobileCountryRoutes(true));
45:// Registration 2: /{country_code}/ prefix → country-specific, no duplicate names
46:Route::prefix('{country_code}')
49:    ->group(fn() => $mobileCountryRoutes(false));
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -n \"mobile\\|prefix\\|require\\|include\\|domain\\|group\" modules/SaleSucre/routes/api.php",
  "description": "See how SaleSucre api.php wires mobile routes"
}
```

<sub>↳ نتيجة أداة:</sub>

```
12://   1. No prefix        → /api/salesucre/...      (Egypt, default country)
16:$domain = 'salesucre';
17:$countryRoutes = function () use ($domain) {
18:    Route::group(['prefix' => "{$domain}/orders"], function () {
21:        Route::middleware(['JwtMiddleware'])->group(function () {
25:    Route::group(['prefix' => "{$domain}/ingredients"], function () {
31:// Registration 1: No prefix → Egypt (default country)
32:Route::middleware([SetCountryContext::class])->group($countryRoutes);
34:// Registration 2: /{country_code}/ prefix → country-specific (e.g. sa, uae)
35:Route::prefix('{country_code}')
38:    ->group($countryRoutes);
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rn \"mobile.php\\|SaleSucre.*mobile\\|routes/mobile\\|loadRoutesFrom\\|mapRoutes\\|RouteServiceProvider\" modules/SaleSucre/ --include=\"*.php\" | grep -vi \"test\"",
  "description": "Find where SaleSucre mobile.php is loaded"
}
```

<sub>↳ نتيجة أداة:</sub>

```
modules/SaleSucre/app/Providers/RouteServiceProvider.php:6:use Illuminate\Foundation\Support\Providers\RouteServiceProvider as ServiceProvider;
modules/SaleSucre/app/Providers/RouteServiceProvider.php:8:class RouteServiceProvider extends ServiceProvider
modules/SaleSucre/app/Providers/RouteServiceProvider.php:59:        Route::middleware('api')->prefix('api/salesucre/mobile')->group(module_path($this->name, '/routes/mobile.php'));
modules/SaleSucre/app/Providers/SaleSucreServiceProvider.php:36:        $this->app->register(RouteServiceProvider::class);
modules/SaleSucre/routes/mobile.php:10:// All country-scoped SaleSucre mobile routes.
modules/SaleSucre/routes/web.php:9:| routes are loaded by the RouteServiceProvider within a group which
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "php -r '\nrequire \"vendor/autoload.php\";\n$app = require_once \"bootstrap/app.php\";\n$app->make(Illuminate\\Contracts\\Console\\Kernel::class)->bootstrap();\n$routes = app(\"router\")->getRoutes()->getRoutes();\nforeach ($routes as $r) {\n  $u = $r->uri();\n  if (str_contains($u, \"/mobile/\") || str_ends_with($u, \"/mobile\")) echo $u . \"\\n\";\n}\n' | sort -u",
  "description": "List all mobile-segment routes"
}
```

<sub>↳ نتيجة أداة:</sub>

```
api/mobile/auth/account/delete
api/mobile/auth/devices-token
api/mobile/auth/email/verify
api/mobile/auth/email/verify/otp/send
api/mobile/auth/language
api/mobile/auth/login
api/mobile/auth/login/otp/resend
api/mobile/auth/login/otp/verify
api/mobile/auth/logout
api/mobile/auth/notifications
api/mobile/auth/notifications/read/all
api/mobile/auth/notifications/read/{id}
api/mobile/auth/notifications/unread-count
api/mobile/auth/password/forget
api/mobile/auth/password/otp/verify
api/mobile/auth/password/reset
api/mobile/auth/phone/change
api/mobile/auth/phone/change/otp/send
api/mobile/auth/profile/complete
api/mobile/auth/register
api/mobile/auth/register/otp/resend
api/mobile/auth/register/otp/verify
api/mobile/auth/social-login
api/mobile/auth/social-login/referral
api/mobile/cart
api/mobile/cart/bulk
api/mobile/cart/calculate
api/mobile/cart/clear
api/mobile/cart/related
api/mobile/cart/{id}
api/mobile/forms/contact-us
api/mobile/orders/checkout
api/mobile/orders/checkout/preview
api/mobile/orders/checkout/sections/{token}
api/mobile/orders/failed/{id}
api/mobile/orders/latest-completed
api/mobile/orders/my-orders
api/mobile/orders/{id}
api/mobile/orders/{id}/again
api/mobile/orders/{id}/review
api/mobile/pages/{slug}
api/mobile/payment/mpgs/mobile/callback
api/mobile/points
api/mobile/points/history
api/mobile/products/all
api/mobile/products/filters
api/mobile/products/{id}/related
api/mobile/products/{id}/{branch_id?}
api/mobile/reviews
api/mobile/rewards
api/mobile/search
api/mobile/search/recent
api/mobile/setting/workingHours
api/mobile/shopCategories/{id}
api/mobile/user/coupon
api/mobile/wallet/history
api/mobile/wishlists
api/salesucre/mobile/address
api/salesucre/mobile/address/{id}
api/salesucre/mobile/orders/checkout
api/salesucre/mobile/products/most-purchased
api/salesucre/mobile/{country_code}/address
api/salesucre/mobile/{country_code}/address/{id}
api/salesucre/mobile/{country_code}/orders/checkout
api/salesucre/mobile/{country_code}/products/most-purchased
api/{country_code}/mobile/auth/account/delete
api/{country_code}/mobile/auth/devices-token
api/{country_code}/mobile/auth/email/verify
api/{country_code}/mobile/auth/email/verify/otp/send
api/{country_code}/mobile/auth/language
api/{country_code}/mobile/auth/login
api/{country_code}/mobile/auth/login/otp/resend
api/{country_code}/mobile/auth/login/otp/verify
api/{country_code}/mobile/auth/logout
api/{country_code}/mobile/auth/notifications
api/{country_code}/mobile/auth/notifications/read/all
api/{country_code}/mobile/auth/notifications/read/{id}
api/{country_code}/mobile/auth/notifications/unread-count
api/{country_code}/mobile/auth/password/forget
api/{country_code}/mobile/auth/password/otp/verify
api/{country_code}/mobile/auth/password/reset
api/{country_code}/mobile/auth/phone/change
api/{country_code}/mobile/auth/phone/change/otp/send
api/{country_code}/mobile/auth/profile/complete
api/{country_code}/mobile/auth/register
api/{country_code}/mobile/auth/register/otp/resend
api/{country_code}/mobile/auth/register/otp/verify
api/{country_code}/mobile/auth/social-login
api/{country_code}/mobile/auth/social-login/referral
api/{country_code}/mobile/cart
api/{country_code}/mobile/cart/bulk
api/{country_code}/mobile/cart/calculate
api/{country_code}/mobile/cart/clear
api/{country_code}/mobile/cart/related
api/{country_code}/mobile/cart/{id}
api/{country_code}/mobile/forms/contact-us
api/{country_code}/mobile/orders/checkout
api/{country_code}/mobile/orders/checkout/preview
api/{country_code}/mobile/orders/checkout/sections/{token}
api/{country_code}/mobile/orders/failed/{id}
api/{country_code}/mobile/orders/latest-completed
api/{country_code}/mobile/orders/my-orders
api/{country_code}/mobile/orders/{id}
api/{country_code}/mobile/orders/{id}/again
api/{country_code}/mobile/orders/{id}/review
api/{country_code}/mobile/pages/{slug}
api/{country_code}/mobile/points
api/{country_code}/mobile/points/history
api/{country_code}/mobile/products/all
api/{country_code}/mobile/products/filters
api/{country_code}/mobile/products/{id}/related
api/{country_code}/mobile/products/{id}/{branch_id?}
api/{country_code}/mobile/reviews
api/{country_code}/mobile/rewards
api/{country_code}/mobile/search
api/{country_code}/mobile/search/recent
api/{country_code}/mobile/setting/workingHours
api/{country_code}/mobile/shopCategories/{id}
api/{country_code}/mobile/user/coupon
api/{country_code}/mobile/wallet/history
api/{country_code}/mobile/wishlists
docs/api/mobile
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php",
  "offset": 100,
  "limit": 32
}
```

<sub>↳ نتيجة أداة:</sub>

```
100	        });
101	
102	        // routes/api.php registers every country-scoped route twice — once with
103	        // no prefix (default country) and once under {country_code}/ — so both
104	        // resolve to the same controller action. Without this filter, Scramble
105	        // documents both registrations and every endpoint shows up duplicated.
106	        $mobilePrefix = trim(config('scramble.api_path', 'api'), '/') . '/mobile';
107	        Scramble::routes(function (RoutingRoute $route) use ($mobilePrefix) {
108	            $prefix = config('scramble.api_path', 'api');
109	            $isApiRoute = ! $prefix || Str::startsWith($route->uri(), $prefix);
110	            $isCountryPrefixedDuplicate = Str::contains($route->uri(), '{country_code}');
111	            $isMobileRoute = Str::startsWith($route->uri(), $mobilePrefix);
112	
113	            return $isApiRoute && ! $isCountryPrefixedDuplicate && ! $isMobileRoute;
114	        });
115	
116	        $mobileConfig = config('scramble');
117	        $mobileConfig['api_path'] = $mobilePrefix;
118	        $mobileConfig['export_path'] = 'api-mobile.json';
119	        $mobileConfig['ui']['title'] = 'TITAN Mobile API';
120	        Scramble::registerApi('mobile', $mobileConfig)
121	            ->routes(function (RoutingRoute $route) use ($mobilePrefix) {
122	                $isMobileRoute = Str::startsWith($route->uri(), $mobilePrefix);
123	                $isCountryPrefixedDuplicate = Str::contains($route->uri(), '{country_code}');
124	
125	                return $isMobileRoute && ! $isCountryPrefixedDuplicate;
126	            });
127	        Scramble::configure('mobile')->afterOpenApiGenerated($secureWithJwt);
128	        Scramble::registerUiRoute('docs/api/mobile', api: 'mobile')
129	            ->name('scramble.docs.mobile.ui');
130	        Scramble::registerJsonSpecificationRoute('docs/api/mobile.json', api: 'mobile')
131	            ->name('scramble.docs.mobile.document');
```

## 🤖 كلود

<sub>🔧 Edit</sub>

```json
{
  "replace_all": false,
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php",
  "old_string": "        // routes/api.php registers every country-scoped route twice — once with\n        // no prefix (default country) and once under {country_code}/ — so both\n        // resolve to the same controller action. Without this filter, Scramble\n        // documents both registrations and every endpoint shows up duplicated.\n        $mobilePrefix = trim(config('scramble.api_path', 'api'), '/') . '/mobile';\n        Scramble::routes(function (RoutingRoute $route) use ($mobilePrefix) {\n            $prefix = config('scramble.api_path', 'api');\n            $isApiRoute = ! $prefix || Str::startsWith($route->uri(), $prefix);\n            $isCountryPrefixedDuplicate = Str::contains($route->uri(), '{country_code}');\n            $isMobileRoute = Str::startsWith($route->uri(), $mobilePrefix);\n\n            return $isApiRoute && ! $isCountryPrefixedDuplicate && ! $isMobileRoute;\n        });\n\n        $mobileConfig = config('scramble');\n        $mobileConfig['api_path'] = $mobilePrefix;\n        $mobileConfig['export_path'] = 'api-mobile.json';\n        $mobileConfig['ui']['title'] = 'TITAN Mobile API';\n        Scramble::registerApi('mobile', $mobileConfig)\n            ->routes(function (RoutingRoute $route) use ($mobilePrefix) {\n                $isMobileRoute = Str::startsWith($route->uri(), $mobilePrefix);\n                $isCountryPrefixedDuplicate = Str::contains($route->uri(), '{country_code}');\n\n                return $isMobileRoute && ! $isCountryPrefixedDuplicate;\n            });\n        Scramble::configure('mobile')->afterOpenApiGenerated($secureWithJwt);",
  "new_string": "        // routes/api.php registers every country-scoped route twice — once with\n        // no prefix (default country) and once under {country_code}/ — so both\n        // resolve to the same controller action. Without this filter, Scramble\n        // documents both registrations and every endpoint shows up duplicated.\n        $apiPrefix = config('scramble.api_path', 'api');\n        $isApiRoute = fn (RoutingRoute $route) => ! $apiPrefix || Str::startsWith($route->uri(), $apiPrefix);\n        $isCountryPrefixedDuplicate = fn (RoutingRoute $route) => Str::contains($route->uri(), '{country_code}');\n\n        // A mobile route is any API route with a `mobile` path segment: the app's\n        // own routes/mobile.php (api/mobile/*) plus module mobile routes such as\n        // SaleSucre's (api/salesucre/mobile/*). These are documented separately\n        // at /docs/api/mobile and excluded from the main /docs/api site.\n        $isMobileRoute = fn (RoutingRoute $route) => Str::contains($route->uri(), '/mobile/')\n            || Str::endsWith($route->uri(), '/mobile');\n\n        Scramble::routes(function (RoutingRoute $route) use ($isApiRoute, $isCountryPrefixedDuplicate, $isMobileRoute) {\n            return $isApiRoute($route) && ! $isCountryPrefixedDuplicate($route) && ! $isMobileRoute($route);\n        });\n\n        $mobileConfig = config('scramble');\n        $mobileConfig['export_path'] = 'api-mobile.json';\n        $mobileConfig['ui']['title'] = 'TITAN Mobile API';\n        Scramble::registerApi('mobile', $mobileConfig)\n            ->routes(function (RoutingRoute $route) use ($isApiRoute, $isCountryPrefixedDuplicate, $isMobileRoute) {\n                return $isApiRoute($route) && ! $isCountryPrefixedDuplicate($route) && $isMobileRoute($route);\n            });\n        Scramble::configure('mobile')->afterOpenApiGenerated($secureWithJwt);"
}
```

<sub>↳ نتيجة أداة:</sub>

```
The file /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Providers/AppServiceProvider.php has been updated successfully. (file state is current in your context — no need to Read it back)
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "php -l app/Providers/AppServiceProvider.php && php -r '\nrequire \"vendor/autoload.php\";\n$app = require_once \"bootstrap/app.php\";\n$app->make(Illuminate\\Contracts\\Console\\Kernel::class)->bootstrap();\n$routes = app(\"router\")->getRoutes()->getRoutes();\n$d = Dedoc\\Scramble\\Scramble::getGeneratorConfig(\"default\")->routes();\n$m = Dedoc\\Scramble\\Scramble::getGeneratorConfig(\"mobile\")->routes();\n$dc=$dm=0;$leak=[];\nforeach ($routes as $r){ if($d($r)){$dc++; if(str_contains($r->uri(),\"mobile\")) $leak[]=$r->uri();} if($m($r)) $dm++; }\necho \"default: $dc (mobile leak: \".count($leak).\")\\n\";\nforeach($leak as $l) echo \"  $l\\n\";\necho \"mobile: $dm\\n\";\n'",
  "description": "Verify no mobile leak in default"
}
```

<sub>↳ نتيجة أداة:</sub>

```
No syntax errors detected in app/Providers/AppServiceProvider.php
default: 263 (mobile leak: 0)
mobile: 68
```

## 🤖 كلود

شفت السبب. غير راوتس [routes/mobile.php](routes/mobile.php)، فيه موديول **SaleSucre** ليه راوتس موبايل خاصة به على البادئة `api/salesucre/mobile/*` (من [modules/SaleSucre/routes/mobile.php](modules/SaleSucre/routes/mobile.php)). الفلتر القديم كان بيطابق `api/mobile` بس فسابها.

## التعديل — [app/Providers/AppServiceProvider.php](app/Providers/AppServiceProvider.php)

غيّرت التعريف: أي راوت API فيه segment اسمه `mobile` في المسار (`/mobile/` أو بينتهي بـ `/mobile`) يتحسب موبايل — ده بيشمل:
- `api/mobile/*` (تطبيق أساسي)
- `api/salesucre/mobile/*` (وأي موديول تاني مستقبلاً)

كمان استخرجت الشروط لـ closures مشتركة (`$isApiRoute`, `$isCountryPrefixedDuplicate`, `$isMobileRoute`) عشان الفلترين يستخدموا نفس المنطق.

## النتيجة (متأكد منها برمجياً)
| Docs | عدد الراوتس | موبايل |
|---|---|---|
| `/docs/api` | 263 | **0** |
| `/docs/api/mobile` | 68 | كلها (64 أساسي + 4 SaleSucre) |

## مهم
مسحت `config:clear` / `route:clear` / `cache:clear`. لو `/docs/api` لسه بتوريك موبايل في المتصفح، اعمل **hard refresh** (Cmd+Shift+R) — واجهة Stoplight بتكاش الـ spec في الصفحة.

<sub>⚙️ [system] subtype=stop_hook_summary level=suggestion ctx=</sub>

## 👤 إنت

بص كده ازاي

_(+ 1 صورة مرفقة)_

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rn \"v2\\|'mobile'\\|\\\"mobile\\\"\\|/mobile\" routes/ modules/*/routes/ modules/*/app/Providers/*RouteServiceProvider*.php app/Providers/ 2>/dev/null | grep -i \"v2\\|mobile\" | grep -vi \"test\" | head -40",
  "description": "Search for v2 mobile route registration"
}
```

<sub>↳ نتيجة أداة:</sub>

```
routes/mobile.php:27:    Route::any('/mobile/callback', [PaymentController::class, 'mpgsMobileCallback'])
routes/mobile.php:35://   1. No prefix        → /api/mobile/...        (Egypt, default country)
routes/mobile.php:36://   2. {country_code}/  → /api/sa/mobile/...     (country-specific)
routes/mobile.php:45:    Route::group(['prefix' => 'mobile'], function () use ($withNames) {
modules/Exception/routes/api.php:58:Route::group(['prefix' => 'v2'], function () {
modules/SaleSucre/app/Providers/RouteServiceProvider.php:53:     * Define the "mobile" routes for the application.
modules/SaleSucre/app/Providers/RouteServiceProvider.php:59:        Route::middleware('api')->prefix('api/salesucre/mobile')->group(module_path($this->name, '/routes/mobile.php'));
app/Providers/RouteServiceProvider.php:63:        $mobileRoutesPath = $modulePath . '/routes/mobile.php';
app/Providers/RouteServiceProvider.php:66:            Route::prefix("api/{$modulePrefix}/mobile")
app/Providers/AppServiceProvider.php:109:        $isMobileRoute = fn (RoutingRoute $route) => Str::contains($route->uri(), '/mobile/')
app/Providers/AppServiceProvider.php:110:            || Str::endsWith($route->uri(), '/mobile');
app/Providers/AppServiceProvider.php:118:        Scramble::registerApi('mobile', $mobileConfig)
app/Providers/AppServiceProvider.php:122:        Scramble::configure('mobile')->afterOpenApiGenerated($secureWithJwt);
app/Providers/AppServiceProvider.php:123:        Scramble::registerUiRoute('docs/api/mobile', api: 'mobile')
app/Providers/AppServiceProvider.php:125:        Scramble::registerJsonSpecificationRoute('docs/api/mobile.json', api: 'mobile')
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

<sub>🔧 Bash</sub>

```json
{
  "command": "sed -n '50,100p' modules/Exception/routes/api.php; echo \"=== grep wishlist v2 mobile in modules ===\"; grep -rn \"wishlist\\|mobile\\|v2\" modules/Exception/routes/api.php",
  "description": "Inspect Exception module v2 routes"
}
```

<sub>↳ نتيجة أداة:</sub>

```
    Route::get('/fillings', [ByoController::class, 'getFillings']);
    Route::get('/options', [ByoController::class, 'getDecorationBasedOnType']);
    Route::get('/preview', [ByoController::class, 'preview']);
    // Keep existing if needed for backward compatibility
    Route::get('/variant-options', [ByoController::class, 'variantOptions']);
});

// Mobile APP (old one)
Route::group(['prefix' => 'v2'], function () {
    Route::post('/login', [WpAuthController::class, 'login']);
    Route::post('/register', [WpAuthController::class, 'register']);

    Route::get('/branches', [WpBranchController::class, 'getBranches']);
    Route::get('/get-serving-branch', [WpBranchController::class, 'getServingBranch']);
    Route::get('/stock-availability', [WpBranchController::class, 'getStockAvailability']);

    Route::get('/home', [WpPageController::class, 'getHomePage']);
    Route::get('/about-us', [WpPageController::class, 'getAboutUsPage']);
    Route::post('/contact-us', [WpMobileFormController::class, 'submitContactUs']);
    Route::get('/contact-us', [WpPageController::class, 'getContactUs']);
    Route::get('/terms_and_conditions', [WpPageController::class, 'getTermsAndConditions']);
    Route::get('/privacy-policy', [WpPageController::class, 'getPrivacyPolicy']);
    Route::get('/return-and-refund-policy', [WpPageController::class, 'getReturnAndRefundPolicy']);
    Route::get('/faqs', [WpPageController::class, 'getFaqs']);

    Route::group(['prefix' => 'password'], function () {
        Route::post('/forget', [WpAuthController::class, 'forgetPassword']);
        Route::group(['prefix' => 'otp'], function () {
            Route::post('/verify', [WpAuthController::class, 'verifyOtp']);
        });
        Route::post('/reset', [WpAuthController::class, 'resetPassword']);
    });

    Route::get('/products', [ProductController::class, 'index']);
    Route::get('/products/new-arrivals', [ProductController::class, 'newArrivals']);
    Route::get('/products/best-sellers', [ProductController::class, 'bestSellers']);
    Route::get('/products/random-products', [ProductController::class, 'randomProducts']);
    Route::get('/products/search', [ProductController::class, 'search']);
    Route::get('/products/{id}', [ProductController::class, 'show']);

    // Review Routes (Public)
    Route::get('/products/{id}/reviews', [ReviewController::class, 'index']);
    Route::get('/products/{id}/rating-summary', [ReviewController::class, 'ratingSummary']);

    // Review Routes (Protected)
    Route::get('/categories', [ProductController::class, 'categories']);
    Route::get('/coupons/{code}', [ProductController::class, 'getCoupon']);

    Route::group(['middleware' => 'WpMobileAuth'], function () {
        Route::post('/checkout', [WpMobileOrderController::class, 'placeOrder']);
        Route::get('/my-orders', [WpMobileOrderController::class, 'myOrders']);
=== grep wishlist v2 mobile in modules ===
modules/Exception/routes/api.php:58:Route::group(['prefix' => 'v2'], function () {
modules/Exception/routes/api.php:111:        Route::get('/wishlist', [WishlistController::class, 'index']);
modules/Exception/routes/api.php:112:        Route::post('/wishlist', [WishlistController::class, 'store']);
modules/Exception/routes/api.php:113:        Route::delete('/wishlist/{product_id}', [WishlistController::class, 'destroy']);
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rn \"prefix.*=>.*'v2'\\|prefix('v2')\\|'v2'\\|mobile\\|Mobile APP\\|old one\\|deliveryApp\\|delivery\" modules/Exception/routes/api.php | head; echo \"=== count v2 routes ===\"; grep -c \"Route::\" modules/Exception/routes/api.php; echo \"=== other module route files ===\"; ls modules/*/routes/",
  "description": "Survey v2 and module route files"
}
```

<sub>↳ نتيجة أداة:</sub>

```
modules/Exception/routes/api.php:57:// Mobile APP (old one)
modules/Exception/routes/api.php:58:Route::group(['prefix' => 'v2'], function () {
=== count v2 routes ===
66
=== other module route files ===
modules/AbuAuf/routes/:
api.php
erp.php
web.php

modules/Asn/routes/:
api.php
web.php

modules/Axton/routes/:
api.php
web.php

modules/Exception/routes/:
api.php
web.php

modules/Ninecrimes/routes/:
api.php
web.php

modules/SaleSucre/routes/:
api.php
mobile.php
web.php

modules/SallyHelmy/routes/:
api.php
web.php

modules/SkySaint/routes/:
api.php
web.php

modules/SmartLight/routes/:
api.php
web.php

modules/Test/routes/:
api.php
web.php

modules/kouider/routes/:
api.php
web.php
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rn \"v2\\|mobile\" modules/*/routes/api.php | grep -iv \"salesucre\" | grep -iE \"prefix|mobile|v2\" | head -30",
  "description": "Check other modules for v2/mobile groups"
}
```

<sub>↳ نتيجة أداة:</sub>

```
modules/Exception/routes/api.php:58:Route::group(['prefix' => 'v2'], function () {
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "sed -n '1,57p' modules/Exception/routes/api.php",
  "description": "Head of Exception module api routes"
}
```

<sub>↳ نتيجة أداة:</sub>

```
<?php

use Illuminate\Support\Facades\Route;
use Modules\Exception\Http\Controllers\Apis\ByoController;
use Modules\Exception\Http\Controllers\Apis\CartController;
use Modules\Exception\Http\Controllers\Apis\OrderController;
use Modules\Exception\Http\Controllers\Apis\SpecialCakesController;
use Modules\Exception\Http\Controllers\Apis\WpMobile\AddressController as WpAddressController;
use Modules\Exception\Http\Controllers\Apis\WpMobile\AuthController as WpAuthController;
use Modules\Exception\Http\Controllers\Apis\WpMobile\PageController as WpPageController;
use Modules\Exception\Http\Controllers\Apis\WpMobile\WishlistController;
use Modules\Exception\Http\Controllers\Apis\WpMobile\ReviewController;
use Modules\Exception\Http\Controllers\Apis\WpMobile\ProductController;
use Modules\Exception\Http\Controllers\Apis\WpMobile\BranchController as WpBranchController;
use Modules\Exception\Http\Controllers\Apis\WpMobile\FormController as WpMobileFormController;
use Modules\Exception\Http\Controllers\Apis\WpMobile\OrderController as WpMobileOrderController;

/*
 *--------------------------------------------------------------------------
 * API Routes
 *--------------------------------------------------------------------------
 *
 * Here is where you can register API routes for your application. These
 * routes are loaded by the RouteServiceProvider within a group which
 * is assigned the "api" middleware group. Enjoy building your API!
 *
 */

$domain = 'exception';
Route::group(['prefix' => "{$domain}", 'middleware' => 'optionalLogin'], function () {
    Route::group(['prefix' => 'orders'], function () {
        Route::post('/checkout', [OrderController::class, 'placeOrder']);
    });

    Route::group(['prefix' => 'cart'], function () {
        Route::post('/calculate', [CartController::class, 'calculateCart']);
    });

    Route::get('/special-cakes', [SpecialCakesController::class, 'index']);
    Route::get('/special-cakes/{slug}', [SpecialCakesController::class, 'show']);
});

Route::group(['prefix' => "byo"], function () {
    // Step-by-step Endpoints
    Route::get('/shapes', [ByoController::class, 'getShapes']);
    Route::get('/types', [ByoController::class, 'getTypes']);
    Route::get('/sizes', [ByoController::class, 'getSizes']);
    Route::get('/heights', [ByoController::class, 'getHeights']);
    Route::get('/flavours', [ByoController::class, 'getFlavours']);
    Route::get('/fillings', [ByoController::class, 'getFillings']);
    Route::get('/options', [ByoController::class, 'getDecorationBasedOnType']);
    Route::get('/preview', [ByoController::class, 'preview']);
    // Keep existing if needed for backward compatibility
    Route::get('/variant-options', [ByoController::class, 'variantOptions']);
});

// Mobile APP (old one)
```

## 🤖 كلود

<sub>🔧 AskUserQuestion</sub>

```json
{
  "questions": [
    {
      "question": "لقيت مجموعة تانية في /docs/api: راوتس موديول Exception تحت البادئة api/v2/* ومعلّمة بـ \"Mobile APP (old one)\" (كنترولرز WpMobile — تطبيق الموبايل القديم). دي هي اللي ظاهرة في الاسكرين شوت. عايز أعملها إيه؟",
      "header": "v2 mobile app",
      "multiSelect": false,
      "options": [
        {
          "label": "أنقلها لـ /docs/api/mobile",
          "description": "api/v2/* يتشال من /docs/api ويتحط في دوكس الموبايل مع باقي راوتس الموبايل"
        },
        {
          "label": "أشيلها من الاتنين",
          "description": "api/v2/* يختفي من /docs/api خالص ومايتضافش لدوكس الموبايل (تطبيق قديم/مهجور)"
        },
        {
          "label": "سيبها زي ما هي",
          "description": "api/v2/* يفضل ظاهر في /docs/api — الاسكرين شوت كان كاش قديم بس"
        }
      ]
    }
  ]
}
```

<sub>↳ نتيجة أداة (خطأ):</sub>

```
The user doesn't want to proceed with this tool use. The tool use was rejected (eg. if it was a file edit, the new_string was NOT written to the file). STOP what you are doing and wait for the user to tell you how to proceed.

Note: The user's next message may contain a correction or preference. Pay close attention — if they explain what went wrong or how they'd prefer you to work, consider saving that to memory for future sessions.
```

## 👤 إنت

[Request interrupted by user for tool use]

## 👤 إنت

هات اسم برانش جديد

## 🤖 كلود

`feature/mobile-api-docs`

Or أدق: `feature/split-mobile-api-docs`

قوللي تبدأ بيه وأعمله وأنقل الشغل الحالي عليه.
