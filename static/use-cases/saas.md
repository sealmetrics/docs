---
title: "SaaS Application"
description: "Implementation guide for tracking a SaaS product - from landing page to trial signup, onboarding, and subscription."
canonical_url: "https://docs.sealmetrics.com/use-cases/saas"
lang: "en"
date_generated: "2026-12-02T14:38:32.300Z"
source_hash: "8a9cfc6f79206eb68d4021c6f34ffd3968e0ad59224f53922f3718ce122cc029"
content_type: "documentation"
owner: "docs"
llm_priority: "useful"
source_file: "use-cases/saas.mdx"
publisher: "Sealmetrics"
---

# SaaS Application

Canonical page: https://docs.sealmetrics.com/use-cases/saas

To track a SaaS product with Sealmetrics, add the tracking script to your marketing site and app, then instrument three event types: **pageviews** (automatic, for pricing and feature pages), **microconversions** via `sealmetrics.micro()` (plan selection, signup steps, onboarding, feature usage) and **conversions** via `sealmetrics.conv()` (trial signup, subscription, upgrade). This guide covers each step with copy-paste examples, including a Next.js implementation.

## What will you track?

| Event Type | Example | Purpose |
|------------|---------|---------|
| Pageviews | Pricing, features, blog | Traffic analysis |
| Microconversions | Plan selection, form steps | Funnel optimization |
| Conversions | Trial signup, subscription | Revenue attribution |

---

## Step 1: Basic Installation

Add the tracking script to your marketing site and app:

```html
<script src="https://t.sealmetrics.com/t.js?id=YOUR_ACCOUNT_ID" defer></script>
```

### Content Grouping for SaaS

```html
<!-- Marketing pages -->
<script src="https://t.sealmetrics.com/t.js?id=YOUR_ID&group=marketing" defer></script>

<!-- Pricing page -->
<script src="https://t.sealmetrics.com/t.js?id=YOUR_ID&group=pricing" defer></script>

<!-- Blog -->
<script src="https://t.sealmetrics.com/t.js?id=YOUR_ID&group=blog" defer></script>

<!-- Documentation -->
<script src="https://t.sealmetrics.com/t.js?id=YOUR_ID&group=docs" defer></script>

<!-- App (logged in) -->
<script src="https://t.sealmetrics.com/t.js?id=YOUR_ID&group=app" defer></script>

<!-- Onboarding -->
<script src="https://t.sealmetrics.com/t.js?id=YOUR_ID&group=onboarding" defer></script>
```

---

## Step 2: Track Pricing Page Interactions

### Plan Selection

```javascript
// Track when user clicks on a plan
document.querySelectorAll('.plan-card').forEach(function(card) {
  card.addEventListener('click', function() {
    sealmetrics.micro('select_plan', {
      plan: this.dataset.plan,  // 'starter', 'pro', 'enterprise'
      billing: document.querySelector('.billing-toggle.active').dataset.billing  // 'monthly', 'yearly'
    });
  });
});
```

### Billing Toggle

```javascript
// Track monthly/yearly toggle
document.querySelectorAll('.billing-toggle').forEach(function(toggle) {
  toggle.addEventListener('click', function() {
    sealmetrics.micro('toggle_billing', {
      selected: this.dataset.billing  // 'monthly' or 'yearly'
    });
  });
});
```

### CTA Clicks

```javascript
// Track "Start Trial" or "Get Started" clicks
document.querySelectorAll('.cta-start-trial').forEach(function(button) {
  button.addEventListener('click', function() {
    sealmetrics.micro('click_start_trial', {
      plan: this.dataset.plan,
      location: this.dataset.location  // 'hero', 'pricing', 'footer'
    });
  });
});
```

### Feature Comparison

```javascript
// Track when user opens feature comparison
document.querySelector('.compare-plans').addEventListener('click', function() {
  sealmetrics.micro('view_comparison');
});
```

---

## Step 3: Track Signup Funnel

### Multi-step Signup Form

```javascript
// Step 1: Email entered
document.querySelector('#signup-email').addEventListener('blur', function() {
  if (this.value && this.checkValidity()) {
    sealmetrics.micro('signup_step_1', {
      step: 'email_entered'
    });
  }
});

// Step 2: Password created
document.querySelector('#signup-password').addEventListener('blur', function() {
  if (this.value) {
    sealmetrics.micro('signup_step_2', {
      step: 'password_created'
    });
  }
});

// Step 3: Company info
document.querySelector('#company-form').addEventListener('submit', function() {
  sealmetrics.micro('signup_step_3', {
    step: 'company_info',
    company_size: document.querySelector('[name="company_size"]').value
  });
});

// Final: Account created (CONVERSION)
// Track on the post-signup/welcome page
sealmetrics.conv('signup', 0, {
  plan: 'trial',
  source: document.referrer.includes('pricing') ? 'pricing' : 'direct'
});
```

### Single-page Signup

```javascript
document.querySelector('#signup-form').addEventListener('submit', function(e) {
  // Track before form submits
  sealmetrics.micro('signup_submitted', {
    plan: document.querySelector('[name="plan"]').value
  });
});

// On success callback or success page
function onSignupSuccess(user) {
  sealmetrics.conv('signup', 0, {
    plan: user.plan,
    trial_days: '14'
  });
}
```

---

## Step 4: Track Onboarding

Track how users progress through onboarding to identify drop-off points.

### Onboarding Checklist

```javascript
// Generic onboarding step tracker
function trackOnboardingStep(stepName, stepNumber, data) {
  sealmetrics.micro('onboarding_' + stepName, {
    step_number: stepNumber.toString(),
    ...data
  });
}

// Step 1: Profile completed
trackOnboardingStep('profile_completed', 1, {
  has_avatar: document.querySelector('#avatar').src ? 'yes' : 'no'
});

// Step 2: First project created
trackOnboardingStep('project_created', 2, {
  project_type: projectType
});

// Step 3: Team member invited
trackOnboardingStep('team_invited', 3, {
  invites_sent: inviteCount.toString()
});

// Step 4: Integration connected
trackOnboardingStep('integration_connected', 4, {
  integration: integrationName  // 'slack', 'github', 'jira'
});

// Step 5: First action completed
trackOnboardingStep('first_action', 5, {
  action_type: actionType
});
```

### Onboarding Completed

```javascript
// When user completes all onboarding steps
sealmetrics.micro('onboarding_completed', {
  time_to_complete: calculateDays(signupDate, new Date()),
  steps_completed: '5'
});
```

### Skip Onboarding

```javascript
document.querySelector('.skip-onboarding').addEventListener('click', function() {
  sealmetrics.micro('onboarding_skipped', {
    last_step: currentStep.toString()
  });
});
```

---

## Step 5: Track Feature Usage

Track which features users engage with to understand product-market fit.

### Feature Activation

Decide "first use" on your server, not in the browser. Your app already knows whether the account has used a feature; expose that flag to the page and fire the microconversion only when it is the first time. Don't keep the flag in `localStorage` or cookies: that would store data on the visitor's device.

```javascript
// isFirstUse comes from your backend (e.g. rendered into the page
// or returned by your API), which records the first activation.
function trackFeatureActivation(featureName, isFirstUse) {
  if (isFirstUse) {
    sealmetrics.micro('feature_activated', {
      feature: featureName
    });
  }
}

// Example: the server marked 'reports' as used for the first time
trackFeatureActivation('reports', appState.firstUse.reports);
```

### Key Actions

```javascript
// Track important user actions
sealmetrics.micro('create_report', {
  report_type: reportType
});

sealmetrics.micro('export_data', {
  format: 'csv',
  rows: rowCount.toString()
});

sealmetrics.micro('invite_team_member', {
  role: memberRole
});

sealmetrics.micro('connect_integration', {
  integration: integrationName
});
```

---

## Step 6: Track Subscription Conversions

### Trial to Paid

```javascript
// When user enters payment info and subscribes
sealmetrics.conv('subscription', monthlyPrice, {
  plan: 'pro',
  billing_cycle: 'monthly',
  currency: 'USD',
  trial_days_used: trialDaysUsed.toString()
});
```

### Plan Upgrade

```javascript
// When user upgrades to a higher plan
sealmetrics.conv('upgrade', priceDifference, {
  from_plan: 'starter',
  to_plan: 'pro',
  billing_cycle: 'monthly',
  currency: 'USD'
});
```

### Plan Downgrade

```javascript
// Track downgrades for churn analysis
sealmetrics.micro('downgrade', {
  from_plan: 'pro',
  to_plan: 'starter',
  reason: selectedReason  // from exit survey
});
```

### Annual Upgrade

```javascript
// When user switches from monthly to annual
sealmetrics.conv('annual_upgrade', annualPrice, {
  plan: 'pro',
  previous_billing: 'monthly',
  savings: savingsAmount.toString(),
  currency: 'USD'
});
```

---

## Step 7: Track Churn Signals

### Cancel Flow

```javascript
// User clicks cancel
sealmetrics.micro('cancel_initiated');

// User selects reason
sealmetrics.micro('cancel_reason', {
  reason: selectedReason  // 'too_expensive', 'not_using', 'missing_feature', etc.
});

// Offer accepted (save)
sealmetrics.micro('cancel_saved', {
  offer: acceptedOffer  // 'discount', 'pause', 'downgrade'
});

// Final cancellation
sealmetrics.micro('cancel_confirmed', {
  reason: finalReason,
  days_as_customer: customerDays.toString(),
  plan: currentPlan
});
```

### Reactivation

```javascript
// When a churned user returns and subscribes again
sealmetrics.conv('reactivation', monthlyPrice, {
  plan: 'pro',
  days_churned: daysSinceCancellation.toString(),
  previous_plan: previousPlan
});
```

---

## Complete SaaS Funnel

```
┌─────────────────────────────────────────────────────────────────┐
│                      SaaS FUNNEL                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│   ACQUISITION                                                    │
│   ───────────                                                    │
│   Landing ──► Pricing ──► Select Plan ──► Start Trial           │
│   (pv)        (pv)        (micro)         (micro)               │
│                                                                  │
│   ACTIVATION                                                     │
│   ──────────                                                     │
│   Signup ──► Onboarding Steps ──► Feature Activation            │
│   (CONV)     (micro x N)          (micro)                       │
│                                                                  │
│   REVENUE                                                        │
│   ───────                                                        │
│   Trial End ──► Enter Payment ──► Subscribe                     │
│                 (micro)           (CONV)                        │
│                                                                  │
│   EXPANSION                                                      │
│   ─────────                                                      │
│   Feature Usage ──► Upgrade ──► Annual                          │
│   (micro)           (CONV)      (CONV)                          │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Example: Complete Implementation

### Marketing Site (Next.js)

```tsx
// components/PricingCard.tsx
export function PricingCard({ plan, price, billing }) {
  const handleSelect = () => {
    if (typeof sealmetrics !== 'undefined') {
      sealmetrics.micro('select_plan', {
        plan: plan,
        billing: billing,
        price: price.toString()
      });
    }
    router.push(`/signup?plan=${plan}&billing=${billing}`);
  };

  return (
    <div className="plan-card" onClick={handleSelect}>
      {/* Plan details */}
    </div>
  );
}
```

### Signup Page

```tsx
// pages/signup.tsx
export default function Signup() {
  const searchParams = useSearchParams();
  const plan = searchParams.get('plan') || 'starter';

  const handleSubmit = async (formData) => {
    try {
      const user = await createAccount(formData);

      // Track signup conversion
      if (typeof sealmetrics !== 'undefined') {
        sealmetrics.conv('signup', 0, {
          plan: plan,
          source: document.referrer.includes('pricing') ? 'pricing' : 'other'
        });
      }

      router.push('/onboarding');
    } catch (error) {
      // Handle error
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
    </form>
  );
}
```

### App Dashboard

```tsx
// components/UpgradeButton.tsx
export function UpgradeButton({ toPlan, price }) {
  const handleUpgrade = async () => {
    const result = await processUpgrade(toPlan);

    if (result.success && typeof sealmetrics !== 'undefined') {
      sealmetrics.conv('upgrade', price, {
        from_plan: currentPlan,
        to_plan: toPlan,
        billing_cycle: billingCycle,
        currency: 'USD'
      });
    }
  };

  return (
    <button onClick={handleUpgrade}>
      Upgrade to {toPlan}
    </button>
  );
}
```

---

## Which SaaS metrics should you track? {#key-metrics-to-track}

| Metric | How to Calculate | Events Needed |
|--------|------------------|---------------|
| **Visitor → Trial** | signup / entrances | pageview, signup |
| **Trial → Paid** | subscription / signup | signup, subscription |
| **Onboarding Completion** | onboarding_completed / signup | signup, onboarding_* |
| **Feature Activations** | feature_activated count, by `feature` | feature_activated |
| **Expansion Revenue** | upgrade + annual_upgrade value | upgrade, annual_upgrade |
| **Cancellations** | cancel_confirmed count (churn rate needs active subscriptions from your billing system) | cancel_confirmed |

---

## Dashboard Analysis

After implementing, analyze:

### Acquisition
- Which channels drive trial signups
- Pricing page conversion rate
- Plan preference by source

### Activation
- Onboarding completion rate
- Feature activation counts by feature

### Revenue
- Trial to paid conversion by plan
- Subscription and upgrade revenue by the channel of the converting visit
- Upgrade patterns

### Retention
- Cancellation reasons (from the cancel flow's properties)
- Reactivation counts

Sealmetrics measures visits, not users: the session identifier rotates daily, so it can't follow an account over time. Per-user metrics such as time to first value, MRR by original acquisition source or usage before churn belong in your product database or billing system.

**Note:**
- Conversions: `signup` (trial, amount 0), `subscription`, `upgrade`, `annual_upgrade` and `reactivation` with the plan price; everything in between (plan selection, onboarding steps, feature activation, cancel flow) is a microconversion.
- Key ratios: Visitor → Trial (signup / entrances), Trial → Paid (subscription / signup) and onboarding completion. For churn rate, divide cancel_confirmed by the active subscriptions in your billing system.
- Use content groups (marketing, pricing, blog, docs, app, onboarding) so acquisition and activation can be analyzed separately.

## Related documentation

- [Understanding Event Properties in Sealmetrics](/implementation/custom-properties/event-properties) — enrich signup, onboarding, and upgrade events with custom properties
- [Installation](/implementation/tracker/installation) — add the tracking script to your marketing site and app
- [Conversions Report](/reports/conversions) — analyze signups, subscriptions and upgrades by channel. The [Funnel Report](/reports/funnel) is a fixed e-commerce funnel; for trial or onboarding step sequences, use the [Stats API funnel endpoint](/api/stats#funnel-report)
- [Lead Generation](/use-cases/lead-generation) — a sibling guide for tracking demo requests and B2B forms
