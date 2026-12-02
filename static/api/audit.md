---
title: "Audit Logs API"
description: "Query the audit trail of mutating actions across your organization, filterable by action type, resource, author, and date range"
canonical_url: "https://docs.sealmetrics.com/api/audit"
lang: "en"
date_generated: "2026-12-02T14:38:32.300Z"
source_hash: "8d7b4dc7d1fbaeb510bea15ed0f705da45a2649e23264e59d1d29497a955a243"
content_type: "api-reference"
owner: "engineering"
llm_priority: "critical"
source_file: "api/audit.mdx"
publisher: "Sealmetrics"
---

# Audit Logs API

Canonical page: https://docs.sealmetrics.com/api/audit

Query the audit trail of security-relevant and mutating actions. Superadmins see every entry. Any other user sees their own actions, plus the actions on the sites of organizations where they are `owner` or `admin`.

**Base path:** `/audit`

Required scope: `read`. `read` and `write` come only with a dashboard session token (JWT, `Authorization: Bearer`); API keys carry `stats:read`, not `read`, so they get `403 Forbidden` here.

---

## List Audit Logs

```http
GET /audit/logs
```

**Query Parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `action` | string | - | Filter by action type (e.g. `user.deactivated`, `channel_rule.created`) |
| `resource_type` | string | - | Filter by resource type (e.g. `user`, `account`, `channel_rule`) |
| `user_id` | integer | - | Filter by author |
| `from_date` | datetime | - | Lower bound (ISO 8601) |
| `to_date` | datetime | - | Upper bound (ISO 8601) |
| `page` | integer | `1` | Page number |
| `page_size` | integer | `50` | Items per page (1-100) |

**Response:**

```json
{
  "success": true,
  "data": {
    "logs": [
      {
        "id": 12041,
        "user_id": 7,
        "user_email": "alice@acme.com",
        "user_name": "Alice",
        "action": "channel_rule.created",
        "resource_type": "channel_rule",
        "resource_id": "412",
        "account_id": "acme",
        "details": {
          "channel_name": "Partners",
          "is_active": false
        },
        "ip_address": "203.0.113.42",
        "created_at": "2025-01-08T14:23:00Z"
      }
    ],
    "total": 1248,
    "page": 1,
    "page_size": 50,
    "total_pages": 25
  }
}
```

`details` is a free-form object whose shape depends on the action type — treat it as opaque JSON when consuming.

Action names are past tense (`<resource>.<verb>ed`). Recorded families include `user.*` (`user.created`, `user.updated`, `user.deactivated`, `user.reactivated`, `user.login`, `user.logout`, `user.password_changed`, `user.email_verified`, `user.2fa_enabled`, `user.2fa_disabled`, `user.2fa_backup_codes_regenerated`), `invitation.*` (`sent`, `resent`, `revoked`, `accepted`), `account.*` (`created`, `updated`, `deactivated`), `conversion.*`, `content_group.*`, `channel_rule.*` (`created`, `updated`, `activated`, `deleted`, `imported`), `webhook.*` (`created`, `updated`, `deleted`, `tested`), `api_token.*` (`created`, `revoked`) and `billing.*`. Resource types are `user`, `invitation`, `account`, `conversion`, `content_group`, `channel_rule`, `webhook`, `api_token` and `billing`. Segment changes are not audited.
