import React, { memo, useCallback, useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

export type MarketingMapCaptionProps = {
  caption: string;
  testID?: string;
};

export const MarketingMapCaption = memo(function MarketingMapCaption({
  caption,
  testID,
}: MarketingMapCaptionProps) {
  const [lines, setLines] = useState<number | undefined>(1);

  const handlePress = useCallback(() => {
    setLines((prev) => (prev === 1 ? undefined : 1));
  }, []);

  return (
    <Pressable
      accessibilityRole='button'
      accessibilityLabel={caption}
      onPress={handlePress}
      style={styles.caption}
      testID={testID}
    >
      <Typography
        numberOfLines={lines}
        variant='caption'
        weight='regular'
        style={styles.captionText}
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
    backgroundColor: 'rgba(0,0,0,0.02)',
    borderRadius: ms(20),
    borderWidth: 1,
    maxWidth: s(200),
    borderColor: 'rgba(0,0,0,0.4)',
    minHeight: vs(20),
    justifyContent: 'center',
    alignItems: 'center',
  },
  captionText: {
    textAlign: 'center',
    textAlignVertical: 'center',
    paddingVertical: vs(1),
    paddingHorizontal: s(12),
    fontFamily: 'Inter',
    fontWeight: 'regular',
    fontSize: ms(10),
    lineHeight: vs(12),
    color: '#121212',
  },
});
