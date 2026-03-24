import React, { memo } from 'react';
import { Pressable, StyleSheet, Switch, View } from 'react-native';

import { Typography } from '@/components/Typography';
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

export const NotificationToggleItem = memo(function NotificationToggleItem({ item, onToggle }: NotificationToggleItemProps) {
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
            trackColor={{ false: 'rgba(0,0,0,0.12)', true: '#6EC684' }}
            thumbColor={item.enabled ? '#FFFFFF' : '#FFFFFF'}
            ios_backgroundColor='rgba(0,0,0,0.12)'
          />
        </Pressable>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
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
    color: '#232325',
  },
  subtitle: {
    color: 'rgba(0,0,0,0.45)',
    marginTop: vs(4),
  },
  switchPressable: {
    paddingLeft: s(8),
  },
});

