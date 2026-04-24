import { vs } from '@/utils/scale';
import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Typography } from '@/components/Typography';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';
import { useCategoryFiltersMapPickerScreenMergedStyles } from './CategoryFiltersMapPicker.screen.theming';
import type { CategoryFiltersMapPickerViewProps } from './CategoryFiltersMapPicker.screen.view-props';
import { CategoryFiltersMapPickerMapCanvas } from './components/CategoryFiltersMapPickerMapCanvas';

const styles = StyleSheet.create({
  modeActionButton: {
    paddingVertical: 10,
    width: '100%',
    backgroundColor: 'white',
    paddingHorizontal: 12,
    borderRadius: 8,
    marginVertical: 2,
  },
  modeActionLabel: {
    textAlign: 'left',
    width: '100%',
  },
});

export const CategoryFiltersMapPickerView = memo(function CategoryFiltersMapPickerView({
  vm,
  topBarInputValue,
  topBarInputPlaceholder,
  topBarInputEditable,
  topBarActiveMode,
  topBarSearchStage,
  topBarBackAccessibilityLabel,
  topBarFilterAccessibilityLabel,
  onTopBarChangeQuery,
  onTopBarSubmitQuery,
  onTopBarPressBack,
  onTopBarPressFilters,
  hideTopBarFilter,
  mapModeModalVisible,
  onCloseMapModeModal,
  onSelectMapMode,
  lat,
  lng,
  address,
  mapFallbackCenter,
  mapFocusPulse,
  mapMarkerSyncPulse,
  mapRegionFitPulse,
  mapProviderHint,
  onMyLocationPress,
  zoomAnchor,
  hideCoordinateFields,
  onPickPreset,
  onPickCityCenter,
  onViewportBoundsCommit,
  focusedListingPinId,
  onFocusNextPin,
  onFocusPrevPin,
  onSelectListingPin,
  listingPins,
  markerCardStack,
  onMarkerCardIndexChange,
}: CategoryFiltersMapPickerViewProps) {
  const screenStyles = useCategoryFiltersMapPickerScreenMergedStyles();
  const insets = useSafeAreaInsets();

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
  const mapChromeBottomInset = footerBlockHeight + ( explorePillLift) + coordinatePanelLift;

  const onPickFromMap = (latitude: number, longitude: number) => {
    const nextLat = latitude.toFixed(6);
    const nextLng = longitude.toFixed(6);
    const nextAddress = address.trim() || `Точка: ${nextLat}, ${nextLng}`;
    onPickPreset(nextLat, nextLng, nextAddress);
  };

  return (
    <>
      <View style={screenStyles.mapFill}>
        <CategoryFiltersMapPickerMapCanvas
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
            mapCardNoPhotoLabel: vm.mapCardNoPhotoLabel,
            mapCardCallLabel: vm.mapCardCallLabel,
            mapCardChatLabel: vm.mapCardChatLabel,
            mapCardFallbackTitle: vm.mapCardFallbackTitle,
            mapCardFallbackAddressLine: vm.mapCardFallbackAddressLine,
          }}
          zoomAnchor={zoomAnchor}
          onPickCoordinate={onPickFromMap}
          onMyLocationPress={onMyLocationPress}
          onPresetCenterPress={onPickCityCenter}
          onViewportBoundsCommit={onViewportBoundsCommit}
          focusedListingPinId={focusedListingPinId}
          onFocusNextPin={onFocusNextPin}
          onFocusPrevPin={onFocusPrevPin}
          onSelectListingPin={onSelectListingPin}
          listingPins={listingPins}
          markerCardStack={markerCardStack}
          onMarkerCardIndexChange={onMarkerCardIndexChange}
          mapChromeBottomInset={mapChromeBottomInset}
          topBarInputValue={topBarInputValue}
          topBarInputPlaceholder={topBarInputPlaceholder}
          topBarInputEditable={topBarInputEditable}
          topBarActiveMode={topBarActiveMode}
          topBarSearchStage={topBarSearchStage}
          topBarBackAccessibilityLabel={topBarBackAccessibilityLabel}
          topBarFilterAccessibilityLabel={topBarFilterAccessibilityLabel}
          onTopBarChangeQuery={onTopBarChangeQuery}
          onTopBarSubmitQuery={onTopBarSubmitQuery}
          onTopBarPressBack={onTopBarPressBack}
          onTopBarPressFilter={onTopBarPressFilters}
          hideTopBarFilterButton={hideTopBarFilter}
        />
      </View>
        <ModalWrapper visible={mapModeModalVisible} bottomSheet onClose={onCloseMapModeModal}>
            <Typography variant='body' weight='semibold'>
              {vm.mapModeModalTitle}
            </Typography>
            <Pressable
              testID='category-map-picker-mode-search-by-address'
              accessibilityRole='button'
              onPress={() => onSelectMapMode('search-by-address')}
              style={styles.modeActionButton}
            >
              <Typography variant='body' weight='regular' style={styles.modeActionLabel}>
                {vm.mapModeSearchByAddressLabel}
              </Typography>
            </Pressable>
            <Pressable
              testID='category-map-picker-mode-pick-by-pin'
              accessibilityRole='button'
              onPress={() => onSelectMapMode('pick-by-pin')}
              style={styles.modeActionButton}
            >
              <Typography variant='body' weight='regular' style={styles.modeActionLabel}>
                {vm.mapModePickByPinLabel}
              </Typography>
            </Pressable>
            <Pressable
              testID='category-map-picker-mode-my-location'
              accessibilityRole='button'
              onPress={() => onSelectMapMode('my-location')}
              style={styles.modeActionButton}
            >
              <Typography variant='body' weight='regular' style={styles.modeActionLabel}>
                {vm.mapModeMyLocationLabel}
              </Typography>
            </Pressable>
        </ModalWrapper>
        </>
  );
});
