# Reflection — `profile-menu-badges-live-2026-04-03`

**Task ID:** `profile-menu-badges-live-2026-04-03`  
**Сложность:** Level 1 (bug / UX: ложные одинаковые бейджи)  
**Дата:** 2026-04-03  

## Summary

На экране **Profile** у строк **«Сообщения»** и **«Уведомления»** отображались **одинаковые** зелёные бейджи с числом **5** — причина не в React Query / `notifications:invalidate`, а в **захардкоженных** `badgeCount: 5` в `satib/constants/profileMenu.ts`. Исправление: убрать константы, в **`Profile.connected`** подставить **живые** значения — число чатов с `isUnread` (тот же query key, что у хаба чатов) и `useNotificationUnreadCountQuery({ enabled: isSignedIn })`. Расширен хук **`useNotificationUnreadCountQuery`** опциональным **`enabled`**, чтобы не дергать API неавторизованным пользователям.

Дополнительно зафиксирован **agent skill** `.cursor/skills/satib-notifications/SKILL.md` — единая точка правды по inbox, шине, debounce-мосту и типичным ошибкам.

## What Went Well

- Быстрая локализация: визуальный симптом «две одинаковые пятёрки» → поиск по `badgeCount` / шаблонам меню.
- Повторное использование кэша чатов через **совпадающий** `queryKey` с `Chats.connected`.
- Тест `Profile.connected.test.tsx` дополнен **`waitFor`** и моками `getChats` / notification query.

## Challenges

- Первоначально ошибочно связывали симптом с инвалидацией RQ (A5); полезно **сначала** проверить **источник данных в UI** (константы vs connected).

## Lessons Learned

- **Шаблоны строк меню** (`PROFILE_ACTION_ROW_TEMPLATES`) — только **статичная** разметка (id, иконка, navigateTo); **числовые бейджи** не хранить там, если они не фиктивные для Cosmos.
- Любой новый **счётчик** в списках настроек/профиля — только из **connected** + явные правила `undefined` при 0 и при loading (не показывать «0» как бейдж).

## Process Improvements

- Skill **`satib-notifications`** с pathPatterns — pretooluse подхватит контекст при правках `api/notification`, `Notifications*`, `Profile.connected`, `AppWrapper`, `PushRouter`.
- В **memory-bank-feature-lifecycle** при фичах уведомлений ссылаться на skill в Document links (опционально).

## Technical Improvements

- `UseNotificationUnreadCountQueryOptions` в `useNotificationUnreadCountQuery.ts`.
- Согласованность ключей: `['chats', 'list', { filter: 'all', search: '' }]`.

## Business Insight / New Units

Пользователь видит **корректно разведённые** индикаторы непрочитанного по **чатам** и **inbox-уведомлениям** на профиле; доверие к счётчикам восстанавливается.

## New Ideas & Opportunities

- Опционально: **лёгкий индикатор загрузки** для строки сообщений, пока `getChats` не вернулся (низкий приоритет).
- Вынести в общий хук **`useChatsUnreadTotalQuery`** если счётчик понадобится ещё на одном экране.

## Risks & Vulnerabilities

| Риск | Статус |
|------|--------|
| Лишний запрос `getChats` при каждом заходе на Profile | Принято; общий кэш с Chats; при метриках — prefetch или `staleTime` |
| Расхождение фильтра чатов на хабе vs Profile | Считаем только `filter: 'all', search: ''`; при смене контракта — синхронизировать явно |

## ADR / R&D (Level 1)

Отдельный ADR не создан: решение — **убрать мок из констант + RQ в connected**; зафиксировано здесь и в `decisionLog.md` одной строкой.

## Document links

- **Skill:** `.cursor/skills/satib-notifications/SKILL.md`
- **Код:** `satib/constants/profileMenu.ts`, `satib/screens/Profile/Profile.connected.tsx`, `satib/api/notification/useNotificationUnreadCountQuery.ts`
- **Связанные ADR:** `adr-20260403-notifications-query-invalidate-debounce.md` (контекст RQ/шины; не причина бага с «5»)

## Next Steps

- **`/van`** или доработка опционального UX загрузки бейджа сообщений.
- При желании — строка в **feature hub** `notifications-invalidate-debounce` или отдельный one-liner в `features/README.md` (не обязательно).
