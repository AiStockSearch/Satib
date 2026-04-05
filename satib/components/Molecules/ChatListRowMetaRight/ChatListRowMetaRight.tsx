import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import type { ChatListRowMetaRightProps } from './ChatListRowMetaRight.types';

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    root: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: vs(6),
      minWidth: s(20),
      position: 'absolute',
      right: 5,
      bottom: 8,
      flexDirection: 'row',
    },
    badge: {
      minWidth: s(18),
      height: s(18),
      borderRadius: s(9),
      backgroundColor: colors.ctaSuccessBg,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: s(4),
    },
    badgeText: {
      color: colors.chatUnreadBadgeText,
      fontSize: 11,
      lineHeight: 12,
    },
  });
}

export const ChatListRowMetaRight = memo(function ChatListRowMetaRight({
  unreadCount,
  isPinned,
  testID,
}: ChatListRowMetaRightProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);

  return (
    <View style={styles.root} testID={testID}>
      {unreadCount ? (
        <View style={[styles.badge,{right:10,bottom:0}]}>
          <Typography variant='caption' weight='semibold' style={styles.badgeText}>
            {unreadCount}
          </Typography>
        </View>
      ) : null}
      {isPinned ? (
        <View style={[styles.badge,{backgroundColor: theme.colors.ctaSecondaryBg,right:0}]}>
        <SymbolView name={'pin.fill' as any} size={14} tintColor={theme.colors.figmaTextPrimary} />
        </View>
      ) : null}
    </View>
  );
});
