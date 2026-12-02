---
title: "Global Privacy Control (GPC) and Do Not Track (DNT)"
description: "Why Sealmetrics does not respond to GPC or DNT browser signals — you cannot opt out of a measurement that never tracked you in the first place."
canonical_url: "https://docs.sealmetrics.com/compliance/gpc-dnt-signals"
lang: "en"
date_generated: "2026-12-02T14:44:30.174Z"
source_hash: "3d1c66da28df73402074a07f99e733941890a007d4494615204231317fb1ef95"
content_type: "trust-and-legal"
owner: "legal"
llm_priority: "critical"
source_file: "compliance/gpc-dnt-signals.mdx"
publisher: "Sealmetrics"
---

# Global Privacy Control (GPC) and Do Not Track (DNT)

Canonical page: https://docs.sealmetrics.com/compliance/gpc-dnt-signals

Auditors and privacy-conscious teams sometimes ask why Sealmetrics does not
react to the Global Privacy Control (GPC) or Do Not Track (DNT) browser
signals. It is a fair question, and the answer is deliberate — not an
oversight.

## What these signals mean

**GPC** ([Global Privacy Control specification](https://w3c.github.io/gpc/)) is a browser signal through which an individual tells a website:
*"do not sell or share my personal information."* It has legal force in
certain jurisdictions (notably under California's CCPA/CPRA) for businesses
that sell or share personal data.

**DNT** ([W3C Tracking Preference Expression](https://www.w3.org/TR/tracking-dnt/)) was an earlier attempt at a universal opt-out from cross-site
tracking. It never acquired legal standing, and its own standardization
effort was abandoned.

Both signals share one premise: **there is an identifiable person being
tracked, and that person wants out.**

## Why that premise does not apply here

Honoring an individual opt-out only makes sense when individuals are being
measured. Sealmetrics measures **audiences, not people**:

- **No cookies, no browser storage of any kind.** There is nothing on the
  device to opt out of.
- **No cross-site identifiers.** The ephemeral session identifier is derived
  per website and cannot link a visitor across sites.
- **No IP addresses in the analytics database**, and country is derived from
  the browser's timezone — not from the IP.
- **The per-hit log lives for 1 day**; what is kept long-term is aggregate
  statistics and conversion events with no session identifier.

You cannot opt out of an aggregated count for the same reason you cannot opt
out of a turnstile at a stadium entrance: the count contains no *you* to
remove. GPC asks a site not to sell or share personal data. Sealmetrics does
neither: the only personal data it processes is the daily session pseudonym,
which it handles for the site under the DPA, never sells or shares, and which
cannot be traced back to anyone once it rotates.

## Protection by default beats opt-out on request

Opt-out models protect only the minority of visitors who know the signal
exists and have it enabled. Sealmetrics' model applies the same protections to **every visitor,
by default, with no action required on their part**. That is a stronger
protection than honoring an opt-out — it is the opt-out made
structural.

## What this does *not* change for you

If your business sells or shares personal data through **other** tools
(advertising pixels, data brokers, CRM enrichment), your obligation to honor
GPC for those tools is unaffected. Sealmetrics simply is not part of that
category: it has nothing to stop selling or sharing.

We monitor the regulatory evolution of these signals. If any framework ever
assigns GPC a meaning applicable to exempt, aggregate-only audience
measurement, we will reassess this position — and document any change here.
