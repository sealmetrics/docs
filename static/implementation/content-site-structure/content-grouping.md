---
title: "Content Grouping"
description: "Group pages into categories like blog, product, or checkout with Sealmetrics content grouping, set via a URL parameter or the JavaScript API."
canonical_url: "https://docs.sealmetrics.com/implementation/content-site-structure/content-grouping"
lang: "en"
date_generated: "2026-12-02T14:38:32.300Z"
source_hash: "2ff3e1e6e27731e013a2c984e828643cce7aec338b58026f1a3c726421649a69"
content_type: "implementation"
owner: "engineering"
llm_priority: "critical"
source_file: "implementation/content-site-structure/content-grouping.mdx"
publisher: "Sealmetrics"
---

# Content Grouping

Canonical page: https://docs.sealmetrics.com/implementation/content-site-structure/content-grouping

Content Grouping categorizes pages into logical groups for aggregated analysis. Instead of analyzing individual URLs, you can group related pages (e.g., all blog posts, all product pages) and view metrics for the entire group.

## What Content Grouping Does

| Without Content Grouping | With Content Grouping |
|-------------------------|----------------------|
| `/blog/post-1` → 50 views | **Blog** → 1,200 views |
| `/blog/post-2` → 30 views | **Products** → 3,500 views |
| `/blog/post-3` → 25 views | **Checkout** → 800 views |
| ... (hundreds of rows) | (5-10 meaningful groups) |

Content grouping enables:
- Conversions by content group
- Bounce rate per section
- Traffic distribution across page types
- Funnel analysis by content type

## Two Ways to Set Up Content Grouping

### Method 1: URL Parameter (Recommended)

Add the `group` parameter to the tracker script. The group is set automatically for all pageviews on that page.

```html
<!-- Blog pages -->
<script src="https://t.sealmetrics.com/t.js?id=YOUR_ACCOUNT_ID&group=blog" defer></script>

<!-- Product pages -->
<script src="https://t.sealmetrics.com/t.js?id=YOUR_ACCOUNT_ID&group=product" defer></script>

<!-- Checkout flow -->
<script src="https://t.sealmetrics.com/t.js?id=YOUR_ACCOUNT_ID&group=checkout" defer></script>
```

### Method 2: JavaScript API

Load the tracker with `?auto=0` and send the pageview yourself, with its group:

```html
<script src="https://t.sealmetrics.com/t.js?id=YOUR_ACCOUNT_ID&auto=0" defer></script>
```

```javascript
sealmetrics({ group: 'blog' });
```

This is useful when:
- The group depends on page content (not URL structure)
- You're using a SPA with dynamic sections

`sealmetrics({ group })` always sends a new pageview; it doesn't relabel the automatic one. Without `?auto=0` the page is counted twice. In an SPA, add `&spa=0` too (see [SPA Support](/implementation/tracker/spa-support#per-route-grouping-advanced)).

## Setting Up Content Groups in Dashboard

**Info:**
URL-pattern rules are saved in your browser, not on your account. They only label rows in the **Pages** report in that browser. They don't change stored data, the API or other reports, and other users (or another browser) don't see them. To store a group with each pageview, send it from the tracker (Method 1 or 2 above).

### Step 1: Navigate to Settings

1. Log in to Sealmetrics
2. Select your site from the dropdown
3. Click **Settings** in the sidebar
4. Click **Properties**

### Step 2: Add Content Group Rules

You have two options:

#### Option A: Quick Setup (Recommended for New Sites)

1. Click **Quick Setup**
2. Choose a template that matches your site structure:

| Template | Use Case | Example Rules |
|----------|----------|---------------|
| **E-commerce** | Online stores | Products, Categories, Cart, Checkout |
| **Blog / Content** | Publishers, blogs | Blog Posts, Categories, Authors |
| **SaaS / App** | Web applications | Dashboard, Settings, Billing |
| **Documentation** | Docs sites | Getting Started, API Reference, Guides |
| **Support Site** | Help centers | Help Articles, Knowledge Base, Tickets |
| **Marketing Site** | Landing pages | Features, Pricing, About, Case Studies |

3. Preview the rules
4. Click **Apply All Rules** or add individual rules

#### Option B: Manual Setup

1. Click **Add Rule**
2. Enter:
   - **Group Name**: The label shown in reports (e.g., "Blog Posts")
   - **URL Pattern**: The pattern to match (e.g., `/blog/*`)
3. Click **Add Rule**

### URL Pattern Syntax

Use `*` to match any characters:

| Pattern | Matches | Does Not Match |
|---------|---------|----------------|
| `/blog/*` | `/blog/my-post`, `/blog/2025/news` | `/blogging`, `/blog` |
| `/products/*/reviews` | `/products/shoes/reviews` | `/products/shoes` |
| `/docs/*` | `/docs/api`, `/docs/guides/intro` | `/documentation` |
| `/` | `/` (homepage only) | `/about`, `/contact` |

### Step 3: Implement the Tracker

Dashboard rules don't tag any hit. For the group to be stored with each pageview, the tracker must send it.

#### Option A: Server-Side Rendering

Set the group based on URL pattern on the server:

```php
<?php
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// Determine content group based on URL
$group = 'other';
if ($path === '/') {
    $group = 'homepage';
} elseif (str_starts_with($path, '/blog/')) {
    $group = 'blog';
} elseif (str_starts_with($path, '/products/')) {
    $group = 'product';
} elseif (str_starts_with($path, '/checkout')) {
    $group = 'checkout';
}
?>

<script src="https://t.sealmetrics.com/t.js?id=YOUR_ACCOUNT_ID&group=<?= $group ?>" defer></script>
```

#### Option B: Client-Side (SPA)

Load the tracker with `?auto=0&spa=0` and send each pageview, with its group, when the route changes. Both flags are required: without them, the automatic pageviews fire as well and every page is counted twice.

```html
<script src="https://t.sealmetrics.com/t.js?id=YOUR_ACCOUNT_ID&auto=0&spa=0" defer></script>
```

```javascript
// React with react-router
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';

function useContentGrouping() {
  const location = useLocation();

  useEffect(() => {
    let group = 'other';

    if (location.pathname === '/') {
      group = 'homepage';
    } else if (location.pathname.startsWith('/blog/')) {
      group = 'blog';
    } else if (location.pathname.startsWith('/products/')) {
      group = 'product';
    } else if (location.pathname.startsWith('/checkout')) {
      group = 'checkout';
    }

    if (typeof sealmetrics !== 'undefined') {
      sealmetrics({ group });
    }
  }, [location.pathname]);
}
```

#### Option C: CMS-Based

For WordPress, WooCommerce, or other CMS:

```php
<?php
function get_content_group() {
    if (is_front_page()) return 'homepage';
    if (is_single() && get_post_type() === 'post') return 'blog';
    if (is_product()) return 'product';
    if (is_cart()) return 'cart';
    if (is_checkout()) return 'checkout';
    if (is_account_page()) return 'account';
    return 'other';
}
?>

<script src="https://t.sealmetrics.com/t.js?id=YOUR_ACCOUNT_ID&group=<?= get_content_group() ?>" defer></script>
```

## Viewing Content Group Reports

### Pages Report

1. Go to **Pages** in the sidebar
2. The **Content Group** column shows the assigned group for each page
3. Use the **Group by** dropdown to aggregate by content group

### Filtering by Content Group

1. Click **Add Filter**
2. Select **Content Group**
3. Choose one or more groups

## Common Content Group Structures

### E-commerce

| Group | Pattern | Pages |
|-------|---------|-------|
| Homepage | `/` | Landing page |
| Products | `/products/*` | Product listings, search results |
| Product Details | `/product/*` | Individual product pages |
| Cart | `/cart` | Shopping cart |
| Checkout | `/checkout/*` | Checkout steps |
| Account | `/account/*` | User account, orders |
| Blog | `/blog/*` | Content marketing |

### SaaS

| Group | Pattern | Pages |
|-------|---------|-------|
| Marketing | `/`, `/features/*`, `/pricing` | Public pages |
| App | `/app/*`, `/dashboard/*` | Authenticated app |
| Settings | `/settings/*` | User settings |
| Billing | `/billing/*` | Subscription management |
| Docs | `/docs/*` | Documentation |

### Publisher / Blog

| Group | Pattern | Pages |
|-------|---------|-------|
| Homepage | `/` | Main page |
| Articles | `/articles/*`, `/news/*` | Content pages |
| Categories | `/category/*` | Topic pages |
| Authors | `/author/*` | Author pages |
| Archives | `/archive/*` | Historical content |

## Best Practices

### Do

- **Keep groups meaningful**: 5-15 groups is ideal
- **Use consistent naming**: `blog` not `Blog Posts` or `blog-posts`
- **Group by user intent**: Separate informational vs transactional content
- **Test patterns**: Verify URLs match expected groups before going live

### Don't

- **Over-segment**: 50+ groups makes analysis difficult
- **Use overlapping patterns**: `/products/*` and `/products/sale/*` may conflict
- **Rely on dashboard rules alone**: they only label the Pages report in your browser; the stored group comes from the tracker

## Troubleshooting

### Pages showing wrong content group

1. Check the `group` parameter in the tracker script, or the `g` field in the `/event` request. This is the group that is stored.
2. If the label comes from a dashboard rule, check the URL pattern in **Settings → Properties**. When several rules match, the one with the higher priority wins. These rules only change what the Pages report shows in your browser.

### Content group not appearing in reports

1. Ensure the tracker includes the `group` parameter
2. Confirm the hit arrived: the **Last hit** timestamp on the **Overview** report should move to "seconds ago" after your test visit
3. Check that the page has received traffic since adding the group

### "Other" or empty content group

A pageview sent without a group is stored with no group; as a landing page it shows as `(not set)`. Adding a dashboard rule later doesn't change that data. To fix it:
- Send a `group` from the tracker for those pages (this applies to new pageviews only)
- For display only, add a dashboard rule that matches the URL. Pages that no rule matches show as "Other" in the Pages report
