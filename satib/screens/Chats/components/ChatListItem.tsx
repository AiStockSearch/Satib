import React, { memo } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import type { ChatItemModel } from '../Chats.types';

const PRODUCT_THUMB = require('@/assets/images/downloadImage.png');

type ChatListItemProps = {
  item: ChatItemModel;
  onPress?: () => void;
};

export const ChatListItem = memo(function ChatListItem({ item, onPress }: ChatListItemProps) {
  const avatarBg =
    item.avatarVariant === 'person' ? '#E9EAED' :
    item.avatarVariant === 'female' ? '#BFE8FF' :
    '#4DA2D8';

  return (
    <Pressable style={styles.row} testID={`chat-item-${item.id}`} accessibilityRole='button' onPress={onPress}>
      <View style={[styles.avatar, { backgroundColor: avatarBg }]}>
        {item.avatarVariant === 'person' ? (
          <SymbolView name={'person.crop.circle' as any} size={18} tintColor='rgba(0,0,0,0.35)' />
        ) : item.avatarVariant === 'female' ? (
          <SymbolView name={'person.crop.circle.fill' as any} size={18} tintColor='#2FA7F6' />
        ) : item.avatarLetter ? (
          <Typography variant='caption' weight='semibold' style={styles.avatarLetter}>
            {item.avatarLetter}
          </Typography>
        ) : (
          <SymbolView name={'person' as any} size={18} tintColor='rgba(0,0,0,0.35)' />
        )}
      </View>

      {item.hasProductThumb !== false ? (
        <View style={styles.thumbWrap}>
          <Image source={PRODUCT_THUMB} style={styles.thumb} resizeMode='cover' />
        </View>
      ) : null}

      <View style={styles.center}>
        <View style={styles.titleRow}>
          <Typography variant='caption' weight='semibold' style={styles.title} numberOfLines={1}>
            {item.title}
          </Typography>
          <Typography variant='caption' weight='regular' style={styles.time}>
            {item.timeText}
          </Typography>
        </View>

        <Typography variant='caption' weight='medium' style={styles.product} numberOfLines={1}>
          {item.productText}
        </Typography>
        <Typography variant='caption' weight='regular' style={styles.preview} numberOfLines={1}>
          {item.previewText}
        </Typography>
      </View>

      <View style={styles.right}>
        {item.isRead ? (
          <SymbolView name={'checkmark.circle.fill' as any} size={14} tintColor='#63C87A' />
        ) : null}
        {item.unreadCount ? (
          <View style={styles.badge}>
            <Typography variant='caption' weight='semibold' style={styles.badgeText}>
              {item.unreadCount}
            </Typography>
          </View>
        ) : null}
        {item.isPinned ? (
          <SymbolView name={'pin.fill' as any} size={14} tintColor='rgba(0,0,0,0.35)' />
        ) : null}
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: s(8),
    paddingVertical: vs(8),
    gap: s(8),
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  avatar: {
    width: s(34),
    height: s(34),
    borderRadius: s(17),
    backgroundColor: '#4DA2D8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbWrap: {
    width: s(38),
    height: s(38),
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: 'rgba(0,0,0,0.06)',
  },
  thumb: {
    width: '100%',
    height: '100%',
  },
  avatarLetter: {
    color: '#fff',
  },
  center: {
    flex: 1,
    minWidth: 0,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: s(8),
  },
  title: {
    color: '#202020',
    flex: 1,
  },
  time: {
    color: 'rgba(0,0,0,0.4)',
  },
  product: {
    marginTop: vs(2),
    color: '#2B2B2B',
  },
  preview: {
    marginTop: vs(1),
    color: 'rgba(0,0,0,0.35)',
  },
  right: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: vs(6),
    minWidth: s(20),
  },
  badge: {
    minWidth: s(18),
    height: s(18),
    borderRadius: s(9),
    backgroundColor: '#68C37B',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(4),
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    lineHeight: 12,
  },
});

