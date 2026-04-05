# RFC: Satib — мастер размещения, шаг 1 «Адрес на карте»

**Task ID:** `listing-wizard-address-map-2026-04-05`  
**Date created:** 2026-04-05  
**Last generated:** 2026-04-06 (`/generate_rfc`)  
**Last synced:** 2026-04-05 (`/sync_rfc`; микротаски **`/microtasks` 2026-04-05**)  
**Phase:** **`/microtasks`** ✅ → **`/build`** (LW-ADDR-A1…E3)  
**Status:** `synced` (продуктовые **Open questions** не блокируют mock `AddressSearchPort` и UI-скелет)  
**Complexity:** Level 3 (карта + сеть + геолокация + валидация шага)  
**Parent epic:** `listing-wizard-2026-04-05` — `memory-bank/rfc/rfc-listing-wizard-2026-04-05.md`

---

## Document links

- **task_id:** `listing-wizard-address-map-2026-04-05`
- **RFC file:** `memory-bank/rfc/rfc-listing-wizard-address-map-2026-04-05.md` (this file)
- **Related ADR:** `memory-bank/decisions/adr-20260326-category-filters-map-picker-yandex-google-fallback.md`
- **R&D:** `memory-bank/creative/rnd-category-filters-map-picker-map-providers.md`
- **Backend / contracts:** — (канон после ответа на Open question §2; опционально `memory-bank/features/listing-wizard-address-map-2026-04-05/contracts.md`)
- **Feature hub:** `memory-bank/features/listing-wizard-address-map-2026-04-05/README.md`
- **Product brief:** —
- **Impact map:** § **Scope & Impact Analysis** ниже (или `features/.../impact.md` при выносе)
- **Test matrix:** § **Edge cases & Acceptance** ниже
- **Runbook:** —
- **Engineering changelog:** `memory-bank/progress.md` / `memory-bank/decisionLog.md` — по тегу задачи при значимых PR (или —)
- **PR / commits:** —
- **Archive (when done):** —
- **Active Tasks:** `memory-bank/tasks.md` § **Active Tasks** — **`listing-wizard-address-map-2026-04-05`** (**LW-ADDR-A1…E3**)
- **Backlog:** `memory-bank/tasks.md` § **Backlog** — краткая ссылка на эту задачу + follow-up (Cosmos, production adapter)
- **Код — состояние:** `satib/features/listing-wizard/model/listingWizardState.ts` — `ListingWizardLocation`, `draft.location`
- **Код — UI сейчас:** `satib/screens/CreateListing/CreateListing.screen.tsx` — шаг 1 = `ListingWizardStepPlaceholder`
- **Реюз карт:** `satib/screens/CategoryFiltersMapPicker/` — `CategoryFiltersMapPickerMapCanvas`, Yamap + fallback
- **Reducer:** `listingWizardActions.ts` — `DRAFT_SET_LOCATION`; `listingWizardReducer.ts` — merge
- **Геолокация:** `satib/utils/requestUserGeolocation.ts`
- **Маркер «Я»:** `MapPickerPickPointMarker/MapPickerPickPointMarker.tsx`

---

## RFC body (сводка `/generate_rfc`)

### Problem & Goal

**Проблема:** на шаге 1 мастера размещения пользователь не может задать **место объявления** (адрес + координаты); в UI — заглушка, при этом в модели уже есть `draft.location`.

**Цель:** экран шага 1 с **поиском адреса сверху**, **картой** (Яндекс приоритетно, fallback по ADR), подсказками с **иерархией** (страна → город → улица → дом), кнопкой **«моё местоположение»** с брендовым **«Я»**; запись в **`draft.location`** через **`DRAFT_SET_LOCATION`**; **«Далее»** только при валидном шаге 1; **«Назад»** — в шапке (footer без вторичной кнопки — уже согласовано).

### Non-goals

- Серверный автосейв черновика; маршруты/пробки; полнофункциональные «Карты»; расширение `ListingWizardLocation` сверх v1 без контракта публикации.

### User flow (happy path)

```mermaid
sequenceDiagram
  participant U as User
  participant UI as Step1 UI
  participant Port as AddressSearchPort
  participant G as Geolocation
  participant RW as Reducer

  U->>UI: ввод в поиске
  UI->>Port: searchSuggestions debounced
  Port-->>UI: AddressSearchSuggestion[]
  U->>UI: выбор подсказки
  UI->>RW: DRAFT_SET_LOCATION

  alt геолокация
    U->>UI: кнопка Я
    UI->>G: requestUserGeolocation
    G-->>UI: coords
    UI->>RW: DRAFT_SET_LOCATION
    UI->>Port: reverseGeocode
    Port-->>UI: label
    UI->>RW: DRAFT_SET_LOCATION
  else тап по карте
    U->>UI: tap map
    UI->>Port: reverseGeocode
    Port-->>UI: label + coords
    UI->>RW: DRAFT_SET_LOCATION
  end

  U->>UI: Далее
  UI->>UI: isListingWizardStep1Valid
  alt valid
    UI->>RW: WIZARD_NEXT
  else invalid
    UI->>U: toast
  end
```

### Wizard state (контекст шага 1)

```mermaid
stateDiagram-v2
  [*] --> Step0
  Step0 --> Step1: WIZARD_NEXT если шаг 0 валиден
  Step1 --> Step2: WIZARD_NEXT если шаг 1 валиден
  Step1 --> Step0: WIZARD_BACK header
  Step2 --> Step1: WIZARD_BACK
  note right of Step1 : draft.location источник правды\nдля карты и поля поиска
```

### Integration points

| Система | Роль |
|---------|------|
| **React Navigation / мастер** | Шаг 1 внутри `CreateListing` FlatList, без отдельного `navigate(MapPicker)` как единственного решения |
| **MapKit / YaMap + fallback** | Канвас карты; политика ключа — `mapPickerEnginePolicy`, `EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY` |
| **`AddressSearchPort`** | `searchSuggestions` + `reverseGeocode`; реализация — адаптер (Yandex HTTP или backend) |
| **`requestUserGeolocation`** | Координаты «Я»; затем reverse geocode |
| **`DRAFT_SET_LOCATION`** | Единственный путь обновления `draft.location` из UI шага 1 |

### Data model (кратко)

- **`ListingWizardLocation`:** `latitude`, `longitude`, `addressLabel` — см. § **Data Contracts** ниже.
- **Порт и типы подсказок:** `AddressSearchSuggestion`, `ReverseGeocodeResult` — см. тот же §.

### Error model (сводка)

Сеть / таймаут / 5xx → toast, без краша. Отказ геолокации → toast, сброс loading. Гонки поиска → `AbortSignal` + `requestId`. `reverseGeocode` → `null`: не затирать осмысленный предыдущий draft без решения продукта. Полная таблица — § **Edge cases**.

### Observability

Структурные события без PII в user-facing логах: старт/ошибка поиска (без полного query), ошибка reverse geocode, отказ геолокации — см. § Edge cases п.2.

### Test plan (матрица)

| Область | Минимум |
|---------|---------|
| Domain | `isListingWizardStep1Valid` — unit |
| Port | мок `AddressSearchPort` в RNTL |
| UI | happy path выбора адреса; отказ геолокации; «Далее» при невалидном шаге 1 |
| i18n | Lingui `en`/`ru` для новых строк |

Полный DoD-чеклист — § Edge cases п.3.

### Предлагаемые фазы `/build`

| Фаза | Содержание |
|------|------------|
| **A** | Типы порта + mock/stub-реализация + Jest на маппинг/валидацию |
| **B** | Презентационный каркас Step1 (Triple Split или block props) + `testID` + стили |
| **C** | Встраивание **pick-only** карты (реюз/вынос из MapPicker) + маркер «Я» + fallback |
| **D** | Поле поиска + список подсказок + debounce/abort + `DRAFT_SET_LOCATION` |
| **E** | Guard «Далее»/свайп как у шага 0 + RNTL + Lingui extract/compile |

**Детализация intake** (scope, бизнес-формулировки, полные контракты, edge-таблица) — в секциях ниже; при расхождении **приоритет у этой сводки** после явного обновления через **`/sync_rfc`**.

---

## Scope & Impact Analysis (`/step2_scan` 2026-04-05)

### Что уже готово в коде (низкий риск)

| Область | Файлы / модули | Заметка |
|--------|----------------|---------|
| Состояние черновика | `listingWizardState.ts` — `ListingWizardLocation` | `latitude` / `longitude` / `addressLabel` |
| Обновление локации | `DRAFT_SET_LOCATION` в `listingWizardActions.ts` + `listingWizardReducer.ts` | Merge partial; тесты в `listingWizardReducer.test.ts` |
| Политика Yamap vs RNM | `CategoryFiltersMapPicker/utils/mapPickerEnginePolicy.ts` | `EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY`, `resolveUseYandexMap` |
| Инициализация MapKit | `CategoryFiltersMapPicker.connected.tsx` — `YaMap.init` | Паттерн копировать или вынести в shared helper |
| Канвас карты + zoom/маркер | `CategoryFiltersMapPickerMapCanvas.tsx`, `CategoryFiltersMapPickerMapEngine.tsx` | Тяжёлый компонент: кластеры mock listings, explore — **не все пропсы нужны шагу 1** |
| Маркер выбранной точки «Я» | `MapPickerPickPointMarker.tsx` | Уже соответствует продуктовому запросу «иконка Я» |
| Геолокация пользователя | `requestUserGeolocation.ts` | Используется в `CategoryFiltersMapPicker.connected` — готовый контракт `ok` / `reason` |
| Тема / токены карт | `restyleTheme` — `mapPicker*` | Переиспользовать для шага 1 |

### Где встраивать UI шага 1

| Файл | Сейчас | Изменение |
|------|--------|-----------|
| `CreateListing.screen.tsx` | `item === 0` → Step0; иначе `ListingWizardStepPlaceholder` | Для **`item === 1`** отдать **новый** view (например `listingWizardStep1` prop — аналогично step0) |
| `CreateListing.connected.tsx` | Прокидывает только `listingWizardStep0` | Собрать **Triple Split** шага 1 или презентационный блок + `dispatch({ type: 'DRAFT_SET_LOCATION', … })` |
| `ListingWizardStepPlaceholder.tsx` | Заглушка «…» | Остаётся для шагов **2–6** до отдельных задач |

### Новые / сильно затронутые зоны (высокий объём)

| Зона | Почему |
|------|--------|
| **HTTP-слой геокодинга / подсказок** | В репозитории **нет** готового клиента suggest/reverse-geocode под сценарий «страна → город → улица → дом»; потребуется модуль в `satib/api/*` или `satib/services/*` + типы + моки Jest |
| **Упрощённый «picker map»** | `CategoryFiltersMapPicker` заточен под **фильтры** (mock listings, explore sheet, city/district). Варианты: **(A)** новый лёгкий экран/организм **SinglePointMap** с вынесением общих частей из MapCanvas; **(B)** расширить пропсы MapCanvas (`listingPins={[]}`, скрыть explore) — риск регрессий в `CategoryFiltersMapPicker` |
| **Валидация шага 1** | Сейчас `WIZARD_NEXT` с шага 0 проверяется через `isListingWizardStep0Valid`; для шага 1 — новая функция (например `isListingWizardStep1Valid`) + опционально блокировка свайпа `onViewableItemsChanged` (паттерн как у шага 0) |
| **Тесты** | RNTL для Step1; моки `react-native-yamap` / `react-native-maps` (уже есть в проекте для map picker) |

### Риски и конфликты

1. **Два паттерна навигации:** фильтры открывают карту **отдельным** экраном стека (`CategoryFiltersMapPicker`); мастер — **горизональный FlatList** внутри `CreateListing`. Шаг 1 должен жить **внутри страницы** — нельзя просто `navigate(MapPicker)` без потери единого CTA/хедера мастера (если только не сознательно не делать sub-route).
2. **Раздувание `CreateListing.connected.tsx`** — уже держит дерево категорий, pickers; Step1 добавит геокодинг — имеет смысл вынести хук `useListingWizardStep1Vm` или отдельный `ListingWizardStep1.connected.tsx`.
3. **Ключи API:** `EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY` есть для MapKit; **HTTP Geocoder** может требовать **отдельный** ключ/ограничения — уточнение в `/step3_data`.

### Рекомендации по реюзу (без решения за продукт)

- Вынести в **`components/Organisms/`** или `screens/CreateListing/components/` минимальный **«карта одной точки + контролы зума + my location»** на базе существующих примитивов MapCanvas/MapEngine, с параметром **`browseMode: 'pickOnly'`** вместо копипасты всего `CategoryFiltersMapPicker`.
- **`MapPickerPickPointMarker`** и **`requestUserGeolocation`** подключать напрямую.

---

## Business Requirements (`/step1_business` 2026-04-05)

### Ценность для пользователя

1. Быстро выбрать адрес **текстом** (поиск) или **картой** (тап / центр карты / «моё местоположение»).
2. Видеть **согласованную** подпись адреса и точку на карте до перехода к шагу 2.
3. При возврате **назад** с шага 2 на шаг 1 — **те же** введённые данные (источник правды — reducer + `draft`).

### Сценарии (happy path)

| # | Сценарий | Результат |
|---|----------|-----------|
| S1 | Пользователь вводит запрос в поле сверху | Список подсказок, отсортованный/сгруппированный по уровню детализации (**страна → город → адрес → дом**); выбор строки → обновление `addressLabel`, при необходимости **центр карты** и маркер |
| S2 | Пользователь тапает по карте (или двигает карту — **если режим разрешён**) | **Reverse geocode** (или эквивалент) → обновление `addressLabel` + `latitude`/`longitude` |
| S3 | Пользователь нажимает кнопку геолокации с **иконкой «Я»** | Запрос разрешений → текущие координаты → карта и адрес обновлены |
| S4 | Пользователь жмёт **«Далее»** | Валидация минимального набора (например, непустой адрес и/или валидные координаты — **уточнить в step3**) → `WIZARD_NEXT` |
| S5 | Пользователь жмёт **«Назад»** в шапке на шаге 1 | `WIZARD_BACK` → шаг 0, **без** потери черновика шага 0 |

### Нефункциональные требования (черновик)

- **Производительность:** debounce на поиск и на reverse geocode при движении карты (избегать шторма запросов).
- **Ошибки сети:** понятный fallback (повтор, офлайн-сообщение) без падения экрана.
- **Доступность:** `testID` на поле поиска, кнопку «Я», основной маркер; подписи для screen reader.
- **Безопасность:** не логировать полный адрес и точные координаты в production-логах без политики; ключи API — не в git (env).
- **Соответствие картам:** при наличии ключа Яндекса — основной провайдер; иначе fallback как в **CategoryFiltersMapPicker** (ADR выше).

### Не-цели (на этом этапе intake)

- Серверный **сохранённый черновик** объявления.
- Построение маршрутов, пробки, слои POI сверх необходимого для выбора точки.
- Полная **1:1** копия приложения «Яндекс.Карты» (только сценарий выбора точки для объявления).

### Неизвестности / зависимости

- Конкретный **HTTP API** подсказок и reverse geocode (прямой Yandex vs **прокси бэкенда**).
- Продуктовый выбор: карта **фиксированного центра** (тап только по маркеру?) vs **свободное панорамирование** с автоподстановкой адреса.
- Юридические/брендовые ограничения на **иконку «Я»** (asset от дизайна / гайд Яндекса).

---

## Data Contracts & Types (`/step3_data` 2026-04-05)

### 1. Источник правды в мастере (без изменений модели v1)

**Тип:** `ListingWizardLocation` в `listingWizardState.ts`

| Поле | Тип | Назначение |
|------|-----|------------|
| `latitude` | `number \| null` | Широта выбранной точки |
| `longitude` | `number \| null` | Долгота выбранной точки |
| `addressLabel` | `string` | Одна строка для UI и последующей отправки на бэкенд |

**Действие:** `DRAFT_SET_LOCATION` с `Partial<ListingWizardLocation>` — **merge** в reducer (уже реализовано). Новых action-типов для v1 **не требуется**, если не вводим отдельные поля (см. расширения ниже).

**Расширения (не v1, опционально позже):** `countryCode`, `cityId`, сырой `providerRef` — только после контракта API публикации объявления.

### 2. Фасад геоданных (провайдер-агностичный слой)

Вводится **внутренний** контракт между UI шага 1 и сервисом подсказок/геокодинга (реализация: Yandex HTTP, прокси бэкенда и т.д.). Имена файлов на этапе `/build` — например `satib/features/listing-wizard/data/addressGeocodeTypes.ts` или `satib/services/addressSearch/`.

```typescript
/** Уровень детализации для сортировки групп в списке (страна → … → дом). */
export type AddressComponentKind =
  | 'country'
  | 'region'
  | 'locality'
  | 'street'
  | 'house'
  | 'other';

/** Одна подсказка в выпадающем списке поиска. */
export type AddressSearchSuggestion = {
  id: string;
  /** Основная строка (например улица + дом). */
  primaryText: string;
  /** Вторичная (район, город). */
  secondaryText?: string;
  kind: AddressComponentKind;
  /** Для сортировки внутри экрана: меньше = выше в группе / приоритетнее. */
  sortRank: number;
  position: { latitude: number; longitude: number };
  /** То, что пишем в draft.location.addressLabel после выбора. */
  formattedLabel: string;
};

/** Результат обратного геокодирования по координатам. */
export type ReverseGeocodeResult = {
  formattedLabel: string;
  position: { latitude: number; longitude: number };
};
```

**Интерфейс сервиса (порт):**

```typescript
export type AddressSearchPort = {
  searchSuggestions(query: string, signal?: AbortSignal): Promise<AddressSearchSuggestion[]>;
  reverseGeocode(latitude: number, longitude: number, signal?: AbortSignal): Promise<ReverseGeocodeResult | null>;
};
```

Маппинг ответа **внешнего** API (Yandex Geocoder, собственный JSON и т.д.) → `AddressSearchSuggestion[]` / `ReverseGeocodeResult` — в **одном** модуле-адаптере, чтобы UI не зависел от провайдера.

### 3. Валидация шага 1 (доменное правило)

Новая чистая функция (например `isListingWizardStep1Valid(location: ListingWizardLocation): boolean`):

- **Минимум v1 (черновик до ответа продукту):** `addressLabel.trim().length > 0` **и** `latitude`/`longitude` **конечные числа** (оба не `null`).
- **Альтернатива (если продукт разрешит только текст):** достаточно непустого `addressLabel` — тогда координаты опциональны; это ослабляет карту и должно быть явно зафиксировано в Open questions.

Подключение: **`onPressPrimaryCta`** в `CreateListing.connected.tsx` при `stepIndex === 1` — как сейчас для шага 0: toast + без `WIZARD_NEXT` при невалидности; опционально зеркальный guard в **`onViewableItemsChanged`** для свайпа со шага 1 на шаг 2.

### 4. Переменные окружения и секреты

| Переменная | Уже в проекте | Назначение |
|------------|---------------|------------|
| `EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY` | Да (`app.config`, MapPicker) | Нативный **MapKit** (YaMap) |
| HTTP Geocoder / Suggest | **TBD** | Отдельный ключ или **только backend** — решение по Open question #2; если только MapKit-ключ имеет доступ к HTTP — уточнить в документации Яндекса / у бэкенда |

**Правило:** ключи не коммитить; в логах — без полного запроса и сырого адреса в production (см. NFR step1).

### 5. Поток данных (lifecycle)

```mermaid
flowchart LR
  subgraph UI["Шаг 1 UI"]
    Search[Поле поиска]
    Map[Карта / тап]
    MyLoc[Кнопка геолокации]
  end
  subgraph Port["AddressSearchPort"]
    S[searchSuggestions]
    R[reverseGeocode]
  end
  subgraph State["ListingWizard"]
    D[DRAFT_SET_LOCATION]
    Draft[draft.location]
  end
  Search --> S
  Map --> R
  MyLoc --> D
  S -->|выбор строки| D
  R -->|успех| D
  D --> Draft
```

- **Геолокация:** `requestUserGeolocation` → при `ok` — `DRAFT_SET_LOCATION` с координатами → затем **асинхронно** `reverseGeocode` → снова `DRAFT_SET_LOCATION` с `addressLabel` (или один merge в connected после await).
- **Поиск:** debounce ввода → `searchSuggestions` → список; onSelect → один `DRAFT_SET_LOCATION` с `formattedLabel` + `lat`/`lng`.

### 6. Производительность и конкуренция

| Механизм | Рекомендация |
|----------|----------------|
| Debounce поиска | 300–500 ms после последнего символа |
| Reverse geocode при движении карты | 400–600 ms после остановки (если включён режим pan) |
| Отмена запросов | `AbortSignal` на каждый вызов порта; при новом запросе — abort предыдущего |
| Идемпотентность UI | Игнорировать ответ, если `requestId` / порядок изменился (как в других списках с поиском) |

### 7. Зависимости от ответов Open questions

- **#1 (карта неподвижна vs pan):** если карта **неподвижна**, поток **`reverseGeocode` от камеры** не используется; остаются тап по карте, поиск, «Я».
- **#2 (клиент vs backend):** адаптер реализует `AddressSearchPort`; тело HTTP — за пределами UI-слоя.

---

## Edge cases & Acceptance (`/step4_edge` 2026-04-05)

### 1. Поведение по сценариям

| Сценарий | Ожидаемое поведение |
|----------|---------------------|
| **Геолокация: отказ / «никогда»** | Не крашить; короткий **toast** (Lingui) с понятным текстом; кнопка «Я» остаётся доступной для повторного запроса или скрывается по продуктовому решению — зафиксировать в `/build`. |
| **Геолокация: сервис выключен / таймаут** | Как отказ; без бесконечного спиннера; сброс loading-состояния кнопки. |
| **Поиск: пустая строка / только пробелы** | Не дергать порт (или один «сброс списка»); без лишних запросов и мигания списка. |
| **Поиск: сеть недоступна / 5xx / таймаут** | Toast с общим текстом ошибки; список пустой или последний успешный — по UX-выбору; **retry** опционально (не блокер v1). |
| **Поиск: гонки (медленный ответ опережает быстрый)** | `AbortSignal` + монотонный **`requestId`** (см. § Data 6): устаревший ответ **не** перезаписывает `draft.location` и не затирает список актуальным запросом. |
| **Двойной тап «Далее» / быстрый свайп** | Пока идёт валидация или критичный async — **primary CTA disabled** или идемпотентный guard (как на шаге 0). |
| **Выбор подсказки → reverse geocode падает** | Координаты из подсказки уже в draft — **сохранить**; `addressLabel` из подсказки (`formattedLabel`) оставить; при необходимости toast «адрес уточните вручную» только если label пустой. |
| **Reverse geocode вернул `null`** | Не очищать уже введённый пользователем текст; если координаты есть без label — показать toast или оставить поле адреса редактируемым (продукт). |
| **Тап по карте вне суши / без адреса** | Адаптер возвращает `null` → не затирать предыдущий валидный draft без явного действия пользователя или показать неблокирующее сообщение. |
| **Карта: инициализация YaMap / fallback** | Следовать ADR по fallback; при полном отказе — понятный empty/error state, не белый экран. |
| **Назад с шага 1 на шаг 0 и снова вперёд** | `draft.location` **сохраняется**; карта и поле поиска отражают сохранённое состояние (re-hydrate из draft). |
| **Шаг 1 невалиден, пользователь жмёт «Далее»** | Toast + **нет** `WIZARD_NEXT` (зеркало шага 0); при свайпе между шагами — тот же guard, если применим к текущему скроллу мастера. |
| **Повторный выбор той же подсказки** | Идемпотентно: тот же `draft.location`, без дублирующих запросов или с безопасным no-op. |
| **Android hardware back на шаге 1** | Как сейчас в мастере: возврат на шаг 0 или выход с шага 0 — без расхождения с header back. |

### 2. Логирование (без PII в production UI)

- События: `address_search_started` / `address_search_error` (код, не полный query), `reverse_geocode_error`, `geolocation_denied` — **без** сырого адреса и координат в user-visible логах; при необходимости округлённые координаты только в dev.

### 3. Acceptance checklist (DoD для `/build`)

- [ ] Шаг 1 отображает карту (YaMap + fallback по ADR) и поле поиска с иерархической выдачей (или согласованным порядком из адаптера).
- [ ] Кнопка «моё местоположение» с маркером/иконкой **«Я»** (или утверждённый asset); отказ геолокации обработан (см. таблицу).
- [ ] Выбор подсказки и (при включённом режиме) тап по карте обновляют `draft.location` через `DRAFT_SET_LOCATION`.
- [ ] «Далее» с шага 1 без валидных данных — toast, перехода нет; с валидными — переход на шаг 2.
- [ ] Debounce поиска и отмена запросов не дают «прыгающего» адреса при быстром вводе.
- [ ] RNTL: минимум happy-path + отказ геолокации (мок порта) + невалидный «Далее».
- [ ] Lingui: новые строки в `en`/`ru` каталогах.

---

## Execution Plan (Microtasks) — зеркало `tasks.md`

**Канон чекбоксов:** `memory-bank/tasks.md` § **Active Tasks** → задача **`listing-wizard-address-map-2026-04-05`** (`/microtasks` 2026-04-05).

### Верхний уровень (фазы)

| # | ID | Содержание | Depends | Status |
|---|-----|------------|---------|--------|
| 1 | **A** | Порт + мок + `isListingWizardStep1Valid` (**A1–A3**) | — | [ ] |
| 2 | **B** | UI-каркас шага 1 (**B1–B3**) | A1 | [ ] |
| 3 | **C** | Pick-only карта + «Я» + fallback (**C1–C3**) | B1 | [ ] |
| 4 | **D** | Поиск, debounce/abort, dispatch, гео/reverse (**D1–D3**) | A2, B1, C2 | [ ] |
| 5 | **E** | Guard «Далее», RNTL, Lingui (**E1–E3**) | A3, D2, D3 | [ ] |

### Атомарные шаги (сводка)

| ID | Scope | Кратко | depends |
|----|-------|--------|---------|
| **LW-ADDR-A1** | mobile | Типы + `AddressSearchPort` | — |
| **LW-ADDR-A2** | tests | Mock порта + Jest контракта | A1 |
| **LW-ADDR-A3** | mobile + tests | `isListingWizardStep1Valid` + Jest | — |
| **LW-ADDR-B1** | mobile + i18n | `ListingWizardStep1/` view + слоты | A1 |
| **LW-ADDR-B2** | mobile | `CreateListing.screen` `item === 1` | B1 |
| **LW-ADDR-B3** | mobile | `testID` матрица | B1 |
| **LW-ADDR-C1** | mobile | Pick-only карта / вынос из MapPicker | B1 |
| **LW-ADDR-C2** | mobile | YaMap.init + маркер «Я» | C1 |
| **LW-ADDR-C3** | mobile | Fallback ADR + error state | C2 |
| **LW-ADDR-D1** | mobile | Debounce + abort/requestId | A2, B1 |
| **LW-ADDR-D2** | mobile | Список подсказок → `DRAFT_SET_LOCATION` | D1 |
| **LW-ADDR-D3** | mobile | Тап/гео → reverse → draft | A2, C2, B3 |
| **LW-ADDR-E1** | mobile | Guard `WIZARD_NEXT` шаг 1 | A3, D2 |
| **LW-ADDR-E2** | tests + mobile | RNTL матрица | E1, D3 |
| **LW-ADDR-E3** | i18n | Lingui extract/compile | B2, D3 |

---

## Architecture Decisions

| Решение | Обоснование | Артефакт |
|---------|-------------|----------|
| Яндекс MapKit как основной движок карты в приложении | Уже принято для фильтров | **ADR** `adr-20260326-category-filters-map-picker-yandex-google-fallback.md` |
| Fallback на Google/RNM при отсутствии ключа | См. ADR | тот же ADR |
| Геокодинг/подсказки за **портом** `AddressSearchPort` | Смена Yandex HTTP ↔ backend без переписывания UI | § **Data Contracts** |
| Шаг 1 **внутри** `CreateListing`, без обязательного `navigate(CategoryFiltersMapPicker)` | Единый хедер/CTA мастера | § **Scope & Impact** |

*Отдельный ADR только на HTTP-геокодинг — после ответа на Open question §2.*

---

## R&D References

- `memory-bank/creative/rnd-category-filters-map-picker-map-providers.md` — провайдеры карт, контекст Yamap/Google.

---

## Open questions (макс. 2 для ответа продукту/бэку)

1. **Режим карты в v1:** по умолчанию **нельзя двигать** (только тап/поиск/«Я») или **можно двигать** с debounced reverse geocode при остановке камеры?
2. **Геокодинг:** клиент вызывает **Yandex API** напрямую (ключ в приложении / EAS) или ожидается **endpoint бэкенда**, возвращающий нормализованную строку и координаты?

---

## Coverage Checklist (`/sync_rfc`)

- [x] step1_business: требования в § Business Requirements
- [x] step2_scan: touch points в § Scope & Impact Analysis
- [x] step3_data: контракты в § Data Contracts & Types
- [x] step4_edge: edge + DoD в § Edge cases & Acceptance
- [x] `/generate_rfc`: сводка в § RFC body
- [x] Document links: hub, ADR, R&D, опциональные поля помечены «—»
- [x] Execution Plan: фазы **A–E** + атомарные **LW-ADDR-A1…E3** в `tasks.md` § **Active Tasks** (`/microtasks` 2026-04-05)
- [ ] Отдельный ADR на транспорт геокодера — после ответа Open question §2

---

## Next steps (RFC pipeline)

1. ~~**`/step2_scan`**~~ — § **Scope & Impact Analysis**
2. ~~**`/step3_data`**~~ — § **Data Contracts & Types**
3. ~~**`/step4_edge`**~~ — § **Edge cases & Acceptance**
4. ~~**`/generate_rfc`**~~ — § **RFC body (сводка)** выше
5. ~~**`/sync_rfc`**~~ — hub **`features/listing-wizard-address-map-2026-04-05/README.md`**, **Last synced**, микротаски
6. ~~**`/microtasks`**~~ — § **Execution Plan** + `tasks.md` § **Active Tasks** (**LW-ADDR-A1…E3**)
7. **`/build`** — по фазам A→E (чеклист в **Active Tasks**)
