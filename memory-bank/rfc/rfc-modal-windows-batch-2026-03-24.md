# RFC: Modal windows batch (account/chat/notifications/promotions)

**Task ID**: `modal-windows-batch`  
**Phase**: DOCS (synced after follow-up archive)  
**Last updated**: 2026-03-24 (`/sync_rfc`, post-archive consistency pass)  
**Status**: implemented; key follow-ups (centered content-fit + aggregated smoke-runner) completed and archived

---

## Summary

Реализован пакет модальных окон в `satib/components/Modal` и их интеграция в целевые экраны:

- confirm модалки (`ActionModal`);
- статусные модалки (`StatusModal`);
- список активных продвижений (`ActivePromotionsModal`).
- список действий объявления (`ListingActionsModal`);
- список статусов объявлений (`AdvertisementStatusesModal`).

Также унифицирована внутренняя структура новых модалок под принятый modal-паттерн проекта:

- `*.types.ts`
- `*.styles.ts`
- `*.screen.tsx`
- `*.connected.tsx`
- `index.ts`

---

## Business Requirements

- Реализовать модальные сценарии по макетам и подключить их к соответствующим user flows.
- Держать все модалки в `satib/components/Modal` как reusable UI primitives.
- Обеспечить визуальную проверку в React Cosmos через `*.fixture.tsx`.
- Поддержать test stability (Jest/RNTL) и не ломать существующие modal integrations.

---

## Scope & Impact Analysis

### In scope

- Новые modal modules:
  - `satib/components/Modal/ActionModal/*`
  - `satib/components/Modal/StatusModal/*`
  - `satib/components/Modal/ActivePromotionsModal/*`
  - `satib/components/Modal/ListingActionsModal/*`
  - `satib/components/Modal/AdvertisementStatusesModal/*`
- Интеграция в экраны:
  - `satib/screens/DeleteAccount/DeleteAccount.connected.tsx`
  - `satib/screens/EditEmail/EditEmail.connected.tsx`
  - `satib/screens/RequisitesSettings/RequisitesSettings.connected.tsx`
  - `satib/screens/Notifications/Notifications.connected.tsx`
  - `satib/screens/ChatDialog/ChatDialog.connected.tsx`
  - `satib/screens/advertisement-screen/Advertisement.screen.tsx`
  - `satib/screens/advertisement-screen/Advertisement.connected.tsx`
- Контракты props:
  - `satib/types/advertisementScreen.types.ts`
- Public exports:
  - `satib/components/Modal/index.ts`

### Supporting artifacts

- Cosmos fixtures:
  - `ActionModal.fixture.tsx`
  - `StatusModal.fixture.tsx`
  - `ActivePromotionsModal.fixture.tsx`
  - `ListingActionsModal.fixture.tsx`
  - `AdvertisementStatusesModal.fixture.tsx`
- Fixture smoke tests:
  - `ActionModal.fixture.test.tsx`
  - `StatusModal.fixture.test.tsx`
  - `ActivePromotionsModal.fixture.test.tsx`
- Updated connected/screen tests with isolated modal mocks.

### Out of scope

- Полная переработка `ModalWrapper` layout mechanics для всех existing modal families.
- Централизованный analytics contract для новых модалок (open/select/close reasons).

---

## Data Contracts & Types

### `ActionModal`

- `ActionModalProps`: title/description, primary+secondary actions, optional button colors, testID prefix.
- Назначение: destructive confirmations (delete/block flows).

### `StatusModal`

- `StatusModalProps`: title/description, button label, icon type (`success | mail`), accent color.
- Назначение: one-shot success/info feedback.

### `ActivePromotionsModal`

- `PromotionItem`: `id`, `title`, `statusText`, `statusColor?`, `iconName`, `iconColor`, `iconBg`.
- `ActivePromotionsModalProps`: title, close label, items, close callback.

### `ListingActionsModal`

- `ListingActionItem`: `id`, `label`, `iconName`, optional `iconColor` / `textColor`.
- `ListingActionsModalProps`: close label, actions list, select callback.
- Применение: action sheet по карточке объявления (edit/autorenew/promotions/deactivate).

### `AdvertisementStatusesModal`

- `AdvertisementStatusStatItem`: `id`, `label`, `count`.
- `AdvertisementStatusesModalProps`: close label, status items, select callback.
- Применение: status navigation sheet из header action в экране объявлений.

---

## Edge Cases & Acceptance Criteria

### Edge Cases

- Modal not visible (`visible=false`) не рендерит контент.
- Пустой promotions list не ломает layout.
- Connected tests не должны подтягивать Reanimated/Worklets runtime напрямую.
- Fixtures должны отображаться в Cosmos index и не ломать рендерер.
- Для `ListingActionsModal` важно корректно отрабатывать цепочку переходов:
  - `promotions` -> `ActivePromotionsModal`,
  - `deactivate` -> `ActionModal`.

### Acceptance Criteria

- [x] Все новые модалки реализованы в `satib/components/Modal`.
- [x] Модалки подключены в целевые экраны.
- [x] Новые модалки имеют fixtures для React Cosmos.
- [x] Fixture smoke-tests добавлены и проходят.
- [x] Regression suite по интеграциям экранов проходит.
- [x] Lints по затронутым файлам без ошибок.

Validation:

- `pnpm test -- --runTestsByPath screens/DeleteAccount/DeleteAccount.connected.test.tsx screens/EditEmail/EditEmail.connected.test.tsx screens/RequisitesSettings/RequisitesSettings.connected.test.tsx screens/Notifications/Notifications.connected.test.tsx screens/ChatDialog/ChatDialog.connected.test.tsx screens/advertisement-screen/Advertisement.connected.test.tsx screens/advertisement-screen/Advertisement.screen.test.tsx` ✅
- `pnpm test -- --runTestsByPath components/Modal/ActionModal/ActionModal.fixture.test.tsx components/Modal/StatusModal/StatusModal.fixture.test.tsx components/Modal/ActivePromotionsModal/ActivePromotionsModal.fixture.test.tsx` ✅
- `ReadLints` for touched modal/screen/type files ✅
- `pnpm test -- Advertisement.screen.test.tsx --runInBand` ✅

---

## Execution Plan (actual, implemented)

1. Добавить три новые модалки как reusable компоненты.
2. Подключить в экраны с использованием `useModalVisible`.
3. Исправить тестовую стабильность:
   - перейти на direct imports модалок в экранах;
   - обновить Jest mocks по новым import paths.
4. Добавить Cosmos fixtures и fixture smoke tests.
5. Унифицировать структуру новых модалок под стандарт split pattern.
6. Повторно прогнать regression и lint checks.

## Execution Plan (Microtasks follow-up)

1. M1: зафиксировать contract поведения centered modal в `wrapper/Modal`.
2. M2: обновить layout в `satib/wrapper/Modal/wrapper.modal.tsx` для content-fit centered режима.
3. M3: синхронизировать стили в `satib/wrapper/Modal/styles.tsx` и связанных centered модалках.
4. M4: добавить/обновить integration tests для centered modal behavior.
5. M5: обновить fixture matrix для compact/long content centered сценариев.
6. M6: прогнать validation (target tests + lints) и синхронизировать docs state.

---

## Architecture Decisions

- Следуем принятым modal boundary decisions:
  - UI/presentation слой в `screen.tsx`,
  - defaults/normalization в `connected.tsx`,
  - public API через `index.ts`.
- Для test stability избегаем широкого barrel import в местах, где он не нужен (минимизация побочных runtime зависимостей).
- Для advertisement flow action/status sheets используется явная modal-chain orchestration на connected-слое
  (без screen-local business branching).

---

## R&D References

- `memory-bank/creative/rnd-payment-method-modal-interactions.md`
- `memory-bank/creative/rnd-universal-search-modal.md`
- `memory-bank/creative/rnd-universal-search-modal-runtime-tradeoffs.md`
- `memory-bank/creative/rnd-advertisement-sorting-modal.md`
- `memory-bank/creative/rnd-modal-windows-batch.md`
- `memory-bank/creative/rnd-modal-followup-chat-review-cosmos.md`
- `memory-bank/creative/rnd-modalwrapper-centered-content-fit.md`
- `memory-bank/creative/rnd-modal-fixtures-smoke-runner.md`

---

## Reflection & ADR Updates

- Base reflection:
  - `memory-bank/reflection/reflection-modal-windows-batch-2026-03-24.md`
- Follow-up reflection:
  - `memory-bank/reflection/reflection-modal-windows-batch-followup-2026-03-24.md`
- Centered content-fit reflection:
  - `memory-bank/reflection/reflection-modal-windows-batch-centered-content-fit-2026-03-24.md`
- Aggregated smoke-runner reflection:
  - `memory-bank/reflection/reflection-modal-fixtures-smoke-runner-2026-03-24.md`
- Base ADR:
  - `memory-bank/decisions/adr-20260324-modal-windows-batch-architecture.md`
- Follow-up ADR:
  - `memory-bank/decisions/adr-20260324-modal-followup-chat-review-cosmos.md`
- Centered content-fit ADR:
  - `memory-bank/decisions/adr-20260324-modalwrapper-centered-content-fit.md`
- Aggregated smoke-runner ADR:
  - `memory-bank/decisions/adr-20260324-modal-fixtures-smoke-runner.md`

---

## Follow-ups

- Integration tests callback behavior для `ActionModal` / `StatusModal` / `ActivePromotionsModal`.
- Unified analytics events for modal lifecycle (`open`, `confirm`, `cancel`, `close reason`).
- Chat fixtures stability:
  - заменить внешние image URLs в fixture-сценариях на локальные mock-assets.
- Reviews callback-chain coverage:
  - добавить integration test сценария `more -> report -> select reason -> submit`.
- Advertisement flow follow-up:
  - подключить реальные handlers для `ListingActionsModal`;
  - подключить реальную фильтрацию и счетчики в `AdvertisementStatusesModal`.
