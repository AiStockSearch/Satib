# TASK ARCHIVE: Profile — живые бейджи меню (Сообщения / Уведомления)

## METADATA

- **Task ID:** `profile-menu-badges-live-2026-04-03`
- **Complexity:** Level 1 (bug / UX)
- **Dates:** реализация + reflect 2026-04-03; archive 2026-04-03
- **Archive path:** `memory-bank/archive/2026-04-03T2315-profile-menu-badges-live-2026-04-03/`

## SUMMARY

Убраны захардкоженные `badgeCount: 5` в шаблонах меню профиля; счётчики непрочитанного для строк «Сообщения» и «Уведомления» берутся из **React Query** в `Profile.connected` (чаты + `useNotificationUnreadCountQuery` с `enabled: isSignedIn`).

## PROBLEM

На экране Profile у «Сообщения» и «Уведомления» отображались **одинаковые** бейджи «5» — выглядело как сбой синхронизации API, фактически **мок в константах**.

## REQUIREMENTS

- Не показывать фиктивные числа в проде.
- Согласовать `queryKey` чатов с хабом Chats для общего кэша.
- Не вызывать API уведомлений без сессии.

## IMPLEMENTATION

- `satib/constants/profileMenu.ts` — без `badgeCount` в шаблонах действий.
- `satib/screens/Profile/Profile.connected.tsx` — `useQuery` списка чатов (`filter: 'all', search: ''`), агрегация `isUnread`; `useNotificationUnreadCountQuery({ enabled: isSignedIn })`; бейдж только при `count > 0`.
- `satib/api/notification/useNotificationUnreadCountQuery.ts` — опция `enabled`.

## TESTING

- **Jest + RNTL:** `satib/screens/Profile/Profile.connected.test.tsx` (моки `getChats` / notification, `waitFor`).
- Проверка перед архивом: `pnpm --dir satib exec jest screens/Profile/Profile.connected.test.tsx` — PASS.

## LESSONS LEARNED

- Симптом «две одинаковые цифры» сначала проверять на **источник данных** (constants vs connected), не только на invalidate RQ.
- Числовые бейджи в меню — не в статических константах шаблонов.

## IMPACT

- **UX:** корректные раздельные индикаторы чатов и inbox на Profile.
- **Perf:** дополнительный hit кэша чатов при открытии Profile (общий кэш с Chats).
- **DX:** skill `.cursor/skills/satib-notifications/SKILL.md` (вне архива, в `.cursor`).

## RELATED FLOW

- Связанный ADR (контекст RQ, не root cause бага): `memory-bank/decisions/adr-20260403-notifications-query-invalidate-debounce.md`

## REFERENCES

| Артефакт | Путь |
|----------|------|
| Reflection (оригинал) | `memory-bank/reflection/reflection-profile-menu-badges-live-2026-04-03.md` |
| Reflection (снимок) | `reflection-profile-menu-badges-live-2026-04-03.md` |
| Cursor proposal (снимок) | `cursor-update-proposal-profile-menu-badges-live-2026-04-03.md` |
| tasks / progress / activeContext | `tasks-2026-04-03-profile-menu-badges-snapshot.md`, `progress-2026-04-03-profile-menu-badges-snapshot.md`, `activeContext-2026-04-03-profile-menu-badges-snapshot.md` |
| decisionLog (reflect) | `memory-bank/decisionLog.md` — блок Reflect `profile-menu-badges-live-2026-04-03` |

## BACKLOG (из документов задачи)

- Уже в `tasks.md` [discovered-by: reflect]: loading UX для бейджа «Сообщения».
- Добавлено при архивации [discovered-by: archive]: хук `useChatsUnreadTotalQuery` при повторном использовании счётчика.
