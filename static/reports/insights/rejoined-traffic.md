---
title: "What is Rejoined Traffic?"
description: "Why you see rejoined / rejoined traffic in your reports: a navigation inside your own site after the 2-hour session expired. It starts a new entrance and counts as Unassigned unless you add a channel rule."
canonical_url: "https://docs.sealmetrics.com/reports/insights/rejoined-traffic"
lang: "en"
date_generated: "2026-12-01T09:29:42.036Z"
source_hash: "23e5535f83132be69300a3a959ec0bb308b6f62fc197917b37992ebf121503b9"
content_type: "documentation"
owner: "docs"
llm_priority: "useful"
source_file: "reports/insights/rejoined-traffic.mdx"
publisher: "Sealmetrics"
---

# What is Rejoined Traffic?

Canonical page: https://docs.sealmetrics.com/reports/insights/rejoined-traffic

**Rejoined traffic** is a hit that comes from a page of your own site when the visitor's session has already expired. Sealmetrics records it as a **new entrance** with source `rejoined` and medium `rejoined traffic`. In the Channels view it counts as **Unassigned**, unless you add a channel rule for it.

A session expires after **2 hours** without activity.

---

## When a hit becomes rejoined

Two conditions must both be true:

1. The **referrer is a page of your own site** (same domain, subdomains included).
2. There is **no active session** for that visitor: it expired after 2 hours, or it could not be read.

Typical cases:

- A visitor leaves a tab open, comes back three hours later and clicks a link inside the page.
- A visitor uses the back button or reloads the page after the session expired. Since October 2026 the tracker reports the page itself as the referrer on back/forward navigation and reloads (see the [changelog](/changelog)), so these hits land here instead of repeating the original campaign.
- A temporary failure of the session store: the hit cannot find its session and starts a new one.

## What is *not* rejoined

A visitor who comes back after the session expired is **not** rejoined if they arrive from somewhere else. The normal rules apply:

| How they come back | Recorded as |
|---|---|
| A search engine result | Organic Search (or the matching channel) |
| A campaign link with UTMs or a click ID | That campaign |
| A link on another site | Referral |
| Typing the URL or a bookmark, no referrer | Direct, `(direct) / (none)` |
| A link inside your site, session expired | **Rejoined**, `rejoined / rejoined traffic` |

See [How Sealmetrics Attributes Conversions](/reports/insights/attribution-model) for the full priority order.

## Why it is not counted as Direct

A same-site referrer shows the visitor was already on your site. Calling that hit Direct would add visits to the Direct channel that nobody started by typing your URL. Keeping it as a separate source keeps [Direct traffic](/reports/insights/direct-traffic) limited to arrivals with no referrer.

## The original source is not kept

Rejoined traffic does **not** tell you where the visitor originally came from. Once the session expires, Sealmetrics has no record of its source, and it does not keep a persistent visitor identifier that could link the new hit to the earlier visit. That is a privacy design choice, not a missing feature. There is no "SEO rejoined" or "Paid rejoined" breakdown.

Conversions that happen after a rejoined entrance are credited to `rejoined`, not to the campaign that started the earlier visit. This is how session-scoped last-click attribution works: see [Attribution Accuracy](/reports/insights/attribution-accuracy).

## Where you see it in reports

- **Sources report → Sources tab:** a row `rejoined / rejoined traffic`.
- **Sources report → Mediums tab:** the medium `rejoined traffic`.
- **Sources report → Channels tab:** included in **Unassigned**. No default channel matches it. This is deliberate and follows GA4, which also leaves traffic with no matching rule unassigned.
- **API and MCP:** source breakdowns return it as a row with `utm_source` `rejoined` and `utm_medium` `rejoined traffic`.

## Giving it its own channel

If you want rejoined traffic in a named channel, add a custom rule in **Site settings → Channels** ([Channel Grouping](/platform/settings/tracking/channel-grouping)):

| Field | Value |
|---|---|
| Channel name | `Rejoined` (or an existing channel such as `Direct`) |
| Source pattern | `^rejoined$` |
| Medium pattern | *(empty)* |

As CSV for the import:

```csv
channel_name,source_pattern,medium_pattern,campaign_pattern,priority,is_active
Rejoined,^rejoined$,,,100,false
```

Rules are not retroactive: earlier hits keep the channel they had at ingest time.

## How to read the numbers

- A **steady share** of rejoined traffic is normal on sites where people keep tabs open: documentation, long articles, B2B product pages, carts left open.
- A **sudden spike** with no change in your traffic usually points to a technical cause, not to behaviour. Check whether a change made pages reload, or whether a redirect sends visitors through a page of your own domain.
- Compare it with Direct. Both mean "no new external source". Together they show how much traffic you cannot tie to a channel.

## Related documentation

- [How Sealmetrics Attributes Conversions](/reports/insights/attribution-model) — The full source priority order, rejoined included
- [How Attribution Accuracy Works](/reports/insights/attribution-accuracy) — Where the 2-hour session window comes from
- [Understanding Direct Traffic in Sealmetrics](/reports/insights/direct-traffic) — What counts as Direct
- [Channel Grouping](/platform/settings/tracking/channel-grouping) — Create a rule to classify rejoined traffic
- [Sources Report](/reports/sources) — Where `rejoined / rejoined traffic` appears
