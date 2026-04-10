# R&D: CategoryFiltersMapPicker geocode + reverse + pin focus flow

**Date:** 2026-04-10  
**Task:** category-filters-map-picker-geocode-reverse-pin-flow-2026-04-10  
**Status:** final  
**Triggered by:** /rnd

## Research Question
Как лучше реализовать flow "ввёл Ташкент -> получил координаты -> карта навелась", а также "тап по карте -> reverse geocoding адреса -> маркер и центрирование" без регрессии существующего dual-map UX и pin-fabric?

## Constraints (non-negotiable)
- Stack: React Native/Expo + TypeScript; только React Navigation.
- Карты: `react-native-yamap` primary + `react-native-maps` fallback (ADR-20260326).
- Pin orchestration уже идет через `core/maps/fabric` и `PinController` (R&D 2026-04-10, Option 2).
- Нельзя ломать текущий контракт `pickedMap` (`lat/lng/address/source`).
- На клиенте нужен graceful fallback при ошибках геокодинга (нет сети, пустой ответ, нет прав геолокации).
- Existing ADRs:
  - `memory-bank/decisions/adr-20260326-category-filters-map-picker-yandex-google-fallback.md`
  - `memory-bank/decisions/adr-20260326-category-filters-map-picker-markers-currency-yamap-clustering.md`

## Options

### Option 1 — Direct provider calls in connected layer
В `CategoryFiltersMapPicker.connected.tsx` добавить прямые вызовы геокодера:
- `searchCity(query)` для "Ташкент"
- `reverseGeocode(lat,lng)` при тапе по карте/кнопке "Я"
- при выборе результата: `SET_VIEWPORT`/`SEARCH_BY_COORDINATE` + камера на найденную точку

Плюсы: быстро и мало файлов.  
Минусы: бизнес-логика карты размазывается в screen-connected; сложнее переиспользовать в других экранах (например, CreateListing).

### Option 2 — Fabric-level geocode ports + flow orchestrator (recommended)
Добавить в `core/maps/fabric` публичные порты и orchestration-функции:
- `MapGeocodePort`:
  - `searchByText(query, opts)` -> `MapGeocodeCandidate[]`
  - `reverseByCoordinate(lat, lng, opts)` -> `MapReverseGeocodeResult | null`
- `MapPinFlowPort` (тонкий orchestration layer над `PinController`):
  - `applySearchResult(candidate)`
  - `applyMapTap(lat,lng)`
  - `applyMyLocation(lat,lng)`
  - `focusPin(pinId)`

`CategoryFiltersMapPicker` остается тонким: UI events -> port calls -> reducer events -> camera sync.

Плюсы: чистые границы, reuse для `CreateListing` и других map-screens, проще тестировать edge-cases.  
Минусы: больше начальной структуры.

### Option 3 — Backend-first geocoding endpoint
Клиент отправляет запросы на backend (`/geo/search`, `/geo/reverse`), сервер сам выбирает провайдера и нормализует ответ.

Плюсы: единый контракт, проще управлять квотами/провайдерами.  
Минусы: зависит от backend roadmap; выше time-to-market для текущей mobile-задачи.

## Trade-offs

| Criterion | Option 1 | Option 2 | Option 3 |
|-----------|----------|----------|----------|
| Security | Средне (ключи и логика в UI-слое) | Лучше (ключи/адаптеры изолированы в port) | Лучше всего (ключи на backend) |
| Go/RN compatibility | Высокая (RN-only) | Высокая (RN + готовый мост к backend) | Средняя (нужен backend scope) |
| Performance | Высокая | Высокая | Средняя (доп. hop сетью) |
| Maintainability | Средняя | Высокая | Средняя до стабилизации контракта |
| Docker/CI impact | Нет | Нет | Есть (API + контрактные тесты) |
| Time to implement | Низкое | Среднее | Высокое |

## Recommendation
**Option 2** is recommended.

Rationale:
- Она закрывает текущий продуктовый flow прямо сейчас (поиск "Ташкент", reverse по тапу, центрирование по выбранному пину) без блокировки на backend.
- Поддерживает уже принятый курс на `PinController` как single source of truth для pin-state.
- Дает четкий публичный API в `core/maps/fabric`, который можно переиспользовать в `CreateListing` Step1.
- Позволяет позже безболезненно перейти на backend-first геокодинг (Option 3), подменив реализацию порта, не переписывая UI.

## Supplement: map controls (`Zoom in` / `Zoom out` / `Моя точка`)

### Supplemental Question
Как реализовать 3 map-control кнопки так, чтобы:
- `Zoom in` / `Zoom out` работали одинаково в YaMap и RN Maps,
- кнопка "Моя точка" центрировала карту на **текущем pin-marker**, а не на device GPS.

### Supplemental options

#### Option A — UI-only controls in `MapCanvas`
- Кнопки вызывают `mapEngineAdapter.zoomBy(...)` и `setCenter(markerLat, markerLng, ...)` прямо в canvas.
- Быстро, но логика управления камерой размазывается между `MapCanvas` и connected.

#### Option B — Fabric controls port + pin-anchor semantics (recommended)
- Добавить в `core/maps/fabric` thin-порт управления камерой:
  - `zoomIn(anchor)`
  - `zoomOut(anchor)`
  - `centerOnPin(pinCoordinate)`
- В качестве `anchor`/`pinCoordinate` использовать **selected marker** (`markerLat/markerLng` или `focusedPin`), а не текущую геолокацию устройства.
- UI-слой только эмитит intent (`ZOOM_IN`, `ZOOM_OUT`, `CENTER_ON_PIN`), orchestration остаётся в fabric.

#### Option C — Backend-mediated camera intents
- Состояние центра/зума вычисляет backend и возвращает "camera intent".
- Для текущего mobile scope избыточно и добавляет сетевую задержку в интерактивный жест.

### Supplemental trade-offs

| Criterion | Option A | Option B | Option C |
|-----------|----------|----------|----------|
| UX responsiveness | Высокая | Высокая | Средняя |
| Maintainability | Средняя | Высокая | Низкая/средняя |
| API complexity | Низкая | Средняя | Высокая |
| Time to ship | Низкое | Среднее | Высокое |

### Supplemental recommendation
**Option B**: `Zoom in/Zoom out` через единый fabric-порт и кнопка "Моя точка" как `centerOnPin` по текущему marker/focused pin.

Это напрямую соответствует продуктовому требованию: "установка моего местоположения" = позиция установленного пина, а не GPS пользователя.

## What to add in public API (fabric)

Минимальный публичный слой, которого сейчас не хватает:

1. `MapGeocodePort` и связанные модели:
- `MapGeocodeCandidate` (`id`, `title`, `subtitle`, `latitude`, `longitude`, `precision`)
- `MapReverseGeocodeResult` (`addressLabel`, `city`, `district`, `countryCode`)

2. `MapPinFlowInput` / `MapPinFlowOutput`:
- входы: `searchQuery`, `selectedCandidate`, `mapTapCoordinate`, `myLocationCoordinate`
- выходы: `nextCenter`, `nextMarker`, `resolvedAddress`, `pinControllerEvents[]`

3. `MapPinFlowEvents` (поверх `PinControllerEvent`):
- `SEARCH_APPLIED`
- `MAP_TAP_APPLIED`
- `MY_LOCATION_APPLIED`
- `PIN_FOCUSED`

4. Utility contracts:
- `normalizeSearchQuery(query)` (trim/space fold)
- `isValidCityCandidate(candidate, bounds?)`
- `resolveFallbackCenter(viewportCenter, cityCenter, myLocation)`

5. Camera controls contracts:
- `MapCameraControlsPort.zoomIn(anchor: { latitude; longitude }): void`
- `MapCameraControlsPort.zoomOut(anchor: { latitude; longitude }): void`
- `MapCameraControlsPort.centerOnPin(pin: { latitude; longitude }): void`

## Edge cases to include in /build tests
- Пустой search result по "Ташкент" -> не трогаем marker, показываем user notice.
- Reverse geocode не вернул адрес -> fallback `Точка: lat, lng`.
- Тап по маркеру -> камера центрируется на этом маркере и остается на нем.
- `my_location` недоступен -> fallback origin для nearest = viewport center.
- Повторный выбор того же пина -> идемпотентное поведение (без дрожания камеры).

## Supplement 2: текущие координаты -> адрес (reverse geocoding)

### Supplemental Question
Как корректно преобразовывать выбранные на карте координаты (`lat/lng`) в адрес, чтобы пользователь всегда видел человекочитаемое местоположение, а не только `lat,lng`?

### Supplemental options

#### Option A — локальный stub-only (as-is)
- Использовать только `tryMatchCityByCoordinates`/локальные bounds.
- Если совпадения нет, оставлять `lat,lng`.

Плюсы: нулевые внешние зависимости, быстро.  
Минусы: низкая точность, нет улицы/дома, плохой UX вне предопределенных городов.

#### Option B — provider-backed reverse geocoding + local fallback (recommended for v1)
- В `MapGeocodePort.reverseByCoordinate` подключить реальный провайдер (через backend или прямой adapter) для получения адреса.
- Сохранить локальный fallback:
  - если сеть/квота/5xx — попытка `tryMatchCityByCoordinates`;
  - если и она не сработала — fallback `Точка: {lat}, {lng}`.
- Нормализовать ответ в `MapReverseGeocodeResult` (`addressLabel`, `city`, `district`, `countryCode`).

Плюсы: production-качество адреса при контролируемом graceful degradation.  
Минусы: нужна интеграция провайдера и обработка лимитов/ошибок.

#### Option C — backend-only reverse geocoding endpoint
- Клиент всегда ходит в backend endpoint (например, `GET /geo/reverse?lat=...&lng=...`), backend инкапсулирует провайдера.

Плюсы: ключи/квоты только на сервере, единый контракт для всех клиентов.  
Минусы: зависимость от backend roadmap и дополнительный hop даже для простого map tap.

### Supplemental trade-offs

| Criterion | Option A | Option B | Option C |
|-----------|----------|----------|----------|
| Точность адреса | Низкая | Высокая | Высокая |
| Time to ship (mobile) | Низкое | Среднее | Высокое |
| Надежность при сетевых сбоях | Средняя | Высокая (fallback) | Средняя |
| Безопасность ключей | Высокая | Средняя/высокая (зависит от интеграции) | Высокая |
| Переиспользуемость | Низкая | Высокая | Высокая |

### Supplemental recommendation
**Option B** для текущей задачи: production reverse geocoding в `MapGeocodePort` с обязательным fallback на локальную логику и затем на `lat,lng`.

Это закрывает пользовательское требование "текущие координаты перевести в адрес" без блокировки на отдельную backend-задачу, и сохраняет путь к Option C позже (через подмену реализации порта).

### Implementation notes for `/build`
- Добавить adapter-реализацию `MapGeocodePort` в `CategoryFiltersMapPicker.connected.tsx`:
  - `reverseByCoordinate(lat, lng)` -> внешний provider call -> normalize -> `MapReverseGeocodeResult`.
- При `onRegionChange`/`onMapPress` обновлять `markerLabel` именно из `addressLabel`, а не только из координат.
- Для UX fallback формировать `addressLabel` как:
  1) provider address  
  2) city match from local bounds  
  3) `Точка: {lat.toFixed(6)}, {lng.toFixed(6)}`
- Добавить debounce/cancel для reverse запросов при частом drag/press (чтобы не гонять лишние запросы).
- Добавить тесты на сценарии: success, provider timeout, empty provider response, fallback-to-coordinates.

## Supplement 3: top search bar + back + filter modal + 3 режима

### Supplemental Question
Как правильно встроить верхний chrome-блок карты (кнопка Back + input с адресом + кнопка Filter) так, чтобы поддерживались 3 режима: `search-by-address`, `pick-by-pin`, `my-location`, и label в input всегда отражал актуальное местоположение маркера?

### Supplemental options

#### Option A — локальное состояние внутри `MapCanvas`
- Хранить mode/query/results прямо в `CategoryFiltersMapPickerMapCanvas`.
- Input (`L335-L337`) обновляется из локального state + `markerLabel`.

Плюсы: быстро внедряется.  
Минусы: логика режима размазывается между canvas и connected; сложнее переиспользовать и тестировать.

#### Option B — mode machine в fabric + thin top-bar view (recommended)
- Ввести режимы в orchestration-слое (`MapPinFlowMode`):
  - `search-by-address`
  - `pick-by-pin`
  - `my-location`
- `MapTopBarVm` формируется в connected и прокидывается в view:
  - `searchInputValue` (человекочитаемый адрес текущего пина),
  - `isSearchEnabled` (true только для `search-by-address`),
  - `filterModeLabel`,
  - callbacks `onBack`, `onOpenModePicker`, `onSubmitSearch`, `onUseMyLocation`.
- Модалка фильтра (`mode picker`) выбирает режим и эмитит event в flow:
  - `MODE_CHANGED(search-by-address | pick-by-pin | my-location)`.
- Источник правды для текста input:
  1) активный search text (пока пользователь вводит),
  2) `resolvedAddress` текущего marker,
  3) fallback `Точка: lat,lng`.

Плюсы: детерминированный flow, чистые границы UI/domain, проще RNTL.  
Минусы: немного больше структурных изменений.

#### Option C — backend-driven mode и UI copy
- Режимы/подписи приходят с backend-конфига.

Плюсы: централизованное управление UX.  
Минусы: лишняя связность и задержка для локального интерактивного сценария карты.

### Supplemental trade-offs

| Criterion | Option A | Option B | Option C |
|-----------|----------|----------|----------|
| UX predictability | Средняя | Высокая | Средняя |
| Maintainability | Низкая/средняя | Высокая | Средняя |
| RN implementation speed | Высокая | Средняя | Низкая |
| Backend dependency | Нет | Нет | Высокая |
| Testability | Средняя | Высокая | Средняя |

### Supplemental recommendation
**Option B**: top-bar и modal-режимы делать как thin UI над `MapPinFlow`/`MapGeocodePort`.

Это прямо закрывает пользовательский сценарий:
- ввод "Ташкент" -> геокодинг -> центрирование -> input показывает адрес/название,
- pin mode -> тап/drag маркера -> reverse geocoding -> input обновляется адресом,
- my-location mode -> ставим маркер по геолокации -> reverse geocoding -> input обновляется.

### Minimal public contracts to add
- `MapPinFlowMode = 'search-by-address' | 'pick-by-pin' | 'my-location'`
- `MapTopBarVm`:
  - `inputValue: string`
  - `inputPlaceholder: string`
  - `isInputEditable: boolean`
  - `filterLabel: string`
  - `activeMode: MapPinFlowMode`
- Events:
  - `MODE_CHANGED`
  - `SEARCH_QUERY_CHANGED`
  - `SEARCH_SUBMITTED`
  - `PIN_UPDATED`
  - `MY_LOCATION_REQUESTED`
  - `MY_LOCATION_RESOLVED`

### Test matrix additions for `/build`
- `MODE_CHANGED(search-by-address)` -> input editable, submit вызывает `searchByText`.
- `MODE_CHANGED(pick-by-pin)` -> input readonly, value синхронизируется из `resolvedAddress`.
- `MODE_CHANGED(my-location)` + success -> marker moves + input address updated.
- Reverse geocode error в любом режиме -> input fallback `Точка: lat,lng`.
- Back button не ломает несохраненный state: возврат по текущему навигационному контракту `CategoryFiltersMapPicker`.

## Impact on RFC / ADR
- Feeds into RFC: `memory-bank/rfc/rfc-category-filters-map-picker-map-ux-2026-03-26.md` (блоки A, D, F).
- Creates/updates ADR: не обязательно сразу; ADR нужен, если `MapGeocodePort` станет стандартом для всех map-экранов.
- Contradicts existing ADR: **NO**.

## References
- `memory-bank/rfc/rfc-category-filters-map-picker-map-ux-2026-03-26.md`
- `memory-bank/creative/rnd-category-filters-map-picker-pin-fabric-preliminary-models-2026-04-10.md`
- `memory-bank/decisions/adr-20260326-category-filters-map-picker-yandex-google-fallback.md`
- `memory-bank/decisions/adr-20260326-category-filters-map-picker-markers-currency-yamap-clustering.md`
