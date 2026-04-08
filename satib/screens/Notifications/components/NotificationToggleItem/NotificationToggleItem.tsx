import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { SmoothToggleSwitch } from '@/components/Molecules/SmoothToggleSwitch';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export type NotificationToggleItemModel = {
  id: string;
  title: string;
  subtitle: string;
  enabled: boolean;
  /** Блокировка свитча (например PATCH каналов в полёте). */
  switchDisabled?: boolean;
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
      marginVertical: vs(2),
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
      fontSize: s(14),
      flexWrap: 'wrap',
      lineHeight: vs(16),
      flex:1,
    },
    subtitle: {
      color: colors.notificationMeta,
      marginTop: vs(4),
      fontSize: s(12),
      lineHeight: vs(12),
    },
    switchContainer: {
      paddingLeft: s(8),
    },
    titleRow: {
      flexDirection: 'row',
      flex:1,
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      minHeight: vs(22),
      gap: s(14),
      marginBottom: vs(4),
    },
  });
}

export const NotificationToggleItem = memo(function NotificationToggleItem({ item, onToggle }: NotificationToggleItemProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createToggleItemStyles(theme.colors), [theme.colors]);

  return (
    <View style={styles.card} testID={`notifications-toggle-item-${item.id}`}>
      <View style={styles.row}>
        <View style={styles.textCol}>
          <View style={styles.titleRow}>
            <Typography weight='semibold' style={styles.title} numberOfLines={2}>
              {item.title}
            </Typography>
            <View style={styles.switchContainer}>
              <SmoothToggleSwitch
                value={item.enabled}
                onValueChange={() => onToggle(item.id)}
                disabled={Boolean(item.switchDisabled)}
                testID={`notifications-switch-${item.id}`}
              />
            </View>
          </View>
          <Typography weight='light' style={styles.subtitle}>
            {item.subtitle}
          </Typography>
        </View>

      </View>
    </View>
  );
});
