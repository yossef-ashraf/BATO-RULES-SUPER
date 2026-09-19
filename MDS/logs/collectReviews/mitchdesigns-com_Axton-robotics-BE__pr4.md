# mitchdesigns-com/Axton-robotics-BE #4 — Implement brand, product, and spec management system with API support

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Axton-robotics-BE/pull/4
- **اتعمل:** 2026-03-05T02:47:11Z · **آخر تحديث:** 2026-03-16T13:34:45Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** yossef-ashraf-MD

---

## كومنتات المحادثة

### yossef-ashraf-MD · 2026-03-05T02:48:10Z
@nadermohamed1998 
<img width="928" height="752" alt="image" src="https://github.com/user-attachments/assets/d3f2a438-76bb-41d1-9df1-834a2b21eb77" />
<img width="837" height="816" alt="image" src="https://github.com/user-attachments/assets/43497ce9-6c21-41ab-81ff-6ace3a14f8a5" />
<img width="837" height="816" alt="image" src="https://github.com/user-attachments/assets/c1766584-80ee-4542-bacb-ba337f0b267f" />

### yossef-ashraf-MD · 2026-03-05T02:48:48Z
@nadermohamed1998 CRULS 

# Axton API - CURL Examples

## Base URL

```
http://titan.test/api
```

---

## 1. Get All Brands

Get all active brands ordered by display order.

```bash
curl -X GET "http://titan.test/api/axton/brands" \
  -H "Accept: application/json"
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": {
        "en": "Coval",
        "ar": "كوفال"
      },
      "slug": "coval",
      "logo": "path/to/logo.png",
      "website": "https://coval.com",
      "description": {
        "en": "Brand description",
        "ar": "وصف العلامة التجارية"
      }
    }
  ]
}
```

---

## 2. Get All Specifications

Get all filterable specifications with their values.

```bash
curl -X GET "http://titan.test/api/axton/specifications" \
  -H "Accept: application/json"
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": {
        "en": "Grip Force",
        "ar": "قوة القبضة"
      },
      "slug": "grip-force",
      "unit": {
        "en": "N",
        "ar": "نيوتن"
      },
      "type": "number",
      "values": []
    },
    {
      "id": 2,
      "name": {
        "en": "Gripper Type",
        "ar": "نوع القابض"
      },
      "slug": "gripper-type",
      "unit": null,
      "type": "select",
      "values": [
        {
          "id": 1,
          "value": {
            "en": "Air Gripper",
            "ar": "قابض هوائي"
          },
          "display_order": 1
        },
        {
          "id": 2,
          "value": {
            "en": "Electric Gripper",
            "ar": "قابض كهربائي"
          },
          "display_order": 2
        }
      ]
    }
  ]
}
```

---

## 3. Get Products (with filters)

Get products with optional filters for search, brand, specifications, price range, and pagination.

### Basic Request

```bash
curl -X GET "http://titan.test/api/axton/products" \
  -H "Accept: application/json"
```

### With Search

```bash
curl -X GET "http://titan.test/api/axton/products?search=gripper" \
  -H "Accept: application/json"
```

### With Brand Filter

```bash
curl -X GET "http://titan.test/api/axton/products?brand_id=1" \
  -H "Accept: application/json"
```

### With Multiple Brands

```bash
curl -X GET "http://titan.test/api/axton/products?brand_id[]=1&brand_id[]=2" \
  -H "Accept: application/json"
```

### With Price Range

```bash
curl -X GET "http://titan.test/api/axton/products?min_price=100&max_price=500" \
  -H "Accept: application/json"
```

### With Specifications Filter

```bash
curl -X GET "http://titan.test/api/axton/products?specs[1]=600&specs[2]=50" \
  -H "Accept: application/json"
```

### With Category Filter

```bash
curl -X GET "http://titan.test/api/axton/products?category_id=5" \
  -H "Accept: application/json"
```

### With Sorting

```bash
# Sort by price ascending
curl -X GET "http://titan.test/api/axton/products?sort=price&order=asc" \
  -H "Accept: application/json"

# Sort by price descending
curl -X GET "http://titan.test/api/axton/products?sort=price&order=desc" \
  -H "Accept: application/json"

# Sort by newest
curl -X GET "http://titan.test/api/axton/products?sort=created_at&order=desc" \
  -H "Accept: application/json"
```

### With Pagination

```bash
curl -X GET "http://titan.test/api/axton/products?page=2&per_page=20" \
  -H "Accept: application/json"
```

### Combined Filters

```bash
curl -X GET "http://titan.test/api/axton/products?search=gripper&brand_id[]=1&min_price=100&max_price=500&specs[1]=600&sort=price&order=asc&page=1&per_page=15" \
  -H "Accept: application/json"
```

**Response:**

```json
{
  "success": true,
  "data": {
    "current_page": 1,
    "data": [
      {
        "id": 1,
        "name": {
          "en": "Air Gripper 600N",
          "ar": "قابض هوائي 600 نيوتن"
        },
        "slug": "air-gripper-600n",
        "sku": "AG-600N",
        "price": 650.00,
        "sale_price": null,
        "image": "path/to/image.jpg",
        "gallery": ["path/to/image1.jpg", "path/to/image2.jpg"],
        "video_url": "https://youtube.com/watch?v=...",
        "video_thumbnail": "path/to/thumbnail.jpg",
        "short_description": {
          "en": "High-performance air gripper",
          "ar": "قابض هوائي عالي الأداء"
        },
        "description": {
          "en": "Full description...",
          "ar": "الوصف الكامل..."
        },
        "stock_status": "in_stock",
        "stock_quantity": 50,
        "brand": {
          "id": 1,
          "name": {
            "en": "Coval",
            "ar": "كوفال"
          },
          "slug": "coval",
          "logo": "path/to/logo.png"
        },
        "specifications": [
          {
            "id": 1,
            "name": {
              "en": "Grip Force",
              "ar": "قوة القبضة"
            },
            "value": "600",
            "unit": {
              "en": "N",
              "ar": "نيوتن"
            },
            "display_order": 1
          }
        ],
        "key_specifications": [
          {
            "id": 1,
            "name": {
              "en": "Grip Force",
              "ar": "قوة القبضة"
            },
            "value": "600",
            "unit": {
              "en": "N",
              "ar": "نيوتن"
            },
            "display_order": 1
          }
        ],
        "frequently_bought_together": [
          {
            "id": 2,
            "name": {
              "en": "Mounting Bracket",
              "ar": "حامل التثبيت"
            },
            "price": 50.00,
            "image": "path/to/image.jpg",
            "discount_percentage": 10
          }
        ],
        "bundle_total": {
          "original_price": 700.00,
          "discounted_price": 695.00,
          "total_discount": 5.00
        }
      }
    ],
    "first_page_url": "http://titan.test/api/axton/products?page=1",
    "from": 1,
    "last_page": 5,
    "last_page_url": "http://titan.test/api/axton/products?page=5",
    "next_page_url": "http://titan.test/api/axton/products?page=2",
    "path": "http://titan.test/api/axton/products",
    "per_page": 15,
    "prev_page_url": null,
    "to": 15,
    "total": 75
  }
}
```

---

## 4. Track Product View

Track when a user views a product (for recently viewed feature).

```bash
curl -X POST "http://titan.test/api/axton/products/1/track-view" \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": 123
  }'
```

**Response:**

```json
{
  "success": true,
  "message": "View tracked successfully"
}
```

---

## 5. Get Recently Viewed Products

Get recently viewed products for a user.

```bash
curl -X GET "http://titan.test/api/axton/products/recently-viewed?user_id=123&limit=10" \
  -H "Accept: application/json"
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": {
        "en": "Air Gripper 600N",
        "ar": "قابض هوائي 600 نيوتن"
      },
      "slug": "air-gripper-600n",
      "price": 650.00,
      "image": "path/to/image.jpg",
      "viewed_at": "2025-01-15 10:30:00"
    }
  ]
}
```

---

## Query Parameters Summary

### Products Endpoint (`/api/axton/products`)

| Parameter          | Type      | Description                              | Example                                           |
| ------------------ | --------- | ---------------------------------------- | ------------------------------------------------- |
| `search`         | string    | Search in product name, description, SKU | `?search=gripper`                               |
| `brand_id`       | int/array | Filter by brand ID(s)                    | `?brand_id=1` or `?brand_id[]=1&brand_id[]=2` |
| `category_id`    | int       | Filter by category ID                    | `?category_id=5`                                |
| `min_price`      | float     | Minimum price filter                     | `?min_price=100`                                |
| `max_price`      | float     | Maximum price filter                     | `?max_price=500`                                |
| `specs[spec_id]` | string    | Filter by specification value            | `?specs[1]=600`                                 |
| `sort`           | string    | Sort field (price, created_at, name)     | `?sort=price`                                   |
| `order`          | string    | Sort order (asc, desc)                   | `?order=desc`                                   |
| `page`           | int       | Page number for pagination               | `?page=2`                                       |
| `per_page`       | int       | Items per page (default: 15, max: 100)   | `?per_page=20`                                  |

### Recently Viewed Endpoint (`/api/axton/products/recently-viewed`)

| Parameter   | Type | Description                                | Example          |
| ----------- | ---- | ------------------------------------------ | ---------------- |
| `user_id` | int  | User ID (required)                         | `?user_id=123` |
| `limit`   | int  | Number of products to return (default: 10) | `?limit=5`     |

---

## Notes

- All endpoints return JSON responses
- Use `Accept: application/json` header for all requests
- Translatable fields (name, description, etc.) return objects with `en` and `ar` keys
- Pagination is available on the products endpoint
- Specifications filter uses spec_id as key and value as the filter value
- Multiple brand filters can be applied using array notation
