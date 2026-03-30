import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View, Alert } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import type { NotificationsItemModel } from '../../Notifications.types';
import { NotificationFeedItemVisual } from './NotificationFeedItemVisual';

type NotificationFeedItemProps = {
  item: NotificationsItemModel;
  onPress?: (item: NotificationsItemModel) => void;
};

function createNotificationItemStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      minHeight: vs(32),
      borderRadius: ms(10),
      paddingHorizontal: s(12),
      paddingVertical: vs(14),
      backgroundColor: colors.notificationCardSurface,
      shadowColor: colors.notificationCardShadow,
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
      color: colors.notificationTitle,
      flex: 1,
      lineHeight: vs(12),
      fontSize: s(12),
    },
    time: {
      color: colors.notificationMeta,
      lineHeight: vs(12),
      fontSize: s(10),
    },
    message: {
      color: colors.notificationMeta,
      fontSize: s(10),
      lineHeight: vs(12),
    },
  });
}

export const NotificationFeedItem = memo(function NotificationFeedItem({
  item,
  onPress,
}: NotificationFeedItemProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createNotificationItemStyles(theme.colors), [theme.colors]);
  const [state, setState] = React.useState(false)

  const handlePress = () => {
    setState(true)
    onPress?.(item)
  }
const itemMemo = React.useMemo(() => {
  if (item.unread && state) {
    item.unread = false
  }
  console.log('itemMemo', item)
  return {
    ...item,
    unread: item.unread,
  }
}, [item, state])



  return (
    <Pressable
      accessibilityRole='button'
      style={({ pressed }) => [styles.card, pressed ? styles.cardPressed : null]}
      testID={`notifications-item-${item.id}`}
      onPress={handlePress}
      disabled={!onPress}
    >
      <NotificationFeedItemVisual item={itemMemo} />

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Typography weight='medium' style={styles.title} numberOfLines={1}>
            {item.title}
          </Typography>
          <Typography weight='regular' style={styles.time} numberOfLines={1}>
            {item.time}
          </Typography>
        </View>
        <Typography weight='regular' style={styles.message} numberOfLines={2}>
          {item.message}
        </Typography>
      </View>
    </Pressable>
  );
});
