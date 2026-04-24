# Contracts: maps-yamap-plus-migration-unified-map-service-2026-04-24

## Engine contract

- `MapEngineKind`: engine-agnostic enum, wave 1 runtime `yamap-plus`.
- `MapEngineAdapter` API:
  - `setCenter(center, zoom?)`
  - `fitBounds(bounds, options?)`
  - `zoomBy(delta, anchor)`
  - `getBounds()`

## Unified coordinate contract

- Canonical coordinate type for map flows: `GeoPoint` (`lat`, `lng`) from `satib/core/location-kit/types.ts`.
- Screen/domain layers не должны хранить отдельные coordinate shapes как SoT.
- Adapter boundary отвечает за transform `GeoPoint <-> provider coordinate model`.

## Centralized state contract

- `sourcePins`, `clusteredPins`, `visiblePinIds`, `nearestPinIds`
- `selectedPinId`, `focusedPinId`
- `viewportBounds`, `viewportCenter`
- `markerCardStack`
- `initialRegion`
- `myPinInitialCoordinate`
- `isMapReady`

## Initial region contract

- Helper: `buildInitialRegionFromLocationKit(...)` (`satib/core/maps/fabric/region.ts`).
- Priority: route params -> persisted snapshot/cache -> my pin -> fallback region.
- Invalid coordinates are sanitized before region output.

## Marker contracts

- Input: `MapRecommendationPinSource`
- Normalized output: `ClusterableListingPin[]`, `byPinId`, `dropped(reason)`
- Marker-card event machine:
  - `MARKER_PRESSED`
  - `MAP_PRESSED`
  - `CARD_INDEX_CHANGED`

## Marker UI placement contract (Atomic Design)

- Marker primitives and marker molecules хранятся в `satib/components/{Atoms|Molecules}`.
- Запрещены новые screen-local marker components в `satib/screens/*` для целевых экранов.
- Разрешены только screen-level composition wrappers без UI-логики маркера.

## Observability contract

Events:

- `map.engine.selected`
- `map.engine.capability_missing`
- `map.viewport.commit`
- `map.pin.selection_changed`
- `map.pin.cluster_fallback`
- `map.dataset.drop_reason`
- `map.race.guard_triggered`

Required fields: `task_id`, `screen`, `engineKind`, `datasetCount`, `selectedPinId`, `boundsHash`.

## Console debug logging contract

- Debug namespace: `map.debug.*`
- Events:
  - `map.debug.marker.rendered`
  - `map.debug.marker.pressed`
  - `map.debug.cluster.computed`
  - `map.debug.selection.changed`
  - `map.debug.viewport.changed`
  - `map.debug.initial_region.resolved`
  - `map.debug.map_ready.flush`
  - `map.debug.my_pin.initialized`
  - `map.debug.error`
- Required fields: `screen`, `engineKind`, `markerKind`, `markerId`, `reason`.

## OnMapReady orchestration contract

- Helpers:
  - `markMapReady(screen)`
  - `flushPostReadyRequests(screen)`
  - `runPostReadyViewportSync(screen)`
- Rule: network/query/camera side effects that depend on map readiness run through onMapReady pipeline first; `useFocusEffect` is secondary and must not duplicate post-ready requests.
