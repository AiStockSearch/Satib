/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { View } from 'react-native';

import { useCategoryFiltersMapPickerScreenMergedStyles } from '../../CategoryFiltersMapPicker.screen.theming';
import { CategoryFiltersMapPickerScreenFooter } from './CategoryFiltersMapPickerScreenFooter';

function FooterContent() {
  const styles = useCategoryFiltersMapPickerScreenMergedStyles();
  return (
    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
      <CategoryFiltersMapPickerScreenFooter
        styles={styles}
        paddingBottom={16}
        cancelLabel='Отмена'
        saveLabel='Сохранить'
        onCancel={() => undefined}
        onSave={() => undefined}
      />
    </View>
  );
}

export default {
  Content: () => <FooterContent />,
};
