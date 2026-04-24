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
