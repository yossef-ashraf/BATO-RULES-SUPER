# mitchdesigns-com/AR-koueider #36 — Feature/reviews

- **الحالة:** open
- **الرابط:** https://github.com/mitchdesigns-com/AR-koueider/pull/36
- **اتعمل:** 2025-11-10T13:24:44Z · **آخر تحديث:** 2025-11-10T13:57:07Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot]

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2025-11-10T13:25:21Z
## PR Compliance Guide 🔍


<!-- https://github.com/mitchdesigns-com/AR-koueider/commit/b49f876da95f529d6dacd5391eadb5c72ce74a8c -->
Below is a summary of compliance checks for this PR:<br>
<table><tbody><tr><td colspan='2'><strong>Security Compliance</strong></td></tr>
<tr><td rowspan=4>🔴</td>
<td><details><summary><strong>Missing authorization
</strong></summary><br>

<b>Description:</b> All REST routes for reviews use 'permission_callback' => '__return_true', allowing <br>unauthenticated users to add, edit, and delete reviews and enumerate reviews without <br>authorization.<br> <strong><a href='https://github.com/mitchdesigns-com/AR-koueider/pull/36/files#diff-a7a232a32fdad0395ce89ed138e13f9fe75a934a082a48679c4f00dd489db1fcR3-R36'>routes.php [3-36]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
// Add Review
register_rest_route('reviews', '/add', array(
    'methods' => 'POST',
    'callback' => 'add_product_review',
    'permission_callback' => '__return_true',
));

// Get Product Reviews
register_rest_route('reviews', '/product/(?P<id>\d+)', array(
    'methods' => 'GET',
    'callback' => 'get_product_reviews',
    'permission_callback' => '__return_true',
));

// Edit Review
register_rest_route('reviews', '/edit', array(
    'methods' => 'PUT',
    'callback' => 'edit_product_review',
    'permission_callback' => '__return_true',
));



 ... (clipped 13 lines)
```

</details></details></td></tr>
<tr><td><details><summary><strong>Insecure direct object reference
</strong></summary><br>

<b>Description:</b> Direct SQL insert/update/delete on 'pwa_product_reviews' accept 'product_id' and <br>'customer_id' from request without verifying ownership or capability, enabling spoofing <br>another user's ID and manipulating reviews.<br> <strong><a href='https://github.com/mitchdesigns-com/AR-koueider/pull/36/files#diff-6be23b0c6ae1be26c27a7220819f40904a472e5a8179f536e4b3472da6fed76aR27-R36'>functions.php [27-36]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$result = $wpdb->insert(
    'pwa_product_reviews',
    array(
        'product_id' => $product_id,
        'customer_id' => $customer_id,
        'rating' => intval($rating),
        'review_text' => sanitize_textarea_field($review_text)
    ),
    array('%d', '%d', '%s', '%s', '%d', '%s')
);
```

</details></details></td></tr>
<tr><td><details><summary><strong>Data validation/format mismatch
</strong></summary><br>

<b>Description:</b> The $wpdb->insert format array does not match the provided data (includes extra formats) <br>which may cause unexpected behavior or errors and could bypass intended type handling.<br> <strong><a href='https://github.com/mitchdesigns-com/AR-koueider/pull/36/files#diff-6be23b0c6ae1be26c27a7220819f40904a472e5a8179f536e4b3472da6fed76aR24-R36'>functions.php [24-36]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
    ], 400);
}

$result = $wpdb->insert(
    'pwa_product_reviews',
    array(
        'product_id' => $product_id,
        'customer_id' => $customer_id,
        'rating' => intval($rating),
        'review_text' => sanitize_textarea_field($review_text)
    ),
    array('%d', '%d', '%s', '%s', '%d', '%s')
);
```

</details></details></td></tr>
<tr><td><details><summary><strong>CSRF on admin action</strong></summary><br>

<b>Description:</b> Admin-side fetch to '/wp-json/reviews/delete' performs DELETE without nonce or capability <br>check in JS, relying solely on server route that currently allows any user due to <br>permissive permission_callback.<br> <strong><a href='https://github.com/mitchdesigns-com/AR-koueider/pull/36/files#diff-87dbf0a155c9c39e17801e069797860e173292e3ee94886445b095375f616617R242-R271'>admin-metabox.php [242-271]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
const reviewItem = document.querySelector(`.review-item[data-review-id="${reviewId}"]`);

fetch('<?php echo get_site_url(); ?>/wp-json/reviews/delete', {
    method: 'DELETE',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify({
        review_id: reviewId
    })
})
    .then(response => response.json())
    .then(data => {
        if (data.status === 'success') {
            reviewItem.style.opacity = '0';
            setTimeout(() => {
                reviewItem.remove();

                const remainingReviews = document.querySelectorAll('.review-item').length;
                if (remainingReviews === 0) {
                    location.reload();


 ... (clipped 9 lines)
```

</details></details></td></tr>
<tr><td rowspan=1>⚪</td>
<td><details><summary><strong>CORS misconfiguration
</strong></summary><br>

<b>Description:</b> CORS origin defaults to '*' when 'HTTP_ORIGIN' is absent and enables credentials, which <br>can cause browsers to block or misconfigure CORS and may broaden cross-origin access; <br>should avoid wildcard with credentials and handle missing origin safely.<br> <strong><a href='https://github.com/mitchdesigns-com/AR-koueider/pull/36/files#diff-e408e0a44790502ac3904900372fca10317a5665225e5fdbf7272e43502fc65fR5-R18'>forgot-password.php [5-18]</a></strong><br>

<details open><summary>Referred Code</summary>

```php
$origin = $_SERVER['HTTP_ORIGIN'] ?? '*';

if (in_array($origin, $allowedOrigins)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
    header('Access-Control-Allow-Credentials: true');
}

// Handle preflight (OPTIONS) requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}
```

</details></details></td></tr>
<tr><td colspan='2'><strong>Ticket Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary>🎫 <strong>No ticket provided </summary></strong>


- [ ] Create ticket/issue <!-- /create_ticket --create_ticket=true -->

</details></td></tr>
<tr><td colspan='2'><strong>Codebase Duplication Compliance</strong></td></tr>
<tr><td>⚪</td><td><details><summary><strong>Codebase context is not defined </strong></summary>


Follow the <a href='https://qodo-merge-docs.qodo.ai/core-abilities/rag_context_enrichment/'>guide</a> to enable codebase context checks.

</details></td></tr>
<tr><td colspan='2'><strong>Custom Compliance</strong></td></tr>
<tr><td rowspan=3>🔴</td>
<td><details>
<summary><strong>Generic: Comprehensive Audit Trails</strong></summary><br>

**Objective:** To create a detailed and reliable record of critical system actions for security analysis <br>and compliance.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/AR-koueider/pull/36/files#diff-a7a232a32fdad0395ce89ed138e13f9fe75a934a082a48679c4f00dd489db1fcR1-R37'><strong>No audit logs</strong></a>: The new reviews endpoints perform create/update/delete actions without any logging of user <br>identity, action, timestamp, or outcome to provide an audit trail.<br>
<details open><summary>Referred Code</summary>

```php
<?php
add_action('rest_api_init', function () {
    // Add Review
    register_rest_route('reviews', '/add', array(
        'methods' => 'POST',
        'callback' => 'add_product_review',
        'permission_callback' => '__return_true',
    ));

    // Get Product Reviews
    register_rest_route('reviews', '/product/(?P<id>\d+)', array(
        'methods' => 'GET',
        'callback' => 'get_product_reviews',
        'permission_callback' => '__return_true',
    ));

    // Edit Review
    register_rest_route('reviews', '/edit', array(
        'methods' => 'PUT',
        'callback' => 'edit_product_review',
        'permission_callback' => '__return_true',


 ... (clipped 16 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Robust Error Handling and Edge Case Management</strong></summary><br>

**Objective:** Ensure comprehensive error handling that provides meaningful context and graceful <br>degradation<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/AR-koueider/pull/36/files#diff-6be23b0c6ae1be26c27a7220819f40904a472e5a8179f536e4b3472da6fed76aR1-R197'><strong>Input validation gaps</strong></a>: The add/edit/delete review handlers lack authentication/authorization checks and do not <br>verify product/customer existence or ownership, enabling unauthorized or invalid <br>operations.<br>
<details open><summary>Referred Code</summary>

```php
<?php
require_once get_template_directory() . '/../../../wp-load.php';

function add_product_review(WP_REST_Request $request)
{
    global $wpdb;

    $product_id = $request->get_param('product_id');
    $customer_id = $request->get_param('customer_id');
    $rating = $request->get_param('rating');
    $review_text = $request->get_param('review_text');

    if (empty($product_id) || empty($customer_id) || empty($rating)) {
        return new WP_REST_Response([
            'status' => 'error',
            'msg' => 'Product ID, Customer ID, and Rating are required'
        ], 400);
    }

    if ($rating < 1 || $rating > 5) {
        return new WP_REST_Response([


 ... (clipped 176 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Security-First Input Validation and Data Handling</strong></summary><br>

**Objective:** Ensure all data inputs are validated, sanitized, and handled securely to prevent <br>vulnerabilities<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/AR-koueider/pull/36/files#diff-a7a232a32fdad0395ce89ed138e13f9fe75a934a082a48679c4f00dd489db1fcR3-R36'><strong>No auth controls</strong></a>: All reviews routes use permission_callback __return_true allowing unauthenticated users to <br>add, edit, and delete reviews, lacking authentication and authorization.<br>
<details open><summary>Referred Code</summary>

```php
// Add Review
register_rest_route('reviews', '/add', array(
    'methods' => 'POST',
    'callback' => 'add_product_review',
    'permission_callback' => '__return_true',
));

// Get Product Reviews
register_rest_route('reviews', '/product/(?P<id>\d+)', array(
    'methods' => 'GET',
    'callback' => 'get_product_reviews',
    'permission_callback' => '__return_true',
));

// Edit Review
register_rest_route('reviews', '/edit', array(
    'methods' => 'PUT',
    'callback' => 'edit_product_review',
    'permission_callback' => '__return_true',
));



 ... (clipped 13 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td rowspan=3>⚪</td>
<td><details>
<summary><strong>Generic: Meaningful Naming and Self-Documenting Code</strong></summary><br>

**Objective:** Ensure all identifiers clearly express their purpose and intent, making code <br>self-documenting<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/AR-koueider/pull/36/files#diff-6be23b0c6ae1be26c27a7220819f40904a472e5a8179f536e4b3472da6fed76aR27-R36'><strong>Format mismatch</strong></a>: The $wpdb-&gt;insert format array includes six placeholders while only four columns are <br>provided, which is confusing and may indicate incorrect parameter mapping.<br>
<details open><summary>Referred Code</summary>

```php
$result = $wpdb->insert(
    'pwa_product_reviews',
    array(
        'product_id' => $product_id,
        'customer_id' => $customer_id,
        'rating' => intval($rating),
        'review_text' => sanitize_textarea_field($review_text)
    ),
    array('%d', '%d', '%s', '%s', '%d', '%s')
);
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Error Handling</strong></summary><br>

**Objective:** To prevent the leakage of sensitive system information through error messages while <br>providing sufficient detail for internal debugging.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/AR-koueider/pull/36/files#diff-87dbf0a155c9c39e17801e069797860e173292e3ee94886445b095375f616617R254-R270'><strong>Direct error surfacing</strong></a>: The admin JS delete flow surfaces raw API &#x27;msg&#x27; values to users without <br>sanitization which could expose internal details if server-side messages are verbose.<br>
<details open><summary>Referred Code</summary>

```php
.then(data => {
    if (data.status === 'success') {
        reviewItem.style.opacity = '0';
        setTimeout(() => {
            reviewItem.remove();

            const remainingReviews = document.querySelectorAll('.review-item').length;
            if (remainingReviews === 0) {
                location.reload();
            }
        }, 300);

        alert('Review deleted successfully!');
    } else {
        alert('Error: ' + data.msg);
    }
})
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>
<tr><td><details>
<summary><strong>Generic: Secure Logging Practices</strong></summary><br>

**Objective:** To ensure logs are useful for debugging and auditing without exposing sensitive <br>information like PII, PHI, or cardholder data.<br>

**Status:** <br><a href='https://github.com/mitchdesigns-com/AR-koueider/pull/36/files#diff-6be23b0c6ae1be26c27a7220819f40904a472e5a8179f536e4b3472da6fed76aR1-R197'><strong>No structured logs</strong></a>: The new endpoints return JSON but add no structured internal logs for actions or failures, <br>reducing observability and audit usefulness.<br>
<details open><summary>Referred Code</summary>

```php
<?php
require_once get_template_directory() . '/../../../wp-load.php';

function add_product_review(WP_REST_Request $request)
{
    global $wpdb;

    $product_id = $request->get_param('product_id');
    $customer_id = $request->get_param('customer_id');
    $rating = $request->get_param('rating');
    $review_text = $request->get_param('review_text');

    if (empty($product_id) || empty($customer_id) || empty($rating)) {
        return new WP_REST_Response([
            'status' => 'error',
            'msg' => 'Product ID, Customer ID, and Rating are required'
        ], 400);
    }

    if ($rating < 1 || $rating > 5) {
        return new WP_REST_Response([


 ... (clipped 176 lines)
```

</details>

> Learn more about managing compliance <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#configuration-options'>generic rules</a> or creating your own <a href='https://qodo-merge-docs.qodo.ai/tools/compliance/#custom-compliance'>custom rules</a>
</details></td></tr>

<tr><td align="center" colspan="2">

- [ ] Update <!-- /compliance --update_compliance=true -->

</td></tr></tbody></table>
<details><summary>Compliance status legend</summary>
🟢 - Fully Compliant<br>
🟡 - Partial Compliant<br>
🔴 - Not Compliant<br>
⚪ - Requires Further Human Verification<br>
🏷️ - Compliance label<br>
</details>

### qodo-code-review[bot] · 2025-11-10T13:26:25Z
## PR Code Suggestions ✨

<!-- b49f876 -->

Explore these optional code suggestions:

<table><thead><tr><td><strong>Category</strong></td><td align=left><strong>Suggestion&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; </strong></td><td align=center><strong>Impact</strong></td></tr><tbody><tr><td rowspan=1>High-level</td>
<td>



<details><summary>Use the native WooCommerce review system</summary>

___

**Instead of creating a custom product review system with a new database table and <br>API, the PR should utilize the native WooCommerce review system. This approach <br>is more secure, maintainable, and integrates better with the WordPress <br>ecosystem.**


### Examples:



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/AR-koueider/pull/36/files#diff-6be23b0c6ae1be26c27a7220819f40904a472e5a8179f536e4b3472da6fed76aR4-R50">wp-content/themes/woosonic/apis/reviews/functions.php [4-50]</a>
</summary>



```php
function add_product_review(WP_REST_Request $request)
{
    global $wpdb;

    $product_id = $request->get_param('product_id');
    $customer_id = $request->get_param('customer_id');
    $rating = $request->get_param('rating');
    $review_text = $request->get_param('review_text');

    if (empty($product_id) || empty($customer_id) || empty($rating)) {

 ... (clipped 37 lines)
```
</details>



<details>
<summary>
<a href="https://github.com/mitchdesigns-com/AR-koueider/pull/36/files#diff-87dbf0a155c9c39e17801e069797860e173292e3ee94886445b095375f616617R22-R36">wp-content/themes/woosonic/apis/reviews/admin-metabox.php [22-36]</a>
</summary>



```php
    $stats = $wpdb->get_row($wpdb->prepare(
        "SELECT 
            AVG(rating) as average_rating,
            COUNT(*) as total_reviews
        FROM pwa_product_reviews 
        WHERE product_id = %d",
        $product_id
    ));

    $reviews = $wpdb->get_results($wpdb->prepare(

 ... (clipped 5 lines)
```
</details>




### Solution Walkthrough:



#### Before:
```php
// wp-content/themes/woosonic/apis/reviews/functions.php
function add_product_review(WP_REST_Request $request) {
    global $wpdb;
    // ... validation ...
    $wpdb->insert(
        'pwa_product_reviews',
        array(
            'product_id' => $product_id,
            'customer_id' => $customer_id,
            'rating' => intval($rating),
            'review_text' => sanitize_textarea_field($review_text)
        )
    );
    // ...
}

// wp-content/themes/woosonic/apis/reviews/routes.php
register_rest_route('reviews', '/add', ['methods' => 'POST', 'callback' => 'add_product_review']);

```



#### After:
```php
// Using native WordPress/WooCommerce functions
function add_product_review_native(WP_REST_Request $request) {
    // ... validation ...
    $comment_data = [
        'comment_post_ID' => $product_id,
        'comment_author'   => $user->display_name,
        'comment_author_email' => $user->user_email,
        'comment_content'  => $review_text,
        'user_id'          => $customer_id,
        'comment_type'     => 'review',
        'comment_approved' => 1,
    ];
    $comment_id = wp_insert_comment($comment_data);
    update_comment_meta($comment_id, 'rating', $rating);
    // No need for custom routes, can extend WooCommerce's core REST API
}

```




<details><summary>Suggestion importance[1-10]: 10</summary>

__

Why: The suggestion correctly identifies a major architectural flaw; reimplementing a core WooCommerce feature from scratch negatively impacts maintainability, security, and compatibility with the WordPress ecosystem.


</details></details></td><td align=center>High

</td></tr><tr><td rowspan=3>Security</td>
<td>



<details><summary>Restrict review deletion to authorized users</summary>

___

**Change the permission callback for deleting reviews from <code>__return_true</code> to a <br>function that checks if the user has <code>edit_products</code> capabilities to prevent <br>unauthorized deletions.**

[wp-content/themes/woosonic/apis/reviews/routes.php [24-29]](https://github.com/mitchdesigns-com/AR-koueider/pull/36/files#diff-a7a232a32fdad0395ce89ed138e13f9fe75a934a082a48679c4f00dd489db1fcR24-R29)

```diff
 // Delete Review
 register_rest_route('reviews', '/delete', array(
     'methods' => 'DELETE',
     'callback' => 'delete_product_review',
-    'permission_callback' => '__return_true',
+    'permission_callback' => function () {
+        return current_user_can('edit_products');
+    },
 ));
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=1 -->


<details><summary>Suggestion importance[1-10]: 10</summary>

__

Why: The suggestion correctly identifies a critical security vulnerability that allows any user to delete reviews, and provides a robust fix by checking for appropriate user capabilities.

</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Restrict review editing to authorized users</summary>

___

**Change the permission callback for editing reviews from <code>__return_true</code> to a <br>custom function that verifies the user is either the review's author or an <br>administrator.**

[wp-content/themes/woosonic/apis/reviews/routes.php [17-22]](https://github.com/mitchdesigns-com/AR-koueider/pull/36/files#diff-a7a232a32fdad0395ce89ed138e13f9fe75a934a082a48679c4f00dd489db1fcR17-R22)

```diff
 // Edit Review
 register_rest_route('reviews', '/edit', array(
     'methods' => 'PUT',
     'callback' => 'edit_product_review',
-    'permission_callback' => '__return_true',
+    'permission_callback' => function ($request) {
+        global $wpdb;
+        $review_id = $request->get_param('review_id');
+        if (empty($review_id)) {
+            return false;
+        }
+        $review_author_id = $wpdb->get_var($wpdb->prepare("SELECT customer_id FROM pwa_product_reviews WHERE id = %d", $review_id));
+        return get_current_user_id() == $review_author_id || current_user_can('manage_options');
+    },
 ));
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=2 -->


<details><summary>Suggestion importance[1-10]: 10</summary>

__

Why: The suggestion correctly identifies a critical security vulnerability that allows any user to edit any review, and provides a comprehensive fix to restrict this action to the review author or an admin.

</details></details></td><td align=center>High

</td></tr><tr><td>



<details><summary>Add authentication to review submission</summary>

___

**Change the permission callback for adding reviews from <code>__return_true</code> to <br><code>is_user_logged_in</code> to prevent unauthenticated submissions.**

[wp-content/themes/woosonic/apis/reviews/routes.php [3-8]](https://github.com/mitchdesigns-com/AR-koueider/pull/36/files#diff-a7a232a32fdad0395ce89ed138e13f9fe75a934a082a48679c4f00dd489db1fcR3-R8)

```diff
 // Add Review
 register_rest_route('reviews', '/add', array(
     'methods' => 'POST',
     'callback' => 'add_product_review',
-    'permission_callback' => '__return_true',
+    'permission_callback' => 'is_user_logged_in',
 ));
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=3 -->


<details><summary>Suggestion importance[1-10]: 9</summary>

__

Why: The suggestion correctly identifies a security vulnerability where unauthenticated users can add reviews, and proposes a valid fix using `is_user_logged_in`.

</details></details></td><td align=center>High

</td></tr><tr><td rowspan=1>Possible issue</td>
<td>



<details><summary>Fix incorrect database insert parameters</summary>

___

**Correct the format specifiers array in the <code>$wpdb->insert</code> call to match the <br>number and data types of the columns being inserted.**

[wp-content/themes/woosonic/apis/reviews/functions.php [27-36]](https://github.com/mitchdesigns-com/AR-koueider/pull/36/files#diff-6be23b0c6ae1be26c27a7220819f40904a472e5a8179f536e4b3472da6fed76aR27-R36)

```diff
 $result = $wpdb->insert(
     'pwa_product_reviews',
     array(
         'product_id' => $product_id,
         'customer_id' => $customer_id,
         'rating' => intval($rating),
         'review_text' => sanitize_textarea_field($review_text)
     ),
-    array('%d', '%d', '%s', '%s', '%d', '%s')
+    array('%d', '%d', '%d', '%s')
 );
```


- [ ] **Apply / Chat** <!-- /improve --apply_suggestion=4 -->


<details><summary>Suggestion importance[1-10]: 10</summary>

__

Why: The suggestion correctly identifies a bug in the `$wpdb->insert` call where the number and types of format specifiers do not match the data, which would cause a fatal error.

</details></details></td><td align=center>High

</td></tr>
<tr><td align="center" colspan="2">

- [ ] Update <!-- /improve_multi --more_suggestions=true -->

</td><td></td></tr></tbody></table>
