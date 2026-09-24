# Tasks

Derived from `Report.md` — What's Missing Between OrderBase (Titan) and WordPress (AbuAuf).

> ⚠️ **Before starting any task below:** re-check the live WordPress data first (row counts, statuses, anything referenced in the task) — the numbers in the original report are a snapshot and may be outdated by the time work starts. Don't rely on old counts; verify against the live DB/API before importing or marking anything done.

---

## Task 1: Import Coupons from WordPress to Titan

**Description:**
WooCommerce has published and draft coupons that don't exist in Titan's `coupons` table (currently empty). An import command already exists (`import:wp-data --type=coupons`) but fails silently because the WooCommerce API `--key`/`--secret` credentials were never configured. Add the missing credentials, then build a standalone, idempotent `abuauf:import-coupons` command (falling back to reading `wp_posts` where `post_type=shop_coupon` directly if the REST API route stays unreliable) so all coupons are migrated and the command can be safely re-run.

**Acceptance Criteria:**
- [ ] ⚠️ Confirm current live coupon count/status in WordPress before importing
- [ ] WooCommerce `--key`/`--secret` added to `.env` and `config/services.php`
- [ ] `import:wp-data --type=coupons` verified working end-to-end
- [ ] Fallback: direct read from `wp_posts` (`post_type=shop_coupon`) if REST API stays unreliable
- [ ] Standalone `abuauf:import-coupons` command built, using `updateOrCreate` (idempotent)
- [ ] All coupons present in Titan's `coupons` table after running, matching the verified live count

---

## Task 2: Import Customers from WordPress to Titan

**Description:**
WordPress has a large number of customer accounts (`role=customer`); Titan's `users` table only has admin/test accounts. No customer import tooling exists yet — build a new `abuauf:import-customers` command that pulls from `wp_users` + `wp_usermeta`, cross-referencing `pwa_users` for extra fields such as mobile number, and maps everything into Titan's `users` schema.

**Acceptance Criteria:**
- [ ] ⚠️ Confirm current live customer count in WordPress before importing
- [ ] `abuauf:import-customers` command built
- [ ] Source: `wp_users` + `wp_usermeta` (role = customer), cross-referenced with `pwa_users`
- [ ] Fields mapped correctly to Titan's `users` table
- [ ] Idempotent (safe to re-run) with dry-run support
- [ ] Failed/skipped rows logged for individual retry
- [ ] All live customers present in Titan after running

---

## Task 3: Import Products from WordPress to Titan

**Description:**
WooCommerce has a catalog of published and draft products; Titan's `products` table is completely empty, which cascades into empty `product_variations`, `product_images`, `branch_products`, and related tables. Product import classes exist (`ProductImport`, `WooCommerceProductImport`) but only via manual CSV upload in the Filament admin, and no file has been uploaded yet. Build a new `abuauf:import-products` command that pulls directly from `wp_posts` (`post_type=product`) + `wp_postmeta` + `wp_wc_product_meta_lookup`, including variations.

**Acceptance Criteria:**
- [ ] ⚠️ Confirm current live product count/status in WordPress before importing
- [ ] `abuauf:import-products` command built
- [ ] Source: `wp_posts` (`post_type=product`) + `wp_postmeta` + `wp_wc_product_meta_lookup`
- [ ] Mapped to Titan's `products` table, including variations where applicable
- [ ] Idempotent, with dry-run support and failure logging
- [ ] All live products present in Titan after running

---

## Task 4: Import Product Reviews from WordPress to Titan

**Description:**
WordPress has approved product reviews (plus pending/spam ones that should be excluded); Titan's `product_reviews`, `reviews`, and `ugc_reviews` tables are all empty, and no import mechanism exists for reviews at all. Build a new `abuauf:import-reviews` command from scratch that pulls from `wp_comments` (`comment_type='review'`, `comment_approved='1'`) and links each review to its already-imported product and customer in Titan (depends on Task 2 and Task 3 running first).

**Acceptance Criteria:**
- [ ] ⚠️ Confirm current live approved-review count in WordPress before importing
- [ ] `abuauf:import-reviews` command built (no prior tooling to extend)
- [ ] Source: `wp_comments` where `comment_type='review'` and `comment_approved='1'`
- [ ] Reviews linked correctly to imported products/customers
- [ ] All approved reviews present in Titan's `product_reviews` table after running

---

## Task 5: Rework Recipes Page Layout to Match Product Page Style (Filament Admin)

**Description:**
The Recipes admin form (`Modules/AbuAuf/Filament/Resources/RecipeResource.php`) is currently a single vertical stack of sections with no main/sidebar split, unlike other resources such as `ProductResource.php`, which use a 3-column layout with a main content column and a collapsible sidebar. Rework the Recipes form to follow the same visual pattern for consistency across the admin panel. This is a layout-only change — no changes to fields or business logic.

**Acceptance Criteria:**
- [ ] Outer `Section::make('')` wrapped with `->columns(3)`
- [ ] "Timing & Servings" moved into a main `Group` (`columnSpan(2)`), fields unchanged, `collapsible()` added
- [ ] "Slug & Status" and "Images" moved into a sidebar `Group` (`columnSpan(1)`), both `collapsible()` + `persistCollapsed()` (Images starts `collapsed()`)
- [ ] Layout matches the pattern used in `ProductResource.php`
- [ ] No field or logic changes — visual/layout only
