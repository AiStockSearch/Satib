import React, { memo } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { ms, s, vs } from '@/utils/scale';

import type { NotificationsItemModel } from '../../Notifications.types';

type NotificationFeedItemVisualProps = {
  item: NotificationsItemModel;
};

export const NotificationFeedItemVisual = memo(function NotificationFeedItemVisual({
  item,
}: NotificationFeedItemVisualProps) {
  return (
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
  );
});

const styles = StyleSheet.create({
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
});

