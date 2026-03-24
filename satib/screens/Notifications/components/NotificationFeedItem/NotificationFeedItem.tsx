import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

import type { NotificationsItemModel } from '../../Notifications.types';
import { NotificationFeedItemVisual } from './NotificationFeedItemVisual';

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
      <NotificationFeedItemVisual item={item} />

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Typography  weight='medium' style={styles.title} numberOfLines={1}>
            {item.title}
          </Typography>
          <Typography  weight='regular' style={styles.time} numberOfLines={1}>
            {item.time}
          </Typography>
        </View>
        <Typography  weight='regular' style={styles.message} numberOfLines={2}>
          {item.message}
        </Typography>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    minHeight: vs(32),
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
  content: {
    flex: 1,
    gap: vs(8),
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
    lineHeight: vs(12),
    fontSize: s(12),
  },
  time: {
    color: '#969DA3',
    lineHeight: vs(12),
    fontSize: s(10),
  },
  message: {
    color: '#969DA3',
    fontSize: s(12),
    lineHeight: vs(14),
  },
});
