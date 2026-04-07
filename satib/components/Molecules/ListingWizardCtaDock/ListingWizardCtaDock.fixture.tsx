/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { View } from 'react-native';

import { ListingWizardCtaDock } from './ListingWizardCtaDock';

export default {
  NextOnly: () => (
    <View style={{ padding: 16 }}>
      <ListingWizardCtaDock
        layout='nextBack'
        primaryLabel='Далее'
        secondaryLabel='Назад'
        showSecondary={false}
        primaryDisabled={false}
        previewLabel='Предпросмотр'
        onPressPrimary={() => undefined}
        onPressSecondary={() => undefined}
      />
    </View>
  ),
  NextBack: () => (
    <View style={{ padding: 16 }}>
      <ListingWizardCtaDock
        layout='nextBack'
        primaryLabel='Далее'
        secondaryLabel='Назад'
        showSecondary={true}
        primaryDisabled={false}
        previewLabel='Предпросмотр'
        onPressPrimary={() => undefined}
        onPressSecondary={() => undefined}
      />
    </View>
  ),
  PreviewPublish: () => (
    <View style={{ padding: 16 }}>
      <ListingWizardCtaDock
        layout='previewPublish'
        primaryLabel='Опубликовать'
        secondaryLabel='Назад'
        showSecondary={false}
        previewLabel='Предпросмотр'
        onPressPrimary={() => undefined}
        onPressSecondary={() => undefined}
        onPressPreview={() => undefined}
      />
    </View>
  ),
};
