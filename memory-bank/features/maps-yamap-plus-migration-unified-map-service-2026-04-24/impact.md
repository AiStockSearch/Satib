# Impact map: maps-yamap-plus-migration-unified-map-service-2026-04-24

## Runtime surfaces

- `satib/components/Molecules/MapShell/MapShell.tsx`
- `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerMapCanvas/CategoryFiltersMapPickerMapCanvas.tsx`
- `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerMapCanvas/CategoryFiltersMapPickerMapEngine.tsx`
- `satib/screens/RealtyMap/components/RealtyMapCanvas/RealtyMapCanvas.tsx`
- `satib/screens/DetailsMap/DetailsMap.connected.tsx`
- `satib/components/Organisms/Marketing/MarketingMapBlock/MarketingMapBlock.tsx`

## Shared map-core

- `satib/core/maps/fabric/types.ts`
- `satib/core/maps/fabric/createMapEngineAdapter.ts`
- `satib/core/maps/fabric/pinFlow.ts`
- `satib/core/maps/fabric/pinController.types.ts`
- `satib/core/maps/fabric/pinController.reducer.ts`
- `satib/core/maps/fabric/pinController.selectors.ts`
- `satib/core/maps/fabric/pins.ts`
- `satib/core/maps/fabric/bounds.ts`

## Legacy and removal targets

- `satib/utils/reactNativeMapViewRef.ts`
- `react-native-map-clustering` path in `RealtyMapCanvas`
- RNM mocks in `satib/jest.setup.ts` and screen suites
- RNM-specific copy in `satib/locales/*.json`
