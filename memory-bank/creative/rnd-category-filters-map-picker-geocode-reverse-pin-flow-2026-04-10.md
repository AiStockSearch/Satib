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

## Impact on RFC / ADR
- Feeds into RFC: `memory-bank/rfc/rfc-category-filters-map-picker-map-ux-2026-03-26.md` (блоки A, D, F).
- Creates/updates ADR: не обязательно сразу; ADR нужен, если `MapGeocodePort` станет стандартом для всех map-экранов.
- Contradicts existing ADR: **NO**.

## References
- `memory-bank/rfc/rfc-category-filters-map-picker-map-ux-2026-03-26.md`
- `memory-bank/creative/rnd-category-filters-map-picker-pin-fabric-preliminary-models-2026-04-10.md`
- `memory-bank/decisions/adr-20260326-category-filters-map-picker-yandex-google-fallback.md`
- `memory-bank/decisions/adr-20260326-category-filters-map-picker-markers-currency-yamap-clustering.md`
