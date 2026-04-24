# RFC: Yamap Plus Migration + Unified Map Service

**Task ID:** `maps-yamap-plus-migration-unified-map-service-2026-04-24`  
**Date created:** 2026-04-24  
**Last synced:** 2026-04-24 21:40  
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

### Shared/map-core touch points

- `satib/core/maps/fabric/types.ts`
- `satib/core/maps/fabric/createMapEngineAdapter.ts`
- `satib/core/maps/fabric/pinFlow.ts`
- `satib/core/maps/fabric/pinController.types.ts`
- `satib/core/maps/fabric/pinController.reducer.ts`
- `satib/core/maps/fabric/pinController.selectors.ts`
- `satib/core/maps/fabric/pins.ts`
- `satib/core/maps/fabric/bounds.ts`

### Legacy coupling для удаления

- `satib/utils/reactNativeMapViewRef.ts` (RNM-only helpers)
- `satib/jest.setup.ts` + map suites с `jest.mock('react-native-maps', ...)`
- `react-native-map-clustering` usage в `RealtyMapCanvas`
- RNM-specific provider copy в `satib/locales/*.json` и map hints

### Marker inventory (что переносим/оставляем)

**Переносим и оставляем (как UI-компоненты):**
- `MapPriceBubbleMarker` (`satib/components/Molecules/MapPriceBubbleMarker/*`)
- `MapClusterBubbleMarker` (`satib/components/Molecules/MapClusterBubbleMarker/*`)
- `MapPickerPickPointMarker` (`satib/screens/CategoryFiltersMapPicker/components/MapPickerPickPointMarker/*`)
- `RealtyMarker` / `RealtyMarkerBubble` (`satib/screens/RealtyMap/components/RealtyMarker/*`)
- `CategoryFiltersMapPickerMarkerCard` (`satib/components/Molecules/CategoryFiltersMapPickerMarkerCard/*`)

**Переносим (как contracts/flow):**
- `MapRecommendationPinSource` -> `ClusterableListingPin` (`pinFlow`)
- deterministic grouping + dropped-reasons pipeline
- selected/focused marker semantics (`pinController`)

**Удаляем/заменяем:**
- RNM-specific marker wiring внутри screen files (после перехода на `MapService` adapter methods)
- `react-native-map-clustering`-specific render branch в `RealtyMapCanvas`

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

### Marker/card contracts

- Input: `MapRecommendationPinSource`
- Output: `MapRecommendationPinDataset` (`pins`, `byPinId`, `dropped`)
- Card VM: `MapMarkerCardStackVm`
- Card events:
  - `MARKER_PRESSED`
  - `MAP_PRESSED`
  - `CARD_INDEX_CHANGED`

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

### Race conditions

- `SET_SOURCE_PINS` vs `SET_VIEWPORT` ordering.
- marker tap vs map press suppression.
- stale debounced viewport commit.
- `DetailsMap` stream update vs selected marker focus.

### Acceptance criteria

- Все target screens работают через `MapService` API без RNM imperative helpers.
- Marker selection/focus/card synchronization стабильны при data refresh.
- Cluster behavior согласован с выбранной стратегией (см. Architecture Decisions).
- Regression matrix green для unit/integration/smoke.

---

## User Flows & Diagrams

- Канонический flow описан в `memory-bank/features/maps-yamap-plus-migration-unified-map-service-2026-04-24/impact.md`.
- Отдельные sequence/state диаграммы в этой фазе не выделялись; при изменении flow добавить в feature hub и сослаться здесь.

---

## Architecture Decisions

- Provider strategy: `react-native-yamap-plus` only.
- State strategy: centralized `MapService` (single SoT).
- Reuse strategy: расширяем `core/maps/fabric`, не создаём параллельный map-domain.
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
| M9 | Test harness migration (`yamap-plus` mocks, removal RNM mocks) | M2, M4-M8 | tests | [ ] |
| M10 | i18n/telemetry cleanup + regression/smoke pass | M4-M9 | mobile+qa | [ ] |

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

### Test files to update/add (minimum target)

- `satib/components/Molecules/MapShell/MapShell.test.tsx`
- `satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.test.tsx`
- `satib/screens/CreateListing/__tests__/MapsSelectWizard.connected.test.tsx`
- `satib/screens/DetailsMap/__tests__/DetailsMap.connected.test.tsx`
- `satib/screens/RealtyMap/__tests__/RealtyMap.integration.test.tsx`
- `satib/screens/RealtyMap/components/__tests__/RealtyMarkerAndCluster.test.tsx`
- `satib/core/maps/fabric/pinController.test.ts`
- `satib/core/maps/fabric/pinFlow.test.ts`

### Smoke

- iOS + Android manual smoke: map ready, marker tap, cluster action, fit/recenter, back navigation, empty/bad dataset resilience.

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
- [x] ADR/R&D ссылки добавлены
