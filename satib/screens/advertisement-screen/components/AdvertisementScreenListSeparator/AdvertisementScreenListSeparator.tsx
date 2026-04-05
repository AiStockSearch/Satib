import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

export const AdvertisementScreenListSeparator = memo(function AdvertisementScreenListSeparator() {
  return <View style={styles.root} />;
});

const styles = StyleSheet.create({
  /** Отступ между карточками задаётся `marginBottom` на карточке. */
  root: { height: 0 },
});
