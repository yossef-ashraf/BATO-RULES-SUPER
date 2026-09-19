# agent-a643e9df435a2b92e

- **المشروع:** subagents
- **الجلسة:** `agent-a643e9df435a2b92e`
- **من:** 2026-08-13T08:41:13.946Z → 2026-08-13T08:42:35.688Z
- **الرسائل:** 43

---

## 👤 إنت

I'm working in a Laravel e-commerce project (Titan, root at /Users/yossefashraf/Documents/CodexMitchDesigns/Titan). I have context from an OLD closed PR (#2181, "feature/offers") that introduced a full "Offers" system: an Offer model, OfferResource (Filament admin), OfferCalculationService (handling BOGO / sign_up_offer / order_offer discount types, with purchase/reward products & categories, platform targeting web/mobile/both), migrations for offers table + pivot tables (offer_purchase_product, offer_purchase_category, offer_reward_product, offer_reward_category, order_offer), and it hooked into:
- app/Http/Traits/CartCalculationTrait.php (web)
- app/Http/Traits/Mobile/CartCalculationTrait.php (mobile)
- app/Services/Implementation/Mobile/OrderServiceImplementation.php
- app/Services/Implementation/GetOrderServiceImplementation.php
- app/Services/Filament/OrderResource/OrderResource.php (admin order display)
- Order model (offers() relation), Product model (offers() relation)

I need you to research the CURRENT state of this codebase (not modify anything, just read/report) and answer:

1. Does an Offer model, OfferResource, or OfferCalculationService currently exist in this codebase? (search app/Models, app/Filament/Resources, app/Services for "Offer")
2. What does the CURRENT app/Http/Traits/CartCalculationTrait.php look like (web version)? Does it have any offer/discount/coupon logic already, and how does it compute subtotal/total?
3. What does the CURRENT app/Http/Traits/Mobile/CartCalculationTrait.php look like?
4. What does app/Services/Implementation/Mobile/OrderServiceImplementation.php currently do around order creation, pricing, and the `applied_offer`/`applied_discount` fields on Order (check if those DB columns exist via migrations)?
5. What does app/Services/Implementation/GetOrderServiceImplementation.php currently do for order item creation from cart items?
6. Does the Order model have an `offers()` or `offer_id` relation currently? Does Product model have an `offers()` relation?
7. Is there any existing "Coupon" or "FlashSale" discount system currently in the codebase that offers would need to coexist with?
8. Are there any existing migrations related to "offer" in database/migrations?

Report back concisely with file paths and relevant code snippets/line numbers, organized by these 8 questions. Keep it factual — just describe current state, don't propose changes.

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== Search for Offer in app/Models ===\" && grep -ril \"offer\" app/Models 2>/dev/null; echo \"=== Search for Offer in app/Filament ===\" && grep -ril \"offer\" app/Filament 2>/dev/null; echo \"=== Search for Offer in app/Services ===\" && grep -ril \"offer\" app/Services 2>/dev/null; echo \"=== find files named *Offer* ===\" && find . -iname \"*offer*\" -not -path \"*/vendor/*\" -not -path \"*/node_modules/*\" 2>/dev/null"
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== Search for Offer in app/Models ===
=== Search for Offer in app/Filament ===
app/Filament/Resources/CouponResource.php
app/Filament/Resources/FlashSaleResource.php
app/Filament/Resources/NotificationTemplateResource.php
app/Filament/Resources/CouponResource/Pages/ListCoupons.php
app/Filament/Resources/VoucherResource/Pages/CreateVoucher.php
app/Filament/Resources/VoucherResource/Pages/EditVoucher.php
=== Search for Offer in app/Services ===
app/Services/CartTotalsService.php
app/Services/FlashSale/FlashSaleService.php
app/Services/Queries/FlashSaleQueries.php
app/Services/Implementation/FlashSaleServiceImplementation.php
=== find files named *Offer* ===
./resources/views/emails/templates/customers/offers
./.git/logs/refs/heads/feature/Offers
./Modules/AbuAuf/app/Console/Commands/ImportOffersCommand.php
./.git/logs/refs/remotes/origin/feature/Offers
./Modules/SkySaint/.git/logs/refs/heads/feature/Offers
./Modules/SkySaint/.git/logs/refs/remotes/origin/feature/Offers
./Modules/SkySaint/.git/refs/heads/feature/Offers
./Modules/SkySaint/.git/refs/remotes/origin/feature/Offers
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== Coupon files ===\" && find . -iname \"*coupon*\" -not -path \"*/vendor/*\" -not -path \"*/node_modules/*\" 2>/dev/null; echo \"=== FlashSale files ===\" && find . -iname \"*flashsale*\" -o -iname \"*flash_sale*\" -not -path \"*/vendor/*\" -not -path \"*/node_modules/*\" 2>/dev/null | grep -v vendor"
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== Coupon files ===
./database/migrations/2024_08_07_070631_create_shop_category_coupons_table.php
./database/migrations/2025_05_04_000001_add_coupons_table.php
./database/migrations/2025_05_04_230940_create_coupon_segment_table.php
./database/migrations/2025_09_28_153632_add_is_user_logged_in_required_coupons_table.php
./database/migrations/2024_08_07_070630_create_coupons_table.php
./database/migrations/2024_10_22_080314_create_excluded_shop_category_coupons_table.php
./database/migrations/2026_05_29_000007_add_country_id_to_coupons_table.php
./database/migrations/2024_08_07_070631_create_product_coupons_table.php
./database/migrations/2024_10_22_080308_create_excluded_product_coupons_table.php
./database/seeders/CouponSeeder.php
./database/factories/CouponFactory.php
./app/Models/ShopCategoryCoupon.php
./app/Models/ProductCoupon.php
./app/Models/Coupon.php
./app/Observers/CouponObserver.php
./lang/ar/coupon.php
./lang/en/coupon.php
./app/Filament/Resources/CouponResource.php
./app/Filament/Resources/CouponResource
./app/Http/Resources/UserCouponResource.php
./app/Http/Resources/CouponResource.php
./app/Services/Queries/CouponQueries.php
./app/Services/Implementation/CouponServiceImplementation.php
./app/Http/Controllers/Apis/CouponController.php
./app/Filament/Resources/CouponResource/Pages/EditCoupon.php
./app/Filament/Resources/CouponResource/Pages/ListCoupons.php
./app/Filament/Resources/CouponResource/Pages/CreateCoupon.php
./.git/logs/refs/heads/fix/coupon-viability-validation
./.git/logs/refs/heads/fix/coupon-viability-validations
./.git/logs/refs/heads/fix/coupon-viability-validation-master
./.git/logs/refs/heads/task/user-coupons-filtering
./.git/logs/refs/heads/feature/coupon-requires-login
./Modules/AbuAuf/app/Console/Commands/ImportCouponsCommand.php
./.git/logs/refs/remotes/origin/hotfix/calculateCartForWebCouponError
./.git/logs/refs/remotes/origin/fix/coupon-viability-validation
./.git/logs/refs/remotes/origin/fix/coupon-viability-validation-master
./.git/logs/refs/remotes/origin/task/user-coupons-filtering
./.git/logs/refs/remotes/origin/task/dimExpiredCoupons
./.git/logs/refs/remotes/origin/task/addConditionToCouponBasedOnLogin
./.git/logs/refs/remotes/origin/task/makeCouponBannerOptional
./.git/logs/refs/remotes/origin/task/CouponHighPercentageDiscountWarning
./.git/logs/refs/remotes/origin/task/couponUneditable
./.git/logs/refs/remotes/origin/fixbug/DontReturnCouponDataIfCouponNotViable
./.git/logs/refs/remotes/origin/fixbug/getUserCouponsInMobileApi
./.git/logs/refs/remotes/origin/fixbug/get-user-coupons-mobile-api
./.git/logs/refs/remotes/origin/fixbug/coupon-error-localization
./.git/logs/refs/remotes/origin/fixbug/get-user-coupons
./.git/logs/refs/remotes/origin/fixbug/invalidCouponFailsCheckout
./.git/logs/refs/remotes/origin/fixbug/CouponResourceValidation
./.git/logs/refs/remotes/origin/feature/filter-coupons-by-cart-items
./.git/logs/refs/remotes/origin/feature/coupon-requires-login
./Modules/SallyHelmy/.git/refs/remotes/origin/fixbug/CouponPercentDiscount
./Modules/AbuAuf/.git/refs/heads/fix/import-customers-reviews-coupons
./Modules/SallyHelmy/.git/logs/refs/remotes/origin/fixbug/CouponPercentDiscount
./Modules/AbuAuf/.git/logs/refs/heads/fix/import-customers-reviews-coupons
./Modules/AbuAuf/.git/refs/remotes/origin/fix/import-customers-reviews-coupons
./Modules/AbuAuf/.git/logs/refs/remotes/origin/fix/import-customers-reviews-coupons
=== FlashSale files ===
./database/migrations/2024_10_22_103009_create_flash_sale_excluded_shop_category_table.php
./database/migrations/2024_10_22_103125_create_flash_sale_excluded_product_table.php
./database/migrations/2026_07_28_000001_add_flash_sale_id_to_order_items_table.php
./database/migrations/2026_05_29_000008_add_country_id_to_flash_sales_table.php
./database/migrations/2024_10_22_102128_create_flash_sale_product_table.php
./database/migrations/2024_10_22_095458_create_flash_sales_table.php
./database/migrations/2024_10_22_102515_create_flash_sale_shop_category_table.php
./database/seeders/FlashSaleSeeder.php
./database/factories/FlashSaleFactory.php
./app/Models/FlashSale.php
./app/Jobs/SendFlashSaleEndingNotificationsJob.php
./app/Jobs/SendFlashSaleNotification.php
./app/Observers/FlashSaleObserver.php
./app/Services/FlashSale
./app/Console/Commands/SendFlashSaleEndingNotifications.php
./app/Filament/Resources/FlashSaleResource.php
./app/Filament/Resources/FlashSaleResource
./app/Http/Resources/FlashSaleResource.php
./app/Services/FlashSale/FlashSaleService.php
./app/Services/Queries/FlashSaleQueries.php
./app/Services/Implementation/FlashSaleServiceImplementation.php
./app/Http/Controllers/Apis/FlashSaleController.php
./.git/logs/refs/heads/hotfix/flashSaleActiveBannerMismatch
./.git/logs/refs/heads/hotfix/FlashSaleNotificationTimeDisplayIssue
./.git/logs/refs/heads/hotfix/flashSaleConflictValidation
./.git/logs/refs/remotes/origin/hotfix/flashSaleActiveBannerMismatch
./.git/logs/refs/remotes/origin/hotfix/FlashSaleNotificationTimeDisplayIssue
./.git/logs/refs/remotes/origin/hotfix/flashSaleConflictValidation
./.git/logs/refs/remotes/origin/hotfix/flashSaleBug
./.git/logs/refs/remotes/origin/fixbug/reflectFlashSalePricesInProductList
./.git/logs/refs/remotes/origin/fixbug/DontAllowMoreThanOneFlashSaleToBeActive
./.git/logs/refs/remotes/origin/feature/FlashSaleCalculations
./Modules/SmartLight/.git/refs/remotes/origin/fixbug/ShowFlashSaleOnEditOrder
./Modules/SkySaint/.git/refs/remotes/origin/fixbug/reflectFlashSalePricesInProductList
./Modules/SaleSucre/.git/refs/heads/hotfix/flashSaleActiveBannerMismatch
./Modules/SmartLight/.git/logs/refs/remotes/origin/fixbug/ShowFlashSaleOnEditOrder
./Modules/SkySaint/.git/logs/refs/remotes/origin/fixbug/reflectFlashSalePricesInProductList
./Modules/Asn/.git/refs/remotes/origin/fixbug/showFlashSaleOnNewItems
./Modules/SaleSucre/.git/refs/remotes/origin/hotfix/flashSaleActiveBannerMismatch
./Modules/SaleSucre/.git/logs/refs/heads/hotfix/flashSaleActiveBannerMismatch
./Modules/Asn/.git/logs/refs/remotes/origin/fixbug/showFlashSaleOnNewItems
./app/Filament/Resources/FlashSaleResource/Pages/ListFlashSales.php
./app/Filament/Resources/FlashSaleResource/Pages/CreateFlashSale.php
./app/Filament/Resources/FlashSaleResource/Pages/EditFlashSale.php
./Modules/SaleSucre/.git/logs/refs/remotes/origin/hotfix/flashSaleActiveBannerMismatch
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CartCalculationTrait.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace App\Http\Traits;
4	
5	use App\Http\Resources\CouponResource;
6	use App\Models\District;
7	use App\Models\Product;
8	use App\Models\SettingKV;
9	use App\Models\Area;
10	use App\Models\City;
11	use App\Models\FlashSale;
12	use App\Models\Reward;
13	use App\Services\FlashSale\FlashSaleService;
14	use Exception;
15	
16	trait CartCalculationTrait
17	{
18	    public function calculateCartItems($cartItems, $areaId, $districtId, $coupon, $useWallet = false, $user = null, $shipping_type = 'delivery', $cityId = null, $isFreeShipping = false)
19	    {
20	        $cartItems = collect($cartItems);
21	
22	        $allDiscountAmount = $subTotalAfterAllDiscounts = $couponDiscount = 0;
23	        $couponError = '';
24	        $originalSubtotal = $cartItems->sum(function ($cartItem) {
25	            $price = $this->getProductPrice($cartItem);
26	            return $price * $cartItem['quantity'];
27	        });
28	        $shippingFees = ($shipping_type == 'delivery' && !$isFreeShipping) ? $this->calculateShippingFees($areaId, $districtId, $cityId) : 0;
29	        $taxes = $this->calculateTaxes($originalSubtotal);
30	        $walletBalance = (float)$user?->wallet;
31	
32	        // Apply Wallet
33	        if ($useWallet) {
34	            if ($walletBalance > $originalSubtotal + $shippingFees) {
35	                $walletDiscount = $originalSubtotal + $shippingFees;
36	            } else {
37	                $walletDiscount = min($walletBalance, $originalSubtotal);
38	            }
39	            $calculation['discounts']['wallet'] = $walletDiscount;
40	            $allDiscountAmount += $walletDiscount;
41	        }
42	
43	        // Apply Coupon
44	        if ($coupon) {
45	            if ($coupon->is_discount) {
46	                $cartItemProductsAfterRemovingSaleProducts = $this->filterCouponSaleExcludedProducts($coupon, $cartItems);
47	
48	                if ($cartItemProductsAfterRemovingSaleProducts) {
49	                    if (!$coupon->general) { // the case that the coupon is not applied on all products
50	                        $productsThatDiscountWillBeAppliedAt = $this->getProductsWithDiscount($coupon, $cartItemProductsAfterRemovingSaleProducts);
51	
52	                        if ($productsThatDiscountWillBeAppliedAt) {
53	                            if ($coupon->discount_type == 'fixed_cart') {
54	                                $couponDiscount = min($coupon->discount_value, $originalSubtotal);
55	                            } else {
56	                                $totalDiscountablePrice = $cartItems
57	                                    ->whereIn('product_id', $productsThatDiscountWillBeAppliedAt)
58	                                    ->sum(function ($cartItem) {
59	                                        $price = $this->getProductPrice($cartItem);
60	                                        return $price * $cartItem['quantity'];
61	                                    });
62	                                $couponDiscount = floor($totalDiscountablePrice * ($coupon->discount_value / 100));
63	                            }
64	                        } else {
65	                        }
66	                    } else {
67	                        $productsThatWillBeExcludedFromTheDiscount = $this->getProductsWithoutDiscount($coupon, $cartItemProductsAfterRemovingSaleProducts);
68	                        if ($coupon->discount_type == 'fixed_cart') {
69	                            if (empty($productsThatWillBeExcludedFromTheDiscount) || $productsThatWillBeExcludedFromTheDiscount != $cartItemProductsAfterRemovingSaleProducts) {
70	                                $couponDiscount = min($coupon->discount_value, $originalSubtotal);
71	                            }
72	                        } else {
73	                            if (empty($productsThatWillBeExcludedFromTheDiscount)) {
74	                                $totalDiscountablePrice = $cartItems
75	                                    ->whereIn('product_id', $cartItemProductsAfterRemovingSaleProducts)
76	                                    ->sum(function ($cartItem) {
77	                                        $price = $this->getProductPrice($cartItem);
78	                                        return $price * $cartItem['quantity'];
79	                                    });
80	                                $couponDiscount = floor($totalDiscountablePrice * ($coupon->discount_value / 100));
81	                            } else if (!empty($productsThatWillBeExcludedFromTheDiscount) && $productsThatWillBeExcludedFromTheDiscount != $cartItemProductsAfterRemovingSaleProducts) {
82	                                $nonDiscountableOrderItems = $cartItems->whereIn('product_id', $productsThatWillBeExcludedFromTheDiscount);
83	                                $totalDiscountablePrice = $originalSubtotal - $nonDiscountableOrderItems->sum(function ($cartItem) {
84	                                    $price = $this->getProductPrice($cartItem);
85	                                    return $price * $cartItem['quantity'];
86	                                });
87	                                $couponDiscount = floor($totalDiscountablePrice * ($coupon->discount_value / 100));
88	                            }
89	                        }
90	                    }
91	                }
92	                if ($couponDiscount == 0) {
93	                    $couponError = __('coupon.not_applicable');
94	                }
95	                $allDiscountAmount += $couponDiscount;
96	            }
97	
98	            if ($coupon->is_free_shipping) {
99	                $shippingFees = 0;
100	            }
101	        }
102	
103	        // Apply referral discount if found
104	        if ($user) {
105	            $referralDiscount = $this->calculateReferralDiscount($user, $originalSubtotal);
106	            if (!is_null($referralDiscount)) {
107	                $allDiscountAmount += $referralDiscount;
108	            }
109	        }
110	
111	        // Final calculations
112	        $subTotalAfterAllDiscounts = $originalSubtotal - $allDiscountAmount;
113	        $totalAmount = $subTotalAfterAllDiscounts + $shippingFees + $taxes;
114	        $calculation = [
115	            'subtotal' => $originalSubtotal,
116	            'shipping_fees' => $shippingFees,
117	            'use_wallet' => $useWallet,
118	            'total' => $totalAmount,
119	            'coupon' => $coupon && empty($couponError) ? CouponResource::make($coupon) : null,
120	            'coupon_error' => $couponError,
121	            'discounts' => [
122	                'coupon' => $couponDiscount,
123	                'wallet' => $useWallet ? $walletDiscount : null,
124	                'referral_discount' => $referralDiscount ?? 0,
125	                // 'flash_sale' => $flashSaleDiscount,
126	            ],
127	        ];
128	
129	        return $calculation;
130	        try {
131	        } catch (Exception $e) {
132	            return [
133	                'error' => $e->getMessage(),
134	                'subtotal' => null,
135	                'shipping_fees' => null,
136	                'use_wallet' => null,
137	                'total' => null,
138	                'coupon' => null,
139	                'coupon_error' => null,
140	                'discounts' => null,
141	            ];
142	        }
143	    }
144	
145	    private function getProductPrice($cartItem)
146	    {
147	        $product = Product::find($cartItem['product_id']);
148	        if (!$product) {
149	            return 0;
150	        }
151	
152	        // Check if product has variations and if a specific variation is selected
153	        if (isset($cartItem['product_variation_id']) && $cartItem['product_variation_id']) {
154	            $variation = $product->productVariations()->where('id', $cartItem['product_variation_id'])->first();
155	            if ($variation) {
156	                // return $variation->sale_price ?? $variation->regular_price ?? 0;
157	                return (app(FlashSaleService::class)->price($product, $variation->id) ?? $variation->sale_price) ?? ($variation->regular_price ?? 0);
158	            }
159	        }
160	
161	        // If no variation or variation not found, use product price
162	        // return $product->sale_price ?? $product->price ?? 0;
163	        return (app(FlashSaleService::class)->price($product) ?? $product->sale_price) ?? ($product->price ?? 0);
164	    }
165	
166	    private function getTaxRate()
167	    {
168	        try {
169	            $setting = SettingKV::getAllAsObject();
170	            return isset($setting->tax_rate) ? (float)$setting->tax_rate : null;
171	        } catch (\Exception $e) {
172	            return null;
173	        }
174	    }
175	
176	    protected function calculateTaxes($subtotal)
177	    {
178	        $rate = $this->getTaxRate();
179	        if (is_null($rate)) return null;
180	        return round($subtotal * ($rate / 100), 2);
181	    }
182	
183	    protected function calculateShippingFees($areaId, $districtId = null, $cityId = null)
184	    {
185	        try {
186	            if (!$areaId && !$cityId)
187	                return null;
188	
189	            if ($districtId) {
190	                $districtRate = District::select('rate')->where('id', $districtId)->first();
191	                if ($districtRate && $districtRate->rate > 0) {
192	                    return (float) $districtRate->rate;
193	                }
194	            }
195	
196	            $city = null;
197	            $area = Area::with('City')->find($areaId);
198	            if (!$area) {
199	                $city = City::find($cityId);
200	                if (!$city)
201	                    return null;
202	            }
203	
204	            if (!empty($area->rate) && $area->rate != NULL && $area->rate > 0) {
205	                return (float)$area->rate;
206	            }
207	
208	            if ($city && $city->rate != NULL) {
209	                return (float) $city->rate;
210	            }
211	
212	            if ($area->City && isset($area->City->rate) && $area->City->rate !== null) {
213	                return (float)$area->City->rate;
214	            }
215	
216	            return null;
217	        } catch (\Exception $e) {
218	            return null;
219	        }
220	    }
221	
222	    private function calculateReferralDiscount($user, $price)
223	    {
224	        try {
225	            $hasPreviousOrder = $user->order()->count();
226	            if ($user->role === 'guest' || $hasPreviousOrder > 0 || $user->referred_by === null) {
227	                return null;
228	            }
229	
230	            $reward = Reward::where('type', 'referral_friends')
231	                ->where('is_active', 1)
232	                ->first();
233	
234	            if (!$reward) return null;
235	
236	            if ($reward->discount_type === 'fixed_amount') {
237	                return min((float)$reward->discount_value, $price);
238	            } elseif ($reward->discount_type === 'percentage') {
239	                return (float)($price * $reward->discount_value / 100);
240	            }
241	
242	            return null;
243	        } catch (Exception $e) {
244	            return null;
245	        }
246	    }
247	
248	    private function filterFlashSaleExcludedProducts($flashSale, $cartItems)
249	    {
250	        if (!$flashSale) {
251	            return [];
252	        }
253	
254	        // Get product IDs from cart items
255	        $productIds = $cartItems->pluck('product_id')->toArray();
256	
257	        // If no products to filter, return empty array
258	        if (empty($productIds)) {
259	            return [];
260	        }
261	
262	        // Get products with sale prices
263	        $productsWithSalePrice = Product::whereIn('id', $productIds)
264	            ->whereNotNull('sale_price')
265	            ->pluck('id')
266	            ->toArray();
267	
268	        if ($flashSale->is_excluded) {
269	            // Return only products without sale price
270	            return array_diff($productIds, $productsWithSalePrice);
271	        }
272	
273	        // Return all product IDs
274	        return $productIds;
275	    }
276	
277	    private function filterCouponSaleExcludedProducts($couponData, $cartItems)
278	    {
279	        $flashSale = $this->retrieveFlashSale(now());
280	        $flashSaleProductIds = $this->filterFlashSaleExcludedProducts($flashSale, $cartItems);
281	
282	        // Get product IDs from cart items
283	        $productIds = $cartItems->pluck('product_id')->toArray();
284	
285	        // If no products to filter, return empty array
286	        if (empty($productIds)) {
287	            return [];
288	        }
289	
290	        // Get products with sale prices
291	        $productsWithSalePrice = Product::whereIn('id', $productIds)
292	            ->whereNotNull('sale_price')
293	            ->pluck('id')
294	            ->toArray();
295	
296	        if ($couponData->is_excluded) {
297	            // Return only products without sale price and not in flash sale
298	            $productsWithoutSalePrice = array_diff($productIds, $productsWithSalePrice);
299	            return array_diff($productsWithoutSalePrice, $flashSaleProductIds);
300	        }
301	
302	        // Return all product IDs
303	        return $productIds;
304	    }
305	
306	    private function getProductsWithDiscount($offerType, $cartItemProductIds)
307	    {
308	        $offerTypeProductIds = $offerType->products->pluck('id')->toArray();
309	        $offerTypeCategories = $offerType->shopCategories->pluck('id')->toArray();
310	        $offerTypeCategoriesProducts = Product::whereHas('ShopCategory', function ($query) use ($offerTypeCategories) {
311	            $query->whereIn('shop_categories.id', $offerTypeCategories);
312	        })->pluck('id')->toArray();
313	        $allApplicableProductIds = array_unique(array_merge($offerTypeProductIds, $offerTypeCategoriesProducts));
314	        return array_intersect($cartItemProductIds, $allApplicableProductIds);
315	    }
316	
317	    private function getProductsWithoutDiscount($offerType, $cartItemProductIds)
318	    {
319	        $offerTypeExcludedProductIds = $offerType->excludedProducts->pluck('id')->toArray();
320	        $offerTypeExcludedCategories = $offerType->excludedShopCategories->pluck('id')->toArray();
321	        $offerTypeExcludedCategoriesProducts = Product::whereHas('ShopCategory', function ($query) use ($offerTypeExcludedCategories) {
322	            $query->whereIn('shop_categories.id', $offerTypeExcludedCategories);
323	        })->pluck('id')->toArray();
324	        $excludedProductIds = array_unique(array_merge($offerTypeExcludedProductIds, $offerTypeExcludedCategoriesProducts));
325	        return array_intersect($cartItemProductIds, $excludedProductIds);
326	    }
327	
328	    public function retrieveFlashSale($date)
329	    {
330	        return FlashSale::where('valid_to', '>', $date)
331	            ->where('valid_from', '<', $date)
332	            ->where('is_active', true)
333	            ->first();
334	    }
335	}
336	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/Mobile/CartCalculationTrait.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace App\Http\Traits\Mobile;
4	
5	use Exception;
6	use App\Http\Resources\CouponResource;
7	use App\Models\FlashSale;
8	use App\Models\Product;
9	use App\Models\SettingKV;
10	use App\Models\Area;
11	use App\Models\Branch;
12	use App\Models\District;
13	use App\Models\Reward;
14	use App\Services\FlashSale\FlashSaleService;
15	
16	trait CartCalculationTrait
17	{
18	    public function calculateCartItems($cartItems, array $shippingData)
19	    {
20	        $areaId = $shippingData['area_id'];
21	        $districtId = $shippingData['district_id'];
22	        $branchId = $shippingData['branch_id'];
23	        $distance = $shippingData['distance'];
24	        $coupon = $shippingData['coupon'];
25	        $useWallet = $shippingData['use_wallet'];
26	        $user = $shippingData['user'];
27	        $shippingType = $shippingData['shipping_type'];
28	
29	        try {
30	            if (empty($shippingType)) {
31	                $shippingType = 'delivery';
32	            }
33	
34	            $allDiscountAmount = $subTotalAfterAllDiscounts = $couponDiscount = $flashSaleDiscount = 0;
35	            $cartItems = collect($cartItems);
36	            $pointsItems = $cartItems->filter(fn($item) => $item->purchased_with_points);
37	            $cartItems = $cartItems->reject(fn($item) => $item->purchased_with_points);
38	
39	            $totalPointsNeeded = 0;
40	            if ($pointsItems->isNotEmpty()) {
41	                foreach ($pointsItems as $item) {
42	                    if ($item->productVariation) {
43	                        $totalPointsNeeded += ($item->productVariation->points_value ?? 0) * $item->quantity;
44	                    } else {
45	                        $totalPointsNeeded += ($item->product->points_value ?? 0) * $item->quantity;
46	                    }
47	                }
48	            }
49	
50	            $couponError = '';
51	            $originalSubtotal = $cartItems->sum(function ($cartItem) {
52	                $price = $this->getProductPrice($cartItem);
53	                return $price * $cartItem->quantity;
54	            });
55	
56	            $shippingFees = $shippingType == 'delivery' ? $this->calculateShippingFees($areaId, $districtId, $branchId, $distance) : 0;
57	            $taxes = $this->calculateTaxes($originalSubtotal);
58	            $walletBalance = (float)$user?->wallet;
59	
60	            // Apply Wallet
61	            if ($useWallet) {
62	                if ($walletBalance > $originalSubtotal + $shippingFees) {
63	                    $walletDiscount = $originalSubtotal + $shippingFees;
64	                } else {
65	                    $walletDiscount = min($walletBalance, $originalSubtotal);
66	                }
67	                $calculation['discounts']['wallet'] = $walletDiscount;
68	                $allDiscountAmount += $walletDiscount;
69	            }
70	
71	            // Apply Coupon
72	            if ($coupon) {
73	                if ($coupon->is_discount) {
74	                    $cartItemProductsAfterRemovingSaleProducts = $this->filterCouponSaleExcludedProducts($coupon, $cartItems);
75	
76	                    if ($cartItemProductsAfterRemovingSaleProducts) {
77	                        if (!$coupon->general) { // the case that the coupon is not applied on all products
78	                            $productsThatDiscountWillBeAppliedAt = $this->getProductsWithDiscount($coupon, $cartItemProductsAfterRemovingSaleProducts);
79	
80	                            if ($productsThatDiscountWillBeAppliedAt) {
81	                                if ($coupon->discount_type == 'fixed_cart') {
82	                                    $couponDiscount = $coupon->discount_value;
83	                                } else {
84	                                    $totalDiscountablePrice = $cartItems
85	                                        ->whereIn('product_id', $productsThatDiscountWillBeAppliedAt)
86	                                        ->sum(function ($cartItem) {
87	                                            $price = $this->getProductPrice($cartItem);
88	                                            return $price * $cartItem->quantity;
89	                                        });
90	                                    $couponDiscount = floor($totalDiscountablePrice * ($coupon->discount_value / 100));
91	                                }
92	                            } else {
93	                            }
94	                        } else {
95	                            $productsThatWillBeExcludedFromTheDiscount = $this->getProductsWithoutDiscount($coupon, $cartItemProductsAfterRemovingSaleProducts);
96	                            if ($coupon->discount_type == 'fixed_cart') {
97	                                if (empty($productsThatWillBeExcludedFromTheDiscount) || $productsThatWillBeExcludedFromTheDiscount != $cartItemProductsAfterRemovingSaleProducts) {
98	                                    $couponDiscount = $coupon->discount_value;
99	                                }
100	                            } else {
101	                                if (empty($productsThatWillBeExcludedFromTheDiscount)) {
102	                                    $totalDiscountablePrice = $cartItems
103	                                        ->whereIn('product_id', $cartItemProductsAfterRemovingSaleProducts)
104	                                        ->sum(function ($cartItem) {
105	                                            $price = $this->getProductPrice($cartItem);
106	                                            return $price * $cartItem->quantity;
107	                                        });
108	                                    $couponDiscount = floor($totalDiscountablePrice * ($coupon->discount_value / 100));
109	                                } else if (!empty($productsThatWillBeExcludedFromTheDiscount) && $productsThatWillBeExcludedFromTheDiscount != $cartItemProductsAfterRemovingSaleProducts) {
110	                                    $nonDiscountableOrderItems = $cartItems->whereIn('product_id', $productsThatWillBeExcludedFromTheDiscount);
111	                                    $totalDiscountablePrice = $originalSubtotal - $nonDiscountableOrderItems->sum(function ($cartItem) {
112	                                        $price = $this->getProductPrice($cartItem);
113	                                        return $price * $cartItem->quantity;
114	                                    });
115	                                    $couponDiscount = floor($totalDiscountablePrice * ($coupon->discount_value / 100));
116	                                }
117	                            }
118	                        }
119	                    }
120	                    if ($couponDiscount == 0) {
121	                        $couponError = __('coupon.not_applicable');
122	                    }
123	                    $allDiscountAmount += $couponDiscount;
124	                }
125	
126	                if ($coupon->is_free_shipping) {
127	                    $shippingFees = 0;
128	                }
129	            }
130	
131	            // Apply referral discount if found
132	            $referralDiscount = $this->calculateReferralDiscount($user, $originalSubtotal);
133	            if (!is_null($referralDiscount)) {
134	                $allDiscountAmount += $referralDiscount;
135	            }
136	
137	            // Final calculations
138	            $subTotalAfterAllDiscounts = $originalSubtotal - $allDiscountAmount;
139	            $totalAmount = $subTotalAfterAllDiscounts + $shippingFees + $taxes;
140	            $calculation = [
141	                'subtotal' => $originalSubtotal,
142	                'shipping_fees' => $shippingFees,
143	                'use_wallet' => $useWallet,
144	                'total' => $totalAmount,
145	                'coupon' => $coupon && empty($couponError) ? CouponResource::make($coupon) : null,
146	                'coupon_error' => $couponError,
147	                'discounts' => [
148	                    'coupon' => $couponDiscount,
149	                    'wallet' => $useWallet ? $walletDiscount : null,
150	                    'referral_discount' => $referralDiscount
151	                ],
152	                'total_points' => $totalPointsNeeded
153	            ];
154	
155	            return $calculation;
156	        } catch (Exception $e) {
157	            return [
158	                'error' => $e->getMessage(),
159	                'subtotal' => null,
160	                'shipping_fees' => null,
161	                'use_wallet' => null,
162	                'total' => null,
163	                'coupon' => null,
164	                'coupon_error' => null,
165	                'discounts' => null,
166	                'total_points' => null,
167	            ];
168	        }
169	    }
170	
171	    private function getProductPrice($cartItem)
172	    {
173	        try {
174	            if ($cartItem->productVariation) {
175	                return (app(FlashSaleService::class)->price($cartItem->product, $cartItem->productVariation->id) ?? $cartItem->productVariation->sale_price) ?? ($cartItem->productVariation->regular_price ?? 0);
176	            }
177	            return (app(FlashSaleService::class)->price($cartItem->product) ?? $cartItem->product->sale_price) ?? ($cartItem->product->price ?? 0);
178	        } catch (\Exception $e) {
179	            return 0;
180	        }
181	    }
182	
183	    private function getTaxRate()
184	    {
185	        try {
186	            $setting = SettingKV::getAllAsObject();
187	            return isset($setting->tax_rate) ? (float)$setting->tax_rate : null;
188	        } catch (\Exception $e) {
189	            return null;
190	        }
191	    }
192	
193	    private function calculateTaxes($subtotal)
194	    {
195	        $rate = $this->getTaxRate();
196	        if (is_null($rate)) return null;
197	        return round($subtotal * ($rate / 100), 2);
198	    }
199	
200	    private function calculateShippingFees($areaId, $districtId, $branchId, $distance)
201	    {
202	        try {
203	            if ($branchId && $distance) {
204	                $distance = is_numeric($distance) ? (float)$distance : (float)str_replace(' km', '', strtolower($distance));
205	                $branch = Branch::find($branchId);
206	
207	                if ($branch) {
208	                    $minShippingKm = (float)($branch->min_shipping_km ?? 3);
209	                    $minShippingFee = (float)($branch->min_shipping_fee ?? 30);
210	                    $extraKmFee = (float)($branch->extra_km_fee ?? 10);
211	                    $maxShippingKm = (float)($branch->max_shipping_km ?? 15);
212	
213	                    $billableDistance = min($distance, $maxShippingKm);
214	                    $extraDistance = max(0, $billableDistance - $minShippingKm);
215	
216	                    return $minShippingFee + ($extraKmFee * $extraDistance);
217	                }
218	            }
219	
220	            if ($districtId) {
221	                $district = District::find($districtId);
222	                if (!empty($district->rate) && $district->rate > 0) {
223	                    return (float)$district->rate;
224	                }
225	            };
226	
227	            if (!$areaId) return null;
228	
229	            $area = Area::with('City')->find($areaId);
230	            if (!$area) return null;
231	
232	            if (!empty($area->rate) && $area->rate > 0) {
233	                return (float)$area->rate;
234	            }
235	
236	            if ($area->City && !empty($area->City->rate)) {
237	                return (float)$area->City->rate;
238	            }
239	
240	            return null;
241	        } catch (\Exception $e) {
242	            return null;
243	        }
244	    }
245	
246	    private function calculateReferralDiscount($user, $price)
247	    {
248	        try {
249	            $hasPreviousOrder = $user->order()->count();
250	            if ($user->role === 'guest' || $hasPreviousOrder > 0 || $user->referred_by === null) {
251	                return null;
252	            }
253	
254	            $reward = Reward::where('type', 'referral_friends')
255	                ->where('is_active', 1)
256	                ->first();
257	
258	            if (!$reward) return null;
259	
260	            if ($reward->discount_type === 'fixed_amount') {
261	                return min((float)$reward->discount_value, $price);
262	            } elseif ($reward->discount_type === 'percentage') {
263	                return (float)($price * $reward->discount_value / 100);
264	            }
265	
266	            return null;
267	        } catch (\Exception $e) {
268	            return null;
269	        }
270	    }
271	
272	    private function filterFlashSaleExcludedProducts($flashSale, $cartItems)
273	    {
274	        if (!$flashSale) {
275	            return [];
276	        }
277	        if ($flashSale->is_excluded) {
278	            return $cartItems
279	                ->filter(fn($item) => is_null($item->product->sale_price))
280	                ->pluck('product_id')
281	                ->toArray();
282	        }
283	        return $cartItems
284	            ->pluck('product_id')
285	            ->toArray();
286	    }
287	
288	    private function filterCouponSaleExcludedProducts($couponData, $cartItems)
289	    {
290	        $flashSale = $this->retrieveFlashSale(now());
291	        $flashSaleProductIds = $this->filterFlashSaleExcludedProducts($flashSale, $cartItems);
292	        if ($couponData->is_excluded) {
293	            $cartItemsIDs = $cartItems->filter(function ($item) use ($flashSaleProductIds) {
294	                return is_null($item->product->sale_price) && !in_array($item->product?->id, $flashSaleProductIds);
295	            })->pluck('product_id')->toArray();
296	            return $cartItemsIDs;
297	        }
298	        return $cartItems
299	            ->pluck('product_id')
300	            ->toArray();
301	    }
302	
303	    private function getProductsWithDiscount($offerType, $cartItemProductIds)
304	    {
305	        $offerTypeProductIds = $offerType->products->pluck('id')->toArray();
306	        $offerTypeCategories = $offerType->shopCategories->pluck('id')->toArray();
307	        $offerTypeCategoriesProducts = Product::whereHas('ShopCategory', function ($query) use ($offerTypeCategories) {
308	            $query->whereIn('shop_categories.id', $offerTypeCategories);
309	        })->pluck('id')->toArray();
310	        $allApplicableProductIds = array_unique(array_merge($offerTypeProductIds, $offerTypeCategoriesProducts));
311	        return array_intersect($cartItemProductIds, $allApplicableProductIds);
312	    }
313	
314	    private function getProductsWithoutDiscount($offerType, $cartItemProductIds)
315	    {
316	        $offerTypeExcludedProductIds = $offerType->excludedProducts->pluck('id')->toArray();
317	        $offerTypeExcludedCategories = $offerType->excludedShopCategories->pluck('id')->toArray();
318	        $offerTypeExcludedCategoriesProducts = Product::whereHas('ShopCategory', function ($query) use ($offerTypeExcludedCategories) {
319	            $query->whereIn('shop_categories.id', $offerTypeExcludedCategories);
320	        })->pluck('id')->toArray();
321	        $excludedProductIds = array_unique(array_merge($offerTypeExcludedProductIds, $offerTypeExcludedCategoriesProducts));
322	        return array_intersect($cartItemProductIds, $excludedProductIds);
323	    }
324	
325	    public function retrieveFlashSale($date)
326	    {
327	        return FlashSale::where('valid_to', '>', $date)
328	            ->where('valid_from', '<', $date)
329	            ->where('is_active', true)
330	            ->first();
331	    }
332	}
333	
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Implementation/Mobile/OrderServiceImplementation.php"
}
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Implementation/GetOrderServiceImplementation.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	namespace App\Services\Implementation;
4	
5	use Exception;
6	use Carbon\Carbon;
7	use App\Enums\OrderStatus;
8	use App\Http\Resources\OrdersResource;
9	use App\Http\Resources\SingleOrderResource;
10	use App\Http\Traits\ActivityTrait;
11	use App\Http\Traits\CheckoutTrait;
12	use App\Http\Traits\ParseUserAgentTrait;
13	use App\Services\FlashSale\FlashSaleService;
14	use App\Services\Queries\OrderQueries;
15	use App\Services\Queries\ProductQueries;
16	use App\Services\WhatsApp\WhatsappService;
17	use App\Services\IdHasher;
18	use Illuminate\Support\Facades\Auth;
19	use Illuminate\Support\Facades\DB;
20	use Illuminate\Support\Facades\Log;
21	use Illuminate\Support\Str;
22	use App\Services\CartTotalsService;
23	use App\Services\Emails\CampaignMonitorService;
24	use App\Services\Payment\PaymentContext;
25	use App\Services\Payment\PaymentResponse;
26	use App\Services\Queries\AddressQueries;
27	use App\Services\CountryContext;
28	use App\Services\Queries\BranchQueries;
29	use App\Services\Queries\PaymentMethodQueries;
30	use App\Services\Queries\SettingQueries;
31	use App\Services\Queries\UserQueries;
32	use Illuminate\Support\Facades\View;
33	
34	class GetOrderServiceImplementation
35	{
36	    use ActivityTrait, CheckoutTrait, ParseUserAgentTrait;
37	
38	    public function __construct(
39	        protected CartTotalsService $cartTotalsService,
40	        protected OrderQueries $orderQueries,
41	        protected ProductQueries $productQueries,
42	        protected WhatsappService $whatsappService,
43	        protected SettingQueries $settingQueries,
44	        protected UserQueries $customerQueries,
45	        protected AddressQueries $addressQueries,
46	        protected CountryContext $countryContext,
47	        protected PaymentMethodQueries $paymentMethodQueries,
48	        protected BranchQueries $branchQueries,
49	        protected FlashSaleService $flashSaleService
50	    ) {}
51	
52	    public function getOrders()
53	    {
54	        $user = Auth::user();
55	        $orders = $user->order()->where('status', '!=', OrderStatus::PENDING->value)->get();
56	
57	        return [
58	            'error' => false,
59	            'message' => __('data_retrieved_successfully'),
60	            'data' => OrdersResource::collection($orders)
61	        ];
62	    }
63	
64	    public function getOrderById($id)
65	    {
66	        $orderId = IdHasher::decode($id);
67	        $order = $this->orderQueries->findById($orderId); //getSingleData
68	        if ($order) {
69	            return [
70	                'error' => false,
71	                'message' => __('data_retrieved_successfully'),
72	                'data' => SingleOrderResource::make($order)
73	            ];
74	        }
75	        return [
76	            'error' => true,
77	            'message' => __('order_not_found'),
78	            'data' => []
79	        ];
80	    }
81	
82	    public function getOrderByIdFromMyAccount($id)
83	    {
84	        $user_id = Auth::id();
85	        $order = $this->orderQueries->findById($id);
86	        if (!$order || $order->user_id != $user_id) {
87	            return [
88	                'error' => true,
89	                'message' => __('order_not_found')
90	            ];
91	        }
92	
93	        return [
94	            'error' => false,
95	            'message' => __('data_retrieved_successfully'),
96	            'data' => new SingleOrderResource($order)
97	        ];
98	    }
99	
100	    public function placeOrder($orderData)
101	    {
102	        try {
103	            return DB::transaction(function () use ($orderData) {
104	                $CheckProductsInCart = $this->productsInCart($orderData);
105	                if ($CheckProductsInCart) {
106	                    DB::rollBack();
107	                    return [
108	                        'error' => true,
109	                        'message' => "Some products are not available in the cart.",
110	                        'data' => []
111	                    ];
112	                }
113	                $orderData = $this->parseUserAgent($orderData);
114	
115	                $preparationTime = $this->settingQueries->getFieldByKeyName('preparation_time') ?? 1;
116	                $order_date = match ($orderData['shipping']['date']) {
117	                    'now' => now()->addHours($preparationTime),
118	                    'today' => today(),
119	                    default => Carbon::parse($orderData['shipping']['date'])->startOfDay(),
120	                };
121	                $createOrderData = [
122	                    'notes' => isset($orderData['notes']) ? strip_tags($orderData['notes']) : '',
123	                    'date' => $order_date->format('Y-m-d H:i:s'),
124	                    'source' => $orderData['source'],
125	                    'user_agent' => $orderData['user_agent'],
126	                    'device_info' => $orderData['device_info'],
127	                    'created_at' => now()
128	                ];
129	                $order = $this->orderQueries->create($createOrderData);
130	
131	                // Handle order items
132	                $items = $orderData['items'];
133	                $orderSubAmount = 0;
134	                $orderExtrasFees = 0;
135	                $resolvedItems = [];
136	                foreach ($items as $item) {
137	                    $variation = null;
138	                    $quantity = $item['quantity'];
139	                    $product = $this->productQueries->getProductById($item['product_id']);
140	                    $product_type = $product->type;
141	
142	                    if ($product_type == 'variable') {
143	                        $variation = $this->productQueries->getVariationById($item['variation_id']);
144	                    }
145	
146	                    $flashSaleId = null;
147	                    if ($product_type === 'bundle') {
148	                        $price = $product->sale_price ?? $product->price;
149	                    } else {
150	                        $flashSale = $this->flashSaleService->applicableSale($product, $variation?->id);
151	                        $flashSalePrice = $flashSale ? $this->flashSaleService->price($product, $variation?->id) : null;
152	                        $price = $flashSalePrice ?? (!empty($variation) ? $variation->sale_price ?? $variation->regular_price : $product->sale_price ?? $product->price);
153	                        $flashSaleId = $flashSalePrice !== null ? $flashSale?->id : null;
154	                    }
155	                    $totalAmount = $price * $quantity;
156	                    $orderSubAmount += $totalAmount;
157	                    $createItem = [
158	                        'order_id' => $order->id,
159	                        'product_id' => $product->id,
160	                        'product_variation_id' => $variation->id ?? null,
161	                        'price' => $price,
162	                        'flash_sale_id' => $flashSaleId,
163	                        'quantity' => $quantity,
164	                        'total_amount' => $totalAmount,
165	                    ];
166	                    $createdOrderItem = $this->orderQueries->createOrderItem($order, $createItem);
167	
168	                    $resolvedItemUnitPrice = $price;
169	                    $extras = $item['extras'] ?? null;
170	                    if ($extras) {
171	                        $extraModels = $createdOrderItem->productExtra()->getRelated()->whereIn('id', $extras)->get()->keyBy('id');
172	                        $attachData = [];
173	                        $extrasUnitPrice = 0;
174	                        foreach ($extras as $extraId) {
175	                            $extraPrice = $extraModels[$extraId]->price ?? 0;
176	                            $attachData[$extraId] = [
177	                                'price' => $extraPrice,
178	                                'quantity' => 1,
179	                            ];
180	                            $extrasUnitPrice += $extraPrice;
181	                        }
182	                        $createdOrderItem->productExtra()->attach($attachData);
183	                        $extrasPrice = $extrasUnitPrice * $quantity;
184	                        $orderSubAmount += $extrasPrice;
185	                        $orderExtrasFees += $extrasPrice;
186	                        $createdOrderItem->update([
187	                            'total_amount' => $createdOrderItem->total_amount + $extrasPrice,
188	                            'extras_fees' => $extrasPrice,
189	                        ]);
190	                        $resolvedItemUnitPrice += $extrasUnitPrice;
191	                    }
192	
193	                    $resolvedItems[] = [
194	                        'product_id' => $product->id,
195	                        'unit_price'  => $resolvedItemUnitPrice,
196	                        'quantity'    => $quantity,
197	                    ];
198	
199	                    if ($product_type === 'bundle') {
200	                        $bundleItems = $item['bundle_items'] ?? [];
201	                        foreach ($bundleItems as $bundleItem) {
202	                            $bundleItemQty = (int) ($bundleItem['quantity'] ?? 1);
203	                            for ($i = 0; $i < $bundleItemQty; $i++) {
204	                                $createdOrderItem->bundleProducts()->attach($bundleItem['product_id']);
205	                            }
206	                            $bundleProduct = $this->productQueries->getProductById($bundleItem['product_id']);
207	                            if ($bundleProduct && $bundleProduct->manage_stock) {
208	                                $this->productQueries->decrementStock($bundleProduct, $bundleItemQty * $quantity);
209	                            }
210	                        }
211	                    } elseif ($product_type == 'variable') {
212	                        if ($variation->manage_stock == 1) {
213	                            $this->productQueries->decrementStock($variation, $quantity);
214	                        }
215	                    } else {
216	                        if ($product->manage_stock == 1) {
217	                            $this->productQueries->decrementStock($product, $quantity);
218	                        }
219	                    }
220	                }
221	
222	                // Handle customer data
223	                $personal_info = $orderData['personal_info'];
224	                $customer = $this->customerQueries->findByColumn('email', $personal_info['email']);
225	                if ($customer) {
226	                    $customerId = $customer->id;
227	                    $this->customerQueries->update($customerId, ['phone' => $personal_info['mobile_number']]);
228	                } else {
229	                    $userData = [
230	                        'name' => $personal_info['first_name'],
231	                        'last_name' => $personal_info['last_name'],
232	                        'email' => $personal_info['email'],
233	                        'phone' => $personal_info['mobile_number'],
234	                        'password' => Str::random(10),
235	                        'role' => 'guest',
236	                        'usage' => 'web',
237	                        'is_active' => true,
238	                        'country_id' => $this->countryContext->getId(),
239	                    ];
240	                    $customer = $this->customerQueries->create($userData);
241	                    if (!$customer) {
242	                        DB::rollBack();
243	                        return [
244	                            'error' => true,
245	                            'message' => "guest creation failed for order ID {$order->id}",
246	                            'data' => []
247	                        ];
248	                    }
249	                    $customerId = $customer->id;
250	                }
251	
252	                // Handle shipping information
253	                $shipping = $orderData['shipping'];
254	                $shipping_type = $shipping['type'];
255	                $time_slot = $shipping['time_slot'] ?? null;
256	                $country_id = $this->addressQueries->findFirstCountry()->id;
257	                $deliveryAddress = null;
258	                $branch_id = null;
259	
260	                if ($shipping_type == 'delivery') {
261	                    if (isset($shipping['address_id'])) {
262	                        $deliveryAddress = $this->addressQueries->findById($shipping['address_id']);
263	                    } else {
264	                        $attributes = ['user_id' => $customerId];
265	                        $values = [
266	                            'country_id' => $country_id,
267	                            'city_id' => $shipping['address_info']['city_id'],
268	                            'area_id' => $shipping['address_info']['area_id'] ?? null,
269	                            'district_id' => $shipping['address_info']['district_id'] ?? null,
270	                            'name' => $shipping['address_info']['name'],
271	                            'street' => $shipping['address_info']['street'],
272	                            'building_type' => $shipping['address_info']['building_type'] ?? '',
273	                            'building_number' => $shipping['address_info']['building_number'] ?? '',
274	                            'floor' => $shipping['address_info']['floor'] ?? '',
275	                            'apartment_number' => $shipping['address_info']['apartment_number'] ?? '',
276	                        ];
277	                        $deliveryAddress = $this->addressQueries->updateOrCreateUserAddress($customer, $attributes, $values);
278	                    }
279	
280	                    $isHavingBranches = $this->branchQueries->isSystemHasActiveBranches();
281	                    if ($isHavingBranches) {
282	                        $branch = $deliveryAddress->District?->branch;
283	                        if (!$branch) {
284	                            $areaBranches = $deliveryAddress->Area->branches;
285	                            $branch = $areaBranches->where('is_main', 1)->first() ?? $areaBranches->first();
286	                        }
287	                        $branch_id = $branch?->id;
288	                    }
289	                } else {
290	                    $createdAddress = [
291	                        'is_default' => 0,
292	                        'user_id' => $customerId,
293	                        'country_id' => $country_id,
294	                        'city_id' => $shipping['pickup_from_store']['city_id'],
295	                        'area_id' => $shipping['pickup_from_store']['area_id'],
296	                        'district_id' => $shipping['pickup_from_store']['district_id'] ?? null,
297	                    ];
298	                    $deliveryAddress = $this->addressQueries->create($createdAddress);
299	                    $branch_id = $shipping['pickup_from_store']['branch_id'] ?? null;
300	                }
301	                $deliveryAddress->delivery_type = $shipping_type;
302	                $this->mirrorAddressData($order, $deliveryAddress);
303	
304	                // Handle payment process
305	                $payment = $orderData['payment'];
306	                $paymentMethodCode = $payment['method'];
307	                if ($paymentMethodCode === 'cc') {
308	                    Log::channel('mpgs')->info("Checkout request For Order # {$order->id}", $orderData);
309	                }
310	                $paymentMethod = $this->paymentMethodQueries->findByColumn('code', $paymentMethodCode);
311	                $useWallet = $payment['wallet_discount'];
312	
313	                // Load and validate coupon when provided
314	                $couponCode = $orderData['coupon']['code'] ?? '';
315	                $coupon = null;
316	                if (!empty($couponCode)) {
317	                    $couponResult = $this->cartTotalsService->loadCoupon($couponCode, $orderSubAmount, $customer);
318	                    if ($couponResult['error']) {
319	                        DB::rollBack();
320	                        return ['error' => true, 'message' => $couponResult['error_message']];
321	                    }
322	                    $coupon = $couponResult['coupon'];
323	                }
324	
325	                // Calculate totals including wallet; total already reflects wallet reduction
326	                $totalsResponse = $this->cartTotalsService->calculate($resolvedItems, [
327	                    'city_id'        => $deliveryAddress?->city_id,
328	                    'area_id'        => $deliveryAddress?->area_id,
329	                    'district_id'    => $deliveryAddress?->district_id,
330	                    'shipping_type'  => $shipping_type,
331	                    'coupon'         => $coupon,
332	                    'user'           => $customer,
333	                    'use_wallet'     => $useWallet,
334	                    'payment_method' => $paymentMethod,
335	                ]);
336	                if ($totalsResponse['error']) {
337	                    DB::rollBack();
338	                    return [
339	                        'error' => true,
340	                        'message' => $totalsResponse['message'],
341	                        'data' => []
342	                    ];
343	                }
344	                $totals = $totalsResponse['data'];
345	
346	                if (isset($orderData['gift'])) {
347	                    $order = $this->applyIsGift($order, $orderData['gift']);
348	                }
349	
350	                $order->update([
351	                    'number'          => str_pad($order->id, 7, '0', STR_PAD_LEFT),
352	                    'subtotal'        => $totals['subtotal'],
353	                    'user_id'         => $customerId,
354	                    'shipping_fees'   => $totals['shipping_fees'],
355	                    'wallet_discount' => $totals['discounts']['wallet'] ?? 0,
356	                    'applied_discount' => $totals['discounts']['coupon'] ?? 0,
357	                    'taxes'           => $totals['taxes'] ?? 0,
358	                    'total_amount'    => $totals['total'],
359	                    'coupon_id'       => $coupon?->id,
360	                    'delivery_type' => $shipping_type,
361	                    'address_id' => $deliveryAddress?->id,
362	                    'branch_id' => $branch_id ?? null,
363	                    'area_id' => $deliveryAddress?->area_id,
364	                    'district_id' => $deliveryAddress?->district_id,
365	                    'time_slot' => $time_slot,
366	                    'payment_method_id' => $paymentMethod->id,
367	                    'extras_fees' => $orderExtrasFees,
368	                ]);
369	
370	                $paymentContext = new PaymentContext($paymentMethodCode);
371	
372	                $orderUpdateData = ['is_mobile' => false];
373	                if ($paymentMethodCode === 'cc') {
374	                    $orderUpdateData['browser_data'] = $orderData['browser_data'] ?? [];
375	                }
376	                $response = $paymentContext->pay($order, $payment, $orderUpdateData);
377	
378	                // Handle return
379	                $paymentResponse = PaymentResponse::from($response);
380	                if ($paymentResponse->isError()) {
381	                    Log::error('Payment Method Error : ', ['trace' => $paymentResponse->getError()]);
382	                    DB::rollBack();
383	                    return [
384	                        'error' => true,
385	                        'message' => $paymentResponse->getMessage(),
386	                        'data' => []
387	                    ];
388	                }
389	                $responseData = $paymentResponse->toResponseData(new OrdersResource($order));
390	                DB::commit();
391	
392	                $this->activityCreateOrder($order);
393	                return [
394	                    'error' => false,
395	                    'message' => 'order_created_successfully',
396	                    'data' => $responseData
397	                ];
398	            });
399	        } catch (Exception $e) {
400	            Log::error('Order Creation Error: ' . $e->getMessage(), ['trace' => $e->getTraceAsString()]);
401	            DB::rollBack();
402	
403	            $errorMessage = $e->getMessage();
404	            $occurredAt = now();
405	            $stackTrace = $e->getTraceAsString();
406	            $emailHtml = View::make('emails.templates.admins.errors.order-creation-error', compact('errorMessage', 'occurredAt', 'stackTrace'))->render();
407	            (new CampaignMonitorService())->sendEmail([
408	                'emails' => ['nader.mohamed@mitchdesigns.com'],
409	            ], $emailHtml);
410	
411	            return [
412	                'error' => true,
413	                'message' => 'order_creation_failed',
414	                'data' => [],
415	            ];
416	        }
417	    }
418	
419	    public function cancelOrderById($request, $id)
420	    {
421	        try {
422	            $user = Auth::user();
423	            $cancellationReason = strip_tags($request['cancellation_reason']);
424	
425	            $order = $this->orderQueries->findById($id);
426	            if ($order->user->id != $user->id) {
427	                return ['error' => true, 'message' => 'Order not found'];
428	            }
429	
430	            if ($order->status != 'processing') {
431	                return ['error' => true, 'message' => 'order_cannot_be_cancelled'];
432	            }
433	
434	            $paymentMethodCode = $order->paymentMethod->code;
435	            $strategyCode = $paymentMethodCode;
436	            if (isset($request['type'])) {
437	                $strategyCode = $request['type'] === 'wallet_refund' ? 'wallet' : $paymentMethodCode;
438	            }
439	
440	            DB::beginTransaction();
441	
442	            $order->update([
443	                'cancellation_reason' => $cancellationReason,
444	            ]);
445	
446	            $paymentContext = new PaymentContext($strategyCode);
447	            $refundResult = $paymentContext->refund($order);
448	
449	            DB::commit();
450	
451	            $this->activityCustomerCancelledOrder($order);
452	
453	            return [
454	                'error' => false,
455	                'message' => __('order_cancelled_successfully'),
456	                'data' => []
457	            ];
458	        } catch (Exception $e) {
459	            DB::rollBack();
460	            Log::error('Error cancelling order: ' . $e->getMessage());
461	            return [
462	                'error' => true,
463	                'message' => $e->getMessage(),
464	                'data' => []
465	            ];
466	        }
467	    }
468	}
469	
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
251	                $order = $this->applyTaxes($order);
252	                if (isset($orderData['coupon'])) {
253	                    try {
254	                        $order = $this->applyCoupon($order, $orderData['coupon']);
255	                    } catch (Exception $e) {
256	                        DB::rollBack();
257	                        return [
258	                            'error' => true,
259	                            'message' => $e->getMessage(),
260	                        ];
261	                    }
262	                }
263	                if (isset($orderData['gift'])) {
264	                    $order = $this->applyIsGift($order, $orderData['gift']);
265	                }
266	
267	                // 6. Payment Method
268	                $payment = $orderData['payment'];
269	                $paymentMethodCode = $payment['method'];
270	                $paymentMethod = $this->paymentMethodQueries->findByColumn('code', $paymentMethodCode);
271	
272	                $orderUpdateData = [
273	                    'number' => str_pad($order->id, 7, '0', STR_PAD_LEFT),
274	                    'delivery_type' => $shipping_type,
275	                    'address_id' => $deliveryAddress?->id,
276	                    'branch_id' => $branch_id,
277	                    'area_id' => $deliveryAddress?->area_id ?? $area_id,
278	                    'district_id' => $deliveryAddress?->district_id ?? $district_id,
279	                    'taxes' => 0,
280	                    'shipping_fees' => $shipping_fees,
281	                    'time_slot' => isset($shipping['time_slot']) ? $shipping['time_slot'] : null,
282	                    'total_amount' => $order->subtotal + $shipping_fees,
283	                    'payment_method_id' => $paymentMethod->id,
284	                    'is_mobile' => true,
285	                ];
286	
287	                $paymentContext = new PaymentContext($paymentMethodCode);
288	                $response = $paymentContext->pay($order, $payment, $orderUpdateData);
289	
290	                $paymentResponse = PaymentResponse::from($response);
291	                if ($paymentResponse->isError()) {
292	                    Log::error('Payment Method Error : ', ['trace' => $paymentResponse->getError()]);
293	                    DB::rollBack();
294	                    return [
295	                        'error' => true,
296	                        'message' => $paymentResponse->getMessage(),
297	                        'data' => []
298	                    ];
299	                }
300	
301	                // 7. Finalize
302	                $responseData = $paymentResponse->toResponseData(new SingleOrderResource($order));
303	
304	                $this->clearCart(Auth::id());
305	                $this->orderQueries->deleteTempOrder($orderData['uuid']);
306	                $this->activityCreateOrder($order);
307	
308	                return [
309	                    'error' => false,
310	                    'message' => 'order_created_successfully',
311	                    'data' => $responseData
312	                ];
313	            });
314	        } catch (Exception $e) {
315	            Log::error('Order Creation Error: ' . $e->getMessage(), ['trace' => $e->getTraceAsString()]);
316	
317	            return [
318	                'error' => true,
319	                'message' => 'error_creation_order',
320	                'data' => []
321	            ];
322	        }
323	    }
324	
325	    public function createTempOrder($orderData, $jwt_token)
326	    {
327	        $uuid = Str::uuid();
328	        $orderData['uuid'] = $uuid;
329	        $orderData['user_id'] = Auth::id();
330	        $orderData['lang'] = $orderData['lang'] ?? 'en';
331	        $customer = $this->userQueries->findById(Auth::id());
332	
333	        if (isset($orderData['payment']['wallet_used']) && (int) $orderData['payment']['wallet_used'] > 0) {
334	            $orderData['payment']['wallet_discount'] = true;
335	        }
336	        $cartItemsCount = $customer->cartItems()->count();
337	
338	        if ($cartItemsCount === 0) {
339	            return [
340	                'error' => true,
341	                'message' => 'Your cart is empty. Please add items before placing an order.',
342	                'data' => []
343	            ];
344	        }
345	
346	        $orderData['items'] = $customer->cartItems();
347	        $CheckProductsInCart = $this->productsInCart($orderData);
348	        if ($CheckProductsInCart) {
349	            return [
350	                'error' => true,
351	                'message' => 'Some products in the cart are not available.',
352	                'data' => []
353	            ];
354	        }
355	
356	        $cartItemsProductsIDs = $customer->cartItems()->pluck('product_id');
357	        $itemsDoNotAcceptCashPayment = Product::whereIn('id', $cartItemsProductsIDs)->where('dont_accept_cash_payment', 1)->count();
358	        $orderData['doNotAcceptCashPayment'] = $itemsDoNotAcceptCashPayment > 0 ? true : false;
359	
360	        $orderData['acceptWalletPaymentMethod'] = $customer->wallet >= $orderData['payment']['total_amount'];
361	        if ($orderData['acceptWalletPaymentMethod']) {
362	            $orderData['wallet_balance'] = $customer->wallet;
363	        }
364	
365	        $this->orderQueries->createTempOrder([
366	            'token' => $uuid,
367	            'data' => json_encode($orderData),
368	            'jwt_token' => $jwt_token
369	        ]);
370	
371	        return [
372	            'error' => false,
373	            'message' => 'Temp order created successfully',
374	            'data' => [
375	                'url'   => config('services.frontend.url') . '/payment-webview?lang=' . $orderData['lang'] . '&token=' . $uuid,
376	            ]
377	        ];
378	    }
379	
380	    public function getTempOrder($token)
381	    {
382	        $preview = $this->orderQueries->findCheckoutPreviewByToken($token);
383	        if (!$preview) {
384	            return [
385	                'error' => true,
386	                'message' => 'Temp order not found',
387	                'data' => []
388	            ];
389	        }
390	        $data = json_decode($preview->data, true);
391	
392	        $user = $this->userQueries->findById($data['user_id'], ['cartItems.product.productVariations', 'Address']);
393	        $shipping_type = $data['shipping']['type'];
394	        $address = null;
395	        if ($shipping_type == 'delivery') {
396	            if (isset($data['shipping']['address_id'])) {
397	                $address = $user->Address->where('id', $data['shipping']['address_id'])->first();
398	                if ($address) {
399	                    $address->load(['city', 'area']);
400	                }
401	            } else {
402	                if (isset($data['shipping']['address_info'])) {
403	                    $addressInfo = $data['shipping']['address_info'];
404	                    $address = new Address($addressInfo);
405	                    $address->city_id = $addressInfo['city_id'] ?? null;
406	                    $address->area_id = $addressInfo['area_id'] ?? null;
407	                    $address->district_id = $addressInfo['district_id'] ?? null;
408	                }
409	            }
410	        }
411	        $branch = $shipping_type == 'local_pickup' ? $this->branchQueries->findById($data['shipping']['branch_id'], ['areas']) : null;
412	        $payment = $data['payment'];
413	        $cartItems = $user->cartItems;
414	        $jwtToken = $preview->jwt_token;
415	        $ccPaymentMethod = $this->paymentMethodQueries->findByColumn('code', 'cc');
416	        $codPaymentMethod = $this->paymentMethodQueries->findByColumn('code', 'cod');
417	        $networkPaymentMethod = $this->paymentMethodQueries->findByColumn('code', 'network');
418	        $walletPaymentMethod = $this->paymentMethodQueries->findByColumn('code', 'wallet');
419	
420	        $viewName = $this->resolveCheckoutView();
421	
422	        return view($viewName, compact('data', 'user', 'address', 'branch', 'cartItems', 'payment', 'jwtToken', 'ccPaymentMethod', 'codPaymentMethod', 'networkPaymentMethod', 'walletPaymentMethod'));
423	    }
424	
425	    private function resolveCheckoutView(): string
426	    {
427	        $defaultView = 'mobile.order.checkout';
428	        return ModuleResolver::resolveView($defaultView) ?? $defaultView;
429	    }
430	
431	    public function getCheckoutSections(string $token): array
432	    {
433	        $preview = $this->orderQueries->findCheckoutPreviewByToken($token);
434	        if (!$preview) {
435	            return [
436	                'error' => true,
437	                'message' => 'Checkout session not found',
438	                'data' => []
439	            ];
440	        }
441	
442	        $data = json_decode((string) $preview->data, true);
443	        // if ($data['user_id'] !== Auth::id()) {
444	        //     return [
445	        //         'error' => true,
446	        //         'message' => 'Unauthorized',
447	        //         'data' => []
448	        //     ];
449	        // }
450	
451	        $country = app(CountryContext::class)->get();
452	        $currency    = $this->settingsQueries->getFieldByKeyName('default_currency');
453	        $lang        = $data['lang'] ?? 'en';
454	        $payment     = $data['payment'];
455	        $payment['currency'] = $currency;
456	        $hasGift     = isset($data['gift']);
457	        $noCash      = (bool) ($data['doNotAcceptCashPayment'] ?? false);
458	        $acceptWallet = (bool) ($data['acceptWalletPaymentMethod'] ?? false);
459	
460	        // --- Payment methods from DB ---
461	        $paymentConditions = ['status' => 'active'];
462	        if ($noCash) {
463	            $paymentConditions['exclude']['code'][] = 'cod';
464	        }
465	        if (!$acceptWallet) {
466	            $paymentConditions['exclude']['code'][] = 'wallet';
467	        }
468	        $paymentConditions['in'] = [
469	            'code' => match (strtolower($country->code)) {
470	                'eg'  => ['cc', 'cod', 'wallet'],
471	                'uae' => ['network_international', 'cod', 'wallet']
472	            },
473	        ];
474	        $paymentMethods = $this->paymentMethodQueries->getAllWithCond($paymentConditions);
475	
476	        // --- Delivery section ---
477	        $shippingType    = $data['shipping']['type'];
478	        $deliverySection = [
479	            'type'    => $shippingType,
480	            'address' => null,
481	            'branch'  => null,
482	            'date'    => $data['shipping']['date'],
483	        ];
484	        if ($shippingType === 'delivery') {
485	            $address = null;
486	            $user    = $this->userQueries->findById($data['user_id'], ['Address']);
487	            if (isset($data['shipping']['address_id'])) {
488	                $address = $user->Address()->where('id', $data['shipping']['address_id'])->first();
489	            } elseif (isset($data['shipping']['address_info'])) {
490	                $address = new Address($data['shipping']['address_info']);
491	            }
492	            if (isset($address->branch_id) && $address->branch_id !== null) {
493	                $branch = $this->branchQueries->findById($address->branch_id);
494	            }
495	            $area = $branch->areas()->first() ?? $address->Area;
496	            $deliverySection['address'] = [
497	                'label'        => $address->name,
498	                'street'       => $address->street,
499	                'area'         => $area?->name ?? '',
500	                'city'         => $area?->City->name ?? $address->City->name,
501	                'full_address' => implode(', ', array_filter([$address->street, $area?->name ?? '', ($area?->City->name ?? $address->City->name)])),
502	            ];
503	        } else {
504	            $branchId = $data['shipping']['branch_id'];
505	            $branch = $this->branchQueries->findById($branchId);
506	            $deliverySection['branch'] = [
507	                'name' => $branch->name,
508	            ];
509	        }
510	
511	        // --- Gift section ---
512	        $giftSection = null;
513	        if ($hasGift) {
514	            $giftSection = [
515	                'recipient_name'  => $data['gift']['gift_recipient_name'],
516	                'recipient_phone' => $data['gift']['gift_recipient_phone']['country_code'] . $data['gift']['gift_recipient_phone']['number'],
517	            ];
518	        }
519	
520	        return [
521	            'error'   => false,
522	            'message' => 'Checkout sections fetched successfully',
523	            'data'    => [
524	                'lang'            => $lang,
525	                'jwtToken'        => $preview->jwt_token,
526	                'uuid'            => $data['uuid'],
527	                'payment_methods' => PaymentMethodResource::collection($paymentMethods),
528	                'delivery'        => $deliverySection,
529	                'gift'            => $giftSection,
530	                'payment_summary' => $payment,
531	            ],
532	        ];
533	    }
534	
535	    public function getOrderById($id)
536	    {
537	        $order = $this->orderQueries->findById($id);
538	        if ($order && $order->user_id == Auth::id()) {
539	            return [
540	                'error' => false,
541	                'message' => 'Order fetched successfully',
542	                'data' => $order
543	            ];
544	        }
545	        return [
546	            'error' => true,
547	            'message' => 'Order Not Found',
548	            'data' => []
549	        ];
550	    }
551	
552	    public function getFailedCcOrderById($id)
553	    {
554	        $order = $this->orderQueries->findById($id, ['orderItems', 'orderItems.productExtra']); //getSingleData
555	        $orderData = $order;
556	        if ($order && $order->status == 'pending') {
557	            if ($order && $order->user_id == Auth::user()->id) {
558	                $items = $order->orderItems;
559	                foreach ($items as $item) {
560	                    $cartItemData = [
561	                        'product_id' => $item->product_id,
562	                        'product_variation_id' => $item->product_variation_id,
563	                        'quantity' => $item->quantity,
564	                        'extras' => $item->productExtra->pluck('id')->toArray(),
565	                        'is_mobile' => 1,
566	                    ];
567	                    $data = $this->cartItemServiceImplementationMobile->addToCart($cartItemData);
568	                    if ($data['error']) {
569	                        return [
570	                            'error' => true,
571	                            'message' => 'Some items could not added to cart',
572	                            'data' => []
573	                        ];
574	                    }
575	                }
576	                $order->delete(); // delete the not needed order
577	                return [
578	                    'error' => false,
579	                    'message' => 'Cart recreated successfully and order details returned successfully',
580	                    'data' => $orderData
581	                ];
582	            }
583	            return [
584	                'error' => true,
585	                'message' => 'Order not found',
586	                'data' => []
587	            ];
588	        }
589	        return [
590	            'error' => true,
591	            'message' => 'This order has no retry attempts',
592	            'data' => []
593	        ];
594	    }
595	
596	    public function getLatestCompletedOrder()
597	    {
598	        $user = Auth::user();
599	
600	        $lastOrder = $user->order
601	            ->where('status', 'completed')
602	            ->where('is_showed_for_mobile_bottom_sheet', false)
603	            ->sortByDesc('created_at')
604	            ->first();
605	
606	        if (!$lastOrder) {
607	            return [
608	                'error' => false,
609	                'message' => __('no_orders_found'),
610	                'data' => null,
611	            ];
612	        }
613	
614	        $lastOrder->update(['is_showed_for_mobile_bottom_sheet' => true]);
615	        $allOrders = $user->order;
616	        foreach ($allOrders as $order) {
617	            $order->update(['is_showed_for_mobile_bottom_sheet' => true]);
618	        }
619	        return [
620	            'error' => false,
621	            'data' => [
622	                'order_id' => $lastOrder->id,
623	                'order_number' => $lastOrder->number,
624	                'rewarded_points' => $lastOrder->gained_points,
625	            ],
626	            'message' => __('data_retrieved_successfully'),
627	        ];
628	    }
629	
630	    public function orderAgain($cartAction, $orderId)
631	    {
632	        try {
633	            $order = $this->orderQueries->findById($orderId);
634	
635	            if (!$order || $order->user_id !== Auth::id()) {
636	                return [
637	                    'error' => true,
638	                    'message' => 'Order not found',
639	                    'data' => []
640	                ];
641	            }
642	
643	            $result = $this->reorderItems($order, $cartAction);
644	
645	            if ($result['success']) {
646	                return [
647	                    'error' => false,
648	                    'message' => 'Items added to cart successfully',
649	                    'data' => $result['items']
650	                ];
651	            }
652	            return [
653	                'error' => true,
654	                'message' => $result['reasons'] ?? 'Failed to add items to cart',
655	                'data' => []
656	            ];
657	        } catch (Exception $e) {
658	            Log::error('Order Again Error: ' . $e->getMessage(), ['trace' => $e->getTraceAsString()]);
659	            return [
660	                'error' => true,
661	                'message' => 'Something went wrong while processing your request.',
662	                'data' => []
663	            ];
664	        }
665	    }
666	
667	    public function reorderItems($order, $cartAction)
668	    {
669	        if ($cartAction['cart_action'] === 'replace') {
670	            $this->cartItemServiceImplementationMobile->clearCart();
671	        }
672	
673	        if ($order->delivery_type == 'delivery' && $order->address_id) {
674	            $address = $this->addressQueries->findById($order->address_id, ['City', 'Area']);
675	            if (!$address) {
676	                return [
677	                    'success' => false,
678	                    'reason' => 'Invalid delivery address'
679	                ];
680	            }
681	        } elseif ($order->branch_id) {
682	            $branch = $this->branchQueries->findById($order->branch_id);
683	            if (!$branch || !$branch->is_active || (isset($branch->is_stock_available) && !$branch->is_stock_available)) {
684	                return [
685	                    'success' => false,
686	                    'reason' => 'Selected branch is not available'
687	                ];
688	            }
689	        }
690	        $orderItems = $order->orderItems()->with(['product', 'productExtra', 'productVariation'])->get();
691	
692	        $results = [
693	            'reasons' => [],
694	            'success' => true,
695	            'items' => []
696	        ];
697	        $addedItems = [];
698	        foreach ($orderItems as $item) {
699	            $reason = $this->verifyProduct($item, $order->branch_id);
700	            if (!$reason) {
701	                $cartItemData = [
702	                    'user_id' => Auth::id(),
703	                    'product_id' => $item->product_id,
704	                    'product_variation_id' => $item->product_variation_id,
705	                    'quantity' => $item->quantity,
706	                ];
707	
708	                $createdCartItem = $this->cartItemServiceImplementationMobile->addToCart($cartItemData);
709	                $result = SingleCartItemResource::make($createdCartItem['data']);
710	                $result['reason'] = null;
711	                $addedItems[] = $result;
712	            } else {
713	                $results['reasons'][] = $reason;
714	            }
715	        }
716	        $results['items'] = $addedItems;
717	        if (!empty($results['reasons'])) {
718	            $results['reasons'] = 'The products ' . implode(',', $results['reasons']) . ' are out of stock for now';
719	        }
720	
721	        if (count($results['items']) === 0) {
722	            $results['success'] = false;
723	            $results['reasons'] = $results['reasons'] ?? 'No items could be added to cart';
724	        }
725	
726	        return $results;
727	    }
728	
729	    public function verifyProduct($item, $branchId)
730	    {
731	        $product = $this->productQueries->getProductById($item->product_id);
732	
733	        if (!$product) {
734	            return 'Product not found or inactive';
735	        }
736	
737	        if (!$product->is_active || $product->status !== 'published') {
738	            return $product->name;
739	        }
740	
741	        if ($item->product_variation_id) {
742	            $variation = $item->productVariation;
743	            if (!$variation) {
744	                return $product->name;
745	            }
746	
747	            $branchProduct = $this->branchProducts->where('product_id', $item->product_id)
748	                ->where('variation_id', $item->product_variation_id)
749	                ->where('branch_id', $branchId)
750	                ->first();
751	
752	            if (!$variation->stock_status || ($branchProduct && !$branchProduct->is_available)) {
753	                return $product->name;
754	            }
755	
756	            if ($variation->manage_stock == 1) {
757	                if ($branchProduct && $branchProduct->is_available == 0) {
758	                    return $product->name;
759	                } elseif ($variation->stock_qtn < $item->quantity) {
760	                    return $product->name;
761	                }
762	            } elseif ($branchProduct && $branchProduct->is_available == 0) {
763	                return $product->name;
764	            }
765	        } else {
766	            $branchProduct = $this->branchProducts->where('product_id', $item->product_id)
767	                ->where('branch_id', $branchId)
768	                ->whereNull('variation_id')
769	                ->first();
770	            if ($product->in_stock != 1) {
771	                return $product->name;
772	            }
773	            if ($product->manage_stock != 1) {
774	                return null;
775	            }
776	            if ($branchProduct && $branchProduct->is_available == 0) {
777	                return $product->name;
778	            } elseif ($product->stock_qtn < $item->quantity) {
779	                return $product->name;
780	            } else {
781	                return $product->name;
782	            }
783	        }
784	
785	        return null;
786	    }
787	
788	    public function reviewOrder($id, $request)
789	    {
790	        $order = $this->orderQueries->findById($id);
791	        if (!$order || $order->user_id != Auth::id()) {
792	            return [
793	                'error' => true,
794	                'message' => 'order_not_found',
795	                'data' => []
796	            ];
797	        }
798	
799	        if ($order->status != 'completed') {
800	            return [
801	                'error' => true,
802	                'message' => 'order_not_complete',
803	                'data' => []
804	            ];
805	        }
806	
807	        $order->orderReview()->updateOrCreate([
808	            'order_id' => $order->id,
809	        ], [
810	            'rating' => $request['rating'],
811	            'review' => $request['review']
812	        ]);
813	
814	        return [
815	            'error' => false,
816	            'message' => 'review_submitted_successfully',
817	            'data' => [$order->orderReview]
818	        ];
819	    }
820	}
821	
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== Order model relations grep 'offer' ===\" && grep -n \"offer\" -i app/Models/Order.php; echo \"=== Order model full function/relations list ===\" && grep -n \"public function\\|belongsTo\\|hasMany\\|belongsToMany\" app/Models/Order.php | head -60"
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== Order model relations grep 'offer' ===
=== Order model full function/relations list ===
40:    public function coupon(): BelongsTo
42:        return $this->belongsTo(Coupon::class);
44:    public function deliveryMan(): BelongsTo
46:        return $this->belongsTo(User::class, 'delivery_user_id');
49:    public function orderItems(): HasMany
51:        return $this->hasMany(ModuleResolver::resolve('Models\\OrderItem') ?? 'App\\Models\\OrderItem');
54:    public function orderNotes(): HasMany
56:        return $this->hasMany(OrderNotes::class);
59:    public function user(): BelongsTo
61:        return $this->belongsTo(User::class);
63:    public function branch(): BelongsTo
65:        return $this->belongsTo(Branch::class);
68:    public function address(): BelongsTo
70:        return $this->belongsTo(Address::class);
73:    public function orderAddress(): HasOne
78:    public function country(): BelongsTo
80:        return $this->belongsTo(Country::class);
83:    public function area(): BelongsTo
85:        return $this->belongsTo(Area::class);
88:    public function district(): BelongsTo
90:        return $this->belongsTo(District::class);
93:    public function city(): BelongsTo
95:        return $this->belongsTo(City::class);
98:    public function paymentMethod(): BelongsTo
100:        return $this->belongsTo(PaymentMethod::class);
103:    public function refunds()
105:        return $this->hasMany(OrderRefund::class);
108:    public function paymentTransaction()
113:    public function orderReview()
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== Product model relations grep offer ===\" && grep -n \"offer\" -i app/Models/Product.php; echo \"=== list relations in Product model ===\"; grep -n \"public function\\|belongsTo\\|hasMany\\|belongsToMany\" app/Models/Product.php | head -60"
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== Product model relations grep offer ===
=== list relations in Product model ===
45:    public function getModelName()
50:    public function ShopCategory()
52:        return $this->belongsToMany(ShopCategory::class, 'shop_category_products', 'product_id', 'shop_category_id');
55:    public function stockNotifications(): HasMany
57:        return $this->hasMany(ProductInStockNotification::class);
60:    public function categories()
62:        return $this->belongsToMany(
70:    public function ProductImage()
72:        return $this->hasMany(ProductImage::class);
75:    public function reviews()
77:        return $this->hasMany(Review::class);
80:    public function attributes()
82:        return $this->belongsToMany(Attribute::class, 'product_attributes');
85:    public function bulkPricing()
87:        return $this->hasMany(BulkPricing::class);
90:    public function productTags(): HasMany
92:        return $this->hasMany(ProductTag::class);
95:    public function attributeValues(): BelongsToMany
97:        return $this->belongsToMany(AttributeValue::class, 'product_attribute_values')
101:    public function ProductAttribute()
103:        return $this->hasMany(ProductAttribute::class);
106:    public function ProductAttributeValue()
108:        return $this->hasMany(ProductAttributeValue::class);
111:    public function productVariations()
113:        return $this->hasMany(ProductVariation::class);
116:    public function ProductReview()
118:        return $this->hasMany(ProductReview::class);
121:    public function orderItem(): HasMany
123:        return $this->hasMany(OrderItem::class);
126:    public function Branch(): BelongsToMany
128:        return $this->belongsToMany(Branch::class, 'branch_products', 'product_id', 'branch_id');
131:    public function BranchProducts(): HasMany
133:        return $this->hasMany(BranchProducts::class);
136:    public function extras(): BelongsToMany
138:        return $this->belongsToMany(ProductExtra::class, 'product_specific_extras', 'product_id', 'product_extra_id');
141:    public function relatedProducts()
143:        return $this->belongsToMany(Product::class, 'related_products', 'product_id', 'related_product_id')
149:    public function wishlists(): HasMany
151:        return $this->hasMany(Wishlist::class);
154:    public function callout()
156:        return $this->belongsTo(Callout::class);
159:    public function bundleProducts(): BelongsToMany
161:        return $this->belongsToMany(self::class, 'bundle_products', 'bundle_id', 'product_id');
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== migrations mentioning applied_discount / applied_offer / offer ===\" && grep -rli \"applied_discount\\|applied_offer\\|offer\" database/migrations 2>/dev/null; echo \"---\"; grep -rn \"applied_discount\\|applied_offer\" database/migrations 2>/dev/null"
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== migrations mentioning applied_discount / applied_offer / offer ===
database/migrations/2025_03_03_133751_add_columns_to_orders_table.php
database/migrations/2025_01_01_230407_add_applied_discount_column_to_orders_table.php
---
database/migrations/2025_03_03_133751_add_columns_to_orders_table.php:15:            $table->string('applied_offer')->nullable();
database/migrations/2025_03_03_133751_add_columns_to_orders_table.php:26:            $table->dropColumn('applied_offer');
database/migrations/2025_01_01_230407_add_applied_discount_column_to_orders_table.php:15:            $table->string('applied_discount')->nullable()->after('total_amount');
database/migrations/2025_01_01_230407_add_applied_discount_column_to_orders_table.php:25:            $table->dropColumn('applied_discount');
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

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rn \"applied_offer\" --include=\"*.php\" /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app 2>/dev/null; echo \"---applied_discount usage---\"; grep -rn \"applied_discount\" --include=\"*.php\" /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app 2>/dev/null"
}
```

<sub>↳ نتيجة أداة:</sub>

```
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php:39:            'applied_offer' => $this->applied_offer,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/OrdersResource.php:29:            'applied_offer' => $this->applied_offer,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php:41:            'applied_offer' => $this->applied_offer != "0" ? (int)$this->applied_offer : null,
---applied_discount usage---
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:149:    private function notGeneralFlashSalePercentDiscount($flashSale, &$applied_discount, $amountBeforeCoupon, $productsWithDiscount, $order)
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:152:        $applied_discount = floor($totalDiscountablePrice * ($flashSale->discount_value / 100));
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:153:        return $amountBeforeCoupon - $applied_discount;
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:156:    public function notGeneralFlashSaleFixedCartDiscount($flashSale, &$applied_discount, $amountBeforeFlashSale)
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:158:        $applied_discount = $flashSale->discount_value;
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:159:        return $amountBeforeFlashSale - $applied_discount;
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:162:    public function generalFlashSaleFixedCartDiscount($flashSale, $orderItemProductIds, $productsWithoutDiscount, &$applied_discount, $amountBeforeFlashSale)
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:165:            $applied_discount = $flashSale->discount_value;
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:166:            return $amountBeforeFlashSale - $applied_discount;
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:171:    public function generalFlashSalePercentDiscount($flashSale, &$applied_discount, $amountBeforeFlashSale, $productsWithoutDiscount, $orderItemProductIds, $order)
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:176:            $applied_discount = floor($totalDiscountablePrice * ($flashSale->discount_value / 100));
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:177:            return $amountBeforeFlashSale - $applied_discount;
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:181:            $applied_discount = floor($totalDiscountablePrice * ($flashSale->discount_value / 100));
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:182:            return $amountBeforeFlashSale - $applied_discount;
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:190:        $applied_discount = $order->applied_discount ?? 0;
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:205:                            'fixed_cart' => $this->notGeneralFlashSaleFixedCartDiscount($flashSale, $applied_discount, $amountBeforeFlashSale),
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:206:                            'percent_discount' => $this->notGeneralFlashSalePercentDiscount($flashSale, $applied_discount, $amountBeforeFlashSale, $productsWithDiscount, $order),
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:214:                        'fixed_cart' => $this->generalFlashSaleFixedCartDiscount($flashSale, $orderItemProductIds, $productsWithoutDiscount, $applied_discount, $amountBeforeFlashSale),
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:215:                        'percent_discount' => $this->generalFlashSalePercentDiscount($flashSale, $applied_discount, $amountBeforeFlashSale, $productsWithoutDiscount, $orderItemProductIds, $order),
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:228:            'applied_discount' => (int) $applied_discount,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:238:        $applied_discount = $order->applied_discount ?? 0;
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:254:                                'fixed_cart' => $this->notGeneralFixedCartDiscount($couponData, $applied_discount, $amountBeforeCoupon),
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:255:                                'percent_discount' => $this->notGeneralPercentDiscount($couponData, $applied_discount, $amountBeforeCoupon, $productsWithDiscount, $order),
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:263:                            'fixed_cart' => $this->generalFixedCartDiscount($couponData, $orderItemProductIds, $productsWithoutDiscount, $applied_discount, $amountBeforeCoupon),
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:264:                            'percent_discount' => $this->generalPercentDiscount($couponData, $applied_discount, $amountBeforeCoupon, $productsWithoutDiscount, $orderItemProductIds, $order),
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:278:                    'applied_discount' => (int) $applied_discount,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:290:                'applied_discount' => (int)$applied_discount,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php:295:            $this->activityAddOrderDiscount($order, $applied_discount);
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/OrderBulkChangeStatusTrait.php:75:                                $subtotal = $order->subtotal - ($order->wallet_discount + $order->applied_discount);
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CompleteOrderTrait.php:18:            $subtotal = $order->subtotal - ($order->wallet_discount + $order->applied_discount);
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php:45:            "applied_discount" => $this->applied_discount,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php:132:                'discount' => $this->applied_discount,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Report/Order/OrdersRevenueReport.php:99:            ->sum('applied_discount');
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Filament/OrderResource/OrderResource.php:133:                                                    <span>-' . number_format($record->applied_discount ?? 0, 2) . ' ' . $currency . '</span>
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Implementation/GetOrderServiceImplementation.php:356:                    'applied_discount' => $totals['discounts']['coupon'] ?? 0,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Export/SelectedOrdersExport.php:95:                    'coupon_discount' => number_format($order->applied_discount ?? 0, 2),
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rn \"'applied_offer'\\s*=>\\|applied_offer =\" --include=\"*.php\" /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database 2>/dev/null; echo \"---fillable Order---\"; grep -n \"fillable\\|applied_offer\\|applied_discount\" /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Models/Order.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/SingleOrderResource.php:39:            'applied_offer' => $this->applied_offer,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/OrdersResource.php:29:            'applied_offer' => $this->applied_offer,
/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Resources/Mobile/SingleOrderResource.php:41:            'applied_offer' => $this->applied_offer != "0" ? (int)$this->applied_offer : null,
---fillable Order---
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "echo \"=== all offer-related migrations search broader ===\" && find /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations -iname \"*offer*\"; echo \"=== check for offer_purchase_product etc pivot tables ===\" && grep -rl \"offer_purchase\\|offer_reward\\|order_offer\" /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/database/migrations 2>/dev/null"
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== all offer-related migrations search broader ===
=== check for offer_purchase_product etc pivot tables ===
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -n \"guarded\\|fillable\" /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Models/Order.php; echo \"---\"; grep -n \"guarded\\|fillable\" /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Models/Product.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
21:    protected $guarded = [];
---
17:    protected $guarded = [];
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CheckoutTrait.php",
  "limit": 100
}
```

<sub>↳ نتيجة أداة:</sub>

```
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
13	use Exception;
14	
15	trait CheckoutTrait
16	{
17	    use ActivityTrait;
18	    public function productsInCart($request)
19	    {
20	        $items = $request['items'] ?? [];
21	        $errors = [];
22	        foreach ($items as $index => $item) {
23	            $product = Product::with('bundleProducts')->find($item['product_id']);
24	
25	            if (!$product) {
26	                $errors[] = "Product not found.";
27	                continue;
28	            }
29	
30	            if (!$product->is_active || $product->status != 'published') {
31	                $errors[] = "Product {$product->name} is no longer available.";
32	            }
33	
34	            if ($product->type === 'bundle') {
35	                $bundleItems = $item['bundle_items'] ?? [];
36	                if (empty($bundleItems)) {
37	                    $errors[] = "Bundle {$product->name} requires you to select {$product->require_quantity} products.";
38	                    continue;
39	                }
40	                $totalSelected = array_sum(array_column($bundleItems, 'quantity'));
41	                if ((int) $totalSelected !== (int) $product->require_quantity) {
42	                    $errors[] = "Bundle {$product->name} requires exactly {$product->require_quantity} products, you selected {$totalSelected}.";
43	                    continue;
44	                }
45	                $allowedProductIds = $product->bundleProducts->pluck('id')->toArray();
46	                foreach ($bundleItems as $bundleItem) {
47	                    if (!in_array($bundleItem['product_id'], $allowedProductIds)) {
48	                        $errors[] = "Product ID {$bundleItem['product_id']} is not part of bundle {$product->name}.";
49	                        continue;
50	                    }
51	                    $selectedProduct = Product::find($bundleItem['product_id']);
52	                    if (!$selectedProduct || !$selectedProduct->in_stock) {
53	                        $errors[] = "A selected product in bundle {$product->name} is out of stock.";
54	                    }
55	                }
56	                continue;
57	            }
58	
59	            // Validate minimum quantity
60	            if ((!is_null($product->enable_min_qty) && ($product->enable_min_qty) != 0) && $item['quantity'] < $product->min_qty) {
61	                $errors[] = "The quantity for product {$product->name} must be at least {$product->min_qty}.";
62	            }
63	
64	            // Validate maximum quantity
65	            if ((!is_null($product->enable_max_qty) && $product->enable_max_qty != 0) && $item['quantity'] > $product->max_qty) {
66	                $errors[] = "The quantity for product {$product->name} must not exceed {$product->max_qty}.";
67	            }
68	
69	            // Validate available stock quantity
70	            $requestedQty = (int) $item['quantity'];
71	            $variationId = $item['variation_id'] ?? null;
72	            if ($product->type === 'variable' && $variationId) {
73	                $variation = $product->productVariations()->find($variationId);
74	                if ($variation && $variation->manage_stock && $variation->stock_qtn < $requestedQty) {
75	                    $errors[] = $variation->stock_qtn > 0
76	                        ? "Only {$variation->stock_qtn} item(s) of {$product->name} are available in stock."
77	                        : "Product {$product->name} is out of stock.";
78	                }
79	            } elseif ($product->manage_stock && $product->stock_qtn < $requestedQty) {
80	                $errors[] = $product->stock_qtn > 0
81	                    ? "Only {$product->stock_qtn} item(s) of {$product->name} are available in stock."
82	                    : "Product {$product->name} is out of stock.";
83	            }
84	        }
85	
86	        return $errors;
87	    }
88	
89	    public function applyIsGift($order, $gift)
90	    {
91	        if ($gift) {
92	            $updateOrder = array(
93	                'is_gift' => true,
94	                'gift_recipient_name' => $gift['gift_recipient_name'],
95	                'gift_recipient_phone' => $gift['gift_recipient_phone']['number'],
96	                'gift_phone_iso_code' => $gift['gift_recipient_phone']['iso_code'],
97	                'gift_phone_country_code' => $gift['gift_recipient_phone']['country_code'],
98	                'gift_recipient_address' => $gift['gift_recipient_address'],
99	            );
100	
```

## 🤖 كلود

I now have enough information to answer all 8 questions. Let me do one final check on Order/Product model `offers()` relation (already searched, confirmed none) and confirm the migrations directory has no offer pivot tables.

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -n \"public function offers\\|function offer(\" /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Models/Order.php /Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Models/Product.php 2>/dev/null; echo \"done - no output means not found\""
}
```

<sub>↳ نتيجة أداة:</sub>

```
done - no output means not found
```

## 🤖 كلود

Here is the current state of the codebase, organized by your 8 questions.

## 1. Does an Offer model / OfferResource / OfferCalculationService currently exist?

**No.** None of these exist anywhere in the current codebase:
- `app/Models` — no `Offer.php`, no `grep -ril "offer"` hits at all.
- `app/Filament/Resources` — no `OfferResource.php`. Only `CouponResource.php` and `FlashSaleResource.php` exist (matches on "offer" were coincidental substring hits inside `CouponResource.php`, `FlashSaleResource.php`, `NotificationTemplateResource.php`, `VoucherResource` pages — not an actual Offer resource).
- `app/Services` — no `OfferCalculationService`. Matches were in `CartTotalsService.php`, `FlashSaleService.php`, `FlashSaleQueries.php`, `FlashSaleServiceImplementation.php` (again coincidental).
- `find -iname "*offer*"` across the repo only turns up: `resources/views/emails/templates/customers/offers` (email template dir, unrelated), `Modules/AbuAuf/app/Console/Commands/ImportOffersCommand.php` (an unrelated module import command), and git ref logs for a `feature/Offers` branch (evidence the old PR branch existed/was deleted, but its code is not merged in).

No offer migrations exist either (see Q8).

## 2. Current `app/Http/Traits/CartCalculationTrait.php` (web)

Path: `/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/CartCalculationTrait.php`

- `calculateCartItems($cartItems, $areaId, $districtId, $coupon, $useWallet = false, $user = null, $shipping_type = 'delivery', $cityId = null, $isFreeShipping = false)` is the main entry point.
- Has **coupon** logic (fixed_cart/percent, general/non-general, sale/flash-sale exclusion filtering via `filterCouponSaleExcludedProducts`), **wallet** discount logic, and a **referral discount** (`calculateReferralDiscount`, via `Reward` model, type `referral_friends`).
- **No coupon** — I mean no offer/BOGO/sign-up logic at all; only coupon + wallet + referral + flash sale (flash sale is applied at the product-price level via `FlashSaleService`, not as a cart-level discount).
- Subtotal: `$originalSubtotal = $cartItems->sum(price * quantity)` using `getProductPrice()`, which pulls price via `FlashSaleService::price()` falling back to `sale_price` then `price`.
- Total: `$totalAmount = ($originalSubtotal - $allDiscountAmount) + $shippingFees + $taxes`, where `$allDiscountAmount` = wallet + coupon + referral discounts.
- Interesting: private helper methods `getProductsWithDiscount($offerType, ...)` and `getProductsWithoutDiscount($offerType, ...)` (lines 306–326) use a parameter literally named `$offerType`, but they are actually invoked with the **coupon** object — this is leftover/generic naming from when coupons and the old Offers concept may have shared logic, not an active Offer integration.
- There's dead code: `try { } catch` block after the `return $calculation;` (lines 130–142) is unreachable.

## 3. Current `app/Http/Traits/Mobile/CartCalculationTrait.php`

Path: `/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Http/Traits/Mobile/CartCalculationTrait.php`

- Mirrors the web trait closely: `calculateCartItems($cartItems, array $shippingData)`, same coupon/wallet/referral logic, same `getProductsWithDiscount($offerType, ...)` naming pattern used only for coupons.
- Adds mobile-specific concerns: points-based cart items (`purchased_with_points`, `total_points`), and branch/distance-based shipping fee calc (`calculateShippingFees($areaId, $districtId, $branchId, $distance)` with per-km pricing from `Branch` model fields).
- Subtotal/total computed the same way: subtotal = sum(price*qty), total = subtotal − discounts + shipping + taxes.
- No offer/BOGO/sign-up-offer logic present.

## 4. `app/Services/Implementation/Mobile/OrderServiceImplementation.php` — order creation, pricing, `applied_offer`/`applied_discount`

Path: `/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Implementation/Mobile/OrderServiceImplementation.php`

- `placeOrder()` (line 81) builds the order from a previously-created "checkout preview" (temp order), loops over the user's `cartItems`, computes each item's price via `FlashSaleService::applicableSale()`/`price()` with fallback to `sale_price`/`price`, creates order items, decrements stock, computes `orderSubAmount`, then calls `$order->update(['subtotal' => ..., 'shipping_fees' => ..., 'total_amount' => ...])`.
- Applies discounts via traits: `$order = $this->applyTaxes($order);` then, if a coupon was in the checkout data, `$order = $this->applyCoupon($order, $orderData['coupon']);` (from `CheckoutTrait`), then `applyIsGift()`.
- **`applied_offer` and `applied_discount` are never written anywhere in this file** — they are not part of the `createOrderData`/`orderUpdateData` arrays here. The DB columns do exist (see below), but this mobile order-placement flow does not set `applied_offer`, and does not directly set `applied_discount` either (that's set deeper inside `CheckoutTrait::applyCoupon`, not in this file).
- No offer-related code/imports at all in this file (no `Offer` model, no `OfferCalculationService`).

**DB columns confirmed to exist** via migrations:
- `database/migrations/2025_01_01_230407_add_applied_discount_column_to_orders_table.php` — adds `orders.applied_discount` (string, nullable, after `total_amount`).
- `database/migrations/2025_03_03_133751_add_columns_to_orders_table.php` — adds `orders.applied_offer` (string, nullable).

However, `applied_offer` is currently **write-dead**: a full-repo grep for `'applied_offer' =>` (a place that would set it) returns **no results** anywhere in `app/` or `database/`. It's only ever *read* in three API resources:
- `app/Http/Resources/SingleOrderResource.php:39`
- `app/Http/Resources/OrdersResource.php:29`
- `app/Http/Resources/Mobile/SingleOrderResource.php:41` (`$this->applied_offer != "0" ? (int)$this->applied_offer : null`)

So the column and its resource exposure exist as leftover scaffolding from the earlier offers work, but nothing in the current codebase populates it — it will always be `null` today.

`applied_discount`, by contrast, is actively used (coupon and flash-sale discount amount), set in `CheckoutTrait.php` (multiple spots), `GetOrderServiceImplementation.php:356`, and read in `CompleteOrderTrait.php`, `OrderBulkChangeStatusTrait.php`, `OrdersRevenueReport.php`, `SelectedOrdersExport.php`, and the Filament `OrderResource.php`.

## 5. `app/Services/Implementation/GetOrderServiceImplementation.php` — order item creation from cart

Path: `/Users/yossefashraf/Documents/CodexMitchDesigns/Titan/app/Services/Implementation/GetOrderServiceImplementation.php`

- `placeOrder()` (line 100) is the web-order-creation counterpart. Iterates `$orderData['items']`, resolves each product/variation, computes price via `FlashSaleService` (bundle products use `sale_price ?? price` directly, non-bundle products go through `applicableSale()`/`price()`), builds `$createItem` (product_id, variation_id, price, flash_sale_id, quantity, total_amount), persists via `orderQueries->createOrderItem()`, handles extras (attaches `productExtra`, updates item `total_amount`/`extras_fees`), and handles bundle sub-items/stock decrement.
- Builds a `$resolvedItems` array (`product_id`, `unit_price`, `quantity`) that's later passed into `CartTotalsService::calculate()` for totals (coupon/wallet/shipping/tax), separate from the trait-based mobile flow.
- Loads/validates a coupon via `CartTotalsService::loadCoupon()`.
- Line 356: `'applied_discount' => $totals['discounts']['coupon'] ?? 0,` — this is set on `$order->update([...])` alongside `subtotal`, `shipping_fees`, `wallet_discount`, `taxes`, `total_amount`, `coupon_id`, etc. — **no `applied_offer` key is set here either.**
- No Offer model/service is referenced anywhere in this file.

## 6. Order/Product model — `offers()` relation, `offer_id`?

- `app/Models/Order.php`: no `offers()` method, no `offer_id`. Its relations (via `belongsTo`/`hasMany`) are: `coupon()`, `deliveryMan()`, `orderItems()`, `orderNotes()`, `user()`, `branch()`, `address()`, `orderAddress()`, `country()`, `area()`, `district()`, `city()`, `paymentMethod()`, `refunds()`, `paymentTransaction()`, `orderReview()`. `$guarded = []` (mass-assignable). Grep for `offer` across `Order.php` returns nothing.
- `app/Models/Product.php`: no `offers()` method. Relations include `ShopCategory()`, `stockNotifications()`, `categories()`, `ProductImage()`, `reviews()`, `attributes()`, `bulkPricing()`, `productTags()`, `attributeValues()`, `ProductAttribute()`, `ProductAttributeValue()`, `productVariations()`, `ProductReview()`, `orderItem()`, `Branch()`, `BranchProducts()`, `extras()`, `relatedProducts()`, `wishlists()`, `callout()`, `bundleProducts()`. `$guarded = []`. Grep for `offer` returns nothing.

## 7. Existing Coupon / FlashSale systems that offers would need to coexist with

Both are fully implemented, active systems:

**Coupon system:**
- Model: `app/Models/Coupon.php`, `app/Models/ProductCoupon.php`, `app/Models/ShopCategoryCoupon.php`
- Filament: `app/Filament/Resources/CouponResource.php` (+ pages)
- API: `app/Http/Controllers/Apis/CouponController.php`, `app/Http/Resources/CouponResource.php`, `app/Http/Resources/UserCouponResource.php`
- Services: `app/Services/Queries/CouponQueries.php`, `app/Services/Implementation/CouponServiceImplementation.php`
- Migrations: `create_coupons_table`, `create_product_coupons_table`, `create_shop_category_coupons_table`, `create_excluded_product_coupons_table`, `create_excluded_shop_category_coupons_table`, `add_coupons_table` (2025_05_04), `create_coupon_segment_table`, `add_is_user_logged_in_required_coupons_table`, `add_country_id_to_coupons_table`.
- Fields: `discount_type` (`fixed_cart` / percent), `general`/exclusion flags, `is_free_shipping`, `is_discount`, `is_excluded`, product/category targeting, segments, country scoping.
- Integrated into both `CartCalculationTrait` variants and `CheckoutTrait::applyCoupon`.

**FlashSale system:**
- Model: `app/Models/FlashSale.php`
- Filament: `app/Filament/Resources/FlashSaleResource.php` (+ pages)
- API: `app/Http/Controllers/Apis/FlashSaleController.php`, `app/Http/Resources/FlashSaleResource.php`
- Services: `app/Services/FlashSale/FlashSaleService.php`, `app/Services/Queries/FlashSaleQueries.php`, `app/Services/Implementation/FlashSaleServiceImplementation.php`
- Migrations: `create_flash_sales_table`, `create_flash_sale_product_table`, `create_flash_sale_shop_category_table`, `create_flash_sale_excluded_product_table`, `create_flash_sale_excluded_shop_category_table`, `add_country_id_to_flash_sales_table`, `add_flash_sale_id_to_order_items_table`.
- Applied at the product-price level (`FlashSaleService::price()`/`applicableSale()`), used everywhere product price is resolved (both order-placement implementations, both cart-calculation traits), and `order_items.flash_sale_id` tracks which flash sale (if any) priced that line item.
- `CheckoutTrait.php` also contains dedicated flash-sale discount math (`notGeneralFlashSalePercentDiscount`, `generalFlashSaleFixedCartDiscount`, etc.) separate from the coupon discount math in the same file.

Also present: `app/Models/Reward.php` used for referral-friend discounts (type `referral_friends`), and wallet-balance discounts — both stacked alongside coupon/flash-sale in the cart calculation traits.

## 8. Offer-related migrations in `database/migrations`

**None.** `find database/migrations -iname "*offer*"` returns zero results, and a grep for `offer_purchase`, `offer_reward`, `order_offer` pivot table names returns nothing. The only offer-related trace at the DB-schema level is the two dangling columns already covered in Q4 (`orders.applied_offer`, `orders.applied_discount`) — no `offers` table, no `offer_purchase_product`, `offer_purchase_category`, `offer_reward_product`, `offer_reward_category`, or `order_offer` pivot tables exist in this codebase.
