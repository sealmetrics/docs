---
title: "Dynamic Content Grouping"
description: "Set content groups dynamically with JavaScript for SPAs and complex sites."
canonical_url: "https://docs.sealmetrics.com/implementation/custom-properties/content-groups"
lang: "en"
date_generated: "2026-12-02T14:38:32.300Z"
source_hash: "f455c361fc23e7c51d726f99fbb61e3ffedd4d503a093b175bb405b4baa3dbaa"
content_type: "implementation"
owner: "engineering"
llm_priority: "critical"
source_file: "implementation/custom-properties/content-groups.mdx"
publisher: "Sealmetrics"
---

# Dynamic Content Grouping

Canonical page: https://docs.sealmetrics.com/implementation/custom-properties/content-groups

Content grouping lets you categorize pages into logical groups for easier analysis. This page covers how to set the group dynamically with JavaScript, which is useful for SPAs and sites where the group depends on page content rather than URL structure.

## Two Approaches

### 1. URL Parameter (Recommended)

Set the group directly in the tracker script URL:

```html
<script src="https://t.sealmetrics.com/t.js?id=YOUR_ACCOUNT_ID&group=blog" defer></script>
```

**Best for:** Static sites, CMS templates, server-rendered pages

[See full Content Grouping guide →](/implementation/content-site-structure/content-grouping)

### 2. JavaScript API (This Page)

Turn off the automatic pageview with `?auto=0` and send the pageview yourself, with its group:

```html
<script src="https://t.sealmetrics.com/t.js?id=YOUR_ACCOUNT_ID&auto=0" defer></script>
```

```javascript
sealmetrics({ group: 'products' });
```

**Best for:** SPAs, dynamic content, logic that depends on page state

**Caution:**
`sealmetrics({ group })` always sends a pageview. It does not add a group to the automatic pageview. Without `?auto=0` you get two pageviews for the same page: one with no group and one with yours. In an SPA, add `&spa=0` as well, so route changes don't fire automatic pageviews either (see [SPA Support](/implementation/tracker/spa-support#per-route-grouping-advanced)).

The tracker loads with `defer`, so `sealmetrics` may not exist yet when your code runs. Call it after the `load` event, or add the [pre-load stub](/implementation/tracker/api-reference#pre-load-queue-stub) before the script tag.

## Dynamic Content Grouping

All the examples in this section assume the tracker is loaded with `?auto=0` (plus `&spa=0` in an SPA), as shown above.

### Basic Implementation

Determine the group based on the current URL path:

```javascript
function getContentGroup() {
  const path = window.location.pathname;

  if (path.startsWith('/products/')) return 'products';
  if (path.startsWith('/blog/')) return 'blog';
  if (path.startsWith('/help/')) return 'support';
  if (path === '/') return 'homepage';
  return 'other';
}

sealmetrics({ group: getContentGroup() });
```

### From Data Layer

Read from an existing data layer (e.g., Google Tag Manager):

```javascript
// If your site sets:
// dataLayer.push({ pageType: 'product', category: 'Electronics' });

const pageType = dataLayer.find(d => d.pageType)?.pageType || 'other';
sealmetrics({ group: pageType });
```

### From Page Elements

Read from HTML data attributes:

```javascript
const group = document.body.dataset.pageType || 'other';
sealmetrics({ group: group });
```

## Platform-Specific Examples

### WordPress

Use PHP to set the group server-side (recommended approach):

```php
<?php
function get_content_group() {
    if (is_front_page()) return 'homepage';
    if (is_singular('post')) return 'blog';
    if (is_singular('product')) return 'product';
    if (is_category()) return 'category';
    if (is_search()) return 'search';
    if (is_cart()) return 'cart';
    if (is_checkout()) return 'checkout';
    return 'other';
}
?>

<script src="https://t.sealmetrics.com/t.js?id=YOUR_ACCOUNT_ID&group=<?= get_content_group() ?>" defer></script>
```

### Shopify

Use Liquid template logic:

```liquid
{% assign group = 'other' %}
{% if template == 'index' %}{% assign group = 'homepage' %}
{% elsif template contains 'product' %}{% assign group = 'product' %}
{% elsif template contains 'collection' %}{% assign group = 'collection' %}
{% elsif template == 'cart' %}{% assign group = 'cart' %}
{% elsif template contains 'page' %}{% assign group = 'page' %}
{% endif %}

<script src="https://t.sealmetrics.com/t.js?id=YOUR_ACCOUNT_ID&group={{ group }}" defer></script>
```

### React / Next.js (SPA)

For SPAs, load the tracker with `?auto=0&spa=0` and send the pageview, with its group, on each route change:

```html
<script src="https://t.sealmetrics.com/t.js?id=YOUR_ACCOUNT_ID&auto=0&spa=0" defer></script>
```

```jsx
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

function getContentGroup(pathname) {
  if (pathname === '/') return 'homepage';
  if (pathname.startsWith('/products')) return 'products';
  if (pathname.startsWith('/blog')) return 'blog';
  if (pathname.startsWith('/docs')) return 'docs';
  return 'other';
}

export default function ContentGroupTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof sealmetrics !== 'undefined') {
      sealmetrics({ group: getContentGroup(pathname) });
    }
  }, [pathname]);

  return null;
}
```

**Info:**

## Common Group Structures

### E-commerce

```javascript
const contentGroups = {
  '/': 'homepage',
  '/products': 'product-listing',
  '/products/[id]': 'product-detail',
  '/cart': 'cart',
  '/checkout': 'checkout',
  '/order-confirmation': 'confirmation',
  '/account': 'account',
  '/blog': 'blog'
};
```

### SaaS Marketing Site

```javascript
const contentGroups = {
  '/': 'homepage',
  '/features': 'features',
  '/pricing': 'pricing',
  '/customers': 'social-proof',
  '/blog': 'blog',
  '/docs': 'docs',
  '/login': 'login',
  '/signup': 'signup'
};
```

### Media / Publishing

```javascript
const contentGroups = {
  '/': 'homepage',
  '/[year]/[month]/[slug]': 'article',
  '/category/[name]': 'category',
  '/author/[name]': 'author',
  '/search': 'search',
  '/subscribe': 'subscription',
  '/video': 'video'
};
```

## Best Practices

### Keep Groups Manageable

```javascript
// Good: 5-10 main groups
'products', 'blog', 'support', 'account', 'other'

// Bad: Too granular
'product-electronics-headphones-sony-wh1000xm5'
```

### Use Consistent Naming

```javascript
// Good: lowercase, consistent format
'products', 'blog-posts', 'support'

// Bad: inconsistent casing and format
'Products', 'blog', 'SUPPORT'
```

### Handle Edge Cases

```javascript
function getContentGroup() {
  const path = window.location.pathname;

  if (path === '/') return 'homepage';
  if (path.startsWith('/products/')) return 'products';

  // Handle 404s
  if (document.title.includes('404')) return 'error';

  // Catch-all
  return 'other';
}
```

## Troubleshooting

### Content Group Not Appearing

1. Open DevTools → Network and look for the request to `t.sealmetrics.com/event`
2. Confirm the payload includes a `g` field with your group value
3. Verify `sealmetrics` is defined before calling it
4. Confirm the hit arrived: the **Last hit** timestamp on the **Overview** report should move to "seconds ago" after your test visit

### Wrong Group Assigned

1. Check your logic handles all URL patterns
2. Verify data layer or DOM values are available when the script runs
3. Check execution timing (script must be loaded first)

### URL Parameter vs JavaScript

They don't combine. The `group` URL parameter labels the automatic pageviews. `sealmetrics({ group })` sends a separate pageview with its own group. If the automatic pageview is still on, the page is counted twice, once per group. Pick one method per page: the URL parameter, or `?auto=0` with the JavaScript call.
