---
title: "Saved Pixels"
description: "Save reusable pixel configurations for pageviews, conversions, and microconversions, then generate install code for JavaScript, GTM, or Tealium"
canonical_url: "https://docs.sealmetrics.com/api/saved-pixels"
lang: "en"
date_generated: "2026-12-02T14:38:32.300Z"
source_hash: "dbe87db6c2ad73f8dc9a77313022738e31e4e11c422d32f8d690a0cfd1dbdd74"
content_type: "api-reference"
owner: "engineering"
llm_priority: "critical"
source_file: "api/saved-pixels.mdx"
publisher: "Sealmetrics"
---

# Saved Pixels

Canonical page: https://docs.sealmetrics.com/api/saved-pixels

Save reusable pixel/event configurations (page views, conversions, microconversions) and generate the corresponding installation code for JavaScript, Google Tag Manager, or Tealium. Each saved pixel bundles a `type`, optional `conversion_type`, and custom properties.

**Base path:** `/saved-pixels`

Default scope: `read`. Mutations require `write` (editor or higher). `read` and `write` come only with a dashboard session token (JWT, `Authorization: Bearer`); API keys carry `stats:read`, not `read`, so they get `403 Forbidden` here.

---

## List Saved Pixels

```http
GET /saved-pixels?account_id={account_id}
```

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `account_id` | string | required | Account ID |
| `pixel_type` | enum | - | Filter by `pageview`, `conversion`, or `microconversion` |

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": "pix_a1b2c3",
      "name": "Purchase conversion",
      "description": "Standard purchase tracking",
      "pixel_type": "conversion",
      "conversion_type": "purchase",
      "target_platform": "javascript",
      "created_at": "2025-01-05T10:00:00Z"
    }
  ]
}
```

---

## Builder Options

```http
GET /saved-pixels/options
```

Static options used by the pixel builder UI (no `account_id` required, but authentication is).

**Response:**

```json
{
  "success": true,
  "data": {
    "conversion_types": [
      { "value": "purchase", "label": "Purchase" },
      { "value": "signup", "label": "Sign Up" },
      { "value": "lead", "label": "Lead" },
      { "value": "add_to_cart", "label": "Add to Cart" },
      { "value": "begin_checkout", "label": "Begin Checkout" },
      { "value": "contact", "label": "Contact Form" },
      { "value": "download", "label": "Download" },
      { "value": "subscribe", "label": "Subscribe" }
    ],
    "properties": [
      { "key": "currency", "label": "Currency", "example": "EUR" },
      { "key": "brand", "label": "Brand", "example": "Nike" },
      { "key": "model", "label": "Model", "example": "Air Max 90" },
      { "key": "category", "label": "Category", "example": "Shoes" },
      { "key": "size", "label": "Size", "example": "42" },
      { "key": "color", "label": "Color", "example": "White" },
      { "key": "variant", "label": "Variant", "example": "Large" },
      { "key": "sku", "label": "SKU", "example": "SKU-123" }
    ]
  }
}
```

---

## Get Saved Pixel

```http
GET /saved-pixels/{pixel_id}?account_id={account_id}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "pix_a1b2c3",
    "account_id": "acme",
    "name": "Purchase conversion",
    "description": "Standard purchase tracking",
    "config": {
      "type": "conversion",
      "conversion_type": "purchase",
      "revenue": { "type": "gtm", "value": "{{order_total}}" },
      "currency": { "type": "literal", "value": "EUR" },
      "properties": [
        { "key": "sku", "value": { "type": "js", "value": "window.productSku" } }
      ]
    },
    "target_platform": "javascript",
    "created_by": 7,
    "created_at": "2025-01-05T10:00:00Z",
    "updated_at": "2025-01-05T10:00:00Z"
  }
}
```

Returns `404` if not found.

---

## Create Saved Pixel

```http
POST /saved-pixels?account_id={account_id}
```

**Required scope:** `write` (editor or higher)

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | Yes | 1-100 chars (unique per account) |
| `description` | string | No | Max 500 chars |
| `config` | object | Yes | See `PixelConfig` below |
| `target_platform` | enum | No | `javascript` (default), `gtm`, `tealium` |

**PixelConfig:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `type` | enum | Yes | `pageview`, `conversion`, `microconversion` |
| `conversion_type` | string | Cond. | Required when `type` is `conversion` or `microconversion` (max 50) |
| `revenue` | PixelValue | No | Revenue value for conversions |
| `currency` | PixelValue | No | Currency code (e.g. `EUR`, `USD`) |
| `properties` | PixelProperty[] | No | Up to 20 custom properties |

**PixelValue** is `{ "type": ..., "value": ... }`:

| Field | Type | Description |
|-------|------|-------------|
| `type` | enum | `literal` (default, a static value such as `EUR`), `gtm` (a GTM variable such as `{{order_total}}`) or `js` (a JavaScript expression such as `window.productBrand`) |
| `value` | string | The literal value or the variable name |

**PixelProperty** is `{ "key": ..., "value": PixelValue }`, where `key` is 1-50 chars.

**Response (201 Created):** full `SavedPixel` object (as in [Get Saved Pixel](#get-saved-pixel)). Returns `409` if the name already exists for the account, `422` if `config` is invalid (for example a `conversion` pixel without `conversion_type`).

---

## Update Saved Pixel

```http
PUT /saved-pixels/{pixel_id}?account_id={account_id}
```

**Required scope:** `write`

All fields from create are optional. Returns `409` if renaming would collide with an existing pixel.

---

## Delete Saved Pixel

```http
DELETE /saved-pixels/{pixel_id}?account_id={account_id}
```

**Required scope:** `write`. Returns `204 No Content`.
