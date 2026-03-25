import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, Switch, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export type NotificationToggleItemModel = {
  id: string;
  title: string;
  subtitle: string;
  enabled: boolean;
};

export type NotificationToggleItemProps = {
  item: NotificationToggleItemModel;
  onToggle: (id: string) => void;
};

function createToggleItemStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      backgroundColor: colors.notificationCardSurface,
      borderRadius: ms(12),
      paddingHorizontal: s(16),
      paddingVertical: vs(14),
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: s(2),
    },
    textCol: {
      flex: 1,
    },
    title: {
      color: colors.notificationTitle,
    },
    subtitle: {
      color: colors.notificationMeta,
      marginTop: vs(4),
    },
    switchPressable: {
      paddingLeft: s(8),
    },
  });
}

export const NotificationToggleItem = memo(function NotificationToggleItem({ item, onToggle }: NotificationToggleItemProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createToggleItemStyles(theme.colors), [theme.colors]);
  const { notificationToggleTrackOn, notificationToggleTrackOff, notificationToggleThumb } = theme.colors;

  return (
    <View style={styles.card} testID={`notifications-item-${item.id}`}>
      <View style={styles.row}>
        <View style={styles.textCol}>
          <Typography variant='span' weight='semibold' style={styles.title} numberOfLines={1}>
            {item.title}
          </Typography>
          <Typography variant='caption' weight='light' style={styles.subtitle} numberOfLines={2}>
            {item.subtitle}
          </Typography>
        </View>

        <Pressable
          accessibilityRole='switch'
          testID={`notifications-switch-${item.id}`}
          onPress={() => onToggle(item.id)}
          style={styles.switchPressable}
        >
          <Switch
            value={item.enabled}
            onValueChange={() => onToggle(item.id)}
            trackColor={{ false: notificationToggleTrackOff, true: notificationToggleTrackOn }}
            thumbColor={notificationToggleThumb}
            ios_backgroundColor={notificationToggleTrackOff}
          />
        </Pressable>
      </View>
    </View>
  );
});
