import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

import type { ModalOptionItem } from './types';

type ModalOptionRowProps = {
  item: ModalOptionItem;
  onPress: (id: string) => void;
  testID?: string;
  chevron?: boolean;
};

function renderLeading(item: ModalOptionItem) {
  if (!item.leading || item.leading.type === 'none') return null;
  if (item.leading.type === 'icon') return <View style={styles.leadingWrap}>{item.leading.icon}</View>;
  if (item.leading.type === 'image') {
    return <Image source={item.leading.image} style={styles.leadingImage} />;
  }
  if (item.leading.type === 'avatar') {
    if (item.leading.avatarImage) {
      return <Image source={item.leading.avatarImage} style={styles.leadingAvatar} />;
    }
    return (
      <View style={styles.avatarFallback}>
        <Typography weight='bold' style={styles.avatarFallbackText}>
          {item.leading.avatarText ?? '?'}
        </Typography>
      </View>
    );
  }
  return null;
}

export function ModalOptionRow({ item, onPress, testID, chevron = true }: ModalOptionRowProps) {
  const trailingText = item.trailingText ?? (typeof item.trailingCount === 'number' ? String(item.trailingCount) : undefined);

  return (
    <Pressable
      testID={testID}
      disabled={item.disabled}
      onPress={() => onPress(item.id)}
      style={[styles.row, item.disabled ? styles.rowDisabled : null]}
    >
      <View style={styles.left}>
        {renderLeading(item)}
        <View style={styles.textBlock}>
          <Typography
            weight='medium'
            style={[styles.label, item.destructive ? styles.destructiveLabel : null]}
            numberOfLines={1}
          >
            {item.label}
          </Typography>
          {item.subtitle ? (
            <Typography style={styles.subtitle} numberOfLines={1}>
              {item.subtitle}
            </Typography>
          ) : null}
        </View>
      </View>

      <View style={styles.right}>
        {trailingText ? <Typography style={styles.trailingText}>{trailingText}</Typography> : null}
        {chevron ? <Typography style={styles.chevron}>›</Typography> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: vs(38),
    borderRadius: ms(10),
    backgroundColor: '#ededed',
    paddingHorizontal: s(14),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: s(10),
  },
  rowDisabled: {
    opacity: 0.55,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
    flex: 1,
  },
  textBlock: {
    flex: 1,
  },
  label: {
    color: '#2c2d34',
    fontSize: ms(14),
  },
  subtitle: {
    marginTop: vs(2),
    color: '#6a6d75',
    fontSize: ms(12),
  },
  destructiveLabel: {
    color: '#f04444',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
  },
  trailingText: {
    color: '#4ea6e9',
    fontSize: ms(14),
  },
  chevron: {
    color: '#9ca3af',
    fontSize: ms(20),
    lineHeight: ms(20),
  },
  leadingWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    width: s(22),
    height: s(22),
  },
  leadingImage: {
    width: s(32),
    height: s(32),
    borderRadius: ms(8),
    resizeMode: 'cover',
  },
  leadingAvatar: {
    width: s(32),
    height: s(32),
    borderRadius: s(16),
    resizeMode: 'cover',
  },
  avatarFallback: {
    width: s(32),
    height: s(32),
    borderRadius: s(16),
    backgroundColor: 'rgba(0,0,0,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarFallbackText: {
    color: '#23252c',
    fontSize: ms(11),
  },
});
