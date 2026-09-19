# إنشاء API للوصفات

- **المشروع:** -Users-yossefashraf-Documents-CodexMitchDesigns-AbuAuf
- **الجلسة:** `7fb092cf-c60b-4121-b9f8-beefdc170a38`
- **من:** 2026-07-28T08:58:28.854Z → 2026-08-20T11:50:27.830Z
- **الرسائل:** 105

---

## 👤 إنت

wp-content/themes/woosonic
انا عاوز api ال Recipe

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -ril \"recipe\" /Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic --include=\"*.php\" | head -50"
}
```

<sub>↳ نتيجة أداة:</sub>

```
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/functions.php
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/theme-functions/customPost/recipes.php
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/theme-functions/panels/pwaEmails/createsend-php-master/csrest_transactional_classicemail.php
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/theme-functions/customFields/productFields/productFields.php
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/theme-functions/customFields/translations/metabox.php
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/theme-functions/customFields/seo/metabox.php
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/api-loader.php
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/recipes/routes.php
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/recipes/functions.php
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/pages/functions.php
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/post-type/functions.php
```

## 🤖 كلود

Found it. Let me look at the recipes API routes and functions files.

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/recipes/routes.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	add_action('rest_api_init', function () {
3		register_rest_route('apis/v2', 'recipe/add', [
4			'methods' => 'POST',
5			'callback' => 'add_recipe_callback',
6			'permission_callback' => function () {
7				return is_user_logged_in();
8			}
9		]);
10		
11		register_rest_route('apis/v2', 'recipe/get', [
12			'methods' => 'GET',
13			'callback' => 'get_user_recipe_callback',
14			'permission_callback' => function () {
15				return is_user_logged_in();
16			}
17		]);
18		
19		register_rest_route('apis/v2', 'recipe/remove/(?P<recipe_id>\d+)', [
20			'methods' => 'DELETE',
21			'callback' => 'remove_recipe_callback',
22			'permission_callback' => function () {
23				return is_user_logged_in();
24			}
25		]);
26	});
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/recipes/functions.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	function add_recipe_callback(WP_REST_Request $request): WP_REST_Response
4	{
5		// Check if the user is logged in
6		if (!is_user_logged_in()) {
7			return new WP_REST_Response([
8				'status' => 'error',
9				'msg' => 'User not logged in.'
10			], 401);
11		}
12		
13		// Get current user ID
14		$current_user_id = get_current_user_id();
15		
16		// Get and validate recipe IDs from request
17		$data = $request->get_json_params();
18		if (!isset($data['recipes']) || !is_array($data['recipes'])) {
19	        $errors = 'recipes IDs not found';
20	        return call_response(400,[] ,$errors, "Invalid recipes format. Expecting an array of recipe IDs.");
21		}
22		
23		// Initialize response structure
24		$response = [
25			'added' => [],
26			'already_exists' => []
27		];
28		
29		// Process each recipe
30		foreach ($data['recipes'] as $recipe_id) {
31			// Validate recipe ID
32			if (!is_numeric($recipe_id)) {
33				continue;
34			}
35			
36			$recipe_id = intval($recipe_id);
37			
38			// Check if recipe is already in the user's wishlist
39			if (!recipe_exists($current_user_id, $recipe_id)) {
40				// Add recipe to the wishlist
41				add_new_recipe($current_user_id, $recipe_id);
42				$response['added'][] = $recipe_id;
43			} else {
44				$response['already_exists'][] = $recipe_id;
45			}
46		}
47	    return call_response(200,$response, mass:"Success");
48	}
49	
50	function get_user_recipe_callback(WP_REST_Request $request): WP_REST_Response
51	{
52		global $wpdb;
53	    $recipes = [];
54		// Check if the user is logged in
55		if (!is_user_logged_in()) {
56			return new WP_REST_Response([
57				'status' => 401,
58				'data' => [
59					'status' => 'error',
60					'msg' => 'User not logged in.'
61				]
62			], 401);
63		}
64		
65		$current_user_id = get_current_user_id();
66	    $recipe_ids = $wpdb->get_col("SELECT recipe_id FROM pwa_account_recipes WHERE user_id = {$current_user_id}");
67	    $metas = $request['extra_fields'] ?? [];
68	    
69	    $args = [
70	        'post_type' => 'recipe',
71	        'post__in' => $recipe_ids,
72	        'posts_per_page' => count($recipe_ids)
73	    ];
74	
75	    $the_query = new WP_Query($args);
76	    if ($the_query->have_posts()) {
77	        while ($the_query->have_posts()) {
78	            $the_query->the_post();
79	            $recipe_id = get_the_ID();
80	            $title_ar_value = get_post_meta($recipe_id, 'title_ar', true);
81	            $desc_ar_value = get_post_meta($recipe_id, 'desc_ar', true);
82	
83	            $extra_data = [];
84	            foreach ($metas as $meta) {
85	                $extra_data[$meta] = get_post_meta($recipe_id, $meta, true);
86	            }
87	            $recipes[] = [
88	                'ID' => $recipe_id,
89	                'slug' => basename(get_permalink($recipe_id)),
90	                'title' => get_the_title(),
91	                'content' => get_the_content(),
92	                'ar_title' => $title_ar_value,
93	                'ar_content' => $desc_ar_value,
94	                'extra_data' => $extra_data,
95	                "created_time" => get_the_date(),
96	                'image' => wp_get_attachment_image_src(get_post_thumbnail_id($recipe_id), 'full')[0] ?? ''
97	            ];
98	        }
99	    }
100	
101	    return call_response(200,$recipes, mass:"Success");
102	}
103	
104	function remove_recipe_callback(WP_REST_Request $request): WP_REST_Response
105	{
106		if (!is_user_logged_in()) {
107			return new WP_REST_Response([
108				'status' => 'error',
109				'msg' => 'User not logged in.'
110			], 401);
111		}
112		
113		$current_user_id = get_current_user_id();
114		$recipe_id = (int) $request['recipe_id']; // Get recipe ID from the URL
115		
116		if (empty($recipe_id)) {
117			return new WP_REST_Response([
118				'status' => 'error',
119				'msg' => 'Invalid recipe ID.'
120			], 400);
121		}
122		
123		global $wpdb;
124		$response = [
125			'removed' => [],
126			'recipe_id_not_found' => []
127		];
128		
129		if (recipe_exists($current_user_id, $recipe_id)) {
130	        remove_recipe($current_user_id, $recipe_id);
131			$response['removed'][] = $recipe_id;
132		} else {
133			$response['recipe_id_not_found'][] = $recipe_id;
134			$response['msg'] = 'recipe not found in the wishlist.';
135		}
136	
137	    return call_response(200,$response, "Success");	
138		return new WP_REST_Response([
139			'status' => 200,
140			'data' => $response
141		], 200);
142	}
143	
144	/**
145	 * Check if a recipe already exists in the user's wishlist
146	 *
147	 * @param  int  $user_id
148	 * @param  int  $recipe_id
149	 * @return bool
150	 */
151	function recipe_exists($user_id, $recipe_id): bool
152	{
153		global $wpdb;
154		return (bool) $wpdb->get_var($wpdb->prepare(
155			"SELECT ID FROM pwa_account_recipes WHERE user_id = %d AND recipe_id = %d",
156			$user_id,
157			$recipe_id
158		));
159	}
160	
161	function add_new_recipe($current_user_id,$recipe_id){
162		global $wpdb;
163		$wpdb->insert('pwa_account_recipes', [
164			'user_id'    => $current_user_id,
165			'recipe_id' => $recipe_id
166		]);
167	}
168	
169	function remove_recipe($current_user_id,$recipe_id){
170		global $wpdb;
171	    $wpdb->delete('pwa_account_recipes', [
172	        'user_id' => $current_user_id,
173	        'recipe_id' => $recipe_id
174	    ]);
175	}
176	
```

## 🤖 كلود

وجدت API الـ Recipe الخاص بالثيم. هذا API مسؤول عن "المفضلة" (wishlist) الخاصة بالوصفات لكل مستخدم، وليس عن جلب كل الوصفات بشكل عام. الـ endpoints موجودة في namespace `apis/v2`:

## Endpoints المتاحة

| Method | Endpoint | الوظيفة | الصلاحية |
|---|---|---|---|
| POST | `/wp-json/apis/v2/recipe/add` | إضافة وصفة/وصفات لمفضلة المستخدم | لازم يكون مسجل دخول |
| GET | `/wp-json/apis/v2/recipe/get` | جلب الوصفات المحفوظة في مفضلة المستخدم | لازم يكون مسجل دخول |
| DELETE | `/wp-json/apis/v2/recipe/remove/{recipe_id}` | حذف وصفة من المفضلة | لازم يكون مسجل دخول |

### تفاصيل كل واحد

**1. إضافة (`POST recipe/add`)** — [functions.php:3-48](wp-content/themes/woosonic/includes/api/recipes/functions.php#L3-L48)
- Body: `{"recipes": [123, 456]}` (array of recipe IDs)
- الرد: `{added: [...], already_exists: [...]}`

**2. جلب (`GET recipe/get`)** — [functions.php:50-102](wp-content/themes/woosonic/includes/api/recipes/functions.php#L50-L102)
- بيرجع كل الوصفات المحفوظة عند المستخدم الحالي من جدول `pwa_account_recipes`
- ممكن تبعت `extra_fields` كـ query param عشان تجيب meta fields إضافية
- كل وصفة بترجع: `ID, slug, title, content, ar_title, ar_content, extra_data, created_time, image`

**3. حذف (`DELETE recipe/remove/{recipe_id}`)** — [functions.php:104-142](wp-content/themes/woosonic/includes/api/recipes/functions.php#L104-L142)

### ملاحظة أمان
سطر [functions.php:66](wp-content/themes/woosonic/includes/api/recipes/functions.php#L66) فيه SQL injection محتمل — الكود بيحط `$current_user_id` مباشرة جوه الكويري بدون `$wpdb->prepare`:
```php
$recipe_ids = $wpdb->get_col("SELECT recipe_id FROM pwa_account_recipes WHERE user_id = {$current_user_id}");
```
وإن كان `$current_user_id` جاي من `get_current_user_id()` (يعني آمن نسبيًا لأنه integer من WordPress نفسه)، إلا إنها مش practice سليمة مقارنة بباقي الكود اللي بيستخدم `$wpdb->prepare` صح (زي `recipe_exists`). تحب أصلحها؟

<sub>⚙️ [system] subtype=stop_hook_summary level=suggestion ctx=</sub>

## 👤 إنت

انا عاوز recipe

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/theme-functions/customPost/recipes.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	function create_recipe_post_type()
3	{
4	    $labels = array(
5	        'name' => 'Recipes',
6	        'singular_name' => 'Recipe',
7	        'menu_name' => 'Recipes',
8	        'name_admin_bar' => 'Recipe',
9	        'add_new' => 'Add New',
10	        'add_new_item' => 'Add New Recipe',
11	        'new_item' => 'New Recipe',
12	        'edit_item' => 'Edit Recipe',
13	        'view_item' => 'View Recipe',
14	        'all_items' => 'All Recipes',
15	        'search_items' => 'Search Recipes',
16	        'parent_item_colon' => 'Parent Recipes:',
17	        'not_found' => 'No recipes found.',
18	        'not_found_in_trash' => 'No recipes found in Trash.'
19	    );
20	
21	    $args = array(
22	        'labels' => $labels,
23	        'public' => true,
24	        'publicly_queryable' => true,
25	        'show_ui' => true,
26	        'show_in_menu' => true,
27	        'query_var' => true,
28	        'rewrite' => array('slug' => 'recipe'),
29	        'capability_type' => 'post',
30	        'has_archive' => true,
31	        'hierarchical' => false,
32	        'menu_position' => null,
33	        'supports' => array('title', 'editor', 'thumbnail')
34	    );
35	
36	    register_post_type('recipe', $args);
37	}
38	
39	add_action('init', 'create_recipe_post_type');
40	
41	add_action('add_meta_boxes', 'add_recipe_custom_fields');
42	function add_recipe_custom_fields()
43	{
44	    add_meta_box('recipe_custom_fields_meta_box', 'Recipe Data', 'render_recipe_custom_fields_meta_box', 'recipe',
45	        'normal', 'high');
46	}
47	
48	
49	function render_recipe_custom_fields_meta_box($post)
50	{
51	    $prep_time_value = get_post_meta($post->ID, 'prep_time', true);
52	    $cooking_time_value = get_post_meta($post->ID, 'cooking_time', true);
53	    $total_time_value = get_post_meta($post->ID, 'total_time', true);
54	    $persons_value = get_post_meta($post->ID, 'persons', true);
55	
56	    echo '<div>
57	            <label for="prep_time" style="display: block; margin-bottom: 5px; font-weight: bold;">Preparation Time:</label>';
58	    echo '<input type="text" id="prep_time" name="prep_time" style="width: 100%; padding: 5px; margin-bottom: 10px;" value="'.esc_attr($prep_time_value).'" /></div>';
59	
60	    echo '<div>
61	            <label for="cooking_time" style="display: block; margin-bottom: 5px; font-weight: bold;">Cooking Time:</label>';
62	    echo '<input type="text" id="cooking_time" name="cooking_time" style="width: 100%; padding: 5px; margin-bottom: 10px;" value="'.esc_attr($cooking_time_value).'" /></div>';
63	
64	    echo '<div>
65	            <label for="total_time" style="display: block; margin-bottom: 5px; font-weight: bold;">Total Time:</label>';
66	    echo '<input type="text" id="total_time" name="total_time" style="width: 100%; padding: 5px; margin-bottom: 10px;" value="'.esc_attr($total_time_value).'" /></div>';
67	
68	    echo '<div>
69	            <label for="persons" style="display: block; margin-bottom: 5px; font-weight: bold;">Persons Time:</label>';
70	    echo '<input type="text" id="persons" name="persons" style="width: 100%; padding: 5px; margin-bottom: 10px;" value="'.esc_attr($persons_value).'" /></div>';
71	}
72	
73	add_action('save_post', 'save_recipe_meta_box');
74	
75	function save_recipe_meta_box($post_id)
76	{
77	    if (isset($_POST['prep_time'])) {
78	        $prep_time_value = sanitize_text_field($_POST['prep_time']);
79	        update_post_meta($post_id, 'prep_time', $prep_time_value);
80	    }
81	    if (isset($_POST['cooking_time'])) {
82	        $cooking_time_value = sanitize_text_field($_POST['cooking_time']);
83	        update_post_meta($post_id, 'cooking_time', $cooking_time_value);
84	    }
85	    if (isset($_POST['total_time'])) {
86	        $total_value = sanitize_text_field($_POST['total_time']);
87	        update_post_meta($post_id, 'total_time', $total_value);
88	    }
89	    if (isset($_POST['persons'])) {
90	        $persons_value = sanitize_text_field($_POST['persons']);
91	        update_post_meta($post_id, 'persons', $persons_value);
92	    }
93	}
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/post-type/functions.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	function get_post_by_slug_and_type(WP_REST_Request $request)
4	{
5		$post_slug = sanitize_text_field($request->get_param('slug'));
6		$post_type = sanitize_text_field($request->get_param('type'));
7	
8		// cache key
9		$cache_key = 'api_post_by_slug_and_type_' . md5(serialize($request->get_param('slug'))) . '_' . md5(serialize($request->get_param('type')));
10	    $cached = get_transient($cache_key);
11		
12	    if ($cached !== false) {
13			return new WP_REST_Response(['status' => 200, 'data' => $cached], 200);
14	    }
15		
16		$post = get_page_by_path($post_slug, OBJECT, $post_type);
17		$thumbnail = get_attachment_metadata_by_id(get_post_thumbnail_id($post->ID));
18		if ($post) {
19			$data = [
20				'ID' => $post->ID,
21				'slug' => $post->post_name,
22				'title' => $post->post_title,
23				'content' => $post->post_content,
24				'created_time' => $post->post_date,
25				'image' => $thumbnail,
26				'ar_title' => get_post_meta($post->ID, 'title_ar', true),
27				'ar_content' => get_post_meta($post->ID, 'desc_ar', true),
28				'ar_short_desc' => get_post_meta($post->ID, 'short_desc_ar', true),
29			];
30			
31			if ($post_type === 'recipe') {
32				$recipe_data = [];
33				$recipe_data['steps_ar'] = get_post_meta($post->ID, 'steps_ar', true);
34				$recipe_data['steps_en'] = get_post_meta($post->ID, 'steps_en', true);
35				$recipe_data['ingredients_ar'] = get_post_meta($post->ID, 'ingredients_ar', true);
36				$recipe_data['ingredients_en'] = get_post_meta($post->ID, 'ingredients_en', true);
37				$recipe_data['prep_time'] = get_post_meta($post->ID, 'prep_time', true);
38				$recipe_data['cooking_time'] = get_post_meta($post->ID, 'cooking_time', true);
39				$recipe_data['total_time'] = get_post_meta($post->ID, 'total_time', true);
40				$recipe_data['persons'] = get_post_meta($post->ID, 'persons', true);
41				
42				$data['recipe_data'] = $recipe_data;
43			}
44			
45			$data['seo'] = [
46				'focus_keywords_ar' => get_post_meta($post->ID, "focus_keywords_ar", true),
47				'meta_desc_ar' => get_post_meta($post->ID, "meta_desc_ar", true),
48				'meta_title_ar' => get_post_meta($post->ID, "meta_title_ar", true),
49				'meta_title_en' => get_post_meta($post->ID, "rank_math_title", true),
50				'meta_desc_en' => get_post_meta($post->ID, "rank_math_description", true),
51				'focus_keywords_en' => get_post_meta($post->ID, "rank_math_focus_keyword", true),
52				'og_image' => $thumbnail['src']
53			];
54					
55			// Set the transient cache for 30 days
56			set_transient($cache_key, $data, 60 * 60 * 24 * 30); // 30 days cache
57			return new WP_REST_Response(['data' => $data, 'status' => 'success'], 200);
58		}
59		
60		return new WP_REST_Response(['message' => 'No Post Found'], 404);
61	}
62	
63	function get_posts_callback(WP_REST_Request $request): WP_REST_Response
64	{
65	    // Build stable cache key
66		// Get parameters
67	    $post_type = sanitize_text_field($request->get_param('post_type') ?? 'post');
68	    $page = max(1, (int) $request->get_param('page'));
69	    $posts_per_page = (int) ($request->get_param('posts_per_page') ?? 10);
70	    $excluded_slugs = sanitize_text_field($request->get_param('excluded_slugs') ?? '');
71	    $extra_fields = $request->get_param('extra_fields') ?? [];
72	    $country = sanitize_text_field($request->get_param('country') ?? 'Egypt');
73	
74	    // $cache_key = "api_$post_type" . md5(wp_json_encode(compact('post_type', 'page', 'posts_per_page', 'excluded_slugs', 'extra_fields', 'country')));
75	    
76		$cache_version = get_api_cache_version();
77	
78		$cache_key = "api_{$post_type}_v{$cache_version}_" . md5(
79			wp_json_encode(compact('post_type', 'page', 'posts_per_page', 'excluded_slugs', 'extra_fields', 'country'))
80		);
81	
82		// Check cache
83	    $cached = get_transient($cache_key);
84	    if ($cached !== false) {
85	        return new WP_REST_Response($cached, 200);
86	    }
87	
88	    // Ensure extra_fields is array
89	    if (!is_array($extra_fields)) {
90	        $extra_fields = explode(',', $extra_fields);
91	    }
92	
93	    // Handle excluded posts
94	    $excluded_ids = [];
95	    if (!empty($excluded_slugs)) {
96	        $excluded_post = get_page_by_path($excluded_slugs, OBJECT, $post_type);
97	        if ($excluded_post) {
98	            $excluded_ids[] = $excluded_post->ID;
99	        }
100	    }
101	
102	    // Query args
103	    $args = [
104	        'post_type' => $post_type,
105	        'post_status' => 'publish',
106	        'posts_per_page' => $posts_per_page,
107	        'paged' => $page,
108	        'post__not_in' => $excluded_ids,
109	        'update_post_meta_cache' => true,
110	        'update_post_term_cache' => true,
111	        'no_found_rows' => false
112	    ];
113	
114	    // Country filtering
115	    if (in_array($post_type, ['blog', 'post'])) {
116	        $args['meta_query'] = [
117	            'relation' => 'OR',
118	            [
119	                'key' => 'country',
120	                'value' => $country,
121	                'compare' => '='
122	            ],
123	            [
124	                'key' => 'country',
125	                'value' => 'BOTH',
126	                'compare' => '='
127	            ]
128	        ];
129	    }
130	
131	    $posts_query = new WP_Query($args);
132	    $posts = $posts_query->posts;
133	
134	    if (!is_array($posts)) {
135	        return new WP_REST_Response([
136	            'error' => 'Posts query did not return an array'
137	        ], 500);
138	    }
139	
140	    $data = [];
141	
142	    foreach ($posts as $post) {
143	
144	        $post_data = [
145	            'ID' => $post->ID,
146	            'slug' => $post->post_name,
147	            'title' => $post->post_title,
148	            'short_desc' => $post->post_excerpt,
149	            'ar_title' => get_post_meta($post->ID, 'title_ar', true),
150	            'created_time' => $post->post_date,
151	            'image' => get_attachment_metadata_by_id(get_post_thumbnail_id($post->ID)),
152	            'country' => get_post_meta($post->ID, 'country', true),
153	            'ar_short_desc' => get_post_meta($post->ID, 'short_desc_ar', true),
154	        ];
155	
156	        // Extra meta fields
157	        if (!empty($extra_fields)) {
158	            foreach ($extra_fields as $meta_key) {
159	                $post_data['extra_data'][$meta_key] = get_post_meta($post->ID, $meta_key, true);
160	            }
161	        }
162	
163	        // Content fields
164	        if (in_array($post_type, ['recipe', 'faq'], true)) {
165	            $post_data['content'] = $post->post_content;
166	            $post_data['content_ar'] = get_post_meta($post->ID, 'desc_ar', true);
167	        }
168	
169	        // FAQ taxonomy
170	        if ($post_type === 'faq') {
171	            $terms = wp_get_post_terms($post->ID, 'faq_category');
172	
173	            if (!empty($terms)) {
174	                $term = $terms[0];
175	
176	                $post_data['category'] = [
177	                    'name_en' => $term->name,
178	                    'name_ar' => get_term_meta($term->term_id, 'term_arabic_title', true)
179	                ];
180	            }
181	        }
182	
183	        $data[] = $post_data;
184	    }
185	
186	    // Final response payload
187	    $response_data = [
188	        'posts' => $data,
189	        'pagination' => [
190	            'total' => (int) $posts_query->found_posts,
191	            'total_pages' => (int) $posts_query->max_num_pages,
192	            'current_page' => (int) $page,
193	            'posts_per_page' => (int) $posts_per_page
194	        ]
195	    ];
196	
197	    // Cache full response
198	    set_transient($cache_key, $response_data, DAY_IN_SECONDS);
199	
200	    return new WP_REST_Response($response_data, 200);
201	}
202	
203	function get_branches_callback(WP_REST_Request $request): WP_REST_Response
204	{
205		// Sanitize the 'page' parameter to ensure it is a positive integer
206	    $page = max(1, absint($request->get_param('page')));
207	    
208	    // Sanitize the 'posts_per_page' parameter to ensure it is a positive integer
209	    $posts_per_page = absint($request->get_param('posts_per_page') ?? 10);
210		
211		$excluded_ids = [];
212		if (!empty($excluded_slugs)) {
213			$excluded_post = get_page_by_path($excluded_slugs, OBJECT, 'post');
214			if ($excluded_post) {
215				$excluded_ids[] = $excluded_post->ID;
216			}
217		}
218		
219		$args = array(
220			'post_type' => 'branch',
221			'post_status' => 'publish',
222			'posts_per_page' => - 1,
223			'post__not_in' => $excluded_ids,
224		);
225		
226		if (!empty($country)) {
227			$args['meta_query'] = array(
228				array(
229					'key' => 'country',
230					'value' => $country,
231					'compare' => '=',
232				),
233			);
234		}
235		
236		$branches_query = new WP_Query($args);
237		$all_branches = $branches_query->posts;
238		
239		$cities = [];
240		
241		foreach ($all_branches as $branch) {
242			$branch_city_terms = wp_get_post_terms($branch->ID, 'branch-city');
243			// var_dump($branch_city_terms);die;
244			if (!empty($branch_city_terms) && !is_wp_error($branch_city_terms)) {
245				$city_term = $branch_city_terms[0];
246				$city_slug = $city_term->slug;
247				
248				if (!isset($cities[$city_slug])) {
249					$cities[$city_slug] = [
250						'id' => $city_term->term_id,
251						'name' => $city_term->name,
252						'name_ar' => get_term_meta($city_term->term_id, 'branch_city_arabic_name', true) ?: '',
253						'branches' => [],
254					];
255				}
256				
257				$branch_data = [
258					'ID' => $branch->ID,
259					'slug' => $branch->post_name,
260					'title' => $branch->post_title,
261					'short_desc' => $branch->post_excerpt,
262					'ar_title' => get_post_meta($branch->ID, 'title_ar', true),
263					'created_time' => $branch->post_date,
264					'image' => wp_get_attachment_image_src(get_post_thumbnail_id($branch->ID), 'full')[0] ?? '',
265					'country' => get_post_meta($branch->ID, 'country', true),
266					'ar_short_desc' => get_post_meta($branch->ID, 'short_desc_ar', true),
267					'address_ar' => get_post_meta($branch->ID, 'address_ar', true),
268					'address_en' => get_post_meta($branch->ID, 'address', true),
269					'type' => get_post_meta($branch->ID, 'type', true),
270					'name' => get_post_meta($branch->ID, 'name', true),
271					'name_ar' => get_post_meta($branch->ID, 'name_ar', true),
272					'phone' => get_post_meta($branch->ID, 'phone', true),
273					'location' => get_post_meta($branch->ID, 'location', true),
274					'city' => $city_term->name,
275				];
276				
277				$cities[$city_slug]['branches'][] = $branch_data;
278			}
279		}
280		
281		$data = array_values($cities);
282		
283		if (empty($data)) {
284			return new WP_REST_Response(['message' => 'No branches found.'], 404);
285		}
286		
287		return new WP_REST_Response(['data' => $data, 'status' => 'success'], 200);
288	}
289	
290	function get_branches_callback_new(WP_REST_Request $request) {
291		$country = $request['country'];
292		// Ensure 'excluded_slugs' is retrieved and sanitized
293		// get_branches_callback_new
294		// 
295	
296		$excluded_slugs = sanitize_text_field($request->get_param('excluded_slugs'));
297		$excluded_ids = [];
298	
299		if (!empty($excluded_slugs)) {
300	        $excluded_post = get_page_by_path($excluded_slugs, OBJECT, 'branch');
301			if ($excluded_post) {
302				$excluded_ids[] = $excluded_post->ID;
303			}
304		}
305		
306		$args = array(
307			'post_type' => 'branch',
308			'post_status' => 'publish',
309	        'posts_per_page' => -1,
310			'post__not_in' => $excluded_ids,
311		);
312		
313		if (!empty($country)) {
314			$args['meta_query'] = array(
315				array(
316					'key' => 'country',
317					'value' => $country,
318					'compare' => '=',
319				),
320			);
321		}
322		
323		$branches_query = new WP_Query($args);
324		$all_branches = $branches_query->posts;
325	    $branch_data = [];
326	
327		foreach ($all_branches as $branch) {
328	        $city_term = wp_get_post_terms($branch->ID, 'branch-city')[0] ?? null;
329	
330			$branch_data[] = [
331				'ID' => $branch->ID,
332				'name' => get_post_meta($branch->ID, 'name', true),
333				'name_ar' => get_post_meta($branch->ID, 'name_ar', true),
334				'country' => get_post_meta($branch->ID, 'country', true),
335				'address_ar' => get_post_meta($branch->ID, 'address_ar', true),
336				'address_en' => get_post_meta($branch->ID, 'address', true),
337				'type' => get_post_meta($branch->ID, 'type', true),
338				'phone' => get_post_meta($branch->ID, 'phone', true),
339				'location' => get_post_meta($branch->ID, 'location', true),
340				'city' => $city_term ? $city_term->name : '',
341				'city_ar' =>  $city_term ? get_field('branch_city_arabic_name', $city_term->taxonomy . '_' . $city_term->term_id) : '',
342				'area' => get_post_meta($branch->ID, 'area', true),
343				'area_ar' => get_post_meta($branch->ID, 'area_ar', true),
344				'is_temporarily_closed' => get_post_meta($branch->ID, 'is_temporarily_closed', true) === 'on',
345			];
346		}
347	
348		return new WP_REST_Response([
349			'message' => 'branches_retrieved_successfully',
350			'data' => $branch_data,
351		], 200);
352	}
353	
354	function get_testimonials_callback(WP_REST_Request $request)
355	{
356		$page = max(1, (int) $request->get_param('page'));
357		$posts_per_page = (int) ($request->get_param('posts_per_page') ?? 10);
358		
359		$args = [
360			'post_type' => 'testimonial',
361			'post_status' => 'publish',
362			'posts_per_page' => $posts_per_page,
363			'paged' => $page,
364		];
365		
366		$testimonials_query = new WP_Query($args);
367		$testimonials = $testimonials_query->posts;
368		if (!is_array($testimonials)) {
369			return new WP_REST_Response([
370				'error' => 'Testimonials query did not return an array',
371				'posts_query' => $testimonials
372			], 500);
373		}
374		$data = [];
375		foreach ($testimonials as $testimonial) {
376			$testimonial_data = get_field('data', $testimonial->ID);
377	
378			$data[] = [
379				'testimonial_name' => $testimonial->post_name,
380				'testimonial_data' => $testimonial_data,
381				'published_at' => get_post_time('Y-m-d H:i:s', true, $testimonial, false),
382			];
383		}
384		
385		return new WP_REST_Response([
386			'data' => $data,
387			'pagination' => [
388				'total' => $testimonials_query->found_posts,
389				'total_pages' => $testimonials_query->max_num_pages,
390				'current_page' => (int) $page,
391				'posts_per_page' => $posts_per_page,
392			]
393		], 200);
394	}
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rn \"get_posts_callback\\|get_post_by_slug_and_type\\|register_rest_route\" /Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/post-type/ /Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/api-loader.php 2>/dev/null"
}
```

<sub>↳ نتيجة أداة:</sub>

```
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/post-type/functions.php:3:function get_post_by_slug_and_type(WP_REST_Request $request)
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/post-type/functions.php:63:function get_posts_callback(WP_REST_Request $request): WP_REST_Response
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/post-type/routes.php:3:	register_rest_route('apis/v2', 'post', array(
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/post-type/routes.php:5:		'callback' => 'get_post_by_slug_and_type',
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/post-type/routes.php:23:	register_rest_route('apis/v2', 'posts', array(
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/post-type/routes.php:25:		'callback' => 'get_posts_callback',
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/post-type/routes.php:30:	register_rest_route('apis/v2', 'branches', array(
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/post-type/routes.php:36:	register_rest_route('apis/v2', 'branches-new', array(
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/post-type/routes.php:42:	register_rest_route('apis/v2', 'testimonials', array(
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/post-type/routes.php",
  "limit": 45
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	add_action('rest_api_init', function () {
3		register_rest_route('apis/v2', 'post', array(
4			'methods' => 'GET',
5			'callback' => 'get_post_by_slug_and_type',
6			'permission_callback' => '__return_true',
7			'args' => array(
8				'slug' => array(
9					'required' => true,
10					'validate_callback' => function ($param) {
11						return is_string($param);
12					},
13				),
14				'type' => array(
15					'required' => true,
16					'validate_callback' => function ($param) {
17						return post_type_exists($param);
18					},
19				),
20			),
21		));
22		
23		register_rest_route('apis/v2', 'posts', array(
24			'methods' => 'GET',
25			'callback' => 'get_posts_callback',
26			'permission_callback' => '__return_true',
27		));
28		
29		
30		register_rest_route('apis/v2', 'branches', array(
31			'methods' => 'GET',
32			'callback' => 'get_branches_callback',
33			'permission_callback' => '__return_true',
34		));
35		
36		register_rest_route('apis/v2', 'branches-new', array(
37			'methods' => 'GET',
38			'callback' => 'get_branches_callback_new',
39			'permission_callback' => '__return_true',
40		));
41		
42		register_rest_route('apis/v2', 'testimonials', array(
43			'methods' => 'GET',
44			'callback' => 'get_testimonials_callback',
45			'permission_callback' => '__return_true',
```

## 🤖 كلود

تمام، ده الـ API العام لجلب الـ Recipes (public، مش محتاج تسجيل دخول) — بيستخدم نفس الـ endpoints بتاعة أي custom post type لكن مع بيانات خاصة بالـ recipe.

## 1. جلب قائمة الوصفات (Listing)
**`GET /wp-json/apis/v2/posts?post_type=recipe`**

Query params:
| Param | افتراضي | الوصف |
|---|---|---|
| `post_type` | `post` | لازم تحطها `recipe` |
| `page` | 1 | رقم الصفحة |
| `posts_per_page` | 10 | عدد النتائج |
| `excluded_slugs` | - | استبعاد وصفة بالـ slug |
| `extra_fields` | - | meta keys إضافية عايز تجيبها (array أو comma-separated) |
| `country` | Egypt | مش مستخدم فعليًا للـ recipe (بس بتاع post/blog) |

كل عنصر بيرجع: `ID, slug, title, short_desc, ar_title, created_time, image, country, ar_short_desc, content, content_ar` (+ `extra_data` لو بعتت `extra_fields`).
الرد فيه كمان `pagination: {total, total_pages, current_page, posts_per_page}`.
مصدر: [functions.php:63-201](wp-content/themes/woosonic/includes/api/post-type/functions.php#L63-L201)

## 2. جلب وصفة واحدة بالتفصيل
**`GET /wp-json/apis/v2/post?slug={recipe-slug}&type=recipe`**

بيرجع بيانات الوصفة كاملة + `recipe_data` اللي فيها:
```
steps_ar, steps_en, ingredients_ar, ingredients_en, prep_time, cooking_time, total_time, persons
```
بالإضافة لـ `seo` object. النتيجة متخزنة (cached) لمدة 30 يوم عبر transient.
مصدر: [functions.php:3-61](wp-content/themes/woosonic/includes/api/post-type/functions.php#L3-L61)

---
كل الـ endpoints دي **public** (`permission_callback => __return_true`)، بعكس الـ wishlist API اللي شرحته قبل كده واللي محتاج تسجيل دخول.

هل تقصد الـ listing/detail API ده، ولا كنت عايز حاجة تانية (زي توثيق Postman أو اختبار الـ endpoint فعليًا)؟

## 👤 إنت

هل تقدر تحلل الكود الحالي عشان هنبدا تاسك

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -n \"recipe\" wp-content/themes/woosonic/functions.php; echo \"---api-loader---\"; cat wp-content/themes/woosonic/includes/api/api-loader.php; echo \"---call_response---\"; grep -rn \"function call_response\" wp-content/themes/woosonic/"
}
```

<sub>↳ نتيجة أداة:</sub>

```
13:require_once 'theme-functions/customPost/recipes.php';
---api-loader---
<?php
// Include all api routes and functions

/* --------------------------------------------------------------
* Endpoint cache — must load before the routes that opt into it
* --------------------------------------------------------------
*/
require_once 'core/cache/endpoint-cache.php';

/* --------------------------------------------------------------
* Shared request helpers
* --------------------------------------------------------------
*/
require_once 'core/helper/country.php';

/* --------------------------------------------------------------
* Products
* --------------------------------------------------------------
*/
require_once 'products/routes.php';
require_once 'products/helper-functions.php';
require_once 'products/functions.php';

/* --------------------------------------------------------------
* Stock controller
* --------------------------------------------------------------
*/
require_once 'stockController/routes.php';
require_once 'stockController/functions.php';

/* --------------------------------------------------------------
* Pages
* --------------------------------------------------------------
*/
require_once 'pages/routes.php';
require_once 'pages/functions.php';

/* --------------------------------------------------------------
* Post types
* --------------------------------------------------------------
*/
require_once 'post-type/routes.php';
require_once 'post-type/functions.php';

/* --------------------------------------------------------------
* AUTH
* --------------------------------------------------------------
*/
require_once 'auth/routes.php';
require_once 'auth/functions.php';


require_once 'wishlist/routes.php';
require_once 'wishlist/functions.php';

// Address
require_once 'address/routes.php';
require_once 'address/functions.php';

// Orders
require_once 'payment/MPGS/mpgs-capture.php';
require_once 'payment/Network/network-capture.php';
require_once 'orders/routes.php';
require_once 'orders/functions.php';
require_once 'orders/place-order.php';
require_once 'orders/payment-functions.php';
// require_once get_template_directory() . '/includes/api/orders/order-notification.php';


// Recipes
require_once 'recipes/routes.php';
require_once 'recipes/functions.php';

// Wallet
require_once 'wallet/routes.php';
require_once 'wallet/functions.php';

// newsletter
require_once 'newsletter/routes.php';
require_once 'newsletter/functions.php';

// My Account
require_once 'my-account/routes.php';
require_once 'my-account/functions.php';

// Dynamic Links
require_once 'dynamic-links/routes.php';
require_once 'dynamic-links/functions.php';

// CronJobs
require_once 'cronjobs/routes.php';
require_once 'cronjobs/functions.php';

// Coupon calculation
require_once 'coupons/routes.php';
require_once 'coupons/functions.php';

// Cart calculation
require_once 'Cart/routes.php';
require_once 'Cart/functions.php';

/* --------------------------------------------------------------
* AUTH
* --------------------------------------------------------------
*/
require_once get_template_directory() . '/includes/api/core/helper/call_response.php';
require_once get_template_directory() . '/includes/api/core/validations/auth.php';
require_once get_template_directory() . '/includes/api/core/helper/auth/auth.php';


/* --------------------------------------------------------------
* AUTH
* --------------------------------------------------------------
*/
require_once 'general/routes.php';
require_once 'general/functions.php';

require_once 'reviews/routes.php';
require_once 'reviews/functions.php';

// Tracking
require_once 'tracking/routes.php';
require_once 'tracking/functions.php';
require_once 'tracking/tiktok-functions.php';
require_once 'tracking/cape.php';
---call_response---
wp-content/themes/woosonic/includes/api/core/helper/call_response.php:3:function call_response($status = 200, $data = [], $error = null, $mass = null)
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/core/helper/call_response.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	function call_response($status = 200, $data = [], $error = null, $mass = null)
4	{
5	    $response = [
6	        'status' => $status,
7	        'data' => $data,
8	        'message' => $mass
9	    ];
10	
11	    if ($error) {
12	        $response['error'] = $error;
13	    }
14	    
15	    return new WP_REST_Response($response, $status);
16	}
17	
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -n \"title_ar\\|desc_ar\\|recipe\" wp-content/themes/woosonic/theme-functions/customFields/translations/metabox.php | head -30\necho \"---cache version---\"\ngrep -rn \"get_api_cache_version\" wp-content/themes/woosonic/includes/api/core/cache/endpoint-cache.php 2>/dev/null\necho \"---db table check---\"\ngrep -rn \"pwa_account_recipes\" wp-content/themes/woosonic/ 2>/dev/null | grep -v recipes/functions.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
41:        'recipe',
55:        'recipes_post_box',
57:        'render_recipes_post_box',
58:        'recipe',
97:    $title_ar_value = get_post_meta($post->ID, 'title_ar', true);
98:    $desc_ar_value = get_post_meta($post->ID, 'desc_ar', true);
99:    $short_desc_ar_value = get_post_meta($post->ID, 'short_desc_ar', true);
102:        <label for="title_ar" style="width: 35%"><?php _e('Title in Arabic', 'your-text-domain'); ?>:</label>
103:        <input type="text" name="title_ar" class="form-field" style="width: 100%" size="30" id="title_ar" value="<?php echo esc_attr($title_ar_value); ?>">
107:        <label for="desc_ar" style="width: 35%"><?php _e('Description in Arabic', 'your-text-domain'); ?>:</label>
108:        <?php wp_editor($desc_ar_value, 'desc_ar', array('textarea_rows' => 10)); ?>
111:        <label for="short_desc_ar" style="width: 35%"><?php _e('Short Description in Arabic', 'your-text-domain'); ?>:</label>
112:        <?php wp_editor($short_desc_ar_value, 'short_desc_ar', array('textarea_rows' => 5)); ?>
121:    if (isset($_POST['title_ar'])) {
122:        $title_value = wp_kses_post($_POST['title_ar']);
123:        update_post_meta($post_id, 'title_ar', $title_value);
125:    if (isset($_POST['desc_ar'])) {
126:        $desc_ar_value = wp_kses_post($_POST['desc_ar']);
127:        update_post_meta($post_id, 'desc_ar', $desc_ar_value);
129:    if (isset($_POST['short_desc_ar'])) {
130:        $short_desc_ar_value = wp_kses_post($_POST['short_desc_ar']);
131:        update_post_meta($post_id, 'short_desc_ar', $short_desc_ar_value);
137:function render_recipes_post_box($post)
174:function save_recipes_fields_value($post_id)
199:add_action('save_post', 'save_recipes_fields_value');
201:// Save translations fields for recipes
202:function my_custom_recipe_save_action($post_id)
204:    // Check if the post is of the "recipe" post type
205:    if ('recipe' === get_post_type($post_id)) {
221:add_action('save_post', 'my_custom_recipe_save_action');
---cache version---
---db table check---
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/theme-functions/customFields/translations/metabox.php",
  "offset": 130,
  "limit": 70
}
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rln \"CREATE TABLE\" wp-content/themes/woosonic/ 2>/dev/null\necho \"---\"\ngrep -rln \"pwa_account_recipes\\|dbDelta\" wp-content/themes/woosonic/ 2>/dev/null"
}
```

<sub>↳ نتيجة أداة:</sub>

```
---
wp-content/themes/woosonic/includes/api/recipes/functions.php
```

<sub>↳ نتيجة أداة:</sub>

```
130	        $short_desc_ar_value = wp_kses_post($_POST['short_desc_ar']);
131	        update_post_meta($post_id, 'short_desc_ar', $short_desc_ar_value);
132	    }
133	}
134	add_action('save_post_product', 'save_translation_fields_value');
135	
136	
137	function render_recipes_post_box($post)
138	{
139	    // Retrieve custom field value if it exists
140	    $steps_ar = get_post_meta($post->ID, 'steps_ar', true);
141	    $steps_en = get_post_meta($post->ID, 'steps_en', true);
142	    $url = get_post_meta($post->ID, 'url', true);
143	    $ingredients_ar = get_post_meta($post->ID, 'ingredients_ar', true);
144	    $ingredients_en = get_post_meta($post->ID, 'ingredients_en', true);
145	?>
146	
147	    <p style="display: flex;align-items: start;">
148	        <label for="url" style="width: 35%"><?php _e('URL:', 'your-text-domain'); ?>:</label>
149	        <input type="text" name="url" class="form-field" style="width: 100%" size="30" id="url" value="<?php echo esc_attr($url); ?>">
150	    </p>
151	
152	    <p style="display: flex;align-items: start;">
153	        <label for="ingredients_en" style="width: 35%"><?php _e('Ingredients EN:', 'your-text-domain'); ?>:</label>
154	        <?php wp_editor($ingredients_en, 'ingredients_en', array('textarea_rows' => 5)); ?>
155	    </p>
156	
157	    <p style="display: flex;align-items: start;">
158	        <label for="ingredients_ar" style="width: 35%"><?php _e('Ingredients AR:', 'your-text-domain'); ?>:</label>
159	        <?php wp_editor($ingredients_ar, 'ingredients_ar', array('textarea_rows' => 5)); ?>
160	    </p>
161	    <p style="display: flex;align-items: start;">
162	        <label for="steps_en" style="width: 35%"><?php _e('Steps EN:', 'your-text-domain'); ?>:</label>
163	        <?php wp_editor($steps_en, 'steps_en', array('textarea_rows' => 5)); ?>
164	    </p>
165	
166	    <p style="display: flex;align-items: start;">
167	        <label for="steps_ar" style="width: 35%"><?php _e('Steps AR:', 'your-text-domain'); ?>:</label>
168	        <?php wp_editor($steps_ar, 'steps_ar', array('textarea_rows' => 5)); ?>
169	    </p>
170	
171	<?php
172	}
173	
174	function save_recipes_fields_value($post_id)
175	{
176	    if (isset($_POST['url'])) {
177	        $url_value = wp_kses_post($_POST['url']);
178	        update_post_meta($post_id, 'url', $url_value);
179	    }
180	    if (isset($_POST['steps_ar'])) {
181	        $steps_ar_value = wp_kses_post($_POST['steps_ar']);
182	        update_post_meta($post_id, 'steps_ar', $steps_ar_value);
183	    }
184	
185	    if (isset($_POST['steps_en'])) {
186	        $steps_en = wp_kses_post($_POST['steps_en']);
187	        update_post_meta($post_id, 'steps_en', $steps_en);
188	    }
189	    if (isset($_POST['ingredients_ar'])) {
190	        $ingredients_ar_value = wp_kses_post($_POST['ingredients_ar']);
191	        update_post_meta($post_id, 'ingredients_ar', $ingredients_ar_value);
192	    }
193	
194	    if (isset($_POST['ingredients_en'])) {
195	        $ingredients_en_value = wp_kses_post($_POST['ingredients_en']);
196	        update_post_meta($post_id, 'ingredients_en', $ingredients_en_value);
197	    }
198	}
199	add_action('save_post', 'save_recipes_fields_value');
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/core/cache/endpoint-cache.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	/**
3	 * Opt-in response cache for individual public API endpoints.
4	 *
5	 * Unlike the earlier central rest_pre_dispatch cache, nothing is cached
6	 * implicitly here. A route opts in by wrapping its callback in
7	 * woosonic_api_cache_wrap(), which is also where the route declares the exact
8	 * query params allowed to fragment its cache. Anything not declared is ignored,
9	 * so ?fbclid=, ?gclid=, ?utm_* and crawler-invented params cannot mint entries.
10	 *
11	 * Only anonymous GETs are cached — a login cookie, an Authorization header or
12	 * ?nocache=1 is served live, so per-user data can never land in a shared entry.
13	 *
14	 * Invalidation is by namespace version, not key deletion: every key embeds its
15	 * group's version, so bumping the version orphans the whole group at once and
16	 * nothing has to be enumerated on save. Orphans are swept out of wp_options
17	 * hourly, and the sweep is a no-op once a persistent object cache is installed.
18	 *
19	 * Bump WOOSONIC_API_CACHE_SCHEMA whenever a cached endpoint's payload shape
20	 * changes, otherwise the old shape is served until the TTL expires.
21	 */
22	
23	/**
24	 * Default TTL for volatile payloads (price, stock, category trees, offer
25	 * windows). Deliberately short: long enough to absorb a traffic burst or a
26	 * crawler sweep on one key, short enough that a price or stock edit the
27	 * invalidation hooks somehow missed cannot be served for long.
28	 */
29	const WOOSONIC_API_CACHE_TTL = 120;
30	
31	/** TTL for editorial payloads that only change when an admin saves something. */
32	const WOOSONIC_API_CACHE_TTL_LONG = 12 * HOUR_IN_SECONDS;
33	
34	/**
35	 * Empty-payload TTL. A zero-result response is usually legitimate (a filter that
36	 * matches nothing) and still worth absorbing bot traffic with, but it is also
37	 * what a route returns when a query fails under load. Cache it briefly so a
38	 * failure can never be served for the full TTL.
39	 */
40	const WOOSONIC_API_CACHE_TTL_EMPTY = 30;
41	
42	const WOOSONIC_API_CACHE_SCHEMA = 1;
43	const WOOSONIC_API_CACHE_PREFIX = 'woosonic_api_';
44	const WOOSONIC_API_CACHE_BUCKET = 'woosonic_api';
45	const WOOSONIC_API_CACHE_VERSIONS_OPTION = 'woosonic_api_cache_versions';
46	
47	/** Rows the transient sweep is allowed to clear per run. */
48	const WOOSONIC_API_CACHE_GC_BATCH = 2000;
49	
50	/**
51	 * Every group that can be invalidated. Also the set cleared by a full purge.
52	 */
53	function woosonic_api_cache_groups(): array
54	{
55		// 'homepage' is separate from 'pages': the homepage payload embeds product
56		// prices and stock, so it has to be cleared on product writes, while the
57		// slug-addressed CMS pages must not be nuked by every checkout.
58		return ['products', 'categories', 'pages', 'homepage', 'posts', 'offers', 'nav', 'branches', 'reviews'];
59	}
60	
61	function woosonic_api_cache_versions(): array
62	{
63		$versions = get_option(WOOSONIC_API_CACHE_VERSIONS_OPTION, []);
64	
65		return is_array($versions) ? $versions : [];
66	}
67	
68	function woosonic_api_cache_version(string $group): int
69	{
70		$versions = woosonic_api_cache_versions();
71	
72		return isset($versions[$group]) ? (int) $versions[$group] : 1;
73	}
74	
75	function woosonic_api_cache_flush_group(string $group): void
76	{
77		woosonic_api_cache_flush_groups([$group]);
78	}
79	
80	/**
81	 * Bump each group's namespace version, at most once per request.
82	 *
83	 * The dedupe matters more than the bump. An ERP sync batch or a bulk product
84	 * save fires these hooks hundreds of times in one request, and every call is an
85	 * UPDATE against the same autoloaded wp_options row: concurrent writers
86	 * serialise on that one row, and the version churns fast enough that no entry
87	 * written during the batch survives to be read.
88	 *
89	 * Safe because flushing happens on write requests while caching only happens on
90	 * anonymous GETs, so no request both bumps a group and stores an entry under it.
91	 * Pass $force for the manual purge, which must bump even if a hook already did.
92	 */
93	function woosonic_api_cache_flush_groups(array $groups, bool $force = false): void
94	{
95		static $flushed = [];
96	
97		if (!$force) {
98			$groups = array_diff($groups, $flushed);
99		}
100		if (!$groups) {
101			return;
102		}
103	
104		$versions = woosonic_api_cache_versions();
105		foreach ($groups as $group) {
106			$versions[$group] = (isset($versions[$group]) ? (int) $versions[$group] : 1) + 1;
107			$flushed[] = $group;
108		}
109	
110		update_option(WOOSONIC_API_CACHE_VERSIONS_OPTION, $versions, true);
111	}
112	
113	function woosonic_api_cache_flush_all(bool $force = false): void
114	{
115		woosonic_api_cache_flush_groups(woosonic_api_cache_groups(), $force);
116	}
117	
118	/**
119	 * Requests that must always be served live.
120	 */
121	function woosonic_api_cache_should_bypass(?WP_REST_Request $request = null): bool
122	{
123		if ($request instanceof WP_REST_Request) {
124			if ($request->get_method() !== 'GET') {
125				return true;
126			}
127			if ($request->get_header('authorization')) {
128				return true;
129			}
130			if ($request->get_param('nocache')) {
131				return true;
132			}
133		} else {
134			if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
135				return true;
136			}
137			if (!empty($_SERVER['HTTP_AUTHORIZATION'])) {
138				return true;
139			}
140			if (!empty($_GET['nocache'])) {
141				return true;
142			}
143		}
144	
145		if (is_user_logged_in()) {
146			return true;
147		}
148	
149		foreach (array_keys($_COOKIE) as $cookie) {
150			if (strpos($cookie, 'wordpress_logged_in_') === 0) {
151				return true;
152			}
153		}
154	
155		return false;
156	}
157	
158	function woosonic_api_cache_ksort_recursive(array &$array): void
159	{
160		ksort($array);
161		foreach ($array as &$value) {
162			if (is_array($value)) {
163				woosonic_api_cache_ksort_recursive($value);
164			}
165		}
166	}
167	
168	/**
169	 * Build a key from an arbitrary fingerprint. Used by endpoints that cannot be
170	 * wrapped because they terminate the request themselves (wp_send_json_*).
171	 */
172	function woosonic_api_cache_key_for(string $group, $fingerprint): string
173	{
174		return WOOSONIC_API_CACHE_PREFIX . $group . '_' . woosonic_api_cache_version($group) . '_'
175			. md5(wp_json_encode([$fingerprint, WOOSONIC_API_CACHE_SCHEMA]));
176	}
177	
178	/**
179	 * Key a request by its route, its URL path params and the query params the
180	 * route declared. get_params() returns every query param including unregistered
181	 * ones, so $key_params is an allow-list — never a block-list.
182	 */
183	function woosonic_api_cache_key(WP_REST_Request $request, string $group, array $key_params): string
184	{
185		$params = array_intersect_key($request->get_params(), array_flip($key_params));
186		woosonic_api_cache_ksort_recursive($params);
187	
188		$url_params = $request->get_url_params();
189		woosonic_api_cache_ksort_recursive($url_params);
190	
191		return woosonic_api_cache_key_for($group, [$request->get_route(), $url_params, $params]);
192	}
193	
194	function woosonic_api_cache_read(string $key)
195	{
196		$value = wp_using_ext_object_cache()
197			? wp_cache_get($key, WOOSONIC_API_CACHE_BUCKET)
198			: get_transient($key);
199	
200		return $value === false ? null : $value;
201	}
202	
203	function woosonic_api_cache_write(string $key, $value, int $ttl): void
204	{
205		if (wp_using_ext_object_cache()) {
206			wp_cache_set($key, $value, WOOSONIC_API_CACHE_BUCKET, $ttl);
207			return;
208		}
209	
210		set_transient($key, $value, $ttl);
211	}
212	
213	/**
214	 * True when a 200 response is actually reporting a failure.
215	 *
216	 * Routes here signal errors inside a 200 envelope — call_response() sets an
217	 * 'error' key, and several product callbacks return
218	 * ['status' => 'error', 'message' => ...] with an HTTP 200. Caching one of those
219	 * pins the failure in front of every anonymous visitor for the whole TTL, which
220	 * is what took the backend down the last time this API was cached.
221	 */
222	function woosonic_api_cache_is_error_payload($data): bool
223	{
224		if (!is_array($data)) {
225			return false;
226		}
227	
228		if (isset($data['error']) && $data['error'] !== null && $data['error'] !== '') {
229			return true;
230		}
231	
232		$status = $data['status'] ?? null;
233		if (is_string($status) && strtolower($status) !== 'success') {
234			return true;
235		}
236		if (is_int($status) && $status >= 400) {
237			return true;
238		}
239	
240		return false;
241	}
242	
243	function woosonic_api_cache_is_empty_payload($data): bool
244	{
245		if (!is_array($data) || !array_key_exists('data', $data)) {
246			return false;
247		}
248	
249		return $data['data'] === null || $data['data'] === [] || $data['data'] === '';
250	}
251	
252	/**
253	 * Decide whether a payload is worth storing, and for how long.
254	 * Returns null when it must not be stored at all.
255	 */
256	function woosonic_api_cache_ttl_for($data, int $ttl): ?int
257	{
258		if ($data === null || $data === [] || $data === '') {
259			return null;
260		}
261		if (woosonic_api_cache_is_error_payload($data)) {
262			return null;
263		}
264	
265		return woosonic_api_cache_is_empty_payload($data) ? WOOSONIC_API_CACHE_TTL_EMPTY : $ttl;
266	}
267	
268	/**
269	 * Wrap a route callback so its response is cached per group.
270	 *
271	 * @param string   $group      Invalidation group from woosonic_api_cache_groups().
272	 * @param callable $callback   The original route callback.
273	 * @param array    $key_params Query params allowed to fragment the cache.
274	 * @param int      $ttl        Backstop TTL; invalidation hooks are the primary freshness mechanism.
275	 */
276	function woosonic_api_cache_wrap(string $group, callable $callback, array $key_params = [], int $ttl = WOOSONIC_API_CACHE_TTL): callable
277	{
278		return function (WP_REST_Request $request) use ($group, $callback, $key_params, $ttl) {
279			if (woosonic_api_cache_should_bypass($request)) {
280				return call_user_func($callback, $request);
281			}
282	
283			$key = woosonic_api_cache_key($request, $group, $key_params);
284			$cached = woosonic_api_cache_read($key);
285	
286			if (is_array($cached) && array_key_exists('data', $cached)) {
287				$response = new WP_REST_Response($cached['data'], (int) ($cached['status'] ?? 200));
288				$response->header('X-Woosonic-Cache', 'HIT');
289	
290				return $response;
291			}
292	
293			$result = call_user_func($callback, $request);
294	
295			// WP_Error and non-200 responses are failures; they are never stored.
296			if (!($result instanceof WP_REST_Response) || $result->get_status() !== 200 || $result->is_error()) {
297				return $result;
298			}
299	
300			$data = $result->get_data();
301			$store_ttl = woosonic_api_cache_ttl_for($data, $ttl);
302	
303			if ($store_ttl === null) {
304				$result->header('X-Woosonic-Cache', 'SKIP');
305	
306				return $result;
307			}
308	
309			woosonic_api_cache_write($key, ['data' => $data, 'status' => 200], $store_ttl);
310			$result->header('X-Woosonic-Cache', 'MISS');
311	
312			return $result;
313		};
314	}
315	
316	/* --------------------------------------------------------------
317	 * Invalidation
318	 * --------------------------------------------------------------
319	 */
320	
321	/**
322	 * Product writes. Category slugs and offer product lists are embedded in
323	 * product payloads, so a product save also clears anything that lists products.
324	 */
325	function woosonic_api_cache_flush_products(): void
326	{
327		woosonic_api_cache_flush_groups(['products', 'categories', 'offers', 'homepage']);
328	}
329	
330	add_action('save_post_product', 'woosonic_api_cache_flush_products');
331	add_action('woocommerce_update_product', 'woosonic_api_cache_flush_products');
332	add_action('woocommerce_new_product', 'woosonic_api_cache_flush_products');
333	add_action('woocommerce_product_set_stock_status', 'woosonic_api_cache_flush_products');
334	add_action('woocommerce_variation_set_stock_status', 'woosonic_api_cache_flush_products');
335	add_action('woocommerce_updated_product_stock', 'woosonic_api_cache_flush_products');
336	add_action('woocommerce_product_duplicate', 'woosonic_api_cache_flush_products');
337	
338	// stock moves when orders are placed, refunded or restocked
339	add_action('woocommerce_reduce_order_stock', 'woosonic_api_cache_flush_products');
340	add_action('woocommerce_restore_order_stock', 'woosonic_api_cache_flush_products');
341	
342	function woosonic_api_cache_flush_for_post_type(?string $post_type): void
343	{
344		switch ($post_type) {
345			case 'product':
346			case 'product_variation':
347				woosonic_api_cache_flush_products();
348				break;
349			case 'offer':
350				woosonic_api_cache_flush_groups(['offers', 'products']);
351				break;
352			case 'branch':
353				woosonic_api_cache_flush_group('branches');
354				break;
355			case 'page':
356				woosonic_api_cache_flush_groups(['pages', 'homepage', 'nav']);
357				break;
358			case 'post':
359			case 'recipe':
360			case 'faq':
361			case 'testimonial':
362				woosonic_api_cache_flush_groups(['posts', 'pages']);
363				break;
364		}
365	}
366	
367	add_action('deleted_post', function ($post_id, $post = null) {
368		$type = $post instanceof WP_Post ? $post->post_type : get_post_type($post_id);
369	
370		woosonic_api_cache_flush_for_post_type($type);
371	}, 10, 2);
372	
373	add_action('transition_post_status', function ($new_status, $old_status, $post) {
374		if ($new_status === $old_status || !($post instanceof WP_Post)) {
375			return;
376		}
377	
378		woosonic_api_cache_flush_for_post_type($post->post_type);
379	}, 10, 3);
380	
381	add_action('save_post_offer', function () {
382		woosonic_api_cache_flush_groups(['offers', 'products']);
383	});
384	add_action('save_post_branch', function () {
385		woosonic_api_cache_flush_group('branches');
386	});
387	add_action('save_post_page', function () {
388		woosonic_api_cache_flush_groups(['pages', 'homepage', 'nav']);
389	});
390	add_action('save_post_post', function () {
391		woosonic_api_cache_flush_groups(['posts', 'pages']);
392	});
393	add_action('save_post_recipe', function () {
394		woosonic_api_cache_flush_groups(['posts', 'pages']);
395	});
396	add_action('save_post_faq', function () {
397		woosonic_api_cache_flush_groups(['posts', 'pages']);
398	});
399	add_action('save_post_testimonial', function () {
400		woosonic_api_cache_flush_group('posts');
401	});
402	
403	// ACF drives the page/home/nav payloads and does not always fire save_post.
404	add_action('acf/save_post', function ($post_id) {
405		if (is_string($post_id) && strpos($post_id, 'term_') === 0) {
406			woosonic_api_cache_flush_groups(['categories', 'products', 'nav']);
407			return;
408		}
409		if (!is_numeric($post_id)) {
410			// options page — the nav and site-wide fields live here
411			woosonic_api_cache_flush_all();
412			return;
413		}
414	
415		woosonic_api_cache_flush_for_post_type(get_post_type($post_id));
416		woosonic_api_cache_flush_groups(['pages', 'homepage']);
417	}, 20);
418	
419	// Taxonomy writes: category names, ordering and ACF term fields all surface in payloads.
420	foreach (['created_term', 'edited_term', 'delete_term'] as $woosonic_api_cache_term_hook) {
421		add_action($woosonic_api_cache_term_hook, function ($term_id, $tt_id = 0, $taxonomy = '') {
422			if (in_array($taxonomy, ['product_cat', 'product_tag', 'exclude_branches'], true)) {
423				woosonic_api_cache_flush_groups(['categories', 'products', 'nav', 'branches']);
424			}
425		}, 10, 3);
426	}
427	unset($woosonic_api_cache_term_hook);
428	
429	add_action('wp_update_nav_menu', function () {
430		woosonic_api_cache_flush_group('nav');
431	});
432	
433	/**
434	 * The Zazome/RetailHub sync writes prices, stock and translations straight to
435	 * post meta, which fires none of the WooCommerce product hooks above. Watch the
436	 * meta keys that actually appear in API payloads.
437	 */
438	function woosonic_api_cache_watched_product_meta(): array
439	{
440		// total_sales is deliberately absent: WooCommerce rewrites it for every line
441		// item of every order, so watching it invalidates the whole catalog on each
442		// checkout to refresh a counter that only affects best-seller ordering.
443		return [
444			'_price', '_regular_price', '_sale_price', '_stock_status', '_sku', '_manage_stock',
445			'regular_price_UAE', 'sale_price_UAE', 'stock_UAE', 'selected_countries',
446			'is_kilo', 'title_ar', 'desc_ar', 'short_desc_ar', 'nutritional_values',
447			'_thumbnail_id', '_bc_translations',
448		];
449	}
450	
451	foreach (['updated_post_meta', 'added_post_meta', 'deleted_post_meta'] as $woosonic_api_cache_meta_hook) {
452		add_action($woosonic_api_cache_meta_hook, function ($meta_id, $object_id, $meta_key) {
453			if (!in_array($meta_key, woosonic_api_cache_watched_product_meta(), true)) {
454				return;
455			}
456			if (!in_array(get_post_type($object_id), ['product', 'product_variation'], true)) {
457				return;
458			}
459	
460			woosonic_api_cache_flush_products();
461		}, 10, 3);
462	}
463	unset($woosonic_api_cache_meta_hook);
464	
465	// Reviews
466	foreach (['wp_insert_comment', 'edit_comment', 'deleted_comment', 'trashed_comment', 'untrashed_comment'] as $woosonic_api_cache_comment_hook) {
467		add_action($woosonic_api_cache_comment_hook, function () {
468			woosonic_api_cache_flush_groups(['reviews', 'products']);
469		});
470	}
471	unset($woosonic_api_cache_comment_hook);
472	
473	add_action('transition_comment_status', function () {
474		woosonic_api_cache_flush_groups(['reviews', 'products']);
475	});
476	
477	/**
478	 * Settings changes. pwa_* options drive gateway config, shipping and geography,
479	 * so any of them clears everything.
480	 */
481	foreach (['updated_option', 'added_option', 'deleted_option'] as $woosonic_api_cache_option_hook) {
482		add_action($woosonic_api_cache_option_hook, function ($option) {
483			if (!is_string($option) || $option === WOOSONIC_API_CACHE_VERSIONS_OPTION) {
484				return; // never recurse on our own bookkeeping
485			}
486			if (strpos($option, 'pwa_') === 0 || strpos($option, 'woosonic_') === 0) {
487				woosonic_api_cache_flush_all();
488			}
489		});
490	}
491	unset($woosonic_api_cache_option_hook);
492	
493	/* --------------------------------------------------------------
494	 * Manual purge + housekeeping
495	 * --------------------------------------------------------------
496	 */
497	
498	add_action('admin_bar_menu', function ($bar) {
499		if (!current_user_can('manage_options')) {
500			return;
501		}
502	
503		$bar->add_node([
504			'id' => 'woosonic-flush-api-cache',
505			'title' => 'Flush API Cache',
506			'href' => wp_nonce_url(admin_url('admin-post.php?action=woosonic_flush_api_cache'), 'woosonic_flush_api_cache'),
507		]);
508	}, 100);
509	
510	add_action('admin_post_woosonic_flush_api_cache', function () {
511		if (!current_user_can('manage_options')) {
512			wp_die('Insufficient permissions.', 403);
513		}
514		check_admin_referer('woosonic_flush_api_cache');
515	
516		woosonic_api_cache_flush_all(true);
517	
518		wp_safe_redirect(wp_get_referer() ?: admin_url());
519		exit;
520	});
521	
522	/**
523	 * Version bumps orphan old transients rather than deleting them, so sweep the
524	 * expired rows out of wp_options hourly. No-op when a persistent object cache
525	 * is in use, since nothing is written to the database in that case.
526	 */
527	add_action('init', function () {
528		if (!wp_next_scheduled('woosonic_api_cache_gc')) {
529			wp_schedule_event(time() + 5 * MINUTE_IN_SECONDS, 'hourly', 'woosonic_api_cache_gc');
530		}
531	});
532	
533	add_action('woosonic_api_cache_gc', function () {
534		global $wpdb;
535	
536		if (wp_using_ext_object_cache()) {
537			return;
538		}
539	
540		$like = $wpdb->esc_like('_transient_timeout_' . WOOSONIC_API_CACHE_PREFIX) . '%';
541	
542		/*
543		 * Bounded per run. option_name is indexed so the LIKE is a prefix range scan,
544		 * but option_value is not, so every orphaned row in that range still has to be
545		 * read and cast. The LIMIT keeps a single run short when a traffic burst has
546		 * left a large backlog; hourly scheduling drains the remainder instead of one
547		 * daily run holding a PHP worker for minutes.
548		 */
549		$expired = $wpdb->get_col($wpdb->prepare(
550			"SELECT option_name FROM {$wpdb->options}
551			 WHERE option_name LIKE %s AND CAST(option_value AS UNSIGNED) < %d
552			 LIMIT %d",
553			$like,
554			time(),
555			WOOSONIC_API_CACHE_GC_BATCH
556		));
557	
558		if (!$expired) {
559			return;
560		}
561	
562		$names = [];
563		foreach ($expired as $timeout_name) {
564			$names[] = $timeout_name;
565			$names[] = '_transient_' . substr($timeout_name, strlen('_transient_timeout_'));
566		}
567	
568		// One DELETE rather than 2 * batch delete_option() round trips. Only reached
569		// when no persistent object cache is installed, and these rows are never
570		// autoloaded, so the per-request options cache below is all there is to clear.
571		$placeholders = implode(',', array_fill(0, count($names), '%s'));
572		$wpdb->query($wpdb->prepare(
573			"DELETE FROM {$wpdb->options} WHERE option_name IN ($placeholders)",
574			$names
575		));
576	
577		foreach ($names as $name) {
578			wp_cache_delete($name, 'options');
579		}
580	});
581	
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rn \"function get_api_cache_version\" wp-content/themes/woosonic/ 2>/dev/null"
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
  "command": "grep -rn \"function get_api_cache_version\" wp-content/ 2>/dev/null | grep -v node_modules"
}
```

<sub>↳ نتيجة أداة:</sub>

```
(Bash completed with no output)
```

## 🤖 كلود

حللت كل الكود المرتبط بالـ Recipe (post type + admin fields + الـ APIs التلاتة + نظام الكاش). لقيت حاجة مهمة قبل ما نبدأ أي تاسك:

## 🔴 باج حرج: `get_posts_callback` بيكسر فعليًا
في [post-type/functions.php:76](wp-content/themes/woosonic/includes/api/post-type/functions.php#L76):
```php
$cache_version = get_api_cache_version();
```
الدالة دي **مش معرّفة في أي مكان بالثيم كله** (دورت في كل wp-content). يعني أي كول لـ `GET /wp-json/apis/v2/posts` (اللي هو نفسه endpoint الـ recipe listing، وكمان بيُستخدم لـ blog/faq/testimonial listing) هيرمي:
```
Fatal Error: Call to undefined function get_api_cache_version()
```
ده لازم يتصلح الأول قبل أي حاجة تانية، لأنه هيبوظ الـ listing endpoint بالكامل.

## البنية الحالية (خريطة سريعة)

**1. Post Type + Admin fields** — مقسّمة على 3 أماكن مختلفة لنفس الـ post type:
- [customPost/recipes.php](wp-content/themes/woosonic/theme-functions/customPost/recipes.php) — تسجيل الـ CPT + meta box "Recipe Data" (`prep_time, cooking_time, total_time, persons`)
- [translations/metabox.php:137](wp-content/themes/woosonic/theme-functions/customFields/translations/metabox.php#L137) — meta box تاني "Recipes Post Box" (`url, ingredients_ar/en, steps_ar/en`)
- نفس الملف، meta box عام تالت لـ `title_ar, desc_ar, short_desc_ar`

**2. Public listing/detail API** (`post-type/`) — بيتشارك مع باقي الـ CPTs:
- `GET apis/v2/posts?post_type=recipe` → كاش عن طريق `get_api_cache_version()` **(معطوب)**
- `GET apis/v2/post?slug=&type=recipe` → كاش مستقل بـ transient ثابت 30 يوم، **مش مرتبط بنظام الـ versioning** في `endpoint-cache.php` — يعني الـ save hook (`save_post_recipe`) بيعمل flush لمجموعة `posts` لكن الـ transient بتاع endpoint التفصيل مش تابع للمجموعة دي أصلاً، فتعديل وصفة ممكن ميظهرش لحد 30 يوم.

**3. Wishlist API** (`recipes/`) — منفصل تمامًا، بيستخدم جدول مخصص `pwa_account_recipes`:
- add / get / remove للوصفات المحفوظة بتاعة كل مستخدم
- **لقيت مفيش أي `CREATE TABLE` للجدول ده في الثيم كله** — يبقى الجدول اتعمل يدويًا/خارجيًا، ولو بيئة جديدة (staging/local) مفيهاش الجدول، الـ API ده هيفشل بالكامل.
- سطر [recipes/functions.php:66](wp-content/themes/woosonic/includes/api/recipes/functions.php#L66) فيه query غير مُجهّز (`$wpdb->prepare`) بيحط `$current_user_id` مباشرة — آمن حاليًا لأنه من `get_current_user_id()` بس مش بنفس المعيار اللي باقي الكود ماشي عليه.
- كود ميت (unreachable) في [remove_recipe_callback:138-141](wp-content/themes/woosonic/includes/api/recipes/functions.php#L138-L141).

## خلاصة قبل ما تحدد التاسك
عندك 3 مشاكل بترتيب الأولوية:
1. **حرج**: `get_api_cache_version()` undefined → بيكسر الـ listing endpoint بالكامل
2. **متوسط**: تفاصيل الوصفة المفردة (`GET post?type=recipe`) مش بتتحدّث لحد 30 يوم بعد أي تعديل
3. **منخفض**: عدم وجود migration لجدول `pwa_account_recipes`، meta boxes مبعثرة، كود ميت

TypeScript/Postman config مش مطلوب هنا، بس عايز أعرف التاسك المحدد اللي هتشتغل عليه — تصليح الباج ده الأول، ولا فيه فيتشر جديد عايز تضيفه على الـ Recipe؟

<sub>⚙️ [system] subtype=stop_hook_summary level=suggestion ctx=</sub>

## 👤 إنت

عاوز الapi اللي بيجيب المنتجات اللي في كايجوري اوفز

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rln \"offer\" /Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/ --include=\"*.php\" -i"
}
```

<sub>↳ نتيجة أداة:</sub>

```
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/products/functions.php
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/core/cache/endpoint-cache.php
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/core/helper/country.php
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/Cart/functions.php
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/tracking/functions.php
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/offersAndDiscounts/routes.php
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/orders/functions.php
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/offersAndDiscounts/functions.php
/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/orders/place-order.php
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/offersAndDiscounts/routes.php"
}
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/offersAndDiscounts/functions.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	add_action('rest_api_init', function () {
3		register_rest_route('apis/v2', '/offers', [
4			'methods' => 'GET',
5			'callback' => woosonic_api_cache_wrap('offers', 'get_all_offers', ['lang', 'country'], HOUR_IN_SECONDS),
6			'permission_callback' => '__return_true',
7		]);
8	
9		// The payload lists only in-stock products, so it is cleared by the product
10		// stock hooks as well as by offer saves.
11		register_rest_route('apis/v2', '/offers/(?P<slug>[\w-]+)', [
12			'methods' => 'GET',
13			'callback' => woosonic_api_cache_wrap('offers', 'get_offer_by_slug', ['lang', 'country']),
14			'permission_callback' => '__return_true',
15		]);
16	});
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	function get_all_offers(WP_REST_Request $request): WP_REST_Response
4	{
5		$offers = [];
6		$lang_prefix = $request->get_param('lang') ?? 'en';
7		$country = bc_country_key($request->get_param('country'));
8		$args = [
9			'post_type' => 'offer',
10			'posts_per_page' => -1,
11			'post_status' => 'publish',
12			'fields' => 'ids',
13			'meta_query' => [
14				[
15					'key' => 'country_code',
16					'value' => $country,
17				]
18			]
19		];
20		$posts = get_posts($args);
21		$posts = array_unique($posts);
22		foreach ($posts as $postID) {
23			$response = [];
24			$translations = get_field('translations', $postID);
25			if ($translations) {
26				foreach ($translations as $translation) {
27					if ($translation['lang_prefix'] == $lang_prefix) {
28						$response['name'] = $translation['name'];
29					}
30				}
31			}
32			$response['id'] = $postID;
33			$response['slug'] = get_post_field('post_name', $postID);
34			$response['active'] = get_field('status', $postID);
35			$main_image = get_field('main_image', $postID);
36			$response['main_image'] = $main_image ? $main_image['url'] : '';
37			$mobile_image = get_field('mobile_image', $postID);
38			$response['mobile_image'] = $mobile_image ? $mobile_image['url'] : '';
39			$response['price'] = get_field('price', $postID);
40			$response['sale_price'] = get_field('sale_price', $postID);
41			$response['country'] = get_field('country_code', $postID);
42	
43			$translations = get_field('translations', $postID);
44			if ($translations) {
45				foreach ($translations as $translation) {
46					if ($translation['lang_prefix'] == $lang_prefix) {
47						$response['name'] = $translation['name'];
48						break;
49					}
50				}
51			}
52	
53			$offers[] = $response;
54		}
55		return new WP_REST_Response([
56			'status' => 200,
57			'data' => $offers
58		], 200);
59	}
60	
61	function get_offer_by_slug(WP_REST_Request $request): WP_REST_Response
62	{
63		$slug = $request->get_param('slug');
64		$response = [];
65		$lang_prefix = $request->get_param('lang') ?? 'en';
66		$country = bc_country_key($request->get_param('country'));
67		$args = [
68			'post_type' => 'offer',
69			'posts_per_page' => 1,
70			'post_status' => 'publish',
71			'name' => $slug,
72			'fields' => 'ids',
73		];
74	
75		$posts = get_posts($args);
76		$posts = array_unique($posts);
77	
78		foreach ($posts as $postID) {
79			$response = [];
80			$translations = get_field('translations', $postID);
81			if ($translations) {
82				foreach ($translations as $translation) {
83					if ($translation['lang_prefix'] == $lang_prefix) {
84						$response['name'] = $translation['name'];
85						$response['short_description'] = $translation['short_description'];
86						$response['description'] = $translation['description'];
87					}
88				}
89			}
90			$response['id'] = $postID;
91			$response['active'] = get_field('status', $postID);
92			$main_image = get_field('main_image', $postID);
93			$response['main_image'] = $main_image ? $main_image['url'] : '';
94			$mobile_image = get_field('mobile_image', $postID);
95			$response['mobile_image'] = $mobile_image ? $mobile_image['url'] : '';
96			$response['start_date'] = get_field('start_date', $postID);
97			$response['end_date'] = get_field('end_date', $postID);
98			$response['price'] = get_field('price', $postID);
99			$response['sale_price'] = get_field('sale_price', $postID);
100			$response['quantity'] = get_field('free_quantity', $postID) ? get_field('require_quantity', $postID) + get_field('free_quantity', $postID) : (int)get_field('require_quantity', $postID);
101			$gallery = get_field('gallery', $postID);
102			$gallery = $gallery ? array_map(function ($image) {
103				return $image['url'];
104			}, $gallery) : [];
105			$response['gallery'] = $gallery;
106			$products = get_field('products', $postID);
107			$products = $products ? array_map(function ($productID) use ($lang_prefix) {
108				$product = wc_get_product($productID);
109				if ($product && $product->get_stock_status() === 'instock') {
110					$name = $lang_prefix == 'en' ? get_the_title($productID) : get_post_meta($productID, 'title_ar', true);
111					return [
112						'id' => $productID,
113						'name' => $name,
114					];
115				}
116			}, $products) : [];
117	
118			$response['products'] = array_values(array_filter($products));
119		}
120		return new WP_REST_Response([
121			'status' => 200,
122			'data' => $response
123		], 200);
124	}
125	
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -n \"category\\|product_cat\" /Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/products/routes.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
17:	register_rest_route('apis/v2', 'products/category/(?P<slug>[\w-]+)', array(
19:		'callback' => woosonic_api_cache_wrap('categories', 'get_category_callback', ['lang', 'country']),
20:		'permission_callback' => 'validate_category_slug',
33:			'lang', 'country', 'category', 'stock_status', 'page', 'products_per_page', 'sort', 'area_id', 'excluded_slugs',
51:function validate_category_slug($request)
53:	$category_slug = $request->get_param('slug');
55:	$category = get_term_by('slug', $category_slug, 'product_cat');
57:	if (!$category || is_wp_error($category)) {
58:		return new WP_Error('category_not_found', 'Invalid category slug or category does not exist', array('status' => 404));
```

## 🤖 كلود

Read the full routes and function to give exact usage.

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/products/routes.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	
3	add_action('rest_api_init', function () {
4		register_rest_route('apis/v2', '/products/best-sellers', array(
5			'methods' => 'GET',
6			'callback' => 'get_best_sellers_callback',
7			'permission_callback' => '__return_true',
8		));
9	
10		// filter
11		register_rest_route('apis/v2', '/products/filter', array(
12			'methods' => 'GET',
13			'callback' => 'get_filter_products_callback',
14			'permission_callback' => '__return_true',
15		));
16	
17		register_rest_route('apis/v2', 'products/category/(?P<slug>[\w-]+)', array(
18			'methods' => 'GET',
19			'callback' => woosonic_api_cache_wrap('categories', 'get_category_callback', ['lang', 'country']),
20			'permission_callback' => 'validate_category_slug',
21		));
22	
23		register_rest_route('apis/v2', 'products/categories/all', array(
24			'methods' => 'GET',
25			'callback' => woosonic_api_cache_wrap('categories', 'get_categories_callback', ['lang', 'country']),
26			'permission_callback' => '__return_true',
27		));
28	
29		// new Products APIs
30		register_rest_route('apis/v2', 'new/products/', array(
31			'methods' => 'GET',
32			'callback' => woosonic_api_cache_wrap('products', 'get_new_products_callback', [
33				'lang', 'country', 'category', 'stock_status', 'page', 'products_per_page', 'sort', 'area_id', 'excluded_slugs',
34			]),
35			'permission_callback' => '__return_true',
36		));
37	
38		register_rest_route('apis/v2', 'new/products/(?P<slug>[\w-]+)', array(
39			'methods' => 'GET',
40			'callback' => woosonic_api_cache_wrap('products', 'get_new_product_by_slug_callback', ['lang', 'country', 'area_id']),
41			'permission_callback' => '__return_true',
42		));
43	
44		register_rest_route('apis/v2', 'new/products/(?P<slug>[\w-]+)/view', array(
45			'methods' => 'GET',
46			'callback' => woosonic_api_cache_wrap('products', 'get_new_product_quick_view_callback', ['lang', 'country', 'area_id']),
47			'permission_callback' => '__return_true',
48		));
49	});
50	
51	function validate_category_slug($request)
52	{
53		$category_slug = $request->get_param('slug');
54	
55		$category = get_term_by('slug', $category_slug, 'product_cat');
56	
57		if (!$category || is_wp_error($category)) {
58			return new WP_Error('category_not_found', 'Invalid category slug or category does not exist', array('status' => 404));
59		}
60	
61		return true;
62	}
63	
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -n \"^function get_category_callback\\|^function get_new_products_callback\" -A 60 /Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/products/functions.php | head -150"
}
```

<sub>↳ نتيجة أداة:</sub>

```
343:function get_category_callback(WP_REST_Request $request): WP_REST_Response|WP_Error
344-{
345-    $category_slug = $request->get_param('slug');
346-    $category = get_term_by('slug', $category_slug, 'product_cat');
347-
348-    if (!$category || is_wp_error($category)) {
349-        return new WP_Error('category_not_found', 'Category not found', ['status' => 404]);
350-    }
351-
352-    $category_id = $category->term_id;
353-    $parent_category = get_parent_category($category);
354-    $category_data = get_category_data($parent_category);
355-    $subcategories = get_subcategories($category_id);
356-    $data = array_merge($category_data, ['subcategories' => $subcategories]);
357-
358-    return new WP_REST_Response($data, 200);
359-}
360-
361-/**
362- * @throws Exception
363- */
364-function get_orders_by_coupon($coupon_code): object|array
365-{
366-    // Initialize WooCommerce order query
367-    $query = new WC_Order_Query([
368-        'limit' => -1, // Set the limit as needed
369-        'status' => ['wc-completed', 'wc-processing'], // Adjust statuses if needed
370-        'meta_query' => [
371-            [
372-                'key' => '_coupon_codes',
373-                'value' => $coupon_code,
374-                'compare' => '=',
375-            ],
376-        ],
377-    ]);
378-
379-    return $query->get_orders();
380-}
381-
382-function get_coupon_callback_old(WP_REST_Request $request): WP_Error|WP_REST_Response|bool
383-{
384-    $code = sanitize_text_field($request->get_param('code'));
385-
386-    // Retrieve coupon details
387-    $coupon = new WC_Coupon($code);
388-    $coupon_id = $coupon->get_id();
389-    $user_id = get_current_user_id();
390-
391-    if (!$coupon_id) {
392-        return new WP_Error('invalid_coupon', 'Invalid coupon code.', ['status' => 404]);
393-    }
394-
395-    // Check if the coupon exists and has a valid amount
396-    if ((int) $coupon->get_amount() === 0) {
397-        return new WP_Error('invalid_coupon', 'No coupon found', ['status' => 404]);
398-    }
399-
400-    // Validate user authentication
401-    $should_be_logged_in = get_post_meta($coupon_id, 'should_be_logged_in', true);
402-    if ($should_be_logged_in && !is_user_logged_in()) {
403-        return call_response(401, '', 'not_logged_in', "You must be logged in to use this coupon.");
--
871:function get_new_products_callback(WP_REST_Request $request): WP_REST_Response
872-{
873-    $lang_prefix = sanitize_text_field($request->get_param('lang'));
874-    $category = sanitize_text_field($request->get_param('category')) ?? [];
875-    $stock_status = sanitize_text_field($request->get_param('stock_status')) ?? false;
876-    $page = max(1, (int) ($request->get_param('page') ?? 1));
877-    $products_per_page = (int) ($request->get_param('products_per_page') ?? 10);
878-    $criteria = isset($request->get_param('sort')['criteria']) ? sanitize_text_field($request->get_param('sort')['criteria']) : '';
879-    $country = bc_country_key($request->get_param('country'));
880-    $area_id = (int) ($request->get_param('area_id') ?? null);
881-    $excluded_products_slugs = $request->get_param('excluded_slugs') ?? [];
882-
883-    // Query arguments for WP_Query
884-    $args = [
885-        'post_type' => 'product',
886-        'post_status' => 'publish',
887-        'posts_per_page' => $products_per_page,
888-        'paged' => $page,
889-        'tax_query' => [
890-            'relation' => 'AND',
891-            [
892-                'taxonomy' => 'product_visibility',
893-                'terms' => ['exclude-from-catalog', 'exclude-from-search'],
894-                'field' => 'name',
895-                'operator' => 'NOT IN',
896-                'include_children' => false,
897-            ],
898-        ],
899-    ];
900-
901-    // Sorting logic
902-    switch ($criteria) {
903-        case 'best_selling':
904-            $args['orderby'] = 'meta_value_num';
905-            $args['meta_key'] = 'total_sales';
906-            break;
907-        case 'new_arrivals':
908-            $args['orderby'] = 'ID';
909-            $args['order'] = 'DESC';
910-            break;
911-        case 'oldest':
912-            $args['orderby'] = 'date';
913-            $args['order'] = 'ASC';
914-            break;
915-        case 'highest_to_cheapest':
916-        case 'highest_to_lowest':
917-            $args['meta_key'] = ($country === 'uae' ? 'regular_price_UAE' : '_regular_price');
918-            $args['orderby'] = 'meta_value_num';
919-            $args['order'] = 'DESC';
920-            break;
921-        case 'cheapest_to_highest':
922-        case 'lowest_to_highest':
923-            $args['meta_key'] = ($country === 'uae' ? 'regular_price_UAE' : '_regular_price');
924-            $args['orderby'] = 'meta_value_num';
925-            $args['order'] = 'ASC';
926-            break;
927-        default:
928-            $args['orderby'] = ['menu_order' => 'ASC', 'ID' => 'DESC'];
929-            break;
930-    }
931-
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/wp-content/themes/woosonic/includes/api/products/functions.php",
  "offset": 931,
  "limit": 70
}
```

<sub>↳ نتيجة أداة:</sub>

```
931	
932	    // Filter by category
933	    if (!empty($category)) {
934	        $args['tax_query'][] = [
935	            'relation' => 'AND',
936	            'taxonomy' => 'product_cat',
937	            'field' => 'slug',
938	            'terms' => $category,
939	        ];
940	    }
941	
942	    // Get excluded product IDs based on slugs
943	    if (!empty($excluded_products_slugs)) {
944	        $excluded_products_ids = [];
945	        foreach ($excluded_products_slugs as $item) {
946	            $excluded_product = get_page_by_path($item, OBJECT, 'product');
947	            if ($excluded_product) {
948	                $excluded_products_ids[] = $excluded_product->ID;
949	            }
950	        }
951	        if (!empty($excluded_products_ids)) {
952	            $args['post__not_in'] = $excluded_products_ids;
953	        }
954	    }
955	
956	    // Add country-based filtering to meta_query
957	    if ($country === 'uae') {
958	        $args['meta_query'][] = [
959	            'key' => 'selected_countries',
960	            'value' => '\bUAE\b',
961	            'compare' => 'REGEXP',
962	        ];
963	    } else {
964	        $args['meta_query'][] = [
965	            'key' => 'selected_countries',
966	            'value' => '\EG\b',
967	            'compare' => 'REGEXP',
968	        ];
969	    }
970	
971	    if ($stock_status) {
972	        $args['meta_query']['relation'] = 'AND';
973	
974	        $args['meta_query'][] = [
975	            'key' => '_stock_status',
976	            'value' => 'instock',
977	            'compare' => 'LIKE',
978	        ];
979	    }
980	
981	    // post-types-order prepends menu_order to every front-end ORDER BY, which
982	    // demotes the sort above to a tie-break — opt out and order explicitly
983	    $args['ignore_custom_sort'] = true;
984	
985	    // get product ids only
986	    $args['fields'] = 'ids';
987	    // Execute the query
988	    $query = new WP_Query($args);
989	    $products = $query->posts;
990	
991	    $data = [];
992	    foreach ($products as $post) {
993	        $product = wc_get_product($post);
994	        if (!$product) {
995	            continue;
996	        }
997	
998	        $product_id = $product->get_id();
999	        $all_cats = wp_get_post_terms($product_id, 'product_cat', ['fields' => 'slugs']);
1000	
```

## 🤖 كلود

لقيته. الـ endpoint اللي هيجيب المنتجات في كاتيجوري "Offers" (أو أي كاتيجوري تاني) هو:

## `GET /wp-json/apis/v2/new/products?category={category-slug}`

مصدره: [products/functions.php:871-940](wp-content/themes/woosonic/includes/api/products/functions.php#L871-L940)، مسجّل في [products/routes.php:30-36](wp-content/themes/woosonic/includes/api/products/routes.php#L30-L36)

### مثال للاستخدام
```
GET /wp-json/apis/v2/new/products?category=offers&country=Egypt&page=1&products_per_page=10
```
(الـ slug لازم يكون slug تاكسونومي `product_cat` بالظبط — يعني لو الكاتيجوري اسمها "عروض" هتحتاج تتأكد من الـ slug الفعلي بتاعها، غالبًا `offers`)

### Query Params المتاحة
| Param | الوصف |
|---|---|
| `category` | slug الكاتيجوري (`product_cat` taxonomy) |
| `lang` | اللغة |
| `country` | Egypt / UAE — بيفلتر على `selected_countries` meta |
| `stock_status` | لو عايز `instock` بس |
| `page`, `products_per_page` | Pagination |
| `sort` | `{criteria: best_selling \| new_arrivals \| oldest \| highest_to_cheapest \| cheapest_to_highest}` |
| `area_id` | مش مستخدم داخل الفانكشن نفسها فعليًا بس بيتقرا |
| `excluded_slugs` | استبعاد منتجات معينة بالـ slug |

الـ response بيرجع array من المنتجات، والكاش بتاعه (`woosonic_api_cache_wrap('products', ...)`) بيتعمله flush تلقائي عند أي تعديل على منتج/مخزون (زي ما شفنا في `endpoint-cache.php`).

### ملاحظة
فيه endpoint تاني قديم `GET /wp-json/apis/v2/products/category/{slug}` ([routes.php:17-21](wp-content/themes/woosonic/includes/api/products/routes.php#L17-L21)) لكن ده بيرجع بيانات الكاتيجوري نفسها (اسم، صورة، subcategories) مش المنتجات جواها — مش اللي محتاجه.

هل ده الـ endpoint اللي محتاجه، ولا عايز نتأكد الأول من الـ slug الفعلي بتاع كاتيجوري "Offers" في الداتابيز؟

<sub>⚙️ [system] subtype=stop_hook_summary level=suggestion ctx=</sub>

## 👤 إنت

لا هات curl ع طول و ده url https://backend.abuauf.com/

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "curl -s \"https://backend.abuauf.com/wp-json/apis/v2/new/products?category=offers&country=Egypt&page=1&products_per_page=10\" | head -c 3000"
}
```

<sub>↳ نتيجة أداة:</sub>

```
{"status":"success","data":[],"pagination":{"total":0,"total_pages":0,"current_page":1,"products_per_page":10}}
```

## 🤖 كلود

الـ slug `offers` مش موجود فعليًا (رجع نتايج فاضية). خليني أجيب قائمة الكاتيجوريز الحقيقية من نفس السيرفر.

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "curl -s \"https://backend.abuauf.com/wp-json/apis/v2/products/categories/all?lang=en&country=Egypt\" | head -c 4000"
}
```

<sub>↳ نتيجة أداة:</sub>

```
[{"id":236,"name":"Christmas","visible":"hidden","icon":"https:\/\/backend.abuauf.com\/wp-content\/uploads\/2025\/12\/image-1.png","slug":"christmas","description":"Discover Christmas Box at Abu Auf in Egypt","ar_name":"\u0643\u0631\u064a\u0633\u0645\u0627\u0633","ar_desc":"\u0627\u0643\u062a\u0634\u0641 \u0635\u0646\u062f\u0648\u0642 \u0639\u064a\u062f \u0627\u0644\u0645\u064a\u0644\u0627\u062f \u0641\u064a \u0623\u0628\u0648 \u0639\u0648\u0641 \u0641\u064a \u0645\u0635\u0631","thumbnail_url":"https:\/\/backend.abuauf.com\/wp-content\/uploads\/2025\/12\/image-1.png","mega_banner":"","subcategories":[],"country_visibility":["egypt","uae"]},{"id":234,"name":"Moulid Sweets","visible":"visible","icon":"https:\/\/backend.abuauf.com\/wp-content\/uploads\/2025\/07\/image-13.png","slug":"moulid-sweets","description":"Celebrate El Moulid with Abu Auf\u2019s special selection of traditional sweets. Discover our freshly made treats that bring joy and nostalgia in every bite.","ar_name":"\u062d\u0644\u0627\u0648\u0629 \u0627\u0644\u0645\u0648\u0644\u062f","ar_desc":"\u0627\u062d\u062a\u0641\u0644 \u0628\u0627\u0644\u0645\u0648\u0644\u062f \u0645\u0639 \u062a\u0634\u0643\u064a\u0644\u0629 \u062d\u0644\u0648\u064a\u0627\u062a \u0623\u0628\u0648\u0639\u0648\u0641 \u0627\u0644\u0645\u0645\u064a\u0632\u0629. \u0627\u0633\u062a\u0645\u062a\u0639 \u0628\u0623\u0637\u0639\u0645 \u0648\u0623\u062c\u0648\u062f \u0627\u0644\u062d\u0644\u0648\u064a\u0627\u062a \u0627\u0644\u0634\u0631\u0642\u064a\u0629 \u0627\u0644\u0637\u0627\u0632\u062c\u0629 \u0627\u0644\u0644\u064a \u0647\u062a\u0631\u062c\u0639\u0643 \u0644\u0623\u062d\u0644\u0649 \u0627\u0644\u0630\u0643\u0631\u064a\u0627\u062a \u0645\u0646 \u0623\u0648\u0644 \u0642\u0636\u0645\u0629.","thumbnail_url":"https:\/\/backend.abuauf.com\/wp-content\/uploads\/2025\/07\/image-13.png","mega_banner":"","subcategories":[{"name":"Moulid Sweets","slug":"moulid-sweets-moulid-sweets","description":"Celebrate El Moulid with Abu Auf\u2019s special selection of traditional sweets. Discover our freshly made treats that bring joy and nostalgia in every bite.","ar_name":"\u062d\u0644\u0627\u0648\u0629 \u0627\u0644\u0645\u0648\u0644\u062f","ar_desc":"\u0627\u062d\u062a\u0641\u0644 \u0628\u0627\u0644\u0645\u0648\u0644\u062f \u0645\u0639 \u062a\u0634\u0643\u064a\u0644\u0629 \u062d\u0644\u0648\u064a\u0627\u062a \u0623\u0628\u0648\u0639\u0648\u0641 \u0627\u0644\u0645\u0645\u064a\u0632\u0629. \u0627\u0633\u062a\u0645\u062a\u0639 \u0628\u0623\u0637\u0639\u0645 \u0648\u0623\u062c\u0648\u062f \u0627\u0644\u062d\u0644\u0648\u064a\u0627\u062a \u0627\u0644\u0634\u0631\u0642\u064a\u0629 \u0627\u0644\u0637\u0627\u0632\u062c\u0629 \u0627\u0644\u0644\u064a \u0647\u062a\u0631\u062c\u0639\u0643 \u0644\u0623\u062d\u0644\u0649 \u0627\u0644\u0630\u0643\u0631\u064a\u0627\u062a \u0645\u0646 \u0623\u0648\u0644 \u0642\u0636\u0645\u0629.","thumbnail_url":"","mega_banner":"","country_visibility":["egypt","uae"]}],"country_visibility":["egypt","uae"]},{"id":206,"name":"New Arrivals","visible":"visible","icon":false,"slug":"new-arrivals","description":"Discover the newest additions from Abu Auf! Fresh flavors, exciting products, and delicious surprises waiting to be explored.","ar_name":"\u0648\u0635\u0644 \u062d\u062f\u064a\u062b\u0627","ar_desc":"\u0627\u0643\u062a\u0634\u0641 \u0623\u062d\u062f\u062b \u0645\u0646\u062a\u062c\u0627\u062a \u0623\u0628\u0648\u0639\u0648\u0641! \u0646\u0643\u0647\u0627\u062a \u062c\u062f\u064a\u062f\u0629\u060c \u0645\u0646\u062a\u062c\u0627\u062a \u0645\u0645\u064a\u0632\u0629 \u0648\u0645\u0641\u0627\u062c\u0622\u062a \u0644\u0630\u064a\u0630\u0629 \u0645\u0633\u062a\u0646\u064a\u0627\u0643","thumbnail_url":"","mega_banner":"","subcategories":[],"country_visibility":["egypt","uae"]},{"id":146,"name":"Best Selling","visible":"visible","icon":false,"slug":"best-seller","description":"Explore Abu Auf\u2019s best sellers \u2014 the customer favorites everyone loves! Tried, trusted, and packed with great taste.",
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "curl -s \"https://backend.abuauf.com/wp-json/apis/v2/products/categories/all?lang=en&country=Egypt\" | python3 -c \"\nimport json,sys\ndata = json.load(sys.stdin)\ndef walk(items, depth=0):\n    for it in items:\n        print('  '*depth, it.get('slug'), '|', it.get('name'))\n        subs = it.get('subcategories') or []\n        walk(subs, depth+1)\nwalk(data)\n\" | grep -i \"offer\\|sale\\|discount\\|عرو\"\n"
}
```

<sub>↳ نتيجة أداة:</sub>

```
 offers-promotions | Offers &amp; Promotions
```

## 🤖 كلود

لقيت الـ slug الصحيح: **`offers-promotions`**. جربته على السيرفر الحي وده الـ curl الشغال:

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "curl -s \"https://backend.abuauf.com/wp-json/apis/v2/new/products?category=offers-promotions&country=Egypt&page=1&products_per_page=10\" | head -c 2000"
}
```

<sub>↳ نتيجة أداة:</sub>

```
{"status":"success","data":[{"id":90634,"type":"offer","slug":"didos-cookie-offer-16-pieces","sku":"","is_kilo":false,"availability":"instock","main_img":{"src":"https:\/\/backend.abuauf.com\/wp-content\/uploads\/2026\/02\/Pr-box_11zon.webp","alt":"","caption":"","title":"Pr box_11zon"},"mobile_image":{"src":"https:\/\/backend.abuauf.com\/wp-content\/uploads\/2026\/02\/Pr-box_11zon.webp","alt":"","caption":"","title":"Pr box_11zon"},"price":"240","sale_price":"","country":"eg","categories":["healthy-snacks","chocolate-coated-dates","offers-promotions"]},{"id":40594,"type":"offer","slug":"protein-bar-offer-6-1-free","sku":"","is_kilo":false,"availability":"instock","main_img":{"src":"https:\/\/backend.abuauf.com\/wp-content\/uploads\/2025\/06\/PR000053-thumb.webp","alt":"","caption":"","title":"PR000053 thumb"},"mobile_image":{"src":"https:\/\/backend.abuauf.com\/wp-content\/uploads\/2025\/06\/PR000053-thumb.webp","alt":"","caption":"","title":"PR000053 thumb"},"price":"390","sale_price":"","country":"eg","categories":["healthy-snacks","healthy-bars","offers-promotions"]},{"id":100096,"slug":"medjoul-dates-small-size-1-kg","sku":"6223011438288","type":"product","name":"Medjoul Dates Small size 1+1 Free - 1 kg","price":500,"sale_price":0,"is_kilo":false,"selected_countries":["EG"],"main_img":{"src":"https:\/\/backend.abuauf.com\/wp-content\/uploads\/2026\/03\/6223011438288-1-1.webp","alt":"","caption":"","title":"6223011438288 1 (1)"},"availability":"instock","categories":["new-arrivals","offers-promotions","dates-dried-fruits","dates-datesdried-fruits"]},{"id":95257,"slug":"medjool-dates-dark-chocolate-21-free","sku":"6223006319462-off","type":"product","name":"Medjool Dates Dark Chocolate 1+1 free","price":530,"sale_price":265,"is_kilo":false,"selected_countries":["EG"],"main_img":{"src":"https:\/\/backend.abuauf.com\/wp-content\/uploads\/2026\/02\/Pr-img_11zon-1.webp","alt":"","caption":"","title":"Pr img_11zon"},"availability":"instock","categories":["new-arrivals
```

## 🤖 كلود

شغال ✅. الـ curl الجاهز:

```bash
curl -s "https://backend.abuauf.com/wp-json/apis/v2/new/products?category=offers-promotions&country=Egypt&page=1&products_per_page=10"
```

**الكاتيجوري الحقيقية:** `offers-promotions` (Offers & Promotions) — مش `offers` زي ما توقعنا الأول.

بيرجع منتجات فيها نوعين: `type: "offer"` (باندلات/عروض زي "Buy 6 Get 1 Free") و`type: "product"` (منتجات عادية داخلة تحت الكاتيجوري دي زي "1+1 Free" على التمر). تقدر تزود `&products_per_page=` لو عايز أكتر من 10، أو تغير `country=UAE` لو محتاج بيانات الإمارات.

<sub>⚙️ [system] subtype=stop_hook_summary level=suggestion ctx=</sub>

## 👤 إنت

هل فيه طريقه اخري من هنا MitchAPI

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "cd /Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf\ngrep -rliE \"mitch.?api\" --include=\"*.php\" . 2>/dev/null | grep -v node_modules | head -30\necho \"---dirs---\"\nfind . -maxdepth 4 -iname \"*mitch*\" 2>/dev/null | grep -v node_modules"
}
```

<sub>↳ نتيجة أداة:</sub>

```
wp-content/themes/woosonic/includes/api/payment/Network/status.php
wp-content/themes/woosonic/includes/api/payment/Network/capture.php
wp-content/themes/woosonic/includes/api/payment/MPGS/status.php
MitchAPI/payment/postID.php
MitchAPI/get-load.php
MitchAPI/payment/MPGS/capture.php
MitchAPI/payment/Network/status.php
MitchAPI/payment/MPGS/status.php
MitchAPI/payment/MPGS/Example/pay.php
MitchAPI/payment/Network/capture.php
MitchAPI/payment/pay_old.php
---dirs---
./MitchAPI
```

## 🤖 كلود

فيه فولدر اسمه `MitchAPI` في روت المشروع، منفصل عن الثيم. خليني أستكشفه.

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "cd /Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/MitchAPI\nfind . -maxdepth 3 -type f -iname \"*.php\" | sort"
}
```

<sub>↳ نتيجة أداة:</sub>

```
./a.php
./api-test.php
./autoloader.php
./campaign.php
./catInfo.php
./category.php
./cats.php
./check-products-qut.php
./check_free_shipping.php
./checkout.php
./checkout_old.php
./contact-us.php
./crossSelling.php
./faker.php
./filter.php
./generate-products-sheet.php
./get-load.php
./header-api.php
./mail.php
./my-account/edit-profile.php
./my-account/fb-login.php
./my-account/get-user-info.php
./my-account/get-user-orders.php
./my-account/global-functions.php
./my-account/isLogged.php
./my-account/login.php
./my-account/logout.php
./my-account/password/change-password.php
./my-account/password/forgot-password.php
./my-account/password/reset-password.php
./my-account/recipe/add.php
./my-account/recipe/bulk-add.php
./my-account/recipe/get-user-recipes.php
./my-account/recipe/remove-from-recipes.php
./my-account/register.php
./my-account/wallet/charge-wallet.php
./my-account/wallet/check-fullpayment.php
./my-account/wallet/get-highest-rank.php
./my-account/wallet/wallet-info.php
./my-account/wishlist/add-to-wishlist.php
./my-account/wishlist/bulk-add-wishlist.php
./my-account/wishlist/get-user-wishlist.php
./my-account/wishlist/remove-from-wishlist.php
./nav.php
./pages/acf.php
./pages/branches.php
./pages/get-page-by-slug.php
./pages/get-page-fields.php
./pages/getPost.php
./pages/getPostById.php
./pages/getPosts.php
./pages/home.php
./pages/pages_fields/offers.php
./payment/MPGS/AbstractController.php
./payment/MPGS/Pay.php
./payment/MPGS/ThreeDS.php
./payment/MPGS/capture.php
./payment/MPGS/create-session.php
./payment/MPGS/status.php
./payment/Network/CreateAcccessToken_V2.php
./payment/Network/CreateAccessToken.php
./payment/Network/capture.php
./payment/Network/settings.php
./payment/Network/status.php
./payment/PaymentProcessor.php
./payment/pay_old.php
./payment/postID.php
./product-data.php
./reviews.php
./sale.php
./search.php
./shipping/pickup-branches.php
./single.php
./test.php
./testing.php
./tracking/facebook/add-to-cart.php
./tracking/facebook/conversion-api.php
./tracking/facebook/fb-feed-ar.php
./tracking/facebook/fb-feed-en.php
./tracking/facebook/pageview.php
./tracking/facebook/view-category.php
./tracking/facebook/view-content.php
./upSelling.php
./zazome-integration/change-status.php
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "cd /Users/yossefashraf/Documents/CodexMitchDesigns/AbuAuf/MitchAPI\necho \"=== category.php ===\"; cat category.php\necho; echo \"=== cats.php (head) ===\"; head -40 cats.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
=== category.php ===
<?php
include_once './get-load.php';
include_once './product-data.php';

$current_dir = __DIR__;
getWpLoad($current_dir, $_SERVER['HTTP_ORIGIN']);

$request = file_get_contents("php://input");
$request_data = json_decode($request, true, 512, JSON_THROW_ON_ERROR);

if (!isset($request_data['category'], $request_data['products_per_page'], $request_data['page_number'])) {
    echo json_encode(['ERR' => "ERR_No_Payload"]);
} else {
    $excluded_array = $request_data['excluded_slugs'] ?? [];
    $excluded_ids = [];
    if (!empty($excluded_array)) {
        foreach ($excluded_array as $item) {
            $excluded_ids[] = get_page_by_path($item, OBJECT, 'product')->ID;
        }
    }
    $branch_slug = $request_data['branch_slug'] ?? '';
    $args = array(
        'status' => 'publish',
        'category' => $request_data['category'],
        'visibility' => 'visible',
        //products per page
        'limit' => $request_data['products_per_page'],
        //page number
        'page' => $request_data['page_number'],
        'order' => 'DESC',
        'post__not_in' => $excluded_ids,
    );
    /** @var WC_Product[] $products */
    $products = wc_get_products($args);
    $data = [];
    foreach ($products as $product) {
        $product_id = $product->get_id();
        $product_type = $product instanceof WC_Product_Variable ? "variable" : "simple";
        $excluded_branches = get_the_terms($product_id, 'exclude_branches') ?: [];
        $excluded_array = [];

        if($product->get_meta("regular_price_UAE" , "true") === "" || $product->get_meta("regular_price_UAE" , "true") ===  "0" ){
            continue;
        }

        if (!empty($excluded_branches)) {
            /** @var WP_Term $branch */
            foreach ($excluded_branches as $branch) {
                $excluded_array [] = $branch->slug;
            }
        }
        $cat = get_the_terms($product_id, 'product_cat')[0];
        $is_kilo = filter_var($product->get_meta('is_kilo', true), FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE) ?? false;
        $common_data = [
            'id' => $product_id,
            'name' => $product->get_name(),
            'ar_name' => $product->get_meta('title_ar', true),
            'category_name' => $cat->name,
            'category_slug' => $cat->slug,
            'category_name_ar' => get_term_meta($cat->term_id, "ar_category_name", true),
            'slug' => $product->get_slug(),
            'price' => $product->get_regular_price() !== '' ? $product->get_regular_price() : $product->get_price(),
            'sale_price' => $product->get_sale_price(),
            'main_image' => wp_get_attachment_image_src($product->get_image_id(), 'full')[0] ?? false,
            'images' => [],
            'type' => $product_type,
            'is_kilo' => $is_kilo,
            'availability' => in_array($branch_slug, $excluded_array,
                true) ? "out of stock" : $product->get_stock_status()
        ];

        if ($product->get_gallery_image_ids()) {
            $attachment_ids = $product->get_gallery_image_ids();
            foreach ($attachment_ids as $attachment_id) {
                $common_data['images'][] = wp_get_attachment_image_src($attachment_id, 'full')[0];
            }
        }

        $product_data = get_product_data($product , $product_type);
        $data[] = array_merge($common_data, $product_data);
    }
    echo json_encode($data, JSON_THROW_ON_ERROR);
    exit;
}
=== cats.php (head) ===
<?php
include_once './get-load.php';
$current_dir = __DIR__;
getWpLoad($current_dir, $_SERVER['HTTP_ORIGIN']);

global $wpdb;
// Fetch the terms using term IDs
$categories = get_terms(array(
    'taxonomy' => 'product_cat',
    'hide_empty' => true,
    'parent'     => 0,  
));

if(is_array($categories)){
    $data =[];
    foreach ($categories as $category){
        $args = array(
            'numberposts' => -1,
            'fields'      => 'ids',
            'post_type'   => 'product',
            'post_status' => 'publish',
            'tax_query'   => array(
                'relation'       => 'AND',
                array(
                    'taxonomy'         => 'product_visibility',
                    'terms'            => array('exclude-from-catalog', 'exclude-from-search'),
                    'field'            => 'name',
                    'operator'         => 'NOT IN',
                    'include_children' => false,
                ),
                array(
                    'taxonomy'         => 'product_cat', // Add this array to filter by category slug
                    'terms'            => $category->slug,
                    'field'            => 'slug',
                    'operator'         => 'IN',
                    'include_children' => true, // Change to true if you want to include child categories
                ),
            ),
        ) ;
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "curl -s -o /dev/null -w \"%{http_code}\\n\" \"https://backend.abuauf.com/MitchAPI/category.php\""
}
```

<sub>↳ نتيجة أداة:</sub>

```
500
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "curl -s -X POST \"https://backend.abuauf.com/MitchAPI/category.php\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"category\":\"offers-promotions\",\"products_per_page\":5,\"page_number\":1}' | head -c 2000"
}
```

<sub>↳ نتيجة أداة:</sub>

```
[]
```

## 🤖 كلود

آه، فيه فعلاً طريقة تانية أقدم — فولدر `MitchAPI/` في روت المشروع (خارج الثيم تمامًا) وده نظام API قديم (standalone PHP files مش WP REST routes).

## الملف: `MitchAPI/category.php`

**Endpoint:** `POST https://backend.abuauf.com/MitchAPI/category.php`
**Body (JSON):**
```json
{
  "category": "offers-promotions",
  "products_per_page": 10,
  "page_number": 1,
  "excluded_slugs": []
}
```

جربته فعليًا:
```bash
curl -s -X POST "https://backend.abuauf.com/MitchAPI/category.php" \
  -H "Content-Type: application/json" \
  -d '{"category":"offers-promotions","products_per_page":5,"page_number":1}'
```
**النتيجة: `[]`** — رجع فاضي.

### ليه رجع فاضي؟
لقيت السبب في [MitchAPI/category.php:42-44](MitchAPI/category.php#L42-L44):
```php
if($product->get_meta("regular_price_UAE" , "true") === "" || $product->get_meta("regular_price_UAE" , "true") ===  "0" ){
    continue;
}
```
الكود ده بيستبعد **أي منتج مالوش meta اسمها `regular_price_UAE`** — يعني هارد-كودد على منتجات الإمارات بس، بغض النظر عن أي بلد المستخدم. والمنتجات اللي شفناها في كاتيجوري `offers-promotions` كانت كلها Egypt-only (`selected_countries: ["EG"]`)، فاتستبعدت كلها. ده باج واضح في النسخة القديمة دي، مش في المنطق بتاعك.

## الخلاصة
| | `apis/v2/new/products` (الثيم، جديد) | `MitchAPI/category.php` (قديم) |
|---|---|---|
| Method | GET | POST |
| فلترة بالدولة | صح (`country` param) | مكسورة — بتفترض UAE بس |
| بيرجع bundles (`type: offer`)؟ | آه | لأ، منتجات WooCommerce عادية بس |
| الكاش | مربوط بنظام invalidation | مفيش |

**النصيحة:** استخدم `apis/v2/new/products?category=offers-promotions` (اللي بعتهولك قبل كده) — ده المسار الصحيح والمحدّث. الـ `MitchAPI/category.php` نظام قديم فيه باج فعلي وممكن يبوظ لأي منتج Egypt-only.

عايز نصلح الباج ده في `MitchAPI/category.php` كمان، ولا الهدف بس كان تتأكد إن مفيش طريقة تانية أنضف؟
