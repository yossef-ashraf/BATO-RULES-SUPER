# ISS-1247 Base deletion logic

- **المشروع:** -Users-yossefashraf-Documents-CodexMitchDesigns-lychee
- **الجلسة:** `6f527d28-54ed-4a69-acfd-e0853372beb8`
- **من:** 2026-09-01T12:06:11.115Z → 2026-09-01T12:43:39.022Z
- **الرسائل:** 62

---

## 👤 إنت

"ISS-1247
Copy link
Website feedback — Lychee, 28 June 2026 (1 item)
Lychee Store Woocommerce
Open
Medium
Average
2 hrs
Details
1 piece of website feedback captured in Bugger on 28 June 2026, on the Lychee site.

Pages (1 page)
• 1 × https://www.lycheeegypt.com/bowl/ — Bowl - Lychee

Reported by
• george.yacoub@mitchdesigns.com (1)

Each item is a subtask below, carrying the page it was filed against and the element it points at.

Subtasks
1
ISS-1247.1
Delete Base

https://www.lycheeegypt.com/bowl/

george.yacoub@mitchdesigns.com
·
28 Jun 2026
·
div.salad-categories.keep-scrolling:nth-of-type(3)
less

Page: Bowl - Lychee
Filed against: https://www.lycheeegypt.com/bowl/
Element: div.site-content.page:nth-of-type(1) > main.page-content > div.salad-page > div.grid:nth-of-type(1) > div.step-one:nth-of-type(1) > div.salad-categories.keep-scrolling:nth-of-type(3)
Reported by: george.yacoub@mitchdesigns.com
In Bugger when taken: new"

دي التاسك بس انا مش امسح الكود انا عاوز لو فيه بس item واحد بس في صفحه Base دي يختاره ال item و ينقل للصفحه اللي بعدها حلل الكود براحتك و خد وقتك و خت راحتك

_(+ 3 صورة مرفقة)_

## 👤 إنت

[Image: original 2940x1514, displayed at 2000x1030. Multiply coordinates by 1.47 to map to original image.]

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "ls && git log --oneline -5",
  "description": "List repo root"
}
```

<sub>↳ نتيجة أداة:</sub>

```
COMPLETE_PRICING_FIX_FINAL.md
Mitch_Designs_Projects_Report.numbers
PRICING_FIX_NOTES.md
PRICING_FIX_NOTES_V2.md
QUICK_REFERENCE.md
TESTING_CHECKLIST.md
absolute
dashboard
index.php
license.txt
myaccount
new-page-prices-migrate
readme.html
wp-activate.php
wp-admin
wp-blog-header.php
wp-comments-post.php
wp-config-sample.php
wp-config.php
wp-content
wp-cron.php
wp-includes
wp-links-opml.php
wp-load.php
wp-login.php
wp-mail.php
wp-settings.php
wp-signup.php
wp-trackback.php
xmlrpc.php
8460789 Merge pull request #208 from mitchdesigns-com/fix/reprice-juice-bundle-variations
9e1d13f Add repricing script for juice bundle variations
4fb1ed7 Merge pull request #203 from mitchdesigns-com/feature/lychee_befit_marassi
4aa4976 Add credentials for lychee_befit_marassi branch
ce9561b Merge pull request #200 from mitchdesigns-com/feature/update-shipping-prices
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rl \"salad-categories\\|salad-page\\|step-one\\|build your own bowl\\|keep-scrolling\" --include=*.php --include=*.js --include=*.css . | head -50",
  "description": "Find salad page files"
}
```

<sub>↳ نتيجة أداة:</sub>

```
(eval):1: no matches found: --include=*.php
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rl \"salad-categories\\|salad-page\\|step-one\\|keep-scrolling\" wp-content/themes wp-content/plugins 2>/dev/null | head -50",
  "description": "Find salad page files in theme/plugins"
}
```

<sub>↳ نتيجة أداة:</sub>

```
wp-content/themes/storefront-child/page-salad-old.php
wp-content/themes/storefront-child/page-wrap-builder-old.php
wp-content/themes/storefront-child/page-wrap-builder.php
wp-content/themes/storefront-child/page-salad.php
wp-content/themes/storefront-child/header.php
wp-content/themes/storefront-child/page-bowl.php
wp-content/themes/storefront-child/includes/new-byo-roles.php
wp-content/themes/storefront-child/assets/js/custom-salad-wrap.js
wp-content/themes/storefront-child/assets/js/main_old.js
wp-content/themes/storefront-child/assets/sass/main.rtl.min.css
wp-content/themes/storefront-child/assets/sass/main.rtl.css
wp-content/themes/storefront-child/assets/js/main.js
wp-content/themes/storefront-child/assets/js/main_old3.js
wp-content/themes/storefront-child/assets/sass/main.min.css
wp-content/themes/storefront-child/assets/sass/main.css
wp-content/themes/storefront-child/assets/sass/helpers/_helpers.scss
wp-content/themes/storefront-child/assets/sass/pages/_salad.scss
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "wc -l wp-content/themes/storefront-child/page-bowl.php wp-content/themes/storefront-child/page-salad.php wp-content/themes/storefront-child/assets/js/custom-salad-wrap.js wp-content/themes/storefront-child/assets/js/main.js",
  "description": "Line counts"
}
```

<sub>↳ نتيجة أداة:</sub>

```
    1145 wp-content/themes/storefront-child/page-bowl.php
    1146 wp-content/themes/storefront-child/page-salad.php
     116 wp-content/themes/storefront-child/assets/js/custom-salad-wrap.js
    3346 wp-content/themes/storefront-child/assets/js/main.js
    5753 total
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/lychee/wp-content/themes/storefront-child/page-bowl.php"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1	<?php
2	/**
3	 * Bowl
4	 * The template for displaying all pages.
5	 *
6	 * This is the template that displays all pages by default.
7	 * Please note that this is the WordPress construct of pages
8	 * and that other 'pages' on your WordPress site will use a
9	 * different template.
10	 *
11	 * @package storefront
12	 */
13	
14	global $language;
15	/*if(get_field('enable_ramadan_custom_time_slot', 'option')){
16	  ?>
17	  <style>
18	  .select-delivery-area a, #shipping-methods label{
19	    opacity: 0.8;
20	    pointer-events: none;
21	  }
22	  </style>
23	  <?php
24	}*/
25	//$is_checkout = !is_wc_endpoint_url('order-received') && is_checkout();
26	get_header();
27	global $selected_product_data, $excluded_state;
28	$selected_product       = get_field('selected_product');
29	$base_col               = get_field('base', $selected_product);
30	$essentials_col         = get_field('essentials', $selected_product);
31	$premiums_col           = get_field('premiums', $selected_product);
32	$dressing_col           = get_field('dressing', $selected_product);
33	$toppings_col           = get_field('toppings', $selected_product);
34	$protein_col            = get_field('protein', $selected_product);
35	$selected_product_data  = wc_get_product($selected_product);
36	$product_price          = get_field('product_price', $selected_product);
37	// if(!empty($product_price)){
38	//   if(isset($_GET('Size'))){
39	//     if($_GET('Size') == 'Small')
40	//     $selected_product_price = 60;
41	//     else if($_GET('Size') == 'Medium')
42	//     $selected_product_price = 75;
43	//     else
44	//     $selected_product_price = 90;
45	//   }
46	// }else{
47	//   $selected_product_price = '60'; // Small Size
48	// }
49	$FetchVariableProduct = new WC_Product_Variable($selected_product_data->get_id());
50	$variationsOfVariableProduct = $FetchVariableProduct->get_children();
51	$requested_size = isset($_GET['Size']) ? trim(strtolower($_GET['Size'])) : 'small';
52	foreach ($variationsOfVariableProduct as $value) {
53	    $single_variation = new WC_Product_Variation($value);
54	    $variation_size = trim(strtolower(implode(" / ", $single_variation->get_variation_attributes())));
55	    if ($variation_size === $requested_size) {
56	        $custom_price = mitch_get_branch_product_custom_price(mitch_get_branch_id(), $value);
57	        if (!empty($custom_price)) {
58	            $selected_product_price = $custom_price;
59	        } else {
60	            $selected_product_price = $single_variation->get_price();
61	        }
62	        break;
63	    }
64	}
65	if (!$selected_product_price || $selected_product_price === 0) {
66	    $custom_price = mitch_get_branch_product_custom_price(mitch_get_branch_id(), $selected_product_data->get_id());
67	    if (!empty($custom_price)) {
68	        $selected_product_price = $custom_price;
69	    } else {
70	        $selected_product_price = get_field('product_price', $selected_product);
71	    }
72	}
73	
74	// Fetching Note For Each Seaction 
75	
76	if($language == 'ar'){
77	  $base_tab_note       = $base_col['tab_note_arabic'];
78	  $essentials_tab_note = $essentials_col['tab_note_arabic'];
79	  $premiums_tab_note   = $premiums_col['tab_note_arabic'];
80	  $dressing_tab_note   = $dressing_col['tab_note_arabic'];
81	  $toppings_tab_note   = $toppings_col['tab_note_arabic'];
82	  $protein_tab_note    = $protein_col['tab_note_arabic'];
83	 
84	}else{
85	
86	  $base_tab_note       = $base_col['tab_note'];
87	  $essentials_tab_note = $essentials_col['tab_note'];
88	  $premiums_tab_note   = $premiums_col['tab_note'];
89	  $dressing_tab_note   = $dressing_col['tab_note'];
90	  $toppings_tab_note   = $toppings_col['tab_note'];
91	  $protein_tab_note    = $protein_col['tab_note'];
92	  
93	}
94	
95	// Arabic and Variations 
96	if($language == 'ar'){
97	  if(isset($_GET['Size'])){
98	    //check for Small [English]
99	    if($_GET['Size'] ==  "small"){
100	      $base_note           = $base_col['note_for_small_arabic'];
101	      $essentials_note     = $essentials_col['note_for_small_arabic'];
102	      $premiums_note       = $premiums_col['note_for_small_arabic'];
103	      $dressing_note       = $dressing_col['note_for_small_arabic'];
104	      $toppings_note       = $toppings_col['note_for_small_arabic'];
105	      $protein_note        = $protein_col['note_for_small_arabic'];
106	    }
107	    // Medium and Large [English]
108	    else {
109	      $base_note           = $base_col['note_arabic'];
110	      $essentials_note     = $essentials_col['note_arabic'];
111	      $premiums_note       = $premiums_col['note_arabic'];
112	      $dressing_note       = $dressing_col['note_arabic'];
113	      $toppings_note       = $toppings_col['note_arabic'];
114	      $protein_note        = $protein_col['note_arabic'];
115	
116	    }
117	  }
118	}
119	
120	
121	//English and Variations 
122	if($language != 'ar'){
123	
124	  //Check Size in URL 
125	
126	  if(isset($_GET['Size'])){
127	    //check for Small [English]
128	    if($_GET['Size'] ==  "small"){
129	      $base_note           = $base_col['note_for_small'];
130	      $essentials_note     = $essentials_col['note_for_small'];
131	      $premiums_note       = $premiums_col['note_for_small'];
132	      $dressing_note       = $dressing_col['note_for_small'];
133	      $toppings_note       = $toppings_col['note_for_small'];
134	      $protein_note        = $protein_col['note_for_small'];
135	    }
136	    // Medium and Large [English]
137	    else {
138	      $base_note           = $base_col['note'];
139	      $essentials_note     = $essentials_col['note'];
140	      $premiums_note       = $premiums_col['note'];
141	      $dressing_note       = $dressing_col['note'];
142	      $toppings_note       = $toppings_col['note'];
143	      $protein_note        = $protein_col['note'];
144	
145	    }
146	  }
147	  else{
148	  // if there is not Size in URL 
149	  // Small is Default 
150	    $base_note           = $base_col['note_for_small'];
151	    $essentials_note     = $essentials_col['note_for_small'];
152	    $premiums_note       = $premiums_col['note_for_small'];
153	    $dressing_note       = $dressing_col['note_for_small'];
154	    $toppings_note       = $toppings_col['note_for_small'];
155	    $protein_note        = $protein_col['note_for_small'];
156	
157	  }
158	}
159	
160	
161	$new_offer_class = '';
162	$available_time  = array();
163	$current_hour    = current_time('H');
164	//if(isset($_GET['test_offer'])){
165	  /*if(get_field('enable_free_juice_offer', 'option')){
166	    $current_hour    = current_time('H');
167	    $available_time  = get_field('free_offer_times', 'option');//array(13, 14); free_offer_times
168	    /*$available_time[]=10;
169	    if(in_array($current_hour, $available_time)){
170	      //$terms           = get_the_terms($selected_product, 'product_cat');
171	    	//foreach($terms as $term_obj){
172	    		//if(in_array($term_obj->slug, array('signature-salads', 'wraps'))){
173	    			$new_offer_class = 'new_offer_class';
174	    			?>
175	    			<style>
176	    			.slick-track{margin: 0 auto !important;}
177	    			</style>
178	    			<?php
179	    			//break;
180	    		//}
181	    	//}
182	    }
183	  }*/
184	//}
185	?>
186	<script>
187	<?php
188	/*$excluded_state = ly_check_product_branch_available();
189	if($excluded_state == true){//&& !empty($_COOKIE['selected_state'])
190	  ?>
191	  var excluded_state = 1;
192	  Cookies.set('excluded_state', 1);
193	  <?php
194	}else{
195	  ?>
196	  var excluded_state = 0;
197	  Cookies.set('excluded_state', 0);
198	  <?php
199	}*/
200	?>
201	</script>
202	<!-- <script src="<?php //echo get_stylesheet_directory_uri();?>/assets/js/custom-salad-wrap.js?no_cash=3"></script> -->
203	<?php
204	/*if(isset($_COOKIE['shipping_method'])){
205	  setcookie('selected_shipping_method', $_COOKIE['shipping_method'], time() + (86400 * 30), "/"); // 86400 = 1 day
206	}*/
207	/*if($_COOKIE['selected_shipping_method'] == 'delivery'){
208	
209	}elseif($_COOKIE['selected_shipping_method'] == 'local_pickup'){
210	
211	}*/
212	/*if( (isset($_COOKIE['selected_area']) && !empty($_COOKIE['selected_area'])) || isset($_COOKIE['selected_branch']) && !empty($_COOKIE['selected_branch']) ){
213	  ?>
214	  <style>
215	  .salad-cart.fixed.stop{display: block !important;}
216	  .salad-cart-total-next-btn{
217	    pointer-events: auto !important;
218	    background-color: #044437 !important;
219	  }
220	  </style>
221	  <?php
222	}*/
223	if(isset($_GET['test_mo'])){
224	  echo '<pre>';
225	  var_dump($_COOKIE);
226	  echo '</pre>';
227	}
228	?>
229	<?php $selected_branch_id = mitch_get_branch_id();?>
230	<?php $selected_stock_controller_branch_id = mitch_get_stock_controller_branch_id(); ?>
231	<div class="salad-page">
232	  <div class="grid">
233	    <div class="step-one">
234	      <div class="page-title">
235	        <div class="col">
236	          <?php if(get_field('title')): ?>
237	            <h1><?php $ar_title_field = get_field('title_arabic', $selected_product); echo ($language == "ar" && $ar_title_field)? $ar_title_field : get_field('title', $selected_product); ?></h1>
238	          <?php else:?>
239	            <h1><?php $ar_title_field = get_field('title_arabic'); echo ($language == "ar" && $ar_title_field)? $ar_title_field : the_title(); ?></h1>
240	          <?php endif; ?>
241	
242	          <?php if( get_field('sub_title') ): ?>
243	            <p><?php echo get_field('sub_title'); ?></p>
244	          <?php endif; ?>
245	        </div>
246	        <!-- <div class="location">
247	          <a href="#popup-area" class="js-popup-opener open-area"><?php echo ($language == "ar")? 'تعديل مكانك' : 'Edit Location'; ?></a>
248	          <p class="deliver-note"><?php echo ($language == "ar")? 'توصيل إلى' : 'Deliver to'; ?> <span></span></p>
249	          <p class="pickup-note"><?php echo ($language == "ar")? 'إستلام من' : 'Pickup from'; ?> <span></span></p>
250	        </div> -->
251	      </div>
252	      <div class="choose-size">
253	        <!-- <h3><?php // echo ($language == "ar")? 'اختار الحجم' : 'Choose Size'; ?></h3> -->
254	        <?php
255	          $handle = new WC_Product_Variable($selected_product_data->get_id());
256	          $variations1 = $handle->get_children();
257	          $i=1;
258	          foreach ($variations1 as $value) {
259	              $single_variation = new WC_Product_Variation($value);
260	              ?>
261	
262	              <label data-variation_value = <?php echo $value ?> for="variation_<?php echo $value ?>" class="check-radio">
263	                  <input type="radio"  product = "<?php echo $selected_product_data->get_id() ?>"  variationname = "<?php echo trim(strtolower(implode(" / ", $single_variation->get_variation_attributes()))) ; ?>"  id="variation_<?php echo $value ?>" name="salad_size" value="<?php echo $single_variation->get_price(); ?>"
264	                   <?php
265	                    
266	                    if(isset($_GET['Size'])){
267	                      if(trim(strtolower(implode(" / ", $single_variation->get_variation_attributes())))  == $_GET['Size'])
268	                      echo "checked='checked'";
269	                    }
270	                    else{
271	                      if($i==1)
272	                      echo "checked='checked'";
273	                      $i++;
274	
275	                    }
276	                   
277	                   ?>/>
278	                  <span class="name">
279	                    <?php
280	                    if(trim(strtolower(implode(" / ", $single_variation->get_variation_attributes()))) == "large" )
281	                     echo implode(" / ", $single_variation->get_variation_attributes()) . " [ Double Portion ]";
282	                     else
283	                     echo implode(" / ", $single_variation->get_variation_attributes());
284	
285	                   
286	                   ?></span>
287	                  <span class="check-icon"></span>
288	              </label>
289	              <?php
290	          }
291	        ?>
292	      </div>
293	
294	      
295	      <div class="salad-categories keep-scrolling">
296	        <div class="salad-category_item current" onclick="ly_control_with_state_divs(excluded_state);" data-tab="delivery">
297	          <span class="num"></span>
298	          <h5><?php echo ($language == "ar")? 'التوصيل':'delivery'?></h5>
299	          <p>
300	          <?php 
301	          if($language == 'ar'){
302	            echo 'اختر منطقتك';
303	          }else{
304	            echo 'Choose your Area';
305	          }
306	          ?>
307	          </p>
308	        </div>
309	        <div class="salad-category_item" data-tab="base">
310	          <span class="num"></span>
311	          <h5><?php echo ($language == "ar")? 'الرئيسي':'Base'?></h5>
312	          <p><?php echo $base_tab_note;?></p>
313	        </div>
314	        <div class="salad-category_item" data-tab="essentials">
315	          <span class="num"></span>
316	          <h5><?php echo ($language == "ar")? 'الأساسيات':'Essentials'?></h5>
317	          <p><?php echo $essentials_tab_note;?></p>
318	        </div>
319	        <div class="salad-category_item" data-tab="premiums">
320	          <span class="num"></span>
321	          <h5><?php echo ($language == "ar")? 'بريميوم':'Premiums'?></h5>
322	          <p><?php echo $premiums_tab_note;?></p>
323	        </div>
324	        <div class="salad-category_item" data-tab="protein">
325	          <span class="num"></span>
326	          <h5><?php echo ($language == "ar")? 'بروتين':'Protein'?></h5>
327	          <p><?php echo $protein_tab_note;?></p>
328	        </div>
329	        <div class="salad-category_item" data-tab="dressing">
330	          <span class="num"></span>
331	          <h5><?php echo ($language == "ar")? 'صوصات':'Dressing'?></h5>
332	          <p><?php echo $dressing_tab_note;?></p>
333	        </div>
334	        <div class="salad-category_item" data-tab="topping" data-step="last">
335	          <span class="num"></span>
336	          <h5><?php echo ($language == "ar")? 'توبيينك':'Toppings'?></h5>
337	          <p><?php echo $toppings_tab_note;?></p>
338	        </div>
339	      </div>
340	
341	      <div class="salad-choosing-items">
342	        <!--#1 Base CanGoNext-->
343	        <section class="salad-choosing-section active" data-section="delivery">
344	          <?php include 'includes/widget-area-new.php';// get_template_part('includes/widget', 'area-new');?>
345	        </section>
346	        
347	        <!--#1 Base
348	
349	        // Variables 
350	
351	        if(isset($_GET['size'] &&  !empty($_GET['Size']))){
352	          
353	
354	        }
355	      
356	      
357	      
358	      -->
359	      <!-- variables for Fetching ACF fields for min and max for each Level   -->
360	      <?php  $result = array(); ?> 
361	
362	      <?php
363	      if(isset($_GET['Size'])){
364	        if($_GET['Size'] == 'small'){
365	        //Base 
366	          $result["Base"]["Min"] = $base_col['min_small_selected'];
367	          $result["Base"]["Max"] = $base_col['max_small_selected'];
368	          $result["Base"]["free"] = $base_col['free_small'];
369	
370	          // Essensials 
371	
372	          $result["Ess"]["Min"] = $essentials_col['min_small_selected'];
373	          $result["Ess"]["Max"] = $essentials_col['max_small_selected_'];
374	          $result["Ess"]["Free"] = $essentials_col['free_small'];
375	
376	          //Premuims 
377	          $result["Prem"]["Min"] =  $premiums_col['min_small_selected_'];
378	          $result["Prem"]["Max"] = $premiums_col['max_small_selected_'];
379	          $result["Prem"]["Free"] = $premiums_col['free_small'];
380	
381	          //Protien
382	          $result["Pro"]["Min"] = $protein_col['min_small_selected'];
383	          $result["Pro"]["Max"] = $protein_col['max_small_selected'];
384	          $result["Pro"]["Free"] = $protein_col['free_small'];
385	
386	          // Dressing 
387	          $result["Dress"]["Min"] = $dressing_col['min_small_selected'];
388	          $result["Dress"]["Max"] = $dressing_col['max_small_selected'];
389	          $result["Dress"]["Free"] = $dressing_col['free_small'];
390	       }else {
391	        // Base 
392	          $result["Base"]["Min"] = $base_col['min_selected'];
393	          $result["Base"]["Max"] = $base_col['max_selected'];
394	          $result["Base"]["free"] = $base_col['free'];
395	
396	          // Essensials 
397	
398	          $result["Ess"]["Min"] = $essentials_col['min_selected'];
399	          $result["Ess"]["Max"] = $essentials_col['max_selected'];
400	          $result["Ess"]["Free"] = $essentials_col['free'];
401	
402	          //Premuims 
403	          $result["Prem"]["Min"] = $premiums_col['min_selected'];
404	          $result["Prem"]["Max"] = $premiums_col['max_selected'];
405	          $result["Prem"]["Free"] = $premiums_col['free'];
406	
407	          //Protien
408	          $result["Pro"]["Min"] = $protein_col['min_selected'];
409	          $result["Pro"]["Max"] = $protein_col['max_selected'];
410	          $result["Pro"]["Free"] = $protein_col['free'];
411	
412	          // Dressing 
413	          $result["Dress"]["Min"] = $dressing_col['min_selected'];
414	          $result["Dress"]["Max"] = $dressing_col['max_selected'];
415	          $result["Dress"]["Free"] = $dressing_col['free'];
416	        }
417	      }
418	      else{
419	         //Base 
420	        $result["Base"]["Min"] = $base_col['min_selected'];
421	        $result["Base"]["Max"] = $base_col['max_selected'];
422	        $result["Base"]["free"] = $base_col['free'];
423	        // Essensials 
424	  
425	        $result["Ess"]["Min"] = $essentials_col['min_selected'];
426	        $result["Ess"]["Max"] = $essentials_col['max_selected'];
427	        $result["Ess"]["Free"] = $essentials_col['free'];
428	  
429	        //Premuims 
430	        $result["Prem"]["Min"] =  $premiums_col['min_selected'];
431	        $result["Prem"]["Max"] = $premiums_col['max_selected'];
432	        $result["Prem"]["Free"] = $premiums_col['free'];
433	  
434	        //Protien
435	        $result["Pro"]["Min"] = $protein_col['min_selected'];
436	        $result["Pro"]["Max"] = $protein_col['max_selected'];
437	        $result["Pro"]["Free"] = $protein_col['free'];
438	  
439	        // Dressing 
440	        $result["Dress"]["Min"] = $dressing_col['min_selected'];
441	        $result["Dress"]["Max"] = $dressing_col['max_selected'];
442	        $result["Dress"]["Free"] = $dressing_col['free'];
443	      }
444	      ?>
445	
446	      <!-- variables for Fetching ACF fields for Note  for each Level   -->
447	      <!--#1 Base -->
448	          <section 
449	        class="salad-choosing-section Base_Parameters" 
450	        data-min_select="<?php echo $result["Base"]['Min'];?>" 
451	        data-max_select="<?php echo $result["Base"]['Max']?>" 
452	        data-section="base"
453	        data-total_selected="0"
454	        data-free=" <?php echo $result["Base"]['free']; ?>"
455	        >
456	        
457	
458	       
459	        
460	       
461	          <div class="titles">
462	            <h4><?php echo ($language == "ar")? 'اختار الصنف الرئيسي':'Choose your salad base'?></h4>
463	            <p><?php echo $base_note;?></p>
464	          </div>
465	          <div class="items">
466	            <?php
467	            $featured_posts = $base_col['products'];
468	            if( $featured_posts ):
469	              $_pf = new WC_Product_Factory();
470	              ?>
471	                <?php
472	                $excluded_branches = (array)get_field('branches', get_the_ID()); //(array)
473	                  foreach( $featured_posts as $post ):
474	
475	                    // Setup this post for WP functions (variable must be named $post).
476	                    setup_postdata($post);
477	                    if(in_array($selected_branch_id, $excluded_branches)){
478	                      continue;
479	                    }
480	                    $product = $_pf->get_product(get_the_ID());
481	                    $disabled_from_branches = get_post_meta($product->get_id(), '_branches', true);
482	                    $stock = $product->get_stock_quantity();
483	                    if ($product->managing_stock()) {
484	                      if ($stock > 0) {
485	                        $show = true;
486	                      }
487	                      if ($stock < 1) {
488	                        $show = false;
489	                      }
490	                      if ($product->backorders_allowed()) {
491	                        $show = true;
492	                      }
493	                    }else{
494	                      if($product->is_in_stock()){
495	                        $show = true;
496	                      }else{
497	                        $show = false;
498	                      }
499	                    }
500	                    if(in_array($selected_stock_controller_branch_id,$disabled_from_branches)){
501	                      $show = false;
502	                    }
503	                    ?>
504	                    <div class="salad-item <?php echo ($show)? '' : 'not-available';?>" data-product_id="<?php echo get_the_ID();?>" data-product_price="<?php echo wc_get_product( get_the_ID() )->get_price();?>" data-extra="0">
505	                      <button type="button" class="delete material-icons">clear</button>
506	                      <div class="pic">
507	                      <?php
508	                      $thumb_id = get_post_thumbnail_id(get_the_ID());
509	                      $alt = get_post_meta($thumb_id, '_wp_attachment_image_alt', true);
510	                      ?>
511	                      <img src="<?php echo (get_the_post_thumbnail_url())? get_the_post_thumbnail_url() : get_stylesheet_directory_uri().'/assets/img/placeholder.png'; ?>" alt="<?php echo $alt; ?>" title="<?php the_title_attribute(); ?>" class="base-img <?php echo (get_the_post_thumbnail_url())? '' : 'placeholder'; ?>">
512	                      </div>
513	                      <h3><?php $ar_title_field = get_field('title_arabic'); echo ($language == 'ar' && $ar_title_field)? $ar_title_field : get_the_title(); ?></h3>
514	                      <?php if( get_field('new') ): ?>
515	                        <span class="item-status"><?php echo($language == 'ar')? 'جديد' : 'New';?></span>
516	                        <?php endif; ?>
517	                      <?php if( !$show ): ?>
518	                        <span class="item-status out-of-stock"><?php echo($language == 'ar')? 'غير متوفر' : 'out of stock';?></span>
519	                      <?php endif; ?>
520	                      <div class="add_to_salad_with_qty" data-cat="base" data-cat_ar="الرئيسي" data-product_ar="<?php $ar_title_field = get_field('title_arabic'); echo ($language == 'ar' && $ar_title_field)? $ar_title_field : get_the_title(); ?>" data-product="<?php echo get_the_title();?>" data-product_id="<?php echo get_the_ID();?>">
521	                        <span class="btn minus disabled"></span>
522	                        <span class="num">0</span>
523	                        <span class="btn plus"></span>
524	                      </div>
525	                    </div>
526	                    <?php endforeach; ?>
527	                <?php
528	                // Reset the global post object so that the rest of the page works correctly.
529	                wp_reset_postdata(); ?>
530	            <?php endif; ?>
531	          </div>
532	        </section>
533	
534	        <!--#2 Essentials -->
535	        <section
536	          class="salad-choosing-section res-essentials Ess_Parameters"
537	          data-min_select="<?php echo $result["Ess"]["Min"];?>"
538	          data-max_select="<?php echo $result["Ess"]["Max"];?>"
539	          data-free="<?php echo $result["Ess"]["Free"];?>"
540	          data-section="essentials"
541	          data-total_selected="0"
542	          
543	          >
544	          <div class="titles">
545	            <h4><?php echo ($language == "ar")? 'اختار الصنف الأساسي':'Choose your salad essentials'?></h4>
546	            <p><?php echo $essentials_note;?></p>
547	          </div>
548	          <div class="items">
549	            <?php
550	            $featured_posts = $essentials_col['products'];
551	            if( $featured_posts ): ?>
552	                <?php foreach( $featured_posts as $post ):
553	
554	                    // Setup this post for WP functions (variable must be named $post).
555	                    setup_postdata($post);
556	                    if(in_array($selected_branch_id, $excluded_branches)){
557	                      continue;
558	                    }
559	                    $product = $_pf->get_product(get_the_ID());
560	                    $disabled_from_branches = get_post_meta($product->get_id(), '_branches', true);
561	                    $stock = $product->get_stock_quantity();
562	                    if ($product->managing_stock()) {
563	                      if ($stock > 0) {
564	                        $show = true;
565	                      }
566	                      if ($stock < 1) {
567	                        $show = false;
568	                      }
569	                      if ($product->backorders_allowed()) {
570	                        $show = true;
571	                      }
572	                    }else{
573	                      if($product->is_in_stock()){
574	                        $show = true;
575	                      }else{
576	                        $show = false;
577	                      }
578	                    }
579	                    if(in_array($selected_stock_controller_branch_id,$disabled_from_branches)){
580	                      $show = false;
581	                    }
582	                    ?>
583	                    <div class="salad-item <?php echo ($show)? '' : 'not-available';?>" data-product_id="<?php echo get_the_ID();?>" data-product_price="<?php echo wc_get_product( get_the_ID() )->get_price();?>" data-extra="0">
584	                      <button type="button"  class="delete material-icons" >clear</button>
585	                      <div class="pic">
586	                      <?php
587	                      $thumb_id = get_post_thumbnail_id(get_the_ID());
588	                      $alt = get_post_meta($thumb_id, '_wp_attachment_image_alt', true);
589	                      ?>
590	                      <img src="<?php echo (get_the_post_thumbnail_url())? get_the_post_thumbnail_url() : get_stylesheet_directory_uri().'/assets/img/placeholder.png'; ?>" alt="<?php echo $alt; ?>" title="<?php the_title_attribute(); ?>" class="base-img <?php echo (get_the_post_thumbnail_url())? '' : 'placeholder'; ?>">
591	                      </div>
592	                      <h3><?php $ar_title_field = get_field('title_arabic'); echo ($language == 'ar' && $ar_title_field)? $ar_title_field : get_the_title(); ?></h3>
593	                      <?php if( get_field('new') ): ?>
594	                      <span class="item-status"><?php echo($language == 'ar')? 'جديد' : 'New';?></span>
595	                      <?php endif; ?>
596	                      <?php if( !$show ): ?>
597	                        <span class="item-status out-of-stock"><?php echo($language == 'ar')? 'غير متوفر' : 'out of stock';?></span>
598	                      <?php endif; ?>
599	                      <div class="add_to_salad_with_qty" data-cat="essentials" data-cat_ar="الأساسيات" data-product_ar="<?php $ar_title_field = get_field('title_arabic'); echo ($language == 'ar' && $ar_title_field)? $ar_title_field : get_the_title(); ?>" data-product="<?php echo get_the_title();?>" data-product_id="<?php echo get_the_ID();?>">
600	                        <span class="btn minus disabled"></span>
601	                        <span class="num">0</span>
602	                        <span class="btn plus"></span>
603	                      </div>
604	                    </div>
605	                    <?php endforeach; ?>
606	                <?php
607	                // Reset the global post object so that the rest of the page works correctly.
608	                wp_reset_postdata(); ?>
609	            <?php endif; ?>
610	          </div>
611	        </section>
612	
613	        <!--#3 Premiums -->
614	        <section
615	          class="salad-choosing-section Prem_Parameters"
616	          data-min_select="<?php echo $result["Prem"]["Min"];?>"
617	          data-max_select="<?php echo $result["Prem"]["Max"];?>"
618	          data-free="<?php echo $result["Prem"]["Free"];?>"
619	          data-section="premiums"
620	          data-min_select= "0"
621	          data-total_selected="0"
622	          >
623	          <div class="titles">
624	            <h4><?php echo ($language == "ar")? 'اختار الصنف البريميوم':'Choose your salad premiums';?></h4>
625	            <p><?php echo $premiums_note;?></p>
626	          </div>
627	          <div class="items">
628	            <?php
629	            $featured_posts = $premiums_col['products'];
630	            if( $featured_posts ): ?>
631	              <?php foreach( $featured_posts as $post ):
632	
633	                  // Setup this post for WP functions (variable must be named $post).
634	                  setup_postdata($post);
635	                  if(in_array($selected_branch_id, $excluded_branches)){
636	                    continue;
637	                  }
638	                  $product = $_pf->get_product(get_the_ID());
639	                  $disabled_from_branches = get_post_meta($product->get_id(), '_branches', true);
640	                  $stock = $product->get_stock_quantity();
641	                  if ($product->managing_stock()) {
642	                    if ($stock > 0) {
643	                      $show = true;
644	                    }
645	                    if ($stock < 1) {
646	                      $show = false;
647	                    }
648	                    if ($product->backorders_allowed()) {
649	                      $show = true;
650	                    }
651	                  }else{
652	                    if($product->is_in_stock()){
653	                      $show = true;
654	                    }else{
655	                      $show = false;
656	                    }
657	                  }
658	                  if(in_array($selected_stock_controller_branch_id,$disabled_from_branches)){
659	                    $show = false;
660	                  }
661	                  ?>
662	                    <div class="salad-item <?php echo ($show)? '' : 'not-available';?>" data-product_id="<?php echo get_the_ID();?>" data-product_price="<?php echo wc_get_product( get_the_ID() )->get_price();?>" data-extra="0">
663	                      <button type="button" class="delete material-icons">clear</button>
664	                      <div class="pic">
665	                      <?php
666	                      $thumb_id = get_post_thumbnail_id(get_the_ID());
667	                      $alt = get_post_meta($thumb_id, '_wp_attachment_image_alt', true);
668	                      ?>
669	                      <img src="<?php echo (get_the_post_thumbnail_url())? get_the_post_thumbnail_url() : get_stylesheet_directory_uri().'/assets/img/placeholder.png'; ?>" alt="<?php echo $alt; ?>" title="<?php the_title_attribute(); ?>" class="base-img <?php echo (get_the_post_thumbnail_url())? '' : 'placeholder'; ?>">
670	                      </div>
671	                      <h3><?php $ar_title_field = get_field('title_arabic'); echo ($language == 'ar' && $ar_title_field)? $ar_title_field : get_the_title(); ?></h3>
672	                      <?php if( get_field('new') ): ?>
673	                      <span class="item-status"><?php echo($language == 'ar')? 'جديد' : 'New';?></span>
674	                      <?php endif; ?>
675	                      <?php if( !$show ): ?>
676	                        <span class="item-status out-of-stock"><?php echo($language == 'ar')? 'غير متوفر' : 'out of stock';?></span>
677	                      <?php endif; ?>
678	                      <div class="add_to_salad_with_qty" data-cat="premiums" data-cat_ar="بريميوم" data-product_ar="<?php $ar_title_field = get_field('title_arabic'); echo ($language == 'ar' && $ar_title_field)? $ar_title_field : get_the_title(); ?>" data-product="<?php echo get_the_title();?>" data-product_id="<?php echo get_the_ID();?>">
679	                        <span class="btn minus disabled"></span>
680	                        <span class="num">0</span>
681	                        <span class="btn plus"></span>
682	                      </div>
683	                    </div>
684	                  <?php endforeach; ?>
685	                <?php
686	                // Reset the global post object so that the rest of the page works correctly.
687	                wp_reset_postdata(); ?>
688	            <?php endif; ?>
689	          </div>
690	        </section>
691	
692	        <!--#4 Protein -->
693	        <section
694	          class="salad-choosing-section Protien_Parameters "
695	          data-min_select="<?php echo $result["Pro"]["Min"]; ?>"
696	          data-max_select="<?php echo $result["Pro"]["Max"]; ?>"
697	          data-section="protein"
698	          data-total_selected="0"
699	          data-min_select="0"
700	          data-free="<?php echo $result["Pro"]["Free"]; ?>"
701	          >
702	          <div class="titles">
703	            <h4><?php echo ($language == "ar")? 'اختار البروتين':'Choose your salad protein';?></h4>
704	            <p><?php echo $protein_note;?></p>
705	          </div>
706	          <div class="items">
707	            <?php
708	            $featured_posts = $protein_col['products'];
709	            if( $featured_posts ): ?>
710	              <?php foreach( $featured_posts as $post ):
711	
712	                  // Setup this post for WP functions (variable must be named $post).
713	                  setup_postdata($post);
714	                  if(in_array($selected_branch_id, $excluded_branches)){
715	                    continue;
716	                  }
717	                  $product = $_pf->get_product(get_the_ID());
718	                  $disabled_from_branches = get_post_meta($product->get_id(), '_branches', true);
719	                  $stock = $product->get_stock_quantity();
720	                  if ($product->managing_stock()) {
721	                    if ($stock > 0) {
722	                      $show = true;
723	                    }
724	                    if ($stock < 1) {
725	                      $show = false;
726	                    }
727	                    if ($product->backorders_allowed()) {
728	                      $show = true;
729	                    }
730	                  }else{
731	                    if($product->is_in_stock()){
732	                      $show = true;
733	                    }else{
734	                      $show = false;
735	                    }
736	                  }
737	                  if(in_array($selected_stock_controller_branch_id,$disabled_from_branches)){
738	                    $show = false;
739	                  }
740	                  ?>
741	                    <div class="salad-item <?php echo ($show)? '' : 'not-available';?>" data-product_id="<?php echo get_the_ID();?>" data-product_price="<?php echo wc_get_product( get_the_ID() )->get_price();?>" data-extra="0">
742	                      <button type="button" class="delete material-icons">clear</button>
743	                      <div class="pic">
744	                      <?php
745	                      $thumb_id = get_post_thumbnail_id(get_the_ID());
746	                      $alt = get_post_meta($thumb_id, '_wp_attachment_image_alt', true);
747	                      ?>
748	                      <img src="<?php echo (get_the_post_thumbnail_url())? get_the_post_thumbnail_url() : get_stylesheet_directory_uri().'/assets/img/placeholder.png'; ?>" alt="<?php echo $alt; ?>" title="<?php the_title_attribute(); ?>" class="base-img <?php echo (get_the_post_thumbnail_url())? '' : 'placeholder'; ?>">
749	                      </div>
750	                      <h3><?php $ar_title_field = get_field('title_arabic'); echo ($language == 'ar' && $ar_title_field)? $ar_title_field : get_the_title(); ?></h3>
751	                      <span class="price"><?php echo wc_get_product( get_the_ID() )->get_price();?> EGP</span>
752	                      <?php if( get_field('new') ): ?>
753	                      <span class="item-status"><?php echo($language == 'ar')? 'جديد' : 'New';?></span>
754	                      <?php endif; ?>
755	                      <?php if( !$show ): ?>
756	                        <span class="item-status out-of-stock"><?php echo($language == 'ar')? 'غير متوفر' : 'out of stock';?></span>
757	                      <?php endif; ?>
758	                      <!-- <a href="#" class="button add_to_salad" data-cat="protein" data-product_ar="<?php $ar_title_field = get_field('title_arabic'); echo ($language == 'ar' && $ar_title_field)? $ar_title_field : get_the_title(); ?>" data-product="<?php echo get_the_title();?>" data-product_id="<?php echo get_the_ID();?>" data-product_img="<?php echo get_the_post_thumbnail_url();?>">
759	                        <span class="visible">Choose</span>
760	                        <span class="hidden">Added</span>
761	                      </a> -->
762	                      <div class="add_to_salad_with_qty" data-cat="protein" data-cat_ar="بروتين" data-product_ar="<?php $ar_title_field = get_field('title_arabic'); echo ($language == 'ar' && $ar_title_field)? $ar_title_field : get_the_title(); ?>" data-product="<?php echo get_the_title();?>" data-product_id="<?php echo get_the_ID();?>">
763	                        <span class="btn minus disabled"></span>
764	                        <span class="num">0</span>
765	                        <span class="btn plus"></span>
766	                      </div>
767	                    </div>
768	                  <?php endforeach; ?>
769	                <?php
770	                // Reset the global post object so that the rest of the page works correctly.
771	                wp_reset_postdata(); ?>
772	            <?php endif; ?>
773	          </div>
774	        </section>
775	
776	        <!--#5 Dressing -->
777	        <section
778	          class="salad-choosing-section Dress_Parameters "
779	          data-min_select="<?php echo $result["Dress"]["Min"];?>"
780	          data-max_select="<?php echo $result["Dress"]["Max"];?>"
781	          data-section="dressing"
782	          data-total_selected="0"
783	          data-min_select="0"
784	          data-free="<?php echo $result["Dress"]["Free"];?>"
785	          >
786	          <div class="titles">
787	            <h4><?php echo ($language == "ar")? 'اختار الصوص':'Choose your salad dressing';?></h4>
788	            <p><?php echo $dressing_note;?></p>
789	          </div>
790	          <div class="items">
791	            <?php
792	            $featured_posts = $dressing_col['products'];
793	            if( $featured_posts ): ?>
794	              <?php foreach( $featured_posts as $post ):
795	
796	                  // Setup this post for WP functions (variable must be named $post).
797	                  setup_postdata($post);
798	                  if(in_array($selected_branch_id, $excluded_branches)){
799	                    continue;
800	                  }
801	                  $product = $_pf->get_product(get_the_ID());
802	                  $disabled_from_branches = get_post_meta($product->get_id(), '_branches', true);
803	                  $stock = $product->get_stock_quantity();
804	                  if ($product->managing_stock()) {
805	                    if ($stock > 0) {
806	                      $show = true;
807	                    }
808	                    if ($stock < 1) {
809	                      $show = false;
810	                    }
811	                    if ($product->backorders_allowed()) {
812	                      $show = true;
813	                    }
814	                  }else{
815	                    if($product->is_in_stock()){
816	                      $show = true;
817	                    }else{
818	                      $show = false;
819	                    }
820	                  }
821	                  if(in_array($selected_stock_controller_branch_id,$disabled_from_branches)){
822	                    $show = false;
823	                  }
824	                  ?>
825	                    <div class="salad-item full" data-product_id="<?php echo get_the_ID();?>" data-product_price="<?php echo wc_get_product( get_the_ID() )->get_price();?>" data-extra="0">
826	                      <button type="button" class="delete material-icons reset-selected" data-product_id="<?php echo get_the_ID();?>"  >clear</button>
827	                      <input type="number" name="" value="1" style="display: none;"/>
828	                      <div class="pic">
829	                      <?php
830	                      $thumb_id = get_post_thumbnail_id(get_the_ID());
831	                      $alt = get_post_meta($thumb_id, '_wp_attachment_image_alt', true);
832	                      ?>
833	                      <img src="<?php echo (get_the_post_thumbnail_url())? get_the_post_thumbnail_url() : get_stylesheet_directory_uri().'/assets/img/placeholder.png'; ?>" alt="<?php echo $alt; ?>" title="<?php the_title_attribute(); ?>" class="base-img <?php echo (get_the_post_thumbnail_url())? '' : 'placeholder'; ?>">
834	                      </div>
835	                      <h3><?php $ar_title_field = get_field('title_arabic'); echo ($language == 'ar' && $ar_title_field)? $ar_title_field : get_the_title(); ?></h3>
836	                      <?php if( get_field('new') ): ?>
837	                      <span class="item-status"><?php echo($language == 'ar')? 'جديد' : 'New';?></span>
838	                      <?php endif; ?>
839	                      <?php if( !$show ): ?>
840	                        <span class="item-status out-of-stock"><?php echo($language == 'ar')? 'غير متوفر' : 'out of stock';?></span>
841	                      <?php else: ?>
842	                      <div class="choose-multi not_selected"  data-product_id="<?php echo get_the_ID();?>"  data-product_ar="<?php $ar_title_field = get_field('title_arabic'); echo ($language == 'ar' && $ar_title_field)? $ar_title_field : get_the_title(); ?>" data-product="<?php echo get_the_title();?>" data-cat="dressing" data-cat_ar="صوصات" data-product_price="<?php echo wc_get_product( get_the_ID() )->get_price();?>">
843	                        <a href="#" class="fake-btn select_dressing  " data-product_id="<?php echo get_the_ID();?>"><?php echo($language == 'ar')? 'حدد الحجم' : 'Select';?></a>
844	                        <?php 
845	                          $handle = new WC_Product_Variable(get_the_ID());
846	                          $variations1 = $handle->get_children();
847	                          foreach ($variations1 as $value) {
848	                              $single_variation = new WC_Product_Variation($value);
849	                              $variation_attributes = $single_variation->get_variation_attributes();
850	                              $variation_size = strtolower(implode(" / ", $variation_attributes));
851	                              
852	                              // For bowls: First dressing based on size (Medium=2oz, Large=3oz)
853	                              // Extra dressing: Always 2oz for both Medium and Large
854	                              $show_variation = false;
855	                              $is_extra_dressing = false;
856	                              
857	                              if (isset($_GET['Size'])) {
858	                                $selected_size = strtolower($_GET['Size']);
859	                                if ($selected_size == 'medium' && strpos($variation_size, '2oz') !== false) {
860	                                  $show_variation = true;
861	                                } else if ($selected_size == 'large') {
862	                                  // For Large: show both 3oz (first) and 2oz (extra)
863	                                  if (strpos($variation_size, '3oz') !== false) {
864	                                    $show_variation = true;
865	                                  } else if (strpos($variation_size, '2oz') !== false) {
866	                                    $show_variation = true;
867	                                    $is_extra_dressing = true;
868	                                  }
869	                                } else if ($selected_size == 'small' && strpos($variation_size, '2oz') !== false) {
870	                                  $show_variation = true;
871	                                }
872	                              } else {
873	                                // Default to small size
874	                                if (strpos($variation_size, '2oz') !== false) {
875	                                  $show_variation = true;
876	                                }
877	                              }
878	                              
879	                              if ($show_variation) {
880	                                $extra_class = $is_extra_dressing ? 'extra-dressing-size' : 'first-dressing-size';
881	                            ?>
882	                              <a href="#" data-product_id="<?php echo get_the_ID(); ?>" data-variation_id="<?php echo $value ?>" data-variation_name="<?php echo implode(" / ", $variation_attributes); ?>" class="add_variation <?php echo $extra_class; ?>"><?php echo implode(" / ", $variation_attributes); ?></a>
883	                            <?php
884	                              }
885	                            }
886	                            ?>
887	                      </div>
888	                      <?php endif; ?>
889	                    </div>
890	                  <?php endforeach; ?>
891	                <?php
892	                // Reset the global post object so that the rest of the page works correctly.
893	                wp_reset_postdata(); ?>
894	            <?php endif; ?>
895	          </div>
896	        </section>
897	
898	        <!--#6 Topping -->
899	        <section
900	          class="salad-choosing-section"
901	          data-section="topping"
902	          data-total_selected="0"
903	          data-min_select="0"
904	          data-free="0"
905	          >
906	          <div class="titles">
907	            <h4><?php echo ($language == "ar")? 'اختار التوبيينك':'Choose your salad topping';?></h4>
908	            <p><?php echo $toppings_note;?></p>
909	          </div>
910	          <div class="items">
911	            <?php
912	            $featured_posts = $toppings_col['products'];
913	            if( $featured_posts ): ?>
914	              <?php foreach( $featured_posts as $post ):
915	
916	                  // Setup this post for WP functions (variable must be named $post).
917	                  setup_postdata($post);
918	                  if(in_array($selected_branch_id, $excluded_branches)){
919	                    continue;
920	                  }
921	                  $product = $_pf->get_product(get_the_ID());
922	                  $disabled_from_branches = get_post_meta($product->get_id(), '_branches', true);
923	                  $stock = $product->get_stock_quantity();
924	                  if ($product->managing_stock()) {
925	                    if ($stock > 0) {
926	                      $show = true;
927	                    }
928	                    if ($stock < 1) {
929	                      $show = false;
930	                    }
931	                    if ($product->backorders_allowed()) {
932	                      $show = true;
933	                    }
934	                  }else{
935	                    if($product->is_in_stock()){
936	                      $show = true;
937	                    }else{
938	                      $show = false;
939	                    }
940	                  }
941	                  if(in_array($selected_stock_controller_branch_id,$disabled_from_branches)){
942	                    $show = false;
943	                  }
944	                  ?>
945	                    <div class="salad-item <?php echo ($show)? '' : 'not-available';?>" data-product_id="<?php echo get_the_ID();?>" data-product_price="<?php echo wc_get_product( get_the_ID() )->get_price();?>" data-extra="0">
946	                      <button type="button" class="delete material-icons">clear</button>
947	                      <div class="pic">
948	                      <?php
949	                      $thumb_id = get_post_thumbnail_id(get_the_ID());
950	                      $alt = get_post_meta($thumb_id, '_wp_attachment_image_alt', true);
951	                      ?>
952	                      <img src="<?php echo (get_the_post_thumbnail_url())? get_the_post_thumbnail_url() : get_stylesheet_directory_uri().'/assets/img/placeholder.png'; ?>" alt="<?php echo $alt; ?>" title="<?php the_title_attribute(); ?>" class="base-img <?php echo (get_the_post_thumbnail_url())? '' : 'placeholder'; ?>">
953	                      </div>
954	                      <h3><?php $ar_title_field = get_field('title_arabic'); echo ($language == 'ar' && $ar_title_field)? $ar_title_field : get_the_title(); ?></h3>
955	                      <span class="price"><?php echo wc_get_product( get_the_ID() )->get_price();?> EGP</span>
956	                      <?php if( get_field('new') ): ?>
957	                      <span class="item-status"><?php echo($language == 'ar')? 'جديد' : 'New';?></span>
958	                      <?php endif; ?>
959	                      <?php if( !$show ): ?>
960	                        <span class="item-status out-of-stock"><?php echo($language == 'ar')? 'غير متوفر' : 'out of stock';?></span>
961	                      <?php endif; ?>
962	                      <div class="add_to_salad_with_qty" data-cat="topping" data-cat_ar="توبيينك" data-product_ar="<?php $ar_title_field = get_field('title_arabic'); echo ($language == 'ar' && $ar_title_field)? $ar_title_field : get_the_title(); ?>" data-product="<?php echo get_the_title();?>" data-product_id="<?php echo get_the_ID();?>">
963	                        <span class="btn minus disabled"></span>
964	                        <span class="num">0</span>
965	                        <span class="btn plus"></span>
966	                      </div>
967	                    </div>
968	                  <?php endforeach; ?>
969	                <?php
970	                // Reset the global post object so that the rest of the page works correctly.
971	                wp_reset_postdata(); ?>
972	            <?php endif; ?>
973	          </div>
974	        </section>
975	
976	      </div>
977	
978	    </div>
979	
980	    <div class="step-two" style="display:none;">
981	
982	      <div class="salad-review">
983	        <h3><?php echo ($language == "ar")? 'مراجعة سلطتك':'Review Your Salad';?></h3>
984	        <div class="salad-content"></div>
985	        <button class="edit-salad"><span class="material-icons">keyboard_arrow_left</span><?php echo($language == 'ar')? 'تعديل' : 'Edit';?></button>
986	        <div class="salad-extra-details">
987	          <h4><?php echo($language == 'ar')? 'مقطع' : 'Chopped';?></h4>
988	          <label for="chopped_yes" class="check-radio">
989	              <input type="radio" id="chopped_yes" name="chopped_type" value="Yes" data-value_ar="yes" checked="checked"/>
990	              <span class="name">yes</span>
991	              <span class="check-icon"></span>
992	          </label>
993	          <label for="chopped_no" class="check-radio">
994	              <input type="radio" id="chopped_no" name="chopped_type" value="No"  data-value_ar="no"/>
995	              <span class="name">no</span>
996	              <span class="check-icon"></span>
997	          </label>
998	
999	          <div style="display: none;">
1000	          <h4><?php echo($language == 'ar')? 'الصوص' : 'Dressing';?></h4>
1001	          <label for="dressing_in" class="check-radio">
1002	              <input type="radio" id="dressing_in" name="dressing_type" value="Inside" data-value_ar="في الداخل"/>
1003	              <span class="name"><?php echo($language == 'ar')? 'في الداخل' : 'Inside';?></span>
1004	              <span class="check-icon"></span>
1005	          </label>
1006	          <label for="dressing_out" class="check-radio">
1007	              <input type="radio" id="dressing_out" name="dressing_type" value="Outside" data-value_ar="في الخارج" checked="checked"/>
1008	              <span class="name"><?php echo($language == 'ar')? 'في الخارج' : 'Outside';?></span>
1009	              <span class="check-icon"></span>
1010	          </label>
1011	          </div>
1012	        </div>
1013	
1014	        <div class="salad-review-actions">
1015	          <div class="row">
1016	            <div class="qty-select">
1017	              <label><?php echo($language == 'ar')? 'الكمية' : 'QTY';?></label>
1018	              <select>
1019	                <option value="1">1</option>
1020	                <option value="2">2</option>
1021	                <option value="3">3</option>
1022	                <option value="4">4</option>
1023	              </select>
1024	            </div>
1025	            <p class="salad-cart-total">
1026	              <label><?php echo($language == 'ar')? 'السعر لكل وحدة' : 'Price per unit';?></label>
1027	              <span class="salad-cart-total_amount" data-original_price="<?php echo $selected_product_price;?>" data-extras_price="0"><?php echo $selected_product_price;?></span> <?php echo($language == 'ar')? 'جنيه' : 'EGP';?>
1028	            </p>
1029	          </div>
1030	          <?php
1031	          if(in_array($current_hour, $available_time) && !empty($new_offer_class)){
1032	            $checkout_class  = '';
1033	            $checkout_class2 = 'redirect_to_checkout_after_offer';
1034	            $continue_shop   = 'continue_shopping_after_offer';
1035	            $open_gift_class = 'open_gift_class';
1036	            $popup_name      = 'popup-gift';
1037	            $new_offer_status= 'yes';
1038	          }else{
1039	            $open_gift_class = '';
1040	            $checkout_class2 = '';
1041	            $checkout_class  = 'express_checkout';
1042	            $continue_shop   = '';
1043	            $popup_name      = 'popup-shopping';
1044	            $new_offer_status= 'no';
1045	          }
1046	          ?>
1047	          <button
1048	            class="<?php echo $open_gift_class.' '.$checkout_class.' '.$checkout_class2;?> btn add_salad_to_cart"
1049	            data-product_id="<?php echo $selected_product_data->get_id();?>"
1050	            data-product_qty="1"
1051	            <?php if($_Get['Size'])
1052	            
1053	            ?>
1054	            data-salad_size="<?php if(isset($_GET['Size']))
1055	            {
1056	              echo $_GET['Size'];
1057	            }
1058	            else{
1059	              echo "Small";
1060	            }    ?>   "
1061	            data-salad_var=""
1062	            data-base_price="<?php echo $selected_product_price;?>"
1063	            data-chopped="Yes"
1064	            data-chopped_ar="Yes"
1065	            data-dressing="Outside"
1066	            data-dressing_ar="Outside"
1067	            data-new_offer_status="<?php echo $new_offer_status;?>"
1068	            data-wrap_type = ""
1069	          >
1070	            <?php echo($language == 'ar')? 'أدفع الآن' : 'Checkout Now';?>
1071	          </button>
1072	          <a
1073	            href="#<?php echo $popup_name;?>"
1074	            class="<?php echo $continue_shop;?> btn borderd add_salad_to_cart"
1075	            data-product_id="<?php echo $selected_product_data->get_id();?>"
1076	            data-product_qty="1"
1077	            data-salad_size="<?php if(isset($_GET['Size']))
1078	            {
1079	              echo $_GET['Size'];
1080	            }
1081	            else{
1082	              echo "Small";
1083	            }    ?>   "
1084	            data-base_price="<?php echo $selected_product_price;?>"
1085	            data-chopped="Yes"
1086	            data-chopped_ar="Yes"
1087	            data-dressing="Outside"
1088	            data-dressing_ar="Outside"
1089	            data-new_offer_status="<?php echo $new_offer_status;?>"
1090	          >
1091	            <?php echo($language == 'ar')? 'أضف إلى السلة و تابع التسوق' : 'Add to Cart & Continue Shopping';?>
1092	          </a>
1093	          <p class="note"><?php echo($language == 'ar')? 'هذا المنتج متاح للتوصيل في نفس اليوم وفي اليوم التالي فقط.' : 'This item is available for same & next day delivery only.';?></p>
1094	
1095	        </div>
1096	      </div>
1097	
1098	    </div>
1099	
1100	
1101	  </div>
1102	
1103	<div class="salad-cart fixed" data-total_cart="<?php echo $selected_product_price;?>">
1104	  <span class="salad-cart-overlay"></span>
1105	  <div class="salad-cart-container">
1106	
1107	
1108	    <div class="salad-cart-body">
1109	      <span class="salad-cart-open"></span>
1110	
1111	      <div class="top">
1112	        <span class="salad-cart-total"><span class="salad-cart-total_amount" data-original_price="<?php echo $selected_product_price;?>" data-extras_price="0"><?php echo $selected_product_price;?></span> <?php echo($language == 'ar')? 'جنيه' : 'EGP';?></span>
1113	        <div class="qty-select">
1114	          <label><?php echo($language == 'ar')? 'الكمية' : 'QTY';?></label>
1115	          <select>
1116	            <option value="1">1</option>
1117	            <option value="2">2</option>
1118	            <option value="3">3</option>
1119	            <option value="4">4</option>
1120	          </select>
1121	        </div>
1122	        <a href="#" class="salad-cart-total-next-btn CanGoNext" data-next="base" data-current="delivery"><?php echo($language == 'ar')? 'التالي' : 'Next';?></a>
1123	      </div>
1124	
1125	      <div class="content">
1126	        <ul class="items"></ul>
1127	      </div>
1128	
1129	    </div>
1130	
1131	    <div class="salad-cart-footer">
1132	      <span class="salad-cart-total"><span class="salad-cart-total_amount" data-original_price="<?php echo $selected_product_price;?>" data-extras_price="0"><?php echo $selected_product_price;?></span> <?php echo($language == 'ar')? 'جنيه' : 'EGP';?></span>
1133	      <a href="#" class="salad-cart-total-next-btn CanGoNext" data-next="base" data-current="delivery"><?php echo($language == 'ar')? 'التالي' : 'Next';?></a>
1134	    </div>
1135	
1136	  </div>
1137	</div>
1138	<div class="salad-cart-holder"></div>
1139	</div>
1140	
1141	<?php
1142	lychee_byo_new_offer_roles($current_hour, $available_time, $new_offer_class);
1143	
1144	get_footer();
1145	include_once 'includes/new-byo-roles.php';
1146	
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -n \"CanGoNext\\|salad-cart-total-next-btn\\|data-next\\|salad-category_item\\|add_to_salad_with_qty\\|goToNextStep\\|data-tab\\|switchTab\\|\\.plus\\|total_selected\\|min_select\\|salad-choosing-section\" wp-content/themes/storefront-child/assets/js/main.js",
  "description": "Find nav logic in main.js"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1024:            $('.salad-cart-total-next-btn').removeClass('CanGoNext');
1028:            $('.salad-cart-total-next-btn').addClass('CanGoNext');
1077:                $('.salad-cart-total-next-btn').removeClass('CanGoNext');
1080:                $('.salad-cart-total-next-btn').addClass('CanGoNext');
1670:    let $itemSelected = parseInt($('.salad-choosing-section.active').attr('data-total_selected'));
1671:    var $cat = $('.salad-choosing-section.active').data('section');
1672:    let $colMinSelect = $('.salad-choosing-section[data-section="' + $cat + '"]').data('min_select');
1676:        $(this).closest('.salad-choosing-section').addClass('CanGoNext');
1677:        $('.salad-cart-total-next-btn').addClass('CanGoNext');
1678:        $('.salad-category_item[data-tab="' + $cat + '"]').next().addClass('can-click');
1680:        $(this).closest('.salad-choosing-section').removeClass('CanGoNext');
1682:            $('.salad-cart-total-next-btn').removeClass('CanGoNext');
1683:            $('.salad-cart-total-next-btn').removeClass('CanGoNext2');
1685:        $('.salad-category_item[data-tab="' + $cat + '"]').next().removeClass('can-click');
1691:    let $maxSelected = $('.salad-choosing-section.active').data('max_select');
1692:    let $cat = $('.salad-choosing-section.active').data('section');
1693:    let $itemSelected = parseInt($('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-total_selected'));
1699:            $('.salad-choosing-section[data-section="' + $cat + '"]').find('.plus').addClass('disabled');
1700:            $('.salad-cart .items li[data-cat="' + $cat + '"]').find('.plus').addClass('disabled');
1702:            $('.salad-cart .items li[data-product_id="' + $productID + '"]').find('.plus').addClass('disabled');
1706:            $('.salad-choosing-section[data-section="' + $cat + '"]').find('.plus').removeClass('disabled');
1707:            $('.salad-cart .items li[data-cat="' + $cat + '"]').find('.plus').removeClass('disabled');
1709:            $('.salad-cart .items li[data-product_id="' + $productID + '"]').find('.plus').removeClass('disabled');
1723:function check_total_selected($productID) {
1724:    // console.log('check_total_selected');
1725:    // console.log('check_total_selected $productID',$productID);
1726:    let $cat = $('.add_to_salad_with_qty[data-product_id="' + $productID + '"]').data('cat');
1727:    let $itemSelected = $('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-total_selected');
1730:    // console.log('check_total_selected $productID',$item_qty);
1731:    $('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-total_selected', $itemSelected - $product_selected);
1747:    $(document).on('click', '.salad-category_item', function () {
1756:        $('.salad-choosing-section').removeClass('active');
1757:        $('.salad-choosing-section').removeClass('current');
1758:        $('.salad-choosing-section[data-section="' + $selectedCat + '"]').addClass('active');
1760:            $('.salad-cart-total-next-btn').attr('data-next', $nextselectedCat);
1761:            $('.salad-cart-total-next-btn').attr('data-current', $selectedCat);
1766:                $('.salad-cart-total-next-btn').addClass('show-review')
1770:                $('.salad-cart-total-next-btn').removeClass('show-review')
1777:    $(document).on('click', '.salad-cart-total-next-btn', function () {
1778:        let $nextCat = $(this).attr('data-next');
1780:        $('.salad-category_item[data-tab="' + $nextCat + '"]').click();
1781:        let $colMinSelect = $('.salad-choosing-section[data-section="' + $nextCat + '"]').data('min_select');
1787:        let leftPos = $('.salad-category_item.current:not(.active)').offset().left;
2023:    $(document).on('click', '.add_to_salad_with_qty .btn ', function (e) {
2032:        let $minSelected = $(this).closest('.salad-choosing-section').data('min_select');
2033:        let $free = $(this).closest('.salad-choosing-section').data('free');
2034:        let $maxSelected = $(this).closest('.salad-choosing-section').data('max_select');
2035:        let $order = $(this).closest('.salad-choosing-section').index();
2037:        let $itemSelected = parseInt($(this).closest('.salad-choosing-section').attr('data-total_selected'));
2141:            $('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-total_selected', $itemSelected);
2221:            $('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-total_selected', $itemSelected - 1);
2233:        var $cat = $('.salad-item[data-product_id="' + $productID + '"]').find('.add_to_salad_with_qty').data('cat');
2235:        var $maxSelected = $('.salad-choosing-section[data-section="' + $cat + '"]').data('max_select');
2236:        let $itemSelected = parseInt($('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-total_selected'));
2238:        let $free = $('.salad-choosing-section[data-section="' + $cat + '"]').data('free');
2311:            $('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-total_selected', $itemSelected);
2345:            $('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-total_selected', $itemSelected);
2364:        let $minSelected = $(this).closest('.salad-choosing-section').data('min_select');
2365:        let $order = $(this).closest('.salad-choosing-section').index();
2366:        let $free = $(this).closest('.salad-choosing-section').data('free');
2370:        let $itemSelected = parseInt($(this).closest('.salad-choosing-section').attr('data-total_selected'));
2440:            $('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-total_selected', $itemSelected);
2478:            $('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-total_selected', $itemSelected);
2532:            $(this).closest('.salad-choosing-section').addClass('CanGoNext');
2533:            $('.salad-cart-total-next-btn').addClass('CanGoNext');
2535:            $(this).closest('.salad-choosing-section').removeClass('CanGoNext');
2536:            $('.salad-cart-total-next-btn').removeClass('CanGoNext');
2547:        var dressingSelected = parseInt($('.salad-choosing-section[data-section="dressing"]').attr('data-total_selected')) || 0;
2584:        let $cat = $('.add_to_salad_with_qty[data-product_id="' + $productID + '"]').data('cat');
2585:        let $itemSelected = $('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-total_selected');
2598:                $('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-total_selected', $itemSelected - $item_qty);
2608:        let $cat = $(this).closest('.salad-choosing-section').data('section');
2609:        let $itemSelected = parseInt($('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-total_selected'));
2614:        let $free = parseInt($('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-free'));
2651:            $('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-total_selected', $itemSelected - $product_selected);
2664:            check_total_selected($productID);
3230:            $('.Base_Parameters').attr('data-min_select',$result['Base']['Min']);
3236:            $('.Ess_Parameters').attr('data-min_select',$result['Ess']['Min']);
3241:            $('.Prem_Parameters').attr('data-min_select' , $result["Prem"]["Min"]);
3246:            $('.Protien_Parameters').attr('data-min_select' , $result["Pro"]["Min"]);
3251:            $('.Dress_Parameters').attr('data-min_select' , $result["Dress"]["Min"]);
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/lychee/wp-content/themes/storefront-child/assets/js/main.js",
  "offset": 1740,
  "limit": 120
}
```

<sub>↳ نتيجة أداة:</sub>

```
1740	    }, 1500);
1741	}
1742	
1743	
1744	$(window).bind("load", function () {
1745	    $('.wishlist_type_btn:nth-child(4)').addClass('checked');
1746	
1747	    $(document).on('click', '.salad-category_item', function () {
1748	        let $selectedCat = $(this).data('tab');
1749	        let $step = $(this).data('step');
1750	        let $nextselectedCat = $(this).next().data('tab');
1751	
1752	        $(this).removeClass('active').addClass('current');
1753	        $(this).prevAll().addClass('active');
1754	        $(this).nextAll().removeClass('active').removeClass('current');
1755	
1756	        $('.salad-choosing-section').removeClass('active');
1757	        $('.salad-choosing-section').removeClass('current');
1758	        $('.salad-choosing-section[data-section="' + $selectedCat + '"]').addClass('active');
1759	        setTimeout(function () {
1760	            $('.salad-cart-total-next-btn').attr('data-next', $nextselectedCat);
1761	            $('.salad-cart-total-next-btn').attr('data-current', $selectedCat);
1762	            check_cart_btn();
1763	        }, 200);
1764	        if ($step == 'last') {
1765	            setTimeout(function () {
1766	                $('.salad-cart-total-next-btn').addClass('show-review')
1767	            }, 200);
1768	        } else {
1769	            setTimeout(function () {
1770	                $('.salad-cart-total-next-btn').removeClass('show-review')
1771	            }, 200);
1772	        }
1773	
1774	        return false;
1775	    });
1776	
1777	    $(document).on('click', '.salad-cart-total-next-btn', function () {
1778	        let $nextCat = $(this).attr('data-next');
1779	        let $currentCat = $(this).attr('data-current');
1780	        $('.salad-category_item[data-tab="' + $nextCat + '"]').click();
1781	        let $colMinSelect = $('.salad-choosing-section[data-section="' + $nextCat + '"]').data('min_select');
1782	        // $('.salad-cart-body').slideUp();
1783	        $('body').removeClass('active-salad-cart');
1784	        // $(window).scroll();
1785	        check_cart_btn();
1786	        $('html,body').animate({ scrollTop: $(".salad-categories").offset().top }, 'slow');
1787	        let leftPos = $('.salad-category_item.current:not(.active)').offset().left;
1788	        $('.salad-categories').animate({ scrollLeft: leftPos });
1789	
1790	        return false;
1791	    });
1792	
1793	    $(document).on('click', '.show-review', function () {
1794	        $('.salad-page .step-one').hide();
1795	        $('.salad-page .salad-cart').hide();
1796	        $('.salad-page .step-two').show();
1797	
1798	        var $content = $('.salad-content');
1799	        $content.html('');
1800	
1801	        let array_of_base = $.grep(jsonSaladItems, function (v) {
1802	            return v.category === "base";
1803	        });
1804	
1805	        let array_of_essentials = $.grep(jsonSaladItems, function (v) {
1806	            return v.category === "essentials";
1807	        });
1808	        let array_of_premiums = $.grep(jsonSaladItems, function (v) {
1809	            return v.category === "premiums";
1810	        });
1811	        let array_of_dressing = $.grep(jsonSaladItems, function (v) {
1812	            return v.category === "dressing";
1813	        });
1814	        let array_of_topping = $.grep(jsonSaladItems, function (v) {
1815	            return v.category === "topping";
1816	        });
1817	        let array_of_protein = $.grep(jsonSaladItems, function (v) {
1818	            return v.category === "protein";
1819	        });
1820	
1821	        var ul = $("<ul>").addClass("categories");
1822	        var lists = Object.create(null);
1823	        /*jsonSaladItems.forEach(function (snippet) {
1824	            var list = lists[snippet.category];
1825	            if (!list) {
1826	                list = lists[snippet.category] = $("<p>");
1827	                var item = $("<li>").addClass("category").text(snippet.category);
1828	                item.append(list);
1829	                ul.append(item);
1830	            }
1831	            list.append($("<span>").addClass("item hide-ar").text(snippet.display_name));
1832	            list.append($("<span>").addClass("item show-ar").text(snippet.display_name_ar));
1833	        });*/
1834	        array_of_base.forEach(function (snippet) {
1835	            var list = lists[snippet.category];
1836	            if (!list) {
1837	                list = lists[snippet.category] = $("<p>");
1838	                var item = $("<li>").addClass("category").text(snippet.category);
1839	                item.append(list);
1840	                ul.append(item);
1841	            }
1842	            list.append($("<span>").addClass("item hide-ar").text(snippet.display_name));
1843	            list.append($("<span>").addClass("item show-ar").text(snippet.display_name_ar));
1844	        });
1845	        array_of_essentials.forEach(function (snippet) {
1846	            var list = lists[snippet.category];
1847	            if (!list) {
1848	                list = lists[snippet.category] = $("<p>");
1849	                var item = $("<li>").addClass("category").text(snippet.category);
1850	                item.append(list);
1851	                ul.append(item);
1852	            }
1853	            list.append($("<span>").addClass("item hide-ar").text(snippet.display_name));
1854	            list.append($("<span>").addClass("item show-ar").text(snippet.display_name_ar));
1855	        });
1856	        array_of_premiums.forEach(function (snippet) {
1857	            var list = lists[snippet.category];
1858	            if (!list) {
1859	                list = lists[snippet.category] = $("<p>");
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -n \"ly_control_with_state_divs\\|check_cart_btn\\|CanGoNext\\|step-one\\|'base'\\|\\\"base\\\"\\|data-tab=\\\"base\\\"\\|Base_Parameters\\|next-btn2\\|select-delivery\\|shipping-method\\|salad-cart fixed\\|\\.stop\" wp-content/themes/storefront-child/assets/js/main.js | head -80",
  "description": "Search delivery/base transition"
}
```

<sub>↳ نتيجة أداة:</sub>

```
1024:            $('.salad-cart-total-next-btn').removeClass('CanGoNext');
1028:            $('.salad-cart-total-next-btn').addClass('CanGoNext');
1077:                $('.salad-cart-total-next-btn').removeClass('CanGoNext');
1080:                $('.salad-cart-total-next-btn').addClass('CanGoNext');
1650:function check_cart_btn() {
1676:        $(this).closest('.salad-choosing-section').addClass('CanGoNext');
1677:        $('.salad-cart-total-next-btn').addClass('CanGoNext');
1680:        $(this).closest('.salad-choosing-section').removeClass('CanGoNext');
1682:            $('.salad-cart-total-next-btn').removeClass('CanGoNext');
1683:            $('.salad-cart-total-next-btn').removeClass('CanGoNext2');
1762:            check_cart_btn();
1785:        check_cart_btn();
1794:        $('.salad-page .step-one').hide();
1802:            return v.category === "base";
1995:        $('.salad-page .step-one').show();
2051:                    if ($cat === 'base') {
2080:                if ($cat == 'base') {
2124:                if ($cat === 'base') {
2202:                    if ($cat === 'base') {
2227:        check_cart_btn();
2350:        check_cart_btn();
2386:                if ($cat == 'base') {
2447:            if ($cat == 'base') {
2532:            $(this).closest('.salad-choosing-section').addClass('CanGoNext');
2533:            $('.salad-cart-total-next-btn').addClass('CanGoNext');
2535:            $(this).closest('.salad-choosing-section').removeClass('CanGoNext');
2536:            $('.salad-cart-total-next-btn').removeClass('CanGoNext');
2538:        check_cart_btn();
2602:        check_cart_btn();
2666:            check_cart_btn();
2673:        check_cart_btn();
3230:            $('.Base_Parameters').attr('data-min_select',$result['Base']['Min']);
3231:            $('.Base_Parameters').attr('data-max_select',$result['Base']['Max']);
3232:            $('.Base_Parameters').attr('data-free',$result['Base']['Free']);
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/lychee/wp-content/themes/storefront-child/assets/js/main.js",
  "offset": 1640,
  "limit": 100
}
```

<sub>↳ نتيجة أداة:</sub>

```
1640	    }
1641	});
1642	//
1643	jQuery('.product-remove .remove').on('click', function () {
1644	    if ($('body').hasClass('rtl')) {
1645	        console.log('product remove click');
1646	        fun_translate();
1647	    }
1648	});
1649	
1650	function check_cart_btn() {
1651	    if ($(window).width() > 767) {
1652	        $(window).scroll();
1653	    }
1654	    let footerTop = $('footer').offset().top;
1655	    let nav = $('.salad-cart');
1656	    let stopPoint = footerTop;
1657	    $(window).scroll(function () {
1658	        var nav = $('.salad-cart');
1659	        var stopPoint = footerTop;
1660	        winScroll = $(window).scrollTop();
1661	        if (winScroll + winHeight >= stopPoint) {
1662	            nav.addClass("stop");
1663	            $('.salad-cart-holder').height(0);
1664	        } else {
1665	            nav.removeClass("stop");
1666	            $('.salad-cart-holder').height($('.salad-cart').outerHeight());
1667	        }
1668	    });
1669	
1670	    let $itemSelected = parseInt($('.salad-choosing-section.active').attr('data-total_selected'));
1671	    var $cat = $('.salad-choosing-section.active').data('section');
1672	    let $colMinSelect = $('.salad-choosing-section[data-section="' + $cat + '"]').data('min_select');
1673	    // console.log('$colMinSelect',$colMinSelect);
1674	    // console.log('$itemSelected',$itemSelected);
1675	    if ($colMinSelect <= $itemSelected) {
1676	        $(this).closest('.salad-choosing-section').addClass('CanGoNext');
1677	        $('.salad-cart-total-next-btn').addClass('CanGoNext');
1678	        $('.salad-category_item[data-tab="' + $cat + '"]').next().addClass('can-click');
1679	    } else {
1680	        $(this).closest('.salad-choosing-section').removeClass('CanGoNext');
1681	        if ($cat !== 'delivery') {
1682	            $('.salad-cart-total-next-btn').removeClass('CanGoNext');
1683	            $('.salad-cart-total-next-btn').removeClass('CanGoNext2');
1684	        }
1685	        $('.salad-category_item[data-tab="' + $cat + '"]').next().removeClass('can-click');
1686	    }
1687	    check_empty_salad_cart();
1688	}
1689	
1690	function check_min_items($productID) {
1691	    let $maxSelected = $('.salad-choosing-section.active').data('max_select');
1692	    let $cat = $('.salad-choosing-section.active').data('section');
1693	    let $itemSelected = parseInt($('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-total_selected'));
1694	
1695	    if ($maxSelected) {
1696	        console.log('$maxSelected', $maxSelected);
1697	        console.log('$itemSelected', $itemSelected);
1698	        if ($maxSelected <= $itemSelected) {
1699	            $('.salad-choosing-section[data-section="' + $cat + '"]').find('.plus').addClass('disabled');
1700	            $('.salad-cart .items li[data-cat="' + $cat + '"]').find('.plus').addClass('disabled');
1701	            // $('.salad-cart .items li[data-cat="'+ $cat +'"]').find('.minus').removeClass('disabled');
1702	            $('.salad-cart .items li[data-product_id="' + $productID + '"]').find('.plus').addClass('disabled');
1703	
1704	
1705	        } else {
1706	            $('.salad-choosing-section[data-section="' + $cat + '"]').find('.plus').removeClass('disabled');
1707	            $('.salad-cart .items li[data-cat="' + $cat + '"]').find('.plus').removeClass('disabled');
1708	            // $('.salad-cart .items li[data-cat="'+ $cat +'"]').find('.minus').addClass('disabled');
1709	            $('.salad-cart .items li[data-product_id="' + $productID + '"]').find('.plus').removeClass('disabled');
1710	
1711	        }
1712	    }
1713	}
1714	
1715	function check_empty_salad_cart() {
1716	    if ($('.salad-cart .items li').length == 0) {
1717	        $('.salad-cart .items').addClass('empty');
1718	    } else {
1719	        $('.salad-cart .items').removeClass('empty');
1720	    }
1721	}
1722	
1723	function check_total_selected($productID) {
1724	    // console.log('check_total_selected');
1725	    // console.log('check_total_selected $productID',$productID);
1726	    let $cat = $('.add_to_salad_with_qty[data-product_id="' + $productID + '"]').data('cat');
1727	    let $itemSelected = $('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-total_selected');
1728	    let $item_qty = $('.salad-item[data-product_id="' + $productID + '"] input[type="number"]').val();
1729	    let $product_selected = parseInt($('.salad-item[data-product_id="' + $productID + '"]').attr('data-extra'));
1730	    // console.log('check_total_selected $productID',$item_qty);
1731	    $('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-total_selected', $itemSelected - $product_selected);
1732	
1733	}
1734	
1735	function check_total_price() {
1736	    setTimeout(function () {
1737	        let original_price = parseInt($(".salad-cart-footer .salad-cart-total_amount").attr('data-original_price'));
1738	        let extra_price = parseInt($(".salad-cart-footer .salad-cart-total_amount").attr('data-extras_price'));
1739	        $('.salad-cart-total_amount').html(original_price + extra_price);
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/lychee/wp-content/themes/storefront-child/assets/js/main.js",
  "offset": 2023,
  "limit": 160
}
```

<sub>↳ نتيجة أداة:</sub>

```
2023	    $(document).on('click', '.add_to_salad_with_qty .btn ', function (e) {
2024	        e.preventDefault();
2025	        let $cat = $(this).parent().data('cat');
2026	        let $cat_ar = $(this).parent().data('cat_ar');
2027	        let $product = $(this).parent().data('product');
2028	        let $product_ar = $(this).parent().data('product_ar');
2029	        let $productID = $(this).parent().data('product_id');
2030	        let $productImg = $(this).closest('.salad-item').find('img').attr('src');
2031	        let $productPrice = $(this).closest('.salad-item').data('product_price');
2032	        let $minSelected = $(this).closest('.salad-choosing-section').data('min_select');
2033	        let $free = $(this).closest('.salad-choosing-section').data('free');
2034	        let $maxSelected = $(this).closest('.salad-choosing-section').data('max_select');
2035	        let $order = $(this).closest('.salad-choosing-section').index();
2036	        let found = false;
2037	        let $itemSelected = parseInt($(this).closest('.salad-choosing-section').attr('data-total_selected'));
2038	
2039	        if ($(this).hasClass('plus')) {
2040	            let itemQty = 1;
2041	            for (index in jsonSaladItems) {
2042	                if (jsonSaladItems[index].uniqueID == $productID) {
2043	                    let itemQty = jsonSaladItems[index].qty += 1;
2044	                    jsonSaladItems[index].totalPrice = jsonSaladItems[index].qty * jsonSaladItems[index].price;
2045	                    jsonSaladItems[index].display_name = itemQty + 'x ' + $product;
2046	                    let itemTotal = jsonSaladItems[index].price;
2047	                    let current_num = parseInt($(".salad-cart-footer .salad-cart-total_amount").attr('data-original_price'));
2048	                    let current_extra_num = parseInt($(".salad-cart-footer .salad-cart-total_amount").attr('data-extras_price'));
2049	
2050	                    // Fix: Base section - first item should be free, additional items should add to price
2051	                    if ($cat === 'base') {
2052	                        // For base: first item is free, additional items add to price
2053	                        if ($itemSelected > $free) {
2054	                            $('.salad-cart-total_amount').attr('data-extras_price', current_extra_num + itemTotal);
2055	                            check_total_price();
2056	                        }
2057	                    } else if ($itemSelected >= $free) {
2058	                        // console.log('$itemSelected akbr free')
2059	                        $('.salad-cart-total_amount').attr('data-extras_price', current_extra_num + itemTotal);
2060	                        check_total_price();
2061	                    }
2062	
2063	                    found = true;
2064	                    $(this).siblings('input').val(itemQty);
2065	                    if (itemQty > 0) {
2066	                        $(this).siblings('.minus').removeClass('disabled');
2067	                        $('.salad-cart .items li[data-product_id="' + $productID + '"]').find('.minus').removeClass('disabled');
2068	                    } else {
2069	                        $(this).siblings('.minus').addClass('disabled');
2070	                        $('.salad-cart .items li[data-product_id="' + $productID + '"]').find('.minus').addClass('disabled');
2071	                    }
2072	
2073	                    let $item_extra = parseInt($(this).closest('.salad-item').attr('data-extra'));
2074	                    $('.salad-item[data-product_id="' + $productID + '"]').attr('data-extra', $item_extra + 1);
2075	                    $('.salad-item[data-product_id="' + $productID + '"]').find('span.num').text($item_extra + 1);
2076	                    $('.salad-cart .items li[data-product_id="' + $productID + '"]').find('span.num').text($item_extra + 1);
2077	                }
2078	            }
2079	            if (!found) {
2080	                if ($cat == 'base') {
2081	                    cat_ordering = 1;
2082	                } else if ($cat == 'essentials') {
2083	                    cat_ordering = 2;
2084	                } else if ($cat == 'premiums') {
2085	                    cat_ordering = 3;
2086	                } else if ($cat == 'protein') {
2087	                    cat_ordering = 4;
2088	                } else if ($cat == 'dressing') {
2089	                    cat_ordering = 5;
2090	                } else if ($cat == 'topping') {
2091	                    cat_ordering = 6;
2092	                }
2093	                jsonSaladItems.push(
2094	                    {
2095	                        "category": $cat,
2096	                        "category_ar": $cat_ar,
2097	                        "name": $product,
2098	                        "name_ar": $product_ar,
2099	                        "qty": itemQty,
2100	                        "uniqueID": $productID,
2101	                        "price": $productPrice,
2102	                        "totalPrice": itemQty * $productPrice,
2103	                        "display_name": itemQty + 'x ' + $product,
2104	                        "display_name_ar": itemQty + 'x ' + $product_ar,
2105	                        'cat_ordering': cat_ordering
2106	                    }
2107	                );
2108	                $('.salad-cart .items').append('<li data-product_id="' + $productID + '" data-cat="' + $cat + '" style="order:' + $order + ';"><button class="remove-multi"><i class="material-icons">close</i></button><img src="' + $productImg + '" alt=""/><h4>' + $product + '</h4><div class="qty"><span class="btn minus"></span><span class="num"></span><span class="btn plus"></span></div></li>');
2109	
2110	                localStorage.setItem("saladitems", JSON.stringify(jsonSaladItems));
2111	                if (itemQty > 0) {
2112	                    $(this).siblings('.minus').removeClass('disabled');
2113	                } else {
2114	                    $(this).siblings('.minus').addClass('disabled');
2115	                }
2116	
2117	                let itemTotal = $productPrice;
2118	                // let current_num = parseInt($(".salad-cart-footer .salad-cart-total_amount").text());
2119	
2120	                let current_num = parseInt($(".salad-cart-footer .salad-cart-total_amount").attr('data-original_price'));
2121	                let current_extra_num = parseInt($(".salad-cart-footer .salad-cart-total_amount").attr('data-extras_price'));
2122	
2123	                // Fix: Base section - first item should be free, additional items should add to price
2124	                if ($cat === 'base') {
2125	                    // For base: first item is free, additional items add to price
2126	                    if ($itemSelected > $free) {
2127	                        $('.salad-cart-total_amount').attr('data-extras_price', current_extra_num + itemTotal);
2128	                        check_total_price();
2129	                    }
2130	                } else if ($itemSelected >= $free) {
2131	                    $('.salad-cart-total_amount').attr('data-extras_price', current_extra_num + itemTotal);
2132	                    check_total_price();
2133	                }
2134	                let $item_extra = parseInt($(this).closest('.salad-item').attr('data-extra'));
2135	                $('.salad-item[data-product_id="' + $productID + '"]').attr('data-extra', $item_extra + 1);
2136	                $('.salad-item[data-product_id="' + $productID + '"]').find('span.num').text($item_extra + 1);
2137	                $('.salad-cart .items li[data-product_id="' + $productID + '"]').find('span.num').text($item_extra + 1);
2138	            }
2139	
2140	            $itemSelected += 1;
2141	            $('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-total_selected', $itemSelected);
2142	            $('.salad-item[data-product_id="' + $productID + '"]').addClass('selected');
2143	            let current_logged_in_user_email = $('.Pass_User_Data').data('current_user_email');
2144	            let current_logged_in_user_fname = $('.Pass_User_Data').data('current_user_fname');
2145	            let current_logged_in_user_lname = $('.Pass_User_Data').data('current_user_lname');
2146	            let current_logged_in_user_phone = $('.Pass_User_Data').data('current_user_phone');
2147	
2148	            //console.log("Your Mail is : " + current_logged_in_user_email);
2149	            if (!$('body').hasClass('staging')) {
2150	
2151	                // Facebook Event for Browser 
2152	                fbq('trackCustom', 'AddIngredients', {
2153	                    content_name: $product,
2154	                    content_category: 'Salad',
2155	                    content_type: 'product',
2156	                    value: $productPrice,
2157	                    currency: 'EGP',
2158	                }, { eventID: 'lychee.7' });
2159	
2160	                // Facebook Event for Server 
2161	                $.ajax({
2162	                    type: 'POST',
2163	                    url: $('meta[name=ajax_url]').attr('content'),
2164	                    data: {
2165	                        action: 'fb_addingredients_event',
2166	                        content_name: $product,
2167	                        content_category: 'Salad',
2168	                        content_type: 'product',
2169	                        value: $productPrice,
2170	                        em: current_logged_in_user_email,
2171	                        fn: current_logged_in_user_fname,
2172	                        ln: current_logged_in_user_lname,
2173	                        ph: current_logged_in_user_phone,
2174	                        currency: 'EGP',
2175	                        event_source_url: window.location.href,
2176	                        user_agent: navigator.userAgent
2177	
2178	                    }
2179	
2180	
2181	
2182	                });
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/lychee/wp-content/themes/storefront-child/assets/js/main.js",
  "offset": 2183,
  "limit": 60
}
```

<sub>↳ نتيجة أداة:</sub>

```
2183	
2184	
2185	
2186	            }
2187	        }
2188	        if ($(this).hasClass('minus')) {
2189	            let itemQty = 1;
2190	            for (index in jsonSaladItems) {
2191	                if (jsonSaladItems[index].uniqueID == $productID) {
2192	                    jsonSaladItems[index].qty -= 1;
2193	                    jsonSaladItems[index].totalPrice = jsonSaladItems[index].qty * jsonSaladItems[index].price;
2194	                    jsonSaladItems[index].display_name = jsonSaladItems[index].qty + 'x ' + $product;
2195	                    $('.salad-item[data-product_id="' + $productID + '"]').attr('data-extra', jsonSaladItems[index].qty);
2196	                    $('.salad-item[data-product_id="' + $productID + '"]').find('span.num').text(jsonSaladItems[index].qty);
2197	                    $('.salad-cart .items li[data-product_id="' + $productID + '"]').find('span.num').text(jsonSaladItems[index].qty);
2198	                    let itemTotal = jsonSaladItems[index].price;
2199	                    let current_extra_num = parseInt($(".salad-cart-footer .salad-cart-total_amount").attr('data-extras_price'));
2200	
2201	                    // Fix: Base section - only subtract price if it was added (not for first free item)
2202	                    if ($cat === 'base') {
2203	                        // For base: only subtract if we had more than free items
2204	                        if ($itemSelected > $free + 1) {
2205	                            $('.salad-cart-total_amount').attr('data-extras_price', current_extra_num - itemTotal);
2206	                            check_total_price();
2207	                        }
2208	                    } else if ($itemSelected > $free) {
2209	                        $('.salad-cart-total_amount').attr('data-extras_price', current_extra_num - itemTotal);
2210	                        check_total_price();
2211	                    }
2212	                }
2213	                if (jsonSaladItems[index].qty == 0) {
2214	                    jsonSaladItems.splice(index, 1);
2215	                    $('.salad-cart .items li[data-product_id="' + $productID + '"]').remove();
2216	                    $(this).addClass('disabled');
2217	                    $('.salad-item[data-product_id="' + $productID + '"]').removeClass('selected');
2218	                    localStorage.setItem("saladitems", JSON.stringify(jsonSaladItems));
2219	                }
2220	            }
2221	            $('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-total_selected', $itemSelected - 1);
2222	        }
2223	        localStorage.setItem("saladitems", JSON.stringify(jsonSaladItems));
2224	
2225	
2226	        check_min_items($productID);
2227	        check_cart_btn();
2228	        return false;
2229	    });
2230	
2231	    $(document).on('click', '.salad-cart .qty .btn', function () {
2232	        var $productID = $(this).closest('li').data('product_id');
2233	        var $cat = $('.salad-item[data-product_id="' + $productID + '"]').find('.add_to_salad_with_qty').data('cat');
2234	
2235	        var $maxSelected = $('.salad-choosing-section[data-section="' + $cat + '"]').data('max_select');
2236	        let $itemSelected = parseInt($('.salad-choosing-section[data-section="' + $cat + '"]').attr('data-total_selected'));
2237	        var found = false;
2238	        let $free = $('.salad-choosing-section[data-section="' + $cat + '"]').data('free');
2239	
2240	        if ($(this).hasClass('plus')) {
2241	            for (index in jsonSaladItems) {
2242	                if (jsonSaladItems[index].uniqueID == $productID) {
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -n \"salad-choosing-section\\|data-section=\\\"base\\\"\\|not-available\\|add_to_salad_with_qty\\|salad-cart-total-next-btn\" wp-content/themes/storefront-child/page-salad.php | head; echo ---; grep -rn \"main.js\\|custom-salad-wrap\" wp-content/themes/storefront-child/functions.php wp-content/themes/storefront-child/includes/*.php | grep -i enqueue | head",
  "description": "Check salad page structure and enqueue"
}
```

<sub>↳ نتيجة أداة:</sub>

```
205:  .salad-cart-total-next-btn{
336:        <section class="salad-choosing-section active" data-section="delivery">
435:        <section class="salad-choosing-section Base_Parameters" data-min_select="<?php echo $result["Base"]['Min']; ?>"
436:          data-max_select="<?php echo $result["Base"]['Max'] ?>" data-section="base" data-total_selected="0"
481:                <div class="salad-item <?php echo ($show) ? '' : 'not-available'; ?>"
504:                  <div class="add_to_salad_with_qty" data-cat="base" data-cat_ar="الرئيسي" data-product_ar="<?php $ar_title_field = get_field('title_arabic');
521:        <section class="salad-choosing-section res-essentials Ess_Parameters"
563:                <div class="salad-item <?php echo ($show) ? '' : 'not-available'; ?>"
586:                  <div class="add_to_salad_with_qty" data-cat="essentials" data-cat_ar="الأساسيات" data-product_ar="<?php $ar_title_field = get_field('title_arabic');
603:        <section class="salad-choosing-section Prem_Parameters" data-min_select="<?php echo $result["Prem"]["Min"]; ?>"
---
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -rn \"main\\.js\\|/assets/js/\" wp-content/themes/storefront-child/functions.php | head -30",
  "description": "Find main.js enqueue"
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
  "command": "grep -rln \"main.js\" wp-content/themes/storefront-child/ ; echo ---; grep -rn \"main\\.js\" wp-content/themes/storefront-child/includes/*.php wp-content/themes/storefront-child/functions.php 2>/dev/null",
  "description": "Locate main.js enqueue"
}
```

<sub>↳ نتيجة أداة:</sub>

```
wp-content/themes/storefront-child/deleted.php
wp-content/themes/storefront-child/footer.php
---
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "grep -n \"main.js\\|\\.js\" wp-content/themes/storefront-child/footer.php",
  "description": "footer js includes"
}
```

<sub>↳ نتيجة أداة:</sub>

```
21:<script src="<?php echo $stylesheet_dir; ?>/assets/js/jquery-3.2.1.min.js"></script>
22:<script src="<?php echo $stylesheet_dir; ?>/assets/js/jquery.cookie.js" defer></script>
23:<script src="<?php echo $stylesheet_dir; ?>/assets/js/main.js?v=85" defer></script>
24:<script src="<?php echo $stylesheet_dir; ?>/assets/js/greek-yogurt-price-calculator.js?v=2" defer></script>
25:<script src="<?php echo $stylesheet_dir; ?>/assets/js/slick.min.js" defer></script>
26:<script src="<?php echo $stylesheet_dir; ?>/assets/js/jquery.lazy.min.js" defer></script>
27:<script src="https://cdn.jsdelivr.net/npm/select2@4.1.0-beta.1/dist/js/select2.min.js" defer></script>
28:<script src="<?php echo $stylesheet_dir; ?>/assets/js/jquery.sticky-kit.min.js" defer></script>
29:<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
31:<!-- <script src="//cdn.jsdelivr.net/npm/sweetalert2@11" defer></script> -->
346:<script src="<?php echo $stylesheet_dir; ?>/assets/js/mini-cart-functions.js?no_cash=12"></script>
531:		$('.js-popup-opener[href="#popup-min-cart"]').click();
619:              jQuery('.js-popup-opener[href="#popup-gift"]').trigger("click");
627:              // $('.js-popup-opener[href="#popup-min-cart"]').click();
643:            //   jQuery('.js-popup-opener[href="#popup-gift"]').trigger("click");
646:              	// $('.js-popup-opener[href="#popup-min-cart"]').click();
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/lychee/wp-content/themes/storefront-child/assets/js/main.js",
  "offset": 1713,
  "limit": 10
}
```

<sub>↳ نتيجة أداة:</sub>

```
1713	}
1714	
1715	function check_empty_salad_cart() {
1716	    if ($('.salad-cart .items li').length == 0) {
1717	        $('.salad-cart .items').addClass('empty');
1718	    } else {
1719	        $('.salad-cart .items').removeClass('empty');
1720	    }
1721	}
1722	
```

## 🤖 كلود

<sub>🔧 Edit</sub>

```json
{
  "replace_all": false,
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/lychee/wp-content/themes/storefront-child/assets/js/main.js",
  "old_string": "function check_empty_salad_cart() {\n    if ($('.salad-cart .items li').length == 0) {\n        $('.salad-cart .items').addClass('empty');\n    } else {\n        $('.salad-cart .items').removeClass('empty');\n    }\n}",
  "new_string": "function check_empty_salad_cart() {\n    if ($('.salad-cart .items li').length == 0) {\n        $('.salad-cart .items').addClass('empty');\n    } else {\n        $('.salad-cart .items').removeClass('empty');\n    }\n}\n\n// If a category has a single selectable item, pick it automatically and jump to the next step.\nfunction ly_auto_advance_single_item($cat) {\n    let $section = $('.salad-choosing-section[data-section=\"' + $cat + '\"]');\n    if (!$section.length) {\n        return;\n    }\n    let $items = $section.find('.items .salad-item').not('.not-available');\n    if ($items.length !== 1) {\n        return;\n    }\n    let $single = $items.first();\n    if ($single.hasClass('selected')) {\n        return;\n    }\n    $single.find('.add_to_salad_with_qty .btn.plus').first().trigger('click');\n    setTimeout(function () {\n        $('.salad-cart-total-next-btn').first().trigger('click');\n    }, 400);\n}"
}
```

<sub>↳ نتيجة أداة:</sub>

```
The file /Users/yossefashraf/Documents/CodexMitchDesigns/lychee/wp-content/themes/storefront-child/assets/js/main.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

## 🤖 كلود

<sub>🔧 Edit</sub>

```json
{
  "replace_all": false,
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/lychee/wp-content/themes/storefront-child/assets/js/main.js",
  "old_string": "        return false;\n    });\n\n    $(document).on('click', '.salad-cart-total-next-btn', function () {",
  "new_string": "        return false;\n    });\n\n    $(document).on('click', '.salad-category_item', function () {\n        if ($(this).data('tab') === 'base') {\n            setTimeout(function () {\n                ly_auto_advance_single_item('base');\n            }, 300);\n        }\n    });\n\n    $(document).on('click', '.salad-cart-total-next-btn', function () {"
}
```

<sub>↳ نتيجة أداة:</sub>

```
The file /Users/yossefashraf/Documents/CodexMitchDesigns/lychee/wp-content/themes/storefront-child/assets/js/main.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

## 🤖 كلود

<sub>🔧 Edit</sub>

```json
{
  "replace_all": false,
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/lychee/wp-content/themes/storefront-child/footer.php",
  "old_string": "/assets/js/main.js?v=85\"",
  "new_string": "/assets/js/main.js?v=86\""
}
```

<sub>↳ نتيجة أداة:</sub>

```
The file /Users/yossefashraf/Documents/CodexMitchDesigns/lychee/wp-content/themes/storefront-child/footer.php has been updated successfully. (file state is current in your context — no need to Read it back)
```

## 🤖 كلود

<sub>🔧 Read</sub>

```json
{
  "file_path": "/Users/yossefashraf/Documents/CodexMitchDesigns/lychee/wp-content/themes/storefront-child/assets/js/main.js",
  "offset": 1788,
  "limit": 22
}
```

<sub>↳ نتيجة أداة:</sub>

```
1788	        } else {
1789	            setTimeout(function () {
1790	                $('.salad-cart-total-next-btn').removeClass('show-review')
1791	            }, 200);
1792	        }
1793	
1794	        return false;
1795	    });
1796	
1797	    $(document).on('click', '.salad-category_item', function () {
1798	        if ($(this).data('tab') === 'base') {
1799	            setTimeout(function () {
1800	                ly_auto_advance_single_item('base');
1801	            }, 300);
1802	        }
1803	    });
1804	
1805	    $(document).on('click', '.salad-cart-total-next-btn', function () {
1806	        let $nextCat = $(this).attr('data-next');
1807	        let $currentCat = $(this).attr('data-current');
1808	        $('.salad-category_item[data-tab="' + $nextCat + '"]').click();
1809	        let $colMinSelect = $('.salad-choosing-section[data-section="' + $nextCat + '"]').data('min_select');
```

## 🤖 كلود

<sub>🔧 Bash</sub>

```json
{
  "command": "node --check wp-content/themes/storefront-child/assets/js/main.js && echo OK",
  "description": "Syntax check main.js"
}
```

<sub>↳ نتيجة أداة:</sub>

```
OK
```

## 🤖 كلود

تم. حللت الكود وعملت الحل من غير ما أمسح أي حاجة.

## اللي فهمته من التاسك
الـ ISS-1247.1 "Delete Base" — إنت مش عايز تمسح خطوة Base، إنت عايز إنه **لو فيه item واحد بس متاح في خطوة Base، يختاره أوتوماتيك وينقل للخطوة اللي بعدها (Essentials)**.

## التغييرات

**1. [assets/js/main.js:1723-1743](wp-content/themes/storefront-child/assets/js/main.js#L1723-L1743)** — أضفت فانكشن `ly_auto_advance_single_item()`:
- بتجيب الـ section بتاع الكاتيجوري
- بتعد الـ `.salad-item` المتاحين (اللي مش `.not-available` / مش out of stock)
- لو العدد = 1 بالظبط، والـ item ده لسه مش متختار → بتضغط زرار الـ `+` بتاعه (نفس فلو الاختيار العادي، فالسعر والكارت بيتحدثوا صح)
- بعدها بـ 400ms بتضغط زرار الـ Next عشان ينقل للخطوة اللي بعدها

**2. [assets/js/main.js:1797-1803](wp-content/themes/storefront-child/assets/js/main.js#L1797-L1803)** — هاندلر جديد على `.salad-category_item`: لما المستخدم يوصل لتاب `base` (سواء ضغط عليه أو جه من زرار Next بتاع Delivery)، بينده الفانكشن بعد 300ms.

**3. [footer.php:23](wp-content/themes/storefront-child/footer.php#L23)** — رفعت نسخة الكاش `main.js?v=85` → `v=86`.

## ملاحظات
- الحماية من اللوب: لو الـ item متختار خلاص، لو المستخدم رجع لتاب Base تاني مش هيعمل auto-advance، فمش هيحبسه.
- لو الـ item الوحيد `out of stock` → مش هيختاره، هيسيب المستخدم في خطوة Base عادي.
- الكود شغال على أي عدد من الكاتيجوريز نظريًا، بس أنا قصرته على `base` زي ما التاسك طالب. نفس الماركب موجود في [page-salad.php](wp-content/themes/storefront-child/page-salad.php) و `main.js` مشترك، فالسلوك هيطبق على صفحة السلطة كمان لو خطوة Base فيها item واحد — لو مش عايز ده في صفحة السلطة قوللي أقيّده أكتر.

معملتش commit — قوللي لو عايز.

<sub>⚙️ [system] subtype=stop_hook_summary level=suggestion ctx=</sub>

## 👤 إنت

هات اسم برانش جديد

## 🤖 كلود

`feature/bowl-auto-select-single-base`

أو لو عايز تربطه بالتاسك:

`fix/iss-1247-bowl-single-base-auto-advance`
