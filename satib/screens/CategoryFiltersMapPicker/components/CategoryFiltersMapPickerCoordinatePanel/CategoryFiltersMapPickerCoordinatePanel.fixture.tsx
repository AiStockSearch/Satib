/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { View } from 'react-native';

import { useCategoryFiltersMapPickerScreenMergedStyles } from '../../CategoryFiltersMapPicker.screen.theming';
import { CategoryFiltersMapPickerCoordinatePanel } from './CategoryFiltersMapPickerCoordinatePanel';

function PanelContent() {
  const styles = useCategoryFiltersMapPickerScreenMergedStyles();
  return (
    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
      <CategoryFiltersMapPickerCoordinatePanel
        styles={styles}
        bottom={100}
        coordinateLatLabel='Широта'
        coordinateLngLabel='Долгота'
        coordinateAddressLabel='Адрес'
        lat='41.311081'
        lng='69.279737'
        address='Ташкент'
        hideAddressField={false}
        onChangeLat={() => undefined}
        onChangeLng={() => undefined}
        onChangeAddress={() => undefined}
        onBlurCoordinateFields={() => undefined}
      />
    </View>
  );
}

function PanelWithoutAddress() {
  const styles = useCategoryFiltersMapPickerScreenMergedStyles();
  return (
    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
      <CategoryFiltersMapPickerCoordinatePanel
        styles={styles}
        bottom={100}
        coordinateLatLabel='Широта'
        coordinateLngLabel='Долгота'
        coordinateAddressLabel='Адрес'
        lat='41.3'
        lng='69.2'
        address=''
        hideAddressField
        onChangeLat={() => undefined}
        onChangeLng={() => undefined}
        onChangeAddress={() => undefined}
        onBlurCoordinateFields={() => undefined}
      />
    </View>
  );
}

export default {
  Content: () => <PanelContent />,
  AddressHidden: () => <PanelWithoutAddress />,
};
