import React, { memo, useMemo, useState } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { vs } from '@/utils/scale';
import { useCategoryFiltersMapPickerScreenMergedStyles } from './CategoryFiltersMapPicker.screen.theming';
import type { CategoryFiltersMapPickerViewProps } from './CategoryFiltersMapPicker.screen.view-props';
import { CategoryFiltersMapPickerCoordinatePanel } from './components/CategoryFiltersMapPickerCoordinatePanel';
import { CategoryFiltersMapPickerExploreOpenPill } from './components/CategoryFiltersMapPickerExploreOpenPill';
import { CategoryFiltersMapPickerExploreSheet } from './components/CategoryFiltersMapPickerExploreSheet';
import { CategoryFiltersMapPickerLocationModal } from './components/CategoryFiltersMapPickerLocationModal';
import { CategoryFiltersMapPickerMapCanvas } from './components/CategoryFiltersMapPickerMapCanvas';
import { CategoryFiltersMapPickerScreenFooter } from './components/CategoryFiltersMapPickerScreenFooter';
import { CategoryFiltersMapPickerTopBar } from './components/CategoryFiltersMapPickerTopBar';

export const CategoryFiltersMapPickerView = memo(function CategoryFiltersMapPickerView({
  vm,
  topBarCityLabel,
  topBarDistrictLabel,
  topBarActiveFiltersCount,
  topBarBackAccessibilityLabel,
  onTopBarPressFilters,
  cityOptions,
  districtOptions,
  onPickCity,
  onPickDistrict,
  lat,
  lng,
  address,
  mapFallbackCenter,
  mapFocusPulse,
  mapMarkerSyncPulse,
  mapRegionFitPulse,
  mapProviderHint,
  onMyLocationPress,
  useYandexMap,
  zoomAnchor,
  hideCoordinateFields,
  hideAddressField,
  onChangeLat,
  onChangeLng,
  onChangeAddress,
  onBlurCoordinateFields,
  onPickPreset,
  onPickCityCenter,
  onViewportBoundsCommit,
  exploreTitle,
  exploreOpenPillLabel,
  exploreListings,
  exploreSearchQuery,
  onChangeExploreSearchQuery,
  listingPins,
  onSave,
  onCancel,
}: CategoryFiltersMapPickerViewProps) {
  const screenStyles = useCategoryFiltersMapPickerScreenMergedStyles();
  const insets = useSafeAreaInsets();
  const [expandedListingId, setExpandedListingId] = useState<string | null>(null);
  const [cityModalOpen, setCityModalOpen] = useState(false);
  const [districtModalOpen, setDistrictModalOpen] = useState(false);
  const [exploreModalOpen, setExploreModalOpen] = useState(false);

  const latOk = lat.trim().length > 0 && Number.isFinite(Number(lat));
  const lngOk = lng.trim().length > 0 && Number.isFinite(Number(lng));
  const markerLat = latOk ? Number(lat) : mapFallbackCenter.latitude;
  const markerLng = lngOk ? Number(lng) : mapFallbackCenter.longitude;

  const markerLabel = useMemo(() => {
    const trimmed = address.trim();
    if (trimmed.length > 0) {
      return trimmed;
    }
    return vm.selectedPointAccessibilityFallback;
  }, [address, vm.selectedPointAccessibilityFallback]);

  const footerPadBottom = Math.max(insets.bottom, vs(12));
  const footerBlockHeight = vs(12) + vs(46) + footerPadBottom;
  const explorePillLift = vs(52);
  const coordinatePanelLift = hideCoordinateFields ? 0 : vs(120);
  const mapChromeBottomInset = footerBlockHeight + (exploreModalOpen ? 0 : explorePillLift) + coordinatePanelLift;

  const onPickFromMap = (latitude: number, longitude: number) => {
    const nextLat = latitude.toFixed(6);
    const nextLng = longitude.toFixed(6);
    const nextAddress = address.trim() || `Точка: ${nextLat}, ${nextLng}`;
    onPickPreset(nextLat, nextLng, nextAddress);
  };

  return (
    <View style={screenStyles.root}>
      <View style={screenStyles.mapFill}>
        <CategoryFiltersMapPickerMapCanvas
          useYandexMap={useYandexMap}
          markerLat={markerLat}
          markerLng={markerLng}
          markerLabel={markerLabel}
          mapFocusPulse={mapFocusPulse}
          mapMarkerSyncPulse={mapMarkerSyncPulse}
          mapRegionFitPulse={mapRegionFitPulse}
          mapProviderHint={mapProviderHint}
          mapInteractionHint={vm.mapInteractionHint}
          vm={{
            pickPointLabel: vm.pickPointLabel,
            myLocationLabel: vm.myLocationLabel,
            zoomInLabel: vm.zoomInLabel,
            zoomOutLabel: vm.zoomOutLabel,
          }}
          zoomAnchor={zoomAnchor}
          onPickCoordinate={onPickFromMap}
          onMyLocationPress={onMyLocationPress}
          onPresetCenterPress={onPickCityCenter}
          onViewportBoundsCommit={onViewportBoundsCommit}
          listingPins={listingPins}
          mapChromeBottomInset={mapChromeBottomInset}
        />
      </View>

      <View style={[screenStyles.topOverlay, { paddingTop: insets.top }]} pointerEvents='box-none'>
        <CategoryFiltersMapPickerTopBar
          cityLabel={topBarCityLabel}
          districtLabel={topBarDistrictLabel}
          districtPlaceholder={vm.districtPlaceholder}
          activeFiltersCount={topBarActiveFiltersCount}
          backAccessibilityLabel={topBarBackAccessibilityLabel}
          onPressBack={onCancel}
          onPressCity={() => setCityModalOpen(true)}
          onPressDistrict={() => setDistrictModalOpen(true)}
          onPressFilters={onTopBarPressFilters}
        />
      </View>

      {!hideCoordinateFields ? (
        <CategoryFiltersMapPickerCoordinatePanel
          styles={screenStyles}
          bottom={footerBlockHeight + vs(8)}
          coordinateLatLabel={vm.coordinateLatLabel}
          coordinateLngLabel={vm.coordinateLngLabel}
          coordinateAddressLabel={vm.coordinateAddressLabel}
          lat={lat}
          lng={lng}
          address={address}
          hideAddressField={hideAddressField}
          onChangeLat={onChangeLat}
          onChangeLng={onChangeLng}
          onChangeAddress={onChangeAddress}
          onBlurCoordinateFields={onBlurCoordinateFields}
        />
      ) : null}

      {!exploreModalOpen ? (
        <CategoryFiltersMapPickerExploreOpenPill
          styles={screenStyles}
          bottom={footerBlockHeight + vs(8) + coordinatePanelLift}
          label={exploreOpenPillLabel}
          onPress={() => setExploreModalOpen(true)}
        />
      ) : null}

      <CategoryFiltersMapPickerExploreSheet
        presentation='modal'
        visible={exploreModalOpen}
        onRequestClose={() => setExploreModalOpen(false)}
        title={exploreTitle}
        expandHint={vm.exploreExpandHint}
        searchPlaceholder={vm.exploreSearchPlaceholder}
        searchQuery={exploreSearchQuery}
        onChangeSearchQuery={onChangeExploreSearchQuery}
        listings={exploreListings}
        expandedId={expandedListingId}
        onToggleExpanded={(id) => setExpandedListingId((prev) => (prev === id ? null : id))}
      />

      <CategoryFiltersMapPickerLocationModal
        visible={cityModalOpen}
        title={vm.cityModalTitle}
        closeLabel={vm.locationModalCloseLabel}
        options={cityOptions}
        onRequestClose={() => setCityModalOpen(false)}
        onSelectOption={onPickCity}
      />
      <CategoryFiltersMapPickerLocationModal
        visible={districtModalOpen}
        title={vm.districtModalTitle}
        closeLabel={vm.locationModalCloseLabel}
        options={districtOptions}
        onRequestClose={() => setDistrictModalOpen(false)}
        onSelectOption={onPickDistrict}
      />

      <CategoryFiltersMapPickerScreenFooter
        styles={screenStyles}
        paddingBottom={footerPadBottom}
        cancelLabel={vm.cancelLabel}
        saveLabel={vm.saveLabel}
        onCancel={onCancel}
        onSave={onSave}
      />
    </View>
  );
});
