# RFC: Yamap Plus Migration + Unified Map Service

**Task ID:** `maps-yamap-plus-migration-unified-map-service-2026-04-24`  
**Date created:** 2026-04-24  
**Last synced:** 2026-04-25 00:05  
**Status:** `draft`  
**Complexity:** `Level 4`

**Document links:**
- **task_id:** `maps-yamap-plus-migration-unified-map-service-2026-04-24`
- **RFC file:** `memory-bank/rfc/rfc-maps-yamap-plus-migration-unified-map-service-2026-04-24.md` (this file)
- **Related ADR:** `memory-bank/decisions/adr-20260424-map-service-yamap-plus-single-provider.md`
- **R&D:** `memory-bank/creative/rnd-20260424-map-markers-and-clustering-migration-strategy.md`
- **Backend / contracts:** `memory-bank/features/maps-yamap-plus-migration-unified-map-service-2026-04-24/contracts.md`
- **Feature hub:** `memory-bank/features/maps-yamap-plus-migration-unified-map-service-2026-04-24/README.md`
- **Product brief:** `memory-bank/productContext.md` (общий), feature-specific brief не выделен
- **Impact map:** `memory-bank/features/maps-yamap-plus-migration-unified-map-service-2026-04-24/impact.md`
- **Test matrix:** `memory-bank/features/maps-yamap-plus-migration-unified-map-service-2026-04-24/test-matrix.md`
- **Runbook:** `memory-bank/features/maps-yamap-plus-migration-unified-map-service-2026-04-24/runbook.md`
- **Engineering changelog:** `memory-bank/decisionLog.md`, `memory-bank/progress.md`
- **PR / commits:** —
- **Archive (when done):** —

---

## Summary

Задача переводит весь мобильный map runtime на `react-native-yamap-plus` и вводит единый `MapService` как канонический gateway для camera/bounds/marker/cluster операций.  
Ключевая бизнес-цель: одинаковое поведение карты на iOS/Android и отсутствие дублированной map-логики в экранах.  
Ключевая инженерная цель: экраны работают через общий service API и больше не зависят от `react-native-maps` imperative surface напрямую.

---

## Business Requirements (из /step1_business)

- Провайдер карт в первой волне: только `react-native-yamap-plus`.
- State карты и выбор pin/cluster: централизованный shared store/service.
- Основные сценарии (`tap`, `select`, `zoom`, `recenter`, `fitBounds`, viewport-bound filtering) должны быть детерминированы.
- Критические потоки (`CreateListing`, `CategoryFiltersMapPicker`, `DetailsMap`, `RealtyMap`, `MarketingMapBlock`) не деградируют по UX.

---

## Scope & Impact Analysis (из /step2_scan)

### Runtime touch points (экранный слой)

- `satib/components/Molecules/MapShell/MapShell.tsx`
- `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerMapCanvas/CategoryFiltersMapPickerMapCanvas.tsx`
- `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerMapCanvas/CategoryFiltersMapPickerMapEngine.tsx`
- `satib/screens/RealtyMap/components/RealtyMapCanvas/RealtyMapCanvas.tsx`
- `satib/screens/DetailsMap/DetailsMap.connected.tsx`
- `satib/components/Organisms/Marketing/MarketingMapBlock/MarketingMapBlock.tsx`
- `satib/screens/CreateListing/components/MapsSelectWizard/AddressModal.tsx`
- `satib/screens/CreateListing/components/MapsSelectWizard/connected.tsx`
- `satib/screens/RealtyMap/RealtyMap.screen.tsx`

### Shared/map-core touch points

- `satib/core/maps/fabric/types.ts`
- `satib/core/maps/fabric/createMapEngineAdapter.ts`
- `satib/core/maps/fabric/pinFlow.ts`
- `satib/core/maps/fabric/pinController.types.ts`
- `satib/core/maps/fabric/pinController.reducer.ts`
- `satib/core/maps/fabric/pinController.selectors.ts`
- `satib/core/maps/fabric/pins.ts`
- `satib/core/maps/fabric/bounds.ts`
- `satib/core/maps/fabric/region.ts` (new: unified initial-region builder)

### Location-kit touch points (единый координатный/гео контракт)

- `satib/core/location-kit/types.ts`
- `satib/core/location-kit/resolve/reverseGeocodeChain.ts`
- `satib/core/location-kit/resolve/forwardGeocodeFactory.ts`
- `satib/core/location-kit/resolve/forwardSelection.ts`
- `satib/core/location-kit/resolve/pipeline/factory.ts`
- `satib/core/location-kit/cache/locationCacheStore.ts`
- `satib/core/location-kit/index.ts`

### Legacy coupling для удаления

- `satib/utils/reactNativeMapViewRef.ts` (RNM-only helpers)
- `satib/jest.setup.ts` + map suites с `jest.mock('react-native-maps', ...)`
- `react-native-map-clustering` usage в `RealtyMapCanvas`
- RNM-specific provider copy в `satib/locales/*.json` и map hints

### Marker inventory (что переносим/оставляем)

**Переносим и оставляем (как UI-компоненты, unified Atomic Design):**
- `MapPriceBubbleMarker` (`satib/components/Molecules/MapPriceBubbleMarker/*`)
- `MapClusterBubbleMarker` (`satib/components/Molecules/MapClusterBubbleMarker/*`)
- `MapPickerPickPointMarker` (перенос из `screens/*` в `satib/components/Molecules/MapPickerPickPointMarker/*`)
- `RealtyMarker` / `RealtyMarkerBubble` (перенос из `screens/*` в `satib/components/Molecules/RealtyMarker/*`)
- `CategoryFiltersMapPickerMarkerCard` (`satib/components/Molecules/CategoryFiltersMapPickerMarkerCard/*`)

**Переносим (как contracts/flow):**
- `MapRecommendationPinSource` -> `ClusterableListingPin` (`pinFlow`)
- deterministic grouping + dropped-reasons pipeline
- selected/focused marker semantics (`pinController`)

**Удаляем/заменяем:**
- RNM-specific marker wiring внутри screen files (после перехода на `MapService` adapter methods)
- `react-native-map-clustering`-specific render branch в `RealtyMapCanvas`

### Unified UI methodology (Atomic Design) для маркеров

- **Atoms:** базовые marker primitives (иконка, пин-точка, badge, hitbox/pressable shell).
- **Molecules:** `MapPriceBubbleMarker`, `MapClusterBubbleMarker`, `MapPickerPickPointMarker`, `RealtyMarker`, `CategoryFiltersMapPickerMarkerCard`.
- **Organisms:** экранные map-canvases используют только готовые Molecules + `MapService` state; локальные screen-specific marker-компоненты не допускаются.
- **Colocation rule:** marker UI хранится в `satib/components/{Atoms|Molecules}/...`, а не в `satib/screens/*`.

### Unified Map UI kit methodology (controls + address picker modal)

- **Realty map controls** (`zoom-in`, `zoom-out`, `my-location`, `open-address-search`) выделяются в глобальный UI kit компонент:
  - source touch point: `satib/screens/RealtyMap/RealtyMap.screen.tsx`
  - target: `satib/components/Organisms/MapControlsKit/*`
- **CreateListing address search/picker field** (AppTextField picker + open modal button) выделяется в глобальный UI kit компонент:
  - source touch point: `satib/screens/CreateListing/components/MapsSelectWizard/connected.tsx`
  - target: `satib/components/Molecules/MapAddressPickerField/*`
- **CreateListing address modal editor** (manual address form modal) выделяется в глобальный UI kit компонент:
  - source touch point: `satib/screens/CreateListing/components/MapsSelectWizard/AddressModal.tsx`
  - target: `satib/components/Organisms/MapAddressEditorModal/*`
- **Realty listing card overlay for map point** (selected listing bottom card + gallery modal launcher) выделяется в reusable map-card organism:
  - source touch point: `satib/screens/RealtyMap/RealtyMap.screen.tsx`
  - target: `satib/components/Organisms/MapListingCardOverlay/*`

### Anti-duplication policy + deletion gates

- После миграции запрещается параллельное существование screen-local и global UI kit реализаций для одинакового поведения.
- Все старые screen-local реализации переносятся в deletion list и удаляются после integration pass + green tests.
- Кандидаты на удаление (после migration gates):
  - `satib/screens/CreateListing/components/MapsSelectWizard/AddressModal.tsx` (после extraction в `MapAddressEditorModal`)
  - screen-local block в `satib/screens/CreateListing/components/MapsSelectWizard/connected.tsx` (`renderInputModal` section)
  - screen-local controls block в `satib/screens/RealtyMap/RealtyMap.screen.tsx` (`RealtyMapControls` usage wrapper)
  - screen-local selected-card block в `satib/screens/RealtyMap/RealtyMap.screen.tsx` (`DetailsMapCardOverlayState` + `DetailsMapListingCard` composition)
- Deletion gate: удаление разрешено только после прохождения целевых unit/integration tests и ручного smoke по `RealtyMap`/`CreateListing`.

### Screen integration map (UI + service)

- `CategoryFiltersMapPicker`:
  - потребляет `MapPickerPickPointMarker` и `CategoryFiltersMapPickerMarkerCard` из `components/Molecules`;
  - источник данных/selection через `MapService`.
- `RealtyMap`:
  - потребляет `RealtyMarker` и `MapClusterBubbleMarker` из `components/Molecules`;
  - cluster/selection только через `MapService` + adapter capabilities.
- `DetailsMap`:
  - переиспользует `MapPriceBubbleMarker` + marker-card VM из `MapService`.
- `CreateListing/MapShell`:
  - использует `MapPickerPickPointMarker` для pick-state и camera actions только через service API.
  - использует глобальные `MapAddressPickerField` + `MapAddressEditorModal` вместо screen-local реализации.
- `MarketingMapBlock`:
  - read-only marker rendering через общие Molecules без screen-local marker реализации.
- `RealtyMap`:
  - использует глобальные `MapControlsKit` и `MapListingCardOverlay` вместо screen-local composition.

---

## Data Contracts & Types (из /step3_data)

### Engine adapter contract (v2)

`MapEngineKind` становится engine-agnostic, но wave 1 runtime = `yamap-plus`.

`MapEngineAdapter` screen API (стабильный):
- `setCenter(center, zoom?)`
- `fitBounds(bounds, options?)`
- `zoomBy(delta, anchor)`
- `getBounds()`

Capability flags:
- `supportsNativeCluster`
- `supportsDragMarker`
- `supportsFitBounds`

### Centralized map store (MapService state)

- `sourcePins`, `clusteredPins`
- `visiblePinIds`, `nearestPinIds`
- `selectedPinId`, `focusedPinId`
- `viewportBounds`, `viewportCenter`
- `markerCardStack`
- `initialRegion` (канонический initial camera/region snapshot)
- `myPinInitialCoordinate` (первичная координата моего пина из location-kit)
- `isMapReady` (gate для post-ready запросов/камера-команд)

### Unified coordinate contract

- Канонический координатный тип: `GeoPoint` (`lat`, `lng`) из `satib/core/location-kit/types.ts`.
- В map-layer запрещается локальный shape `latitude/longitude` как source-of-truth; допускается только adapter-level transform.
- Все flows (`initialRegion`, `myPinInitialCoordinate`, search/focus/viewport) используют `GeoPoint` и shared converters.

### Initial region & onMapReady helpers

- Вводится единый helper `buildInitialRegionFromLocationKit(...)` в `core/maps/fabric/region.ts`.
- Источники для initial region (в порядке приоритета):
  1. `route params` (если валидны),
  2. persisted `locationSnapshot`/cache из `location-kit`,
  3. `myPinInitialCoordinate`,
  4. fallback region.
- Вводится `onMapReady` orchestration helper:
  - `markMapReady(screen)`
  - `flushPostReadyRequests(screen)` (queued camera/query actions)
  - `runPostReadyViewportSync(screen)`
- Policy: map data refresh и viewport-dependent запросы запускаются через `onMapReady` pipeline, а не через `useFocusEffect` как первичный триггер.

### Marker/card contracts

- Input: `MapRecommendationPinSource`
- Output: `MapRecommendationPinDataset` (`pins`, `byPinId`, `dropped`)
- Card VM: `MapMarkerCardStackVm`
- Card events:
  - `MARKER_PRESSED`
  - `MAP_PRESSED`
  - `CARD_INDEX_CHANGED`

### Unified marker interaction layer (press -> fallback)

- Единый handler `handleMarkerInteraction(event)` в map service/fabric layer:
  - если marker есть: выполняем `MARKER_PRESSED` flow (`selected/focused/card-sync`),
  - если marker отсутствует/invalid: запускаем `initial backend flow` (`buildInitialRegionFromLocationKit` + location-kit snapshot/cache fallback).
- Fallback path не должен ломать UX: при отсутствии marker карта стабилизируется на `initialRegion` и продолжает принимать жесты/поиск.
- Событие `map.debug.marker_fallback_to_initial` логируется при входе в fallback.

### Console logging contract (runtime diagnostics)

- Добавить debug-канал `map.debug.*` для консоли (dev/stage):
  - `map.debug.marker.rendered`
  - `map.debug.marker.pressed`
  - `map.debug.cluster.computed`
  - `map.debug.selection.changed`
  - `map.debug.viewport.changed`
  - `map.debug.initial_region.resolved`
  - `map.debug.map_ready.flush`
  - `map.debug.my_pin.initialized`
  - `map.debug.controls.action`
  - `map.debug.address_modal.opened`
  - `map.debug.address_modal.submitted`
  - `map.debug.address_picker.opened`
  - `map.debug.marker_fallback_to_initial`
  - `map.debug.error`
- Минимальный payload:
  - `screen`, `engineKind`, `markerKind`, `markerId`, `clusterId?`, `selectedPinId?`, `boundsHash?`, `reason?`.
- Logging policy:
  - в production оставлять только telemetry events,
  - в dev/stage выводить console logs через единый helper (без `console.log` scatter по экранам).

### Camera/bounds flow

1. Source: gesture/search/my-location/external focus.
2. Adapter: engine-specific op execution.
3. Store: debounced viewport commit.
4. Downstream: list/filter/card synchronization.

### API Endpoints

- Прямых backend endpoint changes в этом RFC нет.
- Интеграция касается только mobile runtime map-layer.

---

## Edge Cases & Acceptance Criteria (из /step4_edge)

### Edge cases

- Пустые/битые координаты: UI не падает, события drop reason логируются.
- Дубли координат: deterministic jitter/group behavior.
- Ранние camera ops до map-ready: no-op/queued без infinite retry.
- `getBounds()` null/lag: invalid viewport не попадает в query-pipeline.
- Unsupported capability: capability-guard + fallback path.
- Cluster path failure: graceful fallback без блокировки UX.
- Initial region invalid/stale: fallback на `location-kit` cache/`myPinInitialCoordinate`.
- Map ready delay: queued post-ready requests не теряются и не дублируются.
- Missing my-pin coordinate: graceful fallback region + `map.debug.my_pin.initialized` reason.
- Marker press on missing marker id: fallback в initial backend flow + `map.debug.marker_fallback_to_initial`.

### Race conditions

- `SET_SOURCE_PINS` vs `SET_VIEWPORT` ordering.
- marker tap vs map press suppression.
- stale debounced viewport commit.
- `DetailsMap` stream update vs selected marker focus.
- `useFocusEffect` re-entry vs `onMapReady` flush (исключить двойные запросы).

### Acceptance criteria

- Все target screens работают через `MapService` API без RNM imperative helpers.
- Marker selection/focus/card synchronization стабильны при data refresh.
- Cluster behavior согласован с выбранной стратегией (см. Architecture Decisions).
- Regression matrix green для unit/integration/smoke.
- Realty controls/address picker/address modal/listing-card-overlay вынесены в глобальные UI-kit компоненты и переиспользуются минимум в `RealtyMap` + `CreateListing`.
- Отсутствует дублирование UI-логики между `satib/screens/*` и `satib/components/*` для map controls/address flows.
- Deletion gate выполнен: legacy screen-local blocks удалены после green verification.

---

## User Flows & Diagrams

- Канонический flow описан в `memory-bank/features/maps-yamap-plus-migration-unified-map-service-2026-04-24/impact.md`.
- Отдельные sequence/state диаграммы в этой фазе не выделялись; при изменении flow добавить в feature hub и сослаться здесь.

---

## Architecture Decisions

- Provider strategy: `react-native-yamap-plus` only.
- State strategy: centralized `MapService` (single SoT).
- Reuse strategy: расширяем `core/maps/fabric`, не создаём параллельный map-domain.
- UI strategy: map-specific controls/modals/overlay-карточки выносятся в глобальный UI kit (`components/Molecules|Organisms`), screen-layer хранит только composition.
- Cluster strategy (RealtyMap): **JS precluster bridge в wave 1**, затем оценка native-кластеризации `yamap-plus` после паритета.
- Rollout strategy: **screen-level feature flag** для staged cutover и безопасного rollback.

ADR: `memory-bank/decisions/adr-20260424-map-service-yamap-plus-single-provider.md`

---

## R&D References

- `memory-bank/creative/rnd-20260424-map-markers-and-clustering-migration-strategy.md` — сравнение migration options для marker/cluster/test harness.

---

## Execution Plan (Microtasks)

| # | Microtask | Depends on | Owner | Status |
|---|-----------|------------|-------|--------|
| M1 | Engine contract v2 (`MapEngineKind`, `MapEngineAdapter`, capabilities) | — | mobile-core | [ ] |
| M2 | `Yamap` adapter implementation в `core/maps/fabric` | M1 | mobile-core | [ ] |
| M3 | Ввести centralized `MapService` (store + facade API) | M1 | mobile-core | [ ] |
| M4 | Интеграция `CategoryFiltersMapPicker` в `MapService` | M2, M3 | mobile | [ ] |
| M5 | Интеграция `CreateListing/MapShell`, удаление dual-engine ветки | M2, M3 | mobile | [ ] |
| M6 | Интеграция `DetailsMap` (marker/focus/card sync) | M2, M3 | mobile | [ ] |
| M7 | `RealtyMap` cluster migration (`react-native-map-clustering` replacement) | M2, M3 | mobile | [ ] |
| M8 | Интеграция `MarketingMapBlock` | M2, M3 | mobile | [ ] |
| M9 | Marker UI migration в Atomic Design (`screens/*` -> `components/Molecules/*`) | M4-M8 | mobile-ui | [ ] |
| M10 | Map debug logging helper + screen-level instrumentation | M4-M8 | mobile | [ ] |
| M11 | Test harness migration (`yamap-plus` mocks, removal RNM mocks) | M2, M4-M10 | tests | [ ] |
| M12 | i18n/telemetry cleanup + regression/smoke pass | M4-M11 | mobile+qa | [ ] |
| M13 | Unified initial region builder + shared `GeoPoint` adapters | M1-M3 | mobile-core | [ ] |
| M14 | `onMapReady` request pipeline (queue/flush/sync) replacing focus-first flow | M3, M13 | mobile-core | [ ] |
| M15 | `myPinInitialCoordinate` bootstrap via `core/location-kit` cache/history | M3, M13 | mobile | [ ] |
| M16 | Extract `MapControlsKit` from `RealtyMap.screen.tsx` | M4, M7 | mobile-ui | [ ] |
| M17 | Extract `MapAddressPickerField` from `MapsSelectWizard/connected.tsx` | M5, M13 | mobile-ui | [ ] |
| M18 | Extract `MapAddressEditorModal` from `MapsSelectWizard/AddressModal.tsx` | M5, M13 | mobile-ui | [ ] |
| M19 | Extract `MapListingCardOverlay` from `RealtyMap.screen.tsx` selected-card block | M6, M16 | mobile-ui | [ ] |
| M20 | Implement unified marker interaction fallback (`marker -> initial backend flow`) | M3, M13, M15 | mobile-core | [ ] |
| M21 | Legacy cleanup + deletion gates for screen-local UI blocks | M16-M20 | mobile-ui | [ ] |
| M22 | Verification gate: run target tests + smoke checklist and record evidence | M21 | qa+mobile | [ ] |

---

## Testing Plan

### Unit (contract-level)

- `core/maps/fabric`:
  - adapter capabilities and command routing
  - `pinController.reducer/selectors`
  - `pinFlow` deterministic pin dataset generation
  - bounds conversion guards

### Marker-specific tests

- deterministic jitter/grouping (`detailsMapMarkerJitter`)
- marker selection precedence (tap marker vs tap map)
- marker-card stack machine invariants
- dropped marker diagnostics (`missing/invalid/out-of-bounds`)

### Integration (screen-level)

- `CategoryFiltersMapPicker`: pick point, search submit, viewport commit, marker cards.
- `CreateListing`: map pick/manual address/open-close modal flow parity.
- `DetailsMap`: stream updates, selected marker focus, card overlay stability.
- `RealtyMap`: cluster selection, zoom/recenter actions, nearest pin focus.
- `MarketingMapBlock`: ready/fit/marker press + caption flow.
- Initial region assertions: одинаковый `buildInitialRegionFromLocationKit` path во всех target screens.
- `onMapReady` assertions: post-ready requests flush once, без дублей от `useFocusEffect`.
- My-pin bootstrap assertions: `myPinInitialCoordinate` корректно резолвится через `core/location-kit`.
- UI kit assertions:
  - `MapControlsKit` переиспользуется в `RealtyMap` и совместимых map-экранах.
  - `MapAddressPickerField` + `MapAddressEditorModal` переиспользуются в CreateListing/других адресных map-flow.
  - `MapListingCardOverlay` изолирован от screen-local business state.
- Marker UI location assertions: нет screen-local marker компонент в `satib/screens/*` для target flows.
- Logging assertions: корректный вызов `map.debug.*` helper на marker/cluster/selection/error путях.
- Marker fallback assertions:
  - missing marker id triggers `map.debug.marker_fallback_to_initial`
  - fallback path uses `buildInitialRegionFromLocationKit` + location-kit cache order

### Test files to update/add (minimum target)

- `satib/components/Molecules/MapShell/MapShell.test.tsx`
- `satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.test.tsx`
- `satib/screens/CreateListing/__tests__/MapsSelectWizard.connected.test.tsx`
- `satib/screens/DetailsMap/__tests__/DetailsMap.connected.test.tsx`
- `satib/screens/RealtyMap/__tests__/RealtyMap.integration.test.tsx`
- `satib/screens/RealtyMap/components/__tests__/RealtyMarkerAndCluster.test.tsx`
- `satib/core/maps/fabric/pinController.test.ts`
- `satib/core/maps/fabric/pinFlow.test.ts`
- `satib/core/maps/fabric/mapDebugLogger.test.ts`
- `satib/core/maps/fabric/region.test.ts`
- `satib/core/maps/fabric/onMapReadyPipeline.test.ts`
- `satib/core/location-kit/__tests__/forwardSelection.test.ts` (reuse for initial pin coordinate)
- `satib/components/Organisms/MapControlsKit/MapControlsKit.test.tsx`
- `satib/components/Molecules/MapAddressPickerField/MapAddressPickerField.test.tsx`
- `satib/components/Organisms/MapAddressEditorModal/MapAddressEditorModal.test.tsx`
- `satib/components/Organisms/MapListingCardOverlay/MapListingCardOverlay.test.tsx`
- `satib/core/maps/fabric/markerInteractionFallback.test.ts`

### Smoke

- iOS + Android manual smoke: map ready, marker tap, cluster action, fit/recenter, back navigation, empty/bad dataset resilience.

### Verification commands (must pass before deletion gate close)

- `pnpm --dir satib test -- --runInBand satib/core/maps/fabric/region.test.ts satib/core/maps/fabric/onMapReadyPipeline.test.ts satib/core/maps/fabric/markerInteractionFallback.test.ts`
- `pnpm --dir satib test -- --runInBand satib/screens/RealtyMap/__tests__/RealtyMap.integration.test.tsx satib/screens/CreateListing/__tests__/MapsSelectWizard.connected.test.tsx`
- `pnpm --dir satib test -- --runInBand satib/components/Organisms/MapControlsKit/MapControlsKit.test.tsx satib/components/Molecules/MapAddressPickerField/MapAddressPickerField.test.tsx satib/components/Organisms/MapAddressEditorModal/MapAddressEditorModal.test.tsx satib/components/Organisms/MapListingCardOverlay/MapListingCardOverlay.test.tsx`

---

## Open Questions

- none

---

## Coverage Checklist

- [x] step1_business: требования отражены
- [x] step2_scan: impact/touch points перечислены
- [x] step3_data: контракты и data-flow описаны
- [x] step4_edge: edge/race/acceptance зафиксированы
- [x] маркеры: inventory + migration policy определены
- [x] centralized map location: файлы и слой интеграции определены
- [x] test plan: unit/integration/smoke и target files определены
- [x] marker UI unification: перенос screen-local marker components в Atomic Design зафиксирован
- [x] screen-level logging: debug/telemetry contracts и console diagnostics зафиксированы
- [x] unified initial region: единый builder и приоритеты источников зафиксированы
- [x] unified coordinates: канонический `GeoPoint` и adapter boundary зафиксированы
- [x] onMapReady flow: post-ready pipeline вместо focus-first semantics зафиксирован
- [x] initial my pin: bootstrap через `core/location-kit` зафиксирован
- [x] map ui kit extraction: controls/address picker/modal/overlay вынесены в глобальные UI-kit contracts
- [x] anti-duplication + deletion-gates: policy и remove list зафиксированы
- [x] marker fallback layer: marker-press / no-marker initial-backend fallback зафиксирован
- [x] ADR/R&D ссылки добавлены
