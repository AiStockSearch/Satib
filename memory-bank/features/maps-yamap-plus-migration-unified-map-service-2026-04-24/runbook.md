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
- Validate `map.debug.error` console traces on dev/stage
- Validate marker debug traces (`map.debug.marker.*`) on integrated screens
- Validate `map.debug.initial_region.resolved` consistency across screens
- Validate `map.debug.map_ready.flush` happens once per mount cycle
- Validate `map.debug.controls.action` for each controls tap (`zoom+`, `zoom-`, `my-location`, `address-search`)
- Validate `map.debug.address_modal.opened/submitted` on address edit flow

## Incident actions

- If cluster failures spike: enable non-cluster fallback mode for screen.
- If viewport races spike: increase debounce and inspect stale commit guards.
- If marker selection mismatch occurs: compare `selectedPinId` vs card stack marker id in logs.
- If screen-level marker rendering breaks: verify imports point to `satib/components/Molecules/*` and not `satib/screens/*`.
- If wrong initial position appears: inspect `GeoPoint` source order (route -> snapshot/cache -> my pin -> fallback) and `location-kit` cache entries.
- If marker tap does nothing: verify fallback event `map.debug.marker_fallback_to_initial` and check marker id validity in dataset.

## Deletion gate checklist

- Global components created and wired (`MapControlsKit`, `MapAddressPickerField`, `MapAddressEditorModal`, `MapListingCardOverlay`).
- Screen-local duplicate blocks removed from `RealtyMap.screen.tsx` and `MapsSelectWizard`.
- Target tests are green.
- Smoke evidence recorded for RealtyMap/CreateListing flows.
