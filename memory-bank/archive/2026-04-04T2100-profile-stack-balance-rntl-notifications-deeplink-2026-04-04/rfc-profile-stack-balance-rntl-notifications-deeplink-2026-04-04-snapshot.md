# RFC: Профиль — баланс (live JSON), RNTL расширения, Notifications deep-link по `ui.actionUrl`

**Task ID:** `profile-stack-balance-rntl-notifications-deeplink-2026-04-04`  
**Date created:** 2026-04-04  
**Last synced:** 2026-04-04 (`/sync_rfc`)  
**Status:** archived (**2026-04-04**); канонический снимок и чеклист — `memory-bank/archive/2026-04-04T2100-profile-stack-balance-rntl-notifications-deeplink-2026-04-04/`  
**Complexity:** Level 2–3  
**Owner:** mobile (satib)  

**Document links**

- **task_id:** `profile-stack-balance-rntl-notifications-deeplink-2026-04-04`
- **RFC file:** `memory-bank/rfc/rfc-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md` (this file)
- **Related ADR:** `memory-bank/decisions/adr-20260326-users-service-profile-stack.md`, `memory-bank/decisions/adr-20260325-notifications-backend-integration.md`, **`memory-bank/decisions/adr-20260404-notifications-action-url-deeplink.md`** (whitelist `actionUrl` + лента + push)
- **R&D:** `memory-bank/creative/rnd-users-service-profile-stack-2026-03-26.md` (баланс); **`memory-bank/creative/rnd-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md`** (deep-link resolver vs linking-only)
- **Reflection:** `memory-bank/reflection/reflection-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md` | **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md`
- **Backend / contracts:** `memory-bank/backend-handoff-users-service-openapi-gaps-2026-04-04.md` (запрос схем **GET /users/me/balance**, **UpdateUserDto**); `memory-bank/rfc/rfc-users-service-profile-stack-2026-03-26.md` § Data Contracts (balance)
- **Related RFC (notifications):** `memory-bank/rfc/rfc-notifications-backend-integration-2026-03-25.md`, `memory-bank/rfc/rfc-notifications-global-state-push-ux-2026-04-03.md` (EC-08)
- **Feature hub:** `memory-bank/features/profile-stack-balance-rntl-notifications-deeplink-2026-04-04/README.md`
- **Product brief:** —
- **Impact map:** § Scope & Impact Analysis
- **Test matrix:** § Edge Cases & Acceptance Criteria
- **Runbook:** —
- **Engineering changelog:** `memory-bank/decisionLog.md`, `memory-bank/progress.md`
- **PR / commits:** —
- **Archive:** `memory-bank/archive/2026-04-04T2100-profile-stack-balance-rntl-notifications-deeplink-2026-04-04/README.md`

---

## Summary

Практический эпик из трёх веток (B1 ∥ B2; B3 с interim ответами Q1–Q2 в RFC + ADR-20260404):

1. **Balance:** сверить фактический JSON `GET /users/me/balance` с `UserMeBalanceResponseDto` и `mapBalanceDtoToWalletDisplay`; закрепить контракт комментарием + unit-тестами.
2. **RNTL:** расширить сценарии для `EditContacts`, `RequisitesSettings`, `Settings` (connected / flow-hooks) без дублирования уже закрытых путей delete-account.
3. **Notifications:** whitelist deep-link по `ui.actionUrl` в ленте; общий резолвер с push-tap (`PushNotificationsRuntime`); ADR после смены MVP-поведения.

---

## Business Requirements

### Goals

- Баланс/бонусы в UI согласованы с реальным ответом users-service (нет «тихих нулей» из-за имён полей).
- Регрессии профильных форм ловятся тестами.
- Разрешённые `actionUrl` ведут в целевые экраны; неразрешённые — предсказуемый fallback (без произвольной навигации).

### Non-goals

- Глобальный реестр всех deep links приложения (отдельный эпик).
- Изменение контракта notification-service на бэке в этом эпике.
- Рефакторинг `WalletContext` сверх необходимости для маппинга.

---

## Scope & Impact Analysis

### Branch A — Balance

| Область | Файлы / модули |
|--------|----------------|
| Типы | `satib/api/users/users.types.ts` |
| Маппинг | `satib/api/users/mapBalanceDtoToWalletDisplay.ts`, `mapBalanceDtoToWalletDisplay.test.ts` |
| Потребители | `satib/core/react/contexts/WalletContext.tsx`, `satib/screens/Profile/*` |
| API | `satib/api/users/usersEndpoints.ts`, существующие hooks |

**Риски:** tolerant парсинг чисел/строк сохранять; документировать реальные ключи после live JSON.

### Branch B — RNTL

| Экран | Тесты | Расширение |
|-------|-------|------------|
| EditContacts | `EditContacts.connected.test.tsx` | double submit / errors / guard по flow-hook |
| RequisitesSettings | `RequisitesSettings.connected.test.tsx` | 403 / validation / повторное сохранение |
| Settings | `Settings.connected.test.tsx` | guard без `userId`, пути вне полного дубля delete-flow |

### Branch C — Notifications deep-link

| Область | Файлы |
|--------|--------|
| VM | `notificationFeedVm.ts` |
| Selection | `useNotificationsSelection.ts` — добавить `actionUrl` / `actionLabel` в детали item |
| UI | `Notifications.connected.tsx`, `Notifications.screen.tsx`, модалка / CTA |
| Push | `PushNotificationsRuntime.tsx` |
| Новый модуль | `resolveNotificationActionUrl` (pure) + Jest |

**EC-08:** один primary outcome на жест (не модалка + navigate одновременно для одного intent).

---

## Data Contracts & Types

### API endpoints

| Метод | Путь (клиент) | Назначение | Вызывается из |
|-------|----------------|------------|----------------|
| GET | `/users/me/balance` | баланс/бонусы для Wallet/Profile | `useUserMeBalanceQuery`, `WalletContext` |

### Types

- **`UserMeBalanceResponseDto`** — `users.types.ts`; после B1.1 — эталонные ключи в комментарии или fixture теста.
- **`ui.actionUrl`** — `notification.types.ts` → VM → `NotificationsItemModel`; резолвер → `NotificationActionResolution` (см. черновик в `/generate_rfc`): `navigate` | `linking` | `none`.

---

## Edge Cases & Acceptance Criteria

### Balance

- [ ] Эталонный пример JSON зафиксирован (тест/комментарий).
- [ ] Маппер покрывает live-ключи; unit-тесты расширены.
- [ ] Ошибка сети / пустой ответ — поведение как сейчас.

### RNTL

- [ ] ≥1 новый сценарий на экран без полного дубля существующих asserts.
- [ ] Стабильные тесты; таргетный `pnpm test` green.

### Notifications

- [ ] Пустой `actionUrl` — без навигации.
- [ ] Неизвестный URL — whitelist deny, fallback.
- [ ] Известный URL — один переход; общий whitelist с push.
- [ ] Jest на резолвер; ADR обновлён после B3.

---

## User Flows & Diagrams

**Лента уведомлений (целевой):**

1. Пользователь открывает Notifications.
2. Тап по строке → mark read (как сейчас) → модалка с текстом.
3. Если `actionUrl` пуст — только модалка (MVP).
4. Если `actionUrl` распознан whitelist → CTA «Перейти» или согласованный primary action → `navigate` / `Linking` → закрыть модалку; иначе опциональная подсказка без внешней навигации.

Диаграммы: при необходимости добавить Mermaid в `memory-bank/flows/` отдельным PR.

---

## Architecture Decisions

| ID | Решение | ADR |
|----|---------|-----|
| AD-N1 | Резолвер `actionUrl` — чистая функция + тесты | → B3.5 |
| AD-N2 | Только whitelist | → B3.5 |
| AD-N3 | Один модуль политики для feed + push | → B3.5 |

Существующие ADR профиля и notifications-backend остаются базой; **новый или amend** — по завершении B3.

---

## R&D References

- `memory-bank/creative/rnd-users-service-profile-stack-2026-03-26.md` — users-service, баланс, риски OpenAPI.

---

## Execution Plan (Microtasks)

| # | Microtask | Depends on | Owner | Параллель |
|---|-----------|------------|-------|-----------|
| M1 | B1.1 Live JSON `GET /users/me/balance` или акт бэка → фиксация ключей в репо | — | mobile | с M4–M6 |
| M2 | B1.2 Обновить DTO/маппер + тесты | M1 | mobile | — |
| M3 | B1.3 Строка в `decisionLog` / ссылка на OpenAPI backlog при необходимости | M2 | mobile | — |
| M4 | B2.1 `EditContacts` RNTL расширения | — | mobile | с M1 |
| M5 | B2.2 `RequisitesSettings` RNTL | — | mobile | с M1 |
| M6 | B2.3 `Settings` RNTL (guard / errors) | — | mobile | с M1 |
| M7 | B3.1 Whitelist таблица / константа маршрутов (после Open Questions) | Open Q | mobile | — |
| M8 | B3.2 `resolveNotificationActionUrl` + Jest | M7 | mobile | — |
| M9 | B3.3 Notifications UI: CTA / поведение тапа | M8 | mobile | — |
| M10 | B3.4 `PushNotificationsRuntime` → общий резолвер/whitelist | M8 | mobile | — |
| M11 | B3.5 ADR amend или `adr-20260404-notifications-action-url-deeplink.md` | M9, M10 | mobile | — |

**Порядок работ:** M1→M2→M3; M4–M6 независимы от B3; B3 стартует после ответов на Open Questions (можно делать M1–M6 раньше).

---

## Open Questions

- [x] **Q1:** Канонический формат `ui.actionUrl` (custom scheme vs https universal vs относительные пути)?  
  **Interim v1 (2026-04-04):** приоритет **`satib:`** + относительные пути `/…`; HTTPS только с хостов из `NOTIFICATION_ACTION_URL_ALLOWED_HTTPS_HOSTS` — см. ADR-20260404.
- [x] **Q2:** Обязательный набор целей whitelist v1 (экраны/параметры)?  
  **Interim v1:** см. `resolveNotificationActionUrl.ts` + ADR-20260404 (notifications, chats, home/feed, profile, favorites, details+itemId, chat+chatId, settings, wallet, notificationssettings).

---

## Coverage Checklist

- [x] Business requirements отражены
- [x] Scope & Impact с путями модулей
- [x] Контракты balance + actionUrl описаны
- [x] Edge cases в Acceptance
- [x] Document links заполнены (— где нет артефакта)
- [x] Feature hub создан
- [x] ADR deep-link — `adr-20260404-notifications-action-url-deeplink.md` (M11)

---

## Approval

- [ ] Product / backend: Q1–Q2
- [ ] Mobile lead: primary action (тап vs CTA в модалке)
- [ ] Реализация: `/build` по микротаскам в `memory-bank/tasks.md`

---

## Appendix — пути для поиска

```
satib/api/users/users.types.ts
satib/api/users/mapBalanceDtoToWalletDisplay.ts
satib/core/react/contexts/WalletContext.tsx
satib/screens/EditContacts/*.test.tsx
satib/screens/RequisitesSettings/*.test.tsx
satib/screens/Settings/*.test.tsx
satib/screens/Notifications/
satib/core/notifications/PushNotificationsRuntime.tsx
memory-bank/decisions/adr-20260325-notifications-backend-integration.md
```
