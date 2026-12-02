---
title: "How Attribution Works Without a User-ID"
description: "How Sealmetrics attributes traffic and conversions without User-IDs, cookies or cross-session tracking — session-scoped last-click attribution, with an ephemeral session identifier."
canonical_url: "https://docs.sealmetrics.com/security-privacy/attribution-without-userid"
lang: "en"
date_generated: "2026-12-02T14:44:30.174Z"
source_hash: "5cbd468c433bd06100fdf0b8198fb619520e3344415c34a9733360843c7e763f"
content_type: "trust-and-legal"
owner: "legal"
llm_priority: "critical"
source_file: "security-privacy/attribution-without-userid.mdx"
publisher: "Sealmetrics"
---

# How Attribution Works Without a User-ID

Canonical page: https://docs.sealmetrics.com/security-privacy/attribution-without-userid

Sealmetrics delivers accurate campaign and conversion attribution without using User-IDs, cookies, stored or persistent fingerprints, or cross-session reconstruction. This article explains the mechanism behind our privacy-preserving attribution system.

---

## Why Traditional Analytics Require User-IDs

Conventional analytics platforms depend on identifiers to track user journeys:

- Cookie IDs
- Device IDs
- Fingerprints
- Cross-session identifiers

These technologies **link visits, clicks, and conversions to individuals**, which legally requires consent under GDPR and ePrivacy.

Sealmetrics does **not** use any of these to link visits. Its only identifier is a within-session one that is re-keyed every day and cannot link a device across days (see [What We Track](/security-privacy/what-we-track#6-session-identifier)).

---

## Sealmetrics' Privacy-First Approach

Sealmetrics does **not**:

❌ Track individual users across sessions
❌ Link a hit to a person (there is no personal identifier to link with)
❌ Store IP addresses
❌ Use cookies or persistent identifiers

The user agent is used for device classification (browser/OS category): the raw string is used in flight and never written to storage, and only the derived categories persist in the 24-month aggregates. Neither can be joined with anything that identifies the person — because no such identifier exists. A session identifier groups the hits of a single browsing session (~2-hour inactivity): it is computed in the browser from standard device characteristics, never written to the device, and re-keyed on the server with a daily salt that is destroyed on rotation — so it never links hits across days, sessions or devices.

---

## How Attribution Works: The Session Carries the Source

Sealmetrics attributes at the level of the **session**, not the person. Attribution is **session-scoped last click**:

1. A visitor arrives from a marketing source. Sealmetrics reads the UTM parameters, the ad click ID or the referring domain on that first hit.
2. That hit starts a **session** (an *entrance*), and the session records its source, medium and campaign.
3. The next pages of the same visit inherit the session's source. The session is keyed by the ephemeral identifier described above, and ends after about 2 hours of inactivity.
4. A conversion fired during the session is credited to the **session's source**.

The full priority rules (UTMs, click IDs, payment gateways, referrers, direct) are in [How Sealmetrics Attributes Conversions](/reports/insights/attribution-model).

```mermaid
flowchart LR
    A["Visitor lands from a marketing source"] --> B["UTM parameters, click ID or referring domain read"]
    B --> C["Session starts with that source"]
    C --> D["Later pages of the visit inherit the source"]
    D --> E["Conversion credited to the session's source"]
    G["Session identifier: ephemeral, re-keyed daily, nothing stored on the device"] -.-> C
```

There is no lookback window across sessions. A visitor who returns the next day through a newsletter starts a new session with the newsletter as its source, because nothing links the two visits.

---

## Example — Attribution in Action

### Step 1: The visitor clicks a Google Ads campaign
The click ID and UTM parameters are read; a session starts with Google Ads / Campaign XYZ as its source.

### Step 2: They browse the site
Each page of the visit inherits the session's source.

### Step 3: They convert
The conversion is credited to the session's source.

### Result
**Conversion is attributed to Google Ads → Campaign XYZ → Keyword ABC.**

No user identification required.

---

## Why This Needs No Consent

Because no persistent identifier is stored, nothing is stored on the device, and the session identifier rotates daily and cannot be reconstructed afterwards, Sealmetrics self-assesses that no consent is needed. The tracker does read standard browser properties to compute the within-session identifier; see [Analytics Cookies: Consent Exemption Requirements](/compliance/analytics-cookies-exemption) for how the audience-measurement exemption criteria apply to that:

- ✔ No data that identifies anyone stored
- ✔ No user identification
- ✔ No behavioral profiling
- ✔ No cross-session linkage
- ✔ No consent required

Privacy protection is embedded by design.

---

## What You Can Measure

Even without User-IDs, Sealmetrics provides full marketing intelligence:

### Campaign Analytics
- Traffic by campaign
- Source/medium performance
- UTM analytics
- Revenue by campaign (ROAS needs your own ad-spend figures)

### Conversion Analytics
- Conversions per channel
- Revenue attribution
- Aggregated funnel insights
- Lead and e-commerce conversions

### Accuracy Benefits
- No consent loss
- No cookie rejection
- Traffic and conversions measured without consent-based gaps

---

## Summary

Sealmetrics proves that accurate attribution **does not** require user tracking.

We achieve attribution by grouping hits by **campaign characteristics**, not by individuals.

- 🟢 No data that identifies anyone stored
- 🟢 No loss from consent rejection
- 🟢 No User-IDs, no cookies, no consent banner (self-assessed; Germany: open question)

Because nothing is stored on the device and the session identifier rotates daily and cannot be reconstructed, Sealmetrics self-assesses that no consent is required — see [Why Sealmetrics Can Measure Without Consent](/security-privacy/why-no-consent). Sealmetrics holds no third-party security certification, and the [compliance pages](/compliance) are self-assessments.

## Related documentation

- [How Attribution Accuracy Works](/reports/insights/attribution-accuracy) — how last-click, source-based attribution performs
- [What We Track vs What We Don't](/security-privacy/what-we-track) — what each hit carries
- [How Consentless Tracking Works](/security-privacy/how-consentless-works) — the isolated-hit model behind this approach
- [Sources Report](/reports/sources) — see traffic and conversions grouped by source and campaign
- [Attribution Model](/faq/attribution) — how Sealmetrics assigns conversions to channels
