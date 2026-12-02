---
title: "IP Allowlist API"
description: "Restrict API and dashboard access to allowed IPs or CIDR ranges, with bulk import/export and audit logging (Enterprise plans)"
canonical_url: "https://docs.sealmetrics.com/api/ip-allowlist"
lang: "en"
date_generated: "2026-12-02T14:38:32.300Z"
source_hash: "955c91d288160310be2682849e0fd30f7d54271ab9ec3a69b60f26f0fe511943"
content_type: "api-reference"
owner: "engineering"
llm_priority: "critical"
source_file: "api/ip-allowlist.mdx"
publisher: "Sealmetrics"
---

# IP Allowlist API

Canonical page: https://docs.sealmetrics.com/api/ip-allowlist

Restrict access to your Sealmetrics account by whitelisting specific IP addresses or CIDR ranges.

---

## Overview

IP Allowlist provides:

- Access control for API requests
- Optional dashboard login restrictions
- Support for individual IPs and CIDR ranges
- Bulk import/export of patterns
- Audit logging of access attempts

**Base path:** `/ip-allowlist`

**Note:**
IP Allowlist is available on Enterprise plans only.

**Note:**
Every `/ip-allowlist` endpoint requires the `read` scope, and changes require the `write` scope. Both come only with a dashboard session token (JWT), sent as `Authorization: Bearer <token>`. API keys carry `stats:read`, not `read`, so an API key gets `403 Forbidden` here.

---

## How It Works

When enabled:

1. Every API request is checked against the allowlist
2. Requests from non-allowed IPs receive `403 Forbidden`
3. Dashboard logins can optionally be restricted
4. All access attempts are logged for audit

---

## Settings

### Get Settings

```http
GET /ip-allowlist/settings?account_id={account_id}
```

**Response:**

```json
{
  "data": {
    "account_id": "my-site",
    "is_enabled": true,
    "enforce_for_api_tokens": true,
    "enforce_for_dashboard": false,
    "active_patterns_count": 5,
    "created_at": "2025-01-01T10:00:00Z",
    "updated_at": "2025-01-10T14:30:00Z"
  }
}
```

| Field | Description |
|-------|-------------|
| `is_enabled` | Allowlist is active |
| `enforce_for_api_tokens` | Check IPs for API token authentication |
| `enforce_for_dashboard` | Check IPs for dashboard/JWT login |
| `active_patterns_count` | Number of active patterns |

### Update Settings

```http
PUT /ip-allowlist/settings?account_id={account_id}
```

**Request Body:**

```json
{
  "is_enabled": true,
  "enforce_for_api_tokens": true,
  "enforce_for_dashboard": true
}
```

**Response:**

```json
{
  "data": {
    "account_id": "my-site",
    "is_enabled": true,
    "enforce_for_api_tokens": true,
    "enforce_for_dashboard": true,
    "active_patterns_count": 5,
    "created_at": "2025-01-01T10:00:00Z",
    "updated_at": "2025-01-10T14:30:00Z"
  }
}
```

**Warning:**

---

## IP Patterns

### List Patterns

```http
GET /ip-allowlist/patterns?account_id={account_id}
```

**Query Parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `include_inactive` | boolean | `false` | Include inactive patterns |

**Response:**

```json
{
  "data": {
    "patterns": [
      {
        "id": 1,
        "pattern": "203.0.113.0/24",
        "pattern_type": "cidr",
        "label": "Office network",
        "description": "Office network",
        "is_active": true,
        "created_by": 42,
        "created_at": "2025-01-01T10:00:00Z",
        "updated_at": "2025-01-10T14:30:00Z"
      },
      {
        "id": 2,
        "pattern": "198.51.100.50",
        "pattern_type": "ip",
        "label": "CI/CD server",
        "description": "CI/CD server",
        "is_active": true,
        "created_by": 42,
        "created_at": "2025-01-05T09:00:00Z",
        "updated_at": "2025-01-05T09:00:00Z"
      }
    ],
    "total": 5,
    "active_count": 4
  }
}
```

### Add Pattern

```http
POST /ip-allowlist/patterns?account_id={account_id}
```

**Request Body:**

```json
{
  "pattern": "203.0.113.0/24",
  "pattern_type": "cidr",
  "label": "Office network",
  "description": "Office network",
  "is_active": true
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `pattern` | string | Yes | IP address, CIDR range, or regex pattern |
| `pattern_type` | enum | No | Pattern type: `ip`, `cidr`, or `regex` (default: `ip`) |
| `label` | string | No | Human-readable label (e.g. `Office Network`) |
| `description` | string | No | Optional description |
| `is_active` | boolean | No | Enable pattern (default: true) |

**Supported Pattern Types:**

| Type | Example | Description |
|------|---------|-------------|
| `ip` | `192.168.1.100` or `2001:db8::1` | Exact IPv4 or IPv6 address |
| `cidr` | `192.168.1.0/24` or `2001:db8::/32` | IPv4 or IPv6 CIDR range |
| `regex` | `^192\.168\..*` | Regular expression matched against the client IP |

**Response (201 Created):**

```json
{
  "data": {
    "id": 3,
    "pattern": "203.0.113.0/24",
    "pattern_type": "cidr",
    "label": "Office network",
    "description": "Office network",
    "is_active": true,
    "created_by": 42,
    "created_at": "2025-01-10T15:00:00Z",
    "updated_at": "2025-01-10T15:00:00Z"
  }
}
```

### Update Pattern

```http
PATCH /ip-allowlist/patterns/{pattern_id}?account_id={account_id}
```

**Request Body:**

```json
{
  "description": "Main office network",
  "is_active": true
}
```

### Delete Pattern

```http
DELETE /ip-allowlist/patterns/{pattern_id}?account_id={account_id}
```

**Response:** 204 No Content

---

## Bulk Operations

### Add Multiple Patterns

```http
POST /ip-allowlist/patterns/bulk?account_id={account_id}
```

Up to 100 patterns per request. Each item takes the same fields as [Add Pattern](#add-pattern).

**Request Body:**

```json
{
  "patterns": [
    {"pattern": "203.0.113.0/24", "pattern_type": "cidr", "description": "Office A"},
    {"pattern": "198.51.100.0/24", "pattern_type": "cidr", "description": "Office B"},
    {"pattern": "192.0.2.50", "description": "VPN endpoint"}
  ]
}
```

**Response (201 Created):**

```json
{
  "data": {
    "success_count": 3,
    "error_count": 0,
    "errors": []
  }
}
```

`errors` lists each pattern that could not be created with its error message. The created patterns are not returned; call [List Patterns](#list-patterns) to get their IDs.

### Delete Multiple Patterns

```http
POST /ip-allowlist/patterns/bulk-delete?account_id={account_id}
```

**Request Body:**

```json
{
  "pattern_ids": [4, 5, 6]
}
```

**Response:**

```json
{
  "data": {
    "success_count": 3,
    "error_count": 0,
    "errors": []
  }
}
```

---

## Import/Export

Import and export use plain text, one pattern per line in the format `pattern|type|label`. Lines starting with `#` are comments.

### Export Patterns

```http
GET /ip-allowlist/export?account_id={account_id}
```

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `include_inactive` | boolean | `false` | Include inactive patterns |

**Response:**

```json
{
  "data": {
    "text": "# Sealmetrics IP Allowlist Export\n# Account: my-site\n# Exported: 2025-01-10T15:00:00+00:00\n# Format: pattern|type|label\n\n203.0.113.0/24|cidr|Office A\n198.51.100.0/24|cidr|Office B\n192.0.2.50|ip|VPN",
    "count": 3
  }
}
```

### Import Patterns

```http
POST /ip-allowlist/import?account_id={account_id}
```

Adds the patterns in `text` to the existing allowlist. Existing patterns are never deleted.

**Request Body:**

```json
{
  "text": "203.0.113.0/24|cidr|Office A\n198.51.100.0/24|cidr|Office B\n192.0.2.50",
  "default_pattern_type": "ip",
  "label_prefix": "Import",
  "skip_duplicates": true
}
```

| Field | Type | Description |
|-------|------|-------------|
| `text` | string | Required. Patterns, one per line (max 50,000 characters) |
| `default_pattern_type` | enum | Type for lines without one: `ip` (default), `cidr`, `regex` |
| `label_prefix` | string | Prefix for auto-generated labels on lines without a label |
| `skip_duplicates` | boolean | Skip patterns that already exist instead of reporting an error (default `true`) |

**Response:**

```json
{
  "data": {
    "success_count": 3,
    "error_count": 0,
    "errors": []
  }
}
```

---

## Validation

### Check IP Address

```http
POST /ip-allowlist/check?account_id={account_id}
```

Test if an IP would be allowed.

**Request Body:**

```json
{
  "ip_address": "203.0.113.50"
}
```

**Response:**

```json
{
  "data": {
    "ip_address": "203.0.113.50",
    "is_allowed": true,
    "matched_pattern": {
      "id": 1,
      "account_id": "my-site",
      "pattern": "203.0.113.0/24",
      "pattern_type": "cidr",
      "label": "Office network",
      "description": "Office network",
      "is_active": true,
      "created_by": 42,
      "created_at": "2025-01-01T10:00:00Z",
      "updated_at": "2025-01-10T14:30:00Z"
    },
    "allowlist_enabled": true
  }
}
```

**Response (not allowed):**

```json
{
  "data": {
    "ip_address": "198.51.100.99",
    "is_allowed": false,
    "matched_pattern": null,
    "allowlist_enabled": true
  }
}
```

`matched_pattern` is also `null` when the allowlist is disabled.

### Check Current IP

```http
GET /ip-allowlist/check-current?account_id={account_id}
```

Check if the IP you are calling from is allowed. Same response as [Check IP Address](#check-ip-address), with your IP in `ip_address`.

**Tip:**

---

## Audit Log

### Get Audit Log

```http
GET /ip-allowlist/audit?account_id={account_id}
```

View access attempts checked against the allowlist. Configuration changes are not listed here.

**Query Parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `denied_only` | boolean | `false` | Show only denied attempts |
| `limit` | integer | `100` | Number of results (max 1000) |
| `offset` | integer | `0` | Offset for pagination |

**Response:**

```json
{
  "data": {
    "attempts": [
      {
        "id": 1234,
        "account_id": "my-site",
        "user_id": 42,
        "user_email": "analyst@company.com",
        "ip_address": "198.51.100.99",
        "auth_type": "api_key",
        "access_granted": false,
        "matched_pattern_id": null,
        "matched_pattern": null,
        "user_agent": "python-requests/2.31.0",
        "created_at": "2025-01-10T14:35:00Z"
      }
    ],
    "total": 156,
    "denied_count": 12
  }
}
```

`auth_type` is `jwt` or `api_key`.

---

## Code Examples

### Python - Setup Allowlist

```python
import requests

TOKEN = "<dashboard_jwt>"
BASE_URL = "https://my.sealmetrics.com/api/v1"
ACCOUNT_ID = "my-site"
HEADERS = {"Authorization": f"Bearer {TOKEN}"}

def setup_ip_allowlist(office_cidrs, vpn_ips):
    """Configure IP allowlist with office ranges and VPN IPs."""

    # First, check whether the current IP is covered
    current = requests.get(
        f"{BASE_URL}/ip-allowlist/check-current",
        headers=HEADERS,
        params={"account_id": ACCOUNT_ID}
    ).json()["data"]

    patterns = [{"pattern": c, "pattern_type": "cidr", "description": "Office"} for c in office_cidrs]
    patterns += [{"pattern": ip, "pattern_type": "ip", "description": "VPN"} for ip in vpn_ips]

    # Add current IP if not covered
    if not current["is_allowed"]:
        patterns.append({"pattern": current["ip_address"], "pattern_type": "ip", "description": "Admin IP"})

    # Bulk add patterns
    result = requests.post(
        f"{BASE_URL}/ip-allowlist/patterns/bulk",
        headers=HEADERS,
        params={"account_id": ACCOUNT_ID},
        json={"patterns": patterns}
    ).json()["data"]
    print(f"Created {result['success_count']} patterns, {result['error_count']} errors")

    # Enable for API only (safer)
    requests.put(
        f"{BASE_URL}/ip-allowlist/settings",
        headers=HEADERS,
        params={"account_id": ACCOUNT_ID},
        json={
            "is_enabled": True,
            "enforce_for_api_tokens": True,
            "enforce_for_dashboard": False
        }
    )

# Usage
setup_ip_allowlist(
    office_cidrs=["203.0.113.0/24", "198.51.100.0/24"],
    vpn_ips=["192.0.2.10", "192.0.2.11"]
)
```

### JavaScript - Monitor Denied Access

```javascript
async function getDeniedAccess(limit = 500) {
  const response = await fetch(
    `${BASE_URL}/ip-allowlist/audit?account_id=${ACCOUNT_ID}&denied_only=true&limit=${limit}`,
    {
      headers: { Authorization: `Bearer ${TOKEN}` }
    }
  );

  const { data } = await response.json();

  // Group by IP
  const byIp = {};
  for (const attempt of data.attempts) {
    byIp[attempt.ip_address] = (byIp[attempt.ip_address] || 0) + 1;
  }

  console.log('Denied access attempts by IP:');
  for (const [ip, count] of Object.entries(byIp)) {
    console.log(`  ${ip}: ${count} attempts`);
  }

  return byIp;
}
```

### Backup and Restore

```python
def backup_allowlist(output_file):
    """Export allowlist to a text file."""
    data = requests.get(
        f"{BASE_URL}/ip-allowlist/export",
        headers=HEADERS,
        params={"account_id": ACCOUNT_ID, "include_inactive": True}
    ).json()["data"]

    with open(output_file, "w") as f:
        f.write(data["text"])

    print(f"Exported {data['count']} patterns")

def restore_allowlist(input_file):
    """Import allowlist from a text file (adds to existing patterns)."""
    with open(input_file) as f:
        text = f.read()

    result = requests.post(
        f"{BASE_URL}/ip-allowlist/import",
        headers=HEADERS,
        params={"account_id": ACCOUNT_ID},
        json={"text": text, "skip_duplicates": True}
    ).json()["data"]

    print(f"Imported: {result['success_count']}, Errors: {result['error_count']}")
```

---

## Error Codes

Errors use the standard [error envelope](/api/errors); the reason is in `error.message`.

| HTTP Code | `error.code` | Description |
|-----------|-------|-------------|
| 403 | `forbidden` | Missing scope (for example an API key) or no access to the account |
| 404 | `not_found` | Pattern ID not found |
| 409 | `conflict` | The pattern already exists |
| 422 | `validation_error` | Invalid IP, CIDR or regex for the declared `pattern_type` |

At login, a user whose IP is blocked by the allowlist of every one of their sites gets `403` with `error.code: "IP_NOT_ALLOWED"`.

---

## Best Practices

### 1. Start with API Only

Enable `enforce_for_api_tokens` first, test thoroughly, then enable `enforce_for_dashboard`.

### 2. Always Include Your IP

Before enabling, verify your current IP is covered:

```bash
curl "https://my.sealmetrics.com/api/v1/ip-allowlist/check-current?account_id=my-site" \
  -H "Authorization: Bearer <dashboard_jwt>"
```

### 3. Use CIDR for Office Networks

Instead of individual IPs, use CIDR ranges for office networks:

```
# Bad: Individual IPs
192.168.1.1
192.168.1.2
192.168.1.3

# Good: CIDR range
192.168.1.0/24
```

### 4. Monitor the Audit Log

Regularly review `access_denied` events to detect unauthorized access attempts or legitimate users being blocked.

### 5. Document Your Patterns

Use the `description` field to document what each pattern is for:

```json
{
  "pattern": "203.0.113.0/24",
  "description": "NYC Office - Floor 3-5 - Added Jan 2025"
}
```
