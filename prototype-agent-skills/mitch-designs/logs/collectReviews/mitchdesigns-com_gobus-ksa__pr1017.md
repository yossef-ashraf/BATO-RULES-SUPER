# mitchdesigns-com/gobus-ksa #1017 — Improve CORS handling for preflight requests

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/gobus-ksa/pull/1017
- **اتعمل:** 2026-03-17T15:08:36Z · **آخر تحديث:** 2026-03-18T09:27:36Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 1 في المحادثة
- **المراجعين:** yossef-ashraf-MD

---

## كومنتات المحادثة

### yossef-ashraf-MD · 2026-03-17T15:10:06Z
@nadermohamed1998 
Here is the **direct English translation** of your content, without adding or removing meaning:

---

# Fixing CORS Issues for Images and Files in Laravel

## Problem Description

### Core Issue

The frontend does not display profile images and passport documents even though the API returns the URLs correctly.

### Browser Error Message

```
Access to fetch at 'https://backend.rihlati.com/storage/uploads/attachments/af1d4ab5-0eab-4d5b-ab88-57fe8ee28bbb.jpeg' 
from origin 'https://www.rihlati.com' has been blocked by CORS policy: 
No 'Access-Control-Allow-Origin' header is present on the requested resource.
```

### Problem Analysis

1. **The API is working correctly** – it returns valid image URLs:

   ```json
   {
     "profile_image": "https://backend.rihlati.com/storage/uploads/profile_images/5c4323aa-7a82-40c0-9632-acaf55b37e24.jpeg",
     "attachments": {
       "url": "https://backend.rihlati.com/storage/uploads/attachments/af1d4ab5-0eab-4d5b-ab88-57fe8ee28bbb.jpeg"
     }
   }
   ```

2. **CORS issue** – the frontend (`https://www.rihlati.com`) cannot access images hosted on (`https://backend.rihlati.com`)

3. **Root cause** – the CORS middleware in Laravel only applies to API routes, while static files do not pass through Laravel middleware

## Applied Solutions

### 1. Updating Laravel Configuration

#### A. Update `APP_URL` in `.env`

```env
# Before
APP_URL=http://localhost

# After
APP_URL=https://backend.rihlati.com
```

#### B. Create a storage symbolic link

```bash
php artisan storage:link
```

#### C. Improve the CorsMiddleware

```php
<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CorsMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        // Handle preflight requests
        if ($request->getMethod() === 'OPTIONS') {
            return response('', 200)
                ->header('Access-Control-Allow-Origin', '*')
                ->header('Access-Control-Allow-Methods', 'GET, POST, PATCH, PUT, DELETE, OPTIONS')
                ->header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With, X-CSRF-Token')
                ->header('Access-Control-Allow-Credentials', 'true')
                ->header('Access-Control-Max-Age', '86400');
        }

        $response = $next($request);

        $response->headers->set('Access-Control-Allow-Origin', '*');
        $response->headers->set('Access-Control-Allow-Methods', 'GET, POST, PATCH, PUT, DELETE, OPTIONS');
        $response->headers->set('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With, X-CSRF-Token');
        $response->headers->set('Access-Control-Allow-Credentials', 'true');

        return $response;
    }
}
```

### 2. Apache Solution (.htaccess)

```apache
<IfModule mod_rewrite.c>
    <IfModule mod_negotiation.c>
        Options -MultiViews -Indexes
    </IfModule>

    RewriteEngine On

    # Handle Authorization Header
    RewriteCond %{HTTP:Authorization} .
    RewriteRule .* - [E=HTTP_AUTHORIZATION:%{HTTP:Authorization}]

    # Handle X-XSRF-Token Header
    RewriteCond %{HTTP:x-xsrf-token} .
    RewriteRule .* - [E=HTTP_X_XSRF_TOKEN:%{HTTP:X-XSRF-Token}]

    # Redirect Trailing Slashes If Not A Folder...
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteCond %{REQUEST_URI} (.+)/$
    RewriteRule ^ %1 [L,R=301]

    # Send Requests To Front Controller...
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteRule ^ index.php [L]
</IfModule>

# Add CORS headers specifically for storage files
<IfModule mod_headers.c>
    # Set environment variable for storage files
    SetEnvIf Request_URI "^/storage/" IS_STORAGE_FILE
  
    # Add CORS headers only for storage files
    Header always set Access-Control-Allow-Origin "*" env=IS_STORAGE_FILE
    Header always set Access-Control-Allow-Methods "GET, OPTIONS" env=IS_STORAGE_FILE
    Header always set Access-Control-Allow-Headers "Content-Type, Authorization, X-Requested-With" env=IS_STORAGE_FILE
    Header always set Access-Control-Allow-Credentials "true" env=IS_STORAGE_FILE
</IfModule>

# Handle OPTIONS requests for storage files
<Files ~ "^/storage/">
    <IfModule mod_rewrite.c>
        RewriteEngine On
        RewriteCond %{REQUEST_METHOD} OPTIONS
        RewriteRule ^(.*)$ $1 [R=200,L]
    </IfModule>
</Files>
```

### 3. Nginx Solution

#### Full Nginx Configuration

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name backend.rihlati.com;
    root /path/to/your/laravel/public;
  
    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";
  
    index index.php;
    charset utf-8;
  
    # Handle CORS for storage files
    location ~* ^/storage/ {
        add_header 'Access-Control-Allow-Origin' '*' always;
        add_header 'Access-Control-Allow-Methods' 'GET, OPTIONS' always;
        add_header 'Access-Control-Allow-Headers' 'Content-Type, Authorization, X-Requested-With' always;
        add_header 'Access-Control-Allow-Credentials' 'true' always;
      
        # Handle preflight OPTIONS requests
        if ($request_method = 'OPTIONS') {
            add_header 'Access-Control-Allow-Origin' '*' always;
            add_header 'Access-Control-Allow-Methods' 'GET, OPTIONS' always;
            add_header 'Access-Control-Allow-Headers' 'Content-Type, Authorization, X-Requested-With' always;
            add_header 'Access-Control-Max-Age' 86400 always;
            add_header 'Content-Length' 0 always;
            add_header 'Content-Type' 'text/plain' always;
            return 200;
        }
      
        try_files $uri $uri/ /index.php?$query_string;
    }
  
    # Handle other requests
    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }
  
    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }
  
    error_page 404 /index.php;
  
    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }
  
    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

#### Simplified Configuration for Storage Files Only

```nginx
# Add this inside your existing server block
location ~* ^/storage/ {
    add_header 'Access-Control-Allow-Origin' '*' always;
    add_header 'Access-Control-Allow-Methods' 'GET, OPTIONS' always;
    add_header 'Access-Control-Allow-Headers' 'Content-Type, Authorization, X-Requested-With' always;
    add_header 'Access-Control-Allow-Credentials' 'true' always;
  
    if ($request_method = 'OPTIONS') {
        add_header 'Access-Control-Allow-Origin' '*' always;
        add_header 'Access-Control-Allow-Methods' 'GET, OPTIONS' always;
        add_header 'Access-Control-Allow-Headers' 'Content-Type, Authorization, X-Requested-With' always;
        add_header 'Access-Control-Max-Age' 86400 always;
        return 200;
    }
  
    try_files $uri $uri/ /index.php?$query_string;
}
```

## Deployment Steps

### For Apache

1. Update `public/.htaccess`
2. Restart Apache (optional)
3. Clear Laravel cache:

   ```bash
   php artisan config:clear
   php artisan route:clear
   ```

### For Nginx

1. Update the site’s Nginx configuration file
2. Test the configuration:

   ```bash
   nginx -t
   ```
3. Reload Nginx:

   ```bash
   systemctl reload nginx
   # or
   nginx -s reload
   ```
4. Clear Laravel cache:

   ```bash
   php artisan config:clear
   php artisan route:clear
   ```

## Verifying the Fix

### 1. Test CORS Headers

```bash
curl -H "Origin: https://www.rihlati.com" \
     -H "Access-Control-Request-Method: GET" \
     -H "Access-Control-Request-Headers: X-Requested-With" \
     -X OPTIONS \
     https://backend.rihlati.com/storage/uploads/profile_images/test.jpg
```

### 2. Check the Browser Network Tab

* Open Developer Tools
* Go to the Network tab
* Try loading an image
* Make sure CORS headers appear in the Response Headers

### 3. Test from the Frontend

```javascript
fetch('https://backend.rihlati.com/storage/uploads/profile_images/test.jpg')
  .then(response => {
    console.log('Success:', response);
  })
  .catch(error => {
    console.error('CORS Error:', error);
  });
```

## Important Notes

1. **Security**: Use a specific origin instead of `*` in production:

   ```nginx
   add_header 'Access-Control-Allow-Origin' 'https://www.rihlati.com' always;
   ```

2. **Performance**: Add cache headers for images:

   ```nginx
   location ~* ^/storage/.*\.(jpg|jpeg|png|gif|webp|pdf)$ {
       expires 1y;
       add_header Cache-Control "public, immutable";
       # CORS headers here
   }
   ```

3. **SSL**: Ensure HTTPS is enabled on both domains

4. **Testing**: Test in multiple environments (development, staging, production)

## Conclusion

The issue occurred because static files (images) do not pass through Laravel middleware, so they did not receive CORS headers. The correct solution is to add CORS headers at the web server level (Apache or Nginx) specifically for storage files.

This solution ensures:

* ✅ Images and documents load correctly on the frontend
* ✅ No impact on API performance
* ✅ Proper security with limited CORS scope
* ✅ Easy maintenance and scalability
