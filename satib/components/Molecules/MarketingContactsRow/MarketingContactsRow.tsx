import React, { memo, useState } from 'react';
import { Pressable, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { Typography } from '@/components/Typography';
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

  return (
    <View style={styles.row}>
      <Pressable
        onPress={() => {
          setExpanded((prev) => !prev);
          onPressIcon();
        }}
        style={styles.rowText}
        accessibilityLabel={label}
      >
        <Typography variant='caption' weight='regular' style={styles.rowLabel}>
          {label}
        </Typography>
        <Typography numberOfLines={expanded ? undefined : 1} variant='body' weight='medium' style={styles.rowValue}>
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
  row: {
    backgroundColor: '#FFFFFF',
    borderRadius: ms(16),
    paddingHorizontal: s(10),
    paddingVertical: vs(6),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowText: {
    flex: 1,
    paddingRight: s(10),
  },
  rowLabel: {
    opacity: 0.45,
    fontSize: ms(12),
    lineHeight: vs(14),
  },
  rowValue: {
    marginTop: vs(2),
    fontSize: ms(16),
    letterSpacing: -0.6,
    lineHeight: vs(18),
    fontWeight: '600',
  },
  iconButton: {
    top: vs(6),
    height: vs(54),
    width: s(54),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
