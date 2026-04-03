- [x] **Bundle: баланс `/users/me/balance` + RNTL профильных экранов + deep-link `ui.actionUrl`** [task_id: `profile-stack-balance-rntl-notifications-deeplink-2026-04-04`; **VAN 2026-04-04**] — **Build ✅ 2026-04-04** (M1–M11) | **Reflect ✅ 2026-04-04**
  - **RFC (канон):** `memory-bank/rfc/rfc-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md` — Q1–Q2 закрыты interim v1; ADR `memory-bank/decisions/adr-20260404-notifications-action-url-deeplink.md`.
  - **Feature hub:** `memory-bank/features/profile-stack-balance-rntl-notifications-deeplink-2026-04-04/README.md`
  - **Сложность:** Level 2–3; базовые RFC/ADR: `rfc-users-service-profile-stack-2026-03-26`, `rfc-notifications-backend-integration-2026-03-25`, `rfc-notifications-global-state-push-ux-2026-04-03`.
  - **Параллель:** B1 ∥ B2; B3 — whitelist + лента + push (реализовано).
  - **Reflection:** `memory-bank/reflection/reflection-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md` | **R&D:** `memory-bank/creative/rnd-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md` | **Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md`
  - **Следующий шаг:** **`/archive`** (снимок задачи).
  - **Planning:** ✅ 2026-04-04 (`/plan`)

  ### Implementation plan (Level 2–3)

  **Цель:** (1) зафиксировать реальный контракт баланса и маппер; (2) усилить регрессию профильных форм RNTL; (3) безопасный deep-link по `ui.actionUrl` с whitelist и общим резолвером для ленты + push.

  **PR-стратегия:** **PR-A** — M1–M6. **PR-B** — M7–M11 с interim v1 по Q1–Q2 (ADR-20260404).

  **`aggregated-issues.md`:** файла нет — ориентир по приёмке: RFC § Edge Cases + `memory-bank/flows/notifications-epic-acceptance-qa.md` для зоны уведомлений.

  #### Ветка B1 — Balance (M1–M3)

  1. **M1:** Снять эталонный JSON: стендовый вызов `GET /users/me/balance` (с валидным Bearer) или экспорт из бэка. Записать **имена полей и типы** в `mapBalanceDtoToWalletDisplay.test.ts` (fixture-объект как `LIVE_BALANCE_DTO_EXAMPLE` с комментарием «источник: staging YYYY-MM-DD») и/или блок-комментарий у `UserMeBalanceResponseDto` в `users.types.ts`. Handoff для бэка уже есть: `memory-bank/backend-handoff-users-service-openapi-gaps-2026-04-04.md`.
  2. **M2:** Сверить DTO: убрать лишние фантомные поля только если уверенность 100%; иначе **оставить optional + расширить алиасы** в маппере. Обновить `mapBalanceDtoToWalletDisplay.test.ts` (новые кейсы под live). Не ломать `WalletContext` — только данные из `useUserMeBalanceQuery`.
  3. **M3:** Одна запись в `decisionLog.md` (факт сверки + дата); при изменении контракта — ссылка на закрытие shared backlog OpenAPI в `tasks.md`.

  #### Ветка B2 — RNTL (M4–M6)

  - **Паттерн:** те же провайдеры/моки, что в существующих `*.connected.test.tsx`; без `useFocusEffect` синхронных ловушек; стабильные `testID`.
  - **M4 (`EditContacts`):** прочитать `useEditContactsFlow` / connected: добавить сценарий **двойного submit** (кнопка disabled или второй вызов не уходит), **ошибка API** (StatusModal/toast), при наличии guard **без `userId`/me** — ожидаемое поведение.
  - **M5 (`RequisitesSettings`):** мок `upsert` → **403** или validation error; **повторное сохранение** после успеха (если применимо к flow); при отдельном hook-тесте — не дублировать весь экран без необходимости.
  - **M6 (`Settings`):** не дублировать полный delete-account happy-path; добавить **guard** (нет `me.id` / не открывается delete) или **ошибка списка/секции**, если есть в connected.

  #### Ветка B3 — Notifications deep-link (M7–M11) — ✅ /build 2026-04-04

  - **Q1–Q2:** interim v1 в RFC + `adr-20260404-notifications-action-url-deeplink.md`.
  - **M7–M8:** `resolveNotificationActionUrl`, `NOTIFICATION_ACTION_URL_ALLOWED_HTTPS_HOSTS`, `resolveNotificationActionUrl.test.ts`, `applyNotificationActionResolution`.
  - **M9:** `useNotificationsSelection` + модалка + tertiary «Перейти»; `hideModal` затем `apply`.
  - **M10:** `PushNotificationsRuntime` — тот же резолвер + `apply`.
  - **M11:** `adr-20260404-notifications-action-url-deeplink.md`; RFC Document links обновлён.

  **Creative / продукт (при необходимости до M9):** если не решено «тап по строке vs кнопка в модалке» — короткое решение в чате + строка в RFC User Flows; иначе `/plan creative` не требуется.

  **Валидация после `/build`:** `pnpm test` — таргетные файлы из плана + при затронутом Lingui `pnpm exec lingui extract` / compile по конвенции репо; `ReadLints` на изменённых ts/tsx.

  ### Microtasks (синхрон с RFC § Execution Plan)

  - [x] **M1** — B1.1 Live JSON `GET /users/me/balance` или акт бэка; зафиксировать ключи в репо (scope: mobile | shared) — `LIVE_BALANCE_DTO_EXAMPLE` + комментарий handoff в `mapBalanceDtoToWalletDisplay.test.ts`
  - [x] **M2** — B1.2 `UserMeBalanceResponseDto` / `mapBalanceDtoToWalletDisplay` + тесты (depends: M1) — алиас `bonuses`, комментарий в `users.types.ts`
  - [x] **M3** — B1.3 `decisionLog` / ссылка на OpenAPI backlog при необходимости (depends: M2)
  - [x] **M4** — B2.1 `EditContacts` RNTL расширения (parallel M1) — `useEditContactsFlow.test.tsx` (pending / mutate / onError / onSuccess)
  - [x] **M5** — B2.2 `RequisitesSettings` RNTL (parallel M1) — второй save → второй `mutateAsync` в `useRequisitesSettingsFlow.test.tsx`
  - [x] **M6** — B2.3 `Settings` RNTL guard / errors (parallel M1) — guard `me` без `id`; стабилизация моков navigation/core/authApi + happy-path delete
  - [x] **M7** — B3.1 Whitelist маршрутов / константа — `resolveNotificationActionUrl.ts`, хосты HTTPS
  - [x] **M8** — B3.2 `resolveNotificationActionUrl` + Jest — `resolveNotificationActionUrl.test.ts`
  - [x] **M9** — B3.3 Notifications UI CTA — tertiary в `ActionModal`, `Notifications.connected.test.tsx`
  - [x] **M10** — B3.4 `PushNotificationsRuntime` → общий резолвер + `apply`
  - [x] **M11** — B3.5 ADR — `adr-20260404-notifications-action-url-deeplink.md`
