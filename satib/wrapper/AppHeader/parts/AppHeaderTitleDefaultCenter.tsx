import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

export type AppHeaderTitleDefaultCenterProps = {
  title: string;
  textColor: string;
};

/** Заголовок слева (default AppHeader без кнопки «назад»). */
export const AppHeaderTitleDefaultLeft = memo(function AppHeaderTitleDefaultLeft({
  title,
  textColor,
}: AppHeaderTitleDefaultCenterProps) {
  return (
    <View style={styles.left} pointerEvents='none'>
      <Typography
        variant='h1'
        weight='semibold'
        numberOfLines={1}
        style={[styles.titleBase, styles.titleLeft, { color: textColor }]}
      >
        {title}
      </Typography>
    </View>
  );
});

/** Заголовок по центру между левой и правой колонкой (обычный AppHeader). */
export const AppHeaderTitleDefaultCenter = memo(function AppHeaderTitleDefaultCenter({
  title,
  textColor,
}: AppHeaderTitleDefaultCenterProps) {
  return (
    <View style={styles.center} pointerEvents='none'>
      <Typography
        variant='h1'
        weight='semibold'
        numberOfLines={1}
        style={[styles.titleBase, styles.titleCenter, { color: textColor }]}
      >
        {title}
      </Typography>
    </View>
  );
});

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(10),
  },
  left: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingHorizontal: s(10),
  },
  titleBase: {
    lineHeight: vs(22),
  },
  titleCenter: {
    textAlign: 'center',
  },
  titleLeft: {
    textAlign: 'left',
  },
});
