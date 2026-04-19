import { useTheme } from '@shopify/restyle';
import { memo, useMemo, useState } from 'react';
import { Pressable, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { colors as colorsConstants } from '@/constants/Colors';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { colors } from '@/constants/Colors';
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
  const themed = useMemo(
    () =>
      StyleSheet.create({
        row: {
          position:'relative',
          minHeight: vs(54),
          backgroundColor: colors.mainColor.background,
          borderRadius: ms(16),
          paddingHorizontal: s(16),
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: s(10),
          paddingVertical: vs(10),
        },
        rowLabel: {
          color: colorsConstants.footerLink.text,
          fontSize: ms(12),
          lineHeight: vs(14),
          letterSpacing: -0.6,
        },
        rowValue: {
          color: colorsConstants.mainColor.text,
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
        <SvgXml xml={iconXml} width={s(52)} height={s(52)} />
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
    height: vs(54),
    width: vs(54),
    right:0,
    top:5,
    position:'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
