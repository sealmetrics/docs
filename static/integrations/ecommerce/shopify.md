---
title: "Shopify"
description: "Connect Sealmetrics to Shopify with the public app from the Shopify App Store or a custom app. Both track with a Shopify Web Pixel set up on install, and confirm purchases server-side by webhook."
canonical_url: "https://docs.sealmetrics.com/integrations/ecommerce/shopify"
lang: "en"
date_generated: "2026-12-02T14:38:32.300Z"
source_hash: "cdbfbab05f480e702cbe3b494ec7fa9d17043cb0eb170ccfdd7dd43393d041e2"
content_type: "implementation"
owner: "engineering"
llm_priority: "critical"
source_file: "integrations/ecommerce/shopify.mdx"
publisher: "Sealmetrics"
---

# Shopify

Canonical page: https://docs.sealmetrics.com/integrations/ecommerce/shopify

Privacy-first, cookieless analytics for Shopify stores. Sealmetrics tracks the e-commerce funnel in the browser with a Shopify Web Pixel and confirms purchases server-side through a Shopify webhook.

## How it works

There are two ways to install Sealmetrics on a store:

| | Public app | Custom app |
|---|---|---|
| **Installed** | From the Shopify App Store | With an install link we send you (one app made for your store) |
| **Browser tracking** | A **Shopify Web Pixel**, created automatically on install | Same |
| **Setup after install** | None | None |
| **Billing** | Shopify Managed Pricing (starts on the free tier) | Sealmetrics (Stripe) |

Both share the rest:

- **The app** handles the connection (OAuth), creates the Web Pixel with your Account ID already set, and registers the `orders/create` conversion webhook.
- **Purchases** are recorded from that webhook, server-side, with revenue, currency and line items.

No shopper-facing UI is rendered, and there is no theme edit, app embed or field to fill in.

## Requirements

- A Shopify store.
- **Public app:** nothing else. Installing the app creates a Sealmetrics account for the store.
- **Custom app:** a Sealmetrics account and the install link we send you.

## Connect your store

### Public app: from the Shopify App Store

1. Find **Sealmetrics** in the Shopify App Store and install it.
2. Approve the app in Shopify.

On install, Sealmetrics creates a new account and organization for the store, on the free tier, registers the conversion webhook and creates the Web Pixel. You receive a welcome email at the store's email address with a link to sign in to the dashboard. Data starts to appear within a few minutes.

Each store gets its own organization. The public app never attaches a store to an existing Sealmetrics organization. If the store's email already belongs to a Sealmetrics user, nothing is created and you are asked to contact support.

In the dashboard, **Settings → Integrations → Shopify** shows the store as **Connected**, with the store domain and the connection date. There is no Connect button in the dashboard: stores are installed from Shopify.

### Custom app: from the install link

We send you a Shopify install link for your store (links expire after 7 days; ask for a new one if yours has). Open it, approve the app in Shopify, and you are done: the conversion webhook and the Web Pixel are set up during the install. The store then appears as **Connected** in **Settings → Integrations → Shopify**.

### Disconnecting

How you disconnect depends on how the store was installed:

- **Public-app stores (billed through Shopify):** to disconnect and stop billing, uninstall Sealmetrics from your **Shopify Admin → Settings → Apps**. The dashboard does not expose a Disconnect button for these stores, to keep the Shopify subscription and your Sealmetrics account in sync.
- **Custom-app stores (billed through Sealmetrics):** a **Disconnect** button is available in the dashboard. Disconnecting disables Shopify conversion tracking; you can reconnect later.

## The Web Pixel (custom app)

The browser side runs as a **Shopify Web Pixel**, Shopify's own sandbox for analytics code. It is created during the install, on both the public app and custom apps, with your Account ID already set, so there is no theme edit and no field to fill in.

You can see it in **Shopify Admin → Settings → Customer events**, listed under app pixels.

The Web Pixel listens to Shopify's standard customer events instead of reading the theme, so it keeps working on customized themes and inside Shopify's checkout. It does not send page views for checkout, thank-you or order-status pages.

**Note:**
Some custom-app stores connected before October 2026 load an older Sealmetrics loader (`shopify-loader.js`) through a Shopify ScriptTag instead of the Web Pixel. Their events are the ones described as **Legacy loader** below.

## E-commerce events

Sealmetrics tracks the following events automatically once the browser tracking is active and the conversion webhook is registered.

| Event | Type | Web Pixel | Legacy loader (ScriptTag stores) | Properties |
|-------|------|------------------------|------------------------|------------|
| `pageview` | Auto | Shopify `page_viewed` (not on checkout pages) | Tracker (`t.js`) | Standard pageview |
| `view_product` | Microconversion | Shopify `product_viewed` | Loader, on `/products/{handle}` pages | product_id, product_name, sku, price, currency |
| `add_to_cart` | Microconversion | Shopify `product_added_to_cart` | Loader, intercepts `/cart/add` | product_id, product_name, sku, price, quantity, currency |
| `initiate_checkout` | Microconversion | Shopify `checkout_started` | Loader, checkout submit/click and `/checkout` requests | cart_url (legacy loader only) |
| `purchase` | Conversion | Shopify `orders/create` webhook (server-side) | Same | revenue, currency, items array |

### `view_product`

- **Legacy loader:** fired on product pages (`/products/{handle}`). The loader reads product data from JSON-LD (`@type: "Product"`) and falls back to `ShopifyAnalytics.meta` for the product ID. It also re-fires on SPA navigation between products.
- **Web Pixel:** fired on Shopify's `product_viewed` event, with the data of the variant being viewed.

### `add_to_cart`

- **Legacy loader:** the loader intercepts `fetch` and `XHR` calls to `/cart/add` and emits one `add_to_cart` per line item, with the price normalized from cents to a decimal value.
- **Web Pixel:** fired on Shopify's `product_added_to_cart` event, with the added line's variant and quantity.

### `initiate_checkout`

- **Legacy loader:** fired (once per checkout attempt) when the shopper submits the cart form, clicks a checkout link/button, a Shopify dynamic checkout (Buy Now) button, or when a `/checkout` request is detected. A dedup flag prevents duplicate events; it resets on SPA navigation.
- **Web Pixel:** fired on Shopify's `checkout_started` event. It carries no `cart_url`, because inside checkout the URL contains the checkout token.

### `purchase`

Purchases are confirmed **server-side**, not from the browser. When an order is placed, Shopify sends an `orders/create` webhook to Sealmetrics, which records the conversion with its revenue, currency, and line items. To make this reliable, the app requests the `read_orders` scope and registers the `orders/create` webhook on install.

To attribute the order to the visit (channel, campaign, landing page), Sealmetrics needs to know which visit it came from:

- **Legacy loader:** the loader writes Sealmetrics session attributes to the cart, and the order carries them.
- **Web Pixel:** a Web Pixel cannot write cart attributes. Instead, the `initiate_checkout` event links the checkout to the visit, and the order is matched to that link when it arrives. The link only counts for the account of the store that sends the order, and expires after 24 hours.

**Note:**

## Billing

Billing depends on how the store installed Sealmetrics:

- **Public-app stores** are billed through **Shopify Managed Pricing**. A new install starts on the free tier (1M events in total, not per month). To go beyond it, approve a paid plan in Shopify Admin. After approving a plan in Shopify Admin, the dashboard shows a Shopify billing card to manage the plan. To stop billing, uninstall the app from Shopify Admin.
- **Custom-app stores** are billed on **Sealmetrics** directly. The Shopify page shows a note pointing to **Settings → Billing**, where the plan is managed.

Plans and prices are presented through Shopify's Managed Pricing flow in Shopify Admin. Check the current options there rather than relying on a fixed figure.

## Privacy and compliance

- No cookies are used; tracking is cookieless by design. The Web Pixel does not use browser storage either.
- Order IDs are not stored externally.
- The app subscribes to Shopify's mandatory GDPR/compliance webhooks:
  - `customers/data_request`
  - `customers/redact`
  - `shop/redact`

## Troubleshooting

### Tracker not loading

1. Open **Shopify Admin → Settings → Customer events** and confirm the Sealmetrics pixel is listed under app pixels and connected.
2. Web Pixels run in a sandbox, so they do not appear in the page's console. Use Shopify's **Pixel Helper** to see the events it sends.
3. If the pixel is missing, contact **support@sealmetrics.com**.

### Purchases not tracking

1. Confirm the store shows **Connected** in **Settings → Integrations → Shopify** (this means the conversion webhook is registered).
2. Place a test order and verify it appears as a conversion.
3. **Public app:** if the store is not connected, reinstall the app from Shopify; the install registers the `orders/create` webhook again. **Custom app:** contact **support@sealmetrics.com**.

### Orders or revenue don't match Shopify

This is the most common Shopify support question, and the usual advice does not apply here.

**Important:**
On Shopify, `purchase` conversions come from the **`orders/create` webhook**, server-side. They do not depend on the tracker firing on a thank-you page. So a common cause of reconciliation issues elsewhere — [the conversion call not running on the thank-you page](/troubleshooting/erp-crm-database-discrepancy) — **cannot be the explanation for purchases on a Shopify store**. Auditing the checkout for pixel problems will not find anything.

Work through these instead:

1. **Confirm the webhook is live.** The store must show **Connected** in **Settings → Integrations → Shopify**. If it is not, reinstall the app from Shopify (public app) or contact support (custom app) so `orders/create` is registered again. Orders placed while the webhook was not registered are not backfilled.
2. **Check what your Shopify number actually includes.** Shopify's own reports can cover orders from channels and states that may not be part of what you are comparing: point of sale, draft orders created in the admin, marketplace or social channels, and orders that were cancelled, refunded, or never paid. Compare like with like before concluding anything is missing.
3. **Compare the same window in the same timezone.** Sealmetrics rolls the day in the account timezone (**Settings → Account**); Shopify rolls it in the store timezone. If they differ, totals shift around the day boundary.
4. **Check the currency.** If your store sells in several currencies, confirm which one the figure you are comparing is expressed in.
5. **Place a test order and follow it.** Put a real order through the same flow your customers use, note the exact time and amount, and check whether it appears in Sealmetrics. This separates "the integration is not receiving orders" from "the two numbers count different things" faster than anything else.

If a test order does not show up, contact **support@sealmetrics.com** with its date, time, and amount, and we will trace the webhook delivery.

### Microconversions missing

1. `view_product` only fires on product pages — confirm you are testing a product page.
2. **Legacy loader:** `add_to_cart` relies on standard `/cart/add` requests; heavily customized themes that bypass the standard cart endpoints may not be detected. The Web Pixel does not have this limit, because it listens to Shopify's own events.
3. **Legacy loader:** verify no JavaScript errors in the browser console interrupt the loader.

## Related documentation

- [Installation](/implementation/tracker/installation) — how the Sealmetrics tracker (`t.js`) works on other platforms.
- [E-commerce Conversion Tracking](/implementation/ecommerce-conversion-tracking) — the funnel-event model behind the microconversions and purchase webhook.
- [WooCommerce](/integrations/ecommerce/woocommerce) — the equivalent integration for WordPress + WooCommerce stores.
- [BigCommerce](/integrations/ecommerce/bigcommerce) — another hosted-store platform integration.
- [Integrations Overview](/integrations) — browse every platform Sealmetrics supports.
