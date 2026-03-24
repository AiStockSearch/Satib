# GitHub Issues Backlog (Completed Work)

Дата: 2026-03-23  
Репозиторий: `satib`  
Статус документа: ретроспективная упаковка выполненных работ в формате GitHub Issues

## Как читать файл

Каждая задача описана в формате issue:
- **Название**
- **Заголовок issue**
- **Что делает**
- **Для чего нужен**
- **Подзадачи**
- **Тесты**
- **React Cosmos**
- **Ссылки (файлы/коммиты)**
- **Статус покрытия**


## EPIC A — Navigation, App Runtime, Platform

### ISSUE A-1
- **Название:** Миграция роутинга на React Navigation
- **Заголовок issue:** `feat(navigation): migrate from Expo Router to React Navigation`
- **Что делает:** переводит приложение на `RootNavigator`/`AuthNavigator`/`AppNavigator`, типизированные роуты и параметры.
- **Для чего нужен:** единый стабильный navigation flow без file-based router.
- **Подзадачи:**
  - [x] Поднять `RootNavigator`
  - [x] Поднять `AuthNavigator`
  - [x] Поднять `AppNavigator`
  - [x] Обновить `navigation/types.ts`
  - [x] Подключить refs навигации
- **Тесты:** `navigation/RootNavigator.bottomTabs.test.tsx`
- **React Cosmos:** не основной фокус
- **Ссылки:** `satib/navigation/RootNavigator.tsx`, `satib/navigation/AuthNavigator.tsx`, `satib/navigation/AppNavigator.tsx`, `satib/navigation/types.ts`
- **Коммиты:** `78277fa`, `d803629`, `0d92bfe`
- **Статус покрытия:** N/A (coverage report не сохранен)

### ISSUE A-2
- **Название:** App runtime wrapper
- **Заголовок issue:** `feat(app): add AppWrapper runtime wiring`
- **Что делает:** поднимает общие провайдеры приложения (`Auth`, `Lingui`, `AppCoreProvider`, `FamousProvider`, `Toasts`), регистрирует notifications handler.
- **Для чего нужен:** единая точка инициализации инфраструктуры.
- **Подзадачи:**
  - [x] Подключить provider chain
  - [x] Подключить `<Toasts />`
  - [x] Вызвать `registerExpoNotificationHandler()`
- **Тесты:** `wrapper/authRuntime.integration.test.tsx`
- **React Cosmos:** используется внутри `App.cosmos.tsx` через `AppWrapper`
- **Ссылки:** `satib/wrapper/AppWrapper.tsx`, `satib/utils/notificationsBootstrap.ts`
- **Статус покрытия:** N/A

### ISSUE A-3
- **Название:** Expo notifications bootstrap
- **Заголовок issue:** `feat(notifications): register foreground notification handler safely`
- **Что делает:** безопасно регистрирует foreground handler только при наличии native module.
- **Для чего нужен:** избежать RedBox и обеспечить корректное поведение уведомлений в foreground.
- **Подзадачи:**
  - [x] Проверка `TurboModuleRegistry`
  - [x] Динамический импорт `NotificationsHandler`
  - [x] Guard для dev-предупреждений
- **Тесты:** косвенно через runtime + screen-level tests
- **React Cosmos:** нет
- **Ссылки:** `satib/utils/notificationsBootstrap.ts`
- **Коммиты:** `be6a30f`, `687b70a`
- **Статус покрытия:** N/A

### ISSUE A-4
- **Название:** Локализация Lingui
- **Заголовок issue:** `feat(i18n): integrate Lingui localization stack`
- **Что делает:** подключает Lingui provider и каталоги локалей.
- **Для чего нужен:** мультиязычность UI.
- **Подзадачи:**
  - [x] Настроить i18n instance
  - [x] Подключить provider в runtime
  - [x] Добавить каталоги `ru/en`
- **Тесты:** экранные connected tests используют i18n runtime
- **React Cosmos:** работает через `AppWrapper`
- **Ссылки:** `satib/i18n/LinguiProvider.tsx`, `satib/i18n/i18nInstance.ts`, `satib/locales/ru.po`, `satib/locales/en.po`
- **Коммит:** `a6d4aac`
- **Статус покрытия:** N/A

---

## EPIC B — Screens (`satib/screens`)

### ISSUE B-1
- **Название:** Home screen
- **Заголовок issue:** `feat(home): implement Home screen composition`
- **Что делает:** собирает домашний экран из organism-блоков и маршрутизирует действия пользователя.
- **Для чего нужен:** главная входная точка приложения.
- **Подзадачи:** composition, callbacks, маршруты в категории.
- **Тесты:** `screens/Home/Home.screen.test.tsx`, `screens/Home/Home.connected.test.tsx`
- **React Cosmos:** `screens/Home/Home.integration.fixture.tsx`
- **Ссылки:** `satib/screens/Home/Home.screen.tsx`, `satib/screens/Home/Home.connected.tsx`

### ISSUE B-2
- **Название:** RealEstateCategory screen
- **Заголовок issue:** `feat(category): implement RealEstateCategory screen`
- **Что делает:** отображает контент категории недвижимости и обрабатывает переходы/фильтрацию.
- **Для чего нужен:** отдельный vertical flow по категории.
- **Подзадачи:** список, фильтры, хендлеры переходов.
- **Тесты:** через connected flow (часть покрыта интеграционно в экранных сценариях)
- **React Cosmos:** нет отдельного screen fixture
- **Ссылки:** `satib/screens/RealEstateCategory/RealEstateCategory.screen.tsx`, `satib/screens/RealEstateCategory/RealEstateCategory.connected.tsx`

### ISSUE B-3
- **Название:** Advertisement screen
- **Заголовок issue:** `feat(advertisement): implement advertisement listing screen`
- **Что делает:** выводит список объявлений, фильтры, разделители, карточки.
- **Для чего нужен:** browsing объявлений.
- **Подзадачи:** list rendering, filter row, card usage.
- **Тесты:** `screens/advertisement-screen/Advertisement.screen.test.tsx`, `screens/advertisement-screen/Advertisement.connected.test.tsx`
- **React Cosmos:** `screens/advertisement-screen/Advertisement.integration.fixture.tsx`
- **Ссылки:** `satib/screens/advertisement-screen/Advertisement.screen.tsx`

### ISSUE B-4
- **Название:** Favorites screen
- **Заголовок issue:** `feat(favorites): implement favorites screen and content`
- **Что делает:** показывает избранные элементы и related content.
- **Для чего нужен:** быстрый доступ к сохраненному.
- **Подзадачи:** content layout, list wrapper, item cards.
- **Тесты:** `screens/Favorites/Favorites.integration.test.tsx`, `screens/Favorites/components/FavoritesContent.test.tsx`
- **React Cosmos:** `screens/Favorites/Favorites.integration.fixture.tsx`
- **Ссылки:** `satib/screens/Favorites/Favorites.screen.tsx`

### ISSUE B-5
- **Название:** Contacts screen
- **Заголовок issue:** `feat(contacts): implement contacts screen`
- **Что делает:** отображает контактные данные/каналы связи.
- **Для чего нужен:** пользовательская коммуникация.
- **Подзадачи:** контент, CTA, лейаут.
- **Тесты:** `screens/Contacts/Contacts.connected.test.tsx`, `screens/Contacts/components/ContactsContent.test.tsx`
- **React Cosmos:** `screens/Contacts/Contacts.integration.fixture.tsx`
- **Ссылки:** `satib/screens/Contacts/Contacts.screen.tsx`

### ISSUE B-6
- **Название:** Policy screen
- **Заголовок issue:** `feat(policy): implement policy screen`
- **Что делает:** показывает правовой/политический контент.
- **Для чего нужен:** юридическая прозрачность и соответствие.
- **Подзадачи:** content block, routing entry.
- **Тесты:** `screens/Policy/Policy.connected.test.tsx`, `screens/Policy/components/PolicyContent.test.tsx`
- **React Cosmos:** нет отдельного fixture
- **Ссылки:** `satib/screens/Policy/Policy.screen.tsx`

### ISSUE B-7
- **Название:** Notifications screen
- **Заголовок issue:** `feat(notifications-screen): implement notifications settings screen`
- **Что делает:** экран настроек уведомлений с toggle item компонентами.
- **Для чего нужен:** управление уведомлениями пользователем.
- **Подзадачи:** settings model, toggle rows, connected wiring.
- **Тесты:** `screens/Notifications/Notifications.connected.test.tsx`
- **React Cosmos:** нет отдельного fixture
- **Ссылки:** `satib/screens/Notifications/Notifications.screen.tsx`, `satib/screens/Notifications/components/NotificationToggleItem/NotificationToggleItem.tsx`

### ISSUE B-8
- **Название:** Chats + ChatDialog
- **Заголовок issue:** `feat(chats): implement chats list and dialog screens`
- **Что делает:** список диалогов и экран конкретного диалога.
- **Для чего нужен:** сценарий коммуникации.
- **Подзадачи:** список, открытие диалога, message area.
- **Тесты:** `screens/Chats/Chats.connected.test.tsx`, `screens/ChatDialog/ChatDialog.screen.test.tsx`, `screens/ChatDialog/ChatDialog.connected.test.tsx`
- **React Cosmos:** `screens/ChatDialog/ChatDialog.integration.fixture.tsx`
- **Ссылки:** `satib/screens/Chats/Chats.screen.tsx`, `satib/screens/ChatDialog/ChatDialog.screen.tsx`

### ISSUE B-9
- **Название:** Profile + Settings cluster
- **Заголовок issue:** `feat(profile-settings): implement profile and settings screens`
- **Что делает:** экраны профиля и настроек + edit flows (`EditContacts`, `EditEmail`, `RequisitesSettings`, `DeleteAccount`, `Reviews`, `Payments`).
- **Для чего нужен:** настройка аккаунта и реквизитов.
- **Подзадачи:**
  - [x] `Profile`
  - [x] `Settings`
  - [x] `EditContacts`
  - [x] `EditEmail`
  - [x] `RequisitesSettings`
  - [x] `DeleteAccount`
  - [x] `Reviews`
  - [x] `Payments`
- **Тесты:** 
  - `screens/Profile/Profile.connected.test.tsx`
  - `screens/Settings/Settings.connected.test.tsx`
  - `screens/EditContacts/EditContacts.connected.test.tsx`
  - `screens/EditEmail/EditEmail.connected.test.tsx`
  - `screens/RequisitesSettings/RequisitesSettings.connected.test.tsx`
  - `screens/DeleteAccount/DeleteAccount.connected.test.tsx`
  - `screens/Reviews/Reviews.connected.test.tsx`
  - `screens/Payments/Payments.screen.test.tsx`
- **React Cosmos:** `screens/Payments/Payments.integration.fixture.tsx`
- **Ссылки:** `satib/screens/*/*.screen.tsx`

### ISSUE B-10
- **Название:** About + OurCompany + HowToOrder + NotFound
- **Заголовок issue:** `feat(info-screens): implement informational and fallback screens`
- **Что делает:** реализует информационные экраны и fallback экран not-found.
- **Для чего нужен:** полнота маршрутов, UX на ошибочных/инфо сценариях.
- **Подзадачи:** about content, company content, how-to-order steps, not-found fallback.
- **Тесты:** `screens/About/About.connected.test.tsx`, `screens/About/components/AboutContent.integration.test.tsx`, `screens/OurCompany/OurCompany.connected.test.tsx`, `screens/OurCompany/components/OurCompanyContent.integration.test.tsx`, `screens/HowToOrder/HowToOrder.connected.test.tsx`, `screens/HowToOrder/components/HowToOrderContent.test.tsx`, `screens/NotFound/components/NotFoundContent.test.tsx`
- **React Cosmos:** `screens/HowToOrder/HowToOrder.integration.fixture.tsx`
- **Ссылки:** `satib/screens/About/About.screen.tsx`, `satib/screens/OurCompany/OurCompany.screen.tsx`, `satib/screens/HowToOrder/HowToOrder.screen.tsx`, `satib/screens/NotFound/NotFound.screen.tsx`

---

## EPIC C — Components (Molecules/Organisms) + UI Building Blocks

### ISSUE C-1
- **Название:** HomeSubcategoryCard
- **Заголовок issue:** `feat(home): add HomeSubcategoryCard`
- **Что делает:** карточка подкатегории с обработчиком выбора.
- **Для чего нужен:** переиспользуемый элемент навигации по подкатегориям.
- **Подзадачи:** дизайн карточки, пропсы, onPress.
- **Тесты:** `components/Molecules/HomeSubcategoryCard/*` (через home feature tests)
- **React Cosmos:** используется в Home fixtures
- **Ссылки:** `satib/components/Molecules/HomeSubcategoryCard/HomeSubcategoryCard.tsx`
- **Коммит:** `2543ba8`

### ISSUE C-2
- **Название:** HomeSubcategoriesHorizontalGridCarousel
- **Заголовок issue:** `feat(home): add HomeSubcategoriesHorizontalGridCarousel`
- **Что делает:** horizontal grid carousel подкатегорий.
- **Для чего нужен:** быстрый скролл и выбор категории на Home.
- **Подзадачи:** render list, keyExtractor, item press.
- **Тесты:** `components/Organisms/HomeSubcategoriesHorizontalGridCarousel/HomeSubcategoriesHorizontalGridCarousel.test.tsx`
- **React Cosmos:** `components/Organisms/HomeSubcategoriesHorizontalGridCarousel/HomeSubcategoriesHorizontalGridCarousel.fixture.tsx`
- **Ссылки:** `satib/components/Organisms/HomeSubcategoriesHorizontalGridCarousel/HomeSubcategoriesHorizontalGridCarousel.tsx`
- **Коммиты:** `2543ba8`, `0dad300`

### ISSUE C-3
- **Название:** HomeRecommendationsGrid
- **Заголовок issue:** `feat(home): enhance HomeRecommendationsGrid`
- **Что делает:** сетка рекомендаций на Home.
- **Для чего нужен:** визуальная выдача подборок.
- **Тесты:** `components/Organisms/HomeRecommendationsGrid/HomeRecommendationsGrid.test.tsx`
- **React Cosmos:** `components/Organisms/HomeRecommendationsGrid/HomeRecommendationsGrid.fixture.tsx`
- **Ссылки:** `satib/components/Organisms/HomeRecommendationsGrid/HomeRecommendationsGrid.tsx`

### ISSUE C-4
- **Название:** AdvertisementCard + AdvertisementCountsRow
- **Заголовок issue:** `feat(advertisement): implement card and counts row components`
- **Что делает:** карточка объявления + компактная строка счетчиков.
- **Для чего нужен:** reusable блоки листинга.
- **Подзадачи:** card content, badges/counts, style states.
- **Тесты:** `components/Molecules/AdvertisementCard/AdvertisementCard.test.tsx`, `components/Molecules/AdvertisementCountsRow/AdvertisementCountsRow.test.tsx`
- **React Cosmos:** `components/Molecules/AdvertisementCard/AdvertisementCard.fixture.tsx`, `components/Molecules/AdvertisementCountsRow/AdvertisementCountsRow.fixture.tsx`
- **Ссылки:** `satib/components/Molecules/AdvertisementCard/AdvertisementCard.tsx`, `satib/components/Molecules/AdvertisementCountsRow/AdvertisementCountsRow.tsx`
- **Коммиты:** `934c056`, `032e838`

### ISSUE C-5
- **Название:** AppHeader family
- **Заголовок issue:** `feat(header): implement AppHeader and header variants`
- **Что делает:** набор верхних хедеров (app/favorites/how-to-order/not-found).
- **Для чего нужен:** единый UX заголовков и actions.
- **Подзадачи:** базовый header, right actions, search center, variant headers, cleanup legacy parts.
- **Тесты:** `wrapper/AppHeader/AppHeader.test.tsx`
- **React Cosmos:** `wrapper/AppHeader/AppHeader.fixture.tsx`
- **Ссылки:** `satib/wrapper/AppHeader/AppHeader.tsx`, `satib/wrapper/AppHeader/parts/*`
- **Коммиты:** `87d7faa`, `83a0aa7`, `0ee8578`

### ISSUE C-6
- **Название:** AppBottomTabs
- **Заголовок issue:** `feat(tabs): implement AppBottomTabs with long press`
- **Что делает:** нижняя панель табов с активным состоянием и long-press.
- **Для чего нужен:** core navigation UX.
- **Подзадачи:** tab buttons, active style, long-press.
- **Тесты:** `navigation/RootNavigator.bottomTabs.test.tsx`
- **React Cosmos:** `components/AppBottomTabs/AppBottomTabs.fixture.tsx`
- **Ссылки:** `satib/components/AppBottomTabs/AppBottomTabs.view.tsx`, `satib/components/AppBottomTabs/AppBottomTabsTabButton.tsx`
- **Коммиты:** `53b241f`, `a8900c7`, `e55cdb1`

### ISSUE C-7
- **Название:** Marketing organisms
- **Заголовок issue:** `refactor(marketing): migrate Home content to reusable Marketing organisms`
- **Что делает:** переносит Home-маркетинг на `Marketing*` организмы.
- **Для чего нужен:** переиспользование, консистентность, проще поддержка.
- **Подзадачи:**
  - [x] `MarketingAboutBlock`
  - [x] `MarketingFeaturesBlock`
  - [x] `MarketingMapBlock` (+ pin/caption)
  - [x] `MarketingContactsBlock`
  - [x] `MarketingRequisitesBlock`
  - [x] `MarketingValuesBlock`
  - [x] `MarketingDownloadBlock`
- **Тесты:** `components/Organisms/Marketing/*/*.test.tsx`
- **React Cosmos:** `components/Organisms/Marketing/*/*.fixture.tsx`
- **Ссылки:** `satib/components/Organisms/Marketing/*`
- **Коммиты:** `5aa9d1d`, `ddab967`, `0a1f609`

### ISSUE C-8
- **Название:** Additional Home/Settings organisms
- **Заголовок issue:** `feat(organisms): implement reusable home/settings organism blocks`
- **Что делает:** добавляет набор organism-компонентов для Home/Settings и пустых состояний.
- **Для чего нужен:** атомарная сборка экранов из готовых блоков.
- **Подзадачи:**
  - [x] `HomeHeroCarousel`
  - [x] `HomeOffersGrid`
  - [x] `HomeFeaturedHorizontal`
  - [x] `HomeCategoriesHorizontal`
  - [x] `HomeAccordionBlock`
  - [x] `HomeSearchFakeHeader`
  - [x] `SettingsActionBlock`
  - [x] `SettingsFlatListScreen`
  - [x] `IllustratedEmptyState`
  - [x] `LegalFooter`
- **Тесты:** соответствующие `*.test.tsx` в `components/Organisms/*`
- **React Cosmos:** соответствующие `*.fixture.tsx` в `components/Organisms/*`
- **Ссылки:** `satib/components/Organisms/*`

### ISSUE C-9
- **Название:** Typography system
- **Заголовок issue:** `feat(typography): add Inter/InterDisplay and Typography component`
- **Что делает:** единый компонент типографики + загрузка шрифтов.
- **Для чего нужен:** консистентные тексты и стиль.
- **Подзадачи:** font registration, variants, tests, fixtures.
- **Тесты:** `components/Typography/Typography.test.tsx`
- **React Cosmos:** `components/Typography/Typography.fixture.tsx`
- **Ссылки:** `satib/components/Typography/Typography.tsx`, `satib/hooks/useFontLoader.ts`
- **Коммит:** `2952f2c`

### ISSUE C-10
- **Название:** AvatarUpload
- **Заголовок issue:** `feat(profile): implement AvatarUpload component`
- **Что делает:** выбор фото через image picker и обновление аватара.
- **Для чего нужен:** управление фото профиля.
- **Подзадачи:** hook/view split, error/permission handling.
- **Тесты:** `components/Molecules/AvatarUpload/AvatarUpload.hook.test.tsx`, `components/Molecules/AvatarUpload/AvatarUpload.view.test.tsx`, `hooks/useImagePicker.test.tsx`
- **React Cosmos:** компонентные fixture-сценарии
- **Ссылки:** `satib/components/Molecules/AvatarUpload/*`, `satib/hooks/useImagePicker.ts`
- **Коммит:** `e785a45`

---

## EPIC D — Toast, Clipboard, UX Helpers

### ISSUE D-1
- **Название:** BriefHintToast
- **Заголовок issue:** `feat(toast): add compact toast helper and global host`
- **Что делает:** helper `showBriefHintToast(...)` с компактным стилем + глобальный host `<Toasts />`.
- **Для чего нужен:** быстрый UX feedback по операциям пользователя.
- **Подзадачи:**
  - [x] default toast options
  - [x] merge overrides
  - [x] подключение host в runtime
- **Тесты:** `components/Molecules/BriefHintToast/briefHintToast.test.ts`
- **React Cosmos:** `components/Molecules/BriefHintToast/briefHintToast.fixture.tsx`
- **Ссылки:** `satib/components/Molecules/BriefHintToast/briefHintToast.ts`, `satib/wrapper/AppWrapper.tsx`

### ISSUE D-2
- **Название:** Clipboard copy for requisites
- **Заголовок issue:** `feat(clipboard): copy requisites value and show success toast`
- **Что делает:** копирует значение реквизита в буфер обмена и показывает подтверждение "Скопировано".
- **Для чего нужен:** ускорить копирование реквизитов без ручного выделения.
- **Подзадачи:** onPress value -> `Clipboard.setStringAsync` -> toast success.
- **Тесты:** `components/Organisms/Marketing/MarketingRequisitesBlock/MarketingRequisitesBlock.test.tsx`
- **React Cosmos:** `components/Organisms/Marketing/MarketingRequisitesBlock/MarketingRequisitesBlock.fixture.tsx`
- **Ссылки:** `satib/components/Organisms/Marketing/MarketingRequisitesBlock/MarketingRequisitesBlock.tsx`

---

## EPIC E — Core (`satib/core`)

### ISSUE E-1
- **Название:** Core runtime foundation
- **Заголовок issue:** `feat(core): implement app core runtime with provider wiring`
- **Что делает:** объединяет `logger`, `eventBus`, `dataStore`, ws/push реакторы и предоставляет их в React-контекст.
- **Для чего нужен:** инфраструктурная основа приложения.
- **Подзадачи:** `AppCoreProvider`, `useDataStoreSelector`, reactor wiring.
- **Тесты:** `core/react/AppCoreProvider.reactors.test.tsx`, `core/react/contexts/FamousContext.test.tsx`
- **React Cosmos:** не UI-слой
- **Ссылки:** `satib/core/react/AppCoreProvider.tsx`, `satib/core/react/contexts/FamousContext.tsx`

### ISSUE E-2
- **Название:** TokenManager + authenticatedFetch
- **Заголовок issue:** `feat(core-auth): add token manager and authenticated fetch`
- **Что делает:** lifecycle токенов, refresh flow, retry запроса после refresh, unauthorized callback.
- **Для чего нужен:** надежная авторизация API-запросов.
- **Подзадачи:** secure token storage, refresh logic, unauthorized signaling.
- **Тесты:** `core/auth/TokenManager.test.ts`, `core/auth/authenticatedFetch.test.ts`
- **React Cosmos:** нет
- **Ссылки:** `satib/core/auth/TokenManager.ts`, `satib/core/auth/authenticatedFetch.ts`

### ISSUE E-3
- **Название:** DataStore (actions/reducer/store)
- **Заголовок issue:** `feat(core-datastore): add app datastore with reducer/actions`
- **Что делает:** локальный state store со snapshot persistence и action-driven update.
- **Для чего нужен:** предсказуемое состояние для core-реакторов.
- **Подзадачи:** app state types, actions, reducer, persist snapshot.
- **Тесты:** `core/datastore/DataStore.test.ts`
- **React Cosmos:** нет
- **Ссылки:** `satib/core/datastore/DataStore.ts`, `satib/core/datastore/actions.ts`, `satib/core/datastore/reducer.ts`, `satib/core/datastore/types.ts`

### ISSUE E-4
- **Название:** EventBus (typed)
- **Заголовок issue:** `feat(core-events): add typed event bus`
- **Что делает:** pub/sub шина для auth/ws/push/runtime событий.
- **Для чего нужен:** decoupling между слоями.
- **Подзадачи:** typed event map, subscribe/unsubscribe.
- **Тесты:** покрывается через ws/push/provider tests
- **React Cosmos:** нет
- **Ссылки:** `satib/core/events/EventBus.ts`, `satib/core/events/events.types.ts`

### ISSUE E-5
- **Название:** WebSocketManager + PushRouter
- **Заголовок issue:** `feat(core-realtime): add websocket manager and push router`
- **Что делает:** принимает realtime/push события, нормализует payload, отправляет в event/data слой.
- **Для чего нужен:** realtime chat/notification pipeline.
- **Подзадачи:** socket lifecycle, message parse, routing to eventBus.
- **Тесты:** `core/ws/WebSocketManager.test.ts`, `core/push/PushRouter.test.ts`
- **React Cosmos:** нет
- **Ссылки:** `satib/core/ws/WebSocketManager.ts`, `satib/core/push/PushRouter.ts`

### ISSUE E-6
- **Название:** Logger + safeExecute + redact
- **Заголовок issue:** `feat(core-logger): add safe logger with redaction`
- **Что делает:** структурированное логирование и редактирование чувствительных полей.
- **Для чего нужен:** безопасная наблюдаемость runtime.
- **Подзадачи:** logger interface, console logger, redact helpers, safeExecute.
- **Тесты:** `core/logger/Logger.test.ts`
- **React Cosmos:** нет
- **Ссылки:** `satib/core/logger/Logger.ts`, `satib/core/logger/ConsoleLogger.ts`

### ISSUE E-7
- **Название:** Secure + Sync storage adapters
- **Заголовок issue:** `feat(core-storage): add secure and mmkv sync storage adapters`
- **Что делает:** абстракции для secure token storage и sync storage.
- **Для чего нужен:** надежное хранение токенов и snapshots.
- **Подзадачи:** secure adapter, sync adapter, ttl/miss behaviors.
- **Тесты:** `core/storage/SyncStorage.test.ts`
- **React Cosmos:** нет
- **Ссылки:** `satib/core/storage/SecureStorageAdapter.ts`, `satib/core/storage/SyncStorage.ts`

### ISSUE E-8 (мелкие follow-up задачи)
- **Название:** Core follow-up split
- **Заголовок issue:** `chore(core): split follow-up tasks into actionable subtasks`
- **Что делает:** формализует backlog улучшений Core.
- **Для чего нужен:** пошаговое улучшение без больших PR.
- **Подзадачи (кандидаты):**
  - [ ] Вынести публичный API `core` через barrel exports
  - [ ] Документировать event contracts (`event -> payload -> consumer`)
  - [ ] Добавить тест-кейсы `multiple 401 in flight`
  - [ ] Добавить smoke test цепочки `ws -> eventBus -> datastore`
  - [ ] Описать persist policy для snapshot
  - [ ] Описать Core integration cookbook для connected слоя
- **Тесты:** будут добавлены в рамках подзадач
- **React Cosmos:** не применимо
- **Ссылки:** `satib/core/*`

---

## EPIC F — Cosmos, Fixtures, Pixel-perfect workflow

### ISSUE F-1
- **Название:** Cosmos runtime integration
- **Заголовок issue:** `feat(cosmos): integrate react-cosmos-native runtime`
- **Что делает:** отдельный runtime для fixtures и сценариев компонентной разработки.
- **Для чего нужен:** изолированная UI-проверка.
- **Подзадачи:** `App.cosmos.tsx`, cosmos scripts, config.
- **Тесты:** косвенно через component/screen tests
- **React Cosmos:** да, базовая инфраструктура
- **Ссылки:** `satib/App.cosmos.tsx`, `satib/cosmos.config.json`, `satib/cosmos.imports.ts`
- **Коммиты:** `edfe2f5`, `bb035a8`, `ab4ecd1`

### ISSUE F-2
- **Название:** Cosmos navigation compatibility
- **Заголовок issue:** `fix(cosmos): add NavigationContainer wrapper for nav-dependent fixtures`
- **Что делает:** предотвращает падения fixtures, где используются navigation hooks.
- **Для чего нужен:** стабильный рендер сложных fixtures (footer/header/navigation-aware).
- **Подзадачи:** wrap fixture host in `NavigationContainer` + placeholder stack.
- **Тесты:** через fixture rendering в Cosmos runtime
- **React Cosmos:** да
- **Ссылки:** `satib/App.cosmos.tsx`

### ISSUE F-3
- **Название:** Fixtures coverage for components/screens
- **Заголовок issue:** `test(fixtures): add fixtures for key components and integration screens`
- **Что делает:** добавляет fixture-состояния для изолированной и интеграционной проверки UI.
- **Для чего нужен:** ускорить pixel-perfect и снизить риск визуальных регрессий.
- **Подзадачи:**
  - [x] Component fixtures (`components/**/**/*.fixture.tsx`)
  - [x] Screen integration fixtures (`screens/**/**/*.integration.fixture.tsx`)
- **Тесты:** рядом с fixture добавлены `*.test.tsx` для большинства блоков
- **React Cosmos:** да
- **Ссылки:** `satib/components/**/*.fixture.tsx`, `satib/screens/**/*.integration.fixture.tsx`

### ISSUE F-4
- **Название:** Pixel-perfect Cosmos docs
- **Заголовок issue:** `docs(cosmos): add pixel-perfect workflow guide`
- **Что делает:** фиксирует практику fixture-driven UI разработки.
- **Для чего нужен:** единый процесс для команды.
- **Тесты:** не требуется (documentation task)
- **React Cosmos:** да
- **Ссылки:** `satib/docs/pixel-perfect-cosmos.md`


## A) Интегрированные библиотеки и платформенные штуки

### 1) React Navigation migration
- **Title:** `feat(navigation): migrate from Expo Router to React Navigation`
- **Функциональность:** приложение переведено на стековую/табовую навигацию с типизированными маршрутами и params.
- **Что интегрировано:** `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/stack`, `@react-navigation/bottom-tabs`, `react-native-gesture-handler`.
- **Evidence:** `78277fa`, `d803629`, архив `memory-bank/archive/2026-03-18T1825-react-navigation-migration/README.md`

### 2) Localization with Lingui
- **Title:** `feat(i18n): integrate Lingui localization stack`
- **Функциональность:** подключен i18n-провайдер, строки подготовлены для локализации и каталогов.
- **Что интегрировано:** `@lingui/core`, `@lingui/react`, `@lingui/macro`, `@lingui/cli`.
- **Evidence:** `a6d4aac`

### 3) Notifications bootstrap
- **Title:** `feat(notifications): add Expo notifications handler registration`
- **Функциональность:** добавлена безопасная регистрация foreground-handler, чтобы уведомления показывались в foreground и не падали при отсутствии native-модуля в бинаре.
- **Что интегрировано:** `expo-notifications`, проверка `TurboModuleRegistry` и условная регистрация handler.
- **Evidence:** `be6a30f`, `687b70a`, `satib/utils/notificationsBootstrap.ts`

### 4) Tooling quality gate
- **Title:** `config(tooling): setup eslint + prettier + strict type-check + hooks`
- **Функциональность:** единый quality pipeline для lint/format/type-check/pre-commit.
- **Что интегрировано:** ESLint 9 flat config, Prettier 3, Husky, lint-staged.
- **Evidence:** `8552cfa`, `7dfab43`, архив `memory-bank/archive/eslint-prettier-ts-config-2026-03-18/README.md`

---

## B) Реализованные экраны

### 5) Legal screens
- **Title:** `feat(legal): implement Contacts and Policy screens with navigation wiring`
- **Функциональность:** добавлены экраны `Contacts` и `Policy`, подключены в навигацию и доступны из flow.
- **Evidence:** `d652859`, `222989e`

### 6) Core screens and routes
- **Title:** `feat(core-screens): add Favorites, HowToOrder, NotFound screens and routes`
- **Функциональность:** реализованы экранные сценарии избранного, how-to-order и not-found, добавлены в app flow.
- **Evidence:** `a8227f4`, `1efebcd`, `aa9704c`

### 7) RealEstateCategory route integration
- **Title:** `feat(router): add RealEstateCategory route and navigation entry`
- **Функциональность:** добавлен маршрут категории недвижимости и подключен переход из Home-сценариев.
- **Evidence:** `0d92bfe`

### 8) Notifications screen flow
- **Title:** `feat(notifications-screen): implement Notifications screen with connected layer`
- **Функциональность:** реализован экран уведомлений с connected-слоем, типами и элементами toggles.
- **Evidence:** `satib/screens/Notifications/Notifications.screen.tsx`, `satib/screens/Notifications/Notifications.connected.tsx`, `satib/screens/Notifications/components/NotificationToggleItem/NotificationToggleItem.tsx`

### 9) Additional profile/settings screens
- **Title:** `feat(profile-settings): implement profile and settings related screens`
- **Функциональность:** реализованы экранные сценарии профиля и настроек: `Profile`, `Settings`, `EditContacts`, `EditEmail`, `RequisitesSettings`, `DeleteAccount`, `Reviews`, `Payments`.
- **Evidence:** `satib/screens/Profile/Profile.screen.tsx`, `satib/screens/Settings/Settings.screen.tsx`, `satib/screens/EditContacts/EditContacts.screen.tsx`, `satib/screens/EditEmail/EditEmail.screen.tsx`, `satib/screens/RequisitesSettings/RequisitesSettings.screen.tsx`, `satib/screens/DeleteAccount/DeleteAccount.screen.tsx`, `satib/screens/Reviews/Reviews.screen.tsx`, `satib/screens/Payments/Payments.screen.tsx`

### 10) Communication screens
- **Title:** `feat(communication): implement Chats and ChatDialog screens`
- **Функциональность:** реализованы экран списка чатов и экран диалога.
- **Evidence:** `satib/screens/Chats/Chats.screen.tsx`, `satib/screens/ChatDialog/ChatDialog.screen.tsx`

---

## C) Компоненты и что они делают

### 11) HomeSubcategoryCard
- **Title:** `feat(home): add HomeSubcategoryCard component`
- **Функциональность:** карточка подкатегории с заголовком/визуалом и обработчиком перехода.
- **Evidence:** `2543ba8`

### 12) HomeSubcategoriesHorizontalGridCarousel
- **Title:** `feat(home): add HomeSubcategoriesHorizontalGridCarousel component`
- **Функциональность:** горизонтальный грид/карусель подкатегорий на Home для быстрого выбора категории.
- **Evidence:** `2543ba8`, `0dad300`

### 13) HomeRecommendationsGrid
- **Title:** `feat(home): enhance HomeRecommendationsGrid component`
- **Функциональность:** блок рекомендаций с сеткой карточек и обновленным рендером элементов.
- **Evidence:** `0dad300`

### 14) AdvertisementCard
- **Title:** `feat(advertisement): implement AdvertisementCard component`
- **Функциональность:** карточка объявления с данными по объекту и CTA-переходом.
- **Evidence:** `934c056`

### 15) AdvertisementCountsRow
- **Title:** `feat(advertisement): add AdvertisementCountsRow component`
- **Функциональность:** строка кратких счетчиков по листингам/фильтрам.
- **Evidence:** `032e838`

### 16) Marketing blocks migration
- **Title:** `refactor(home): migrate HomeContent to Marketing organisms`
- **Функциональность:** Home-контент переключен на reusable-блоки:
  - `MarketingAboutBlock` (текст + CTA),
  - `MarketingContactsBlock`/контактные ряды и кнопки,
  - `MarketingMapBlock` (pin + caption),
  - `MarketingFeaturesBlock` и другие маркетинговые секции.
- **Evidence:** `5aa9d1d`, `ddab967`, `0a1f609`, архив `memory-bank/archive/2026-03-19T1525-home-marketing-organisms/README.md`

### 17) AppBottomTabs
- **Title:** `feat(tabs): implement and improve AppBottomTabs`
- **Функциональность:** нижняя навигационная панель с active-state и long-press поведением.
- **Evidence:** `53b241f`, `a8900c7`, `e55cdb1`

### 18) AppHeader and header cleanup
- **Title:** `feat(header): implement AppHeader and clean deprecated parts`
- **Функциональность:** добавлены header-варианты (`AppHeader`, `FavoritesHeader`, `HowToOrderHeader`, `NotFoundHeader`) и удалены неиспользуемые части.
- **Evidence:** `87d7faa`, `83a0aa7`, `0ee8578`

### 19) AvatarUpload
- **Title:** `feat(profile): implement AvatarUpload component`
- **Функциональность:** выбор изображения из устройства и обновление UI состояния аватара.
- **Evidence:** `e785a45`

### 20) Additional organisms implemented
- **Title:** `feat(organisms): implement additional reusable organism blocks`
- **Функциональность:** реализованы дополнительные организмы для Home/Settings/Empty states:
  - `HomeHeroCarousel`,
  - `HomeOffersGrid`,
  - `HomeFeaturedHorizontal`,
  - `HomeCategoriesHorizontal`,
  - `HomeAccordionBlock`,
  - `HomeSearchFakeHeader`,
  - `SettingsActionBlock`,
  - `SettingsFlatListScreen`,
  - `IllustratedEmptyState`,
  - `LegalFooter`.
- **Evidence:** `satib/components/Organisms/*`

---

## D) Простые хуки и connected-слой

### 21) Screen connected flow cleanup
- **Title:** `refactor(screens): keep screen views simple and move behavior to connected layer`
- **Функциональность:** логика подготовки данных/колбэков вынесена в `.connected.tsx`, а `.screen.tsx` оставлены как рендер-слой.
- **Затронутые зоны:** `Home`, `RealEstateCategory` и другие экранные модули.
- **Evidence:** `0d92bfe`, `0dad300`, `2543ba8`

### 22) Font loading and app boot
- **Title:** `feat(app): stabilize font loading flow for app and cosmos`
- **Функциональность:** единый загрузчик шрифтов используется при старте app/cosmos, чтобы избежать некорректного рендера до готовности шрифтов.
- **Evidence:** `2952f2c`, `satib/App.cosmos.tsx`

---

## E) Fixtures и тестовые состояния компонентов

### 23) Fixtures coverage for key UI blocks
- **Title:** `test(fixtures): add and expand fixtures for reusable components`
- **Функциональность:** добавлены fixture-состояния для проверки UI изолированно в Cosmos.
- **Примеры реализованных fixture-файлов:**
  - `components/Molecules/AdvertisementCard/AdvertisementCard.fixture.tsx`
  - `components/Molecules/AdvertisementCountsRow/AdvertisementCountsRow.fixture.tsx`
  - `components/Organisms/HomeSubcategoriesHorizontalGridCarousel/HomeSubcategoriesHorizontalGridCarousel.fixture.tsx`
  - `components/Organisms/HomeRecommendationsGrid/HomeRecommendationsGrid.fixture.tsx`
  - `components/AppBottomTabs/AppBottomTabs.fixture.tsx`
  - `wrapper/AppHeader/AppHeader.fixture.tsx`
  - `components/Typography/Typography.fixture.tsx`
  - `components/Organisms/HomeHeroCarousel/HomeHeroCarousel.fixture.tsx`
  - `components/Organisms/HomeOffersGrid/HomeOffersGrid.fixture.tsx`
  - `components/Organisms/HomeFeaturedHorizontal/HomeFeaturedHorizontal.fixture.tsx`
  - `components/Organisms/HomeCategoriesHorizontal/HomeCategoriesHorizontal.fixture.tsx`
  - `components/Organisms/HomeAccordionBlock/HomeAccordionBlock.fixture.tsx`
  - `components/Organisms/HomeSearchFakeHeader/HomeSearchFakeHeader.fixture.tsx`
  - `components/Organisms/SettingsActionBlock/SettingsActionBlock.fixture.tsx`
  - `components/Organisms/SettingsFlatListScreen/SettingsFlatListScreen.fixture.tsx`
  - `components/Organisms/IllustratedEmptyState/IllustratedEmptyState.fixture.tsx`
- **Evidence:** набор fixture-файлов в `satib/components/**` и `satib/wrapper/**`

### 24) Integration fixtures for screens
- **Title:** `test(fixtures): add integration fixtures for screens`
- **Функциональность:** добавлены integration fixtures для экранных сборок и ключевых сценариев.
- **Примеры:**
  - `screens/Home/Home.integration.fixture.tsx`
  - `screens/Favorites/Favorites.integration.fixture.tsx`
  - `screens/HowToOrder/HowToOrder.integration.fixture.tsx`
  - `screens/Contacts/Contacts.integration.fixture.tsx`
  - `screens/advertisement-screen/Advertisement.integration.fixture.tsx`
  - `screens/ChatDialog/ChatDialog.integration.fixture.tsx`
  - `screens/About/components/AboutContent.integration.fixture.tsx`
  - `screens/OurCompany/components/OurCompanyContent.integration.fixture.tsx`
  - `screens/Payments/Payments.integration.fixture.tsx`
- **Evidence:** integration fixture-файлы в `satib/screens/**`

---

## F) Cosmos корректировки

### 25) Cosmos runtime integration
- **Title:** `feat(cosmos): integrate Cosmos app runtime and fixture loader`
- **Функциональность:** добавлен отдельный Cosmos runtime с `NativeFixtureLoader`, переключение через env-флаг и фиксированный порт.
- **Что сделано:**
  - `App.cosmos.tsx` как отдельная точка входа для fixtures,
  - `cosmos.config.json`,
  - npm scripts `cosmos`, `ios:cosmos`, `android:cosmos`, `start:cosmos`.
- **Evidence:** `edfe2f5`, `bb035a8`, `ab4ecd1`, `satib/App.cosmos.tsx`, `satib/cosmos.config.json`

### 26) Cosmos navigation compatibility fix
- **Title:** `fix(cosmos): wrap fixtures with NavigationContainer for nav-dependent components`
- **Функциональность:** устранен падеж fixtures для компонентов, вызывающих `useNavigation` (например футер/хедер).
- **Что сделано:** в Cosmos добавлен `NavigationContainer` + minimal stack placeholder.
- **Evidence:** `satib/App.cosmos.tsx`

### 27) Pixel-perfect Cosmos docs
- **Title:** `docs(cosmos): add pixel-perfect workflow documentation`
- **Функциональность:** зафиксирован рабочий процесс по созданию/проверке fixture-состояний и запуску Cosmos.
- **Evidence:** `satib/docs/pixel-perfect-cosmos.md`

---

## G) Toast + Clipboard

### 28) BriefHintToast integration
- **Title:** `feat(toast): add compact BriefHintToast helper and global host`
- **Функциональность:** реализован компактный toast helper `showBriefHintToast` c настройками длительности/позиции/стилей и подключен глобальный host `<Toasts />` в `AppWrapper`.
- **Что интегрировано:** `@backpackapp-io/react-native-toast`.
- **Evidence:** `satib/components/Molecules/BriefHintToast/briefHintToast.ts`, `satib/wrapper/AppWrapper.tsx`

### 29) Clipboard copy in MarketingRequisitesBlock
- **Title:** `feat(clipboard): add copy-to-clipboard behavior for requisites values`
- **Функциональность:** нажатие на значение реквизита копирует текст в буфер и показывает подтверждающий toast `Скопировано`.
- **Что интегрировано:** `expo-clipboard` (`Clipboard.setStringAsync`).
- **Evidence:** `satib/components/Organisms/Marketing/MarketingRequisitesBlock/MarketingRequisitesBlock.tsx`

---

## H) Core (`satib/core`) — сделано

### 30) Core runtime foundation
- **Title:** `feat(core): implement app core runtime with provider wiring`
- **Что выполняет Core:** поднимает единый runtime приложения: `logger`, `eventBus`, `dataStore`, реакторы между auth/ws/push и React-контекст.
- **Где реализовано:** `satib/core/react/AppCoreProvider.tsx`, `satib/core/react/contexts/FamousContext.tsx`
- **Evidence:** `satib/core/react/*`

### 31) Auth ядро и безопасные запросы
- **Title:** `feat(core-auth): add TokenManager and authenticatedFetch`
- **Что выполняет:** хранение access/refresh токенов, refresh flow, единый `onUnauthorized`, авторизованный fetch с retry после refresh.
- **Где реализовано:** `satib/core/auth/TokenManager.ts`, `satib/core/auth/authenticatedFetch.ts`
- **Evidence:** `satib/core/auth/*.ts`, `satib/core/auth/*.test.ts`

### 32) DataStore ядро состояния
- **Title:** `feat(core-datastore): add lightweight datastore with actions and reducer`
- **Что выполняет:** централизует state-слой приложения (settings/chat/notifications/famous), поддерживает dispatch/subscribe и snapshot-персист.
- **Где реализовано:** `satib/core/datastore/DataStore.ts`, `satib/core/datastore/reducer.ts`, `satib/core/datastore/actions.ts`
- **Evidence:** `satib/core/datastore/*.ts`, `satib/core/datastore/*.test.ts`

### 33) EventBus и событийная связка
- **Title:** `feat(core-events): add typed EventBus for cross-module communication`
- **Что выполняет:** передает события между модулями (`auth:unauthorized`, push/ws события) без прямых зависимостей между UI и сервисами.
- **Где реализовано:** `satib/core/events/EventBus.ts`, `satib/core/events/events.types.ts`
- **Evidence:** `satib/core/events/*`

### 34) WebSocket + Push routing
- **Title:** `feat(core-realtime): add WebSocketManager and PushRouter`
- **Что выполняет:** обрабатывает realtime сообщения, нормализует события чата/уведомлений и отправляет их в event/data слой.
- **Где реализовано:** `satib/core/ws/WebSocketManager.ts`, `satib/core/push/PushRouter.ts`
- **Evidence:** `satib/core/ws/*.ts`, `satib/core/push/*.ts`

### 35) Logging + safe execute
- **Title:** `feat(core-logger): add logger with redaction and safeExecute helper`
- **Что выполняет:** структурированные логи, редактирование чувствительных полей и безопасный запуск обработчиков с capture ошибок.
- **Где реализовано:** `satib/core/logger/Logger.ts`, `satib/core/logger/ConsoleLogger.ts`
- **Evidence:** `satib/core/logger/*.ts`, `satib/core/logger/*.test.ts`

### 36) Core storage adapters
- **Title:** `feat(core-storage): add secure and sync storage adapters`
- **Что выполняет:** адаптеры для secure-хранилища токенов и sync-хранилища snapshot/state.
- **Что интегрировано:** `expo-secure-store`, `react-native-mmkv`.
- **Где реализовано:** `satib/core/storage/SecureStorageAdapter.ts`, `satib/core/storage/SyncStorage.ts`
- **Evidence:** `satib/core/storage/*.ts`, `satib/core/storage/*.test.ts`

### 37) Мелкие задачи, которые можно выделить из Core
- **Title:** `chore(core): split core follow-up tasks into small deliverables`
- **Подзадачи:**
  - описать публичный API `core` через `index.ts` по доменам (auth/events/datastore/ws/push/logger/storage);
  - добавить docs по event contracts (`event name -> payload -> consumer`);
  - вынести тест-кейсы на refresh edge-cases (network timeout / multiple 401 in flight);
  - добавить smoke-тест reactor-цепочки `ws -> eventBus -> dataStore`;
  - добавить карту редактируемых полей в logger docs;
  - зафиксировать правила персиста snapshot (что сохраняем/что нет) отдельным md;
  - выделить отдельную задачу на метрики по ws/push latency и error-rate;
  - описать интеграцию Core с экранами в формате "connected layer cookbook".
- **Статус:** done как база, подзадачи — кандидаты в следующий backlog.

---

## I) `satib/screens` — какие экраны сделаны

### 38) Home
- **Файл:** `satib/screens/Home/Home.screen.tsx`
- **Что делает:** главный экран, композиция маркетинговых и контентных блоков, точки входа в категории.

### 39) RealEstateCategory
- **Файл:** `satib/screens/RealEstateCategory/RealEstateCategory.screen.tsx`
- **Что делает:** экран категории недвижимости с фильтрацией/списком контента и переходами.

### 40) Advertisement
- **Файл:** `satib/screens/advertisement-screen/Advertisement.screen.tsx`
- **Что делает:** экран списка объявлений с компонентами карточек, фильтров и разделителей.

### 41) Favorites
- **Файл:** `satib/screens/Favorites/Favorites.screen.tsx`
- **Что делает:** экран избранного с отображением сохраненных элементов.

### 42) Contacts
- **Файл:** `satib/screens/Contacts/Contacts.screen.tsx`
- **Что делает:** экран контактной информации и каналов связи.

### 43) Policy
- **Файл:** `satib/screens/Policy/Policy.screen.tsx`
- **Что делает:** экран политики/правовой информации.

### 44) About
- **Файл:** `satib/screens/About/About.screen.tsx`
- **Что делает:** экран о компании/продукте.

### 45) OurCompany
- **Файл:** `satib/screens/OurCompany/OurCompany.screen.tsx`
- **Что делает:** отдельный экран с контентом о компании.

### 46) HowToOrder
- **Файл:** `satib/screens/HowToOrder/HowToOrder.screen.tsx`
- **Что делает:** экран инструкции по оформлению заказа.

### 47) Profile
- **Файл:** `satib/screens/Profile/Profile.screen.tsx`
- **Что делает:** экран профиля пользователя с переходами в редактирование данных.

### 48) Settings
- **Файл:** `satib/screens/Settings/Settings.screen.tsx`
- **Что делает:** экран настроек, точка входа в security/profile/requisites сценарии.

### 49) Notifications
- **Файл:** `satib/screens/Notifications/Notifications.screen.tsx`
- **Что делает:** экран настроек уведомлений и переключателей.

### 50) Chats
- **Файл:** `satib/screens/Chats/Chats.screen.tsx`
- **Что делает:** список чатов/диалогов.

### 51) ChatDialog
- **Файл:** `satib/screens/ChatDialog/ChatDialog.screen.tsx`
- **Что делает:** экран диалога (сообщения конкретного чата).

### 52) Reviews
- **Файл:** `satib/screens/Reviews/Reviews.screen.tsx`
- **Что делает:** экран отзывов.

### 53) Payments
- **Файл:** `satib/screens/Payments/Payments.screen.tsx`
- **Что делает:** экран платежей и истории операций.

### 54) EditContacts
- **Файл:** `satib/screens/EditContacts/EditContacts.screen.tsx`
- **Что делает:** редактирование контактных данных.

### 55) EditEmail
- **Файл:** `satib/screens/EditEmail/EditEmail.screen.tsx`
- **Что делает:** редактирование email.

### 56) RequisitesSettings
- **Файл:** `satib/screens/RequisitesSettings/RequisitesSettings.screen.tsx`
- **Что делает:** настройка/редактирование реквизитов.

### 57) DeleteAccount
- **Файл:** `satib/screens/DeleteAccount/DeleteAccount.screen.tsx`
- **Что делает:** сценарий удаления аккаунта.

### 58) NotFound
- **Файл:** `satib/screens/NotFound/NotFound.screen.tsx`
- **Что делает:** fallback-экран для невалидных/отсутствующих маршрутов.
