---
title: "Webhooks API"
description: "Receive real-time HTTP callbacks for alerts and export events, signed with HMAC-SHA256 and retried on failure (4 attempts by default)"
canonical_url: "https://docs.sealmetrics.com/api/webhooks"
lang: "en"
date_generated: "2026-12-02T14:38:32.300Z"
source_hash: "d7f81cc890d41141eef3c222134f7d51851f1b892a9adcb5ffbf947db66d0901"
content_type: "api-reference"
owner: "engineering"
llm_priority: "critical"
source_file: "api/webhooks.mdx"
publisher: "Sealmetrics"
---

# Webhooks API

Canonical page: https://docs.sealmetrics.com/api/webhooks

Receive real-time notifications when events occur in your Sealmetrics account.

## Overview

Webhooks allow you to:
- Receive instant notifications when alerts trigger
- Get notified when exports complete
- Integrate with external systems (Slack, custom apps)
- Build real-time dashboards and alerting systems

All webhooks are:
- Signed with HMAC-SHA256 for security
- Retried automatically on failure: 4 attempts by default (`max_retries: 3`), with 60 s, 300 s and 1800 s between attempts
- Logged for debugging and replay

**Note:**
Every endpoint on this page except `GET /webhooks/event-types` requires the `read` scope (reads) or the `write` scope (changes). Both come only with a dashboard session token (JWT), sent as `Authorization: Bearer <token>`. API keys carry `stats:read`, not `read`, so an API key gets `403 Forbidden` here.

---

## Endpoints

### List Webhook Endpoints

```http
GET /webhooks?account_id={account_id}
```

**Query Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `account_id` | string | Required. Account ID |
| `include_inactive` | boolean | Include disabled endpoints |
| `limit` | int | Max results (default: 50, max: 200) |
| `offset` | int | Pagination offset |

**Response:**

Each item is a full endpoint object (see [Create Webhook Endpoint](#create-webhook-endpoint)). The secret is never included.

```json
{
  "endpoints": [
    {
      "id": 12,
      "endpoint_id": "550e8400-e29b-41d4-a716-446655440000",
      "account_id": "acme",
      "name": "Slack Alerts",
      "url": "https://hooks.slack.com/services/xxx",
      "event_types": ["alert.triggered"],
      "is_active": true,
      "is_verified": true,
      "delivery_count": 156,
      "success_count": 150,
      "failure_count": 6,
      "last_delivery_at": "2025-01-10T14:30:00Z",
      "created_at": "2025-01-01T10:00:00Z"
    }
  ],
  "total": 1
}
```

---

### Create Webhook Endpoint

```http
POST /webhooks?account_id={account_id}
```

**Request Body:**

```json
{
  "name": "My Webhook",
  "url": "https://my-app.com/webhooks/sealmetrics",
  "event_types": ["alert.triggered", "export.completed"],
  "custom_headers": {
    "X-Custom-Header": "value"
  },
  "description": "Notifications for my dashboard"
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | Yes | Display name (max 255 chars) |
| `url` | string | Yes | Endpoint URL, `https://` or `http://` (max 2000 chars). Private and internal addresses are rejected |
| `event_types` | string[] | Yes | Events to subscribe to (1–10) |
| `custom_headers` | object | No | Custom headers to include (max 20). Reserved headers such as `Authorization`, `Host`, `Content-Type` or any `X-Sealmetrics-*` are rejected |
| `description` | string | No | Description for reference (max 1000 chars) |
| `filters` | object | No | Event filters: `alert_types`, `metrics`, `min_change_percentage`, `severity`, `tags` |
| `include_context` | boolean | No | Include enriched context in the payload (default `true`) |
| `max_retries` | int | No | Retries after the first attempt, 0–10 (default `3`, so 4 attempts) |
| `timeout_seconds` | int | No | Request timeout, 5–120 (default `30`) |

**Response (201 Created):**

```json
{
  "id": 12,
  "endpoint_id": "550e8400-e29b-41d4-a716-446655440000",
  "account_id": "acme",
  "name": "My Webhook",
  "url": "https://my-app.com/webhooks/sealmetrics",
  "event_types": ["alert.triggered", "export.completed"],
  "custom_headers": {"X-Custom-Header": "value"},
  "max_retries": 3,
  "timeout_seconds": 30,
  "is_active": true,
  "is_verified": false,
  "delivery_count": 0,
  "created_at": "2025-01-10T14:30:00Z"
}
```

The response does **not** include the signing secret. A secret is generated on creation, but the only call that returns one is [Rotate Webhook Secret](#rotate-webhook-secret). Call it once after creating the endpoint and store the `new_secret` it returns.

---

### Get Webhook Endpoint

```http
GET /webhooks/{endpoint_id}?account_id={account_id}
```

---

### Update Webhook Endpoint

```http
PATCH /webhooks/{endpoint_id}?account_id={account_id}
```

**Request Body:**

```json
{
  "name": "Updated Name",
  "url": "https://new-url.com/webhook",
  "event_types": ["alert.triggered"],
  "is_active": false
}
```

All fields are optional. Only provided fields are updated.

---

### Delete Webhook Endpoint

```http
DELETE /webhooks/{endpoint_id}?account_id={account_id}
```

Deletes the endpoint and all delivery history.

---

## Event Types

### List Available Event Types

```http
GET /webhooks/event-types
```

**Response:**

```json
{
  "event_types": [
    {
      "type": "alert.triggered",
      "name": "Alert Triggered",
      "description": "Fired when an anomaly alert triggers",
      "schema_url": "/api/v1/webhooks/schemas/alert.triggered"
    },
    {
      "type": "alert.resolved",
      "name": "Alert Resolved",
      "description": "Fired when an alert condition resolves"
    },
    {
      "type": "export.completed",
      "name": "Export Completed",
      "description": "Fired when a bulk export finishes"
    },
    {
      "type": "export.failed",
      "name": "Export Failed",
      "description": "Fired when a bulk export fails"
    },
    {
      "type": "goal.reached",
      "name": "Goal Reached",
      "description": "Fired when a conversion goal milestone is reached"
    }
  ]
}
```

---

## Testing

### Send Test Webhook

```http
POST /webhooks/{endpoint_id}/test?account_id={account_id}
```

Sends a test event to verify your endpoint is correctly configured.

**Request Body (optional):**

```json
{
  "event_type": "alert.triggered",
  "include_sample_context": true
}
```

**Response:**

```json
{
  "success": true,
  "delivery_id": "7f3c2a10-5b1e-4c7d-9a2f-0e6b8d4c1a23",
  "response_status_code": 200,
  "response_time_ms": 145,
  "error_type": null,
  "error_message": null,
  "signature_header": "sha256=5d41402abc4b2a76b9719d911017c592...",
  "timestamp_header": "1736519400"
}
```

The test payload has `meta.test: true` and sample data. It is not stored as a delivery.

On the first successful test (any 2xx), the endpoint is marked `is_verified: true`.

---

## Secret Rotation

### Rotate Webhook Secret

```http
POST /webhooks/{endpoint_id}/rotate-secret?account_id={account_id}
```

Generates a new secret and returns it. This is also how you obtain the secret for a new endpoint, because creation does not return it. The secret is 64 hexadecimal characters with no prefix.

**Response:**

```json
{
  "new_secret": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
  "previous_secret_expires_at": "2025-01-11T14:30:00Z",
  "secret_version": 2
}
```

**Important:** Every delivery sent after the rotation is signed with the new secret only. `previous_secret_expires_at` is informational: deliveries are never signed with the old secret, so there is no overlap window. Update your receiver right after rotating. A delivery your receiver rejects in between is retried, and each retry is signed again with the current secret.

---

## Deliveries

### List Deliveries

```http
GET /webhooks/{endpoint_id}/deliveries?account_id={account_id}
```

**Query Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `status` | string | Filter: `pending`, `processing`, `success`, `failed`, `retrying`, `dead_letter` |
| `limit` | int | Max results (default: 50) |
| `offset` | int | Pagination offset |

**Response:**

```json
{
  "deliveries": [
    {
      "id": 9876,
      "delivery_id": "550e8400-e29b-41d4-a716-446655440001",
      "endpoint_id": "550e8400-e29b-41d4-a716-446655440000",
      "event_type": "alert.triggered",
      "event_id": "0b8e7d2c-4f1a-4c39-8d5e-2a7f9c1b3e64",
      "status": "success",
      "attempt_number": 1,
      "max_attempts": 4,
      "response_status_code": 200,
      "response_time_ms": 145,
      "created_at": "2025-01-10T14:30:00Z",
      "completed_at": "2025-01-10T14:30:01Z"
    }
  ],
  "total": 156
}
```

### Get Delivery Details

```http
GET /webhooks/{endpoint_id}/deliveries/{delivery_id}?account_id={account_id}
```

Returns full delivery details including payload and response.

**Response:**

```json
{
  "id": 9876,
  "delivery_id": "550e8400-e29b-41d4-a716-446655440001",
  "event_type": "alert.triggered",
  "status": "success",
  "payload": {
    "meta": {...},
    "event": {"type": "alert.triggered", ...},
    "data": {...}
  },
  "payload_size_bytes": 1234,
  "attempt_number": 1,
  "response_status_code": 200,
  "response_body": "OK",
  "response_time_ms": 145,
  "created_at": "2025-01-10T14:30:00Z",
  "completed_at": "2025-01-10T14:30:01Z"
}
```

### Replay Delivery

```http
POST /webhooks/{endpoint_id}/deliveries/{delivery_id}/replay?account_id={account_id}
```

Replays a failed delivery with the same payload.

**Request Body (optional):**

```json
{
  "force": true
}
```

Set `force: true` to replay a delivery that already succeeded.

**Response:**

```json
{
  "success": true,
  "new_delivery_id": "550e8400-e29b-41d4-a716-446655440002",
  "message": "Delivery queued for retry"
}
```

### Bulk Replay

```http
POST /webhooks/bulk/replay?account_id={account_id}
```

Replay multiple failed deliveries at once.

**Request Body:**

```json
{
  "delivery_ids": [
    "550e8400-e29b-41d4-a716-446655440001",
    "550e8400-e29b-41d4-a716-446655440002"
  ],
  "force": false
}
```

---

## Statistics

### Get Endpoint Statistics

```http
GET /webhooks/{endpoint_id}/stats?account_id={account_id}
```

**Query Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `hours` | int | Hours to look back (default: 24, max: 720) |

**Response:**

```json
{
  "endpoint": {...},
  "stats": {
    "endpoint_id": "550e8400-e29b-41d4-a716-446655440000",
    "period_start": "2025-01-09T14:30:00Z",
    "period_end": "2025-01-10T14:30:00Z",
    "delivery_count": 156,
    "success_count": 150,
    "failure_count": 6,
    "retry_count": 4,
    "success_rate": 96.2,
    "avg_response_time_ms": 125,
    "p95_response_time_ms": 410,
    "total_payload_bytes": 192480
  },
  "recent_failures": [
    {
      "delivery_id": "550e8400-e29b-41d4-a716-446655440003",
      "event_type": "alert.triggered",
      "status": "failed",
      "error_type": "timeout",
      "error_message": "Request timed out after 30s",
      "created_at": "2025-01-10T14:00:00Z"
    }
  ]
}
```

`recent_failures` items are delivery objects, as in [List Deliveries](#list-deliveries).

---

## Webhook Payload

All webhooks are sent as HTTP POST requests with a JSON body and these headers: `X-Sealmetrics-Signature`, `X-Sealmetrics-Timestamp`, `X-Sealmetrics-Delivery-Id`, `X-Sealmetrics-Event-Type` and `User-Agent: SealMetrics-Webhook/1.0`.

```json
{
  "meta": {
    "version": "1.0",
    "schema_version": "v1",
    "delivery_id": null,
    "idempotency_key": "alert.triggered-123-1736519400",
    "timestamp": "2025-01-10T14:30:00+00:00",
    "attempt": 1,
    "max_attempts": 4
  },
  "event": {
    "type": "alert.triggered",
    "id": "0b8e7d2c-4f1a-4c39-8d5e-2a7f9c1b3e64",
    "occurred_at": "2025-01-10T14:30:00+00:00"
  },
  "account": {
    "id": "acme",
    "name": "Acme"
  },
  "data": {
    // Event-specific data
  },
  "context": {
    // Optional enriched context (when include_context is true)
  }
}
```

The `meta` block is written once when the event is queued: `meta.delivery_id` is `null` and `meta.attempt` stays `1` on retries. Use the `X-Sealmetrics-Delivery-Id` header to identify a delivery.

### Alert Triggered

`data` for `alert.triggered` and `alert.resolved`:

```json
{
  "alert": {
    "history_id": 123,
    "rule_id": 42,
    "rule_name": "Traffic Drop",
    "alert_type": "traffic_drop",
    "metric": "entrances"
  },
  "trigger": {
    "current_value": 650,
    "baseline_value": 1000,
    "change_percentage": -35.0,
    "change_direction": "decrease",
    "period": {
      "start": "2025-01-10T13:30:00+00:00",
      "end": "2025-01-10T14:30:00+00:00"
    }
  },
  "status": "active"
}
```

### Export Completed

`data` for `export.completed` (`export.failed` carries `error.message` instead of `result` and `download`):

```json
{
  "job_id": "3c9a1f2e-8b7d-4e6a-9f10-2d4c5b6a7e81",
  "export_type": "pages",
  "format": "csv",
  "date_range": {
    "start_date": "2025-01-01",
    "end_date": "2025-01-31"
  },
  "result": {
    "row_count": 15234,
    "file_size_bytes": 2456789,
    "file_size_human": "2.3 MB"
  },
  "download": {
    "url": "https://...",
    "expires_at": "2025-01-17T15:00:00+00:00"
  }
}
```

---

## Signature Verification

All webhooks include a signature header for verification:

```
X-Sealmetrics-Signature: sha256=abc123...
X-Sealmetrics-Timestamp: 1704898200
```

### Verification Steps

1. Extract the timestamp and signature from headers
2. Prepare the signed payload: `{timestamp}.{request_body}`
3. Compute HMAC-SHA256 with your webhook secret
4. Compare with the provided signature

### Python Example

```python
import hmac
import hashlib

def verify_webhook(request_body: bytes, signature: str, timestamp: str, secret: str) -> bool:
    # Prepare signed payload
    signed_payload = f"{timestamp}.{request_body.decode()}"

    # Compute expected signature
    expected = hmac.new(
        secret.encode(),
        signed_payload.encode(),
        hashlib.sha256
    ).hexdigest()

    # Extract signature value (remove 'sha256=' prefix)
    provided = signature.replace('sha256=', '')

    return hmac.compare_digest(expected, provided)
```

### Node.js Example

```javascript
const crypto = require('crypto');

function verifyWebhook(body, signature, timestamp, secret) {
  const signedPayload = `${timestamp}.${body}`;

  const expected = crypto
    .createHmac('sha256', secret)
    .update(signedPayload)
    .digest('hex');

  const provided = signature.replace('sha256=', '');

  return crypto.timingSafeEqual(
    Buffer.from(expected),
    Buffer.from(provided)
  );
}
```

---

## Best Practices

### 1. Verify Signatures

Always verify webhook signatures to ensure requests are from Sealmetrics:

```python
if not verify_webhook(request.body, request.headers['X-Sealmetrics-Signature'],
                       request.headers['X-Sealmetrics-Timestamp'], WEBHOOK_SECRET):
    return Response(status=401)
```

### 2. Respond Quickly

Return a 2xx response within 30 seconds. Process asynchronously if needed:

```python
@app.post("/webhook")
async def handle_webhook(request: Request, background_tasks: BackgroundTasks):
    # Verify signature first
    verify_webhook(...)

    # Queue for processing
    background_tasks.add_task(process_webhook, request.json())

    # Return immediately
    return {"received": True}
```

### 3. Handle Duplicates

Webhooks may be retried. Retries resend the same body, so use `event.id` for idempotency:

```python
event_id = payload["event"]["id"]
if redis.sismember("processed_events", event_id):
    return {"status": "already_processed"}

redis.sadd("processed_events", event_id)
redis.expire("processed_events", 86400 * 7)  # 7 days
```

### 4. Use HTTPS

Use HTTPS endpoints. Plain `http://` URLs are accepted, but the payload and signature then travel unencrypted.

### 5. Rotate Secrets Periodically

Rotate webhook secrets every 90 days for security:

```bash
curl -X POST "https://my.sealmetrics.com/api/v1/webhooks/{id}/rotate-secret?account_id=acme" \
  -H "Authorization: Bearer <dashboard_jwt>"
```
