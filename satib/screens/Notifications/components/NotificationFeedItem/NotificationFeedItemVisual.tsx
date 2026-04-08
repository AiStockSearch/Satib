import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';

import { AppImage } from '@/components/Molecules/AppImage';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import type { NotificationsItemModel } from '../../Notifications.types';

type NotificationFeedItemVisualProps = {
  item: NotificationsItemModel;
};

function createNotificationVisualStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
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
      borderColor: colors.notificationBadgeRing,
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
      backgroundColor: colors.ctaSuccessBg,
    },
  });
}

export const NotificationFeedItemVisual = memo(function NotificationFeedItemVisual({
  item,
}: NotificationFeedItemVisualProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createNotificationVisualStyles(theme.colors), [theme.colors]);
  const badgeBg = theme.colors.ctaSuccessBg;
  const badgeGlyph = theme.colors.ctaSuccessLabel;
  const stylesDynamic = useMemo(
    () =>
      StyleSheet.create({
        iconWrapBg: {
          backgroundColor: item.iconBackground,
        },
        badgeBg: {
          backgroundColor: badgeBg,
        },
      }),
    [badgeBg, item.iconBackground]
  );

  return (
    <View style={[styles.iconWrap, stylesDynamic.iconWrapBg]}>
      {item.avatarUri ? (
        <AppImage source={{ uri: item.avatarUri }} containerStyle={styles.avatar} imageStyle={styles.avatar} contentFit='cover' />
      ) : (
        <SymbolView name={item.iconName} size={s(16)} tintColor={item.iconColor} />
      )}
      {item.iconBadgeName ? (
        <View style={[styles.iconBadge, stylesDynamic.badgeBg]}>
          <SymbolView name={item.iconBadgeName} size={s(8)} tintColor={badgeGlyph} />
        </View>
      ) : null}
      {item.unread ? <View style={styles.unreadDot} /> : null}
    </View>
  );
});
