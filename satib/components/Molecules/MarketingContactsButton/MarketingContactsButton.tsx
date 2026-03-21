import React, { memo } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

export type MarketingContactsButtonProps = {
  label: string;
  iconXml: string;
  onPress: () => void;
};

export const MarketingContactsButton = memo(function MarketingContactsButton({
  label,
  iconXml,
  onPress,
}: MarketingContactsButtonProps) {
  return (
    <TouchableOpacity accessibilityRole='button' onPress={onPress} style={styles.cta}>
      <SvgXml xml={iconXml} width={s(34)} height={s(34)} />
      <Typography variant='button' weight='semibold' style={styles.ctaText}>
        {label}
      </Typography>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  cta: {
    marginHorizontal: s(16),
    backgroundColor: '#4BAEEA',
    borderRadius: ms(14),
    paddingVertical: vs(8),
    paddingHorizontal: s(10),
    height: vs(75),
    flexDirection: 'row',
    marginBottom: vs(8),
    gap: s(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  ctaText: {
    color: '#fff',
  },
});
