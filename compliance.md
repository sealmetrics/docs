---
title: "Legal & Compliance"
description: "Nothing stored on the device, no data that identifies anyone, a session identifier that rotates daily. Self-assessments against CNIL, UK PECR, TDDDG, Garante and FADP criteria, plus the DPA."
canonical_url: "https://docs.sealmetrics.com/compliance"
lang: "en"
date_generated: "2026-12-01T11:00:49.843Z"
source_hash: "1ca4a0f40d783d508d3a0551c69869840f5569f2016591c769ce2465056deaa1"
content_type: "trust-and-legal"
owner: "legal"
llm_priority: "critical"
source_file: "compliance/index.mdx"
publisher: "Sealmetrics"
---

# Legal & Compliance

Canonical page: https://docs.sealmetrics.com/compliance

We store nothing on the device and no data that identifies anyone. The session identifier is ephemeral: it rotates daily and, once rotated, not even we can reconstruct it. Reports are always aggregated. On that basis Sealmetrics self-assesses against the ePrivacy audience-measurement exemption, and processes the pseudonymised session data under legitimate interest (GDPR Art. 6(1)(f)). This section collects the self-assessments against CNIL, UK PECR, German TDDDG, Italian Garante and Swiss FADP criteria, plus the DPA, subprocessor and data subject rights documentation used in vendor reviews.

Understanding the legal framework behind consentless analytics is essential for making informed decisions about your analytics stack. We explain the regulatory foundations, why a pseudonymous identifier that becomes unrecoverable every day keeps the GDPR footprint minimal ([Recital 26](https://eur-lex.europa.eu/eli/reg/2016/679/oj)), and how the architecture maps onto the audience-measurement criteria published by authorities such as the [CNIL](https://www.cnil.fr/en/sheet-ndeg16-use-analytics-your-websites-and-applications) — so you can assess whether your own analytics can run without a cookie banner or a consent management platform (our self-assessment says yes for Sealmetrics; in Germany it is an open question).

## Which compliance documents are available?

### Core Compliance Guides

- [Compliance Overview](/compliance/compliance-overview) - How Sealmetrics is designed to comply with privacy regulations (self-assessed, not certified)
- [**CNIL Self-Assessment**](/compliance/cnil-self-assessment) - Self-assessment against CNIL's 14 criteria for consent exemption
- [**UK PECR Self-Assessment**](/compliance/uk-pecr-self-assessment) - Self-assessment against the UK PECR statistical-purposes exemption added by the DUAA 2025
- [**Germany TDDDG Self-Assessment**](/compliance/germany-ttdsg-self-assessment) - Auto-evaluation against §25 TDDDG (formerly TTDSG): no cookies, nothing stored on the device; whether a banner is needed in Germany is our reading, an open question
- [**Italy Garante Self-Assessment**](/compliance/italy-garante-self-assessment) - Auto-evaluation against the Garante's cookie guidelines and analytics decisions
- [**Switzerland FADP Self-Assessment**](/compliance/switzerland-fadp-self-assessment) - Auto-evaluation against the revised Swiss FADP (nFADP): no data that identifies anyone, no non-adequate transfers
- [GDPR and ePrivacy](/legal/gdpr-and-eprivacy) - Detailed analysis of EU privacy laws and session-based tracking requirements
- [GDPR and Cookieless Analytics](/compliance/gdpr-cookieless-analytics) - The regulatory analysis behind cookieless measurement, and the legal-basis options open to site owners
- [Analytics Cookies: Consent Exemption](/compliance/analytics-cookies-exemption) - AEPD and EU DPA requirements for analytics without consent

### Data Processing Transparency

- [Subprocessors](/compliance/subprocessors) - Who touches what data, where — and why customer analytics data never leaves the EU
- [Data Subject Rights (DSAR)](/compliance/data-subject-rights) - How visitor and account-holder rights requests work with identifier-free analytics

### EU Digital Omnibus Regulation

- [EU Digital Omnibus Overview](/compliance/omnibus) - Complete guide to the Digital Omnibus (COM(2025) 837)
- [Cookie Consent Reform](/compliance/omnibus/cookies-eprivacy) - Articles 88a/88b and the end of cookie banner fatigue
- [Impact on Web Analytics](/compliance/omnibus/impact-analytics) - How the Omnibus affects analytics providers and tracking
- [GDPR Amendments](/compliance/omnibus/gdpr-changes) - Personal data definition, AI processing, breach notifications
- [View All Omnibus Documentation →](/compliance/omnibus)

**Note:**
- Nothing is stored on the device and no data that identifies anyone; the session identifier rotates daily and, once rotated, not even Sealmetrics can reconstruct it. Reports are always aggregated, and measurement runs without a cookie banner on Sealmetrics' self-assessment (in Germany, an open question).
- Five self-assessments are published: CNIL (14 criteria), UK PECR under DUAA 2025, Germany §25 TDDDG, Italy Garante, and Switzerland nFADP — none is a supervisory-authority certification.
- Vendor-review material includes the subprocessor list, data subject rights (DSAR) handling and the EU Digital Omnibus (COM(2025) 837) analysis.
