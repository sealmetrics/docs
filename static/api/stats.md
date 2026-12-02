---
title: "Stats Endpoints"
description: "Analytics data endpoints for retrieving traffic, conversion, and engagement metrics."
canonical_url: "https://docs.sealmetrics.com/api/stats"
lang: "en"
date_generated: "2026-12-02T14:38:32.300Z"
source_hash: "6f2f4da67c81afb6bfae28af9ad61af3809e8474183e757fa214901bff3d379e"
content_type: "api-reference"
owner: "engineering"
llm_priority: "critical"
source_file: "api/stats.mdx"
publisher: "Sealmetrics"
---

# Stats Endpoints

Canonical page: https://docs.sealmetrics.com/api/stats

Analytics endpoints for retrieving traffic, conversions, and engagement metrics.

## Common Parameters

Most stats endpoints accept these parameters. Exceptions: `/stats/overview` takes no `segment` and no `utm_*` filters (use `filters` instead), and `/stats/geo/countries` takes no `country` filter. Check each endpoint below.

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `site_id` | string | Yes | Site identifier |
| `start_date` | date | No | Start date (YYYY-MM-DD) |
| `end_date` | date | No | End date (YYYY-MM-DD) |
| `period` | string | No | Period shortcut (overrides dates) |
| `segment` | string | No | Segment ID or name to apply |
| `compare` | string | No | `previous` or `yoy` for comparison |
| `country` | string | No | Filter by country: ISO-3166-1 alpha-2 code or `Unknown`; anything else → `422` ([details](/api#filtering-by-country)) |
| `utm_source` | string | No | Filter by UTM source |
| `utm_medium` | string | No | Filter by UTM medium |
| `utm_campaign` | string | No | Filter by UTM campaign |

---

## Overview

### GET /stats/overview

Dashboard summary with all key metrics. Accepts `country` (repeat it for several countries, e.g. `?country=ES&country=PT`) and the advanced `filters` syntax (`country`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`). It does not accept `segment` or the `utm_*` query parameters.

```bash
curl "https://my.sealmetrics.com/api/v1/stats/overview?site_id=acme&period=7d" \
  -H "X-API-Key: sm_your_key"
```

**Response:**

```json
{
  "success": true,
  "data": {
    "date_range": {
      "start_date": "2025-01-01",
      "end_date": "2025-01-07",
      "days": 7
    },
    "traffic": {
      "entrances": 12543,
      "engaged_entrances": 7234,
      "page_views": 28976,
      "microconversions": 892,
      "conversions": 156,
      "revenue": 12450.00,
      "bounce_rate": 42.3,
      "pages_per_session": 2.31
    },
    "conversions": {
      "conversions": 156,
      "revenue": 12450.00,
      "microconversions": 892,
      "conversion_rate": 1.24,
      "average_order_value": 79.81
    }
  },
  "meta": {},
  "timestamp": "2025-01-08T00:00:00Z"
}
```

The `traffic` object carries the core traffic metrics; `conversions` carries the conversion-focused metrics. Both `bounce_rate` and `pages_per_session` (under `traffic`) are computed from `entrances`/`engaged_entrances`/`page_views`.

**With Comparison:**

```bash
curl "https://my.sealmetrics.com/api/v1/stats/overview?site_id=acme&period=7d&compare=previous"
```

On `/stats/overview`, `compare` defaults to `previous`, so the comparison is included even if you don't send it; pass `compare=false` to drop it. The time series objects (`entrances_series`, `page_views_series`, `conversions_series`, etc.) are always included. With a comparison, the response also carries `traffic_change` and `conversions_change` (same shape as `traffic` and `conversions`, holding the previous period's values) and the series overlays (`entrances_series_compare`, `page_views_series_compare`, `conversions_series_compare`). The short example above omits these fields:

```json
{
  "success": true,
  "data": {
    "date_range": { "start_date": "2025-01-01", "end_date": "2025-01-07", "days": 7 },
    "traffic": {
      "entrances": 12543,
      "engaged_entrances": 7234,
      "page_views": 28976,
      "microconversions": 892,
      "conversions": 156,
      "revenue": 12450.00,
      "bounce_rate": 42.3,
      "pages_per_session": 2.31
    },
    "conversions": {
      "conversions": 156,
      "revenue": 12450.00,
      "microconversions": 892,
      "conversion_rate": 1.24,
      "average_order_value": 79.81
    },
    "traffic_change": {
      "entrances": 11234,
      "engaged_entrances": 6498,
      "page_views": 25432,
      "microconversions": 780,
      "conversions": 138,
      "revenue": 10980.00,
      "bounce_rate": 42.2,
      "pages_per_session": 2.26
    },
    "conversions_change": {
      "conversions": 138,
      "revenue": 10980.00,
      "microconversions": 780,
      "conversion_rate": 1.23,
      "average_order_value": 79.57
    },
    "entrances_series": {
      "metric": "entrances",
      "points": [
        { "date": "2025-01-01", "value": 1800 },
        { "date": "2025-01-02", "value": 1750 }
      ],
      "total": 12543,
      "average": 1791.86
    },
    "entrances_series_compare": {
      "metric": "entrances",
      "points": [
        { "date": "2024-12-25", "value": 1600 },
        { "date": "2024-12-26", "value": 1580 }
      ],
      "total": 11234,
      "average": 1604.86
    }
  },
  "meta": {},
  "timestamp": "2025-01-08T00:00:00Z"
}
```

The API returns the raw values for both periods; compute percentage changes client-side. There are no `comparison`/`deltas` keys.

---

## Pages

### GET /stats/pages

Page-level metrics with pagination, grouped by `path` and `content_grouping`. Backed by the `report_pages` table — this endpoint only carries traffic metrics (`page_views`, `entrances`). For bounce/conversion/revenue per page see [`/stats/landing-pages`](./stats-advanced#landing-pages).

```bash
curl "https://my.sealmetrics.com/api/v1/stats/pages?site_id=acme&period=30d&page=1&page_size=20" \
  -H "X-API-Key: sm_your_key"
```

**Query Parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `site_id` | string | required | Site identifier |
| `start_date` / `end_date` / `period` | date / string | - | Date range (see [Date Periods](./stats-advanced#date-periods)) |
| `segment` | string | - | Apply saved segment (ID or name) |
| `content_grouping` | string | - | Filter by content group |
| `path_filter` | string | - | Filter by path (LIKE search) |
| `country` | string[] | - | Filter by country (ISO 2-letter, repeat for OR) |
| `utm_source` / `utm_medium` / `utm_campaign` / `utm_term` | string[] | - | Filter by UTM (repeat for OR) |
| `device_type` / `browser` / `os` | string[] | - | Filter by device dimension (repeat for OR) |
| `channel_group` | string[] | - | Filter by channel group. Use `""` for pre-migration rows |
| `include` | string[] | - | Add dimensions to GROUP BY and response. Allowed: `device`, `browser`, `os`, `channel_group` |
| `filters` | string | - | Advanced filters `field:op:value,...`. Operators: `eq`, `ne`, `contains`, `not_contains`, `regex`, `in`, `not_in` |
| `sort_by` | string | `page_views` | `page_views` or `entrances` |
| `sort_order` | string | `desc` | `asc` or `desc` |
| `page` | integer | `1` | Page number |
| `page_size` | integer | `50` | Items per page (1-1000) |
| `compare` | string | - | `previous` or `yoy` — adds `comparison` totals to response |
| `include_utm` | boolean | `false` | Group results by UTM and include `utm_*` fields in each row |

Unknown `include` values return **422 Unprocessable Entity**.

**Response:**

```json
{
  "data": [
    {
      "path": "/",
      "content_grouping": "Home",
      "page_views": 5432,
      "entrances": 3211
    },
    {
      "path": "/products",
      "content_grouping": "Products",
      "page_views": 3421,
      "entrances": 1256
    }
  ],
  "total": 156,
  "page": 1,
  "page_size": 20,
  "has_next": true,
  "has_prev": false
}
```

When `include_utm=true`, each row also includes `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`. When `include` is set, each row carries the requested dimension column(s) (`device_type`, `browser`, `os`, `channel_group`). When `compare` is set, response adds a `comparison` object with the previous period totals.

### GET /stats/pages/top

Top pages by page views. Includes `engaged_entrances` and a computed `bounce_rate` (not available on the paginated `/stats/pages`).

```bash
curl "https://my.sealmetrics.com/api/v1/stats/pages/top?site_id=acme&period=7d&limit=10" \
  -H "X-API-Key: sm_your_key"
```

**Query Parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `site_id` | string | required | Site identifier |
| `start_date` / `end_date` / `period` | date / string | - | Date range |
| `country` | string | - | Filter by country (single value) |
| `utm_source` / `utm_medium` / `utm_campaign` / `utm_term` | string | - | UTM filters (single value) |
| `limit` | integer | `10` | Number of results (1-100) |

**Response:**

```json
{
  "data": [
    {
      "path": "/",
      "page_views": 5432,
      "entrances": 3211,
      "engaged_entrances": 1890,
      "bounce_rate": 41.14
    }
  ]
}
```

### GET /stats/pages/content-groups

Page metrics rolled up by content group. Returns one row per content group with `unique_pages` count.

```bash
curl "https://my.sealmetrics.com/api/v1/stats/pages/content-groups?site_id=acme&period=30d" \
  -H "X-API-Key: sm_your_key"
```

**Query Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `site_id` | string | required |
| `start_date` / `end_date` / `period` | date / string | Date range |
| `country` | string | Filter by country |
| `utm_source` / `utm_medium` / `utm_campaign` / `utm_term` | string | UTM filters (single value) |

Pages without a content group (`content_grouping = ''`) are excluded.

**Response:**

```json
{
  "data": [
    {
      "content_grouping": "Blog",
      "unique_pages": 142,
      "page_views": 28930,
      "entrances": 18421
    },
    {
      "content_grouping": "Products",
      "unique_pages": 56,
      "page_views": 15234,
      "entrances": 6890
    }
  ]
}
```

**Tip:**
For conversion/revenue per entry page, see [`GET /stats/landing-pages`](./stats-advanced#landing-pages). It pulls from `report_landing_pages` and exposes `bounce_rate`, `conversions`, `conversion_rate`, `microconversions`, and `revenue`.

---

## Traffic Sources (UTM)

### GET /stats/mediums

Traffic by UTM medium.

```bash
curl "https://my.sealmetrics.com/api/v1/stats/mediums?site_id=acme&period=30d" \
  -H "X-API-Key: sm_your_key"
```

**Response:**

```json
{
  "data": [
    {
      "utm_medium": "cpc",
      "entrances": 5234,
      "page_views": 12456,
      "engaged_entrances": 3890,
      "bounce_rate": 25.7,
      "conversions": 156,
      "revenue": 15600.00
    },
    {
      "utm_medium": "organic",
      "entrances": 4521,
      "page_views": 9876,
      "engaged_entrances": 3234,
      "bounce_rate": 28.5,
      "conversions": 89,
      "revenue": 8900.00
    }
  ],
  "total": 8,
  "page": 1,
  "page_size": 50
}
```

### GET /stats/sources

Traffic by UTM source.

```bash
curl "https://my.sealmetrics.com/api/v1/stats/sources?site_id=acme&period=30d&utm_medium=cpc"
```

### GET /stats/campaigns

Traffic by UTM campaign.

```bash
curl "https://my.sealmetrics.com/api/v1/stats/campaigns?site_id=acme&period=30d&utm_source=google&utm_medium=cpc"
```

### GET /stats/terms

Traffic by UTM term (search keywords).

```bash
curl "https://my.sealmetrics.com/api/v1/stats/terms?site_id=acme&period=30d"
```

### GET /stats/contents

Traffic by UTM content.

```bash
curl "https://my.sealmetrics.com/api/v1/stats/contents?site_id=acme&period=30d"
```

### GET /stats/referrers

Traffic from referrer domains.

```bash
curl "https://my.sealmetrics.com/api/v1/stats/referrers?site_id=acme&period=30d"
```

**Response:**

```json
{
  "data": [
    {
      "domain": "reddit.com",
      "entrances": 2341,
      "page_views": 4567,
      "engaged_entrances": 1890,
      "bounce_rate": 19.3,
      "conversions": 23,
      "revenue": 2300.00
    }
  ]
}
```

---

## Geography

### GET /stats/geo/countries

Traffic by country.

```bash
curl "https://my.sealmetrics.com/api/v1/stats/geo/countries?site_id=acme&period=30d" \
  -H "X-API-Key: sm_your_key"
```

**Response:**

```json
{
  "data": [
    {
      "country": "ES",
      "country_name": "Spain",
      "entrances": 4521,
      "page_views": 12345,
      "engaged_entrances": 3234,
      "bounce_rate": 28.5,
      "conversions": 89,
      "revenue": 8900.00
    },
    {
      "country": "US",
      "country_name": "United States",
      "entrances": 2341,
      "page_views": 5678,
      "engaged_entrances": 1567,
      "bounce_rate": 33.1,
      "conversions": 45,
      "revenue": 4500.00
    }
  ],
  "total": 42,
  "page": 1,
  "page_size": 50
}
```

---

## Devices

### GET /stats/devices

Complete device breakdown.

```bash
curl "https://my.sealmetrics.com/api/v1/stats/devices?site_id=acme&period=30d" \
  -H "X-API-Key: sm_your_key"
```

**Response:**

```json
{
  "data": {
    "by_device": [
      {"device_type": "desktop", "entrances": 6543, "percentage": 58.2},
      {"device_type": "mobile", "entrances": 3890, "percentage": 34.6},
      {"device_type": "tablet", "entrances": 812, "percentage": 7.2}
    ],
    "by_browser": [
      {"browser": "Chrome", "entrances": 5432, "percentage": 48.3},
      {"browser": "Safari", "entrances": 2341, "percentage": 20.8},
      {"browser": "Firefox", "entrances": 1234, "percentage": 11.0}
    ],
    "by_os": [
      {"os": "Windows", "entrances": 4521, "percentage": 40.2},
      {"os": "macOS", "entrances": 2890, "percentage": 25.7},
      {"os": "iOS", "entrances": 2341, "percentage": 20.8}
    ]
  }
}
```

### GET /stats/devices/types

Device types only.

```bash
curl "https://my.sealmetrics.com/api/v1/stats/devices/types?site_id=acme&period=30d"
```

### GET /stats/browsers

Browser breakdown.

```bash
curl "https://my.sealmetrics.com/api/v1/stats/browsers?site_id=acme&period=30d"
```

### GET /stats/operating-systems

Operating system breakdown.

```bash
curl "https://my.sealmetrics.com/api/v1/stats/operating-systems?site_id=acme&period=30d"
```

---

## Conversions

### GET /stats/conversions

Paginated breakdown of conversions grouped by `conversion_type`. Each row carries totals plus optional attribution arrays (`by_source`, `by_country`). For aggregated dashboard-style totals across all types, see [`/stats/overview`](#get-statsoverview). For one row per event, see [`/stats/conversions/raw`](#get-statsconversionsraw).

```bash
curl "https://my.sealmetrics.com/api/v1/stats/conversions?site_id=acme&period=30d" \
  -H "X-API-Key: sm_your_key"
```

**Query Parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `site_id` | string | required | Site identifier (alias: `account_id`) |
| `start_date` / `end_date` / `period` | date / string | - | Date range |
| `segment` | string | - | Apply saved segment |
| `utm_source` / `utm_medium` / `utm_campaign` | string | - | UTM filters (single value) |
| `country` | string | - | Filter by country (ISO 2-letter) |
| `filters` | string | - | Advanced filters `field:op:value,...` |
| `sort_by` | string | `count` | `count`, `revenue`, or `avg_value` |
| `sort_order` | string | `desc` | `asc` or `desc` |
| `page` | integer | `1` | Page number |
| `page_size` | integer | `20` | Items per page (1-100) |
| `compare` | string | - | `previous` or `yoy` — adds top-level `comparison` totals |

**Response:**

```json
{
  "data": [
    {
      "conversion_type": "purchase",
      "count": 456,
      "revenue": 45600.50,
      "avg_value": 100.00,
      "by_source": [
        {
          "utm_source": "google",
          "utm_medium": "cpc",
          "utm_campaign": "spring-sale",
          "utm_term": "",
          "utm_content": "",
          "conversions": 234,
          "revenue": 23400.00,
          "percentage": 51.32
        }
      ],
      "by_country": [
        {
          "country": "ES",
          "conversions": 180,
          "revenue": 18000.00,
          "percentage": 39.47
        }
      ]
    },
    {
      "conversion_type": "lead",
      "count": 89,
      "revenue": 0,
      "avg_value": 0,
      "by_source": [],
      "by_country": []
    }
  ],
  "total": 4,
  "page": 1,
  "page_size": 20,
  "has_next": false,
  "has_prev": false
}
```

---

## Raw Conversions (event-level)

### GET /stats/conversions/raw

Returns **one row per conversion** with all dimensions attached: UTM parameters, country, device, channel group, custom properties, and timestamp. Use this when you need event-level granularity instead of aggregated counts.

**Constraints:**

| Limit | Value |
|-------|-------|
| Max date range | 31 days |
| Max `page_size` | 10,000 |

```bash
curl "https://my.sealmetrics.com/api/v1/stats/conversions/raw?site_id=acme&start_date=2026-04-01&end_date=2026-04-30&page_size=1000" \
  -H "X-API-Key: sm_your_key"
```

**Response:**

```json
{
  "data": [
    {
      "date": "2026-04-15",
      "hour": 16,
      "timestamp_utc": "2026-04-15T14:32:11.482Z",
      "timestamp_local": "2026-04-15T16:32:11.482+02:00",
      "conversion_type": "purchase",
      "amount": "89.50",
      "properties": {
        "product_category": "footwear",
        "order_id": "ORD-10245"
      },
      "utm_source": "google",
      "utm_medium": "cpc",
      "utm_campaign": "spring-sale",
      "utm_term": "running shoes",
      "utm_content": "banner_a",
      "channel_group": "Paid Search",
      "country": "ES",
      "country_name": "Spain",
      "device_type": "mobile",
      "browser": "Safari",
      "os": "iOS",
      "landing_page": "/products/running-shoes"
    }
  ],
  "total": 12453,
  "page": 1,
  "page_size": 1000,
  "has_next": true,
  "has_prev": false
}
```

`date` and `hour` are in the account timezone, like `timestamp_local`. `amount` is a decimal **string** (for example `"89.50"`), not a number: parse it before doing arithmetic.

**Warning:**
`utm_source`, `utm_medium`, `utm_campaign`, `utm_term` and `utm_content` at the **root of the row** are the attribution Sealmetrics resolved for that conversion. Those are the values to analyse.

If you also see UTM keys **inside `properties`**, they are not a second opinion from us — they are values *your own tracking code sent* with the conversion call, stored verbatim like any other custom property. Sealmetrics never writes into `properties`.

The two can disagree, and the disagreement is usually meaningful rather than a bug:

```json
{
  "utm_source": "(direct)",
  "utm_medium": "(none)",
  "properties": { "utm_source": "", "utm_medium": "" }
}
```

Here the page passed empty UTMs and Sealmetrics resolved the visit as direct traffic (`(direct)` / `(none)`). Reading `properties.utm_source` would give you a blank where the answer is `(direct)`.

**Rule:** for attribution, always read the root-level fields. Treat UTM keys inside `properties` as your own raw input, useful only for debugging your tagging. If you don't want them duplicated, stop sending them in the conversion call — the attribution is captured independently.

**Tip:**
- **`/stats/conversions/raw`** — one row per conversion with full dimensions. Use for analysis, attribution, or feeding a warehouse incrementally.
- **`/stats/conversions`** — aggregated totals by conversion type. Use for dashboards and KPIs.
- **`/exports/stream` with `export_type: "conversions"`** — bulk CSV dump (`date, conversion_type, amount, properties` only). Use for spreadsheets.

---

## Raw Microconversions (event-level)

### GET /stats/microconversions/raw

Returns **one row per microconversion** with all dimensions attached: UTM parameters, country, device, channel group, custom properties, and timestamp. Same shape as `/stats/conversions/raw` but **without `amount` and `clid`** (microconversions don't carry revenue or click IDs).

Use this when you need to filter or count microconversions by **combinations of custom property values** (e.g. `hotel + checkin_date + duration + country`) — server-side aggregation in `/stats/properties/breakdown` operates on a single property at a time, so combination logic happens on the client over this raw stream.

**Constraints:**

| Limit | Value |
|-------|-------|
| Max date range | 31 days |
| Max `page_size` | 10,000 |
| Data retention | 2 years (ClickHouse TTL) |

**Multi-value filters** (repeat the query param to OR values, e.g. `?country=ES&country=FR`):

`conversion_type`, `country`, `device_type`, `browser`, `os`, `channel_group`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `landing_page`.

`landing_page` matches the entry path exactly and case-insensitively, and the trailing slash counts (`/shoes` and `/shoes/` are different pages). The same filters apply to `/stats/conversions/raw`.

```bash
curl "https://my.sealmetrics.com/api/v1/stats/microconversions/raw?site_id=acme&start_date=2026-04-01&end_date=2026-04-30&conversion_type=availability_search&page_size=1000" \
  -H "X-API-Key: sm_your_key"
```

**Response:**

```json
{
  "data": [
    {
      "date": "2026-04-15",
      "hour": 14,
      "timestamp_utc": "2026-04-15T14:32:11.482Z",
      "timestamp_local": "2026-04-15T16:32:11.482+02:00",
      "conversion_type": "availability_search",
      "country": "ES",
      "device_type": "mobile",
      "channel_group": "Paid Search",
      "utm_source": "google",
      "utm_medium": "cpc",
      "utm_campaign": "spring-sale",
      "utm_term": "",
      "utm_content": "",
      "landing_page": "/hotels/ibiza",
      "browser": "Chrome",
      "os": "iOS",
      "properties": {
        "hotel": "TRS Ibiza Hotel",
        "checkin_date": "2026-07-12",
        "number_of_nights": "5",
        "number_of_adults": "2",
        "number_of_children": "1",
        "result": "available"
      }
    }
  ],
  "total": 8421,
  "page": 1,
  "page_size": 1000,
  "has_next": true,
  "has_prev": false
}
```

**`properties` content** is whatever your tracker pushes when emitting the microconversion. There is no server-side whitelist — avoid putting PII (raw emails, government IDs, payment details) into properties, since anyone with `stats:read` on the site can read them back.

---

## Raw Conversion Items (event-level)

### GET /stats/conversion-items/raw

Returns **one row per item** of a conversion from `sealmetrics.conversion_items` — useful when a single purchase contains multiple products and you need product-level attribution. Each item carries its own `properties` Map (`product_id`, `sku`, `quantity`, etc.) plus the conversion's full attribution context (UTMs, country, device, channel group).

To reconstruct purchase + items, **join on the client side** using either:

1. `timestamp_utc` (millisecond precision — unique for events ingested after 2026-05-03), or
2. A property the tracker placed on both rows (e.g. `order_id`).

**Constraints, filters and response shape** are the same as `/stats/microconversions/raw`. Click IDs (`gclid`, `fbclid`…) are not returned: they are not stored (see the [changelog](/changelog)).

```bash
curl "https://my.sealmetrics.com/api/v1/stats/conversion-items/raw?site_id=acme&period=30d&page_size=10000" \
  -H "X-API-Key: sm_your_key"
```

---

## Timestamp & timezone caveats (raw endpoints)

Applies to all three raw endpoints (`/conversions/raw`, `/microconversions/raw`, `/conversion-items/raw`):

- `date` and `hour` are in the **account timezone** (pre-calculated at ingestion).
- `timestamp_utc` is ISO 8601 with `Z` suffix (true UTC, millisecond precision).
- `timestamp_local` is the same instant converted to the account timezone, ISO 8601 with explicit offset (e.g. `+02:00`).
- For accounts in a non-UTC timezone, `date`/`hour` match `timestamp_local`, **not** `timestamp_utc`. A conversion at 02:00 Sydney (UTC+10) on 2026-05-03 has `date=2026-05-03 hour=2` and `timestamp_utc=2026-05-02T16:00:00.000Z`.

**Pre-2026-05-03 rows:** `timestamp_utc` was added on that date. Older rows are returned with a synthesized hourly-precision timestamp derived from `date + hour` in the account's timezone. To distinguish synthesized vs real, check whether `seconds == 0 AND milliseconds == 0`.

---

## Funnel Report

### GET /stats/funnel

Funnel analysis by UTM parameters. Of the [common parameters](#common-parameters) it takes `site_id`, `start_date`, `end_date`, `period` and `country` — not `segment`, `compare` or the `utm_*` shortcuts; narrow UTM values with `filters` instead.

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `filters` | string | No | Advanced filters `field:op:value,...` (e.g. `utm_source:eq:google`). Applied to rows and totals alike, so the top-`limit` cut happens inside the filtered set |
| `limit` | int | No | UTM rows per page, 1–10,000 (default: `100`; out of range → `422`). The dashboard table uses the default; its CSV export asks for `10,000` |
| `page` | int | No | 1-based page of `limit` rows (default: `1`; `< 1` → `422`; `page × limit` over 1,000,000 → `400`). Keep requesting the next page while `truncated` is `true` |

```bash
curl "https://my.sealmetrics.com/api/v1/stats/funnel?site_id=acme&period=30d" \
  -H "X-API-Key: sm_your_key"
```

**Response:** returned bare, without the `success`/`data` envelope.

```json
{
  "account_id": "acme",
  "date_from": "2025-01-01",
  "date_to": "2025-01-30",
  "microconversion_types": ["view_product", "add_to_cart", "checkout_start"],
  "conversion_types": ["purchase", "lead"],
  "rows": [
    {
      "utm_source": "google",
      "utm_medium": "cpc",
      "utm_campaign": "brand-2025",
      "utm_term": "",
      "entrances": 5234,
      "page_views": 12456,
      "microconversions": {
        "view_product": 2341,
        "add_to_cart": 823,
        "checkout_start": 512
      },
      "conversions": {
        "purchase": 156
      },
      "revenue": {
        "purchase": 15600.50
      }
    }
  ],
  "totals": {
    "utm_source": "Total",
    "utm_medium": "",
    "utm_campaign": "",
    "utm_term": "",
    "entrances": 15234,
    "page_views": 34567,
    "microconversions": {
      "view_product": 8234,
      "add_to_cart": 2345
    },
    "conversions": {
      "purchase": 456
    },
    "revenue": {
      "purchase": 45600.50
    }
  },
  "truncated": false,
  "page": 1,
  "limit": 100
}
```

`rows` returns the top `limit` UTM combinations by entrances for the requested `page` (ties broken by the UTM key, so pages are deterministic). `truncated: true` means more combinations exist after this page. There is no `total` field — counting the full set would cost an extra full scan on every call.

#### Paging large funnels

To pull every UTM combination for a period (more than `limit` rows), request `page=1, 2, …` with the same filters and `limit` until `truncated` is `false`. Request pages **one at a time** — each page re-aggregates the whole period, so parallel paging adds load without speeding anything up. Today's data keeps arriving while you page, so a combination can shift across a page boundary; page a closed period (up to yesterday) for an exact export.

Requests with `limit` above 100, or any `page` after the first, count as **export-sized**: they are capped to one running at a time per site and three at a time across all sites. Exceeding either cap returns **`429`** with a `Retry-After: 10` header — back off and retry (the dashboard's own CSV export counts as one of these requests). A request that still runs too long on our side returns **`422`**; retry with a shorter period, a smaller `limit`, or added filters. The default dashboard table request (`limit=100`, page 1) is never export-sized.

```python
import time

import requests

rows, page = [], 1
while True:
    r = requests.get(
        "https://my.sealmetrics.com/api/v1/stats/funnel",
        headers={"X-API-Key": "sm_your_key"},
        params={"site_id": "acme", "start_date": "2026-01-01", "end_date": "2026-09-26",
                "limit": 10000, "page": page},
    )
    if r.status_code == 429:
        time.sleep(int(r.headers["Retry-After"]))
        continue
    r.raise_for_status()
    body = r.json()  # GET /stats/funnel has no "data" wrapper
    rows += body["rows"]
    if not body["truncated"]:
        break
    page += 1
```

### POST /stats/funnel

Analyze a custom funnel with arbitrary ordered steps. Each step can be a page path (e.g. `/checkout`), a microconversion type (e.g. `add_to_cart`), or a conversion type (e.g. `purchase`).

```bash
curl -X POST "https://my.sealmetrics.com/api/v1/stats/funnel?site_id=acme&period=30d" \
  -H "X-API-Key: sm_your_key" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Checkout funnel",
    "steps": ["/products", "add_to_cart", "/checkout", "purchase"]
  }'
```

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `steps` | string[] | Yes | Ordered list of funnel steps (2-10 items) |
| `name` | string | No | Funnel name (default: `"Custom Funnel"`) |

**Response:**

```json
{
  "data": {
    "name": "Checkout funnel",
    "date_range": { "start_date": "2025-01-01", "end_date": "2025-01-30", "days": 30 },
    "steps": [
      { "step_number": 1, "name": "/products", "count": 5234, "conversion_rate": 100.0, "drop_off_rate": 0.0 },
      { "step_number": 2, "name": "add_to_cart", "count": 1820, "conversion_rate": 34.78, "drop_off_rate": 65.22 },
      { "step_number": 3, "name": "/checkout", "count": 920, "conversion_rate": 50.55, "drop_off_rate": 49.45 },
      { "step_number": 4, "name": "purchase", "count": 312, "conversion_rate": 33.91, "drop_off_rate": 66.09 }
    ],
    "total_entries": 5234,
    "total_completions": 312,
    "overall_conversion_rate": 5.96
  }
}
```

---

**Tip:**
To get metrics over time, use the [Multi-Dimensional Query](./stats-query) endpoint with `granularity: "daily"` or `"hourly"`. This replaces the need for a dedicated time series endpoint and gives you full control over dimensions, metrics, and filters.

---

## Properties Report

Analyze custom properties attached to conversions and microconversions.

### GET /stats/properties/keys

List available property keys from conversions and microconversions.

```bash
curl "https://my.sealmetrics.com/api/v1/stats/properties/keys?site_id=acme&period=30d" \
  -H "X-API-Key: sm_your_key"
```

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `table` | string | No | `conversions`, `microconversions`, or `both` (default: `both`) |

**Response:**

```json
{
  "data": [
    {"key": "product_category", "count": 1250},
    {"key": "plan_type", "count": 340},
    {"key": "form_id", "count": 89}
  ]
}
```

### GET /stats/properties/values

Get property values with counts, grouped by UTM parameter.

```bash
curl "https://my.sealmetrics.com/api/v1/stats/properties/values?site_id=acme&period=30d&property_key=product_category" \
  -H "X-API-Key: sm_your_key"
```

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `property_key` | string | Yes | Property key to analyze |
| `group_by` | string | No | `utm_source`, `utm_medium`, `utm_campaign`, or `all` (default: `utm_source`) |
| `table` | string | No | `conversions`, `microconversions`, or `both` (default: `both`) |
| `conversion_type` | string | No | Filter by specific conversion type |

**Response:**

```json
{
  "data": [
    {
      "utm_source": "google",
      "total": 156,
      "values": {
        "electronics": 89,
        "fashion": 45,
        "home": 22
      }
    },
    {
      "utm_source": "facebook",
      "total": 78,
      "values": {
        "electronics": 34,
        "fashion": 28,
        "home": 16
      }
    }
  ],
  "total": 25,
  "page": 1,
  "page_size": 50,
  "has_next": false,
  "has_prev": false
}
```

### GET /stats/properties/breakdown

Get a pivot-table style breakdown where rows are UTM combinations and columns are property values.

```bash
curl "https://my.sealmetrics.com/api/v1/stats/properties/breakdown?site_id=acme&period=30d&property_key=product_category" \
  -H "X-API-Key: sm_your_key"
```

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `property_key` | string | Yes | Property key to analyze |
| `table` | string | No | `conversions`, `microconversions`, or `both` (default: `both`) |
| `conversion_type` | string | No | Filter by specific conversion type |

**Response:**

```json
{
  "data": {
    "property_key": "product_category",
    "rows": [
      {
        "utm_source": "google",
        "utm_medium": "cpc",
        "utm_campaign": "brand",
        "total": 156,
        "values": {
          "electronics": 89,
          "fashion": 45,
          "home": 22
        }
      }
    ],
    "property_values": ["electronics", "fashion", "home", "sports"],
    "totals": {
      "electronics": 234,
      "fashion": 156,
      "home": 89,
      "sports": 45
    }
  }
}
```

---

## Code Examples

### Python

```python
import requests

API_KEY = "sm_your_api_key"
BASE_URL = "https://my.sealmetrics.com/api/v1"

def get_overview(site_id: str, period: str = "7d"):
    response = requests.get(
        f"{BASE_URL}/stats/overview",
        headers={"X-API-Key": API_KEY},
        params={
            "site_id": site_id,
            "period": period
        }
    )
    response.raise_for_status()
    return response.json()["data"]

def get_traffic_sources(site_id: str, period: str = "30d"):
    response = requests.get(
        f"{BASE_URL}/stats/sources",
        headers={"X-API-Key": API_KEY},
        params={
            "site_id": site_id,
            "period": period,
            "sort_by": "revenue",
            "sort_order": "desc"
        }
    )
    response.raise_for_status()
    return response.json()["data"]

# Usage
overview = get_overview("my-account")
print(f"Entrances: {overview['traffic']['entrances']}")
print(f"Revenue: ${overview['traffic']['revenue']}")
```

### JavaScript

```javascript
const API_KEY = 'sm_your_api_key';
const BASE_URL = 'https://my.sealmetrics.com/api/v1';

async function getStats(accountId, period = '7d') {
  const params = new URLSearchParams({
    site_id: accountId,
    period: period
  });

  const response = await fetch(`${BASE_URL}/stats/overview?${params}`, {
    headers: { 'X-API-Key': API_KEY }
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  const { data } = await response.json();
  return data;
}

// Usage
const stats = await getStats('my-account', '30d');
console.log(`Conversions: ${stats.conversions.conversions}`);
console.log(`Revenue: $${stats.conversions.revenue}`);
```
