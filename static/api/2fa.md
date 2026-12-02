---
title: "Two-Factor Authentication API"
description: "Manage the user's TOTP-based second factor — enable, verify at login, disable, and regenerate backup codes."
canonical_url: "https://docs.sealmetrics.com/api/2fa"
lang: "en"
date_generated: "2026-12-02T14:38:32.300Z"
source_hash: "dda47e87b536ab6adc4f57dfed65e5b4b967ec574d0a34c56ba471b61848f1ca"
content_type: "api-reference"
owner: "engineering"
llm_priority: "critical"
source_file: "api/2fa.mdx"
publisher: "Sealmetrics"
---

# Two-Factor Authentication API

Canonical page: https://docs.sealmetrics.com/api/2fa

Sealmetrics supports **TOTP-based** two-factor authentication (compatible with Google Authenticator, 1Password, Authy, Bitwarden, etc.) plus **single-use backup codes** for account recovery.

Once 2FA is enabled for a user, the standard [`POST /auth/token`](/api/authentication#obtaining-a-token) login returns a **two-step response**: it does not issue a full session, only a short-lived `two_factor_token` that the client must resolve with [`POST /2fa/verify-login`](#post-2faverify-login) before it can access the API.

**Base path:** `/2fa`

All endpoints below require a JWT session (from `/auth/token`), except `/2fa/verify-login`, which uses the `two_factor_token` returned by the initial login.

---

## GET /2fa/status

Return the current user's 2FA configuration state.

```bash
curl -X GET "https://my.sealmetrics.com/api/v1/2fa/status" \
  --cookie "sm_access_token=<jwt>"
```

**Response:**

```json
{
  "success": true,
  "data": {
    "enabled": true,
    "enabled_at": "2026-07-01T12:00:00Z",
    "backup_codes_remaining": 8
  }
}
```

| Field | Description |
|-------|-------------|
| `enabled` | 2FA is active for this user |
| `enabled_at` | When 2FA was enabled, or `null` |
| `backup_codes_remaining` | How many unused backup codes are left (starts at 10) |

---

## POST /2fa/setup

Start the enrollment flow. Requires the user's current password. Generates a fresh TOTP secret and the backup codes, and returns them with the QR code and provisioning URI. **Does not enable 2FA yet** — the user must scan the QR and then confirm a valid code via `/2fa/setup/verify` within `expires_in_minutes` (10 by default).

```bash
curl -X POST "https://my.sealmetrics.com/api/v1/2fa/setup" \
  --cookie "sm_access_token=<jwt>" \
  -H "Content-Type: application/json" \
  -d '{"password": "<current password>"}'
```

**Response:**

```json
{
  "success": true,
  "data": {
    "secret": "JBSWY3DPEHPK3PXP",
    "qr_code_data_url": "data:image/png;base64,iVBORw0KGgo...",
    "backup_codes": [
      "3F9A-0C2E-7B41-D58E",
      "..."
    ],
    "provisioning_uri": "otpauth://totp/Sealmetrics:alice@acme.com?secret=JBSWY3DPEHPK3PXP&issuer=Sealmetrics",
    "expires_in_minutes": 10
  }
}
```

`qr_code_data_url` (a base64 PNG) and `provisioning_uri` are equivalent — pick whichever your client prefers to display. The 10 `backup_codes` are returned **only here** — store them safely, they can't be retrieved later. A wrong password returns `401`; if 2FA is already on, `400`.

---

## POST /2fa/setup/verify

Complete enrollment by submitting a 6-digit code from the authenticator app. On success, 2FA is enabled. The backup codes were already returned by `/2fa/setup`.

```bash
curl -X POST "https://my.sealmetrics.com/api/v1/2fa/setup/verify" \
  --cookie "sm_access_token=<jwt>" \
  -H "Content-Type: application/json" \
  -d '{"code": "123456"}'
```

**Response:**

```json
{
  "success": true,
  "data": {
    "message": "Two-factor authentication enabled successfully"
  }
}
```

If the code is wrong, or the setup expired or was never started, the call returns `400` with the reason in `error.message`.

---

## POST /2fa/setup/cancel

Discard a pending enrollment without completing it. Useful if the user closed the QR modal.

```bash
curl -X POST "https://my.sealmetrics.com/api/v1/2fa/setup/cancel" \
  --cookie "sm_access_token=<jwt>"
```

---

## POST /2fa/verify-login

**Public endpoint used during login** — not authenticated by a full JWT, but by the short-lived `two_factor_token` (valid 5 minutes) returned by the login call when 2FA is required.

Login flow with 2FA enabled:

1. `POST /auth/token` (email + password) → `data` is `{ "requires_2fa": true, "user_id": 42, "two_factor_token": "<short-lived>", "message": "Two-factor authentication required" }` (no access token yet).
2. Prompt the user for their TOTP code (or a backup code).
3. `POST /2fa/verify-login` with the `two_factor_token` + code.
4. On success, receive the standard login response (access token in body + `sm_refresh_token` cookie).

```bash
curl -X POST "https://my.sealmetrics.com/api/v1/2fa/verify-login" \
  -H "Content-Type: application/json" \
  -d '{
    "two_factor_token": "<from-step-1>",
    "code": "123456",
    "is_backup_code": false
  }'
```

The `code` accepts either a 6-digit TOTP code **or** one of the user's backup codes (format `XXXX-XXXX-XXXX-XXXX`, 16 hexadecimal characters); set `is_backup_code: true` for a backup code. Backup codes are single-use — they're consumed on successful verification.

Rate-limited per IP. Too many wrong codes → `429`.

---

## POST /2fa/disable

Turn 2FA off. Requires the user's password + a valid TOTP code (or backup code) as final proof. Deleting the 2FA config also invalidates all backup codes.

```bash
curl -X POST "https://my.sealmetrics.com/api/v1/2fa/disable" \
  --cookie "sm_access_token=<jwt>" \
  -H "Content-Type: application/json" \
  -d '{
    "password": "<current password>",
    "code": "123456"
  }'
```

---

## POST /2fa/backup-codes/regenerate

Invalidate the existing backup codes and issue a fresh set of 10. Returned once — store them safely. Requires a valid TOTP code as proof.

```bash
curl -X POST "https://my.sealmetrics.com/api/v1/2fa/backup-codes/regenerate" \
  --cookie "sm_access_token=<jwt>" \
  -H "Content-Type: application/json" \
  -d '{"code": "123456"}'
```

**Response:**

```json
{
  "success": true,
  "data": {
    "backup_codes": [
      "A4E1-93BC-0F7D-2C68",
      "..."
    ],
    "count": 10
  }
}
```

---

## Error codes

`error.code` follows the HTTP status; the reason is in `error.message`.

| HTTP | `error.code` | Meaning |
|------|------|---------|
| 400 | `bad_request` | Wrong code during setup, disable or regeneration; setup expired or not started; 2FA already on (`/2fa/setup`) or not on |
| 401 | `unauthorized` | Wrong password (`/2fa/setup`, `/2fa/disable`); `two_factor_token` expired or invalid, or wrong code (`/2fa/verify-login`) |
| 429 | `rate_limit_exceeded` | Too many failed verification attempts |

---

## Related

- [Authentication](/api/authentication) — login flow, JWT bearer tokens, API keys.
- [Sessions](/api/authentication#session-management) — revoke devices from your account.
