---
title: "GTM Container Template"
description: "Ready-to-import Google Tag Manager container template with pre-configured Sealmetrics tags, triggers, and variables for pageviews and conversions."
canonical_url: "https://docs.sealmetrics.com/integrations/tag-management/gtm-template"
lang: "en"
date_generated: "2026-12-02T14:38:32.300Z"
source_hash: "fcce5b18392e0d40ba5c6856ffdfbe6594bb1f47e389ceda7eb33940a506ed6d"
content_type: "implementation"
owner: "engineering"
llm_priority: "critical"
source_file: "integrations/tag-management/gtm-template.mdx"
publisher: "Sealmetrics"
---

# GTM Container Template

Canonical page: https://docs.sealmetrics.com/integrations/tag-management/gtm-template

Ready-to-import GTM container template with pre-configured tags for Sealmetrics tracking.

**Tip:**
This template includes all the tags, triggers, and variables you need. Just import, configure your Account ID, and publish.

## Installation

1. Download `sealmetrics-gtm-template.json`
2. Go to **Google Tag Manager > Admin > Import Container**
3. Upload the JSON file
4. Choose **"Merge"** and select **"Rename conflicting tags"**
5. Go to **Variables** and update `SealMetrics Account ID` with your Account ID

## Included Tags

### 1. Sealmetrics - Base Tracker

- **Trigger**: All Pages
- **Purpose**: Loads the Sealmetrics tracker on every page

This tag loads on every page and initializes the tracker with your Account ID.

**Note:**
The container ships with the **All Pages** trigger. The [Google Tag Manager guide](/integrations/google-tag-manager) recommends **Initialization - All Pages**, which fires earlier, before other tags. To switch, open the **Sealmetrics - Base Tracker** tag, remove the **All Pages** trigger under **Triggering**, add **Initialization - All Pages**, save and publish.

### 2. Sealmetrics - Conversion

- **Trigger**: Custom Event `sealmetrics_conversion`
- **Purpose**: Track conversions with monetary value

**Usage:**
```javascript
dataLayer.push({
  event: 'sealmetrics_conversion',
  conversionType: 'purchase',
  conversionValue: 99.99,
  conversionProperties: {
    currency: 'EUR',
    payment_method: 'credit_card'
  }
});
```

### 3. Sealmetrics - Microconversion

- **Trigger**: Custom Event `sealmetrics_micro`
- **Purpose**: Track engagement events (microconversions)

**Usage:**
```javascript
dataLayer.push({
  event: 'sealmetrics_micro',
  microEventType: 'add_to_cart',
  microEventProperties: {
    product_id: '123',
    product_name: 'Product Name'
  }
});
```

### 4. Sealmetrics - E-commerce Purchase

- **Trigger**: Custom Event `purchase`
- **Purpose**: Track purchases from an e-commerce dataLayer
- **Reads**: the Universal Analytics Enhanced Ecommerce format only (`ecommerce.purchase.actionField` and `ecommerce.purchase.products`)

This tag converts a UA Enhanced Ecommerce `purchase` push to a Sealmetrics `purchase` conversion. It does not read the GA4 format: see [GA4 purchase events](#ga4-purchase-events).

## Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `SealMetrics Account ID` | Your account ID | `YOUR_ACCOUNT_ID_HERE` |
| `SealMetrics Pixel URL` | Pixel endpoint | `https://t.sealmetrics.com` |
| `Conversion Type` | Type of conversion | `conversion` |
| `Conversion Value` | Monetary value | `0` |
| `Conversion Properties` | Additional data | `{}` |
| `Micro Event Type` | Event name | `event` |
| `Micro Event Properties` | Additional data | `{}` |
| `Ecommerce Data` | E-commerce object | (from dataLayer) |

## E-commerce DataLayer Format

The purchase tag reads this format (Universal Analytics Enhanced Ecommerce). Revenue comes from `actionField.revenue`; currency from `actionField.currency` (default `EUR` if missing):

```javascript
dataLayer.push({
  event: 'purchase',
  ecommerce: {
    purchase: {
      actionField: {
        revenue: '129.99',
        currency: 'EUR',
        coupon: 'DISCOUNT10'
      },
      products: [
        {
          id: '123',
          name: 'Product Name',
          price: '129.99',
          quantity: 1,
          category: 'Category',
          brand: 'Brand'
        }
      ]
    }
  }
});
```

## Common Event Examples

### Track a Lead

```javascript
dataLayer.push({
  event: 'sealmetrics_conversion',
  conversionType: 'lead',
  conversionValue: 0,
  conversionProperties: {
    source: 'contact_form',
    campaign: 'spring_sale'
  }
});
```

### Track Newsletter Signup

```javascript
dataLayer.push({
  event: 'sealmetrics_micro',
  microEventType: 'newsletter_signup',
  microEventProperties: {
    form_location: 'footer',
    list_id: 'main_newsletter'
  }
});
```

### Track Add to Cart

```javascript
dataLayer.push({
  event: 'sealmetrics_micro',
  microEventType: 'add_to_cart',
  microEventProperties: {
    product_id: '123',
    product_name: 'Awesome Product',
    price: '49.99',
    quantity: '1'
  }
});
```

### Track Form Submission

```javascript
dataLayer.push({
  event: 'sealmetrics_micro',
  microEventType: 'form_submit',
  microEventProperties: {
    form_name: 'quote_request',
    form_id: 'quote-form'
  }
});
```

## GA4 purchase events

The purchase tag does **not** read the GA4 e-commerce format. A GA4 `purchase` push like the one below has no `actionField`, so the tag still fires but records the purchase with revenue `0` and no items:

```javascript
// GA4 format: NOT read by the template's purchase tag (revenue would be 0)
dataLayer.push({
  event: 'purchase',
  ecommerce: {
    transaction_id: 'T_12345',
    value: 99.99,
    currency: 'EUR',
    items: [{
      item_id: 'SKU_12345',
      item_name: 'Product Name',
      price: 99.99,
      quantity: 1
    }]
  }
});
```

If your site pushes GA4 events, either push the UA format shown in [E-commerce DataLayer Format](#e-commerce-datalayer-format) as well, or send the purchase through the **Sealmetrics - Conversion** tag:

```javascript
dataLayer.push({
  event: 'sealmetrics_conversion',
  conversionType: 'purchase',
  conversionValue: 99.99,
  conversionProperties: {
    currency: 'EUR'
  }
});
```

If you send purchases through the Conversion tag, pause the **Sealmetrics - E-commerce Purchase** tag. Otherwise each GA4 `purchase` push also records a second purchase with revenue `0`.

## Privacy

Sealmetrics does not use cookies, stores nothing on the device and stores no data that identifies anyone; reports are aggregated. On that basis no consent banner is needed for Sealmetrics' own analytics — our self-assessment; in Germany it is an open question (see [Germany](/compliance/germany-ttdsg-self-assessment)).

## Troubleshooting

### Tags not firing

1. Check GTM Preview mode
2. Verify the trigger conditions are met
3. Ensure dataLayer events use the correct event names

### Purchases not tracking

1. Verify your e-commerce dataLayer uses the UA Enhanced Ecommerce format (`ecommerce.purchase.actionField`). A GA4 push records revenue `0`
2. Check the `purchase` event fires on the confirmation page
3. Review variables in GTM Preview mode

### Missing data

1. Check that all required properties are being passed
2. Verify variable mappings in the tag configuration

## Related documentation

- [Google Tag Manager Template](/integrations/google-tag-manager) — the no-code template guide with the recommended Initialization trigger.
- [Advanced GTM Integration](/integrations/google-tag-manager-advanced) — the `?auto=0` manual mode and buffer stub for dynamic values on the first pageview.
- [Installation](/implementation/tracker/installation) — how the underlying Sealmetrics tracker loads outside of GTM.
- [Understanding Event Properties in Sealmetrics](/implementation/custom-properties/event-properties) — the event and property model behind the conversion and microconversion tags.
- [Integrations Overview](/integrations) — browse every platform Sealmetrics supports.
