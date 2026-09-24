<?php

namespace App\Jobs;

use App\Models\Amenity;
use App\Models\City;
use App\Models\Country;
use App\Models\Language;
use App\Models\Property;
use App\Models\PropertyTranslation;
use App\Models\State;
use App\Models\User;
use Filament\Notifications\Notification;
use App\Services\Hostaway\HostawayService;
use App\Services\Hostaway\Listings\GetCancellationPoliciesService;
use Exception;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class SyncPropertyDataJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;
    public $tries = 3;
    public $backoff = [60, 300, 900];
    public $timeout = 600;
    public $failOnTimeout = true;
    protected int $startPage;
    protected int $limit;
    protected ?int $notifyUserId;
    protected array $bedTypesMap = [];
    protected array $propertyTypesMap = [];
    protected array $languagesArr = [];
    protected array $countriesArr = [];
    protected array $statesArr = [];
    protected array $citiesArr = [];
    protected array $existingSlugsArr = [];

    public function __construct(int $startPage = 1, int $limit = 50, ?int $notifyUserId = null)
    {
        $this->startPage = $startPage;
        $this->limit = $limit;
        $this->notifyUserId = $notifyUserId;
    }

    public function handle(HostawayService $hostawayService)
    {

        $jobId = ($this->job && method_exists($this->job, 'getJobId'))
            ? ($this->job->getJobId() ?? uniqid('sync_', true))
            : uniqid('sync_', true);

        $bedTypesResponse = $hostawayService->run(['action' => 'get_bed_types']);
        if (($bedTypesResponse['success'] ?? false) && isset($bedTypesResponse['data']['result'])) {
            $this->bedTypesMap = array_column($bedTypesResponse['data']['result'], 'name', 'id');
        }

        $propertyTypesResponse = $hostawayService->run(['action' => 'get_property_types']);
        if (($propertyTypesResponse['success'] ?? false) && isset($propertyTypesResponse['data'])) {
            $this->propertyTypesMap = collect($propertyTypesResponse['data'])->pluck('name', 'id')->toArray();
        }

        $this->existingSlugsArr = Property::pluck('slug', 'hostaway_property_id')->toArray();

        $this->languagesArr = Language::all()->keyBy('code')->toArray();

        $this->countriesArr = Country::all()->keyBy('name')->toArray();

        $this->statesArr = State::all()->groupBy('country_id')->map(function ($states) {
            return $states->keyBy('name')->toArray();
        })->toArray();

        $this->citiesArr = City::all()->groupBy('state_id')->map(function ($cities) {
            return $cities->keyBy('name')->toArray();
        })->toArray();

        try {
            if (!$hostawayService->isConfigured()) {
                throw new Exception('Hostaway API credentials not configured');
            }

            $syncedCount = 0;
            $updatedCount = 0;
            $createdCount = 0;
            $errorCount = 0;
            $currentPage = $this->startPage;
            $maxPagesPerRun = 10;
            $pagesProcessed = 0;
            $lastPage = null;
            $hasMorePages = false;

            while ($pagesProcessed < $maxPagesPerRun) {
                try {
                    $params = [
                        'action' => 'get_listings',
                        'page' => $currentPage,
                        'limit' => $this->limit,
                        'includeResources' => 1,
                    ];
                    $result = $hostawayService->run($params);

                    if (!$result['success']) {
                        throw new Exception('Failed to fetch listings: ' . ($result['error'] ?? 'Unknown error'));
                    }
                    $listings = $result['data'];
                    $meta = $result['meta'];

                    if (empty($listings)) {
                        Log::info('No listings found for page', [
                            'job_id' => $jobId,
                            'page' => $currentPage,
                        ]);
                        break;
                    }

                    foreach ($listings as $listing) {
                        try {
                            DB::transaction(function () use ($listing, &$syncedCount, &$updatedCount, &$createdCount) {
                                $propertyData = $this->transformListingData($listing);

                                $languageCode = $listing['language'] ?? 'en';

                                if (!isset($this->languagesArr[$languageCode])) {
                                    $language = Language::firstOrCreate(
                                        ['code' => $languageCode],
                                        [
                                            'name' => ucfirst($languageCode),
                                            'native_name' => ucfirst($languageCode),
                                            'is_active' => true,
                                            'is_default' => $languageCode === 'en',
                                            'sort_order' => $languageCode === 'en' ? 0 : 1,
                                        ]
                                    );
                                    $this->languagesArr[$languageCode] = $language;
                                } else {
                                    $language = is_array($this->languagesArr[$languageCode])
                                        ? (object) $this->languagesArr[$languageCode]
                                        : $this->languagesArr[$languageCode];
                                }

                                $countryId = null;
                                $stateId = null;
                                $cityId = null;

                                if (!empty($propertyData['country'])) {
                                    if (!isset($this->countriesArr[$propertyData['country']])) {
                                        $country = Country::firstOrCreate(
                                            ['name' => $propertyData['country']],
                                            ['code' => null]
                                        );
                                        $this->countriesArr[$propertyData['country']] = $country;
                                    } else {
                                        $country = is_array($this->countriesArr[$propertyData['country']])
                                            ? (object) $this->countriesArr[$propertyData['country']]
                                            : $this->countriesArr[$propertyData['country']];
                                    }
                                    $countryId = $country->id;

                                    if (!empty($propertyData['state'])) {
                                        if (!isset($this->statesArr[$countryId][$propertyData['state']])) {
                                            $state = State::firstOrCreate(
                                                [
                                                    'name' => $propertyData['state'],
                                                    'country_id' => $countryId,
                                                ]
                                            );
                                            if (!isset($this->statesArr[$countryId])) {
                                                $this->statesArr[$countryId] = [];
                                            }
                                            $this->statesArr[$countryId][$propertyData['state']] = $state;
                                        } else {
                                            $state = is_array($this->statesArr[$countryId][$propertyData['state']])
                                                ? (object) $this->statesArr[$countryId][$propertyData['state']]
                                                : $this->statesArr[$countryId][$propertyData['state']];
                                        }
                                        $stateId = $state->id;

                                        if (!empty($propertyData['city'])) {
                                            if (!isset($this->citiesArr[$stateId][$propertyData['city']])) {
                                                $city = City::firstOrCreate(
                                                    [
                                                        'name' => $propertyData['city'],
                                                        'state_id' => $stateId,
                                                    ]
                                                );
                                                if (!isset($this->citiesArr[$stateId])) {
                                                    $this->citiesArr[$stateId] = [];
                                                }
                                                $this->citiesArr[$stateId][$propertyData['city']] = $city;
                                            } else {
                                                $city = is_array($this->citiesArr[$stateId][$propertyData['city']])
                                                    ? (object) $this->citiesArr[$stateId][$propertyData['city']]
                                                    : $this->citiesArr[$stateId][$propertyData['city']];
                                            }
                                            $cityId = $city->id;
                                        }
                                    }
                                }

                                $nonTranslatableData = [
                                    'hostaway_property_id' => $propertyData['hostaway_property_id'],
                                    'is_active' => true,
                                    'internalListingName' => $propertyData['internalListingName'],
                                    'slug' => $propertyData['slug'],
                                    'city_id' => $cityId,
                                    'state_id' => $stateId,
                                    'country_id' => $countryId,
                                    'property_type' => $propertyData['property_type'],
                                    'property_type_name' => $propertyData['property_type_name'],
                                    'bedrooms' => $propertyData['bedrooms'],
                                    'bathrooms' => $propertyData['bathrooms'],
                                    'beds_number' => $propertyData['beds_number'],
                                    'guest_bathrooms_number' => $propertyData['guest_bathrooms_number'],
                                    'max_guests' => $propertyData['max_guests'],
                                    'guests_included' => $propertyData['guests_included'],
                                    'images' => $propertyData['images'],
                                    'base_price' => $propertyData['base_price'],
                                    'cleaning_fee' => $propertyData['cleaning_fee'],
                                    'checkin_fee' => $propertyData['checkin_fee'],
                                    'price_for_extra_person' => $propertyData['price_for_extra_person'],
                                    'refundable_damage_deposit' => $propertyData['refundable_damage_deposit'],
                                    'weekly_discount' => $propertyData['weekly_discount'],
                                    'monthly_discount' => $propertyData['monthly_discount'],
                                    'property_rent_tax' => $propertyData['property_rent_tax'],
                                    'guest_per_person_per_night_tax' => $propertyData['guest_per_person_per_night_tax'],
                                    'guest_stay_tax' => $propertyData['guest_stay_tax'],
                                    'guest_nightly_tax' => $propertyData['guest_nightly_tax'],
                                    'currency' => $propertyData['currency'],
                                    'bed_types' => $propertyData['bed_types'],
                                    'tags' => $propertyData['tags'],
                                    'time_zone' => $propertyData['time_zone'],
                                    'wifi_username' => $propertyData['wifi_username'],
                                    'wifi_password' => $propertyData['wifi_password'],
                                    'lat' => $propertyData['lat'],
                                    'lng' => $propertyData['lng'],
                                    'street' => $propertyData['street'],
                                    'public_address' => $propertyData['public_address'],
                                    'zipcode' => $propertyData['zipcode'],
                                    'square_meters' => $propertyData['square_meters'],
                                    'room_type' => $propertyData['room_type'],
                                    'bathroom_type' => $propertyData['bathroom_type'],
                                    'check_in_time_start' => $propertyData['check_in_time_start'],
                                    'check_in_time_end' => $propertyData['check_in_time_end'],
                                    'check_out_time' => $propertyData['check_out_time'],
                                    'cancellation_policy' => $propertyData['cancellation_policy'],
                                    'cancellation_policy_id' => $propertyData['cancellation_policy_id'],
                                    'house_rules' => $propertyData['house_rules'],
                                    'min_nights' => $propertyData['min_nights'],
                                    'max_nights' => $propertyData['max_nights'],
                                    'instant_bookable' => $propertyData['instant_bookable'],
                                    'allow_same_day_booking' => $propertyData['allow_same_day_booking'],
                                    'same_day_booking_lead_time' => $propertyData['same_day_booking_lead_time'],
                                    'avg_rating' => $propertyData['avg_rating'],
                                    'rate_count' => $propertyData['rate_count'],
                                    'airbnb_summary' => $propertyData['airbnb_summary'],
                                    'airbnb_space' => $propertyData['airbnb_space'],
                                    'airbnb_access' => $propertyData['airbnb_access'],
                                    'airbnb_interaction' => $propertyData['airbnb_interaction'],
                                    'airbnb_neighborhood_overview' => $propertyData['airbnb_neighborhood_overview'],
                                    'airbnb_transit' => $propertyData['airbnb_transit'],
                                    'airbnb_notes' => $propertyData['airbnb_notes'],
                                    'insurance_eligibility_status' => $propertyData['insurance_eligibility_status'],
                                    'special_status' => $propertyData['special_status'],
                                    'airbnb_listing_url' => $propertyData['airbnb_listing_url'],
                                ];

                                $translatableData = [
                                    'name' => $propertyData['name'],
                                    'description' => $propertyData['description'],
                                    'address' => $propertyData['address'],
                                ];

                                $property = Property::updateOrCreate(
                                    ['hostaway_property_id' => $propertyData['hostaway_property_id']],
                                    $nonTranslatableData
                                );

                                $wasPropertyCreated = $property->wasRecentlyCreated;
                                PropertyTranslation::updateOrCreate(
                                    [
                                        'property_id' => $property->id,
                                        'language_id' => $language->id,
                                    ],
                                    $translatableData
                                );

                                if ($wasPropertyCreated) {
                                    $createdCount++;
                                } else {
                                    $updatedCount++;
                                }

                                if (!empty($propertyData['amenities_raw'])) {
                                    $this->syncRelationalAmenities($property, $propertyData['amenities_raw']);
                                }

                                $syncedCount++;
                            });
                        } catch (Exception $e) {
                            $errorCount++;
                            Log::error('Failed to sync individual property', [
                                'job_id' => $jobId,
                                'property_id' => $listing['id'] ?? 'unknown',
                                'error' => $e->getMessage(),
                                'trace' => $e->getTraceAsString(),
                            ]);
                        }
                    }

                    $pagesProcessed++;

                    Log::info('Property sync page completed', [
                        'job_id' => $jobId,
                        'page' => $currentPage,
                        'synced' => $syncedCount,
                        'created' => $createdCount,
                        'updated' => $updatedCount,
                        'errors' => $errorCount,
                    ]);


                    $lastPage = $meta['last_page'] ?? 1;
                    if ($currentPage >= $lastPage) {

                        $hasMorePages = false;
                        break;
                    }

                    $currentPage++;
                    $hasMorePages = true;
                } catch (Exception $e) {
                    Log::error('Error processing page in property sync job', [
                        'job_id' => $jobId,
                        'page' => $currentPage,
                        'error' => $e->getMessage(),
                        'trace' => $e->getTraceAsString(),
                    ]);

                    throw $e;
                }
            }

            if ($hasMorePages && $lastPage !== null && $currentPage < $lastPage) {
                Log::info('Dispatching next batch of property sync', [
                    'job_id' => $jobId,
                    'next_page' => $currentPage,
                    'last_page' => $lastPage,
                ]);

                self::dispatch($currentPage, $this->limit, $this->notifyUserId)->delay(now()->addSeconds(10));
            }

            if (!$hasMorePages || $currentPage >= $lastPage) {
                $this->updatePropertyActiveStatus($jobId);
                $this->syncCancellationPolicies($jobId);

                $this->notifyUser(
                    Notification::make()
                        ->title('Properties Sync Completed')
                        ->body("Created: {$createdCount}, Updated: {$updatedCount}, Errors: {$errorCount}.")
                        ->success()
                );
            }

            Log::info('Property sync job completed', [
                'job_id' => $jobId,
                'total_synced' => $syncedCount,
                'total_created' => $createdCount,
                'total_updated' => $updatedCount,
                'total_errors' => $errorCount,
                'pages_processed' => $pagesProcessed,
                'start_page' => $this->startPage,
                'last_page_processed' => $currentPage - 1,
            ]);

            return [
                'success' => true,
                'total_synced' => $syncedCount,
                'total_created' => $createdCount,
                'total_updated' => $updatedCount,
                'total_errors' => $errorCount,
                'pages_processed' => $pagesProcessed,
                'start_page' => $this->startPage,
                'last_page_processed' => $currentPage - 1,
            ];
        } catch (Exception $e) {
            Log::error('Property sync job failed', [
                'job_id' => $jobId,
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
                'attempt' => $this->attempts(),
            ]);

            $this->notifyUser(
                Notification::make()
                    ->title('Properties Sync Failed')
                    ->body($e->getMessage())
                    ->danger()
            );

            return [
                'success' => false,
                'error' => $e->getMessage(),
                'total_synced' => $syncedCount ?? 0,
                'total_created' => $createdCount ?? 0,
                'total_updated' => $updatedCount ?? 0,
                'total_errors' => $errorCount ?? 0,
            ];
        }
    }

    protected function syncRelationalAmenities(Property $property, array $rawAmenities): void
    {
        $ids = collect($rawAmenities)
            ->map(fn($raw) => $raw['amenityName'] ?? $raw['name'] ?? null)
            ->filter()
            ->unique()
            ->map(function ($name) use ($rawAmenities) {
                $amenity = Amenity::firstOrCreate(['name' => $name]);

                $icon = collect($rawAmenities)
                    ->first(fn($r) => ($r['amenityName'] ?? $r['name'] ?? null) === $name)['icon'] ?? null;

                if ($icon && !$amenity->icon) {
                    $amenity->update(['icon' => $icon]);
                }

                return $amenity->id;
            });
        $property->amenities()->sync($ids);
    }

    protected function transformListingData(array $listing): array
    {
        $amenities = [];
        $amenitiesRaw = [];
        if (isset($listing['listingAmenities']) && is_array($listing['listingAmenities'])) {
            foreach ($listing['listingAmenities'] as $amenity) {
                if (is_array($amenity)) {
                    $amenityName = $amenity['amenityName'] ?? $amenity['name'] ?? null;
                    if ($amenityName) {
                        $amenities[] = $amenityName;
                        $amenitiesRaw[] = $amenity;
                    }
                }
            }
        }
        $amenities = array_values(array_filter($amenities));



        $images = [];
        if (isset($listing['listingImages']) && is_array($listing['listingImages'])) {

            $sortedImages = $listing['listingImages'];
            usort($sortedImages, function ($a, $b) {
                $orderA = $a['sortOrder'] ?? 999;
                $orderB = $b['sortOrder'] ?? 999;
                return $orderA <=> $orderB;
            });

            foreach ($sortedImages as $image) {
                if (is_array($image) && isset($image['url'])) {
                    $images[] = [
                        'url' => $image['url'],
                        'thumbnail' => $image['thumbnail'] ?? null,
                        'caption' => $image['caption'] ?? null,
                        'sort_order' => $image['sortOrder'] ?? null,
                    ];
                }
            }
        } elseif (isset($listing['thumbnailUrl'])) {

            $images[] = ['url' => $listing['thumbnailUrl']];
        }

        $propertyType = isset($listing['propertyTypeId']) ? (string) $listing['propertyTypeId'] : null;
        $propertyTypeName = null;
        if ($propertyType && isset($this->propertyTypesMap[$propertyType])) {
            $propertyTypeName = $this->propertyTypesMap[$propertyType];
        }


        $name = $listing['name'] ?? $listing['externalListingName'] ?? $listing['internalListingName'] ?? '';
        $slug = $this->generateSlug($name, $listing['id'] ?? '');


        return [
            'hostaway_property_id' => (string) ($listing['id'] ?? ''),
            'internalListingName' => $listing['internalListingName'] ?? null,
            'slug' => $slug,
            'name' => $name,
            'description' => $listing['description'] ?? '',
            'address' => $listing['address'] ?? $listing['publicAddress'] ?? $listing['street'] ?? '',
            'city' => $listing['city'] ?? '',
            'country' => $listing['country'] ?? '',
            'property_type' => $propertyType,
            'property_type_name' => $propertyTypeName,
            'bedrooms' => (int) ($listing['bedroomsNumber'] ?? 0),
            'bathrooms' => (int) ($listing['bathroomsNumber'] ?? 0),
            'beds_number' => (int) ($listing['bedsNumber'] ?? 0),
            'guest_bathrooms_number' => (int) ($listing['guestBathroomsNumber'] ?? 0),
            'max_guests' => (int) ($listing['personCapacity'] ?? $listing['accommodates'] ?? 1),
            'guests_included' => (int) ($listing['guestsIncluded'] ?? 0),
            'amenities_raw' => $amenitiesRaw,
            'images' => !empty($images) ? $images : null,
            'base_price' => (float) ($listing['price'] ?? 0),
            'cleaning_fee' => (float) ($listing['cleaningFee'] ?? 0),
            'checkin_fee' => (float) ($listing['checkinFee'] ?? 0),
            'price_for_extra_person' => (float) ($listing['priceForExtraPerson'] ?? 0),
            'refundable_damage_deposit' => (float) ($listing['refundableDamageDeposit'] ?? 0),
            'weekly_discount' => (float) ($listing['weeklyDiscount'] ?? 0),
            'monthly_discount' => (float) ($listing['monthlyDiscount'] ?? 0),
            'property_rent_tax' => (float) ($listing['propertyRentTax'] ?? 0),
            'guest_per_person_per_night_tax' => (float) ($listing['guestPerPersonPerNightTax'] ?? 0),
            'guest_stay_tax' => (float) ($listing['guestStayTax'] ?? 0),
            'guest_nightly_tax' => (float) ($listing['guestNightlyTax'] ?? 0),
            'currency' => $listing['currencyCode'] ?? 'USD',
            'bed_types' => $this->enrichBedTypes($listing['listingBedTypes'] ?? null),
            'tags' => $listing['listingTags'] ?? null,
            'time_zone' => $listing['timeZoneName'] ?? null,
            'wifi_username' => $listing['wifiUsername'] ?? null,
            'wifi_password' => $listing['wifiPassword'] ?? null,


            'lat' => isset($listing['lat']) ? (float) $listing['lat'] : null,
            'lng' => isset($listing['lng']) ? (float) $listing['lng'] : null,
            'state' => $listing['state'] ?? null,
            'street' => $listing['street'] ?? null,
            'public_address' => $listing['publicAddress'] ?? null,
            'zipcode' => $listing['zipcode'] ?? null,
            'square_meters' => isset($listing['squareMeters']) ? (float) $listing['squareMeters'] : null,
            'room_type' => $listing['roomType'] ?? null,
            'bathroom_type' => $listing['bathroomType'] ?? null,
            'check_in_time_start' => $listing['checkInTimeStart'] ?? null,
            'check_in_time_end' => $listing['checkInTimeEnd'] ?? null,
            'check_out_time' => $listing['checkOutTime'] ?? null,
            'cancellation_policy' => $listing['cancellationPolicy'] ?? null,
            'cancellation_policy_id' => $listing['cancellationPolicyId'] ?? null,
            'house_rules' => $listing['houseRules'] ?? null,
            'min_nights' => (int) ($listing['minNights'] ?? 1),
            'max_nights' => isset($listing['maxNights']) ? (int) $listing['maxNights'] : null,
            'instant_bookable' => (bool) ($listing['instantBookable'] ?? false),
            'allow_same_day_booking' => (bool) ($listing['allowSameDayBooking'] ?? false),
            'same_day_booking_lead_time' => (int) ($listing['sameDayBookingLeadTime'] ?? 0),
            'avg_rating' => (float) ($listing['averageReviewRating'] ?? $listing['reviewRating'] ?? 0),
            'rate_count' => (int) ($listing['rate_count'] ?? $listing['numberOfReviews'] ?? 0),
            'airbnb_summary' => $listing['airbnbSummary'] ?? null,
            'airbnb_space' => $listing['airbnbSpace'] ?? null,
            'airbnb_access' => $listing['airbnbAccess'] ?? null,
            'airbnb_interaction' => $listing['airbnbInteraction'] ?? null,
            'airbnb_neighborhood_overview' => $listing['airbnbNeighborhoodOverview'] ?? null,
            'airbnb_transit' => $listing['airbnbTransit'] ?? null,
            'airbnb_notes' => $listing['airbnbNotes'] ?? null,
            'insurance_eligibility_status' => $listing['insuranceEligibilityStatus'] ?? null,
            'special_status' => $listing['specialStatus'] ?? null,
            'airbnb_listing_url' => $listing['airbnbListingUrl'] ?? null,
        ];
    }

    protected function generateSlug(string $name, string $propertyId): string
    {
        $slug = strtolower(trim($name));
        $slug = preg_replace('/[^a-z0-9\s-]/', '', $slug);
        $slug = preg_replace('/[\s-]+/', '-', $slug);
        $slug = trim($slug, '-');
        if (empty($slug)) {
            $slug = 'property-' . $propertyId;
        }
        $originalSlug = $slug;
        $counter = 1;

        while (
            in_array($slug, $this->existingSlugsArr) &&
            ($this->existingSlugsArr[$propertyId] ?? null) !== $slug
        ) {
            $slug = $originalSlug . '-' . $counter;
            $counter++;
        }

        $this->existingSlugsArr[$propertyId] = $slug;

        return $slug;
    }

    protected function enrichBedTypes(?array $bedTypes): ?array
    {
        if (empty($bedTypes) || !is_array($bedTypes)) {
            return null;
        }

        $map = $this->bedTypesMap;

        return array_map(function ($bed) use ($map) {
            if (!is_array($bed)) {
                return $bed;
            }
            $typeId = $bed['bedTypeId'] ?? null;
            $bed['bedTypeName'] = ($typeId && isset($map[$typeId]))
                ? $map[$typeId]
                : 'Unknown Bed Type';
            return $bed;
        }, $bedTypes);
    }

    public function failed(Exception $exception): void
    {
        $jobId = ($this->job && method_exists($this->job, 'getJobId'))
            ? ($this->job->getJobId() ?? 'unknown')
            : 'unknown';

        Log::error('Property sync job permanently failed', [
            'job_id' => $jobId,
            'page' => $this->startPage,
            'attempts' => $this->attempts(),
            'error' => $exception->getMessage(),
            'trace' => $exception->getTraceAsString(),
        ]);

        $this->notifyUser(
            Notification::make()
                ->title('Properties Sync Failed')
                ->body($exception->getMessage())
                ->danger()
        );
    }

    protected function notifyUser(Notification $notification): void
    {
        if ($this->notifyUserId === null) {
            return;
        }

        $user = User::find($this->notifyUserId);
        if ($user) {
            $notification->sendToDatabase($user);
        }
    }

    protected function syncCancellationPolicies(string $jobId): void
    {
        try {
            $result = (new GetCancellationPoliciesService())->syncFromHostaway();
            $count = $result['count'] ?? count($result['data'] ?? []);
            Log::info('Cancellation policies synced', [
                'job_id' => $jobId,
                'count' => $count,
                'success' => $result['success'],
            ]);
        } catch (Exception $e) {
            Log::error('Failed to sync cancellation policies', [
                'job_id' => $jobId,
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);
        }
    }

    protected function updatePropertyActiveStatus(string $jobId): void
    {
        try {
            Log::info('Starting to update property active status', ['job_id' => $jobId]);

            $deactivatedCount = Property::whereNull('hostaway_property_id')
                ->where('is_active', true)
                ->update(['is_active' => false]);

            Log::info('Property active status updated', [
                'job_id' => $jobId,
                'deactivated_count' => $deactivatedCount,
                'note' => 'Properties with Hostaway IDs are already marked as active during sync'
            ]);
        } catch (Exception $e) {
            Log::error('Failed to update property active status', [
                'job_id' => $jobId,
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
        }
    }
}
