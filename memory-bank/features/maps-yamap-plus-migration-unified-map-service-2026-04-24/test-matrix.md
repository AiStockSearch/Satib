# Test matrix: maps-yamap-plus-migration-unified-map-service-2026-04-24

## Unit

- Adapter contract tests (`setCenter`, `fitBounds`, `zoomBy`, `getBounds`)
- Capabilities tests (`supportsNativeCluster`, etc.)
- Pin controller reducer/selectors consistency
- Pin flow normalization (`dropped` reasons, deterministic grouping)
- Marker jitter determinism

## Integration

- `CategoryFiltersMapPicker`: pick/search/viewport/card stack
- `CreateListing` (`MapsSelectWizard`): map pick + manual address parity
- `DetailsMap`: marker selection + card overlay + stream updates
- `RealtyMap`: cluster/select/zoom/recenter/my-location
- `MarketingMapBlock`: map ready + fit + marker press/caption
- Atomic UI migration checks:
  - target marker molecules импортируются из `satib/components/Molecules/*`
  - в target screens нет локальных marker UI components
- Logging checks:
  - `map.debug.marker.pressed` fired on marker interaction
  - `map.debug.error` fired on map adapter errors

## Target files

- `satib/components/Molecules/MapShell/MapShell.test.tsx`
- `satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.fixture.test.tsx`
- `satib/screens/CreateListing/__tests__/MapsSelectWizard.connected.test.tsx`
- `satib/screens/DetailsMap/__tests__/DetailsMap.connected.test.tsx`
- `satib/screens/RealtyMap/__tests__/RealtyMap.integration.test.tsx`
- `satib/screens/RealtyMap/components/__tests__/RealtyMarkerAndCluster.test.tsx`
- `satib/core/maps/fabric/pinController.test.ts`
- `satib/core/maps/fabric/pinFlow.test.ts`
- `satib/core/maps/fabric/mapDebugLogger.test.ts`

## Smoke (manual)

- iOS and Android:
  - map ready
  - marker tap
  - cluster action
  - fit/recenter
  - back navigation
  - resilience on empty/invalid dataset
