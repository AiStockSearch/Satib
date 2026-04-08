import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { LinearGradient } from 'expo-linear-gradient';

import { AppImage } from '@/components/Molecules/AppImage';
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
    icon: {
      width: s(26),
      height: s(26),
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
  const gradientColors = useMemo(
    () => [theme.colors.chatSupportCardGradientStart, theme.colors.chatSupportCardGradientEnd] as const,
    [theme.colors.chatSupportCardGradientEnd, theme.colors.chatSupportCardGradientStart],
  );

  return (
    <LinearGradient
      colors={gradientColors}
      start={{ x: 0, y: 0.5 }}
      end={{ x: 1, y: 0.5 }}
      style={styles.card}
      testID='chats-support-card'
    >
      <View style={styles.iconCircle}>
        <AppImage
          source={require('@/assets/images/support.png')}
          containerStyle={styles.icon}
          imageStyle={styles.icon}
          contentFit='contain'
        />
      </View>
      <View style={styles.textWrap}>
        <Typography variant='body' weight='semibold' style={styles.title}>
          {title}
        </Typography>
        <Typography variant='caption' weight='regular' style={styles.subtitle}>
          {subtitle}
        </Typography>
      </View>
    </LinearGradient>
  );
});
