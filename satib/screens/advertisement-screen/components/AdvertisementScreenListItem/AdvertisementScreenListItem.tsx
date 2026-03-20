import React, { memo } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { AdvertisementScreenCountRow } from '../AdvertisementScreenCountRow';
import { s, vs } from '@/utils/scale';

import type { AdvertisementScreenListItemProps } from './AdvertisementScreenListItem.types';

const IMAGE = require('@/assets/images/downloadImage.png');

export const AdvertisementScreenListItem = memo(function AdvertisementScreenListItem({
  item,
  onPressAdvertise,
  onPressEdit,
  onPressDelete,
  onPressMore,
}: AdvertisementScreenListItemProps) {
  return (
    <View style={styles.card} testID={`advertisement-card-${item.id}`}>
      <Pressable
        style={styles.moreBtn}
        onPress={() => onPressMore(item.id)}
        testID={`advertisement-more-${item.id}`}
      >
        <SymbolView name={'ellipsis' as any} size={16} tintColor='rgba(0,0,0,0.45)' />
      </Pressable>

      <View style={styles.row}>
        <View style={styles.imageWrap}>
          <Image source={IMAGE} style={styles.image} resizeMode='cover' />
          {item.status === 'moderation' ? (
            <View style={styles.moderationChip}>
              <Typography variant='caption' weight='medium' style={styles.moderationChipText}>
                На модерации
              </Typography>
            </View>
          ) : null}
        </View>

        <View style={styles.meta}>
          <Typography variant='body' weight='medium' numberOfLines={1} style={styles.title}>
            {item.title}
          </Typography>
          <Typography variant='body' weight='bold' style={styles.price}>
            {item.priceText}
          </Typography>
          <Typography variant='caption' weight='regular' style={styles.secondary}>
            {item.locationText}
          </Typography>

          <View style={styles.statusRow}>
            <SymbolView
              name={
                item.status === 'active'
                  ? ({ ios: 'calendar', android: 'calendar_today', web: 'calendar_today' } as any)
                  : ({ ios: 'info.circle', android: 'info', web: 'info' } as any)
              }
              size={14}
              tintColor='rgba(0,0,0,0.55)'
            />
            <Typography variant='caption' weight='medium' style={styles.statusText}>
              {item.statusText}
            </Typography>
          </View>
          {item.statusHint ? (
            <Typography variant='caption' weight='regular' style={styles.statusHint}>
              {item.statusHint}
            </Typography>
          ) : null}

          <View style={styles.countsRow}>
            <AdvertisementScreenCountRow icon='eye' value={item.counts.views} />
            <AdvertisementScreenCountRow icon='heart' value={item.counts.likes} />
            <AdvertisementScreenCountRow icon='phone' value={item.counts.calls} />
            <AdvertisementScreenCountRow icon='message' value={item.counts.messages} />
          </View>
        </View>
      </View>

      {item.status === 'active' ? (
        <View style={styles.actionsActiveRow}>
          <Pressable
            style={styles.greenBtn}
            onPress={() => onPressAdvertise(item.id)}
            testID={`advertisement-advertise-${item.id}`}
          >
            <SymbolView name={'bolt.fill' as any} size={14} tintColor='#fff' />
            <Typography variant='body' weight='semibold' style={styles.greenBtnText}>
              Рекламировать
            </Typography>
          </Pressable>
          <Pressable style={styles.dotsBtn} onPress={() => onPressMore(item.id)}>
            <SymbolView name={'ellipsis' as any} size={16} tintColor='rgba(0,0,0,0.55)' />
          </Pressable>
        </View>
      ) : (
        <View style={styles.actionsModerationRow}>
          <Pressable
            style={styles.editBtn}
            onPress={() => onPressEdit(item.id)}
            testID={`advertisement-edit-${item.id}`}
          >
            <Typography variant='body' weight='medium' style={styles.editBtnText}>
              Редактировать
            </Typography>
          </Pressable>
          <Pressable
            style={styles.trashBtn}
            onPress={() => onPressDelete(item.id)}
            testID={`advertisement-delete-${item.id}`}
          >
            <SymbolView name={'trash' as any} size={16} tintColor='rgba(0,0,0,0.55)' />
          </Pressable>
        </View>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: s(10),
  },
  row: { flexDirection: 'row', gap: s(10) },
  imageWrap: {
    width: s(98),
    height: s(98),
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  image: { width: '100%', height: '100%' },
  moderationChip: {
    position: 'absolute',
    left: 6,
    top: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  moderationChipText: { color: '#fff', fontSize: 10, lineHeight: 12 },
  meta: { flex: 1, paddingRight: s(22) },
  title: { color: '#3C89CD' },
  price: { marginTop: vs(4), color: '#232325' },
  secondary: { marginTop: vs(2), color: 'rgba(0,0,0,0.45)' },
  statusRow: { marginTop: vs(8), flexDirection: 'row', alignItems: 'center', gap: s(5) },
  statusText: { color: 'rgba(0,0,0,0.75)' },
  statusHint: { marginTop: vs(2), color: 'rgba(0,0,0,0.35)' },
  countsRow: { marginTop: vs(10), flexDirection: 'row', alignItems: 'center', gap: s(12) },
  moreBtn: {
    position: 'absolute',
    right: 6,
    top: 6,
    width: s(28),
    height: s(28),
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  actionsActiveRow: { marginTop: vs(10), flexDirection: 'row', gap: s(8) },
  greenBtn: {
    flex: 1,
    height: vs(40),
    borderRadius: 10,
    backgroundColor: '#6EC684',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s(8),
  },
  greenBtnText: { color: '#fff' },
  dotsBtn: {
    width: s(40),
    height: s(40),
    borderRadius: 10,
    backgroundColor: '#F2F3F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionsModerationRow: { marginTop: vs(10), flexDirection: 'row', gap: s(8) },
  editBtn: {
    flex: 1,
    height: vs(40),
    borderRadius: 10,
    backgroundColor: '#F2F3F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editBtnText: { color: 'rgba(0,0,0,0.65)' },
  trashBtn: {
    width: s(40),
    height: s(40),
    borderRadius: 10,
    backgroundColor: '#F2F3F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
