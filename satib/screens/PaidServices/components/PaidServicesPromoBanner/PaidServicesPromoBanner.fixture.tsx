/* eslint-disable lingui/no-unlocalized-strings */
import { StyleSheet, View } from 'react-native';

import { vs } from '@/utils/scale';

import { PaidServicesPromoBanner } from './PaidServicesPromoBanner';

export default {
  Default: () => (
    <View style={styles.pad}>
      <PaidServicesPromoBanner message='Чем больше количество, тем дешевле' />
    </View>
  ),
  Success: () => (
    <View style={styles.pad}>
      <PaidServicesPromoBanner tone='success' message='Чем больше дней, тем выгоднее' />
    </View>
  ),
};

const styles = StyleSheet.create({
  pad: {
    paddingHorizontal: 16,
    paddingTop: vs(8),
  },
});
