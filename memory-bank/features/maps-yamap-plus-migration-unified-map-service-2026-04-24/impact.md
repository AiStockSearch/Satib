# Impact map: maps-yamap-plus-migration-unified-map-service-2026-04-24

## Runtime surfaces

- `satib/components/Molecules/MapShell/MapShell.tsx`
- `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerMapCanvas/CategoryFiltersMapPickerMapCanvas.tsx`
- `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerMapCanvas/CategoryFiltersMapPickerMapEngine.tsx`
- `satib/screens/RealtyMap/components/RealtyMapCanvas/RealtyMapCanvas.tsx`
- `satib/screens/DetailsMap/DetailsMap.connected.tsx`
- `satib/components/Organisms/Marketing/MarketingMapBlock/MarketingMapBlock.tsx`
- `satib/screens/CreateListing/components/MapsSelectWizard/connected.tsx`
- `satib/screens/CreateListing/components/MapsSelectWizard/AddressModal.tsx`
- `satib/screens/RealtyMap/RealtyMap.screen.tsx`

## UI migration targets (Atomic Design unification)

- `satib/screens/CategoryFiltersMapPicker/components/MapPickerPickPointMarker/*` -> `satib/components/Molecules/MapPickerPickPointMarker/*`
- `satib/screens/RealtyMap/components/RealtyMarker/*` -> `satib/components/Molecules/RealtyMarker/*`
- `satib/screens/RealtyMap/RealtyMap.screen.tsx` controls block -> `satib/components/Organisms/MapControlsKit/*`
- `satib/screens/CreateListing/components/MapsSelectWizard/connected.tsx` search/address open block -> `satib/components/Molecules/MapAddressPickerField/*`
- `satib/screens/CreateListing/components/MapsSelectWizard/AddressModal.tsx` -> `satib/components/Organisms/MapAddressEditorModal/*`
- `satib/screens/RealtyMap/RealtyMap.screen.tsx` selected listing card block -> `satib/components/Organisms/MapListingCardOverlay/*`
- Обновить импорты в:
  - `satib/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerMapCanvas/CategoryFiltersMapPickerMapCanvas.tsx`
  - `satib/screens/RealtyMap/components/RealtyMapCanvas/RealtyMapCanvas.tsx`
  - `satib/screens/DetailsMap/DetailsMap.connected.tsx`
  - `satib/components/Molecules/MapShell/MapShell.tsx`

## Shared map-core

- `satib/core/maps/fabric/types.ts`
- `satib/core/maps/fabric/createMapEngineAdapter.ts`
- `satib/core/maps/fabric/pinFlow.ts`
- `satib/core/maps/fabric/pinController.types.ts`
- `satib/core/maps/fabric/pinController.reducer.ts`
- `satib/core/maps/fabric/pinController.selectors.ts`
- `satib/core/maps/fabric/pins.ts`
- `satib/core/maps/fabric/bounds.ts`
- `satib/core/maps/fabric/region.ts` (new unified initial-region helper)
- `satib/core/maps/fabric/onMapReadyPipeline.ts` (new ready/flush helper)

## Location-kit integration targets

- `satib/core/location-kit/types.ts`
- `satib/core/location-kit/index.ts`
- `satib/core/location-kit/resolve/reverseGeocodeChain.ts`
- `satib/core/location-kit/resolve/forwardGeocodeFactory.ts`
- `satib/core/location-kit/resolve/forwardSelection.ts`
- `satib/core/location-kit/cache/locationCacheStore.ts`

## Legacy and removal targets

- `satib/utils/reactNativeMapViewRef.ts`
- `react-native-map-clustering` path in `RealtyMapCanvas`
- RNM mocks in `satib/jest.setup.ts` and screen suites
- RNM-specific copy in `satib/locales/*.json`
- screen-local marker UI implementations в `satib/screens/*` (после миграции в `components/Molecules`)

## Logging integration targets

- `satib/core/maps/fabric/` (единый `mapDebugLogger`)
- `satib/screens/CategoryFiltersMapPicker/...MapCanvas.tsx`
- `satib/screens/RealtyMap/components/RealtyMapCanvas/RealtyMapCanvas.tsx`
- `satib/screens/DetailsMap/DetailsMap.connected.tsx`
- `satib/components/Organisms/Marketing/MarketingMapBlock/MarketingMapBlock.tsx`
- `satib/components/Molecules/MapShell/MapShell.tsx` (initial region + map ready debug)
- `satib/components/Organisms/MapControlsKit/*`
- `satib/components/Molecules/MapAddressPickerField/*`
- `satib/components/Organisms/MapAddressEditorModal/*`
