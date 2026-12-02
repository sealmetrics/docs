---
title: "Tracker Overview"
description: "Sealmetrics' ~1.1 KB gzipped JavaScript tracker: one-line install, no cookies or localStorage, automatic SPA detection, and the global variables it exposes."
canonical_url: "https://docs.sealmetrics.com/implementation/tracker"
lang: "en"
date_generated: "2026-12-02T14:38:32.300Z"
source_hash: "c1e3810658cbb762a8bdb0508c484603f67bb8aa813dafc8dad5d9640b76e83b"
content_type: "implementation"
owner: "engineering"
llm_priority: "critical"
source_file: "implementation/tracker/index.mdx"
publisher: "Sealmetrics"
---

# Tracker Overview

Canonical page: https://docs.sealmetrics.com/implementation/tracker

Ultra-lightweight JavaScript tracker for collecting analytics data.

| Specification | Value |
|---------------|-------|
| Size (minified) | ~1.96 KB |
| Size (gzipped) | **~1.1 KB** |
| Dependencies | None (vanilla JavaScript) |
| Cookies | None |
| localStorage | None |
| sessionStorage | None |
| Browser support | Chrome 60+, Firefox 55+, Safari 11.1+, Edge 79+ |
| Accounts per page | One |

## Size Comparison

For how the tracker's size and load cost compare with other analytics tools, with sources and methodology, see [Compare](/compare) and the [Tracker Performance Report](/guides/tracker-performance-report).

## Quick Start

Add one line to your HTML:

```html
<script src="https://t.sealmetrics.com/t.js?id=YOUR_ACCOUNT_ID" defer></script>
```

This script:
1. Loads asynchronously (does not block page rendering)
2. Tracks the initial pageview automatically
3. Detects SPA navigation automatically (React, Vue, Angular, Next.js)

## API

| Function | Purpose | Example |
|----------|---------|---------|
| `sealmetrics()` | Manual pageview | `sealmetrics()` |
| `sealmetrics({ group })` | Pageview with content grouping | `sealmetrics({ group: 'blog' })` |
| `sealmetrics.conv(type, amount)` | Conversion | `sealmetrics.conv('purchase', 99.99)` |
| `sealmetrics.conv(type, amount, props)` | Conversion with properties | `sealmetrics.conv('purchase', 99.99, { currency: 'EUR' })` |
| `sealmetrics.micro(type)` | Microconversion | `sealmetrics.micro('add_to_cart')` |
| `sealmetrics.micro(type, props)` | Microconversion with properties | `sealmetrics.micro('add_to_cart', { product_id: 'SKU-123' })` |

## Global Variables

The tracker always sets `sealmetrics`. It also sets `sm` and `_sm` as aliases, but only when those names are free: if another script (for example the v1 tracker) already owns `window.sm`, the tracker leaves it alone.

| Variable | Set when | Recommendation |
|----------|----------|----------------|
| `sealmetrics` | Always | Use this one |
| `sm` | Only if `window.sm` is not already defined | Avoid in new code |
| `_sm` | Only if `window._sm` is not already defined | Avoid in new code |

```javascript
sealmetrics.conv('purchase', 99.99);
```

## Privacy

The tracker does not collect or store:
- Cookies
- IP addresses (checked in flight against a public list of automated-traffic IPs and your IP exclusions, then discarded — never stored)
- Personal identifiable information
- Form inputs
- User credentials
- localStorage or sessionStorage data

Session identification is cookieless: the tracker computes, in the browser, a hash of standard device characteristics (no canvas fingerprinting) that is never written to the device and is re-keyed on the server with a daily salt, so nothing stored can link a device across days. See [What We Track](/security-privacy/what-we-track).

## Documentation

### Getting Started

- [**Step-by-Step Guide**](/implementation/tracker/step-by-step-guide) - Complete visual guide from zero to tracking
- [Installation](/implementation/tracker/installation) - Script tag, content grouping, custom domains

### Tracking Events

- [Conversions](/implementation/tracker/conversions) - Tracking purchases, leads, signups
- [Microconversions](/implementation/tracker/microconversions) - Tracking funnel steps, engagement events

### Advanced

- [API Reference](/implementation/tracker/api-reference) - Complete technical reference
- [SPA Support](/implementation/tracker/spa-support) - React, Vue, Angular, Next.js integration
- [First-Party Setup](/implementation/tracker/first-party) - Custom domain for tracking
- [Tracker v1 to v2: Breaking Changes](/implementation/tracker/migration-from-v1) - Breaking changes and code examples
