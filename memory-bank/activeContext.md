# Active Context

**Updated:** 2026-04-03 (`/reflect` profile-menu-badges-live)

## Current Focus

- **Reflection закрыт** для **`profile-menu-badges-live-2026-04-03`**: убраны мок-бейджи в `profileMenu`, живые счётчики в `Profile.connected`, опция `enabled` в `useNotificationUnreadCountQuery`; skill **`satib-notifications`**; без отдельного ADR (Level 1).

## Next Steps

1. **`/van`** — следующая фича из backlog (или закрыть optional backlog: loading state для бейджа сообщений на Profile).
2. Опционально: ссылка на skill в `AGENT.md` (см. cursor proposal).

## Notes

- Handoff: `memory-bank/backend-handoff-notification-channel-settings-2026-04-03.md` обновлён под нормализатор.
- Эпик push / A5: см. `memory-bank/reflection/reflection-notifications-invalidate-debounce-2026-04-03.md` и hub `features/notifications-invalidate-debounce-2026-04-03/`.
