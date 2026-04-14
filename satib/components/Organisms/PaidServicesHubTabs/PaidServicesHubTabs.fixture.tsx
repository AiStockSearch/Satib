/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { vs } from '@/utils/scale';

import { PaidServicesHubTabs } from './PaidServicesHubTabs';

const labels = {
  packages: 'Пакеты объявлений',
  promotion: 'Продвижение',
};

const noop = () => undefined;

export default {
  PackagesActive: () => (
    <View style={styles.pad}>
      <PaidServicesHubTabs active='packages' packagesLabel={labels.packages} promotionLabel={labels.promotion} onChange={noop} />
    </View>
  ),
  PromotionActive: () => (
    <View style={styles.pad}>
      <PaidServicesHubTabs active='promotion' packagesLabel={labels.packages} promotionLabel={labels.promotion} onChange={noop} />
    </View>
  ),
};

const styles = StyleSheet.create({
  pad: {
    paddingHorizontal: 16,
    paddingTop: vs(12),
  },
});
