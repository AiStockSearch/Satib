# TASK ARCHIVE: modal-windows-batch

## METADATA
- Task ID: `modal-windows-batch`
- Date: 2026-03-24
- Complexity: L2
- Archive path: `memory-bank/archive/2026-03-24T0315-modal-windows-batch/`
- Status: archived with follow-up backlog

## SUMMARY
Реализован пакет reusable модальных окон в `satib/components/Modal`, подключен в целевые экраны, добавлены Cosmos fixtures и smoke-tests, выполнена стабилизация тестов через direct imports и целевые mocks.

## PROBLEM
Нужно было быстро внедрить несколько модальных UX-сценариев в разных экранах без дублирования реализации и с сохранением тестовой стабильности.

## REQUIREMENTS
- Все новые модалки реализовать в `satib/components/Modal`.
- Подключить к screen flows (account/chat/notifications/advertisement).
- Добавить fixtures для React Cosmos.
- Обеспечить Jest/RNTL регрессии без runtime side-effects.

## IMPLEMENTATION
- Добавлены modal modules:
  - `ActionModal`
  - `StatusModal`
  - `ActivePromotionsModal`
  - `ListingActionsModal`
  - `AdvertisementStatusesModal`
- Выполнена интеграция в экраны:
  - `DeleteAccount`, `EditEmail`, `RequisitesSettings`, `Notifications`, `ChatDialog`, `Advertisement`.
- Структура новых модалок унифицирована:
  - `types/styles/screen/connected/index`.
- Обновлены connected/screen tests и mocks под direct modal imports.

## TESTING
- Unit/integration checks (Jest + React Native Testing Library):
  - `screens/DeleteAccount/DeleteAccount.connected.test.tsx`
  - `screens/EditEmail/EditEmail.connected.test.tsx`
  - `screens/RequisitesSettings/RequisitesSettings.connected.test.tsx`
  - `screens/Notifications/Notifications.connected.test.tsx`
  - `screens/ChatDialog/ChatDialog.connected.test.tsx`
  - `screens/advertisement-screen/Advertisement.connected.test.tsx`
  - `screens/advertisement-screen/Advertisement.screen.test.tsx`
- Fixture smoke tests:
  - `components/Modal/ActionModal/ActionModal.fixture.test.tsx`
  - `components/Modal/StatusModal/StatusModal.fixture.test.tsx`
  - `components/Modal/ActivePromotionsModal/ActivePromotionsModal.fixture.test.tsx`
- Lint verification:
  - `ReadLints` по затронутым modal/docs файлам — без ошибок.

## LESSONS LEARNED
- Для test isolation лучше использовать direct modal imports в connected/test-слое.
- Fixture + fixture smoke-test стоит включать в DoD новых reusable модалок.
- Split-структура модалок снижает стоимость сопровождения и рефакторинга.

## IMPACT
- Ускорено подключение типовых modal-сценариев в нескольких flows.
- Повышена консистентность UI/UX в аккаунте, чате, уведомлениях и объявлениях.
- Улучшена предсказуемость тестового контура для modal families.

## RELATED FLOW
- Related flow context:
  - `memory-bank/rfc/rfc-advertisement-sorting-modal-2026-03-23.md`
  - `memory-bank/rfc/rfc-profile-requisites-screen.md`

## REFERENCES
- Reflection:
  - `memory-bank/reflection/reflection-modal-windows-batch-2026-03-24.md`
- ADR:
  - `memory-bank/decisions/adr-20260324-modal-windows-batch-architecture.md`
- R&D:
  - `memory-bank/creative/rnd-modal-windows-batch.md`
- RFC:
  - `memory-bank/rfc/rfc-modal-windows-batch-2026-03-24.md`
- Cursor update proposal:
  - `memory-bank/reflection/cursor-update-proposal-modal-windows-batch.md`
