import React, { memo } from 'react';
import { TextInput, View } from 'react-native';
import { Typography } from '@/components/Typography';
import type { CategoryFiltersMapPickerCoordinatePanelProps } from './CategoryFiltersMapPickerCoordinatePanel.types';

export const CategoryFiltersMapPickerCoordinatePanel = memo(function CategoryFiltersMapPickerCoordinatePanel({
  styles,
  bottom,
  coordinateLatLabel,
  coordinateLngLabel,
  coordinateAddressLabel,
  lat,
  lng,
  address,
  hideAddressField,
  onChangeLat,
  onChangeLng,
  onChangeAddress,
  onBlurCoordinateFields,
}: CategoryFiltersMapPickerCoordinatePanelProps) {
  return (
    <View style={[styles.coordinatePanel, { bottom }]} pointerEvents='box-none'>
      <Typography variant='caption' style={styles.coordinateLabel}>
        {coordinateLatLabel}
      </Typography>
      <TextInput
        testID='category-map-picker-lat'
        value={lat}
        onChangeText={onChangeLat}
        onBlur={onBlurCoordinateFields}
        keyboardType='numbers-and-punctuation'
        style={styles.coordinateInput}
        accessibilityLabel={coordinateLatLabel}
      />
      <Typography variant='caption' style={styles.coordinateLabel}>
        {coordinateLngLabel}
      </Typography>
      <TextInput
        testID='category-map-picker-lng'
        value={lng}
        onChangeText={onChangeLng}
        onBlur={onBlurCoordinateFields}
        keyboardType='numbers-and-punctuation'
        style={styles.coordinateInput}
        accessibilityLabel={coordinateLngLabel}
      />
      {!hideAddressField ? (
        <>
          <Typography variant='caption' style={styles.coordinateLabel}>
            {coordinateAddressLabel}
          </Typography>
          <TextInput
            testID='category-map-picker-address'
            value={address}
            onChangeText={onChangeAddress}
            style={styles.coordinateInput}
            accessibilityLabel={coordinateAddressLabel}
          />
        </>
      ) : null}
    </View>
  );
});
