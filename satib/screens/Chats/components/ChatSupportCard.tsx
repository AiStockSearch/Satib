import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

type ChatSupportCardProps = {
  title: string;
  subtitle: string;
};

function createChatSupportCardStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      borderRadius: 10,
      backgroundColor: colors.chatSupportCardBg,
      paddingHorizontal: s(12),
      paddingVertical: vs(10),
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(10),
    },
    iconCircle: {
      width: s(42),
      height: s(42),
      borderRadius: s(21),
      backgroundColor: colors.chatSupportIconCircleBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    textWrap: {
      flex: 1,
    },
    title: {
      color: colors.chatSupportTitle,
    },
    subtitle: {
      marginTop: vs(2),
      color: colors.chatSupportSubtitle,
    },
  });
}

export const ChatSupportCard = memo(function ChatSupportCard({ title, subtitle }: ChatSupportCardProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createChatSupportCardStyles(theme.colors), [theme.colors]);

  return (
    <View style={styles.card} testID='chats-support-card'>
      <View style={styles.iconCircle}>
        <SymbolView name={'headphones' as any} size={22} tintColor={theme.colors.chatSupportHeadsetTint} />
      </View>
      <View style={styles.textWrap}>
        <Typography variant='body' weight='semibold' style={styles.title}>
          {title}
        </Typography>
        <Typography variant='caption' weight='regular' style={styles.subtitle}>
          {subtitle}
        </Typography>
      </View>
    </View>
  );
});
