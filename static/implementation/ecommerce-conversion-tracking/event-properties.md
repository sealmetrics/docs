---
title: "Understanding Event Properties in Sealmetrics"
description: "Learn how to use event properties in Sealmetrics for advanced conversion tracking, custom data collection, and detailed analytics segmentation, without sending personal data."
canonical_url: "https://docs.sealmetrics.com/implementation/ecommerce-conversion-tracking/event-properties"
lang: "en"
date_generated: "2026-12-02T14:44:30.174Z"
source_hash: "77cb09ed4b56baf694fb596784c171f013d47a251f3f5ebb00b1bf494f3d30d8"
content_type: "implementation"
owner: "engineering"
llm_priority: "critical"
source_file: "implementation/ecommerce-conversion-tracking/event-properties-guide.mdx"
publisher: "Sealmetrics"
---

# Understanding Event Properties in Sealmetrics

Canonical page: https://docs.sealmetrics.com/implementation/ecommerce-conversion-tracking/event-properties

Event properties represent one of Sealmetrics' most powerful features for businesses requiring detailed conversion tracking without sending personal data in your events. This comprehensive guide explains how to implement, optimize, and leverage event properties to transform your cookieless analytics into a sophisticated business intelligence system.

## What Are Event Properties?

Event properties in Sealmetrics are customizable key-value pairs that attach additional context and metadata to any conversion or micro-conversion event you track. Unlike traditional analytics platforms that rely on cookies to build user profiles, Sealmetrics enables rich data collection through event properties while maintaining a consentless, privacy-first approach.

These properties extend Sealmetrics' baseline tracking capabilities by allowing you to capture business-specific information at the moment of conversion. This approach proves particularly valuable for organizations operating under strict privacy regulations, as it collects contextual data about events rather than building persistent user profiles.

### Core Components of Event Properties

Every event property consists of three fundamental elements:

1. **Property Name**: A descriptive identifier for the data point (e.g., 'product-category', 'plan-type', 'lead-source')
2. **Property Value**: The actual data associated with the property name (e.g., 'electronics', 'premium', 'organic-search')
3. **Event Context**: The conversion or micro-conversion event to which the property attaches

This structure provides flexibility while maintaining data integrity across your analytics implementation.

## How Properties Work in Sealmetrics

When you track a conversion event using Sealmetrics, the platform captures baseline information including the event type (conversion or micro-conversion), the event label (your conversion's name), and associated page view information. Event properties enhance this foundation by adding custom dimensions specific to your business needs.

### Standard Event Tracking Structure

First, add the tracker to your page:

```html
<script src="https://t.sealmetrics.com/t.js?id=YOUR_ACCOUNT_ID" defer></script>
```

Then track a basic conversion:

```javascript
sealmetrics.conv('purchase', 99.99);
```

### Enhanced Tracking with Properties

Add custom properties to capture detailed conversion data:

```javascript
// Conversion tracking with detailed properties
sealmetrics.conv('purchase', 95.99, {
  product_id: '12345',
  product_category: 'electronics',
  currency: 'EUR',
  payment_method: 'credit_card',
  shipping_country: 'Germany',
  discount_code: 'SPRING2024',
  customer_type: 'returning',
  color: 'red',
  size: 'XL'
});
```

The properties object accepts any number of key-value pairs, with both keys and values stored as strings. Sealmetrics processes these properties alongside the core event data, making them available for analysis through API access or BigQuery integration.

## Benefits of Using Event Properties

### 1. Richer Analytics Without Privacy Compromise

Event properties let Sealmetrics collect detailed conversion context without collecting anything that identifies a person — never emails, order IDs or anything identifying a person. Unlike cookie-based systems that track users across sessions, Sealmetrics captures rich context at the moment of conversion without building persistent user profiles.

For organizations concerned about privacy regulations, this approach provides the analytics depth of traditional platforms while avoiding consent requirements. Because measurement doesn't depend on the banner, the conversions of visitors who reject or ignore it are counted too.

### 2. Advanced Segmentation Capabilities

Properties enable sophisticated data segmentation that rivals cookie-based analytics platforms. By attaching relevant metadata to each conversion, you can analyze performance across multiple dimensions:

- Product categories and SKUs
- Customer segments and types
- Geographic regions and markets
- Marketing campaigns and channels
- Pricing tiers and discount applications
- User journey stages and touchpoints

This segmentation capability transforms Sealmetrics from a simple conversion counter into a comprehensive business intelligence tool.

### 3. Marketing Attribution Enhancement

Event properties prove particularly powerful for marketing attribution. By adding campaign, source, and medium information to conversion events, you can understand which marketing efforts drive results without relying on third-party cookies.

```javascript
sealmetrics.conv('trial_started', 0, {
  utm_source: 'google',
  utm_medium: 'cpc',
  utm_campaign: 'q4-promotion',
  ad_group: 'cookieless-analytics',
  landing_page: '/features/gdpr-compliance'
});
```

This approach maintains full attribution visibility even as browsers increasingly restrict third-party tracking mechanisms.

### 4. Business-Specific Custom Metrics

Every business has unique data requirements. Event properties allow Sealmetrics to adapt to your specific needs without requiring platform modifications. Whether you're tracking SaaS subscriptions, e-commerce transactions, lead generation, or B2B conversions, properties enable customization that fits your business model.

## Implementation Examples

### E-commerce Purchase Tracking

For online retailers, use the `items` property to send detailed per-product data alongside transaction-level properties:

```javascript
sealmetrics.conv('purchase', 249.97, {
  currency: 'EUR',
  payment_method: 'credit_card',
  shipping_country: 'Germany',
  shipping_method: 'express',
  discount_code: 'WELCOME10',
  customer_type: 'new',
  items: [
    { product_name: 'Wireless Headphones', product_id: 'WH-100', price: 79.99, quantity: 2, category: 'electronics', brand: 'AudioTech' },
    { product_name: 'USB-C Cable', product_id: 'USB-C-3M', price: 89.99, quantity: 1, category: 'accessories' }
  ]
});
```

The `items` array is a native JavaScript array of objects inside the properties parameter. Each object can contain any key-value fields you need (`product_name`, `price`, `quantity`, `category`, `brand`, `variant`, `sku`, etc.). Do not pass `items` as a string or outside the properties object.

This implementation enables analysis of:
- Revenue by product category
- Discount code effectiveness
- Shipping method preferences by region
- Average order value by customer type
- Payment method adoption rates
- Per-product performance and sales volume

To analyze your product items, go to **Properties > Conv. Items** in the dashboard. You'll see each product field (name, category, brand, etc.) broken down by traffic source, medium, and campaign.

### SaaS Subscription Tracking

Software-as-a-Service companies benefit from tracking subscription details and upgrade patterns:

```javascript
sealmetrics.conv('subscription_purchased', 49.00, {
  plan_type: 'premium',
  subscription_term: 'annual',
  billing_cycle: 'yearly',
  discount_applied: 'SPRING25',
  previous_plan: 'basic',
  account_size: 'team',
  user_count: '5',
  upgrade: 'true',
  trial_used: 'true',
  trial_duration: '14',
  signup_source: 'product-hunt'
});
```

This data structure supports analysis of:
- Plan conversion rates
- Upgrade patterns from trial to paid
- Discount impact on conversions
- Team size distribution
- Acquisition channel effectiveness

### Lead Generation Tracking

B2B companies capturing leads can track qualification criteria and lead quality indicators:

```javascript
sealmetrics.conv('lead', 0, {
  lead_source: 'blog-post',
  content_title: 'cookieless-analytics-guide',
  interested_in: 'analytics-solution',
  company_size: '50-100',
  industry: 'healthcare',
  job_title: 'marketing-director',
  country: 'Netherlands',
  form_location: 'blog-sidebar',
  returning_visitor: 'false'
});
```

Properties enable lead scoring and qualification based on:
- Company characteristics (size, industry, location)
- Engagement depth (time, pages viewed)
- Content interest areas
- Lead source and channel

### Event Tracking for Downloads and Content

Content marketing teams can track digital asset performance:

```javascript
sealmetrics.micro('whitepaper_downloaded', {
  document_title: 'gdpr-compliance-guide-2025',
  document_category: 'compliance',
  file_format: 'pdf',
  file_size: '2.4mb',
  page_number: '32',
  download_source: 'resource-center',
  visitor_type: 'anonymous',
  industry_tag: 'fintech',
  content_gate: 'true'
});
```

## How to Add Properties in Sealmetrics

### Step 1: Plan Your Property Schema

Before implementation, document the properties you need for each conversion type. Consider:

- What business questions you need to answer
- Which data points enable those answers
- Naming conventions for consistency
- Expected value formats and types

Create a properties schema document that lists each conversion type and its associated properties.

### Step 2: Navigate to Conversion Setup

Access your Sealmetrics dashboard and navigate to the conversion setup screen. Select the conversion event you want to enhance with properties.

### Step 3: Enable Properties

In the conversion configuration:

1. Locate the "Add properties to your event" option
2. Select "Yes" to enable property tracking
3. Review the generated tracking code template

### Step 4: Define Custom Properties

Modify the tracking code to include your specific property names and values:

```javascript
sealmetrics.conv('your_conversion_name', 0, {
  property_name_1: 'value-1',
  property_name_2: 'value-2'
  // Add all relevant properties
});
```

### Step 5: Implement Tracking Code

Add the complete tracking code to your website at the appropriate trigger point:

- For purchase completions: Thank you page or order confirmation
- For form submissions: Form success callback
- For downloads: Download click handler
- For sign-ups: Registration completion

### Step 6: Test Implementation

Before deploying to production:

1. Trigger test conversions
2. Verify properties appear in API responses
3. Confirm data types and formats are correct
4. Check that all expected properties capture values

## Best Practices for Event Properties

### 1. Establish Consistent Naming Conventions

Use clear, descriptive naming patterns that your entire team understands:

- **Use snake_case**: `product_category` instead of `productCategory` or `product-category`
- **Be specific**: `subscription_plan_type` instead of just `type`
- **Include context**: `payment_method` instead of just `method`
- **Avoid abbreviations**: `customer_lifetime_value` instead of `clv`

Consistency ensures that anyone analyzing data understands what each property represents.

### 2. Track Only Actionable Data

Every property should serve a specific analytical purpose. Avoid tracking data "just in case" as this increases complexity without adding value.

Ask for each property:
- What decision will this data inform?
- How will we segment or filter using this property?
- Does this data duplicate information available elsewhere?

If you cannot answer these questions, reconsider whether the property is necessary.

### 3. Use Descriptive Property Names

Property names should be self-explanatory without requiring documentation reference. Someone reviewing your data six months later should immediately understand what each property represents.

**Good examples:**
- `subscription-renewal-count`
- `previous-plan-name`
- `discount-percentage-applied`
- `customer-acquisition-source`

**Poor examples:**
- `count`
- `prev`
- `disc`
- `src`

### 4. Maintain Consistent Data Types

While Sealmetrics stores all property values as strings, maintain consistent formatting for numerical and boolean values:

- **Numbers**: Always format the same way (`99.99` not `$99.99` or `99.99 EUR`)
- **Booleans**: Use `'true'`/`'false'` consistently, not `'yes'`/`'no'` or `'1'`/`'0'`
- **Dates**: Use ISO 8601 format (`2024-11-20T14:30:00Z`)
- **Categories**: Use consistent casing (`'premium'` not sometimes `'Premium'`)

This consistency simplifies analysis and prevents segmentation issues.

### 5. Document Your Property Schema

Maintain internal documentation that lists:

- All conversion types in your Sealmetrics implementation
- Properties associated with each conversion type
- Expected value formats and examples
- Business purpose for each property
- Data ownership and update responsibility

This documentation proves invaluable as your team grows and your implementation evolves.

### 6. Consider Data Privacy Implications

Even with Sealmetrics' consentless approach, be mindful of what data you collect through properties:

- **Avoid personal identifiers**: Don't include names, email addresses, or personal IDs
- **Aggregate categories**: Use `company_size: '50-100'` instead of exact employee counts
- **Generalize locations**: Use country or region, not specific addresses
- **Exclude sensitive data**: Avoid health information, financial details, or other sensitive categories

Sealmetrics is designed to comply with the GDPR (self-assessed, not certified), but what you put in event properties is your responsibility: never send personal data.

### 7. Plan for Scale

Consider how your property schema will scale:

- Will new products require new properties?
- Can your naming system accommodate growth?
- Are your property names future-proof?
- Have you left room for additional dimensions?

A well-planned schema accommodates business growth without requiring complete restructuring.

## Accessing Properties Data

### Properties Report (Dashboard)

Event properties are available directly in the Sealmetrics dashboard through the **Properties** report. Navigate to your site and click **Properties** in the sidebar.

The Properties report has three modes, selectable via a button group:

| Mode | What it shows |
|------|---------------|
| **Conversions** | Properties from conversion events (e.g., `currency`, `payment_method`, `coupon`) |
| **Microconversions** | Properties from microconversion events |
| **Conv. Items** | Individual product data from the `items` array in purchase conversions |

#### Conv. Items Mode

When you select **Conv. Items**, the report displays per-product analytics from your conversion items. Each product sent in the `items` array appears as a separate entry with all its fields (e.g., `product_name`, `category`, `brand`, `price`, `sku`).

You can:
- **Browse available properties**: See all product fields you've tracked and how often each appears
- **Analyze by attribution**: Select any property (e.g., `product_name`) to see a breakdown by traffic source, medium, and campaign
- **Switch between Totals and Rates**: View raw counts or conversion rates
- **Narrow the data**: Use the date range and the global filters (country, device type, browser, operating system). The report has no filter by conversion type, UTM parameter or channel
- **Export to CSV**: Download the data for any mode

**Note:** The `quantity` field is automatically respected — a product with `quantity: 2` counts as 2 units in the report. The `quantity` field itself is not shown as a reportable property since it's used for counting.

**Tip:** When viewing properties in **Conversions** mode, the `items` key is automatically hidden from the property list since its data is better explored in **Conv. Items** mode.

### API Access

You can also query your conversion data programmatically using the Sealmetrics API. This approach suits:

- Custom dashboard development
- Integration with existing business intelligence tools
- Automated reporting workflows
- Real-time data analysis applications

The API returns complete event data including all properties, enabling you to build tailored analytics interfaces that display exactly the metrics your business needs.

### BigQuery Integration

For advanced analytics and data warehouse integration, Sealmetrics offers BigQuery connectivity. This option provides:

- **SQL-based analysis**: Query properties using familiar SQL syntax
- **Cross-platform analysis**: Join Sealmetrics data with other business data sources
- **Advanced aggregations**: Perform complex calculations across properties
- **Data visualization**: Connect to tools like Looker, Tableau, or Data Studio
- **Historical analysis**: Analyze trends across extended time periods

BigQuery integration transforms Sealmetrics into a comprehensive analytics warehouse while maintaining the privacy-first approach that makes cookieless tracking possible.

## Comparison: Event Properties vs. Cookie-Based Analytics

| Feature | Sealmetrics Event Properties | Google Analytics (Cookie-based) |
|---------|----------------------------|--------------------------------|
| **Data Collection Method** | Event-attached properties | User-scoped cookies + events |
| **Privacy Compliance** | Designed for GDPR, no consent banner (self-assessed) | Requires consent banners |
| **User Tracking** | Event-level only | Cross-session user profiles |
| **Data Loss from Consent** | Not reduced by consent (self-assessed; Germany: open question) | Visitors who reject consent are lost; varies by site |
| **Custom Dimensions** | Unlimited properties | Limited by plan (20-200) |
| **Implementation Complexity** | Simple key-value pairs | Complex data layer configuration |
| **Data Availability** | Dashboard + API + BigQuery | Dashboard + API + BigQuery export |
| **Historical Analysis** | 24 months (fixed retention) | Subject to data retention settings |
| **Cross-domain Tracking** | Manual property passing | Automatic with cookie linking |
| **Real-time Analysis** | Via API | Dashboard interface |

Sealmetrics' event properties approach trades cross-session user tracking for data capture that does not depend on consent. For businesses prioritizing data completeness and privacy compliance, this tradeoff proves highly favorable.

## Troubleshooting Common Issues

### Properties Not Appearing in API Response

**Possible causes:**
1. Properties not properly formatted in tracking code
2. Conversion event not firing correctly
3. API query not requesting property data

**Solutions:**
- Verify tracking code syntax matches documentation examples
- Use browser console to confirm conversion events fire
- Check API request includes property fields in query
- Test with a simple property first (e.g., `'test': 'value'`)

### Inconsistent Property Values

**Possible causes:**
1. Multiple developers using different naming conventions
2. Dynamic value generation producing varied formats
3. Conditional logic creating inconsistent data

**Solutions:**
- Document and enforce naming conventions
- Implement validation functions for value formatting
- Review all tracking code for consistency
- Use constants for repeated property values

### Property Data Not Available in BigQuery

**Possible causes:**
1. BigQuery integration not configured
2. Permissions not properly set
3. Data sync delay

**Solutions:**
- Confirm BigQuery integration is active with Sealmetrics team
- Verify BigQuery project permissions
- Check the integration status panel for **Last Sync** / **Next Sync**: BigQuery is a scheduled export (hourly, daily or manual), so a property sent minutes ago will not be in BigQuery until the next sync runs. An initial backfill can take several hours — see [BigQuery integration](/integrations/bigquery)
- Check BigQuery dataset for Sealmetrics tables

## Frequently Asked Questions

### How many properties can I attach to a single event?

Sealmetrics does not enforce a hard limit on property count per event. However, best practice recommends 10-20 properties per event for optimal performance and clarity. If you find yourself needing more properties, consider whether you're tracking redundant data or if some properties should be split into separate events.

### Are properties stored forever?

Property data retention follows the Sealmetrics data retention policy: conversion data (including properties) is kept for 24 months. Retention is fixed and identical for every plan — it is enforced by database TTLs and is not configurable. See [Data Location & Retention](/security-privacy/data-location).

### Can I update properties after an event is tracked?

No. Event properties are immutable once the event is tracked. This immutability ensures data integrity and accurate historical analysis. If you need to correct property data, implement the fix in your tracking code for future events.

### Do properties affect page load performance?

Property inclusion has minimal impact on page performance. Sealmetrics tracking is asynchronous and lightweight. However, avoid generating properties through expensive calculations or external API calls during page load. Generate property values in advance when possible.

### Can I use properties for funnel analysis?

Yes. Properties enable sophisticated funnel analysis by allowing segmentation at each funnel stage. Track relevant properties at each conversion step, then use API or BigQuery queries to analyze drop-off rates across different segments.

### How do properties work with micro-conversions?

Properties work identically for micro-conversions and full conversions. Use the same implementation pattern with `sealmetrics.micro('event_name', {...})`. This consistency simplifies implementation and analysis.

### Can I filter dashboard data by properties?

Yes. The **Properties** report in the dashboard lets you explore property data directly. You can select any property key and view its values broken down by traffic source/medium/campaign, for the selected date range and global filters (country, device type, browser, operating system). There is no filter by conversion type, UTM or channel in the report. For product-level data, use the **Conv. Items** mode to analyze individual items from your purchase conversions.

### Are there reserved property names I should avoid?

Sealmetrics does not reserve any property name. One name is treated specially: in a conversion, `items` is read as the list of products and feeds **Conv. Items** mode. Use it only for that. For clarity, also avoid generic names that read like event metadata (like `label`, `type` or `timestamp`).

### How do I handle multi-value properties?

For simple multi-value properties (like multiple categories), you can use a delimiter within the string value:

```javascript
{
  product_categories: 'electronics,accessories,cables'
}
```

For product-level data, use the `items` array to send structured objects:

```javascript
sealmetrics.conv('purchase', 149.99, {
  currency: 'EUR',
  items: [
    { product_name: 'Headphones', price: 79.99, quantity: 1, category: 'electronics' },
    { product_name: 'Cable', price: 9.99, quantity: 2, category: 'accessories' }
  ]
});
```

The `items` array is a native JavaScript array of objects inside the properties object. Do not pass it as a string.

### Can properties include special characters?

Property names should use lowercase letters, digits and underscores only (snake_case). Property values can include most characters, but avoid characters that require URL encoding or have special meaning in SQL queries (quotes, semicolons, etc.) to simplify analysis.

### How do properties compare to Google Analytics custom dimensions?

Sealmetrics properties are more flexible than GA custom dimensions. While GA limits custom dimensions by plan (typically 20-200), Sealmetrics allows unlimited properties per event. Additionally, Sealmetrics properties attach to individual events, while GA custom dimensions typically scope to users or sessions, making Sealmetrics more flexible for event-level analysis.

### Do I need developer resources to implement properties?

Basic property implementation requires minimal technical knowledge - if you can implement standard Sealmetrics tracking, you can add properties. However, dynamic property generation, validation, and advanced patterns may require developer assistance. Start simple and increase complexity as needed.

## Next Steps

Now that you understand event properties in Sealmetrics, consider these next actions:

1. **Audit Current Tracking**: Review existing conversions and identify where properties would add analytical value
2. **Design Property Schema**: Document properties needed for each conversion type
3. **Implement Test Properties**: Start with 1-2 conversions and basic properties
4. **Verify Data Collection**: Use API to confirm properties capture correctly
5. **Expand Implementation**: Gradually add properties to remaining conversions
6. **Request Advanced Access**: Contact Sealmetrics for API documentation or BigQuery integration
7. **Build Custom Dashboards**: Leverage properties data for business-specific analytics

Event properties transform Sealmetrics from simple conversion tracking into a comprehensive business intelligence platform. By capturing rich contextual data at the moment of conversion, you gain analytical depth comparable to cookie-based platforms without sending personal data and without depending on consent.

The consentless approach combined with flexible property schemas positions Sealmetrics as the analytics solution for privacy-conscious organizations that refuse to compromise on data quality and analytical capabilities.
