# Sealmetrics Documentation

Docusaurus 3 site published at `docs.sealmetrics.com`. Docs live in `docs/`, blog posts in `blog/`, navigation in `sidebars.ts`.

This is reference documentation read during customer security reviews and vendor due diligence. A wrong factual claim here is not a typo — it is something a DPO or procurement team will rely on. Accuracy outranks completeness, and outranks how good a claim sounds.

## Source of truth for claims and messaging

The rulings on claims (Schrems II, "100%", universal figures), competitors, tone and CTA live in the brain, in **`11-quality/REGLAS-UNIFICADAS.md`**; the approved and blocked wording is in `11-quality/compliance.md`. **If this file disagrees with them, the brain wins.** Three rulings that matter most in docs:

- **No universal data-loss figure for GA4 or cookie-based tools**, in any form or range (13–40%, 60–87%, 15–60%, "GA4 loses 40–60%"). Allowed: the client-experience consent range, attributed, as a range, and never on legal or DPO pages; and named case figures (Incapto) with their caveats. The `cs-agent-eval` case `ga4-data-loss` now fails an answer that states a retired range.
- **Competitors by name only as sourced facts**: in docs blog comparison posts, every claim about another vendor has a public-source link and the date checked, facts only, no mockery. Reference pages name other tools only to describe how they behave in the real world (for example GTM consent mode).
- **Docs tone**: technical reference, short sentences, code examples, no marketing. Docs are EN by default.

## Claims that must never appear

- **NEVER claim ISO 27001, SOC 2, or any third-party security certification** — Sealmetrics holds none. Not "in progress", not "planned", not "SOC 2 compliant infrastructure". If compliance needs describing, the true framing is: designed to comply with the GDPR (self-assessed, not certified), analytics data hosted and processed only in the EU (Dublin), DPA included, TPSR package for vendor reviews.
- **NEVER say a supervisory authority has certified, approved, or validated Sealmetrics.** No such certification scheme exists for analytics tools in France (CNIL), Italy (Garante), Germany (DSK/BfDI/Landesdatenschutzbehörden), Switzerland (FDPIC), or the UK (ICO). The pages under `docs/compliance/` are *self-assessments* and each carries a disclaimer saying so — keep it when editing them.
- **The data centre for customer analytics data is Dublin, Ireland only** — never Frankfurt, never Germany. One deliberate exception, not a contradiction: Seal AI Private processes LLM prompts in **Paris**, which is a separate service and is correct as documented — do not "fix" it to Dublin.
- **The authoritative subprocessor list is Annex 3 of the DPA at `sealmetrics.com/dpa`** — check it before writing any subprocessor claim, and never enumerate a list in the docs that contradicts it. As of 2026-08-07 it names Noraina Limited (Ireland — infrastructure and database hosting), Scaleway SAS (Paris — managed LLM inference for Seal AI Private) and Resend (US, under SCCs + DPF — service emails). Cloudflare (CDN/DDoS at the edge) and Hetzner (internal company workloads) touch no customer analytics data, are deliberately absent from Annex 3, and must not be listed as subprocessors.
- **Seal AI Private runs `gpt-oss-120b`, an Apache-2.0 open-weights model served on Scaleway in Paris** — zero prompt retention, token counters only. **OpenAI is not a subprocessor and prompts never reach it**: the weights are a static public artifact running on Scaleway's infrastructure. "GPT" here is the model's lineage, not the vendor — never write that customer data is sent to OpenAI, and expect readers to assume otherwise. `gemma-4-26b-a4b` and `mistral-small-3.2-24b` were earlier picks, both evaluated and replaced in July 2026; never describe either as current. `docs/lens/seal-ai/model-selection.mdx` is the authority on which model is live and why. BYOK providers are likewise not our subprocessors — that is the customer's own key under their own contract.
- **LENS AI is free with BYOK; only Seal AI Private is paid.** Never imply LENS itself costs money — it is included in every paid plan, and running it on the customer's own LLM key carries no Sealmetrics charge, no quota and no packs. **Seal AI Private** (shipped July 2026) is the optional managed alternative: Sealmetrics' own EU-hosted LLM, no API key needed, 5M tokens/month, an add-on on Growth (€299/month annual, €358.80/month monthly), included in Scale and Enterprise, with top-up packs at €358.80 per 5M tokens. What never existed is the *older* metered model — per-plan question quotas (1,000/2,000 a month) and €99/500-question packs. Do not reintroduce those.

- **Approved claims about how Sealmetrics measures** (Rafa, 2026-10-08, checked against the `sealmetrics2` code; canonical list in the brain, `11-quality/compliance.md`). Use these and never the old versions:

  | Topic | Say | Never say |
  |---|---|---|
  | Device | "Nothing stored on the device; an ephemeral identifier that rotates daily" | "no fingerprinting", "no identifier", "no device ID" |
  | Personal data | "We store nothing on the device and no data that identifies anyone. The session identifier is ephemeral: it rotates daily and, once rotated, not even we can reconstruct it. Reports are always aggregated." Legal basis for the pseudonym: Art. 6(1)(f) | "zero/no personal data", "GDPR doesn't apply", "anonymous" for the data or the identifier |
  | GDPR | "Designed to comply with the GDPR" (+ "self-assessed, not certified") | "100% GDPR compliant", "fully compliant", "guaranteed" |
  | Coverage | "We measure all the traffic you lose today to the cookie banner" | "100% data capture", "JS 98% + server-side 2%" (no server-side fallback exists) |
  | EU | "Analytics data is hosted and processed only in the EU (Dublin)" | "Schrems II clean", "no subprocessors outside the EU" (Resend is US) |
  | Payload | "Only what's needed to measure the visit" | "four variables" |
  | IPs | "We don't store IPs. To filter bots we check the IP in flight against a public list of automated-traffic IPs, and don't keep it." | "we never see/use the IP", "non-bot IPs are never retained" |
  | Consent | Audience-measurement exemption, for Sealmetrics' own analytics | "no banner needed" without that scope; **Germany**: always "our reading, not settled — check with your DPO" (DSK does not extend §25(2) TDDDG to audience measurement; reading device properties may be access under §25(1)) |

A certification held by a *vendor* may be stated as that vendor's (e.g. Stripe is PCI DSS Level 1; Anthropic is SOC 2 Type II). Never let a vendor's certification read as Sealmetrics'.

When a true claim would be weaker than the reader hopes, say the weaker true thing. Stating "we are not certified" outright is preferred over silence on pages used in due diligence — the marketing site already does this, and the docs should not contradict it.

## Verifying claims

Automated checkers exist for the two areas where docs previously drifted from reality. Run them after touching API or dashboard-UI documentation:

```bash
npm run check:api-contract && npm run check:ui-claims
```

- `check:api-contract` — every endpoint documented under `docs/api/` and `docs/lens/api/` must exist in `scripts/openapi-snapshot.json`.
- `check:ui-claims` — every dashboard route and Site Settings tab cited in docs must exist in `scripts/ui-manifest.json`.

Both refuse to invent: if a doc describes something the product does not have, they exit 1. Compliance claims have no such checker, which is exactly why the rules above are written down.

## Generated files

`static/llms.txt`, `static/llms-full.txt` and `static/docs-raw/**` are generated from `docs/` and `blog/`. After editing any doc or blog content:

```bash
npm run generate:llms
```

Commit the regenerated output alongside the source change. Two known behaviours:

- The raw mirrors are never purged, so files for deleted docs linger until noticed. Regenerating may flush drift from earlier commits that skipped this step — that is a catch-up, not a regression.
- An unclosed code fence in a `.mdx` file silently truncates that page in the generated output. If a page looks short in `llms-full.txt`, check its fences.

`prebuild` runs the FAQ schema, blog TL;DR injection and llms generation, so `npm run build` regenerates them too.

## Search

Algolia relevance depends on frontmatter. Every doc needs a `description` (used as the search snippet) and meaningful `tags` / `keywords`. Troubleshooting pages should lead with the symptom the user would type, not the internal cause.
