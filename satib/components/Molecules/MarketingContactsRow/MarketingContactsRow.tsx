import React, { memo, useMemo, useState } from 'react';
import { Pressable, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SvgXml } from 'react-native-svg';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export type MarketingContactsRowProps = {
  label: string;
  value: string;
  iconXml: string;
  onPressIcon: () => void;
};

export const MarketingContactsRow = memo(function MarketingContactsRow({
  label,
  value,
  iconXml,
  onPressIcon,
}: MarketingContactsRowProps) {
  const [expanded, setExpanded] = useState(false);
  const { colors } = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        row: {
          backgroundColor: colors.marketingContactsCardBg,
          borderRadius: ms(16),
          paddingHorizontal: s(10),
          paddingVertical: vs(6),
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        },
        rowLabel: {
          color: colors.marketingContactsLabel,
          fontSize: ms(12),
          lineHeight: vs(14),
        },
        rowValue: {
          color: colors.marketingContactsValue,
          marginTop: vs(2),
          fontSize: ms(16),
          letterSpacing: -0.6,
          lineHeight: vs(18),
          fontWeight: '600',
        },
      }),
    [colors],
  );

  return (
    <View style={themed.row}>
      <Pressable
        onPress={() => {
          setExpanded((prev) => !prev);
          onPressIcon();
        }}
        style={styles.rowText}
        accessibilityLabel={label}
      >
        <Typography variant='caption' weight='regular' style={themed.rowLabel}>
          {label}
        </Typography>
        <Typography numberOfLines={expanded ? undefined : 1} variant='body' weight='medium' style={themed.rowValue}>
          {value}
        </Typography>
      </Pressable>
      <TouchableOpacity onPress={onPressIcon} style={styles.iconButton}>
        <SvgXml xml={iconXml} width={s(54)} height={s(54)} />
      </TouchableOpacity>
    </View>
  );
});

const styles = StyleSheet.create({
  rowText: {
    flex: 1,
    paddingRight: s(10),
  },
  iconButton: {
    top: vs(6),
    height: vs(54),
    width: s(54),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
