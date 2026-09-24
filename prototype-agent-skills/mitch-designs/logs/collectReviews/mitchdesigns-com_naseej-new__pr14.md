# mitchdesigns-com/naseej-new #14 — Fix/profile

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/naseej-new/pull/14
- **اتعمل:** 2024-12-05T09:37:48Z · **آخر تحديث:** 2024-12-05T12:53:59Z
- **الكومنتات:** 1 ملخّص مراجعة، 3 على الكود، 0 في المحادثة
- **المراجعين:** ezzatmakar

---

## ملخّصات المراجعات

### ezzatmakar — `CHANGES_REQUESTED` · 2024-12-05T10:09:31Z

## كومنتات على الكود

### `wp-content/themes/naseejqa/assets/js/profile.js`:52 — ezzatmakar · 2024-12-05T10:02:09Z
```diff
@@ -0,0 +1,115 @@
+let mitch_ajax_url = $("header").data('ajax_url');
+
+console.log('profile.js loaded');
+console.log(mitch_ajax_url);
+$('#profile_settings').on('submit', function (e) {
+    e.preventDefault();
+    $('#ajax_loader').show();
+    $.ajax({
+      type: 'POST',
+      dataType: 'JSON',
+      url: mitch_ajax_url,
+      data: {
+        action: "mitch_profile_settings",
+        form_data: $(this).serialize(),
+      },
+      success: function (data) {
+        $('#ajax_loader').hide();
+        if(data.status == 'success'){
+        } else if(data.status == 'error'){
+          if(data.code == 401){
+            Swal.fire({
+              title: 'عفوا',
+              text: data.msg,
+              icon: 'error',
+              showConfirmButton: true,
+              // timer: 1500
+            });
+          }else{
+            Swal.fire({
+              title: 'عفوا',
+              text: data.msg,
+              icon: 'error',
+              showConfirmButton: false,
+              timer: 1500
+            });
+          }
+        }
+      },
+      error: function(XMLHttpRequest, textStatus, errorThrown) {
+        $('#ajax_loader').hide();
+        Swal.fire({
+          title: 'عفوا يوجد مشكلة مؤقتة',
+          text: errorThrown,
+          icon: 'error',
+          showConfirmButton: false,
+          timer: 1500
+        });
+      }
+    });
+  });
+
+console.log(mitch_ajax_url);
```
**ezzatmakar:** remove logs
<sub>https://github.com/mitchdesigns-com/naseej-new/pull/14#discussion_r1871044932</sub>

### `wp-content/themes/naseejqa/assets/js/profile.js`:75 — ezzatmakar · 2024-12-05T10:02:44Z
```diff
@@ -0,0 +1,115 @@
+let mitch_ajax_url = $("header").data('ajax_url');
+
+console.log('profile.js loaded');
+console.log(mitch_ajax_url);
+$('#profile_settings').on('submit', function (e) {
+    e.preventDefault();
+    $('#ajax_loader').show();
+    $.ajax({
+      type: 'POST',
+      dataType: 'JSON',
+      url: mitch_ajax_url,
+      data: {
+        action: "mitch_profile_settings",
+        form_data: $(this).serialize(),
+      },
+      success: function (data) {
+        $('#ajax_loader').hide();
+        if(data.status == 'success'){
+        } else if(data.status == 'error'){
+          if(data.code == 401){
+            Swal.fire({
+              title: 'عفوا',
+              text: data.msg,
+              icon: 'error',
+              showConfirmButton: true,
+              // timer: 1500
+            });
+          }else{
+            Swal.fire({
+              title: 'عفوا',
+              text: data.msg,
+              icon: 'error',
+              showConfirmButton: false,
+              timer: 1500
+            });
+          }
+        }
+      },
+      error: function(XMLHttpRequest, textStatus, errorThrown) {
+        $('#ajax_loader').hide();
+        Swal.fire({
+          title: 'عفوا يوجد مشكلة مؤقتة',
+          text: errorThrown,
+          icon: 'error',
+          showConfirmButton: false,
+          timer: 1500
+        });
+      }
+    });
+  });
+
+console.log(mitch_ajax_url);
+$("#edit-profile").on("submit", function (e) {
+    e.preventDefault(); // Prevent default form submission
+
+    $.ajax({
+        type: 'POST',
+        dataType: 'json',
+        url: mitch_ajax_url, // Ensure this is correctly defined in wp_localize_script
+        data: {
+            action: "edit_account_info_form",
+            form_data: $(this).serialize(),
+        },
+        success: function (response) {
+            if (response.success) {
+                // Use the redirect URL from the server response
+                window.location.href = response.data.redirect;
+            } else {
+                // Handle validation errors
+                alert(response.data.join('\n'));
+            }
+        },
+        error: function(xhr, status, error) {
+            console.error('AJAX Error:', status, error);
+            alert('An error occurred while updating your profile.');
```
**ezzatmakar:** handle error to appear to user in the error div
<sub>https://github.com/mitchdesigns-com/naseej-new/pull/14#discussion_r1871045744</sub>

### `wp-content/themes/naseejqa/my-account/functions/profile.php`:31 — ezzatmakar · 2024-12-05T10:08:46Z
```diff
@@ -0,0 +1,110 @@
+<?php 
+// -------------------------------------- Edit Account Info -------------------------------
+add_action('wp_ajax_edit_account_info_form', 'edit_account_info_form');
+add_action('wp_ajax_nopriv_edit_account_info_form', 'edit_account_info_form');
+function edit_account_info_form()
+{
+    // Check if user is logged in
+    if (!is_user_logged_in()) {
+        wp_send_json_error('User not logged in');
+        wp_die();
+    }
+
+    $post_form_data = $_POST['form_data'];
+    parse_str($post_form_data, $form_data);
+    
+    // Validation
+    $errors = [];
+    if (empty($form_data['first_name'])) $errors[] = 'First name is required';
+    if (empty($form_data['last_name'])) $errors[] = 'Last name is required';
+    if (empty($form_data['phone_number'])) $errors[] = 'Phone number is required';
+
+    if (!empty($errors)) {
+        wp_send_json_error($errors);
+        wp_die();
+    }
+
+    // Get current user ID
+    $current_user_id = get_current_user_id();
+
+    // Update user meta
+    update_user_meta($current_user_id, 'first_name', sanitize_text_field($form_data['first_name']));
```
**ezzatmakar:** update all user meta in once call to db
<sub>https://github.com/mitchdesigns-com/naseej-new/pull/14#discussion_r1871054526</sub>
