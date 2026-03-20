import React, { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { ms, s, vs } from '@/utils/scale';

import type { SavedSearchVM } from '../Favorites.types';

export const SavedSearchCard = memo(function SavedSearchCard({
  item,
  onRemove,
}: {
  item: SavedSearchVM;
  onRemove: (query: string) => void;
}) {
  const scheme = useColorScheme();
  const text = Colors[scheme].text;
  const muted = scheme === 'dark' ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.4)';
  const border = scheme === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)';
  const chipBg = item.resultBadgeTone === 'success' ? '#E9F8EE' : '#F4F5F7';
  const chipText = item.resultBadgeTone === 'success' ? '#2F9E5C' : '#B0B5BC';

  return (
    <View style={[styles.wrap, { borderBottomColor: border }]}>
      <View style={styles.queryRow}>
        <View style={[styles.queryChip, { borderColor: border }]}>
          <SymbolView
            name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
            size={s(14)}
            tintColor={muted}
          />
          <Typography variant='caption' weight='regular' style={{ color: text }}>
            {item.query}
          </Typography>
        </View>
        <Pressable
          accessibilityRole='button'
          hitSlop={ms(8)}
          onPress={() => onRemove(item.sourceQuery)}
          testID={`saved-search-remove-${item.id}`}
        >
          <SymbolView
            name={{ ios: 'xmark', android: 'close', web: 'close' }}
            size={s(16)}
            tintColor='#CE6D8C'
          />
        </Pressable>
      </View>

      <Typography variant='caption' weight='regular' style={[styles.meta, { color: muted }]}>
        {item.categoryLabel} <Typography variant='caption' weight='medium'>{item.categoryPath}</Typography>
      </Typography>

      <Typography variant='caption' weight='regular' style={[styles.meta, { color: muted }]}>
        {item.sortByLabel} <Typography variant='caption' weight='medium'>{item.sortLabel}</Typography>
      </Typography>

      <View style={[styles.badge, { backgroundColor: chipBg }]}>
        <Typography variant='caption' weight='regular' style={{ color: chipText }}>
          {item.resultBadgeText}
        </Typography>
      </View>

      <View style={styles.emailRow}>
        <SymbolView
          name={{
            ios: item.emailEnabled ? 'checkmark.square.fill' : 'square',
            android: item.emailEnabled ? 'check_box' : 'check_box_outline_blank',
            web: item.emailEnabled ? 'check_box' : 'check_box_outline_blank',
          }}
          size={s(16)}
          tintColor='#4CC56A'
        />
        <Typography variant='caption' weight='regular' style={{ color: text }}>
          {item.emailNotifyLabel}
        </Typography>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    paddingVertical: vs(14),
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  queryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: vs(10),
    gap: s(10),
  },
  queryChip: {
    flex: 1,
    minHeight: vs(32),
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: ms(8),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: s(8),
    gap: s(6),
  },
  meta: {
    marginBottom: vs(6),
  },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: ms(6),
    paddingHorizontal: s(10),
    paddingVertical: vs(6),
    marginBottom: vs(12),
  },
  emailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(6),
  },
});

