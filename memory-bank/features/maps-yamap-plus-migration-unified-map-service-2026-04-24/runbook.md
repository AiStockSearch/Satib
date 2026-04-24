# Runbook: maps-yamap-plus-migration-unified-map-service-2026-04-24

## Rollout order

1. `CategoryFiltersMapPicker`
2. `CreateListing/MapShell`
3. `DetailsMap`
4. `RealtyMap`
5. `MarketingMapBlock`

## Rollback strategy

- Screen-level feature flag rollback for affected screen.
- Keep `core/maps/fabric` contracts unchanged during rollback.
- Revert only screen bridge if issue is local.

## Monitoring checklist

- Watch `map.engine.capability_missing`
- Watch `map.race.guard_triggered`
- Watch `map.dataset.drop_reason` spikes
- Validate `map.viewport.commit` volume consistency after rollout

## Incident actions

- If cluster failures spike: enable non-cluster fallback mode for screen.
- If viewport races spike: increase debounce and inspect stale commit guards.
- If marker selection mismatch occurs: compare `selectedPinId` vs card stack marker id in logs.
