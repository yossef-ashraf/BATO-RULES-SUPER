# Report: What's Missing Between OrderBase (Titan) and WordPress — AbuAuf

**Data sources:** `mitch_abuaof` (WordPress/WooCommerce) vs `mitch_titan_abuauf` (Titan OrderBase) — queried directly against both databases.

## 1. Core Business Data Gap

| Entity | WordPress (Source of Truth) | Titan (OrderBase) | Gap |
|---|---|---|---|
| **Products** | 618 (604 published + 14 draft) | **0** | 100% missing |
| **Customers** | 10,659 (role=customer) | **2** (admin + test account only) | ~100% missing |
| **Coupons** | 56 (53 published + 3 draft) | **0** | 100% missing |
| **Product Reviews** | 18 approved / 4 pending (23 spam excluded) | **0** (`product_reviews`, `reviews`, `ugc_reviews` all empty) | 100% missing |

As a result, every table that depends on products is empty by extension: `product_variations`, `product_images`, `product_attribute_values`, `branch_products`, `bundle_products`, `related_products`, `flash_sales`, `cart_items`.

**Categories** (`shop_categories` = 99 in Titan vs `product_cat` = 60 in WordPress): an intentional/manual addition — not a gap, marked as OK.

## 2. Root Cause (from the code)

| Entity | Existing tooling | Why it's empty |
|---|---|---|
| Categories/Attributes/Tags/Blogs | `php artisan import:wp-data {url} --type=...` (WC REST v3) | Ran successfully ✅ |
| **Coupons** | Same command, `import:wp-data --type=coupons`, but it requires `--key`/`--secret` (WooCommerce API credentials) | Those credentials aren't set in `.env` or `config/services.php` → the command either failed silently or was never run for coupons |
| **Products** | Filament import classes exist (`ProductImport`, `WooCommerceProductImport`) but only via manual CSV upload from the admin panel | No one has uploaded a file yet |
| **Customers** | Same story — a `CustomerImport` class exists but it's CSV-only from the admin panel | No file uploaded |
| **Reviews** | No import mechanism at all | The tooling simply doesn't exist yet |

## 3. Proposed Solution

Instead of relying on manual CSV uploads or incomplete commands, the proposal is to build a **dedicated artisan command per entity** (following the same pattern as the existing `abuauf:import-branches` / `abuauf:import-categories`), pulling data directly from either the WordPress DB or the WooCommerce REST API, safely re-runnable (`updateOrCreate`, same as the other importers):

- `abuauf:import-coupons` — reuse the existing `import:wp-data --type=coupons`, but first add the WooCommerce `--key`/`--secret` to `.env`/`config/services.php`, or rework it to read directly from `wp_posts` (`post_type=shop_coupon`) instead of the REST API to sidestep the auth issue.
- `abuauf:import-customers` — migrate the 10,659 customers from `wp_users` + `wp_usermeta` (cross-referencing `pwa_users` for extra data such as mobile) into Titan's `users` table.
- `abuauf:import-products` — migrate the 618 products from `wp_posts` (`post_type=product`) + `wp_postmeta` + `wp_wc_product_meta_lookup` into the `products` table (and variations where applicable).
- `abuauf:import-reviews` — migrate the 18 approved reviews from `wp_comments` (`comment_type=review`) into the `product_reviews` table.

Each command should be designed to be idempotent (safely re-runnable without duplicates), support a dry-run option, and log failed IDs so they can be retried individually.

## 4. Proposal: Recipes Page Layout (Filament Admin)

File: `Modules/AbuAuf/Filament/Resources/RecipeResource.php`

**Current state:** the form is a single vertical stack — full-width Tabs (English/Arabic), followed by 3 Sections (`Slug & Status`, `Timing & Servings`, `Images`) stacked one under the other, with no main/sidebar split and no `collapsible()`/`persistCollapsed()`.

**The pattern currently used elsewhere** (e.g. `ProductResource.php` in the same module): after the Tabs, the form splits into a 3-column grid:
- A main column (`columnSpan(2)`) for the core fields.
- A sidebar column (`columnSpan(1)`) with small `collapsible()` + `persistCollapsed()` Sections (e.g. Status, Images, Logs...), keeping the page shorter and easier to scan.

**Proposal for the Recipes page:** apply the same split right after the Tabs —
- Main column (`columnSpan(2)`): the **"Timing & Servings"** Section (kept as-is, just made `collapsible()`).
- Sidebar column (`columnSpan(1)`): the **"Slug & Status"** Section, followed by the **"Images"** Section — both `collapsible()` and `persistCollapsed()` (Images starting `collapsed()`, matching how images are handled in the other resources).
- The outer `Section::make('')` should take `->columns(3)` instead of being left without a defined column count.

This is a purely cosmetic (layout-only) change — no changes to the fields or their underlying logic.

---
Note: This report is analysis only — no code or data was executed or modified.
