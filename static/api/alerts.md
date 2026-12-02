---
title: "Alerts"
description: "Create alert rules for traffic anomaly detection with email, Slack, or webhook notifications, plus alert history and statistics"
canonical_url: "https://docs.sealmetrics.com/api/alerts"
lang: "en"
date_generated: "2026-12-02T14:38:32.300Z"
source_hash: "419ecd5546bcc5c84b06547e640e81a8bd0a7ae4a7d624ac2f16fb3a73df4919"
content_type: "api-reference"
owner: "engineering"
llm_priority: "critical"
source_file: "api/alerts.mdx"
publisher: "Sealmetrics"
---

# Alerts

Canonical page: https://docs.sealmetrics.com/api/alerts

Create alert rules to get notified when traffic anomalies occur.

## Overview

The Alerts API allows you to:
- Create rules for traffic anomaly detection
- Configure notifications (email, Slack, webhook)
- View alert history and statistics
- Acknowledge and manage triggered alerts

**Base path:** `/alerts`

**Note:**
Read endpoints (`GET /alerts/rules`, `/alerts/history`, `/alerts/stats`)
require the `read` scope. Endpoints that create, update, delete, test, or
acknowledge alerts require the `write` scope. Both scopes come only with a
dashboard session token (JWT), sent as `Authorization: Bearer <token>`.
API keys carry `stats:read`, not `read`, so an API key gets `403 Forbidden` on
every endpoint of this page, including the read ones.

---

## Alert Rules

### List Alert Rules

```http
GET /alerts/rules?account_id={account_id}
```

**Query Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `account_id` | string | Required. Account ID |
| `include_inactive` | boolean | Include disabled rules |

**Response:**

```json
{
  "rules": [
    {
      "id": 1,
      "account_id": "acme",
      "name": "Traffic Drop Alert",
      "description": "Alert when traffic drops significantly",
      "alert_type": "traffic_drop",
      "metric": "entrances",
      "condition_type": "percentage_change",
      "threshold_value": 25,
      "threshold_direction": "decrease",
      "baseline_period": "7d",
      "comparison_window": "1h",
      "custom_condition": null,
      "notify_email": true,
      "notify_slack": false,
      "notify_webhook": true,
      "email_recipients": ["alerts@company.com"],
      "slack_webhook_url": null,
      "custom_webhook_url": "https://hooks.example.com/abc",
      "cooldown_minutes": 60,
      "last_triggered_at": "2025-01-05T10:30:00Z",
      "is_active": true,
      "trigger_count": 4,
      "created_by": 12,
      "created_at": "2024-12-01T10:00:00Z",
      "updated_at": null
    }
  ],
  "total": 1
}
```

---

### Create Alert Rule

```http
POST /alerts/rules?account_id={account_id}
```

**Request Body:**

```json
{
  "name": "Conversions Drop",
  "description": "Alert when conversions drop more than 30%",
  "alert_type": "conversion_change",
  "metric": "conversions",
  "condition_type": "percentage_change",
  "threshold_value": 30,
  "threshold_direction": "decrease",
  "baseline_period": "7d",
  "comparison_window": "1h",
  "notify_email": true,
  "notify_slack": false,
  "notify_webhook": false,
  "email_recipients": ["alerts@company.com"],
  "cooldown_minutes": 60
}
```

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `name` | string | Yes | — | Rule name (1-255 chars) |
| `description` | string | No | `null` | Rule description (max 1000 chars) |
| `alert_type` | enum | No | `traffic_spike` | Type of alert |
| `metric` | enum | No | `pageviews` | Metric to monitor |
| `condition_type` | enum | No | `percentage_change` | How to detect the anomaly |
| `threshold_value` | number | No | `50.0` | Threshold value, e.g. `50` for 50% change (0–10000) |
| `threshold_direction` | enum | No | `both` | `increase`, `decrease`, or `both` |
| `baseline_period` | enum | No | `7d` | Period for baseline calculation |
| `comparison_window` | enum | No | `1h` | Window for the current value |
| `custom_condition` | object | No | `null` | Custom condition config |
| `notify_email` | boolean | No | `true` | Send email notifications |
| `notify_slack` | boolean | No | `false` | Send Slack notifications |
| `notify_webhook` | boolean | No | `false` | Send webhook notifications |
| `email_recipients` | string[] | No | `[]` | Email addresses (max 10) |
| `slack_webhook_url` | string | No | `null` | Slack webhook URL (max 500 chars) |
| `custom_webhook_url` | string | No | `null` | Custom webhook URL (max 500 chars) |
| `cooldown_minutes` | int | No | `60` | Minutes between alerts (5–1440) |

### Alert Types

| Type | Description |
|------|-------------|
| `traffic_spike` | Traffic spike |
| `traffic_drop` | Traffic drop |
| `conversion_change` | Conversion change |
| `error_rate` | Error rate |
| `source_change` | Source change |
| `goal_reached` | Goal reached |
| `custom` | Custom |

### Available Metrics

| Metric | Description |
|--------|-------------|
| `pageviews` | Total pageviews |
| `sessions` | Sessions |
| `entrances` | Session starts |
| `bounce_rate` | Bounce rate percentage |
| `conversions` | Conversion count |
| `conversion_rate` | Conversion rate |
| `custom` | Custom metric |

`visitors` is not accepted: Sealmetrics does not identify visitors, so a rule with `"metric": "visitors"` is rejected with a validation error. Use `entrances` instead.

### Condition Types

| Condition | Description |
|-----------|-------------|
| `percentage_change` | Percentage change vs baseline |
| `absolute_threshold` | Absolute threshold value |
| `std_deviation` | Standard deviation from baseline |
| `rate_of_change` | Rate of change |

### Threshold Directions

| Direction | Description |
|-----------|-------------|
| `increase` | Alert on increases only |
| `decrease` | Alert on decreases only |
| `both` | Alert on either direction |

### Baseline Periods

| Period | Description |
|--------|-------------|
| `24h` | Last 24 hours |
| `7d` | Last 7 days |
| `30d` | Last 30 days |
| `90d` | Last 90 days |

### Comparison Windows

| Window | Description |
|--------|-------------|
| `1h` | Last hour |
| `6h` | Last 6 hours |
| `24h` | Last 24 hours |

`15m` is not accepted: traffic is aggregated per hour, so a rule with `"comparison_window": "15m"` is rejected with a validation error. Use `1h` or longer.

**Response (201 Created):**

```json
{
  "id": 2,
  "account_id": "acme",
  "name": "Conversions Drop",
  "description": "Alert when conversions drop more than 30%",
  "alert_type": "conversion_change",
  "metric": "conversions",
  "condition_type": "percentage_change",
  "threshold_value": 30,
  "threshold_direction": "decrease",
  "baseline_period": "7d",
  "comparison_window": "1h",
  "custom_condition": null,
  "notify_email": true,
  "notify_slack": false,
  "notify_webhook": false,
  "email_recipients": ["alerts@company.com"],
  "slack_webhook_url": null,
  "custom_webhook_url": null,
  "cooldown_minutes": 60,
  "last_triggered_at": null,
  "is_active": true,
  "trigger_count": 0,
  "created_by": 12,
  "created_at": "2025-01-10T14:30:00Z",
  "updated_at": null
}
```

---

### Get Alert Rule

```http
GET /alerts/rules/{rule_id}?account_id={account_id}
```

---

### Update Alert Rule

```http
PATCH /alerts/rules/{rule_id}?account_id={account_id}
```

**Request Body:**

```json
{
  "name": "Updated Name",
  "threshold_value": 40,
  "is_active": false
}
```

All fields are optional. Only provided fields are updated. In addition to the
creation fields, the update accepts `is_active` (boolean) to enable or disable
the rule.

---

### Delete Alert Rule

```http
DELETE /alerts/rules/{rule_id}?account_id={account_id}
```

Returns `204 No Content` on success.

---

## Test Alert

### Test Alert Rule

```http
POST /alerts/rules/{rule_id}/test?account_id={account_id}
```

Test a rule without recording a triggered alert.

**Request Body (optional):**

```json
{
  "send_notification": false
}
```

With no body, no notification is sent. If you send a body, `send_notification`
defaults to `true`: if the rule would trigger, a real notification goes out
to the rule's channels unless you set it to `false`.

**Response:**

```json
{
  "success": true,
  "current_value": 650,
  "baseline_value": 1000,
  "would_trigger": true,
  "change_percentage": -35.0,
  "notification_sent": false,
  "message": "Rule would trigger: entrances decreased 35% vs baseline"
}
```

---

## Alert History

### Get Alert History

```http
GET /alerts/history?account_id={account_id}
```

**Query Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `account_id` | string | Required. Account ID |
| `rule_id` | int | Filter by specific rule |
| `status` | string | Filter by status |
| `limit` | int | Max results (default: 50, range 1–200) |
| `offset` | int | Pagination offset |

### Alert Statuses

| Status | Description |
|--------|-------------|
| `active` | Alert fired, awaiting acknowledgment |
| `acknowledged` | User acknowledged the alert |
| `resolved` | Alert condition no longer active |
| `false_positive` | Alert was a false positive |

**Response:**

```json
{
  "alerts": [
    {
      "id": 123,
      "rule_id": 1,
      "rule_name": "Traffic Drop Alert",
      "account_id": "acme",
      "alert_type": "traffic_drop",
      "metric": "entrances",
      "current_value": 650,
      "baseline_value": 1000,
      "change_percentage": -35.0,
      "triggered_at": "2025-01-10T10:30:00Z",
      "period_start": "2025-01-10T09:30:00Z",
      "period_end": "2025-01-10T10:30:00Z",
      "context": null,
      "notification_sent": true,
      "notification_channels": ["email"],
      "notification_error": null,
      "acknowledged_at": null,
      "acknowledged_by": null,
      "notes": null,
      "status": "active"
    }
  ],
  "total": 45
}
```

---

### Acknowledge Alert

```http
PATCH /alerts/history/{alert_id}?account_id={account_id}
```

**Request Body:**

```json
{
  "status": "acknowledged",
  "notes": "Investigating the traffic drop"
}
```

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `status` | enum | `acknowledged` | `acknowledged`, `resolved`, or `false_positive` |
| `notes` | string | `null` | Optional notes about the action taken (max 1000 chars) |

**Response:** the full alert history entry with updated status, for example:

```json
{
  "id": 123,
  "rule_id": 1,
  "rule_name": "Traffic Drop Alert",
  "account_id": "acme",
  "status": "acknowledged",
  "acknowledged_at": "2025-01-10T14:30:00Z",
  "acknowledged_by": 12,
  "notes": "Investigating the traffic drop"
}
```

---

## Statistics

### Get Alert Statistics

```http
GET /alerts/stats?account_id={account_id}
```

**Response:**

```json
{
  "active_rules": 4,
  "total_triggers_24h": 3,
  "total_triggers_7d": 12,
  "total_triggers_30d": 45,
  "unacknowledged_alerts": 3,
  "most_triggered_rule": "Traffic Drop Alert",
  "last_trigger": "2025-01-10T10:30:00Z"
}
```

| Field | Type | Description |
|-------|------|-------------|
| `active_rules` | int | Number of active rules |
| `total_triggers_24h` | int | Triggers in the last 24 hours |
| `total_triggers_7d` | int | Triggers in the last 7 days |
| `total_triggers_30d` | int | Triggers in the last 30 days |
| `unacknowledged_alerts` | int | Alerts still awaiting acknowledgment |
| `most_triggered_rule` | string | Name of the most-triggered rule |
| `last_trigger` | datetime | Timestamp of the most recent trigger |

---

## Code Examples

### Python - Create and Monitor Alerts

```python
import requests

TOKEN = "<dashboard_jwt>"  # alerts need a JWT; API keys get 403
BASE_URL = "https://my.sealmetrics.com/api/v1"
ACCOUNT_ID = "my-account"

def create_alert_rule(name: str, metric: str, threshold: int) -> dict:
    """Create a new alert rule."""
    response = requests.post(
        f"{BASE_URL}/alerts/rules",
        headers={"Authorization": f"Bearer {TOKEN}"},
        params={"account_id": ACCOUNT_ID},
        json={
            "name": name,
            "metric": metric,
            "condition_type": "percentage_change",
            "threshold_value": threshold,
            "threshold_direction": "decrease",
            "baseline_period": "7d",
            "comparison_window": "1h",
            "notify_email": True,
            "email_recipients": ["alerts@company.com"]
        }
    )
    response.raise_for_status()
    return response.json()

def get_active_alerts() -> list:
    """Get all active (unacknowledged) alerts."""
    response = requests.get(
        f"{BASE_URL}/alerts/history",
        headers={"Authorization": f"Bearer {TOKEN}"},
        params={
            "account_id": ACCOUNT_ID,
            "status": "active"
        }
    )
    response.raise_for_status()
    return response.json()["alerts"]

def acknowledge_alert(alert_id: int, notes: str):
    """Acknowledge an alert."""
    response = requests.patch(
        f"{BASE_URL}/alerts/history/{alert_id}",
        headers={"Authorization": f"Bearer {TOKEN}"},
        params={"account_id": ACCOUNT_ID},
        json={
            "status": "acknowledged",
            "notes": notes
        }
    )
    response.raise_for_status()

# Usage
rule = create_alert_rule("Traffic Alert", "entrances", 25)
print(f"Created rule: {rule['id']}")

alerts = get_active_alerts()
for alert in alerts:
    print(f"Alert: {alert['rule_name']} - {alert['change_percentage']}%")
```

### JavaScript - React Hook for Alerts

```javascript
import { useState, useEffect } from 'react';

function useAlerts(accountId) {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAlerts() {
      const response = await fetch(
        `${BASE_URL}/alerts/history?account_id=${accountId}&status=active`,
        { headers: { Authorization: `Bearer ${TOKEN}` } }
      );
      const data = await response.json();
      setAlerts(data.alerts);
      setLoading(false);
    }

    fetchAlerts();
    const interval = setInterval(fetchAlerts, 60000); // Poll every minute

    return () => clearInterval(interval);
  }, [accountId]);

  const acknowledgeAlert = async (alertId, notes) => {
    await fetch(
      `${BASE_URL}/alerts/history/${alertId}?account_id=${accountId}`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: 'acknowledged', notes })
      }
    );
    // Refresh alerts
    setAlerts(alerts.filter(a => a.id !== alertId));
  };

  return { alerts, loading, acknowledgeAlert };
}
```

---

## Best Practices

### 1. Start with Conservative Thresholds

Begin with higher thresholds to avoid alert fatigue:

```json
{
  "threshold_value": 40
}
```

Adjust lower as you understand normal traffic patterns.

### 2. Use Cooldowns to Avoid Alert Fatigue

Set a `cooldown_minutes` window so a noisy rule doesn't fire repeatedly:

```json
{
  "name": "Paid Traffic Drop",
  "cooldown_minutes": 120
}
```

### 3. Combine with Slack and Webhooks

Integrate with Slack or other tools by enabling the relevant notification
flags and providing the webhook URLs:

```json
{
  "notify_slack": true,
  "slack_webhook_url": "https://hooks.slack.com/services/...",
  "notify_webhook": true,
  "custom_webhook_url": "https://hooks.example.com/alerts"
}
```

### 4. Review and Resolve Alerts

Don't let alerts pile up:

```python
# Auto-resolve old active alerts
old_alerts = get_alerts(status="active", older_than_days=7)
for alert in old_alerts:
    acknowledge_alert(alert["id"], "Auto-resolved after 7 days")
```
