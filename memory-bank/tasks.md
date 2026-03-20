# Tasks & Backlog

**Status**: 🟡 In Progress  
**Updated**: 2026-03-20

---

## Active Tasks (This Sprint)

- [x] HowToOrder: декомпозиция `HowToOrderContent` на компонентные блоки и data-module
  - RFC: `memory-bank/rfc/rfc-how-to-order-component-decomposition.md`
  - Done in:
    - `satib/screens/HowToOrder/components/HowToOrderContent.tsx`
    - `satib/screens/HowToOrder/components/HowToOrderHeader.tsx`
    - `satib/screens/HowToOrder/components/HowToOrderStepSection.tsx`
    - `satib/screens/HowToOrder/components/HowToOrderSupportCard.tsx`
    - `satib/screens/HowToOrder/components/InfoNote.tsx`
    - `satib/screens/HowToOrder/components/HowToOrder.data.ts`

- [x] Home marketing organisms: завершить миграцию композиции `HomeContent`
  - RFC: `memory-bank/rfc/rfc-home-marketing-organisms.md`
  - Reflection: `memory-bank/reflection/reflection-home-marketing-organisms-2026-03-19.md`
  - ADR: `memory-bank/decisions/adr-20260319-home-marketing-import-boundary.md`
  - R&D: `memory-bank/creative/rnd-home-marketing-organisms.md`
  - Archive: `memory-bank/archive/2026-03-19T1525-home-marketing-organisms/`
  - [x] Переключены основные блоки `HomeContent` на `Marketing*` импорты
  - [x] Незакрытые части вынесены в Backlog с тегами `[discovered-by: reflect]` / `[discovered-by: archive]`
  - [x] Добавлены тестовые артефакты по связанным блокам (`MarketingContactsBlock`, `LegalFooter`, `PrimaryCtaButton`, `NotFound/HowToOrder/Home/Favorites`):
    - `satib/components/Organisms/Marketing/MarketingContactsBlock/MarketingContactsBlock.fixture.tsx`
    - `satib/components/Organisms/Marketing/MarketingContactsBlock/MarketingContactsBlock.test.tsx`
    - `satib/components/Organisms/LegalFooter/LegalFooter.fixture.tsx`
    - `satib/components/Organisms/LegalFooter/LegalFooter.test.tsx`
    - `satib/components/Molecules/PrimaryCtaButton/PrimaryCtaButton.fixture.tsx`
    - `satib/components/Molecules/PrimaryCtaButton/PrimaryCtaButton.test.tsx`
    - `satib/screens/NotFound/components/NotFoundContent.test.tsx`
    - `satib/screens/HowToOrder/components/HowToOrderContent.test.tsx`
    - `satib/screens/Home/Home.screen.test.tsx`
    - `satib/screens/Home/Home.connected.test.tsx`
    - `satib/screens/Home/Home.integration.fixture.tsx`
    - `satib/screens/Favorites/components/WrapperFlatList.test.tsx`
    - `satib/screens/Favorites/components/SavedSearchCard.test.tsx`
    - `satib/screens/Favorites/components/FavoritesContent.test.tsx`

  - [x] Доведение composition-слоя Home: локальные `Home*Block`/карточки вынесены в global `components/Organisms/*` и `components/Molecules/*`
  - [x] Cleanup: `HomeOfferCardFeatured` без inline styles (перенос в `StyleSheet.create`), без изменений разметки

- [x] Favorites: интеграция состояний `Избранное` / `Сохраненные поиски` + empty-state
  - RFC: `memory-bank/rfc/rfc-favorites-saved-searches.md`
  - Done in:
    - `satib/screens/Favorites/index.ts`
    - `satib/screens/Favorites/Favorites.connected.tsx`
    - `satib/screens/Favorites/Favorites.screen.tsx`
    - `satib/screens/Favorites/Favorites.types.ts`
    - `satib/screens/Favorites/components/*`
    - `satib/screens/FavoritesScreen.tsx` (shim re-export)
  - Tests/Cosmos:
    - `satib/screens/Favorites/Favorites.integration.test.tsx`
    - `satib/screens/Favorites/Favorites.integration.fixture.tsx`
  - Core typing:
    - `satib/core/datastore/types.ts` (`PaymosItem`, `PaymosMeta`, `FamousSearchQuery`)
    - `satib/core/datastore/actions.ts` / `satib/core/datastore/reducer.ts`

- [x] Фикс тестовой стабильности: добавить `testID` для tabов/CTA и badge-dot в `AppBottomTabs`
  - Done in: `satib/components/AppBottomTabs/*`
- [x] Улучшить доступность CTA: `accessibilityRole/Label` у центральной кнопки
  - Done in: `satib/components/AppBottomTabs/AppBottomTabs.view.tsx`
- [x] Поднять Jest+RNTL infrastructure в `satib` (jest config/setup, babel ESM fix)
  - Done in: `satib/jest.config.cjs`, `satib/jest.setup.ts`, `satib/babel.config.js`
- [x] Добавить сквозной integration тест навигации таббара: `RootNavigator.bottomTabs.test.tsx`
  - Проверка: `cd satib && pnpm test -- RootNavigator.bottomTabs.test.tsx`
- [x] Обновить RFC единым источником правды: `memory-bank/rfc.md` через `/sync_rfc`
- [x] Badge-dot доступность: добавить `accessibilityLabel`/copy для “Чаты, новые сообщения”
  - Done in: `satib/components/AppBottomTabs/AppBottomTabsTabButton.tsx` (Lingui `t` макро)
- [x] `onLongPress` для табов (FR-5): обработчик в `AppBottomTabsTabButton` + проп в `AppBottomTabs` + проброс в `RootNavigator`
  - Done in: `satib/components/AppBottomTabs/*`, `satib/navigation/RootNavigator.tsx`
- [x] Аналитика: внедрить события `tab_press`, `cta_press`, `tab_long_press` через минимальный noop adapter
  - Done in: `satib/utils/bottomTabsAnalytics.ts`, `satib/navigation/RootNavigator.tsx`
- [x] Полная проверка: `pnpm test` + `pnpm type-check` для `satib` (включая `RootNavigator.bottomTabs.test.tsx`)
- [ ] DOCS: сформировать `/reflect` и при необходимости `/archive` для Bottom Tab Bar
  - Зависит от: того, что считаем “Done Definition” для текущей фичи (какие TBD закрываем)

- [x] Typography: зарегистрировать шрифты Inter/InterDisplay/SpaceMono и подключить в Cosmos
  - Done in: `satib/assets/fonts/*`, `satib/hooks/useFontLoader.tsx`, `satib/App.cosmos.tsx`
- [x] Typography: добавить компонент `Typography` с `variant title/h1/t/span` (SV lineHeight через `vs()`)
  - Done in: `satib/components/Typography/*`
- [x] Typography: добавить `TypographyProbe` + multi-fixture для Cosmos (Inter/InterDisplay/Mono + italic)
  - Done in: `satib/components/Typography/TypographyProbe.tsx`, `satib/components/Typography/Typography.fixture.tsx`
- [x] Cursor rules: зафиксировать правило использования `Typography` для текста
  - Done in: `.cursor/rules/isolation_rules/Core/typography-component-usage.mdc`
- [x] DOCS: `/reflect` + `/archive` для `typography-system`
  - Reflection: `memory-bank/reflection/reflection-typography-system-2026-03-18.md`
  - Archive: `memory-bank/archive/2026-03-18T2246-typography-system/`
- [x] TESTS: добавить Jest+RNTL тесты для `Typography` (fontFamily mapping + lineHeight variants)
  - Target: `satib/components/Typography/Typography.test.tsx`
- [x] REFACTOR: обновить fixtures на `Typography` (минимум `ExternalLink.fixture.tsx` убрать прямой `Text`)
  - Target: `satib/components/ExternalLink.fixture.tsx`

- [x] Auth/Security: реализовать управление access/refresh токенами (TokenManager) [discovered-by: van]
  - RFC: `memory-bank/rfc/rfc-token-management.md`
  - [x] M1. `expo-secure-store`: адаптер `SecureStorageAdapter` + storage keys (depends on none)
    - Done in: `satib/core/storage/SecureStorageAdapter.ts`
  - [x] M2. `TokenManager` (singleton): in-memory cache + single-flight refresh + idempotent clear/unauthorized (depends on M1)
    - Done in: `satib/core/auth/TokenManager.ts`
    - Tests: `satib/core/auth/TokenManager.test.ts`
  - [x] M3. `authenticatedFetch`: Authorization header + 401->refresh->retry once (depends on M2)
    - Done in: `satib/core/auth/authenticatedFetch.ts`
    - Tests: `satib/core/auth/authenticatedFetch.test.ts`
  - [x] M4. Интеграция с runtime: `TokenManager.onUnauthorized` -> `EventBus auth:unauthorized` -> `AuthProvider.signOut` (depends on M2 + Core infra `M3` EventBus)
    - Done in: `satib/wrapper/AppWrapper.tsx`
    - EventBus: `satib/core/events/EventBus.ts`, `satib/core/events/events.types.ts`
  - [x] M5. Jest tests: single-flight refresh, 401->refresh->retry, refresh-fail->logout (depends on M2 + M3)
    - Single-flight: `satib/core/auth/TokenManager.test.ts`
    - 401 -> refresh -> retry: `satib/core/auth/authenticatedFetch.test.ts`
    - refresh-fail -> logout: `satib/wrapper/authRuntime.integration.test.tsx`

- [ ] Core infra: MMKV + EventBus + Logger + SyncStorage + Context routing [discovered-by: van]
  - RFC: `memory-bank/rfc/rfc-core-infra-event-bus.md`
  - [x] M1. `react-native-mmkv`: `SyncStorage` adapter + TTL JSON workflow (depends on none)
    - Done in: `satib/core/storage/SyncStorage.ts`
    - Tests: `satib/core/storage/SyncStorage.test.ts`
  - [x] M2. `Logger`: redaction policy + `safeExecute` wrapper (try/catch) (depends on none)
    - Done in: `satib/core/logger/Logger.ts`, `satib/core/logger/ConsoleLogger.ts`
    - Tests: `satib/core/logger/Logger.test.ts`
  - [x] M3. `EventBus`: typed emitter (emit/on/once + unsubscribe) (depends on none; optional: use Logger)
    - Done in: `satib/core/events/EventBus.ts`, `satib/core/events/events.types.ts`
  - [x] M4. `DataStore`: state-machine (reducer + subscribe/dispatch + hydrate/persist controller) (depends on Core infra `M3` + Sync storage `M1` + optional Logger `M2`)
    - Done in: `satib/core/datastore/DataStore.ts`, `satib/core/datastore/reducer.ts`, `satib/core/datastore/actions.ts`, `satib/core/datastore/types.ts`
    - Tests: `satib/core/datastore/DataStore.test.ts`
  - [x] M5. `AppCoreProvider` + hooks: `useAppCore`, `useEventBusListener`, `useDataStoreSelector` (depends on `DataStore` M4 + EventBus M3)
    - Done in: `satib/core/react/AppCoreProvider.tsx`
  - [x] M6. React slice/provides: `famous` (Paymos <=150, searchQueries strings, pinnedPaymosIds) + persistence reducer->MMKV (depends on DataStore M4 + SyncStorage M1)
    - Done in: `satib/core/datastore/actions.ts`, `satib/core/datastore/reducer.ts`, `satib/core/react/contexts/FamousContext.tsx`
    - Tests: `satib/core/react/contexts/FamousContext.test.tsx`, `satib/core/datastore/DataStore.test.ts`
  - [x] M7. `PushRouter` (stub) + интеграция реакторами EventBus -> DataStore dispatch (payload JSON-safe + `chatId`) (depends on EventBus M3 + DataStore M4 + Famous actions M6)
    - Done in: `satib/core/push/PushRouter.ts`, `satib/core/react/AppCoreProvider.tsx`, `satib/core/events/events.types.ts`
    - Tests: `satib/core/push/PushRouter.test.ts`, `satib/core/react/AppCoreProvider.reactors.test.tsx`
  - [x] M8. `WebSocketManager` (MVP skeleton) + ws->EventBus->DataStore wiring (depends on EventBus M3 + DataStore M4)
    - Done in: `satib/core/ws/WebSocketManager.ts`, `satib/core/react/AppCoreProvider.tsx`, `satib/core/events/events.types.ts`
    - Tests: `satib/core/ws/WebSocketManager.test.ts`

---

## Backlog (Future Sprints)

- [ ] Bottom Tab Bar: бизнес-требования и UX-спека по Figma [discovered-by: van]
  - Source: `VU2YpVZH2OsU3ehg9H7CJN` node `2102:75679`
  - Требования: 4 таба + центральная CTA-кнопка “Разместить объявление”
  - Состояния: default/active + индикатор (badge-dot) для “Чаты”
  - A11y: роли/лейблы, selected-state, hitSlop ≥ 8, safe-area
  - Навигация: повторный тап по активному табу (scroll-to-top / reset) — TBD
  - Аналитика: события tap(tab_id), tap(create_listing), longPress(tab_id) — TBD

- [x] Home: убрать cross-feature dependency `HomeContent -> NotFoundFooter` (scope: mobile, priority: high) [discovered-by: reflect, archive]
- [ ] Home: добавить `.maestro/home_content_primary_flow.yaml` (scope: tests, priority: medium) [discovered-by: reflect, archive]
- [x] MarketingContactsBlock: покрыть fixture/test сценарии 0/1/5 items (scope: tests, priority: medium) [discovered-by: reflect, archive]
