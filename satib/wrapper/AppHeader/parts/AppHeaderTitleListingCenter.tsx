import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

export type AppHeaderTitleListingCenterProps = {
  title: string;
  description?: string;
  textColor: string;
  /** Вторичный цвет подзаголовка (из темы хедера, например `searchPlaceholder`). */
  descriptionColor: string;
  onPressTitle?: () => void;
  titlePressAccessibilityLabel?: string;
  titlePressTestID?: string;
};

/** Заголовок по центру экрана (variant listing), поверх боковых слотов. */
export const AppHeaderTitleListingCenter = memo(function AppHeaderTitleListingCenter({
  title,
  textColor,
  description,
  descriptionColor,
  onPressTitle,
  titlePressAccessibilityLabel,
  titlePressTestID,
}: AppHeaderTitleListingCenterProps) {
  const showDescription = Boolean(description?.trim());
  const titleNode = (
    <Typography weight='semibold' numberOfLines={1} style={[styles.title, { color: textColor, width: '100%' }]}>
      {title.length > 20 ? title.slice(0, 20) + '...' : title}
    </Typography>
  );

  return (
    <View style={styles.titleAbsoluteWrap} pointerEvents={onPressTitle ? 'box-none' : 'none'}>
      <View style={styles.textColumn} pointerEvents={onPressTitle ? 'box-none' : 'none'}>
        {onPressTitle ? (
          <Pressable
            accessibilityRole='link'
            accessibilityLabel={titlePressAccessibilityLabel ?? title}
            hitSlop={8}
            onPress={onPressTitle}
            testID={titlePressTestID}
          >
            {titleNode}
          </Pressable>
        ) : (
          titleNode
        )}
        {showDescription ? (
          <Typography
            variant='button'
            weight='regular'
            numberOfLines={1}
            style={[styles.description, { color: descriptionColor }]}
          >
            {description}
          </Typography>
        ) : null}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  titleAbsoluteWrap: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(72),
    zIndex: 1,
    flex: 1,
  },
  textColumn: {
    alignItems: 'center',
    maxWidth: '100%',
  },
  title: {
    textAlign: 'center',
    lineHeight: vs(18),
    fontSize: s(16),
  },
  description: {
    textAlign: 'center',
    marginTop: vs(2),
  },
});
