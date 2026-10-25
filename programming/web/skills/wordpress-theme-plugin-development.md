---
name: wordpress-theme-plugin-development
description: Develop secure, maintainable WordPress themes, block themes, plugins, and custom post types following WP coding standards. Use when the user works with WordPress, WooCommerce, Gutenberg blocks, functions.php, hooks/filters, custom post types, REST API, or hardening a WP site.
---

# WordPress Development

## Architecture
- Put functionality in **plugins**, presentation in **themes**. Never edit core or third-party plugins; use a child theme or hooks.
- Use **actions/filters** (`add_action`, `add_filter`) instead of overriding files.
- Prefix everything (`myplugin_`) or use namespaces/classes; one main file + `includes/`.
- Custom post types & taxonomies: `register_post_type` with `show_in_rest => true` for blocks/REST.
- Modern themes: block themes (`theme.json`, templates, patterns); custom blocks with `@wordpress/scripts`.

## Security (non-negotiable)
- **Sanitize input**: `sanitize_text_field`, `absint`, `wp_kses_post`.
- **Escape output**: `esc_html`, `esc_attr`, `esc_url`, `wp_kses`.
- **Nonces** for forms/AJAX: `wp_nonce_field`, `check_admin_referer`, `wp_verify_nonce`.
- **Capabilities**: `current_user_can('edit_posts')` before actions.
- DB: always `$wpdb->prepare()`.
- Never expose secrets; disable file editing (`DISALLOW_FILE_EDIT`), keep core/plugins updated, limit login attempts, use 2FA.

## Performance
Use `WP_Query` with `no_found_rows`, `fields => 'ids'` when possible; transients/object cache; enqueue scripts conditionally with `wp_enqueue_script` (never hardcode); lazy-load images; page cache + CDN.

## Workflow
Local env (wp-env/LocalWP/Docker), Git, WP-CLI, PHPCS with WordPress standards, PHPUnit tests, staging before production, backups.

## i18n
Wrap strings with `__()` / `_e()` and a text domain; RTL via `is_rtl()` and `style-rtl.css`.
