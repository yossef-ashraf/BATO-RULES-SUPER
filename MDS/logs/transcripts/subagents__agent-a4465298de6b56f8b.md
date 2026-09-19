# agent-a4465298de6b56f8b

- **المشروع:** subagents
- **الجلسة:** `agent-a4465298de6b56f8b`
- **من:** 2026-08-13T08:57:37.306Z → 2026-08-13T08:59:04.649Z
- **الرسائل:** 48

---

## 👤 إنت

I'm planning to add a new "Offer" feature (dynamic discount rules: BOGO, sign-up offer, order-milestone offer) to a Laravel/Filament e-commerce app at /Users/yossefashraf/Documents/CodexMitchDesigns/Titan. I already know a lot about the current cart/coupon/flashsale architecture. I need a few more concrete reference patterns to design consistently with the codebase's current conventions. Report back concisely, read-only, no changes.

1. Read app/Services/Queries/CouponQueries.php in full — what methods does it expose, and what's the general style (constructor, return types, error handling)? This is the pattern I'll mirror for a new OfferQueries.php.

2. Read app/Services/Queries/ProductQueries.php in full (or at least list all its public method signatures) — I need to know exactly what's already available (e.g. getProductById, getProductIdsByShopCategoryIds, getProductIdsByType, getProductIdsWithSalePrice, getVariationById) so I can reuse rather than duplicate, and what's missing that I'd need to add (e.g. does it support eager-loading a product's categories/variations together for offer matching?).

3. Read app/Filament/Resources/CouponResource.php in full — I need its complete structure: use statements, form schema (fields, Section/Tabs usage, translatable name field pattern via Tabs, visible()/required() closures keyed on Get), table columns/filters/actions, getPages(), and the canViewAny/canCreate/canEdit/canDelete methods with their exact permission strings. Also check app/Filament/Resources/CouponResource/Pages/*.php (List/Create/Edit) for their exact structure.

4. Grep app/Models/ShopCategory.php for its relation back to Product (to confirm the pivot table name `shop_category_products` and column names `product_id`/`shop_category_id` are used consistently both directions).

5. Check database/migrations for the existing Coupon migrations (create_coupons_table and any pivot tables like product_coupons, shop_category_coupons) — read them to get exact column definitions/types/naming conventions (e.g. do they use $table->foreignId()->constrained(), timestamps, unsignedBigInteger, etc.) so new offer migrations match style exactly.

6. Check app/Http/Resources/SingleOrderResource.php, app/Http/Resources/OrdersResource.php, and app/Http/Resources/Mobile/SingleOrderResource.php around wherever they reference `applied_offer` and `applied_discount` — show the exact lines/context so I know the exact expected value shape (string? int? float?) those resources assume.

7. Check migration files 2025_01_01_230407_add_applied_discount_column_to_orders_table.php and 2025_03_03_133751_add_columns_to_orders_table.php (search database/migrations) — show their exact column definitions for applied_discount and applied_offer (type, nullable, default).

Report organized by these 7 numbered points with file paths and relevant code/snippets. This is pure research — do not propose changes or write any code.

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "cat -n /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Queries/CouponQueries.php",
  "description": "Read CouponQueries.php in full"
}
```

<sub>↳ نتيجة أداة:</sub>

```
     1	<?php
     2	
     3	namespace App\Services\Queries;
     4	
     5	use App\Models\Coupon;
     6	
     7	class CouponQueries extends BaseQueries
     8	{
     9	    protected const DEFAULT_CONDITIONS = [
    10	        'status' => 'published',
    11	        'is_active' => 1,
    12	    ];
    13	
    14	    protected const DEFAULT_RELATIONS = [
    15	        'products',
    16	        'shopCategories',
    17	        'excludedProducts',
    18	        'excludedShopCategories',
    19	    ];
    20	
    21	    protected const SearchableFieldsAsLike = [];
    22	
    23	    protected const SearchableFieldsAsWhereHasAndSpecial = [];
    24	
    25	    public function __construct(Coupon $Coupon)
    26	    {
    27	        parent::__construct($Coupon);
    28	    }
    29	
    30	    public function getAllCoupon($conditions = [], $limit = 10, $page = 1, $skip = 0, $sort = null)
    31	    {
    32	        $conditions = $this->handleConditions($conditions, self::DEFAULT_CONDITIONS);
    33	
    34	        return $this->getAllWithCond(
    35	            $conditions,
    36	            self::DEFAULT_RELATIONS,
    37	            $limit,
    38	            $page,
    39	            $skip,
    40	            $sort,
    41	            self::SearchableFieldsAsLike,
    42	            self::SearchableFieldsAsWhereHasAndSpecial
    43	        );
    44	    }
    45	
    46	    public function getCouponByCode($code)
    47	    {
    48	        $coupon = $this->Model->where('code', 'LIKE', $code);
    49	        foreach (self::DEFAULT_CONDITIONS as $key => $value) {
    50	            $coupon->where($key, $value);
    51	        }
    52	
    53	        return $coupon
    54	            ->with(array_merge(self::DEFAULT_RELATIONS, ['segments']))
    55	            ->withCount('orders')
    56	            ->first();
    57	    }
    58	
    59	    public function getUserCoupons()
    60	    {
    61	        $query = Coupon::where('valid_from', '<=', today())
    62	            ->where('valid_to', '>=', today())
    63	            ->where('is_active', 1);
    64	
    65	        return $query->get();
    66	    }
    67	}
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "cat -n /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Queries/ProductQueries.php",
  "description": "Read ProductQueries.php in full"
}
```

<sub>↳ نتيجة أداة:</sub>

```
     1	<?php
     2	
     3	namespace App\Services\Queries;
     4	
     5	use App\Models\AttributeValue;
     6	use App\Models\FlashSale;
     7	use App\Models\Product;
     8	use App\Models\ProductAttribute;
     9	use App\Models\ProductTag;
    10	use App\Models\ProductVariation;
    11	use App\Models\TagValue;
    12	use App\Services\Implementation\ShopCategoryServiceImplementation;
    13	use App\Support\ModuleResolver;
    14	
    15	class ProductQueries extends BaseQueries
    16	{
    17	    protected const DEFAULT_CONDITIONS = [
    18	        'status' => 'published',
    19	        'is_active' => 1
    20	    ];
    21	
    22	    public const DEFAULT_RELATIONS = [
    23	        'ShopCategory',
    24	        'attributeValues',
    25	        'ProductAttribute',
    26	        'productTags',
    27	        'productTags.tag',
    28	        'productVariations.ProductVariationAttributeValues.attributeValue',
    29	        'reviews',
    30	        'extras',
    31	        'bundleProducts',
    32	    ];
    33	
    34	    protected const SearchableFieldsAsLike = [
    35	        'name',
    36	        'title',
    37	        'description',
    38	        'short_description'
    39	    ];
    40	
    41	    protected const SearchableFieldsAsWhereHasAndSpecial = [
    42	        'ShopCategory' => 'shop_category_id',
    43	        'BranchProducts' => 'branch_id',
    44	        'occasions' => 'occasion_id'
    45	    ];
    46	
    47	    public function __construct(Product $product, protected ShopCategoryServiceImplementation $shopCategoryServiceImpl, protected ShopCategoryQueries $shopCategoryQueries)
    48	    {
    49	        if ($class = ModuleResolver::resolve('Models\\Product')) {
    50	            $product = new $class();
    51	        }
    52	
    53	        parent::__construct($product);
    54	    }
    55	
    56	    protected function productHandleConditions(array $conditions): array
    57	    {
    58	        $processedConditions = $this->handleConditions($conditions, self::DEFAULT_CONDITIONS);
    59	        $categoryIds = [];
    60	        if (isset($processedConditions['branch'])) {
    61	            $branchId = $processedConditions['branch'];
    62	            $processedConditions['relation']['BranchProducts'] = $branchId;
    63	            unset($processedConditions['branch']);
    64	        }
    65	
    66	        // Handle category_ids (mobile-style direct IDs)
    67	        if (isset($processedConditions['category_ids'])) {
    68	            $categoryIds = $processedConditions['category_ids'];
    69	            $processedConditions['relation']['ShopCategory'] = $categoryIds;
    70	            unset($processedConditions['category_ids']);
    71	        }
    72	
    73	        // Handle categories (web-style slug-based lookup)
    74	        if (isset($processedConditions['categories'])) {
    75	            if (is_array($processedConditions['categories'])) {
    76	                $category = $this->shopCategoryQueries->getCategoriesBySlugs($processedConditions['categories']);
    77	                if ($category) {
    78	                    $categoryIds = $category->pluck('id')->toArray();
    79	                }
    80	            } else {
    81	                $category = $this->shopCategoryQueries->getShopCategoryBySlug($processedConditions['categories']);
    82	                if ($category) {
    83	                    $categoryIds = $category['shopCategory']['id'];
    84	                }
    85	            }
    86	            $processedConditions['relation']['ShopCategory'] = $categoryIds;
    87	            unset($processedConditions['categories']);
    88	        }
    89	
    90	        // Handle flash_sale_id
    91	        if (isset($processedConditions['flash_sale_id'])) {
    92	            $flashSaleId = $processedConditions['flash_sale_id'];
    93	            $processedConditions['in']['id'] = $this->getProductIdsByFlashSale($flashSaleId);
    94	            unset($processedConditions['flash_sale_id']);
    95	        }
    96	        // Handle price filtering using effective displayed price
    97	        if (isset($processedConditions['min_price']) && isset($processedConditions['max_price'])) {
    98	            $processedConditions['effective_price_between'] = [$conditions['min_price'], $conditions['max_price']];
    99	            unset($processedConditions['min_price'], $processedConditions['max_price']);
   100	        } elseif (isset($processedConditions['min_price'])) {
   101	            $processedConditions['effective_price_min'] = $conditions['min_price'];
   102	            unset($processedConditions['min_price']);
   103	        } elseif (isset($processedConditions['max_price'])) {
   104	            $processedConditions['effective_price_max'] = $conditions['max_price'];
   105	            unset($processedConditions['max_price']);
   106	        }
   107	        if (isset($processedConditions['excluded_products'])) {
   108	            $processedConditions['exclude']['slug'] = $conditions['excluded_products'];
   109	            unset($processedConditions['excluded_products']);
   110	        }
   111	        if (isset($processedConditions['only_products'])) {
   112	            $processedConditions['in']['slug'] = $conditions['only_products'];
   113	            unset($processedConditions['only_products']);
   114	        }
   115	        if (isset($processedConditions['tags'])) {
   116	            $processedConditions['in']['id'] = $this->getProductIdsByTags($conditions['tags']);
   117	            unset($processedConditions['tags']);
   118	        }
   119	        if (isset($processedConditions['attributes'])) {
   120	            $processedConditions['attributes'] = $this->getProductIdsByAttributes($conditions['attributes']);
   121	            $processedConditions['in']['id'] = $processedConditions['in']['id'] ?? [];
   122	            $processedConditions['in']['id'] = array_merge_recursive($processedConditions['in']['id'], $processedConditions['attributes']);
   123	            unset($processedConditions['attributes']);
   124	        }
   125	
   126	        if (isset($processedConditions['brands'])) {
   127	            $brandIds = array_map('intval', (array)$processedConditions['brands']);
   128	            $processedConditions['in']['brand_id'] = $brandIds;
   129	            unset($processedConditions['brands']);
   130	        }
   131	
   132	        if (isset($processedConditions['colors'])) {
   133	            $colorIds = array_map('intval', (array)$processedConditions['colors']);
   134	            $processedConditions['in']['color_id'] = $colorIds;
   135	            unset($processedConditions['colors']);
   136	        }
   137	
   138	        if ($class = ModuleResolver::resolve('Services\\Queries\\ProductQueries')) {
   139	            $processedConditions = $class::productHandleConditions($processedConditions);
   140	        }
   141	
   142	        return $processedConditions;
   143	    }
   144	
   145	    public function getAllProduct($conditions = [], $limit = 10, $page = 1, $skip = 0, $sort = null, $with = [])
   146	    {
   147	        $conditions = $this->productHandleConditions($conditions);
   148	        $with = array_merge($with, self::DEFAULT_RELATIONS);
   149	
   150	        return $this->getAllWithCond(
   151	            $conditions,
   152	            $with,
   153	            $limit,
   154	            $page,
   155	            $skip,
   156	            $sort,
   157	            self::SearchableFieldsAsLike,
   158	            self::SearchableFieldsAsWhereHasAndSpecial
   159	        );
   160	    }
   161	
   162	    public function getActiveProductIds($conditions = [])
   163	    {
   164	        $processedConditions = $this->productHandleConditions($conditions);
   165	        $query = $this->Model->newQuery();
   166	        $this->applyLocalConditions($query, $processedConditions);
   167	
   168	        return $query->pluck('id');
   169	    }
   170	
   171	    public function getPointsProductIds($conditions = [])
   172	    {
   173	        $processedConditions = $this->productHandleConditions($conditions);
   174	        $query = $this->Model->newQuery();
   175	        $this->applyLocalConditions($query, $processedConditions);
   176	
   177	        return $query->where(function ($query) {
   178	            $query->where(function ($q) {
   179	                $q->where('is_purchasable_with_points', true)
   180	                    ->where('points_value', '>', 0);
   181	            })
   182	                ->orWhereHas('productVariations', function ($q) {
   183	                    $q->where('points_value', '>', 0);
   184	                });
   185	        })->pluck('id');
   186	    }
   187	
   188	    protected function applyLocalConditions($query, $conditions)
   189	    {
   190	        foreach ($conditions as $key => $value) {
   191	            switch ($key) {
   192	                case 'or':
   193	                    $query->orWhere($value[0], $value[1]);
   194	                    break;
   195	                case 'in':
   196	                    if (isset($value['id'])) {
   197	                        $query->whereIn('id', $value['id']);
   198	                    } else if (isset($value[0]) && isset($value[1]) && is_array($value[1])) {
   199	                        $query->whereIn($value[0], $value[1]);
   200	                    } else {
   201	                        foreach ($value as $field => $data) {
   202	                            $query->whereIn($field, $data);
   203	                        }
   204	                    }
   205	                    break;
   206	                case 'relation':
   207	                    foreach ($value as $relation => $conditionValue) {
   208	                        $field = self::SearchableFieldsAsWhereHasAndSpecial[$relation] ?? 'id';
   209	                        $query->whereHas($relation, function ($q) use ($conditionValue, $field) {
   210	                            if (is_array($conditionValue)) {
   211	                                $q->whereIn($field, $conditionValue);
   212	                            } else {
   213	                                $q->where($field, $conditionValue);
   214	                            }
   215	                        });
   216	                    }
   217	                    break;
   218	                case 'exclude':
   219	                    foreach ($value as $column => $excludedValues) {
   220	                        $query->whereNotIn($column, $excludedValues);
   221	                    }
   222	                    break;
   223	                case 'between':
   224	                    foreach ($value as $column => $range) {
   225	                        $query->whereBetween($column, $range);
   226	                    }
   227	                    break;
   228	                default:
   229	                    if (in_array($key, self::SearchableFieldsAsLike)) {
   230	                        $query->where($key, 'LIKE', '%' . $value . '%');
   231	                    } elseif (is_array($value)) {
   232	                        $query->where($key, $value[0], $value[1]);
   233	                    } else {
   234	                        $query->where($key, $value);
   235	                    }
   236	                    break;
   237	            }
   238	        }
   239	    }
   240	
   241	    public function getProductBySlug($slug)
   242	    {
   243	        return $this->findBySlug($slug, self::DEFAULT_RELATIONS);
   244	    }
   245	
   246	    public function getProductById($id, $with = [])
   247	    {
   248	        $with = array_merge($with, self::DEFAULT_RELATIONS);
   249	        return $this->findById($id, $with);
   250	    }
   251	
   252	    public function getVariationById($variation_id)
   253	    {
   254	        return ProductVariation::find($variation_id);
   255	    }
   256	
   257	    public function getSeoProductBySlug($slug)
   258	    {
   259	        return $this->findBySlug($slug);
   260	    }
   261	
   262	    public function getProductIdsByTags($Tags): array
   263	    {
   264	        $results = ProductTag::where(function ($query) use ($Tags) {
   265	            foreach ($Tags as $value) {
   266	                // Convert numeric values to strings
   267	                $query->orWhereJsonContains('tag_value_ids', (string) $value)
   268	                    ->orWhereJsonContains('tag_value_ids', (int) $value);
   269	            }
   270	        })->pluck('product_id')->toArray();
   271	
   272	        return $results;
   273	    }
   274	
   275	    public function decrementStock($model, $quantity)
   276	    {
   277	        $model->stock_qtn -= $quantity;
   278	        $model->save();
   279	    }
   280	
   281	    public function getProductIdsByAttributes($Attributes): array
   282	    {
   283	        $results = ProductAttribute::where(function ($query) use ($Attributes) {
   284	            foreach ($Attributes as $value) {
   285	                $query->orWhereJsonContains('attribute_value_ids', $value)
   286	                    ->orWhereJsonContains('attribute_value_ids', (int) $value);
   287	            }
   288	        })->pluck('product_id')->toArray();
   289	        return $results;
   290	    }
   291	
   292	    public function getProductIdsByFlashSale($flashSaleId): array
   293	    {
   294	        $productIDs = [];
   295	        $flashSale = FlashSale::find($flashSaleId);
   296	        if ($flashSale) {
   297	            if ($flashSale->general) {
   298	                $productIDs = Product::all()->pluck('id')->toArray();
   299	
   300	                // Remove excluded products
   301	                $excludedProductIds = $flashSale->excludedProducts->pluck('id')->toArray();
   302	                if (!empty($excludedProductIds)) {
   303	                    $productIDs = array_diff($productIDs, $excludedProductIds);
   304	                }
   305	
   306	                // Remove products from excluded shop categories
   307	                $excludedCategoryIds = $flashSale->excludedShopCategories->pluck('id')->toArray();
   308	                if (!empty($excludedCategoryIds)) {
   309	                    $excludedCategoryProductIds = Product::whereHas('ShopCategory', function ($query) use ($excludedCategoryIds) {
   310	                        $query->whereIn('shop_categories.id', $excludedCategoryIds);
   311	                    })->pluck('id')->toArray();
   312	                    $productIDs = array_diff($productIDs, $excludedCategoryProductIds);
   313	                }
   314	
   315	                $productIDs = array_values($productIDs);
   316	            } else {
   317	                $flashSaleProductIds = $flashSale->products->pluck('id', 'id')->toArray();
   318	                $flashSaleCategories = $flashSale->shopCategories->pluck('id')->toArray();
   319	                $flashSaleCategoryProducts = Product::whereHas('ShopCategory', function ($query) use ($flashSaleCategories) {
   320	                    $query->whereIn('shop_categories.id', $flashSaleCategories);
   321	                })->pluck('id', 'id')->toArray();
   322	
   323	                $productIDs = array_unique(array_merge($flashSaleProductIds, $flashSaleCategoryProducts));
   324	            }
   325	
   326	            if ($flashSale->is_excluded) {
   327	                $productIDs = Product::whereIn('id', $productIDs)
   328	                    ->whereNull('sale_price')
   329	                    ->whereDoesntHave('productVariations', function ($query) {
   330	                        $query->whereNotNull('sale_price');
   331	                    })
   332	                    ->pluck('id')
   333	                    ->toArray();
   334	            }
   335	        }
   336	
   337	        return $productIDs;
   338	    }
   339	
   340	    public function getProductTags(iterable $productIds)
   341	    {
   342	        return ProductTag::whereIn('product_id', $productIds)
   343	            ->with(['tag', 'tag.tagValues'])
   344	            ->get()
   345	            ->groupBy('tag_id');
   346	    }
   347	
   348	    public function getTagValues(iterable $tagValueIds)
   349	    {
   350	        return TagValue::whereIn('id', $tagValueIds)->get();
   351	    }
   352	
   353	    public function getProductAttributes(iterable $productIds)
   354	    {
   355	        return ProductAttribute::whereIn('product_id', $productIds)
   356	            ->with(['attribute', 'attribute.attributeValues'])
   357	            ->get()
   358	            ->groupBy('attribute_id');
   359	    }
   360	
   361	    public function getAttributeValues(iterable $attributeValueIds)
   362	    {
   363	        return AttributeValue::whereIn('id', $attributeValueIds)->get();
   364	    }
   365	
   366	    public function getMostPurchasedProducts($user, int $limit = 15, int $page = 1, int $skip = 0)
   367	    {
   368	        $query = $this->Model->newQuery()
   369	            ->where('status', 'published')
   370	            ->where('is_active', 1)
   371	            ->whereHas(
   372	                'orderItem.order',
   373	                fn($q) =>
   374	                $q->where('user_id', $user->id)
   375	            )
   376	            ->withCount([
   377	                'orderItem as orders_count' => fn($q) =>
   378	                $q->whereHas(
   379	                    'order',
   380	                    fn($q) =>
   381	                    $q->where('user_id', $user->id)
   382	                )
   383	            ])
   384	            ->orderByDesc('orders_count');
   385	
   386	        // Offset (page + skip)
   387	        $offset = max(0, (($page - 1) * $limit) + $skip);
   388	
   389	        if ($offset) {
   390	            $query->skip($offset);
   391	        }
   392	
   393	        return $query->paginate($limit, ['*'], 'page', $page);
   394	    }
   395	
   396	    public function getProductIdsWithSalePrice(array $ids): array
   397	    {
   398	        return $this->Model->whereIn('id', $ids)->whereNotNull('sale_price')->pluck('id')->toArray();
   399	    }
   400	
   401	    public function getProductIdsByType(array $ids, string $type): array
   402	    {
   403	        return $this->Model->whereIn('id', $ids)->where('type', $type)->pluck('id')->toArray();
   404	    }
   405	
   406	    public function getProductIdsByShopCategoryIds(array $categoryIds): array
   407	    {
   408	        if (empty($categoryIds)) {
   409	            return [];
   410	        }
   411	        return $this->Model->whereHas('ShopCategory', function ($query) use ($categoryIds) {
   412	            $query->whereIn('shop_categories.id', $categoryIds);
   413	        })->pluck('id')->toArray();
   414	    }
   415	}
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "cat -n /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Filament/Resources/CouponResource.php",
  "description": "Read CouponResource.php in full"
}
```

<sub>↳ نتيجة أداة:</sub>

```
     1	<?php
     2	
     3	namespace App\Filament\Resources;
     4	
     5	use Closure;
     6	use Filament\Forms\Get;
     7	use Filament\Forms\Set;
     8	use Filament\Tables\Actions\BulkAction;
     9	use Illuminate\Database\Eloquent\Collection;
    10	use Illuminate\Database\Eloquent\Model;
    11	use App\Filament\Resources\CouponResource\Pages;
    12	use App\Models\Coupon;
    13	use Filament\Forms;
    14	use Carbon\Carbon;
    15	use Filament\Forms\Components\DatePicker;
    16	use Filament\Forms\Components\Section;
    17	use Filament\Forms\Components\Select;
    18	use Filament\Forms\Components\TextInput;
    19	use Filament\Forms\Components\Toggle;
    20	use Filament\Forms\Form;
    21	use Filament\Resources\Resource;
    22	use Filament\Tables;
    23	use Filament\Tables\Columns\TextColumn;
    24	use Filament\Tables\Columns\ToggleColumn;
    25	use Filament\Tables\Table;
    26	use Illuminate\Support\Facades\Auth;
    27	use Illuminate\Support\HtmlString;
    28	
    29	class CouponResource extends Resource
    30	{
    31	    protected static ?string $model = Coupon::class;
    32	
    33	    protected static ?string $navigationIcon = 'heroicon-o-scissors';
    34	    protected static ?string $navigationGroup = 'Store';
    35	    protected static ?string $navigationLabel = "Coupons";
    36	    protected static ?string $navigationParentItem = "Offers & Promotions";
    37	
    38	
    39	    public static function form(Form $form): Form
    40	    {
    41	        // Get the current operation (create or edit)
    42	        $operation = $form->getOperation();
    43	        $isExpired = self::isCouponExpired($form->getRecord());
    44	
    45	        return $form
    46	            ->schema([
    47	                Section::make()->schema([
    48	                    Toggle::make('is_active')->label('Activated')->required()->visibleOn('edit')->columnSpanFull(),
    49	
    50	                    Forms\Components\Toggle::make('send_notification')
    51	                        ->label('Send Notification')
    52	                        ->columnSpanFull()
    53	                        ->visibleOn('edit')
    54	                        ->disabled($isExpired)
    55	                        ->helperText('Send a notification to the selected segments when this coupon is created'),
    56	
    57	                    TextInput::make('code')
    58	                        ->required()
    59	                        ->unique(Coupon::class, ignoreRecord: true)
    60	                        ->disabled(fn(Get $get): bool => self::isCouponWorkingRightNow($get, $operation)),
    61	                    Select::make('status')
    62	                        ->options([
    63	                            'draft' => 'Draft',
    64	                            'published' => 'Published'
    65	                        ])
    66	                        ->required()
    67	                        ->disabled($isExpired),
    68	
    69	                    DatePicker::make('valid_from')
    70	                        ->minDate(today())
    71	                        ->required()
    72	                        ->disabled(fn(Get $get): bool => self::isCouponWorkingRightNow($get, $operation)),
    73	
    74	                    DatePicker::make('valid_to')
    75	                        ->minDate(fn() => $operation === 'create' ? today() : null)
    76	                        ->required()
    77	                        ->afterOrEqual('valid_from')
    78	                        ->disabled(fn(Get $get): bool => self::isCouponWorkingRightNow($get, $operation)),
    79	
    80	                    TextInput::make('uses_per_person')
    81	                        ->numeric()
    82	                        ->minValue(1)
    83	                        ->disabled(fn(Get $get): bool => self::isCouponWorkingRightNow($get, $operation)),
    84	
    85	                    TextInput::make('useing')
    86	                        ->numeric()
    87	                        ->label('Number Of Times Used')
    88	                        ->minValue(1)
    89	                        ->disabled(fn(Get $get): bool => self::isCouponWorkingRightNow($get, $operation)),
    90	
    91	                    TextInput::make('min_spend')
    92	                        ->label('Minimum Spend')
    93	                        ->minValue(1)
    94	                        ->numeric()
    95	                        ->disabled(fn(Get $get): bool => self::isCouponWorkingRightNow($get, $operation))
    96	                        ->rules(function (callable $get) {
    97	                            return [
    98	                                'numeric',
    99	                                'min:1',
   100	                                function (string $attribute, $value, \Closure $fail) use (&$get) {
   101	                                    $maxSpend = $get('max_spend');
   102	
   103	                                    if ($maxSpend && $maxSpend !== "" && $value !== null && $value >= $maxSpend) {
   104	                                        $fail('The minimum spend must be less than the maximum spend.');
   105	                                    }
   106	                                },
   107	                            ];
   108	                        }),
   109	                    TextInput::make('max_spend')
   110	                        ->label('Maximum Spend')
   111	                        ->minValue(1)
   112	                        ->numeric()
   113	                        ->disabled(fn(Get $get): bool => self::isCouponWorkingRightNow($get, $operation)),
   114	
   115	                    Toggle::make('is_discount')
   116	                        ->label('Apply Discount')
   117	                        ->columnSpanFull()
   118	                        ->reactive()
   119	                        ->columnSpanFull()
   120	                        ->disabled(fn(Get $get): bool => self::isCouponWorkingRightNow($get, $operation))
   121	                        ->rules([
   122	                            fn(Get $get): Closure => function (string $attribute, $value, Closure $fail) use ($get) {
   123	                                $is_free_shipping = $get('is_free_shipping');
   124	                                if (!$is_free_shipping && !$value) {
   125	                                    $fail('Coupon should be either discount or free shipping');
   126	                                }
   127	                            },
   128	                        ]),
   129	
   130	                    Select::make('discount_type')
   131	                        ->options([
   132	                            'fixed_cart' => 'Fixed Cart Discount',
   133	                            'percent_discount' => 'Percentage Discount',
   134	                        ])
   135	                        ->label('Discount Type')
   136	                        ->live()
   137	                        ->disabled(fn(Get $get): bool => self::isCouponWorkingRightNow($get, $operation))
   138	                        ->visible(fn(Forms\Get $get): bool => $get('is_discount') === true),
   139	
   140	                    TextInput::make('discount_value')
   141	                        ->label('Discount Amount')
   142	                        ->numeric()
   143	                        ->disabled(fn(Get $get): bool => self::isCouponWorkingRightNow($get, $operation))
   144	                        ->rules([
   145	                            fn(Get $get): Closure => function (string $attribute, $value, Closure $fail) use ($get) {
   146	                                $discountType = $get('discount_type');
   147	                                if ($discountType == "percent_discount" && $value > 100) {
   148	                                    $fail('Discount Amount Cannot exceed 100%');
   149	                                }
   150	                                if ($value <= 0) {
   151	                                    $fail('Discount Amount must be greater than 0');
   152	                                }
   153	                            },
   154	                        ])
   155	                        ->hint(function (Get $get) {
   156	                            if ($get('discount_type') === 'percent_discount') {
   157	                                if ($get('discount_value') > 40) {
   158	                                    return new HtmlString('<span style="color:red">You are setting a discount more than 40%. Are you sure?</span>');
   159	                                }
   160	                            }
   161	                        })
   162	                        ->live()
   163	                        ->required()
   164	                        ->visible(fn(Forms\Get $get): bool => $get('is_discount') === true),
   165	
   166	                    Toggle::make('general')
   167	                        ->label('Apply To All Products')
   168	                        ->live()
   169	                        ->default(true)
   170	                        ->disabled(fn(Get $get): bool => self::isCouponWorkingRightNow($get, $operation))
   171	                        ->afterStateUpdated(function ($state, Set $set) {
   172	                            if ($state) {
   173	                                $set('products', []);
   174	                                $set('shopCategories', []);
   175	                            } else {
   176	                                $set('excludedShopCategories', []);
   177	                                $set('excludedProducts', []);
   178	                            }
   179	                        })
   180	                        ->columnSpanFull(),
   181	
   182	                    Forms\Components\Select::make('shopCategories')
   183	                        ->multiple()
   184	                        ->relationship('shopCategories', 'name')
   185	                        ->preload()
   186	                        ->disabled(fn(Get $get): bool => self::isCouponWorkingRightNow($get, $operation))
   187	                        ->rules([
   188	                            fn(Get $get): Closure => function (string $attribute, $value, Closure $fail) use ($get) {
   189	                                $is_applied_to_all_products = $get('general');
   190	                                $products = $get('products');
   191	                                if (!$is_applied_to_all_products && !$products && !$value) {
   192	                                    $fail('Specify at least one product or category');
   193	                                }
   194	                            },
   195	                        ])
   196	                        ->searchable()->hidden(fn(Forms\Get $get): bool => $get('general')),
   197	
   198	                    Forms\Components\Select::make('products')
   199	                        ->multiple()
   200	                        ->relationship('products', 'name')
   201	                        ->preload()
   202	                        ->disabled(fn(Get $get): bool => self::isCouponWorkingRightNow($get, $operation))
   203	                        ->searchable()->hidden(fn(Forms\Get $get): bool => $get('general')),
   204	
   205	                    Forms\Components\Select::make('excludedShopCategories')
   206	                        ->multiple()
   207	                        ->relationship('excludedShopCategories', 'name')
   208	                        ->preload()
   209	                        ->disabled(fn(Get $get): bool => self::isCouponWorkingRightNow($get, $operation))
   210	                        ->searchable()->hidden(fn(Forms\Get $get): bool => !$get('general')),
   211	
   212	                    Forms\Components\Select::make('excludedProducts')
   213	                        ->multiple()
   214	                        ->relationship('excludedProducts', 'name')
   215	                        ->preload()
   216	                        ->disabled(fn(Get $get): bool => self::isCouponWorkingRightNow($get, $operation))
   217	                        ->searchable()
   218	                        ->hidden(fn(Forms\Get $get): bool => !$get('general')),
   219	
   220	                    Forms\Components\Grid::make()->schema([
   221	                        Toggle::make('is_free_shipping')
   222	                            ->label('Allow Free Shipping')
   223	                            ->disabled(fn(Get $get): bool => self::isCouponWorkingRightNow($get, $operation))
   224	                            ->columnSpanFull(),
   225	                        Forms\Components\Placeholder::make('description')->label('')->content('Check this box if the coupon grants free shipping A free shipping method must be enabled in your shipping zone and be set to require "a valid free shipping coupon" (see the "Free Shipping Requires" setting).')
   226	                            ->columnSpan(2)
   227	                            ->extraAttributes([
   228	                                'style' => 'font-size: 0.800rem; color: grey; font-style: italic;',
   229	                            ])
   230	                    ])->columns(2),
   231	
   232	                    Toggle::make('is_excluded')
   233	                        ->label('Sale Products Excluded')
   234	                        ->default(true)
   235	                        ->disabled(fn(Get $get): bool => self::isCouponWorkingRightNow($get, $operation))
   236	                        ->columnSpanFull(),
   237	
   238	                    Toggle::make('is_user_logged_in_required')
   239	                        ->label('Only for Registered Users')
   240	                        ->disabled(fn(Get $get): bool => self::isCouponWorkingRightNow($get, $operation))
   241	                        ->default(false),
   242	
   243	                    Forms\Components\Select::make('segments')
   244	                        ->label('Target Customer Segments')
   245	                        ->relationship('segments', 'name')
   246	                        ->multiple()
   247	                        ->preload()
   248	                        ->disabled(fn(Get $get): bool => self::isCouponWorkingRightNow($get, $operation))
   249	                        ->searchable()
   250	                        ->columnSpanFull()
   251	                        ->helperText('Select which customer segments this coupon will target'),
   252	
   253	                    Forms\Components\RichEditor::make('description')
   254	                        ->label('Internal Notes')
   255	                        ->columnSpanFull(),
   256	                ])->columns(2)
   257	            ]);
   258	    }
   259	
   260	    public static function table(Table $table): Table
   261	    {
   262	        $isExpired = fn($record) => self::isCouponExpired($record);
   263	
   264	        return $table
   265	            ->columns([
   266	                TextColumn::make('code')
   267	                    ->weight('bold')
   268	                    ->formatStateUsing(fn($record) => ucfirst($record->code))
   269	                    ->searchable(),
   270	                TextColumn::make('discount_value'),
   271	                TextColumn::make('discount_type')
   272	                    ->formatStateUsing(function ($state) {
   273	                        switch ($state) { //Fixed cart discount , Percentage Discount , Fixed product Discount
   274	                            case 'percent_discount':
   275	                                return 'Percentage Discount';
   276	                            case 'fixed_cart':
   277	                                return 'Fixed Cart Discount';
   278	                            case 'fixed_product':
   279	                                return 'Fixed Product Discount';
   280	                            default:
   281	                                return $state; // Default: return the original value if no match
   282	                        }
   283	                    })
   284	                    ->badge()
   285	                    ->color(function (string $state): string {
   286	                        return match ($state) {
   287	                            'percent_discount' => 'success',
   288	                            'fixed_cart' => 'info',
   289	                            'fixed_product' => 'warning',
   290	                            default => 'danger',
   291	                        };
   292	                    }),
   293	                TextColumn::make('valid_from')->date(),
   294	                TextColumn::make('valid_to')->date(),
   295	                TextColumn::make('status')->extraAttributes(['class' => 'custom-parent-for-capitalize'])
   296	                    ->badge()
   297	                    ->formatStateUsing(fn($state) => ucfirst($state))
   298	                    ->color(function (string $state): string {
   299	                        return match ($state) {
   300	                            'published' => 'success',
   301	                            'draft' => 'danger',
   302	                            default => 'warning',
   303	                        };
   304	                    }),
   305	
   306	                TextColumn::make('segments.name')
   307	                    ->label('Target Segments')
   308	                    ->badge(),
   309	
   310	                Tables\Columns\IconColumn::make('is_free_shipping')
   311	                    ->label('Free Shipping')
   312	                    ->boolean()
   313	                    ->trueIcon('heroicon-o-check-circle')
   314	                    ->falseIcon('heroicon-o-x-circle'),
   315	                ToggleColumn::make('is_active')
   316	                    ->label('Active')
   317	                    ->columnSpanFull()
   318	                    ->disabled($isExpired)
   319	                    ->visible(fn() => Auth::user()->can('disable/enable offers')),
   320	
   321	            ])
   322	            ->modifyQueryUsing(fn($query) => $query->orderByRaw('valid_to >= CURDATE() DESC'))
   323	            ->recordClasses(fn($record) => $isExpired($record) ? 'opacity-50 grayscale' : null)
   324	            ->filters([
   325	                Tables\Filters\SelectFilter::make('status')
   326	                    ->options([
   327	                        'draft' => 'Draft',
   328	                        'published' => 'Published'
   329	                    ]),
   330	                Tables\Filters\TernaryFilter::make('is_active')
   331	                    ->label('Active')
   332	                    ->trueLabel('Active')
   333	                    ->falseLabel('Inactive'),
   334	                Tables\Filters\TernaryFilter::make('is_free_shipping')
   335	                    ->label('Free Shipping')
   336	                    ->trueLabel('Free Shipping Included')
   337	                    ->falseLabel('Free Shipping Not Included')
   338	            ])
   339	            ->actions([
   340	                Tables\Actions\EditAction::make()->iconButton()->visible(fn() => Auth::user()->can('edit offers'))->iconButton(),
   341	                // Tables\Actions\DeleteAction::make()->iconButton()->visible(fn() => Auth::user()->can('delete offers'))->iconButton()->color("gray"),
   342	            ])
   343	            ->bulkActions([
   344	                Tables\Actions\BulkActionGroup::make([
   345	                    // Tables\Actions\DeleteBulkAction::make()->label('Delete Records')->visible(fn() => Auth::user()->can('delete offers')),
   346	                    BulkAction::make('Change Status')
   347	                        ->icon('heroicon-o-check-badge')
   348	                        ->action(function (Collection $records, array $data) {
   349	                            $status = $data['status'];
   350	
   351	                            foreach ($records as $record) {
   352	                                $record->update(['status' => $status]);
   353	                            }
   354	                        })->form([
   355	                            Select::make('status')
   356	                                ->options([
   357	                                    'draft' => 'Draft',
   358	                                    'published' => 'Published',
   359	                                ])
   360	                                ->required()
   361	                                ->label('New Status'),
   362	                        ]),
   363	                ]),
   364	            ]);
   365	    }
   366	
   367	    public static function getRelations(): array
   368	    {
   369	        return [
   370	            //
   371	        ];
   372	    }
   373	
   374	    public static function getPages(): array
   375	    {
   376	        return [
   377	            'index' => Pages\ListCoupons::route('/'),
   378	            'create' => Pages\CreateCoupon::route('/create'),
   379	            'edit' => Pages\EditCoupon::route('/{record}/edit'),
   380	        ];
   381	    }
   382	
   383	    public static function canViewAny(): bool
   384	    {
   385	        return Auth::user()->can('view offers');
   386	    }
   387	
   388	    public static function canCreate(): bool
   389	    {
   390	        return Auth::user()->can('create offers');
   391	    }
   392	
   393	    public static function canEdit(Model $record): bool
   394	    {
   395	        return Auth::user()->can('edit offers');
   396	    }
   397	
   398	    public static function canDelete(Model $record): bool
   399	    {
   400	        return Auth::user()->can('delete offers');
   401	    }
   402	
   403	    private static function isCouponExpired(?Model $record): bool
   404	    {
   405	        if (!$record || !$record->valid_to) {
   406	            return false;
   407	        }
   408	        return Carbon::parse($record->valid_to)->lt(now());
   409	    }
   410	
   411	    private static function isCouponWorkingRightNow(Get $get, string $operation): bool
   412	    {
   413	        if ($operation === 'create') {
   414	            return false;
   415	        }
   416	
   417	        $validFrom = $get('valid_from');
   418	
   419	        // Check if now is greater than valid_from
   420	        if (now() > $validFrom) {
   421	            return true;
   422	        }
   423	
   424	        return false;
   425	    }
   426	}
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "find /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Filament/Resources/CouponResource -type f | sort",
  "description": "List CouponResource pages"
}
```

<sub>↳ نتيجة أداة:</sub>

```
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Filament/Resources/CouponResource/Pages/CreateCoupon.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Filament/Resources/CouponResource/Pages/EditCoupon.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Filament/Resources/CouponResource/Pages/ListCoupons.php
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -n -i \"product\" /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Models/ShopCategory.php",
  "description": "Grep ShopCategory.php for Product relation"
}
```

<sub>↳ نتيجة أداة:</sub>

```
33:        "product_page_title",
34:        'product_page_subtitle',
35:        "product_page_description",
38:    public function products()
40:        return $this->BelongsToMany(Product::class, 'shop_category_products', 'shop_category_id', 'product_id');
44:    public function Product()
46:        return $this->products();
49:    public function ExcludedProduct()
51:        return $this->HasMany(Product::class, 'excluded_shop_category_products', 'shop_category_id', 'product_id');
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "find /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations -iname \"*coupon*\" | sort",
  "description": "Find coupon migration files"
}
```

<sub>↳ نتيجة أداة:</sub>

```
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations/2024_08_07_070630_create_coupons_table.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations/2024_08_07_070631_create_product_coupons_table.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations/2024_08_07_070631_create_shop_category_coupons_table.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations/2024_10_22_080308_create_excluded_product_coupons_table.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations/2024_10_22_080314_create_excluded_shop_category_coupons_table.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations/2025_05_04_000001_add_coupons_table.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations/2025_05_04_230940_create_coupon_segment_table.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations/2025_09_28_153632_add_is_user_logged_in_required_coupons_table.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations/2026_05_29_000007_add_country_id_to_coupons_table.php
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "find /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations -iname \"*applied_discount*\" -o -iname \"*2025_03_03_133751*\"",
  "description": "Find applied_discount and applied offer migrations"
}
```

<sub>↳ نتيجة أداة:</sub>

```
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations/2025_03_03_133751_add_columns_to_orders_table.php
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations/2025_01_01_230407_add_applied_discount_column_to_orders_table.php
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Filament/Resources/CouponResource/Pages/ListCoupons.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace App\Filament\Resources\CouponResource\Pages;
4	
5	use App\Filament\Resources\CouponResource;
6	use Filament\Actions;
7	use Filament\Resources\Pages\ListRecords;
8	
9	class ListCoupons extends ListRecords
10	{
11	    protected static string $resource = CouponResource::class;
12	
13	    protected function getHeaderActions(): array
14	    {
15	        return [
16	            Actions\CreateAction::make()
17	                    ->label('New Coupon')
18	                    ->visible(fn () => auth()->user()->can('create offers'))
19	            ->label('Create New Coupon'),
20	        ];
21	    }
22	}
23	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Filament/Resources/CouponResource/Pages/CreateCoupon.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace App\Filament\Resources\CouponResource\Pages;
4	
5	use App\Filament\Resources\CouponResource;
6	use Filament\Actions;
7	use Filament\Resources\Pages\CreateRecord;
8	
9	class CreateCoupon extends CreateRecord
10	{
11	    protected static string $resource = CouponResource::class;
12	
13	
14	}
15	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Filament/Resources/CouponResource/Pages/EditCoupon.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace App\Filament\Resources\CouponResource\Pages;
4	
5	use App\Filament\Resources\CouponResource;
6	use Filament\Actions;
7	use Filament\Resources\Pages\EditRecord;
8	
9	class EditCoupon extends EditRecord
10	{
11	    protected static string $resource = CouponResource::class;
12	
13	    protected function getHeaderActions(): array
14	    {
15	        return [
16	            // Actions\DeleteAction::make(),
17	        ];
18	    }
19	
20	    protected function beforeSave(){
21	        $data = $this->data;
22	        $coupon = $this->record;
23	
24	        if(!$data['is_discount']){
25	            $coupon->discount_type = null;
26	            $coupon->discount_value = null;
27	            $coupon->save();
28	        }
29	        if($data['general']){
30	            $coupon->products()->detach();
31	            $coupon->shopCategories()->detach();
32	        }
33	        else{
34	            $coupon->excludedProducts()->detach();
35	            $coupon->excludedShopCategories()->detach();
36	        }
37	
38	    }
39	}
40	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations/2024_08_07_070630_create_coupons_table.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	use Illuminate\Database\Migrations\Migration;
4	use Illuminate\Database\Schema\Blueprint;
5	use Illuminate\Support\Facades\Schema;
6	
7	return new class extends Migration
8	{
9	    /**
10	     * Run the migrations.
11	     */
12	    public function up(): void
13	    {
14	        Schema::create('coupons', function (Blueprint $table) {
15	            $table->id();
16	            $table->string('code')->unique();
17	            $table->boolean('is_active')->default(0);
18	            $table->string('status')->default('draft');
19	            $table->boolean('is_excluded');
20	            $table->text('description')->nullable();
21	            $table->string('discount_value')->nullable();
22	            $table->string('discount_type')->nullable();
23	            $table->boolean('is_free_shipping');
24	            $table->boolean('is_discount')->default(false);
25	            $table->dateTime('valid_from');
26	            $table->dateTime('valid_to');
27	            $table->float('min_spend')->nullable();
28	            $table->float('max_spend')->nullable();
29	            $table->integer('useing')->nullable();
30	            $table->integer('uses_per_person')->nullable();
31	            $table->boolean('general')->default(true);
32	            $table->timestamps();
33	        });
34	    }
35	
36	    /**
37	     * Reverse the migrations.
38	     */
39	    public function down(): void
40	    {
41	        Schema::dropIfExists('coupons');
42	    }
43	};
44	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations/2024_08_07_070631_create_product_coupons_table.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	use Illuminate\Database\Migrations\Migration;
4	use Illuminate\Database\Schema\Blueprint;
5	use Illuminate\Support\Facades\Schema;
6	
7	return new class extends Migration
8	{
9	    /**
10	     * Run the migrations.
11	     */
12	    public function up(): void
13	    {
14	        Schema::create('product_coupons', function (Blueprint $table) {
15	            $table->id();
16	            $table->foreignId('coupon_id')->constrained()->onDelete('cascade');
17	            $table->foreignId('product_id')->constrained()->onDelete('cascade');
18	            $table->timestamps();
19	        });
20	    }
21	
22	    /**
23	     * Reverse the migrations.
24	     */
25	    public function down(): void
26	    {
27	        Schema::dropIfExists('product_coupons');
28	    }
29	};
30	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations/2024_08_07_070631_create_shop_category_coupons_table.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	use Illuminate\Database\Migrations\Migration;
4	use Illuminate\Database\Schema\Blueprint;
5	use Illuminate\Support\Facades\Schema;
6	
7	return new class extends Migration
8	{
9	    /**
10	     * Run the migrations.
11	     */
12	    public function up(): void
13	    {
14	        Schema::create('shop_category_coupons', function (Blueprint $table) {
15	            $table->id();
16	            $table->foreignId('coupon_id')->constrained()->onDelete('cascade');
17	            $table->foreignId('shop_category_id')->nullable()->constrained('shop_categories')->cascadeOnDelete();
18	            $table->timestamps();
19	        });
20	    }
21	
22	    /**
23	     * Reverse the migrations.
24	     */
25	    public function down(): void
26	    {
27	        Schema::dropIfExists('shop_category_coupons');
28	    }
29	};
30	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations/2024_10_22_080308_create_excluded_product_coupons_table.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	use Illuminate\Database\Migrations\Migration;
4	use Illuminate\Database\Schema\Blueprint;
5	use Illuminate\Support\Facades\Schema;
6	
7	return new class extends Migration
8	{
9	    /**
10	     * Run the migrations.
11	     */
12	    public function up(): void
13	    {
14	        Schema::create('excluded_product_coupons', function (Blueprint $table) {
15	            $table->id();
16	            $table->foreignId('coupon_id')->constrained()->onDelete('cascade');
17	            $table->foreignId('product_id')->constrained()->onDelete('cascade');
18	            $table->timestamps();
19	        });
20	    }
21	
22	    /**
23	     * Reverse the migrations.
24	     */
25	    public function down(): void
26	    {
27	        Schema::dropIfExists('excluded_product_coupons');
28	    }
29	};
30	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations/2025_01_01_230407_add_applied_discount_column_to_orders_table.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	use Illuminate\Database\Migrations\Migration;
4	use Illuminate\Database\Schema\Blueprint;
5	use Illuminate\Support\Facades\Schema;
6	
7	return new class extends Migration
8	{
9	    /**
10	     * Run the migrations.
11	     */
12	    public function up(): void
13	    {
14	        Schema::table('orders', function (Blueprint $table) {
15	            $table->string('applied_discount')->nullable()->after('total_amount');
16	        });
17	    }
18	
19	    /**
20	     * Reverse the migrations.
21	     */
22	    public function down(): void
23	    {
24	        Schema::table('orders', function (Blueprint $table) {
25	            $table->dropColumn('applied_discount');
26	        });
27	    }
28	};
29	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations/2025_03_03_133751_add_columns_to_orders_table.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	use Illuminate\Database\Migrations\Migration;
4	use Illuminate\Database\Schema\Blueprint;
5	use Illuminate\Support\Facades\Schema;
6	
7	return new class extends Migration
8	{
9	    /**
10	     * Run the migrations.
11	     */
12	    public function up(): void
13	    {
14	        Schema::table('orders', function (Blueprint $table) {
15	            $table->string('applied_offer')->nullable();
16	        });
17	    }
18	
19	    /**
20	     * Reverse the migrations.
21	     */
22	    public function down(): void
23	    {
24	        Schema::table('orders', function (Blueprint $table) {
25	            //
26	            $table->dropColumn('applied_offer');
27	        });
28	    }
29	};
30	
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -n -B3 -A5 \"applied_offer\\|applied_discount\" /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/OrdersResource.php /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php",
  "description": "Grep applied_offer/applied_discount in order resources"
}
```

<sub>↳ نتيجة أداة:</sub>

```
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php-36-            'subtotal' => $this->subtotal,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php-37-            'shipping_fees' => $this->shipping_fees,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php-38-            'taxes' => $this->taxes,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php:39:            'applied_offer' => $this->applied_offer,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php-40-            'total_amount' => $this->total_amount,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php-41-            'delivery_type' => $this->delivery_type,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php-42-            'expected_points' => $pointsCalculated,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php-43-            'status' => $this->status,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php-44-            "wallet_discount" => $this->wallet_discount,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php:45:            "applied_discount" => $this->applied_discount,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php-46-            'payment_status' => $this->payment_status,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php-47-            'notes' => $this->notes,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php-48-            "gained_points" => $this->gained_points ?? 0,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php-49-            'items' => $this->getItemsData(),
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php-50-            'branch' => $this->branch?->name,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/OrdersResource.php-26-            'date' => $this->date,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/OrdersResource.php-27-            "time_slot" => $this->time_slot,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/OrdersResource.php-28-            'subtotal' => $this->subtotal,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/OrdersResource.php:29:            'applied_offer' => $this->applied_offer,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/OrdersResource.php-30-            'shipping_fees' => $this->shipping_fees,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/OrdersResource.php-31-            'total_amount' => $this->total_amount,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/OrdersResource.php-32-            'delivery_type' => $this->delivery_type,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/OrdersResource.php-33-            'status' => $this->status,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/OrdersResource.php-34-            'taxes' => $this->taxes,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php-38-            'shipping_fees' => $this->shipping_fees,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php-39-            'taxes' => $this->taxes,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php-40-            'expected_points' => $pointsCalculated,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php:41:            'applied_offer' => $this->applied_offer != "0" ? (int)$this->applied_offer : null,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php-42-            'total_amount' => $this->total_amount,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php-43-            'delivery_type' => $this->delivery_type,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php-44-            'status' => $this->status,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php-45-            'payment_status' => $this->payment_status,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php-46-            'notes' => $this->notes,
--
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php-129-        if ($coupon) {
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php-130-            return array(
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php-131-                'code' => $coupon->code,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php:132:                'discount' => $this->applied_discount,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php-133-            );
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php-134-        }
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php-135-    }
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php-136-    public function getOrderReview()
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php-137-    {
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php",
  "offset": 1,
  "limit": 60
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace App\Http\Resources\Mobile;
4	
5	use App\Http\Resources\Mobile\Concerns\OrderResourceFields;
6	use App\Http\Traits\FileTrait;
7	use App\Models\ProductVariation;
8	use App\Support\ModuleResolver;
9	use Illuminate\Http\Request;
10	use Illuminate\Http\Resources\Json\JsonResource;
11	
12	class SingleOrderResource extends JsonResource
13	{
14	    use FileTrait, OrderResourceFields;
15	
16	    /**
17	     * Transform the resource into an array.
18	     *
19	     * @return array<string, mixed>
20	     */
21	    public function toArray(Request $request): array
22	    {
23	        if ($class = ModuleResolver::resolve('Transformers\\Mobile\\OrderResource')) {
24	            return (new $class($this))->single($this);
25	        }
26	
27	        $user = $this->user;
28	        $pointsCalculated = 0;
29	        if ($user->membership) {
30	            $pointsCalculated = (float) number_format($this->subtotal / $user->membership->egp_to_points, 2);
31	        }
32	
33	        $response =   [
34	            'id' => $this->id,
35	            'number' => $this->number,
36	            'date' => $this->date,
37	            'subtotal' => $this->subtotal,
38	            'shipping_fees' => $this->shipping_fees,
39	            'taxes' => $this->taxes,
40	            'expected_points' => $pointsCalculated,
41	            'applied_offer' => $this->applied_offer != "0" ? (int)$this->applied_offer : null,
42	            'total_amount' => $this->total_amount,
43	            'delivery_type' => $this->delivery_type,
44	            'status' => $this->status,
45	            'payment_status' => $this->payment_status,
46	            'notes' => $this->notes,
47	            'time_slot' => $this->getTimeSlotDisplay($this),
48	            'points_spent' => $this->points_spent,
49	            'wallet_discount' => (int)$this->wallet_discount,
50	            "gained_points" => $this->gained_points ?? 0,
51	            'items' => $this->getItemsData(),
52	            'coupon' => $this->getCouponData(),
53	            'review' => $this->getOrderReview(),
54	            'payment_method' => $this->getPaymentMethodData(),
55	        ];
56	        match ($this->delivery_type) {
57	            'local_pickup' => $response['local_pickup_branch'] = $this->getLocalPickUpBranch(),
58	            'delivery' => $response['address'] = $this->getAddressData(),
59	        };
60	        if ($this->is_gift) {
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php",
  "offset": 100,
  "limit": 40
}
```

<sub>↳ نتيجة أداة:</sub>

```
100	            return array(
101	                'name' => $address->name,
102	                'street' => $address->street,
103	                'city' => $address->city,
104	                'area' => $address->area,
105	                'delivery_type' => $address->delivery_type,
106	                'building_type' => $address->building_type,
107	                'building_number' => $address->building_number,
108	                'apartment_number' => $address->apartment_number,
109	                'floor' => $address->floor,
110	            );
111	        }
112	
113	        return array();
114	    }
115	
116	    public function getPaymentMethodData()
117	    {
118	        $paymentMethod = $this->paymentMethod;
119	        return array(
120	            // 'id' => $paymentMethod->id,
121	            'code' => $paymentMethod->code,
122	            'name' => $paymentMethod->name,
123	        );
124	    }
125	
126	    public function getCouponData()
127	    {
128	        $coupon = $this->coupon;
129	        if ($coupon) {
130	            return array(
131	                'code' => $coupon->code,
132	                'discount' => $this->applied_discount,
133	            );
134	        }
135	    }
136	    public function getOrderReview()
137	    {
138	        $review = $this->orderReview;
139	        if ($review) {
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "find /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Queries -iname \"BaseQueries.php\" -exec cat -n {} \\;",
  "description": "Read BaseQueries.php for shared patterns"
}
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -n \"applied_offer\\|applied_discount\" -r /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Models/Order.php 2>/dev/null; echo \"---\"; cat -n /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Models/Order.php | grep -n \"casts\\|fillable\" -A 30 | head -60",
  "description": "Check Order model for applied_offer/applied_discount casts"
}
```

<sub>↳ نتيجة أداة:</sub>

```
     1	<?php
     2	
     3	namespace App\Services\Queries;
     4	
     5	use Illuminate\Support\Facades\DB;
     6	
     7	abstract class BaseQueries
     8	{
     9	    protected $Model;
    10	    protected $TranslationModel;
    11	    protected $SearchableFieldsAsLike;
    12	    protected $SearchableFieldsAsWhereHasAndSpecial;
    13	
    14	    public function __construct($Model, $TranslationModel = null)
    15	    {
    16	        $this->Model = $Model;
    17	        $this->TranslationModel = $TranslationModel;
    18	    }
    19	
    20	    protected function handleConditions(array $conditions, $default_conditions): array
    21	    {
    22	        $processedConditions = array_merge($default_conditions, $conditions);
    23	        return $processedConditions;
    24	    }
    25	
    26	    public function getAllWithCond($conditions = [], $with = [], $limit = 10, $page = 1, $skip = 0, $sort = null, $searchableFieldsAsLike = [], $searchableFieldsAsWhereHasAndSpecial = []): mixed
    27	    {
    28	        $this->SearchableFieldsAsLike = $searchableFieldsAsLike;
    29	        $this->SearchableFieldsAsWhereHasAndSpecial = $searchableFieldsAsWhereHasAndSpecial;
    30	        $query = $this->Model->query();
    31	
    32	        foreach ($conditions as $key => $value) {
    33	            switch ($key) {
    34	                case 'or':
    35	                    $this->applyOrWhere($query, $value);
    36	                    break;
    37	                case 'in':
    38	                    $this->applyWhereIn($query, $value);
    39	                    break;
    40	                case 'relation':
    41	                    $this->applyWhereHas($query, $value);
    42	                    break;
    43	                case 'exclude':
    44	                    $this->applyWhereNotIn($query, $value);
    45	                    break;
    46	                case 'has':
    47	                    $this->applyHasRelation($query, $value);
    48	                    break;
    49	                case 'between':
    50	                    $this->applyWhereBetween($query, $value);
    51	                    break;
    52	                case 'effective_price_between':
    53	                    if (is_array($value) && count($value) === 2) {
    54	                        $this->ensureDefaultVariationJoin($query);
    55	                        $expr = "CASE WHEN products.type = 'variable' THEN default_price ELSE COALESCE(NULLIF(products.sale_price, 0), products.price) END";
    56	                        $query->whereBetween(DB::raw($expr), [$value[0], $value[1]]);
    57	                    }
    58	                    break;
    59	                case 'effective_price_min':
    60	                    $this->ensureDefaultVariationJoin($query);
    61	                    $expr = "CASE WHEN products.type = 'variable' THEN default_price ELSE COALESCE(NULLIF(products.sale_price, 0), products.price) END";
    62	                    $query->where(DB::raw($expr), '>=', $value);
    63	                    break;
    64	                case 'effective_price_max':
    65	                    $this->ensureDefaultVariationJoin($query);
    66	                    $expr = "CASE WHEN products.type = 'variable' THEN default_price ELSE COALESCE(NULLIF(products.sale_price, 0), products.price) END";
    67	                    $query->where(DB::raw($expr), '<=', $value);
    68	                    break;
    69	                default:
    70	                    $this->applyDefaultCondition($query, $key, $value);
    71	                    break;
    72	            }
    73	        }
    74	
    75	        $withRelations = $this->TranslationModel ? array_merge(['translations'], $with) : $with;
    76	
    77	        if ($sort) {
    78	            $this->applySorting($query, $sort);
    79	        }
    80	        $totalSkip = ($page > 1 ? ($page - 1) * $limit : 0) + ($skip > 0 ? $skip : 0);
    81	
    82	        return $query->with($withRelations)->paginate($limit, ['*'], 'page', $page);
    83	    }
    84	
    85	    protected function applyHasRelation($query, $relations)
    86	    {
    87	        foreach ($relations as $relation) {
    88	            $query->whereHas($relation);
    89	        }
    90	    }
    91	
    92	    public function findById($id, $with = [])
    93	    {
    94	        return $this->Model::where('id', $id)->with($with)->first();
    95	    }
    96	
    97	    public function findByColumn($column, $value, $with = [])
    98	    {
    99	        return $this->Model::where($column, $value)->with($with)->first();
   100	    }
   101	
   102	    public function findBySlug($slug, $with = [])
   103	    {
   104	        return $this->Model::where('slug', $slug)->with($with)->first();
   105	    }
   106	
   107	    public function findAllBySlugs($slugs, $with = [])
   108	    {
   109	        return $this->Model::whereIn('slug', $slugs)->with($with)->get();
   110	    }
   111	
   112	    // Applying ORM Operations -----------------------------------
   113	    private function applyWhereHas($query, $value)
   114	    {
   115	        if (is_array($value)) {
   116	            foreach ($value as $relation => $conditionValue) {
   117	                $field = $this->SearchableFieldsAsWhereHasAndSpecial[$relation] ?? 'id';
   118	                $query->whereHas($relation, function ($q) use ($conditionValue, $field) {
   119	                    if (is_array($conditionValue)) {
   120	                        $q->whereIn($field, $conditionValue);
   121	                    } else {
   122	                        $q->where($field, $conditionValue);
   123	                    }
   124	                });
   125	            }
   126	        }
   127	    }
   128	    private function applyOrWhere($query, $value)
   129	    {
   130	        if (is_array($value)) {
   131	            $query->orWhere($value[0], $value[1]);
   132	        }
   133	    }
   134	    private function applyWhereIn($query, $value)
   135	    {
   136	        if (is_array($value)) {
   137	            if (isset($value['id'])) {
   138	                $query->whereIn('id', $value['id']);
   139	            } else if (isset($value[0]) && isset($value[1]) && is_array($value[1])) {
   140	                $query->whereIn($value[0], $value[1]);
   141	            } else {
   142	                foreach ($value as $key => $data) {
   143	                    $query->whereIn($key, $data);
   144	                }
   145	            }
   146	        }
   147	    }
   148	
   149	    public function findByWhereIn($key, $ids)
   150	    {
   151	        return $this->Model::whereIn($key, $ids)->get();
   152	    }
   153	
   154	    private function applyDefaultCondition($query, $key, $value)
   155	    {
   156	        if (in_array($key, $this->SearchableFieldsAsLike)) {
   157	            $query->where($key, 'LIKE', '%' . $value . '%');
   158	        } elseif (is_array($value)) {
   159	            $query->where($key, $value[0], $value[1]);
   160	        } else {
   161	            $query->where($key, $value);
   162	        }
   163	    }
   164	    private function applyWhereBetween($query, $value)
   165	    {
   166	        if (is_array($value)) {
   167	            foreach ($value as $column => $range) {
   168	                if (is_string($column) && is_array($range) && count($range) === 2) {
   169	                    $query->whereBetween($column, $range);
   170	                }
   171	            }
   172	        }
   173	    }
   174	    private function applySorting($query, $sort)
   175	    {
   176	        $direction = str_ends_with($sort, '_desc') ? 'DESC' : 'ASC';
   177	
   178	        switch ($sort) {
   179	            case 'date':
   180	                $query->orderBy('created_at', 'ASC')
   181	                    ->orderBy('id', 'ASC');
   182	                break;
   183	
   184	            case 'best_selling':
   185	                $query->orderBy('total_sales', 'DESC')
   186	                    ->orderBy('id', 'ASC');
   187	                break;
   188	
   189	            case 'new_arrivals':
   190	                $query->orderBy('created_at', 'DESC')
   191	                    ->orderBy('id', 'ASC');
   192	                break;
   193	
   194	            case 'price_asc':
   195	            case 'price_desc':
   196	                $this->ensureDefaultVariationJoin($query);
   197	
   198	                $query->orderByRaw("
   199	                COALESCE(
   200	                    CASE WHEN products.type = 'variable' THEN default_price END,
   201	                    NULLIF(products.sale_price, 0),
   202	                    products.price
   203	                ) {$direction}")
   204	                    ->orderBy('products.id', 'ASC');
   205	                break;
   206	
   207	
   208	            case 'sort_order_asc':
   209	                $query->orderBy('sort_order', 'ASC')
   210	                    ->orderBy('id', 'ASC');
   211	                break;
   212	
   213	            case 'sort_order_desc':
   214	                $query->orderBy('sort_order', 'DESC')
   215	                    ->orderBy('id', 'DESC');
   216	                break;
   217	
   218	            case 'is_default':
   219	                $query->orderBy('is_default', 'DESC')
   220	                    ->orderBy('id', 'ASC');
   221	                break;
   222	            case 'quantity_asc':
   223	                $query->orderBy('quantity', 'ASC')
   224	                    ->orderBy('id', 'ASC');
   225	                break;
   226	            case 'quantity_desc':
   227	                $query->orderBy('quantity', 'DESC')
   228	                    ->orderBy('id', 'ASC');
   229	                break;
   230	        }
   231	    }
   232	    private function applyWhereNotIn($query, $value)
   233	    {
   234	        // Ensure $value is an associative array with key as column name and value as an array
   235	        if (is_array($value)) {
   236	            foreach ($value as $column => $excludedValues) {
   237	                if (is_string($column) && is_array($excludedValues)) {
   238	                    $query->whereNotIn($column, $excludedValues);
   239	                }
   240	            }
   241	        }
   242	
   243	        return $query;
   244	    }
   245	
   246	    private function ensureDefaultVariationJoin($query)
   247	    {
   248	        if (isset($query->defaultVariationJoined)) {
   249	            return;
   250	        }
   251	
   252	        $query->defaultVariationJoined = true;
   253	
   254	        $joins = $query->getQuery()->joins ?? [];
   255	        $hasDefaultVariationsJoin = false;
   256	        foreach ($joins as $join) {
   257	            if (isset($join->table) && $join->table === 'default_variations') {
   258	                $hasDefaultVariationsJoin = true;
   259	                break;
   260	            }
   261	        }
   262	
   263	        if (!$hasDefaultVariationsJoin) {
   264	            $defaultVariationSub = DB::table('product_variations')
   265	                ->select(
   266	                    'product_id',
   267	                    DB::raw('COALESCE(
   268	                        MIN(CASE WHEN is_default = 1 THEN NULLIF(sale_price, 0) END),
   269	                        MIN(CASE WHEN is_default = 1 THEN regular_price END),
   270	                        MIN(NULLIF(sale_price, 0)),
   271	                        MIN(regular_price)
   272	                    ) as default_price')
   273	                )
   274	                ->groupBy('product_id');
   275	
   276	            $query->leftJoinSub($defaultVariationSub, 'default_variations', function ($join) {
   277	                $join->on('products.id', '=', 'default_variations.product_id');
   278	            });
   279	        }
   280	    }
   281	
   282	
   283	    // Simple CRUD Operations --------------------------------------
   284	    public function create(array $data)
   285	    {
   286	        return $this->Model->create($data);
   287	    }
   288	
   289	    public function update($id, array $data)
   290	    {
   291	        $record = $this->Model->find($id);
   292	        $record->update($data);
   293	        return $record;
   294	    }
   295	
   296	    public function delete($id)
   297	    {
   298	        $record = $this->Model->find($id);
   299	        $record->delete();
   300	        return $record;
   301	    }
   302	}
```

<sub>↳ نتيجة أداة:</sub>

```
---
28:    28	    protected $casts = [
29-    29	        'id' => 'integer',
30-    30	        'user_id' => 'integer',
31-    31	        'coupon_id' => 'integer',
32-    32	        'address_id' => 'integer',
33-    33	        'area_id' => 'integer',
34-    34	        'district_id' => 'integer',
35-    35	        'payment_method_id' => 'integer',
36-    36	        'total_amount' => 'float',
37-    37	        'suggested_data' => 'array'
38-    38	    ];
39-    39	
40-    40	    public function coupon(): BelongsTo
41-    41	    {
42-    42	        return $this->belongsTo(Coupon::class);
43-    43	    }
44-    44	    public function deliveryMan(): BelongsTo
45-    45	    {
46-    46	        return $this->belongsTo(User::class, 'delivery_user_id');
47-    47	    }
48-    48	
49-    49	    public function orderItems(): HasMany
50-    50	    {
51-    51	        return $this->hasMany(ModuleResolver::resolve('Models\\OrderItem') ?? 'App\\Models\\OrderItem');
52-    52	    }
53-    53	
54-    54	    public function orderNotes(): HasMany
55-    55	    {
56-    56	        return $this->hasMany(OrderNotes::class);
57-    57	    }
58-    58
```

## 🤖 كلود

# Research Report: Reference Patterns for New "Offer" Feature

## 1. `app/Services/Queries/CouponQueries.php` (full file, 67 lines)

Extends `BaseQueries`. Structure:
- **Constants**: `DEFAULT_CONDITIONS` (`status => published`, `is_active => 1`), `DEFAULT_RELATIONS` (`products`, `shopCategories`, `excludedProducts`, `excludedShopCategories`), `SearchableFieldsAsLike` (empty array), `SearchableFieldsAsWhereHasAndSpecial` (empty array).
- **Constructor**: `__construct(Coupon $Coupon)` → calls `parent::__construct($Coupon)`. No dependency injection beyond the model itself (unlike `ProductQueries`, which injects extra query/service classes).
- **Public methods** (3 total):
  - `getAllCoupon($conditions = [], $limit = 10, $page = 1, $skip = 0, $sort = null)` — merges conditions via `handleConditions()`, delegates to `getAllWithCond()` (paginated).
  - `getCouponByCode($code)` — manual `LIKE` query + loop over `DEFAULT_CONDITIONS` as exact-match `where()`, eager-loads `DEFAULT_RELATIONS` + `segments`, adds `withCount('orders')`, returns `->first()`.
  - `getUserCoupons()` — direct `Coupon::where('valid_from'...)->where('valid_to'...)->where('is_active', 1)->get()`.
- **Error handling**: none — no try/catch, no exceptions thrown; simply returns `null`/empty collections when nothing matches (Eloquent default behavior). No custom exceptions anywhere in the class.
- **Return types**: no PHP return-type declarations on any method (untyped, relies on Eloquent's natural return types — `LengthAwarePaginator`, `Model|null`, `Collection`).

This is a thin, minimal-logic class — most heavy lifting (condition parsing, filtering) lives in `BaseQueries`. A new `OfferQueries.php` should mirror this: constants for defaults/relations, constructor injecting the `Offer` model, and simple dedicated finder methods.

## 2. `app/Services/Queries/ProductQueries.php` (full file, 415 lines) — public method signatures

```
__construct(Product $product, protected ShopCategoryServiceImplementation $shopCategoryServiceImpl, protected ShopCategoryQueries $shopCategoryQueries)
getAllProduct($conditions = [], $limit = 10, $page = 1, $skip = 0, $sort = null, $with = [])
getActiveProductIds($conditions = [])
getPointsProductIds($conditions = [])
getProductBySlug($slug)
getProductById($id, $with = [])
getVariationById($variation_id)
getSeoProductBySlug($slug)
getProductIdsByTags($Tags): array
decrementStock($model, $quantity)
getProductIdsByAttributes($Attributes): array
getProductIdsByFlashSale($flashSaleId): array
getProductTags(iterable $productIds)
getTagValues(iterable $tagValueIds)
getProductAttributes(iterable $productIds)
getAttributeValues(iterable $attributeValueIds)
getMostPurchasedProducts($user, int $limit = 15, int $page = 1, int $skip = 0)
getProductIdsWithSalePrice(array $ids): array
getProductIdsByType(array $ids, string $type): array
getProductIdsByShopCategoryIds(array $categoryIds): array
```
Plus `protected` helpers: `productHandleConditions(array $conditions): array`, `applyLocalConditions($query, $conditions)`.

**`DEFAULT_RELATIONS`** (used by `getAllProduct`/`getProductBySlug`/`getProductById`):
```php
public const DEFAULT_RELATIONS = [
    'ShopCategory',
    'attributeValues',
    'ProductAttribute',
    'productTags',
    'productTags.tag',
    'productVariations.ProductVariationAttributeValues.attributeValue',
    'reviews',
    'extras',
    'bundleProducts',
];
```
So `getProductById($id, $with = [])` **already eager-loads `ShopCategory` and `productVariations` together** (merged with any extra `$with` passed in) — no separate lightweight "for offer matching" loader exists. Everything reusable for offer-eligibility matching already exists: `getProductIdsByShopCategoryIds`, `getProductIdsByType`, `getProductIdsWithSalePrice`, `getVariationById`, `getProductIdsByTags`, `getProductIdsByAttributes`. What's **missing** (would need to be added for offers, unless you deliberately reuse `getProductById`): a lean method returning just product+categories+variations ids without the heavier relations (reviews/extras/bundleProducts/attributeValues) that `DEFAULT_RELATIONS` always pulls in.

**Error handling / style**: same as CouponQueries — no try/catch, no return types on most methods (a few return `: array`), relies on Eloquent defaults. Uses `ModuleResolver::resolve(...)` hooks for module/plugin override extensibility in both the constructor and `productHandleConditions`.

## 3. `app/Filament/Resources/CouponResource.php` (full file, 426 lines) + Pages

**Use statements**: `Closure`, `Filament\Forms\Get`, `Filament\Forms\Set`, `Filament\Tables\Actions\BulkAction`, `Illuminate\Database\Eloquent\Collection`, `Illuminate\Database\Eloquent\Model`, `App\Filament\Resources\CouponResource\Pages`, `App\Models\Coupon`, `Filament\Forms`, `Carbon\Carbon`, `Filament\Forms\Components\{DatePicker,Section,Select,TextInput,Toggle}`, `Filament\Forms\Form`, `Filament\Resources\Resource`, `Filament\Tables`, `Filament\Tables\Columns\{TextColumn,ToggleColumn}`, `Filament\Tables\Table`, `Illuminate\Support\Facades\Auth`, `Illuminate\Support\HtmlString`.

**Nav props**: `$model = Coupon::class`, `$navigationIcon = 'heroicon-o-scissors'`, `$navigationGroup = 'Store'`, `$navigationLabel = "Coupons"`, `$navigationParentItem = "Offers & Promotions"` (note: this resource is nested under an "Offers & Promotions" parent item — relevant since you're adding a sibling "Offer" resource).

**Form**: single `Section::make()->columns(2)` (no Tabs, no translatable-name pattern used here at all — Coupon has no `name` field, so there's no Tabs-based translation example in this file). Key conventions to mirror:
- `$operation = $form->getOperation()` captured once at top; `$isExpired = self::isCouponExpired($form->getRecord())`.
- Heavy use of `disabled(fn(Get $get): bool => self::isCouponWorkingRightNow($get, $operation))` on nearly every field once a coupon is "live".
- `->visible(fn(Forms\Get $get): bool => $get('is_discount') === true)` / `->hidden(fn(Forms\Get $get): bool => $get('general'))` pattern keyed on sibling field state via `Get`.
- `->rules([fn(Get $get): Closure => function(string $attribute, $value, Closure $fail) use ($get) {...}])` for cross-field validation (e.g., min_spend < max_spend, discount % ≤ 100).
- `Toggle::make('general')->afterStateUpdated(function ($state, Set $set) {...})` clears the opposite field set (products/categories vs excluded) when toggled.
- Relationship selects: `Forms\Components\Select::make('products')->multiple()->relationship('products','name')->preload()->searchable()`, same pattern for `shopCategories`, `excludedShopCategories`, `excludedProducts`, `segments`.
- Two private static helpers: `isCouponExpired(?Model $record): bool` (Carbon compare on `valid_to`), `isCouponWorkingRightNow(Get $get, string $operation): bool`.

**Table columns**: `code` (bold, `formatStateUsing` ucfirst, searchable), `discount_value`, `discount_type` (badge + `match()` color/label mapping), `valid_from`/`valid_to` (`->date()`), `status` (badge + match color), `segments.name` (badge), `is_free_shipping` (`IconColumn::boolean()`), `is_active` (`ToggleColumn`, disabled when expired, `visible(fn() => Auth::user()->can('disable/enable offers'))`).
`->modifyQueryUsing(fn($query) => $query->orderByRaw('valid_to >= CURDATE() DESC'))`, `->recordClasses(fn($record) => $isExpired($record) ? 'opacity-50 grayscale' : null)`.

**Filters**: `SelectFilter::make('status')`, `TernaryFilter::make('is_active')`, `TernaryFilter::make('is_free_shipping')`.

**Actions**: `EditAction::make()->iconButton()->visible(fn() => Auth::user()->can('edit offers'))`; `DeleteAction` is commented out. Bulk: `BulkAction::make('Change Status')` with its own small form (Select of draft/published); `DeleteBulkAction` commented out too.

**getPages()**:
```php
'index' => Pages\ListCoupons::route('/'),
'create' => Pages\CreateCoupon::route('/create'),
'edit' => Pages\EditCoupon::route('/{record}/edit'),
```

**Permission methods** (exact strings — all under a generic **"offers"** permission namespace, not "coupons"):
```php
canViewAny(): bool  => Auth::user()->can('view offers');
canCreate(): bool   => Auth::user()->can('create offers');
canEdit(Model $record): bool   => Auth::user()->can('edit offers');
canDelete(Model $record): bool => Auth::user()->can('delete offers');
```
Table also gates `disable/enable offers` (toggle column) separately. **Important**: since Coupon already uses the `"...offers"` permission strings, a new Offer resource will need distinct permission names (e.g. `view coupon-offers` vs `view offers`) or this may collide/overlap — worth deciding deliberately.

**Pages** (`app/Filament/Resources/CouponResource/Pages/`):
- `ListCoupons.php`: overrides `getHeaderActions()` → single `CreateAction::make()->label('New Coupon')->visible(fn() => auth()->user()->can('create offers'))->label('Create New Coupon')` (label set twice, second wins).
- `CreateCoupon.php`: empty body, just `protected static string $resource = CouponResource::class;`.
- `EditCoupon.php`: overrides `getHeaderActions()` (empty, DeleteAction commented out) and `beforeSave()` — reads `$this->data`/`$this->record`, nulls out `discount_type`/`discount_value` if `!is_discount` (saves immediately inline), detaches `products`/`shopCategories` pivots if `general` is true, else detaches `excludedProducts`/`excludedShopCategories`.

## 4. `app/Models/ShopCategory.php` — Product relation

```php
public function products()
{
    return $this->BelongsToMany(Product::class, 'shop_category_products', 'shop_category_id', 'product_id');
}

public function Product()
{
    return $this->products();
}

public function ExcludedProduct()
{
    return $this->HasMany(Product::class, 'excluded_shop_category_products', 'shop_category_id', 'product_id');
}
```
Confirms pivot table `shop_category_products` with columns `shop_category_id`, `product_id` (local key `shop_category_id`, related key `product_id`) — consistent naming to replicate for offer-related pivots (e.g. `shop_category_offers`, `product_offers`). Note there's a separate `excluded_shop_category_products` table used via `HasMany` (looks like a naming inconsistency in the existing code — it's actually functioning as a pivot-backed relation, not a real hasMany FK — worth being aware of, not something to imitate literally).

## 5. Coupon migrations (exact style to mirror)

**`2024_08_07_070630_create_coupons_table.php`**:
```php
Schema::create('coupons', function (Blueprint $table) {
    $table->id();
    $table->string('code')->unique();
    $table->boolean('is_active')->default(0);
    $table->string('status')->default('draft');
    $table->boolean('is_excluded');
    $table->text('description')->nullable();
    $table->string('discount_value')->nullable();   // note: string, not decimal
    $table->string('discount_type')->nullable();
    $table->boolean('is_free_shipping');
    $table->boolean('is_discount')->default(false);
    $table->dateTime('valid_from');
    $table->dateTime('valid_to');
    $table->float('min_spend')->nullable();
    $table->float('max_spend')->nullable();
    $table->integer('useing')->nullable();
    $table->integer('uses_per_person')->nullable();
    $table->boolean('general')->default(true);
    $table->timestamps();
});
```

**Pivot tables** — all follow the identical pattern: `id()`, two `foreignId(...)->constrained()->onDelete('cascade')` (or `cascadeOnDelete()`), `timestamps()`. No `unsignedBigInteger()` used anywhere — always `foreignId()`.

`2024_08_07_070631_create_product_coupons_table.php`:
```php
Schema::create('product_coupons', function (Blueprint $table) {
    $table->id();
    $table->foreignId('coupon_id')->constrained()->onDelete('cascade');
    $table->foreignId('product_id')->constrained()->onDelete('cascade');
    $table->timestamps();
});
```

`2024_08_07_070631_create_shop_category_coupons_table.php`:
```php
Schema::create('shop_category_coupons', function (Blueprint $table) {
    $table->id();
    $table->foreignId('coupon_id')->constrained()->onDelete('cascade');
    $table->foreignId('shop_category_id')->nullable()->constrained('shop_categories')->cascadeOnDelete();
    $table->timestamps();
});
```
(Note it explicitly names the referenced table `'shop_categories'` in `constrained()`, unlike the coupon_id column which relies on convention.)

`2024_10_22_080308_create_excluded_product_coupons_table.php` — identical shape to `product_coupons` but table named `excluded_product_coupons`. (There's a matching `excluded_shop_category_coupons` table too, same pattern, not shown but structurally identical.)

Later incremental migrations (`2025_05_04_000001_add_coupons_table.php`, `2025_09_28_..._add_is_user_logged_in_required_coupons_table.php`, `2026_05_29_..._add_country_id_to_coupons_table.php`) add columns individually via `Schema::table('coupons', ...)` — confirms the convention of small additive migrations rather than editing the original create migration.

## 6. `applied_offer` / `applied_discount` usage in order resources

**`app/Http/Resources/SingleOrderResource.php`** (lines 39, 45) — raw passthrough, no casting:
```php
'applied_offer' => $this->applied_offer,
...
"applied_discount" => $this->applied_discount,
```

**`app/Http/Resources/OrdersResource.php`** (line 29) — raw passthrough:
```php
'applied_offer' => $this->applied_offer,
```
(no `applied_discount` key present in this resource's list.)

**`app/Http/Resources/Mobile/SingleOrderResource.php`** (line 41) — explicit cast/normalization, different from the other two:
```php
'applied_offer' => $this->applied_offer != "0" ? (int)$this->applied_offer : null,
```
and later, inside `getCouponData()` (lines 126–135):
```php
public function getCouponData()
{
    $coupon = $this->coupon;
    if ($coupon) {
        return array(
            'code' => $coupon->code,
            'discount' => $this->applied_discount,   // raw, uncast
        );
    }
}
```

**Value shape conclusion**: at the DB/model layer `applied_offer` and `applied_discount` are both plain nullable `string` columns (see point 7 — no `$casts` entries for either in `Order.php`, confirmed by grep against the `$casts` array which only has `id`, `user_id`, `coupon_id`, `address_id`, `area_id`, `district_id`, `payment_method_id`, `total_amount` (float), `suggested_data` (array)). The mobile resource is the only place that opportunistically casts `applied_offer` to `int` (treating `"0"`/empty as "no offer" → `null`), while `applied_discount` is never cast anywhere and is passed through as whatever string was stored. Web-facing resources (`SingleOrderResource`, `OrdersResource`) do not normalize either field at all.

## 7. Exact migration column definitions

**`database/migrations/2025_01_01_230407_add_applied_discount_column_to_orders_table.php`**:
```php
public function up(): void
{
    Schema::table('orders', function (Blueprint $table) {
        $table->string('applied_discount')->nullable()->after('total_amount');
    });
}
public function down(): void
{
    Schema::table('orders', function (Blueprint $table) {
        $table->dropColumn('applied_discount');
    });
}
```

**`database/migrations/2025_03_03_133751_add_columns_to_orders_table.php`**:
```php
public function up(): void
{
    Schema::table('orders', function (Blueprint $table) {
        $table->string('applied_offer')->nullable();
    });
}
public function down(): void
{
    Schema::table('orders', function (Blueprint $table) {
        $table->dropColumn('applied_offer');
    });
}
```

Both are `string`, `nullable`, no explicit default (defaults to `NULL`). `applied_discount` is positioned `->after('total_amount')`; `applied_offer` has no explicit position (appended at end of `up()` block, no `after()` call). Neither has a corresponding cast in `App\Models\Order`, confirming they're treated as opaque strings at the model layer (any int/float coercion happens ad hoc in the resource classes, as seen in point 6).
