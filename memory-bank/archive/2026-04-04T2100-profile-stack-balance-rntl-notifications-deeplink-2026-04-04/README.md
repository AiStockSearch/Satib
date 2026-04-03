# TASK ARCHIVE: Профиль — баланс (live JSON), RNTL, Notifications `ui.actionUrl` deep-link

## METADATA

- **Task ID:** `profile-stack-balance-rntl-notifications-deeplink-2026-04-04`
- **Complexity:** Level 2–3
- **Dates:** plan/sync RFC 2026-04-04; build M1–M11 2026-04-04; reflect 2026-04-04; **archive 2026-04-04**
- **Archive path:** `memory-bank/archive/2026-04-04T2100-profile-stack-balance-rntl-notifications-deeplink-2026-04-04/`

## SUMMARY

Три ветки: **B1** — сверка `GET /users/me/balance` с DTO/маппером и тестами; **B2** — расширение RNTL для `EditContacts`, `RequisitesSettings`, `Settings`; **B3** — whitelist deep-link по `ui.actionUrl` для ленты уведомлений и push через единый `resolveNotificationActionUrl` + `applyNotificationActionResolution`, ADR-20260404, tertiary CTA в модалке.

## PROBLEM

Риск «тихих нулей» баланса из-за расхождения имён полей; недостаточная регрессия профильных форм; MVP уведомлений открывал `actionUrl` через `Linking` без whitelist и без общего пути с push.

## REQUIREMENTS

- Зафиксировать реальный контракт баланса (комментарии + `LIVE_BALANCE_DTO_EXAMPLE` + тесты).
- RNTL: double submit, ошибки API, guard без `me.id`, повторное сохранение requisites.
- Разрешённые `actionUrl` ведут в целевые экраны; неразрешённые — `none`; HTTPS только на доверенных хостах и известных путях.

## IMPLEMENTATION

- **B1:** `satib/api/users/users.types.ts`, `mapBalanceDtoToWalletDisplay.ts`, `mapBalanceDtoToWalletDisplay.test.ts`; handoff `backend-handoff-users-service-openapi-gaps-2026-04-04.md`.
- **B2:** `useEditContactsFlow.test.tsx`, `useRequisitesSettingsFlow.test.tsx`, `Settings.connected.test.tsx`, `useDeleteAccountAction` static import для моков.
- **B3:** `satib/core/notifications/resolveNotificationActionUrl.ts`, `applyNotificationActionResolution.ts`, `PushNotificationsRuntime.tsx`, `Notifications.connected.tsx`, `useNotificationsSelection.ts`, `ActionModal` tertiary, `Notifications.fixture.tsx` (`goActionLabel`), Lingui.

## TESTING

- **Jest:** `mapBalanceDtoToWalletDisplay.test.ts`, `useEditContactsFlow.test.tsx`, `useRequisitesSettingsFlow.test.tsx`, `Settings.connected.test.tsx`, `useDeleteAccountAction*.test.tsx`, `resolveNotificationActionUrl.test.ts`, `useNotificationsSelection.test.tsx`, `Notifications.connected.test.tsx` — green по отчёту build.
- Полный `pnpm run type-check` в `satib` может оставаться красным вне зоны эпика; см. backlog.

## LESSONS LEARNED

- Новые поля `*ScreenCopy` → сразу обновлять Cosmos `copyStub`.
- `hideModal` затем синхронный `apply` — стабильнее с RNTL + fake timers, чем `queueMicrotask`.
- Вложенный Profile stack требует явного маппинга в резолвере.

## IMPACT

- Баланс в UI согласован с фактическим JSON; профильные flow лучше защищены регрессией.
- Push и in-app лента используют один безопасный резолвер; продукт может наращивать whitelist по ADR.

## RELATED FLOW

- Приёмка уведомлений: `memory-bank/flows/notifications-epic-acceptance-qa.md` (смежно EC-08).

## SNAPSHOTS (immutable copies)

| Файл | Описание |
|------|----------|
| `reflection-profile-stack-balance-rntl-notifications-deeplink-2026-04-04-snapshot.md` | Reflection |
| `adr-20260404-notifications-action-url-deeplink-snapshot.md` | ADR (B3) |
| `rnd-profile-stack-balance-rntl-notifications-deeplink-2026-04-04-snapshot.md` | R&D |
| `cursor-update-proposal-profile-stack-balance-rntl-notifications-deeplink-2026-04-04-snapshot.md` | Cursor proposal |
| `rfc-profile-stack-balance-rntl-notifications-deeplink-2026-04-04-snapshot.md` | RFC на момент архива |
| `tasks-2026-04-04-profile-stack-bundle-snapshot.md` | Фрагмент `tasks.md` (активный блок эпика) |
| `progress-2026-04-04-profile-stack-bundle-snapshot.md` | Снимок `progress.md` на момент архива |

## REFERENCES (канонические пути)

- RFC: `memory-bank/rfc/rfc-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md`
- Reflection: `memory-bank/reflection/reflection-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md`
- ADR: `memory-bank/decisions/adr-20260404-notifications-action-url-deeplink.md`
- R&D: `memory-bank/creative/rnd-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md`
- Feature hub: `memory-bank/features/profile-stack-balance-rntl-notifications-deeplink-2026-04-04/README.md`
- Commits (репо): `50fcb9b` (feat B3 + docs), `507ce06` (reflect)
