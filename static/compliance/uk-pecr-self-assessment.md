---
title: "UK PECR Self-Assessment: Sealmetrics Compliance"
description: "Self-assessment of Sealmetrics against the UK PECR statistical-purposes exemption added by the Data (Use and Access) Act 2025: sole statistical purpose, no sharing, user information, a simple way to object."
canonical_url: "https://docs.sealmetrics.com/compliance/uk-pecr-self-assessment"
lang: "en"
date_generated: "2026-12-01T11:00:49.843Z"
source_hash: "5fc5a5ab77731367ade2a3984709d71ad47d0c1ba75598bd2178810693c13192"
content_type: "trust-and-legal"
owner: "legal"
llm_priority: "critical"
source_file: "compliance/uk-pecr-self-assessment.mdx"
publisher: "Sealmetrics"
---

# UK PECR Self-Assessment: Sealmetrics Compliance

Canonical page: https://docs.sealmetrics.com/compliance/uk-pecr-self-assessment

*Reviewed: 12 August 2026. This is a self-assessment; no supervisory authority certifies analytics tools.*\
Sealmetrics is self-assessed as meeting the conditions of the UK statistical-purposes exemption in the **Privacy and Electronic Communications Regulations (PECR)**, as amended by the **Data (Use and Access) Act 2025**, in force since **5 February 2026**: the sole purpose is statistics to improve the service, the information is not shared, users get clear information, and they have a simple, free way to object. This document details each condition, the permitted activities and the configuration required for UK users.

**Info:**
This self-assessment follows ICO guidelines but **does not constitute ICO certification**. This document demonstrates how Sealmetrics meets the published exemption criteria when properly configured for UK users.

---

## Does Sealmetrics meet the UK analytics exemption? {#executive-summary}

| Category | Status |
|----------|--------|
| **Analytics Exemption Conditions** | ✅ All compliant |
| **Aggregate Statistics Purpose** | ✅ Compliant |
| **User Information Requirement** | ✅ Compliant |
| **Opt-Out Mechanism** | ✅ Compliant |
| **No Advertising Use** | ✅ Compliant |
| **Consent Exemption Eligible** | ✅ Yes |
| **Last Assessment Date** | February 2026 |

---

## Background: UK PECR Changes 2026

### Data (Use and Access) Act 2025

The **Data (Use and Access) Act 2025** (DUAA, 2025 c. 18) received Royal Assent on **19 June 2025**. Section 112 and Schedule 12, which change PECR's rules on storing and accessing information on a user's device, came into force on **5 February 2026** (S.I. 2026/82). They add a new exemption for statistical purposes, which covers analytics cookies and similar technologies.

### Key Changes for Analytics

Prior to DUAA 2025, UK PECR required consent for **all** cookies except those "strictly necessary" for service delivery. The new legislation introduces an **analytics exemption** similar to existing frameworks in France (CNIL) and other EU member states.

### Legal Reference

> **Section 112 of the DUAA 2025** replaces PECR regulation 6, and **Schedule 12** inserts a new Schedule A1 into PECR. **Paragraph 5 of Schedule A1** ("Collecting information for statistical purposes") allows storing or accessing information on a user's terminal equipment without consent when: the person provides an information society service; the **sole purpose** is to collect statistical information about how the service is used, with a view to improving it; the information is not shared with anyone else except to help make those improvements; the user is given clear and comprehensive information about the purpose; and the user is given a simple, free means of objecting, and does not object.

---

## Part 1: Analytics Exemption Conditions

The statistical-purposes exemption requires **all of its conditions** to be met. The four below are the ones that depend on how the analytics tool works; the first condition in the statute (the site provides an information society service) is about the site itself:

### Condition 1: Sole Purpose - Aggregate Statistics
**Requirement:** The sole purpose must be to collect statistical information about how the service is used, with a view to making improvements to it.

| Criterion | Sealmetrics Compliance |
|-----------|----------------------|
| Purpose limited to statistics | ✅ Yes - only audience measurement |
| No secondary purposes | ✅ No advertising, profiling, or resale |
| Aggregate data only | ✅ All reports show aggregated statistics |

**Evidence:** Sealmetrics is a purpose-built analytics tool that produces only aggregate statistical reports. Individual user tracking, profiling, and advertising are architecturally impossible.

---

### Condition 2: Clear User Information
**Requirement:** The subscriber or user must have been provided with clear and comprehensive information about the purposes of storing or accessing the information.

| Criterion | Sealmetrics Compliance |
|-----------|----------------------|
| Information provided | ✅ Privacy policy templates available |
| Clear language | ✅ Plain English explanations |
| Comprehensive coverage | ✅ All data collection explained |

**Recommended Privacy Policy Text:**
```
This website uses Sealmetrics for audience measurement. This is a privacy-first
analytics tool that reports aggregate statistics only. It stores nothing on your
device and no data that identifies you, and does not track you across websites.
Its session identifier is ephemeral: it rotates daily and, once rotated, not even
Sealmetrics can reconstruct it. Legal basis: legitimate interest (UK GDPR
Art. 6(1)(f)).
You can block analytics using your browser's privacy settings or an ad blocker.
```

---

### Condition 3: Simple Opt-Out Mechanism
**Requirement:** The subscriber or user must have been given a simple means, free of charge, of refusing storage or access to that information.

| Criterion | Sealmetrics Compliance |
|-----------|----------------------|
| Opt-out available | ✅ Yes - via browser settings or site implementation |
| Simple to use | ✅ Standard browser controls |
| Free of charge | ✅ No cost to user |
| Easily accessible | ✅ Built into all modern browsers |

**Important Context:**

Sealmetrics does **not use localStorage, cookies, or any persistent storage**, and has no mode that does. It does read standard browser properties to compute a session identifier in the browser (re-keyed daily on the server, never stored as sent) — that reading is the "access" the analytics exemption covers. This means:
- There is no individual user tracking to opt out of
- Reports are aggregated; conversion events are kept one row per event, with no session identifier
- Pageviews are grouped only within a session, with no user identification and no linking across days

**Opt-Out Methods:**

1. **Browser-level blocking** - Users can block the tracking script using:
   - Browser privacy settings
   - Ad blockers (uBlock Origin, etc.)
   - Privacy extensions

2. **Publisher-implemented opt-out** - Site owners can implement their own opt-out:
```html
<!-- Example: Check preference before loading tracker -->
<script>
  if (!localStorage.getItem('analytics_optout')) {
    var s = document.createElement('script');
    s.src = 'https://t.sealmetrics.com/t.js?id=YOUR_ID';
    s.defer = true;
    document.head.appendChild(s);
  }
</script>
```

**Note:** Since Sealmetrics collects only aggregate statistics without individual identification, the opt-out requirement is satisfied by standard browser controls that allow users to block any script.

---

### Condition 4: No Sharing
**Requirement:** The information collected must not be shared with anyone else, except to help the site make improvements to its service.

| Criterion | Sealmetrics Compliance |
|-----------|----------------------|
| Data shared with third parties for their own purposes | ✅ No — Sealmetrics processes the data only on the site's behalf, as a processor under the DPA |
| Advertising use | ✅ None — no advertising features, ad targeting or retargeting |
| Advertising-platform integrations | ✅ None — no data is sent to ad platforms. Exports you configure yourself (for example BigQuery) go to your own systems |

**Evidence:** Sealmetrics has no advertising features and sends no data to advertising platforms. The statute has no separate "no advertising" condition; advertising use is excluded because it would breach the sole-purpose and no-sharing conditions.

---

## Part 2: Permitted Activities Under UK Exemption

The ICO guidance clarifies what activities are permitted under the analytics exemption:

### Permitted Analytics Activities

| Activity | Sealmetrics Support | Compliance |
|----------|---------------------|------------|
| Aggregate visitor counts | ✅ Yes | ✅ Compliant |
| Page interaction metrics | ✅ Yes | ✅ Compliant |
| Session duration | ❌ Not measured — it would require following a visitor across page loads | ✅ Compliant |
| Device and browser info | ✅ Yes (aggregated) | ✅ Compliant |
| Referrer source analysis | ✅ Yes | ✅ Compliant |
| A/B testing | ✅ Via events | ✅ Compliant |
| Coarse geolocation | ✅ Country only | ✅ Compliant |
| Page load performance | ❌ Not measured | N/A |
| Error monitoring | ❌ Not measured | N/A |

---

### Prohibited Activities (Not Available in Sealmetrics)

| Activity | Sealmetrics | Status |
|----------|-------------|--------|
| Individual user tracking | ❌ Not possible | ✅ Compliant |
| User profiling | ❌ Not possible | ✅ Compliant |
| Cross-device tracking | ❌ Not possible | ✅ Compliant |
| Advertising purposes | ❌ Not available | ✅ Compliant |
| Persistent or stored device fingerprinting | ❌ Not used — the in-browser session hash is re-keyed daily and never stored as sent | ✅ Compliant |
| Cross-site tracking | ❌ Not possible | ✅ Compliant |

---

## Part 3: Technical Compliance Details

### Data Collection Practices

| Data Point | Collected | Purpose | UK Exemption Status |
|------------|-----------|---------|---------------------|
| Page URL | ✅ | Content analysis | ✅ Permitted |
| Referrer | ✅ | Traffic source | ✅ Permitted |
| User agent | ✅ | Device analysis | ✅ Permitted |
| Screen resolution, languages and other device characteristics | Read, not stored | Inputs to the session-identifier hash only; never stored or reported | ✅ Permitted |
| Timezone | ✅ | Country detection | ✅ Permitted |
| Session ID | ✅ | Visit counting — a hash of device characteristics computed in the browser, re-keyed daily on the server; cannot link days | ✅ Permitted (temporary) |
| IP address | Read in flight, not stored | Checked against a bot list, then discarded | ✅ Not stored |
| Email/name | ❌ | Not collected | ✅ N/A |
| Precise location | ❌ | Not collected | ✅ N/A |

### Storage Methods

| Method | Sealmetrics Use | UK Exemption Compliance |
|--------|-----------------|-------------------------|
| First-party cookies | ❌ Not used | ✅ N/A |
| Third-party cookies | ❌ Never used | ✅ Compliant |
| localStorage | ❌ Not used | ✅ Compliant |
| Stored device fingerprint | ❌ None — the in-browser session hash is never written to the device and never stored as sent | ✅ Compliant |

---

## Part 4: Comparison with Previous UK Requirements

### Before February 5, 2026

| Requirement | Status |
|-------------|--------|
| Consent required for all analytics | ✅ Required |
| Exception for "strictly necessary" only | Limited |
| Analytics = consent required | Yes |

### After February 5, 2026

| Requirement | Status |
|-------------|--------|
| Analytics exemption available | ✅ Yes |
| Conditions must be met | 4 conditions |
| Advertising use prohibited | ✅ Required |
| Opt-out must be provided | ✅ Required |

---

## Part 5: ICO Enforcement Considerations

### Increased Penalties Under DUAA 2025

The Data (Use and Access) Act 2025 increases maximum penalties for PECR violations:

| Penalty Type | Maximum |
|--------------|---------|
| **Standard maximum** | £17.5 million |
| **Turnover-based** | 4% of worldwide annual turnover |
| **Applicable** | Whichever is higher |

### ICO Enforcement Priorities

The ICO has indicated focus on:
- **Advertising-related cookies** without consent
- **Third-party tracking** without valid legal basis
- **Inadequate user information** about data collection
- **Missing or difficult opt-out mechanisms**

**Sealmetrics Advantage:** By design, Sealmetrics cannot be used for advertising or cross-site tracking, eliminating the highest-risk compliance concerns.

---

## Part 6: Configuration Checklist for UK Compliance

### Required Settings ✅

- [ ] Standard tracking mode enabled
- [ ] No custom user ID implementation that enables individual tracking
- [ ] No PII in custom event properties
- [ ] Privacy policy updated with analytics information
- [ ] Opt-out mechanism available and easily accessible
- [ ] No integration with advertising platforms

### Recommended Settings

- [ ] Content grouping for aggregate analysis
- [ ] Conversion tracking without PII
- [ ] Clear opt-out link in website footer

### Prohibited Configurations ❌

- [ ] Do NOT pass email addresses as properties
- [ ] Do NOT use custom user IDs for cross-session tracking
- [ ] Do NOT combine with advertising or remarketing tools
- [ ] Do NOT share data with third parties for advertising
- [ ] Do NOT use data for user profiling

---

## Part 7: Compliance Statement

### Our Declaration

Sealmetrics declares that:

1. On our self-assessment, our solution **meets the UK PECR analytics exemption criteria** as amended by DUAA 2025
2. When properly configured, Sealmetrics **can be implemented without requiring user consent** under Regulation 6 of PECR
3. We provide **documentation and configuration guidance** to ensure compliant implementation
4. We **do not use client data** for advertising or any prohibited purpose

### What does this mean for UK publishers?

Publishers using Sealmetrics in the UK can:
- ✅ Measure website traffic without consent banners (for their own analytics, on this self-assessment)
- ✅ Track conversions for their own business analysis
- ✅ Analyze content performance
- ✅ Monitor technical performance

Publishers **must**:
- ✅ Provide clear information about analytics in their privacy policy
- ✅ Offer a simple, free opt-out mechanism
- ✅ Use analytics data only for aggregate statistics

Publishers **cannot**:
- ❌ Use analytics data for advertising purposes
- ❌ Share data with advertising networks
- ❌ Enable individual user tracking or profiling

---

## Part 8: Data Protection & Security

### Data Location

| Aspect | Detail |
|--------|--------|
| **Processing location** | Dublin, Ireland (EU) |
| **Data storage** | EU only |
| **UK adequacy** | ✅ EU has UK adequacy decision |
| **International transfers** | Protected by adequacy |

### UK GDPR Alignment

Sealmetrics also complies with UK GDPR requirements:

| Requirement | Compliance |
|-------------|------------|
| Data minimisation | ✅ Only essential data collected |
| Purpose limitation | ✅ Analytics only |
| Storage limitation | ✅ 24 months maximum |
| Security measures | ✅ TLS 1.3, AES-256 encryption |

---

## Part 9: Transition Timeline

### Key Dates

| Date | Event |
|------|-------|
| **19 June 2025** | DUAA 2025 receives Royal Assent |
| **February 5, 2026** | PECR amendments take effect |
| **Ongoing** | ICO guidance updates expected |

### Recommended Actions for Publishers

1. **Before February 5, 2026**: Review current analytics setup
2. **February 5, 2026**: Analytics exemption becomes available
3. **Ongoing**: Monitor ICO guidance for clarifications

---

## Part 10: Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | February 2026 | Initial self-assessment based on DUAA 2025 |

---

## References

- [Data (Use and Access) Act 2025](https://www.legislation.gov.uk/ukpga/2025/18/contents)
- [ICO - Cookies and similar technologies](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/cookies-and-similar-technologies/)
- [Privacy and Electronic Communications Regulations 2003](https://www.legislation.gov.uk/uksi/2003/2426/contents)
- [Sealmetrics Privacy Policy](https://sealmetrics.com/privacy)
- [Sealmetrics DPA](https://sealmetrics.com/dpa)

---

## Contact

For compliance questions or DPO inquiries:
- **Email:** privacy@sealmetrics.com
- **DPO Contact:** dpo@sealmetrics.com

**Note:**
- Section 112 and Schedule 12 of the Data (Use and Access) Act 2025 (Royal Assent 19 June 2025; in force 5 February 2026) replace PECR regulation 6 and add a statistical-purposes exemption (Schedule A1, paragraph 5). Its conditions are met on Sealmetrics' own assessment.
- Sealmetrics uses no cookies or localStorage and keeps no persistent or stored fingerprint (its session identifier is re-keyed daily), produces aggregate statistics only, has no advertising features, and stores data in Dublin, Ireland (EU, covered by UK adequacy) for a maximum of 24 months.
- Publishers must still inform users in their privacy policy and offer a simple, free opt-out; this is not an ICO certification.

## Related documentation

- [Is Sealmetrics GDPR, ePrivacy, CCPA, and PECR Compliant?](/compliance/compliance-overview/is-sealmetrics-privacy-compliant) — the overall multi-regulation compliance summary.
- [CNIL Self-Assessment: Sealmetrics Compliance](/compliance/cnil-self-assessment) — the equivalent self-assessment for France.
- [Analytics Cookies: Consent Exemption Requirements](/compliance/analytics-cookies-exemption) — the analytics exemption conditions across EU DPAs.
- [GDPR and Cookieless Analytics](/compliance/gdpr-cookieless-analytics) — the cookieless basis that satisfies UK GDPR too.
- [Why Sealmetrics Can Measure Without Consent](/security-privacy/why-no-consent) — the model behind the PECR exemption.
