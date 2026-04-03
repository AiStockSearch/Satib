# Backend handoff — notification channel settings (mobile contract)

**Date:** 2026-04-03  
**Task:** `notifications-settings-api-2026-04-03`  
**Client types:** `satib/api/notification/notification.types.ts` — `NotificationChannelSettingsDto` / `NotificationChannelSettingsPatchDto`

## HTTP

| Method | Path | Notes |
|--------|------|--------|
| GET | `/notification/settings` | Response body: JSON with boolean flags (camelCase on wire as implemented; if server uses snake_case, add normalizer in `notificationApi`). |
| PATCH | `/notification/settings` | Partial body; response: full current settings (mobile updates cache from response). |

## DTO (expected)

| Field | Type | Meaning |
|-------|------|---------|
| `emailEnabled` | boolean | Email channel |
| `smsEnabled` | boolean | SMS channel |
| `pushEnabled` | boolean | Push / in-app channel |

## Errors

- **404 / 501:** Mobile shows inline retry + copy; no crash.
- **4xx/5xx on PATCH:** `StatusModal` with parsed message.

## Non-goals

- Granular category toggles remain **device-local** per ADR `adr-20260326-notifications-settings-local-toggle-storage`.
- Not the same as `NotificationSettingsDto` on `GET /me` (users-service).
