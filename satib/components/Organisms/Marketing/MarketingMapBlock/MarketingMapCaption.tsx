import { memo, useCallback, useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import { FONT_FAMILY } from '@/constants/fontFamily';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export type MarketingMapCaptionProps = {
  caption: string;
  testID?: string;
};

export const MarketingMapCaption = memo(function MarketingMapCaption({
  caption,
  testID,
}: MarketingMapCaptionProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const [lines, setLines] = useState<number | undefined>(1);

  const handlePress = useCallback(() => {
    setLines((prev) => (prev === 1 ? undefined : 1));
  }, []);

  return (
    <Pressable
      accessibilityRole='button'
      accessibilityLabel={caption}
      onPress={handlePress}
      style={[
        styles.caption,
        { backgroundColor: colors.marketingMapCaptionBg, borderColor: colors.marketingMapCaptionBorder },
      ]}
      testID={testID}
    >
      <Typography
        numberOfLines={lines}
        variant='caption'
        weight='regular'
        style={[styles.captionText, { color: colors.marketingMapCaptionText }]}
      >
        {caption}
      </Typography>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  caption: {
    position: 'absolute',
    left: s(14),
    bottom: vs(14),
    borderRadius: ms(20),
    borderWidth: 1,
    maxWidth: s(200),
    minHeight: vs(20),
    justifyContent: 'center',
    alignItems: 'center',
  },
  captionText: {
    textAlign: 'center',
    textAlignVertical: 'center',
    paddingVertical: vs(1),
    paddingHorizontal: s(12),
    fontFamily: FONT_FAMILY.interRegular,
    fontWeight: 'regular',
    fontSize: ms(10),
    lineHeight: vs(12),
  },
});
