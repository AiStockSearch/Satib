import React, { memo, useMemo, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Typography } from '@/components/Typography';
import { vs } from '@/utils/scale';
import { useCategoryFiltersMapPickerScreenMergedStyles } from './CategoryFiltersMapPicker.screen.theming';
import type {
  CategoryFiltersMapPickerViewModel,
  MapFocusPulse,
  MapMarkerSyncPulse,
  MapRegionFitPulse,
} from './CategoryFiltersMapPicker.types';
import { CategoryFiltersMapPickerExploreSheet } from './components/CategoryFiltersMapPickerExploreSheet';
import { CategoryFiltersMapPickerLocationModal } from './components/CategoryFiltersMapPickerLocationModal';
import { CategoryFiltersMapPickerMapCanvas } from './components/CategoryFiltersMapPickerMapCanvas';
import type { MapPickerListingPin } from './components/CategoryFiltersMapPickerMapCanvas/CategoryFiltersMapPickerMapCanvas.types';
import { CategoryFiltersMapPickerTopBar } from './components/CategoryFiltersMapPickerTopBar';
import type { MapPickerMockListing } from './data/mapPickerMockListings';
import type { MapLatLngBounds } from './utils/mapBoundsUtils';

type MapFallbackCenter = { latitude: number; longitude: number };

type Props = {
  vm: CategoryFiltersMapPickerViewModel;
  topBarCityLabel: string;
  topBarDistrictLabel: string;
  topBarActiveFiltersCount: number;
  topBarBackAccessibilityLabel: string;
  onTopBarPressFilters: () => void;
  cityOptions: string[];
  districtOptions: string[];
  onPickCity: (city: string) => void;
  onPickDistrict: (district: string) => void;
  lat: string;
  lng: string;
  address: string;
  mapFallbackCenter: MapFallbackCenter;
  mapFocusPulse: MapFocusPulse | null;
  mapMarkerSyncPulse: MapMarkerSyncPulse | null;
  mapRegionFitPulse: MapRegionFitPulse | null;
  mapProviderHint?: string;
  onMyLocationPress: () => void | Promise<void>;
  useYandexMap: boolean;
  zoomAnchor: { latitude: number; longitude: number } | null;
  hideCoordinateFields: boolean;
  hideAddressField: boolean;
  onChangeLat: (v: string) => void;
  onChangeLng: (v: string) => void;
  onChangeAddress: (v: string) => void;
  onBlurCoordinateFields: () => void;
  onPickPreset: (lat: string, lng: string, address: string) => void;
  onPickCityCenter: () => void;
  onViewportBoundsCommit: (bounds: MapLatLngBounds) => void;
  exploreTitle: string;
  exploreOpenPillLabel: string;
  exploreListings: MapPickerMockListing[];
  exploreSearchQuery: string;
  onChangeExploreSearchQuery: (q: string) => void;
  listingPins: ReadonlyArray<MapPickerListingPin>;
  onSave: () => void;
  onCancel: () => void;
};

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
}: Props) {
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
        <View
          style={[screenStyles.coordinatePanel, { bottom: footerBlockHeight + vs(8) }]}
          pointerEvents='box-none'
        >
          <Typography variant='caption' style={screenStyles.coordinateLabel}>
            {vm.coordinateLatLabel}
          </Typography>
          <TextInput
            testID='category-map-picker-lat'
            value={lat}
            onChangeText={onChangeLat}
            onBlur={onBlurCoordinateFields}
            keyboardType='numbers-and-punctuation'
            style={screenStyles.coordinateInput}
            accessibilityLabel={vm.coordinateLatLabel}
          />
          <Typography variant='caption' style={screenStyles.coordinateLabel}>
            {vm.coordinateLngLabel}
          </Typography>
          <TextInput
            testID='category-map-picker-lng'
            value={lng}
            onChangeText={onChangeLng}
            onBlur={onBlurCoordinateFields}
            keyboardType='numbers-and-punctuation'
            style={screenStyles.coordinateInput}
            accessibilityLabel={vm.coordinateLngLabel}
          />
          {!hideAddressField ? (
            <>
              <Typography variant='caption' style={screenStyles.coordinateLabel}>
                {vm.coordinateAddressLabel}
              </Typography>
              <TextInput
                testID='category-map-picker-address'
                value={address}
                onChangeText={onChangeAddress}
                style={screenStyles.coordinateInput}
                accessibilityLabel={vm.coordinateAddressLabel}
              />
            </>
          ) : null}
        </View>
      ) : null}

      {!exploreModalOpen ? (
        <View
          style={[screenStyles.explorePillWrap, { bottom: footerBlockHeight + vs(8) + coordinatePanelLift }]}
          pointerEvents='box-none'
        >
          <Pressable
            accessibilityRole='button'
            testID='category-map-picker-explore-open'
            style={screenStyles.explorePill}
            onPress={() => setExploreModalOpen(true)}
          >
            <Typography variant='body' weight='semibold' style={screenStyles.explorePillLabel} numberOfLines={1}>
              {exploreOpenPillLabel}
            </Typography>
          </Pressable>
        </View>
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

      <View style={[screenStyles.actions, { paddingBottom: footerPadBottom }]}>
        <Pressable
          accessibilityRole='button'
          testID='category-map-picker-cancel'
          style={screenStyles.actionSecondary}
          onPress={onCancel}
        >
          <Typography variant='body' style={screenStyles.actionSecondaryLabel}>
            {vm.cancelLabel}
          </Typography>
        </Pressable>
        <Pressable
          accessibilityRole='button'
          testID='category-map-picker-save'
          style={screenStyles.actionPrimary}
          onPress={onSave}
        >
          <Typography variant='body' style={screenStyles.actionPrimaryLabel}>
            {vm.saveLabel}
          </Typography>
        </Pressable>
      </View>
    </View>
  );
});
