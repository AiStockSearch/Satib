/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { View } from 'react-native';

import { useCategoryFiltersMapPickerScreenMergedStyles } from '../../CategoryFiltersMapPicker.screen.theming';
import { CategoryFiltersMapPickerExploreOpenPill } from './CategoryFiltersMapPickerExploreOpenPill';

function PillContent() {
  const styles = useCategoryFiltersMapPickerScreenMergedStyles();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <CategoryFiltersMapPickerExploreOpenPill
        styles={styles}
        bottom={120}
        label='Смотреть объявления на карте'
        onPress={() => undefined}
      />
    </View>
  );
}

export default {
  Content: () => <PillContent />,
};
