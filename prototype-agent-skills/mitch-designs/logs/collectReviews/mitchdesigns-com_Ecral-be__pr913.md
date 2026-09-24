# mitchdesigns-com/Ecral-be #913 — real time notify

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/913
- **اتعمل:** 2026-02-12T15:32:12Z · **آخر تحديث:** 2026-06-04T10:46:44Z
- **الكومنتات:** 1 ملخّص مراجعة، 4 على الكود، 1 في المحادثة
- **المراجعين:** nadermohamed1998, yossef-ashraf-MD

---

## ملخّصات المراجعات

### nadermohamed1998 — `CHANGES_REQUESTED` · 2026-03-29T12:11:05Z

## كومنتات على الكود

### `Modules/Booking/app/Observers/LimousineBookingObserver.php`:1 — nadermohamed1998 · 2026-03-29T12:09:55Z
**nadermohamed1998:** Recommended to create a new job class responsible to trigger the event, sending the notification and saving the notification in the DB
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/913#discussion_r3006113769</sub>

### `Modules/Booking/app/Observers/RentalBookingObserver.php`:1 — nadermohamed1998 · 2026-03-29T12:10:00Z
**nadermohamed1998:** Recommended to create a new job class responsible to trigger the event, sending the notification and saving the notification in the DB
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/913#discussion_r3006113996</sub>

### `Modules/Booking/app/Observers/LimousineBookingObserver.php`:1 — yossef-ashraf-MD · 2026-03-30T01:18:06Z
**yossef-ashraf-MD:** done
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/913#discussion_r3007104185</sub>

### `Modules/Booking/app/Observers/RentalBookingObserver.php`:1 — yossef-ashraf-MD · 2026-03-30T01:18:12Z
**yossef-ashraf-MD:** done
<sub>https://github.com/mitchdesigns-com/Ecral-be/pull/913#discussion_r3007104324</sub>

## كومنتات المحادثة

### yossef-ashraf-MD · 2026-02-12T15:37:43Z
@ezzatmakar @nadermohamed1998 


```
#!/bin/bash

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}================================${NC}"
echo -e "${GREEN}Reverb Production Setup Script${NC}"
echo -e "${GREEN}================================${NC}\n"

# Check if running as root
if [ "$EUID" -ne 0 ]; then 
    echo -e "${RED}Please run as root (use sudo)${NC}"
    exit 1
fi

# Get project path
read -p "Enter full path to Laravel project: " PROJECT_PATH
if [ ! -d "$PROJECT_PATH" ]; then
    echo -e "${RED}Project path does not exist!${NC}"
    exit 1
fi

# Get domain
read -p "Enter your domain (e.g., api.example.com): " DOMAIN

# Get SSL paths
read -p "Enter SSL certificate path (fullchain.pem): " SSL_CERT
read -p "Enter SSL key path (privkey.pem): " SSL_KEY

if [ ! -f "$SSL_CERT" ] || [ ! -f "$SSL_KEY" ]; then
    echo -e "${YELLOW}Warning: SSL files not found. Make sure to configure SSL later.${NC}"
fi

echo -e "\n${GREEN}1. Installing Supervisor...${NC}"
apt-get update
apt-get install -y supervisor

echo -e "\n${GREEN}2. Creating Supervisor config for Reverb...${NC}"
cat > /etc/supervisor/conf.d/reverb.conf <<EOF
[program:reverb]
process_name=%(program_name)s
command=php $PROJECT_PATH/artisan reverb:start
autostart=true
autorestart=true
stopasgroup=true
killasgroup=true
user=www-data
numprocs=1
redirect_stderr=true
stdout_logfile=$PROJECT_PATH/storage/logs/reverb.log
stopwaitsecs=3600
EOF

echo -e "\n${GREEN}3. Creating Nginx config...${NC}"
cat > /etc/nginx/sites-available/$DOMAIN <<EOF
# HTTP to HTTPS redirect
server {
    listen 80;
    server_name $DOMAIN;
    return 301 https://\$server_name\$request_uri;
}

# Main HTTPS server
server {
    listen 443 ssl http2;
    server_name $DOMAIN;
    root $PROJECT_PATH/public;

    # SSL Configuration
    ssl_certificate $SSL_CERT;
    ssl_certificate_key $SSL_KEY;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    index index.php index.html;

    # Laravel routes
    location / {
        try_files \$uri \$uri/ /index.php?\$query_string;
    }

    # PHP-FPM
    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
        fastcgi_index index.php;
        fastcgi_param SCRIPT_FILENAME \$realpath_root\$fastcgi_script_name;
        include fastcgi_params;
    }

    # WebSocket Proxy for Reverb
    location /app {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "Upgrade";
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_read_timeout 86400;
    }

    # Reverb API endpoints
    location /apps {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
EOF

# Enable site
ln -sf /etc/nginx/sites-available/$DOMAIN /etc/nginx/sites-enabled/

echo -e "\n${GREEN}4. Testing Nginx config...${NC}"
nginx -t
if [ $? -ne 0 ]; then
    echo -e "${RED}Nginx config test failed!${NC}"
    exit 1
fi

echo -e "\n${GREEN}5. Reloading Nginx...${NC}"
systemctl reload nginx

echo -e "\n${GREEN}6. Setting up Laravel...${NC}"
cd $PROJECT_PATH
php artisan migrate --force
php artisan config:cache
php artisan route:cache

echo -e "\n${GREEN}7. Setting permissions...${NC}"
chown -R www-data:www-data $PROJECT_PATH/storage
chown -R www-data:www-data $PROJECT_PATH/bootstrap/cache
chmod -R 775 $PROJECT_PATH/storage
chmod -R 775 $PROJECT_PATH/bootstrap/cache

echo -e "\n${GREEN}8. Starting Supervisor...${NC}"
supervisorctl reread
supervisorctl update
supervisorctl start reverb

echo -e "\n${GREEN}9. Checking Reverb status...${NC}"
sleep 2
supervisorctl status reverb

echo -e "\n${GREEN}================================${NC}"
echo -e "${GREEN}Setup Complete!${NC}"
echo -e "${GREEN}================================${NC}\n"

echo -e "${YELLOW}Next Steps:${NC}"
echo -e "1. Update .env file with production values"
echo -e "2. Test WebSocket: wss://$DOMAIN/app/YOUR_APP_KEY"
echo -e "3. Check logs: tail -f $PROJECT_PATH/storage/logs/reverb.log"
echo -e "4. Monitor: sudo supervisorctl status reverb"
echo -e "\n${GREEN}Done!${NC}\n"


```
