import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { vs } from '@/utils/scale';

export const AdvertisementScreenListSeparator = memo(function AdvertisementScreenListSeparator() {
  return <View style={styles.root} />;
});

const styles = StyleSheet.create({
  root: { height: vs(10) },
});
