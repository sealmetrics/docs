---
title: "How It Works"
description: "How Sealmetrics measures your traffic — one script tag, a small set of non-identifying fields per hit, aggregate reports, and no consent banner for its own analytics (self-assessed)."
canonical_url: "https://docs.sealmetrics.com/getting-started/how-it-works"
lang: "en"
date_generated: "2026-12-01T09:45:30.402Z"
source_hash: "2530b53b00344ed138d1b534ef13fda09e3ea7b5fbba819719d9a3b87313b589"
content_type: "documentation"
owner: "docs"
llm_priority: "useful"
source_file: "getting-started/how-it-works.mdx"
publisher: "Sealmetrics"
---

# How It Works

Canonical page: https://docs.sealmetrics.com/getting-started/how-it-works

Sealmetrics measures your website traffic without cookies or anything stored on the visitor's device — and, by our self-assessment, without a consent banner for its own analytics — on a simple principle: **measure the visit, identify no one**. You add one script tag; each visit the tracker sees is recorded as a set of non-identifying signals; your reports show aggregate patterns.

## What gets recorded

A small set of non-identifying fields per hit:

1. **Timestamp** — when the visit happened
2. **User Agent** — used for device classification (browser, OS, device type). The raw string is never written to storage; only the derived categories persist in aggregates
3. **Current URL** — which page was viewed
4. **Referral URL** — where the visitor came from
5. **Browser timezone** — used to assign the visit's country
6. **Session identifier** — tells a second pageview from a new entrance (see below)

No IP addresses stored, no cookies, no localStorage, no persistent identifiers. Hits within one visit are grouped by a session identifier: the tracker computes, in the browser, a hash of standard device characteristics (a device fingerprint) that is never written to the device. On the server it is re-keyed with a salt that rotates and is destroyed every day, so the stored identifier changes daily and cannot recognise a returning visitor on another day. A session ends after roughly two hours of inactivity.

Because nothing is stored on the visitor's device, no data that identifies anyone is stored, and the session identifier rotates daily and cannot be reconstructed afterwards, Sealmetrics self-assesses that it fits the ePrivacy audience-measurement exemption and asks for no consent for its own analytics (in Germany an open question: the DSK does not extend §25(2) TDDDG to audience measurement, and reading device properties via JavaScript may count as "access" under §25(1) — see [Germany](/compliance/germany-ttdsg-self-assessment)) — which is also why cookie-based tools lose the visitors who reject or ignore the cookie banner — depending on sector, brand strength and traffic mix — while Sealmetrics does not. The tracker does read standard browser properties to compute the session identifier; [Analytics Cookies: Consent Exemption Requirements](/compliance/analytics-cookies-exemption) covers how the audience-measurement exemption criteria apply to that read. The full reasoning is in [What is Consentless Analytics?](/security-privacy/consentless-analytics), and the exact field list with retention is in [What We Track](/security-privacy/what-we-track).

## What you get in reports

Traffic and entrances, traffic sources and campaigns, conversions and revenue with last-click attribution at channel level, aggregate engagement (bounce rate, engagement rate, pages per session), country from browser timezone, and device/browser breakdowns. Hits appear within seconds — the **Last hit** timestamp on the Overview report lets you verify your install immediately.

What you do not get is anything that needs a persistent identifier: unique visitors, session duration, cross-session journeys or cohorts. See the [Metrics Reference](/reports/definitions) for how each metric is calculated.

## How the data flows

1. The tracker (1.1 KB gzipped, asynchronous) detects page views and the events you instrument.
2. Hits are sent to Sealmetrics infrastructure in **Dublin, Ireland**. We don't store IPs. To filter bots we check the IP in flight against a public list of automated-traffic IPs, and don't keep it.
3. Each hit is processed on its own and aggregated. The per-hit log is purged after 1 day; conversion and microconversion events are kept one row per event, with no session identifier, for 24 months, like daily aggregates.
4. Known bots, crawlers, scrapers and monitoring tools are filtered out so reports show real visitors — see [Bot Detection](/security-privacy/bot-detection).

The same path, from the browser to your reports:

```mermaid
flowchart LR
    A["Browser loads the tracker script"] --> B["Non-identifying fields per hit: timestamp, user agent, URL, referrer, timezone, session identifier"]
    B --> C["Hit sent to Sealmetrics in Dublin, Ireland"]
    C --> D["Each hit processed on its own"]
    D --> E["Bots and crawlers filtered out"]
    E --> F["Aggregate reports"]
    D -.-> G["Per-hit log purged after 1 day"]
    A -.-> H["No cookies, nothing stored on the device"]
```

## Getting started

Add one script tag to your `<head>`, then instrument conversions with `sealmetrics.conv()`. It works with any stack — WordPress, React, Vue, plain HTML — natively or through Google Tag Manager. A REST API and CSV export are available for pulling the data into your own systems.

## Related documentation

- [First Steps with Sealmetrics](/getting-started/quick-start) — go from signup to live data
- [Installation](/implementation/tracker/installation) — add the script tag
- [What is Consentless Analytics?](/security-privacy/consentless-analytics) — the model and why, in our assessment, no banner is needed
- [What We Track vs What We Don't](/security-privacy/what-we-track) — every field, with retention
- [Overview Report](/reports/overview) — the aggregate insights this architecture produces
