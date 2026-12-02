---
title: "BigQuery Integration"
description: "Export your Sealmetrics data to Google BigQuery for advanced analysis."
canonical_url: "https://docs.sealmetrics.com/platform/settings/integrations/bigquery"
lang: "en"
date_generated: "2026-12-02T14:38:32.300Z"
source_hash: "6d4aa687d100a5a0776de207d159b20f78a551b19626c53c39b7b5c2b41a6da3"
content_type: "documentation"
owner: "docs"
llm_priority: "useful"
source_file: "platform/settings/integrations/bigquery.mdx"
publisher: "Sealmetrics"
---

# BigQuery Integration

Canonical page: https://docs.sealmetrics.com/platform/settings/integrations/bigquery

Export your Sealmetrics data to Google BigQuery for custom SQL analysis, machine learning, and integration with your data warehouse.

## Prerequisites

- Any Sealmetrics plan: Growth, Scale, Enterprise, or the [free tier](/api/provision#free-tier) that [Agentic Package](/integrations/agentic-package) accounts start on
- Google Cloud Platform (GCP) account
- BigQuery API enabled in GCP
- GCP service account with BigQuery permissions

## Setup Overview

1. Create a GCP service account
2. Grant BigQuery permissions
3. Generate and download credentials
4. Configure in Sealmetrics
5. Choose sync settings
6. Create the dataset and verify the export

## Step 1: Create GCP Service Account

### In Google Cloud Console

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Select your project (or create one)
3. Navigate to **IAM & Admin → Service Accounts**
4. Click **+ Create Service Account**

```
Service Account Details:
  Name: sealmetrics-export
  ID: sealmetrics-export
  Description: Service account for Sealmetrics BigQuery export
```

5. Click **Create and Continue**

## Step 2: Grant Permissions

Grant the service account BigQuery access:

```
Grant this service account access to project:

Role 1: BigQuery Data Editor
        (roles/bigquery.dataEditor)

Role 2: BigQuery Job User
        (roles/bigquery.jobUser)

[Continue]
```

Alternatively, create a custom role with these permissions:
- `bigquery.datasets.create`
- `bigquery.tables.create`
- `bigquery.tables.updateData`
- `bigquery.jobs.create`

## Step 3: Generate Credentials

1. Click on the created service account
2. Go to **Keys** tab
3. Click **Add Key → Create new key**
4. Choose **JSON** format
5. Click **Create**
6. Save the downloaded JSON file securely

```json
// Downloaded file looks like:
{
  "type": "service_account",
  "project_id": "your-project-id",
  "private_key_id": "abc123...",
  "private_key": "-----BEGIN PRIVATE KEY-----\n...",
  "client_email": "sealmetrics-export@your-project.iam.gserviceaccount.com",
  "client_id": "123456789...",
  ...
}
```

## Step 4: Configure in Sealmetrics

1. Open the site you want to export, then go to **Site Config → Integrations → BigQuery** in the sidebar
2. Upload your **Service Account JSON** key file (drag-and-drop or click to select)

When you upload the file, Sealmetrics validates that it is a Google Cloud Service Account key (`"type": "service_account"`) and automatically fills in the **GCP Project ID** from the file.

3. Confirm the GCP Project ID matches the project where the dataset should be created

## Step 5: Configure Sync Settings

### Dataset Settings

| Setting | Details |
|---------|---------|
| **GCP Project ID** | Pre-filled from your Service Account JSON |
| **Dataset Name** | Defaults to `sealmetrics`. Letters, numbers, and underscores only; must start with a letter or underscore. Created automatically if it doesn't exist. |
| **Dataset Location** | `EU (European Union)` or `US (United States)` |

Tables are created with fixed star-schema names (for example, `fact_traffic_daily`). There is no table prefix to configure.

### Sync Frequency

Choose how often Sealmetrics pushes data to BigQuery:

| Option | Behavior |
|--------|----------|
| **Hourly** | Syncs every hour |
| **Daily** | Syncs once per day (default) |
| **Manual only** | No automatic sync; you trigger it with **Sync Now** |

### Data Types to Sync

Select which datasets to export. Each maps to a dedicated BigQuery table:

| Data Type | Table | Recommended |
|-----------|-------|-------------|
| **Daily Traffic** | `fact_traffic_daily` | Yes |
| **Hourly Traffic** | `fact_traffic_hourly` (90-day retention, higher storage cost) | No |
| **Conversions** | `fact_conversions` | Yes |
| **Microconversions** | `fact_microconversions` | Yes |
| **Pages** | `fact_pages` | Yes |
| **Landing Pages** | `fact_landing_pages` | Yes |
| **Account Metadata** | `dim_accounts` | No |

The lookup table `dim_countries` and a `sync_metadata` table are always created.

### Initial Data Export

On first run, choose how much history to load:

- **Last X days** — backfill a preset (30, 60, or 90 days) or a custom number of days
- **Custom date range** — pick an explicit start and end date

After setup, data syncs automatically from today onward at the chosen frequency. You can run larger historical loads later from the **Historical Data Backfill** card.

## Step 6: Create the Dataset and Verify

1. Click **Configure BigQuery Integration** to save your configuration
2. If prompted with **Setup Required**, click **Setup Dataset** to create the dataset and tables in your project
3. Click **Sync Now** to run the first sync (historical backfills may take a while)
4. The integration dashboard shows the current status, last sync time, number of tables created, and a **Recent Sync History** card with rows and bytes synced per run

From the dashboard you can **Pause/Resume Sync**, run **Sync Now**, edit the selected data types, start a **Backfill**, or **Delete** the integration. Deleting removes the configuration from Sealmetrics but never deletes the data already in your BigQuery project.

## BigQuery Schema

Tables follow a star-schema design. Below are two of the most-used fact tables. The exact, authoritative schema for every table is also available from the integration screen.

### Daily Traffic Table (`fact_traffic_daily`)

| Column | Type | Description |
|--------|------|-------------|
| `sync_id` | STRING | Identifier of the sync that wrote the row |
| `synced_at` | TIMESTAMP | When the row was synced |
| `account_id` | STRING | Sealmetrics account (site) ID |
| `date` | DATE | Day of the metrics |
| `utm_source` | STRING | UTM source |
| `utm_medium` | STRING | UTM medium |
| `utm_campaign` | STRING | UTM campaign |
| `utm_term` | STRING | UTM term |
| `utm_content` | STRING | UTM content |
| `channel_group` | STRING | Marketing channel group |
| `country` | STRING | ISO country code |
| `device_type` | STRING | desktop/mobile/tablet |
| `browser` | STRING | Browser name |
| `os` | STRING | Operating system |
| `day_of_week` | INT64 | ISO weekday (1=Mon, 7=Sun) |
| `entrances` | INT64 | Sessions started |
| `engaged_entrances` | INT64 | Sessions with more than one pageview |
| `page_views` | INT64 | Page views |
| `microconversions` | INT64 | Microconversions |
| `conversions` | INT64 | Conversions |
| `revenue` | NUMERIC | Revenue |

Partitioned by `date`; clustered by `account_id`, `utm_source`, `country`.

### Conversions Table (`fact_conversions`)

| Column | Type | Description |
|--------|------|-------------|
| `sync_id` | STRING | Identifier of the sync that wrote the row |
| `synced_at` | TIMESTAMP | When the row was synced |
| `account_id` | STRING | Sealmetrics account (site) ID |
| `date` | DATE | Day of the conversion |
| `timestamp_utc` | TIMESTAMP | Exact event time in UTC (NULL for older events) |
| `hour` | INT64 | Hour of the event in the account timezone (0–23) |
| `conversion_type` | STRING | Conversion type/label |
| `utm_source` | STRING | Attributed source |
| `utm_medium` | STRING | Attributed medium |
| `utm_campaign` | STRING | Attributed campaign |
| `utm_term` | STRING | Attributed term |
| `utm_content` | STRING | Attributed content |
| `channel_group` | STRING | Marketing channel group |
| `country` | STRING | ISO country code |
| `device_type` | STRING | desktop/mobile/tablet |
| `browser` | STRING | Browser name |
| `os` | STRING | Operating system |
| `landing_page` | STRING | Landing page path |
| `count` | INT64 | Number of conversions |
| `amount` | NUMERIC | Per-conversion value |
| `revenue` | NUMERIC | Total revenue |
| `properties` | JSON | Custom conversion properties |

Partitioned by `date`; clustered by `account_id`, `conversion_type`, `utm_source`.

## Example Queries

Replace `your-project` and `sealmetrics` with your GCP project ID and dataset name.

### Daily Traffic Summary

```sql
SELECT
  date,
  SUM(entrances) AS entrances,
  SUM(page_views) AS page_views,
  SUM(conversions) AS conversions
FROM `your-project.sealmetrics.fact_traffic_daily`
WHERE date >= DATE_SUB(CURRENT_DATE(), INTERVAL 30 DAY)
GROUP BY date
ORDER BY date DESC
```

### Conversion Attribution

```sql
SELECT
  utm_source,
  utm_medium,
  SUM(count) AS conversions,
  SUM(revenue) AS revenue,
  SAFE_DIVIDE(SUM(revenue), SUM(count)) AS avg_order_value
FROM `your-project.sealmetrics.fact_conversions`
WHERE date >= DATE_SUB(CURRENT_DATE(), INTERVAL 30 DAY)
GROUP BY utm_source, utm_medium
ORDER BY revenue DESC
```

### Traffic by Content Grouping

```sql
SELECT
  content_grouping,
  SUM(page_views) AS page_views,
  SUM(entrances) AS entrances
FROM `your-project.sealmetrics.fact_pages`
WHERE date >= DATE_SUB(CURRENT_DATE(), INTERVAL 7 DAY)
  AND content_grouping IS NOT NULL
GROUP BY content_grouping
ORDER BY page_views DESC
```

### Custom Conversion Properties

```sql
SELECT
  JSON_VALUE(properties, '$.customer_type') AS customer_type,
  SUM(count) AS conversions,
  SUM(revenue) AS revenue
FROM `your-project.sealmetrics.fact_conversions`
WHERE date >= DATE_SUB(CURRENT_DATE(), INTERVAL 30 DAY)
GROUP BY customer_type
ORDER BY conversions DESC
```

## Troubleshooting

### "Permission Denied" Error

Verify service account has:
- BigQuery Data Editor role
- BigQuery Job User role
- Access to the correct GCP project

### Sync Not Running

1. Check the integration status is "Active" (not paused)
2. Verify credentials haven't expired
3. Check GCP project billing is active
4. Review the **Recent Sync History** card on the integration screen for failed runs and error details

### Missing Data

1. Check the date range matches expected data
2. Verify the data type you expect is selected in **Data Types to Sync**
3. Check if data is still processing (1-2 hour delay)
4. Ensure the table wasn't manually modified in BigQuery

### High Costs

To reduce BigQuery costs:
- Tables are partitioned by `date` and clustered by default — filter queries on `date` to scan less data
- Limit the initial historical backfill
- Only sync the data types you need; skip Hourly Traffic unless you need intraday analysis
- Set up BigQuery budget alerts

## Data Retention

Once data is synced to your BigQuery project, you own it and control retention. Sealmetrics only pushes data — it never deletes data from your dataset.

The only exception is the **Hourly Traffic** table (`fact_traffic_hourly`), which is created with a 90-day partition expiration to keep storage costs down. All other tables retain data indefinitely until you remove it yourself.

## Costs

### Sealmetrics

BigQuery integration is included free with every plan, the [free tier](/api/provision#free-tier) included (Growth, Scale, Enterprise and free tier).

### Google Cloud

You pay GCP directly for:
- Storage: ~$0.02/GB/month
- Queries: ~$5/TB scanned

Typical costs for mid-size site (1M events/month):
- Storage: ~$1-2/month
- Queries: Depends on usage, typically $5-20/month
