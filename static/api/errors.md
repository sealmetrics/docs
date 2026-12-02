---
title: "Error codes"
description: "Every error code the Sealmetrics API can return, with its HTTP status, what it means, and whether the request is safe to retry."
canonical_url: "https://docs.sealmetrics.com/api/errors"
lang: "en"
date_generated: "2026-12-02T14:38:32.300Z"
source_hash: "7ab56ec6d6b1ab87576d7002c29f24e45f97f4d86f007821b0e7e27009fffa5a"
content_type: "api-reference"
owner: "engineering"
llm_priority: "critical"
source_file: "api/errors.mdx"
publisher: "Sealmetrics"
---

# Error codes

Canonical page: https://docs.sealmetrics.com/api/errors

Every non-2xx response from the Sealmetrics API uses the same envelope. Branch on `error.code`, which is stable — never on `error.message`, which is written for humans and may change.

```json
{
  "error": {
    "code": "rate_limit_exceeded",
    "message": "Too many requests. Please retry after 15 seconds."
  },
  "request_id": "ae817c5b-82df-430f-83e6-10c937e4e5e4"
}
```

| Field | Description |
|---|---|
| `error.code` | Stable machine-readable identifier. Switch on this. |
| `error.message` | Human-readable description. Do not parse it. |
| `error.detail` | Optional. Structured context — field-level validation errors, quota information, and similar. |
| `request_id` | Correlation id, also returned in the `X-Request-ID` response header. Log it, and quote it in support requests. |

**Note:**
The `/oauth/*` endpoints use the RFC 6749 shape (`{"error": "...", "error_description": "..."}`) instead of this envelope, because the OAuth spec requires it. See [OAuth 2.1](/api/oauth#error-format).

## Catalogue

### Client errors

| Code | HTTP | Meaning | Retry? |
|---|---|---|---|
| `bad_request` | 400 | Malformed request or an invalid parameter combination. | No |
| `invalid_domain` | 400 | The domain is not a valid hostname. | No |
| `invalid_timezone` | 400 | Not a recognised IANA timezone. | No |
| `invalid_input` | 400 | The request contains characters the database cannot store (for example a NUL byte). | No |
| `unauthorized` | 401 | Missing, malformed, expired or unrecognised credentials, and a wrong email or password at login. Read `error.message` for the reason. | No — re-authenticate |
| `forbidden` | 403 | Authenticated, but not permitted: a missing scope (for example an API key on a `read`/`write` endpoint), another organization's resource, an unverified email at login, or a blocked subscription (see below). | No |
| `not_found` | 404 | The resource does not exist, or is not visible to these credentials. This includes an unknown `account_id`; see [the FAQ on `account_id` vs `site_id`](/api/faq). | No |
| `user_not_found` | 404 | Unknown user when granting site access. | No |
| `method_not_allowed` | 405 | Wrong HTTP verb for this path. | No |
| `conflict` | 409 | The request conflicts with current state, for example a duplicate entry. | No |
| `payload_too_large` | 413 | Request body exceeds the size limit. | No — split the request |
| `http_413` | 413 | An endpoint-specific size limit: an export over its row limit, or a channel-rule import body over 256 KB. | No — split the request |
| `validation_error` | 422 | Schema validation failed. `error.detail` is an array of `{field, message, type}`. | No |
| `rate_limit_exceeded` | 429 | Over the rate limit. Honour `Retry-After`. | **Yes** |

Two-factor login is not an error: `POST /auth/token` answers `200` with `requires_2fa: true`. See [2FA](/api/2fa).

#### Subscription and free-tier blocks

When an organization's subscription does not allow access, or a [free-tier](/api/provision#free-tier) organization has used its event quota, the API answers `403` with `error.code: "forbidden"`. The reason is in `error.message`, which carries `subscription_required` and a `block_reason` such as `free_quota_exceeded`, `no_subscription`, `canceled` or a Shopify reason (`shopify_no_plan`, `shopify_cancelled`, `shopify_frozen`). Check [`GET /subscription/status`](/api/subscription) for a structured answer.

### Server errors

| Code | HTTP | Meaning | Retry? |
|---|---|---|---|
| `internal_error` | 500 | Unhandled server error. | **Yes**, with backoff |
| `database_error` | 500 | A query failed. | **Yes**, with backoff |
| `bad_gateway` | 502 | Upstream dependency returned an invalid response. | **Yes**, with backoff |
| `database_unavailable` | 503 | A database is temporarily unreachable. Sent with `Retry-After: 30`. | **Yes** |
| `service_unavailable` | 503 | A dependency or a feature switch is unavailable. | Depends — read the message |
| `gateway_timeout` | 504 | Upstream dependency timed out. | **Yes**, with backoff — consider narrowing the date range |

### Endpoint-specific codes

Some endpoints add their own codes on top of the list above:

| Code | HTTP | Where | Meaning |
|---|---|---|---|
| `provision_unavailable` | 409 | [`POST /provision`](/api/provision) | The account could not be created. Deliberately ambiguous — it does not reveal whether the email is already registered. |
| `invalid_input` | 400 | [`POST /provision`](/api/provision) | A provisioning field failed validation. |
| `corporate_email_required` | 400 | [`POST /provision`](/api/provision) | The email uses a free or disposable mail domain. |
| `invalid_refresh_token` | 401 | `POST /auth/refresh` | The refresh token is expired or revoked. Log in again. (A request with no refresh cookie gets `401 unauthorized`.) |
| `IP_NOT_ALLOWED` | 403 | `POST /auth/token` | The request IP is not on an [IP allowlist](/api/ip-allowlist) of the user's sites. |
| `conflict` | 409 | [Channel groups](/api/channel-groups) | A draft-only mutation (`only_if_inactive=true`) was attempted on a rule that has gone live. API keys without `channel_rules:publish` get `403 forbidden` instead. |
| `dependency_failed` | — | [Batch](/api/batch) | Per-query status: a query was skipped because a `depends_on` query failed. |
| `csrf_failed` | 403 | Cookie-authenticated requests | The double-submit CSRF token is missing or does not match. Does not apply to `X-API-Key` or bearer-token requests. |

## Validation errors in detail

A `422` carries the offending fields:

```json
{
  "error": {
    "code": "validation_error",
    "message": "Request validation failed",
    "detail": [
      {"field": "query.period", "message": "Input should be a valid string", "type": "string_type"}
    ]
  },
  "request_id": "…"
}
```

`field` is the dotted path to the parameter, so you can map it straight back to your request.

## Retry policy

| Status | Retry? | How |
|---|---|---|
| `429` | Yes | Wait `Retry-After` seconds + jitter |
| `503` | Yes | Wait `Retry-After` seconds |
| `500`, `502`, `504` | Yes | Exponential backoff, capped attempts |
| `4xx` (others) | No | Fix the request first |

**Caution:**
The API does not currently accept an `Idempotency-Key` header, so retrying a failed `POST` can create a duplicate resource. Only retry a write once you have confirmed the first attempt did not take effect. See [For AI Agents](/api/for-agents#retry-policy-that-works).

```python
import random, time
import requests

RETRYABLE = {429, 500, 502, 503, 504}

def get_with_retry(url, headers, max_attempts=5):
    for attempt in range(max_attempts):
        r = requests.get(url, headers=headers, timeout=30)
        if r.status_code not in RETRYABLE:
            return r
        # Retry-After is authoritative when present (429 and 503 always send it)
        wait = float(r.headers.get("Retry-After", 2 ** attempt))
        time.sleep(wait + random.uniform(0, 1))
    r.raise_for_status()
    return r
```

## Related

- [For AI Agents](/api/for-agents) — the full agent integration guide
- [Rate Limits](/api/rate-limits) — limits per plan and the `X-RateLimit-*` headers
- [Authentication](/api/authentication) · [OAuth 2.1](/api/oauth)
- [API FAQ](/api/faq)
