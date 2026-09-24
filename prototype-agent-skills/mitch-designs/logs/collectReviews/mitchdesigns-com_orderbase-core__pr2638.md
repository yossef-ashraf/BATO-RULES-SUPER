# mitchdesigns-com/orderbase-core #2638 — Refine active branch retrieval with city area filtering

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/2638
- **اتعمل:** 2026-07-20T14:26:05Z · **آخر تحديث:** 2026-07-21T14:53:24Z
- **الكومنتات:** 1 ملخّص مراجعة، 0 على الكود، 3 في المحادثة
- **المراجعين:** yossef-ashraf-MD, qodo-code-review[bot]

---

## ملخّصات المراجعات

### yossef-ashraf-MD — `COMMENTED` · 2026-07-20T14:27:21Z
```
curl --location 'https://salesucre.woosonicpwa.com/api/address/google/location?lat=24.0889&lng=32.8998&lang=ar' \
--header 'Accept: application/json'
```

<img width="978" height="989" alt="Image" src="https://github.com/user-attachments/assets/339c75aa-828f-4b06-aaa2-2d95344100ce" />

<img width="1048" height="1076" alt="Image" src="https://github.com/user-attachments/assets/ffdb9070-ed71-4469-a49a-e682d18f6812" />

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-07-20T14:26:11Z
### Qodo reviews are paused for this user.

Troubleshooting steps vary by plan [Learn more →](https://docs.qodo.ai/subscription-plans#what-you%E2%80%99ll-see-when-reviews-are-paused)


**On a Teams plan?**
Reviews resume once this user has a paid seat *and* their Git account is linked in Qodo.
[Link Git account →](https://docs.qodo.ai/subscription-plans#linking-a-git-account)

**Using GitHub Enterprise Server, GitLab Self-Managed, or Bitbucket Data Center?**
These require an Enterprise plan - Contact us
[Contact us →](https://docs.qodo.ai/qodo-support#support)

### yossef-ashraf-MD · 2026-07-20T14:58:40Z
```
curl --location 'https://titan.test/api/address/' \
--header 'Accept: application/json' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vbG9jYWxob3N0IiwiaWF0IjoxNzg0NTU3ODI2LCJuYmYiOjE3ODQ1NTc4MjYsImp0aSI6Im92Z2gzU0FpTldBcTBpUUIiLCJzdWIiOiIyMjkiLCJwcnYiOiIyM2JkNWM4OTQ5ZjYwMGFkYjM5ZTcwMWM0MDA4NzJkYjdhNTk3NmY3In0.C5T8xkYbpU1hYjYeuvcIThuy2OyNI1w61JVWzkG4XiQ' \
--data '{
    "name": "Coords fixed",
    "street": "Bab El Louk",
    "building_type": "apartment",
    "latitude": "30.0444",
    "longitude": "31.2357"
  }'
```
<img width="752" height="1214" alt="Screenshot 2026-07-20 at 5 58 27 PM" src="https://github.com/user-attachments/assets/a4780ab8-6404-4f80-8933-4c45d28b50e0" />

### yossef-ashraf-MD · 2026-07-21T14:26:05Z
# Address & Nearest-Branch Location Resolution — Test Report

> **Audience:** SaleSucre backend/QA team
> **Related:** [`branch-delivery-fee-map.md`](./branch-delivery-fee-map.md) (the delivery-fee tiers / "delivery circles" this feature relies on)
> **Scope:** `GET /api/address/google/location`, `POST /api/address/`, `PUT /api/address/{id}`, `PUT /api/address/{id}/set-default`, `GET /api/address/{id}`

---

## 1. What changed

The app (web + iOS) is moving to a model where the client no longer sends `city_id` / `area_id` / `district_id` / `country_id` when creating or moving an address — it only sends **coordinates**. The backend now resolves the serving branch itself:

1. **`LocationResolutionService::resolveNearestBranch()`** ranks every active branch by real driving distance (Google Distance Matrix), takes the **3 nearest**, and walks that short list nearest-first. The first branch whose own **delivery-fee tiers** ("delivery circles" — `branch_delivery_fees.from_km`/`to_km`) actually cover the distance is the match. A closer branch that doesn't deliver that far is skipped in favour of the next one. If none of the 3 nearest branches cover the address, the result is `out_of_delivery_zone` — the resolver does **not** fall through to a 4th/5th branch.
2. **`AddressServiceImplementation::createAddress()` / `updateAddress()`** call this resolver (via `resolveAddressLocationFromCoordinates()`) whenever `city_id` isn't supplied, and derive `area_id` / `city_id` / `country_id` from the matched branch's area.
3. Along the way, two pre-existing bugs unrelated to this feature were found and fixed (see the table below): a **branch-matching bug** for cities with no registered areas, and an **IDOR** on the single-address endpoints.

---

## 2. Test matrix

| # | Case | Result | What was wrong (if anything) |
|---|------|--------|-------------------------------|
| 1 | Create address with **only `latitude`/`longitude`** (no `city_id`/`area_id`/`district_id`/`country_id`) | ✅ Works | — |
| 2 | Create address the **legacy way** (`city_id`/`area_id`/`district_id` sent, no coordinates) | ✅ Works | — |
| 3 | Create address with coordinates in a region **no branch's delivery circle reaches** (Aswan, ~900 km from the nearest branch) | ✅ Works | Returns `422 out_of_delivery_zone`; no row is inserted. |
| 4 | Create address with **neither** `city_id` **nor** coordinates | ✅ Works | Clean `422` validation error (`latitude`/`longitude` required when `city_id` is absent). |
| 5 | **Update** an address by sending only a new `latitude`/`longitude` (customer drags the pin) | ✅ Works *(fixed)* | **Bug:** `updateAddress()` saved the new coordinates but left `area_id`/`city_id`/`district_id` — and therefore the resolved branch — untouched. An address could show coordinates in one city and a branch from a completely different one. Fixed by re-running the same coordinate resolver on update whenever `latitude`/`longitude` change and no `city_id` is explicitly given; the stale `district_id` is cleared too. |
| 6 | A logged-in user reads / updates / sets-as-default **another user's address** by guessing its numeric ID (`GET`, `PUT`, `PUT .../set-default`) | ✅ Works *(fixed)* | **Bug (IDOR):** none of `getAddressById`, `updateAddress`, `deleteAddress`, `setDefaultAddress` checked that the address's `user_id` matched the authenticated user. Reproduced live: one user could read and overwrite another user's address by ID. Fixed by verifying ownership before any read/write; a mismatch returns the same "not found" message a real 404 would, so an ID's existence isn't leaked. |
| 7 | Nearest branch's delivery circle **doesn't** cover the distance, but the 2nd/3rd nearest does | ✅ Works | Verified directly against `resolveNearestBranch()`: with the genuinely-nearer branch capped at a 0–1 km circle and the farther one open to 20 km, the farther branch was correctly selected instead of the closer one being force-matched or the address being wrongly rejected. |
| 8 | `city_id` doesn't exist / required `street` missing | ✅ Works | Standard `422` validation errors. |
| 9 | `latitude`/`longitude` sent as **empty strings** (not omitted) | ✅ Works | Laravel's `ConvertEmptyStringsToNull` middleware turns `""` into `null` before validation runs, so it's correctly caught as missing. |
| 10 | An area served by **multiple branches**, address has no `district_id` | ✅ Works | Falls back to the area's `is_main` branch, as designed. |
| 11 | `latitude`/`longitude` sent as **non-numeric strings** (`"abc"`, `"xyz"`) | ✅ Works *(fixed — was last, now resolved)* | **Before:** validation only required a `string`, so `"abc"` passed, silently cast to `(float) "abc" === 0.0`, and was resolved against real-world coordinates `0,0` — returning a misleading `out_of_delivery_zone` instead of a validation error. **Fixed** by adding a `numeric` rule to `latitude`/`longitude` in both `CreateAddressRequest` and `UpdateAddressRequest`, so non-numeric input is now rejected with a clear `422` before it ever reaches the resolver. |

**11 of 12 resolved; #8 intentionally left open** pending a decision on the delivery-fee tier data itself.

---

## 3. Reproduction — curl for every case

All calls assume the local Herd site at `https://titan.test`. Cases needing auth use a JWT minted locally for a test user (id `229`) — regenerate as needed, tokens expire:

```bash
php artisan tinker --execute="
\$user = App\Models\User::find(229);
echo Tymon\JWTAuth\Facades\JWTAuth::fromUser(\$user);
"
```

```bash
TOKEN="<paste the JWT here>"
```

### #1 — Create with only coordinates
```bash
curl -sS -X POST "https://titan.test/api/address/" \
  -H "Accept: application/json" -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN" \
  -d '{
    "name": "Home",
    "street": "Bab El Louk, Downtown",
    "building_type": "apartment",
    "latitude": "30.0444",
    "longitude": "31.2357"
  }'
```

### #2 — Create the legacy way
```bash
curl -sS -X POST "https://titan.test/api/address/" \
  -H "Accept: application/json" -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN" \
  -d '{
    "country_id": 1, "city_id": 8, "area_id": 1, "district_id": 1,
    "name": "Home",
    "street": "Waterway Mall - New Cairo",
    "building_type": "apartment"
  }'
```

### #3 — Coordinates outside every branch's delivery circle
```bash
curl -sS -X POST "https://titan.test/api/address/" \
  -H "Accept: application/json" -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN" \
  -d '{
    "name": "Too far",
    "street": "Nile Corniche",
    "building_type": "apartment",
    "latitude": "24.0889",
    "longitude": "32.8998"
  }'
# -> 422 { "message": "out_of_delivery_zone" }
```

### #4 — Neither city_id nor coordinates
```bash
curl -sS -X POST "https://titan.test/api/address/" \
  -H "Accept: application/json" -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN" \
  -d '{"name": "No location", "street": "Somewhere", "building_type": "apartment"}'
# -> 422, latitude/longitude required_without:city_id
```

### #5 — Update: only move the pin
```bash
# create one first, note its "id" from the response, then:
curl -sS -X PUT "https://titan.test/api/address/<id>" \
  -H "Accept: application/json" -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN" \
  -d '{"latitude": "30.1733411", "longitude": "31.3234535"}'
# -> area_id / city_id / branch_id now reflect the NEW location
```

### #6 — IDOR check (use another user's real address id)
```bash
curl -sS "https://titan.test/api/address/<someone_else_id>" \
  -H "Accept: application/json" -H "Authorization: Bearer $TOKEN"
# -> 422 "Error in retrieving address"

curl -sS -X PUT "https://titan.test/api/address/<someone_else_id>" \
  -H "Accept: application/json" -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN" \
  -d '{"name": "attempted hijack"}'
# -> 422 "Address not found"

curl -sS -X PUT "https://titan.test/api/address/<someone_else_id>/set-default" \
  -H "Accept: application/json" -H "Authorization: Bearer $TOKEN"
# -> 422 "Address not found"
```

### #7 — Farther branch used because the nearer one doesn't cover the distance
Not reproducible with real seeded data alone (needs a branch whose tier is artificially narrow); verified via `php artisan tinker`:
```bash
php artisan tinker --execute="
\$svc = app(App\Services\Implementation\LocationResolutionService::class);
\$near = App\Models\Branch::find(3);  // ~8.8 km away
\$far  = App\Models\Branch::find(1);  // ~12.8 km away
\$near->setRelation('deliveryFeeTiers', collect([
    new App\Models\BranchDeliveryFee(['from_km' => 0, 'to_km' => 1, 'fee' => 30, 'is_active' => true]),
]));
\$far->setRelation('deliveryFeeTiers', collect([
    new App\Models\BranchDeliveryFee(['from_km' => 0, 'to_km' => 20, 'fee' => 50, 'is_active' => true]),
]));
\$result = \$svc->resolveNearestBranch(30.0444, 31.2357, collect([\$far, \$near]));
echo 'Matched branch id: ' . \$result['branch']->id; // expect 1 (the farther one)
"
```

### #8 — Invalid city_id / missing street
```bash
curl -sS -X POST "https://titan.test/api/address/" \
  -H "Accept: application/json" -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN" \
  -d '{"city_id": 99999, "street": "Test", "building_type": "apartment"}'
# -> 422 "The selected city id is invalid."

curl -sS -X POST "https://titan.test/api/address/" \
  -H "Accept: application/json" -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN" \
  -d '{"city_id": 8, "building_type": "apartment"}'
# -> 422 "The street field is required."
```

### #9 — Empty-string coordinates
```bash
curl -sS -X POST "https://titan.test/api/address/" \
  -H "Accept: application/json" -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN" \
  -d '{"name": "empty coords", "street": "Test", "building_type": "apartment", "latitude": "", "longitude": ""}'
# -> 422, latitude/longitude required
```

### #10 — Area with multiple branches, no district_id
```bash
curl -sS -X POST "https://titan.test/api/address/" \
  -H "Accept: application/json" -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN" \
  -d '{"city_id": 8, "area_id": 1, "name": "area-only test", "street": "Test", "building_type": "apartment"}'
# -> branch resolved is the area's is_main branch
```

### #11 — Non-numeric coordinates (was case #9, fixed)
```bash
curl -sS -X POST "https://titan.test/api/address/" \
  -H "Accept: application/json" -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN" \
  -d '{"name": "bad coords", "street": "Test", "building_type": "apartment", "latitude": "abc", "longitude": "xyz"}'
# -> 422 { "errors": { "latitude": ["The latitude field must be a number."], "longitude": [...] } }
```

---

## 4. Files touched

- `app/Services/Implementation/LocationResolutionService.php` — `resolveNearestBranch()` rewritten around delivery-fee-tier coverage, capped to the 3 nearest branches.
- `app/Services/Queries/BranchQueries.php` — added `getAllActiveBranchesWithCoordinates()` (no city pre-filter; the tier check is the real gate now).
- `app/Services/Implementation/AddressServiceImplementation.php` — `createAddress()` / `updateAddress()` resolve location from coordinates when `city_id` is absent; ownership checks added to `getAddressById()`, `updateAddress()`, `deleteAddress()`, `setDefaultAddress()`.
- `app/Http/Requests/Address/CreateAddressRequest.php`, `UpdateAddressRequest.php` — `city_id`/`area_id`/`district_id`/`country_id` made optional, `latitude`/`longitude` made `required_without:city_id` and `numeric`.
