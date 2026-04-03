# Active Context

**Updated:** 2026-04-03 (`/build` notifications-invalidate-debounce A5)
## Current Focus

- **Последний /build (A5):** централизованный debounce **`notifications:invalidate`** — `useDebouncedNotificationQueryInvalidation` + `invalidateNotificationListQueries` (`feed` prefix + `unreadCount`); мост в **`AppWrapper`** внутри `AppCoreProvider`; дубли на Home/Chats/Notifications убраны.
- **Ранее:** нормализация **GET/PATCH /notification/settings** (`notificationChannelSettingsNormalize.ts`); **Chats** — колокольчик; **эпик push** — заархивирован.

## Next Steps

1. **`/van`** — следующая фича из backlog (или `/reflect` по A5 при необходимости зафиксировать в reflection).

## Notes

- Handoff: `memory-bank/backend-handoff-notification-channel-settings-2026-04-03.md` обновлён под нормализатор.
