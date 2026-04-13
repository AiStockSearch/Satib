/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { vs } from '@/utils/scale';

import { PaidServicesPromoBanner } from './PaidServicesPromoBanner';

export default {
  Default: () => (
    <View style={styles.pad}>
      <PaidServicesPromoBanner message='Чем больше количество, тем дешевле' />
    </View>
  ),
};

const styles = StyleSheet.create({
  pad: {
    paddingHorizontal: 16,
    paddingTop: vs(8),
  },
});
