/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { vs } from '@/utils/scale';

import { PaidServicesPackageCard } from './PaidServicesPackageCard';

const noop = () => undefined;

const base = {
  title: '2 объявления',
  discountLabel: '−3%',
  totalFormatted: '5 820 сум',
  perUnitFormatted: '2 910 сум',
  perUnitCaption: 'за объявление',
  onPress: noop,
};

export default {
  Unselected: () => (
    <View style={styles.pad}>
      <PaidServicesPackageCard {...base} selected={false} testID='paid-services-package-unselected' />
    </View>
  ),
  Selected: () => (
    <View style={styles.pad}>
      <PaidServicesPackageCard {...base} selected testID='paid-services-package-selected' />
    </View>
  ),
  LongTitle: () => (
    <View style={styles.pad}>
      <PaidServicesPackageCard
        {...base}
        title='30 объявлений'
        discountLabel='−9%'
        totalFormatted='81 900 сум'
        perUnitFormatted='2 730 сум'
        selected={false}
        testID='paid-services-package-long'
      />
    </View>
  ),
};

const styles = StyleSheet.create({
  pad: {
    paddingHorizontal: 16,
    paddingTop: vs(8),
  },
});
