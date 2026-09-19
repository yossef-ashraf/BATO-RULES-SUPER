
app/Services/FlashSale/FlashSaleService.php
     * Validates that a flash sale (general or specific) does not overlap, on
     * the same products/categories, with another active flash sale.
     */
    public function validateConflicts(array $data, ?int $excludeId = null, bool $activeOnly = false): array
@john0132
john0132
18 hours ago
The 2 internal functions work almost identical , I believe it should be written as a single function

@yossef-ashraf-MD	Reply...
app/Services/FlashSale/FlashSaleService.php
        $errors = [];
        $validFrom = $data['valid_from'];
        $validTo = $data['valid_to'];
        $ourSet = $this->expandToProductIds($data['products'] ?? [], $data['shopCategories'] ?? []);
@john0132
john0132
18 hours ago
the naming for our set and expandToProductIds is confusing , I dont understand the intention of the code

@yossef-ashraf-MD	Reply...
app/Services/FlashSale/FlashSaleService.php
{
    protected bool $loaded = false;

    protected Collection $salesArr;
@john0132
john0132
18 hours ago
Should be renamed to a variable that means Active Flash sales

@yossef-ashraf-MD	Reply...
app/Services/FlashSale/FlashSaleService.php
        return $this->flashSaleQueries->productNames(array_keys($productIdSet));
    }

    protected function appliesTo(FlashSale $sale, $product, $variationId = null): bool
@john0132
john0132
18 hours ago
this function is only called once , why is it in a separate function

@yossef-ashraf-MD	Reply...
app/Services/FlashSale/FlashSaleService.php

    public function __construct(protected FlashSaleQueries $flashSaleQueries) {}

    public function price($product, $variationId = null): ?float
@john0132
john0132
17 hours ago
long chains of functions make debugging difficult

if I want to debug the flashsale pricing for AllProduct resource i will have to go to

function Price that calls function applicableSale that calls function appliesTo that calls function hasOwnSalePrice that calls function resolveVariation
