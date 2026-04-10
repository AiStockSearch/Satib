# RFC (Index)

- `advertisement-sorting-modal`: `memory-bank/rfc/rfc-advertisement-sorting-modal-2026-03-23.md`
- `app-text-field-global-input-2026-03-26`: `memory-bank/rfc/rfc-app-text-field-global-input-2026-03-26.md`
- `bottom-tab-bar`: `memory-bank/rfc/rfc-bottom-tab-bar.md`
- `category-filters-search-provider`: `memory-bank/rfc/rfc-category-filters-search-provider-2026-03-24.md`
- `cta-button-replacements-2026-03-26`: `memory-bank/rfc/rfc-cta-button-replacements-2026-03-26.md`
- `category-filters-map-picker-map-ux`: `memory-bank/rfc/rfc-category-filters-map-picker-map-ux-2026-03-26.md`
- `core-infra-event-bus`: `memory-bank/rfc/rfc-core-infra-event-bus.md`
- `favorites-saved-searches`: `memory-bank/rfc/rfc-favorites-saved-searches.md`
- `files-upload-images-2026-04-08`: `memory-bank/rfc/rfc-files-upload-images-2026-04-08.md`
- `github-issues-log-automation`: `memory-bank/rfc/rfc-github-issues-log-automation.md`
- `home-marketing-organisms`: `memory-bank/rfc/rfc-home-marketing-organisms.md`
- `home-subcategories-ads-display-2026-04-09`: `memory-bank/rfc/rfc-home-subcategories-ads-display-2026-04-09.md`
- `how-to-order-component-decomposition`: `memory-bank/rfc/rfc-how-to-order-component-decomposition.md`
- `listing-ad-submit-pipeline-unification-2026-04-08`: `memory-bank/rfc/rfc-listing-ad-submit-pipeline-unification-2026-04-08.md`
- `listing-wizard-2026-04-05`: `memory-bank/rfc/rfc-listing-wizard-2026-04-05.md`
- `modal-system-unification`: `memory-bank/rfc/rfc-modal-system-unification-2026-03-24.md`
- `modal-windows-batch`: `memory-bank/rfc/rfc-modal-windows-batch-2026-03-24.md`
- `my-ads-ads-service-full-actions-2026-03-27`: `memory-bank/rfc/rfc-my-ads-ads-service-full-actions-2026-03-27.md`
- `my-ads-screen-followup-2026-04-05`: `memory-bank/rfc/rfc-my-ads-screen-followup-2026-04-05.md`
- `notifications-backend-integration-2026-03-25`: `memory-bank/rfc/rfc-notifications-backend-integration-2026-03-25.md`
- `notifications-global-state-push-ux-2026-04-03`: `memory-bank/rfc/rfc-notifications-global-state-push-ux-2026-04-03.md`
- `notifications-global-state-push-ux-2026-04-03-status-and-gaps`: `memory-bank/rfc/rfc-notifications-global-state-push-ux-2026-04-03-status-and-gaps.md` (сводка: как работает, дыры, порядок работ)
- `notifications-settings-local-toggle-storage-2026-03-26`: `memory-bank/rfc/rfc-notifications-settings-local-toggle-storage-2026-03-26.md`
- `payment-method-modal-and-smooth-toggle`: `memory-bank/rfc/rfc-payment-method-modal-and-smooth-toggle-2026-03-23.md`
- `profile-requisites-screen`: `memory-bank/rfc/rfc-profile-requisites-screen.md`
- `react-cosmos-coverage-max-2026-04-06`: `memory-bank/rfc/rfc-react-cosmos-coverage-max-2026-04-06.md`
- `restyle-polaris-theme`: `memory-bank/rfc/rfc-restyle-polaris-theme-2026-03-26.md`
- `chats-prod-mock-server-2026-03-31`: `memory-bank/rfc/rfc-chats-prod-mock-server-2026-03-31.md`
- `token-management`: `memory-bank/rfc/rfc-token-management.md`
- `typography-system`: `memory-bank/rfc/rfc-typography-system.md`
- `universal-search-modal`: `memory-bank/rfc/rfc-universal-search-modal-2026-03-24.md`
- `users-service-profile-stack-2026-03-26`: `memory-bank/rfc/rfc-users-service-profile-stack-2026-03-26.md`

---

# RFC: Bottom Tab Bar (бизнес-требования)

**Task ID**: `bottom-tab-bar`  
**Phase**: IDEA  
**Source design**: Figma `VU2YpVZH2OsU3ehg9H7CJN` node `2102:75679`  
**Last updated**: 2026-03-18  

---

## Step 1 — Business requirements

### Problem statement

Нужен единый нижний таббар, который:

- даёт быстрый доступ к ключевым зонам приложения (4 раздела),
- выделяет центральное ключевое действие (CTA) «Разместить объявление»,
- визуально отражает активный раздел и наличие новых событий (badge) для «Чаты».

### Goals (business)

- Уменьшить время до основного действия (создание объявления доступно всегда).
- Сделать навигацию предсказуемой и “стандартной” для пользователя (паттерн marketplace/classifieds).
- Поддержать сигнал “есть новое” в чатах без захода в раздел.

### Non-goals

- Проработка бизнес-логики создания объявления (контент/валидации/платежи) — отдельный эпик.
- Полная дизайн-система/токены под весь UI — только то, что нужно для таббара.

### Information architecture (IA)

Таббар содержит 5 интерактивных элементов:

1. **Tab**: Главная
2. **Tab**: Избранное
3. **CTA** (центр): Разместить объявление (“+”)
4. **Tab**: Чаты (с возможным badge-dot)
5. **Tab**: Личный кабинет

### User stories

- Как пользователь, я могу перейти в любой раздел одним тапом по табу.
- Как пользователь, я могу начать создание объявления из любой точки, нажав центральную CTA.
- Как пользователь, я вижу индикатор новых сообщений в чатах (badge-dot) и могу перейти в «Чаты».

### Functional requirements

- **FR-1**: Тап по табу открывает соответствующий раздел.
- **FR-2**: Активный таб визуально выделен (подложка/пилюля как в макете).
- **FR-3**: Центральная CTA всегда видима и кликабельна.
- **FR-4**: Badge-dot для «Чаты» отображается при наличии непрочитанных событий.
- **FR-5**: Поддержать `onLongPress` на табах (для будущих UX сценариев) — без обязательного действия сейчас.

### UX rules / expected behavior (MVP)

- Поведение “повторный тап по активному табу”:
  - вариант B: `pop-to-top` (reset вложенного стека к корню текущей зоны).
  - В реализации: при повторном тапе по активному табу делается `CommonActions.reset` на соответствующий root-маршрут (`App`, затем `Home|Favorites|Chats|Profile`).

### Accessibility requirements (A11y)

- Каждый элемент имеет корректный `accessibilityRole` (tab/button) и `accessibilityLabel`.
- Активный таб объявляется как selected (`accessibilityState.selected`).
- Tap-target не меньше ~44×44dp, `hitSlop` ≥ 8dp.
- Safe-area снизу учитывается.
- Badge-dot должен быть отражён в доступности (например, “Чаты, новые сообщения”).
  - В текущей реализации badge-dot имеет стабильные `testID`, но `accessibilityLabel` для badge копии остаётся **TBD** по согласованному тексту.

### Analytics requirements

- `tab_press` (tab_id)
- `cta_press` (create_listing)
- `tab_long_press` (tab_id) — опционально

Схема именования/пэйлоады — **TBD** (зависит от системы аналитики). На текущий момент трекинг в коде не реализован.

### Acceptance criteria (business-level)

- Пользователь может за 1 тап перейти в 4 зоны.
- Пользователь может стартовать создание объявления через центральную CTA.
- В «Чаты» корректно отображается badge-dot при наличии unread.

---

## Open questions (carry to Step 2/3)

- Как именно открывается flow создания объявления (modal vs stack)?
  - Фиксация: используется stack-маршрут `CreateListing` (navigation через `CommonActions.navigate('App', { screen: 'CreateListing' })`).
- Источник truth для badge (локально/сервер/RTK Query) и правила “прочитано”.
  - Фиксация (MVP): `unreadChats` передаётся в `AppBottomTabs` из навигационного слоя (сейчас boolean; правила прочитанности/серверная синхронизация — вне scope таббара).
- Повторный тап по активному табу: scroll-to-top или pop-to-top?
  - Фиксация: pop-to-top через `reset` (см. выше).

## Step 2 — Execution / Integration notes (по факту реализации)

### Интеграционные точки

- Компонент: `satib/components/AppBottomTabs`
  - Ключевые интерактивные селекторы:
    - табы: `testID='bottom-tab-${tabKey}'` (например `bottom-tab-Chats`)
    - CTA: `testID='bottom-tab-cta'`
    - badge-dot (unread): `testID='bottom-tab-${tabKey}-badge'` и `bottom-tab-${tabKey}-badge-dot`
- Навигация:
  - `satib/navigation/RootNavigator.tsx`
    - `onTabPress` реализован как `CommonActions.reset(...)` для возврата к корню выбранной зоны
    - `onCtaPress` реализован как `CommonActions.navigate('App', { screen: 'CreateListing' })`

### Тестовое покрытие (integration)

- Добавлен сквозной Jest-тест `satib/navigation/RootNavigator.bottomTabs.test.tsx`, который проверяет:
  - `dispatch(reset(...))` при тапах по табам
  - `dispatch(navigate(...))` при тапе по CTA
  - guard `rootNavigationRef.isReady()`

### Что остаётся TBD

- `onLongPress` для табов: в текущей реализации не добавлен обработчик.
- Доступность badge-dot: `accessibilityLabel`/copy для “новые сообщения” требует согласования текста.
- Аналитика: `tab_press` / `cta_press` пока не трекаются в коде.

---

# RFC: Typography system (satib)

**Task ID**: `typography-system`  
**Phase**: RESULT (infra)  
**Last updated**: 2026-03-18

---

## Problem / Goal

В проекте `satib` нужна единая, управляемая типографика:

- централизованная регистрация шрифтов (Inter / InterDisplay / SpaceMono),
- единый компонент для текста, который задаёт `fontFamily`, `fontSize`, `lineHeight` по понятным вариантам (title/h1/t/span),
- предсказуемая работа в React Cosmos (для визуального подбора) без падений из‑за отсутствующих asset’ов.

## Non-goals

- Полная дизайн‑система/токены для всего приложения.
- Автоматическая миграция всего существующего UI на новый компонент (делается по мере касания файлов).
- Maestro e2e: в репозитории пока нет `.maestro/` сценариев; покрытие делаем через Cosmos + (опционально) Jest/RNTL.

---

## User flow / Usage

### Типовой usage

- Обычный текст:
  - `<Typography variant="t">...</Typography>`
- Заголовок:
  - `<Typography variant="title" weight="semibold">...</Typography>`
  - `<Typography variant="h1">...</Typography>`
- Display-шрифт:
  - `<Typography family="interDisplay" variant="title">...</Typography>`
- Моно:
  - `<Typography family="mono" variant="inherit">...</Typography>`

### Визуальная проверка

- `TypographyProbe` показывает варианты `title/h1/t/span`
- Cosmos fixture `Typography.fixture.tsx` содержит несколько пресетов (Inter regular, Inter light italic, InterDisplay semibold, Mono)

---

## API (component contract)

### `Typography` props

- `variant`: `title | h1 | t | span | ...` (плюс legacy варианты `body/heading1/...` оставлены)
- `family`: `inter | interDisplay | mono`
- `weight`: `regular | light | thin | medium | semibold | bold | black | extraLight | extraBold`
- `italic?: boolean`
- Прочие props пробрасываются в `Themed.Text` (включая `lightColor/darkColor`, `numberOfLines`, `testID`).

### Шрифтовой контракт (fontFamily keys)

Шрифты регистрируются в `useFontLoader()` под ключами:

- `InterRegular`, `InterBold`, ... и `InterBoldItalic`, ...
- `InterDisplayRegular`, `InterDisplayBold`, ... и `InterDisplayBoldItalic`, ...
- `SpaceMono`

`Typography` подбирает нужный ключ по комбинации `family + weight + italic`.

---

## Implementation notes

### Fonts

- Файлы: `satib/assets/fonts/*.ttf`
- Регистрация: `satib/hooks/useFontLoader.tsx`
  - добавлены `Inter*`, `InterDisplay*`, `SpaceMono`
  - `SplashScreen.preventAutoHideAsync()` перенесён в `useEffect` с `catch`, чтобы Cosmos/рантайм не падал
- Cosmos: `satib/App.cosmos.tsx` вызывает `useFontLoader()` и ждёт `loaded`.

### Typography

- Компоненты: `satib/components/Typography/*`
  - `Typography.tsx`: выбор `fontFamily` по `family/weight/italic`
  - `Typography.styles.ts`: шкала `fontSize` через `ms()`, `lineHeight` через `vs()` (SV), варианты `title/h1/t/span`
  - `TypographyProbe.tsx`: визуальный пробник; добавлены стабильные `testID` (`typography-probe-value-{variant}`)
  - `Typography.fixture.tsx`: multi-fixture для Cosmos

### Cursor rules

- Добавлено правило: `.cursor/rules/isolation_rules/Core/typography-component-usage.mdc`
  - Новому коду предписано использовать `@/components/Typography` вместо прямого `Text`.

---

## Risks / Edge cases

- **Риск**: несоответствие ключей `fontFamily` между `useFontLoader` и `Typography.styles.ts`.
  - **Митигируем**: ключи заданы константно, `Typography` выбирает только из известного набора.
- **Риск**: `SplashScreen` в Cosmos.
  - **Митигируем**: safe-call через `catch`.
- **Риск**: в репозитории нет e2e (Maestro), поэтому regressions ловим визуально в Cosmos + unit через Jest.

---

## Test plan

- **Cosmos**:
  - Открыть `Typography.fixture.tsx` и проверить рендер вариантов `title/h1/t/span` во всех пресетах.
- **Jest/RNTL (опционально, рекомендуется)**:
  - Тесты на маппинг `family/weight/italic -> fontFamily`.
  - Тесты на `lineHeight` для `title/h1/t/span` (сравнение с `vs(...)`).

---

# RFC: Управление access/refresh токенами (TokenManager)

**Task ID**: `token-management`  
**Phase**: IDEA → PLAN → RESULT  
**Last updated**: 2026-03-18

См. отдельный документ: `memory-bank/rfc/rfc-token-management.md`.

---

# RFC: HowToOrder component decomposition

**Task ID**: `how-to-order-component-decomposition`  
**Phase**: RESULT (refactor)  
**Last updated**: 2026-03-19

См. отдельный документ: `memory-bank/rfc/rfc-how-to-order-component-decomposition.md`.

---

# RFC: Home Marketing Organisms + Profile Requisites follow-up

**Task ID**: `home-marketing-organisms` (+ follow-up `profile-requisites-screen`)  
**Phase**: RESULT (synced)  
**Last updated**: 2026-03-19 (profile requisites sync)

См. отдельный документ: `memory-bank/rfc/rfc-home-marketing-organisms.md`.

Sync status (2026-03-19):

- `HomeContent` переключен на глобальные `Marketing*` импорты.
- Добавлен `MarketingContactsBlock` и подключен в Home.
- Удалены legacy-дубли `HomeAboutBlock`, `HomeValuesBlock`, `HomeFeaturesBlock`, `HomeDownloadBlock`, `HomeMapBlock`, `HomeContactsBlock` из `satib/screens/Home/components`.
- Для `Marketing` organisms вынесены inline каталоги `svg/image` в отдельные `*.assets.ts` файлы рядом с компонентами.
- `AppNavigator` переведен на прямые импорты экранов (`Home`, `Favorites`, `Profile`), shim-файлы могут оставаться как compatibility re-export и не используются роутером.
- Добавлены тесты/фикстуры для `MarketingContactsBlock`, `LegalFooter`, `PrimaryCtaButton` и component-level тесты для `NotFound/HowToOrder/Home.connected/Favorites`.
- Добавлен новый props-driven organism `MarketingRequisitesBlock` и подключен в новый `Profile` экран в формате Triple Split (`Profile.connected/screen/types + components/ProfileContent`).
- Для `MarketingRequisitesBlock` добавлены артефакты test coverage:
  - `satib/components/Organisms/Marketing/MarketingRequisitesBlock/MarketingRequisitesBlock.fixture.tsx`
  - `satib/components/Organisms/Marketing/MarketingRequisitesBlock/MarketingRequisitesBlock.test.tsx`
  - `satib/maestro/profile_requisites_flow.yaml`
- Проверка:
  - `pnpm test -- HomeContent.integration` проходит.
  - `pnpm test MarketingContactsBlock.test.tsx LegalFooter.test.tsx PrimaryCtaButton.test.tsx NotFoundContent.test.tsx HowToOrderContent.test.tsx Home.connected.test.tsx WrapperFlatList.test.tsx SavedSearchCard.test.tsx FavoritesContent.test.tsx` -> `9 passed, 16 tests`.
  - `pnpm test -- MarketingRequisitesBlock.test.tsx` -> `1 passed, 5 tests`.
