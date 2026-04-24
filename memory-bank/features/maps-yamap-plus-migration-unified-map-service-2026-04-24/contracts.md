# Contracts: maps-yamap-plus-migration-unified-map-service-2026-04-24

## Engine contract

- `MapEngineKind`: engine-agnostic enum, wave 1 runtime `yamap-plus`.
- `MapEngineAdapter` API:
  - `setCenter(center, zoom?)`
  - `fitBounds(bounds, options?)`
  - `zoomBy(delta, anchor)`
  - `getBounds()`

## Centralized state contract

- `sourcePins`, `clusteredPins`, `visiblePinIds`, `nearestPinIds`
- `selectedPinId`, `focusedPinId`
- `viewportBounds`, `viewportCenter`
- `markerCardStack`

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
  - `map.debug.error`
- Required fields: `screen`, `engineKind`, `markerKind`, `markerId`, `reason`.
