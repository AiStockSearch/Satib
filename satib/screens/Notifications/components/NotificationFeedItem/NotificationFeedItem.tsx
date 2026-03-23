import React, { memo } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

import type { NotificationsItemModel } from '../../Notifications.types';

type NotificationFeedItemProps = {
  item: NotificationsItemModel;
  onPress?: (id: string) => void;
};

export const NotificationFeedItem = memo(function NotificationFeedItem({
  item,
  onPress,
}: NotificationFeedItemProps) {
  return (
    <Pressable
      accessibilityRole='button'
      style={({ pressed }) => [styles.card, pressed ? styles.cardPressed : null]}
      testID={`notifications-item-${item.id}`}
      onPress={onPress ? () => onPress(item.id) : undefined}
      disabled={!onPress}
    >
      <View style={[styles.iconWrap, { backgroundColor: item.iconBackground }]}>
        {item.avatarUri ? (
          <Image source={{ uri: item.avatarUri }} style={styles.avatar} resizeMode='cover' />
        ) : (
          <SymbolView name={item.iconName} size={s(16)} tintColor={item.iconColor} />
        )}
        {item.iconBadgeName ? (
          <View
            style={[
              styles.iconBadge,
              { backgroundColor: item.iconBadgeBackground ?? '#DA354D' },
            ]}
          >
            <SymbolView
              name={item.iconBadgeName}
              size={s(8)}
              tintColor={item.iconBadgeColor ?? '#FFFFFF'}
            />
          </View>
        ) : null}
        {item.unread ? <View style={styles.unreadDot} /> : null}
      </View>

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Typography variant='caption' weight='semibold' style={styles.title} numberOfLines={1}>
            {item.title}
          </Typography>
          <Typography variant='micro' weight='regular' style={styles.time} numberOfLines={1}>
            {item.time}
          </Typography>
        </View>
        <Typography variant='caption' weight='regular' style={styles.message} numberOfLines={2}>
          {item.message}
        </Typography>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    minHeight: vs(88),
    borderRadius: ms(10),
    paddingHorizontal: s(12),
    paddingVertical: vs(14),
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
    flexDirection: 'row',
    gap: s(12),
  },
  cardPressed: {
    opacity: 0.86,
  },
  iconWrap: {
    width: s(34),
    height: s(34),
    borderRadius: ms(999),
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: ms(999),
  },
  iconBadge: {
    position: 'absolute',
    right: -s(2),
    bottom: -vs(2),
    width: s(14),
    height: s(14),
    borderRadius: ms(999),
    borderWidth: 1,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadDot: {
    position: 'absolute',
    top: -vs(2),
    left: -s(2),
    width: s(6),
    height: s(6),
    borderRadius: ms(999),
    backgroundColor: '#4CAF50',
  },
  content: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: s(8),
  },
  title: {
    color: '#232325',
    flex: 1,
    lineHeight: vs(16),
  },
  time: {
    color: '#969DA3',
    lineHeight: vs(14),
  },
  message: {
    color: '#969DA3',
    marginTop: vs(6),
    lineHeight: vs(16),
  },
});
