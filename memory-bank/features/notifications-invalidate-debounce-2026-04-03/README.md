# Feature hub — `notifications-invalidate-debounce-2026-04-03`

Backlog **A5** эпика `notifications-global-state-push-ux-2026-04-03`: схлопывание частых `notifications:invalidate` для React Query.

## Links

| Артефакт | Путь |
|----------|------|
| RFC (эпик) | `memory-bank/rfc/rfc-notifications-global-state-push-ux-2026-04-03.md` |
| ADR | `memory-bank/decisions/adr-20260403-notifications-query-invalidate-debounce.md` |
| R&D | `memory-bank/creative/rnd-notifications-invalidate-debounce-2026-04-03.md` |
| Reflection | `memory-bank/reflection/reflection-notifications-invalidate-debounce-2026-04-03.md` |
| Cursor proposal | `memory-bank/reflection/cursor-update-proposal-notifications-invalidate-debounce-2026-04-03.md` |
| Код | `satib/api/notification/notificationQueriesInvalidate.ts`, `useDebouncedNotificationQueryInvalidation.ts`, `satib/wrapper/AppWrapper.tsx` |

## Engineering changelog

- Commits: `feat(satib): debounce notifications:invalidate…` (A5), `fix(satib): Notifications screen copy types…` (типы + `useMemo` deps).
