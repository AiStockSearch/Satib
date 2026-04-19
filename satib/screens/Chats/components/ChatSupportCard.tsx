import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { LinearGradient } from 'expo-linear-gradient';
import { colors as colorsConstants } from '@/constants/Colors';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { SvgXml } from 'react-native-svg';
import phonemode from '@/assets/images/phonemode';

type ChatSupportCardProps = {
  title: string;
  subtitle: string;
  onPress: () => void;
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
      color: colors.figmaTextPrimary,
    },
    subtitle: {
      marginTop: vs(2),
      color: colors.figmaTextSecondary,
    },
  });
}

export const ChatSupportCard = memo(function ChatSupportCard({ title, subtitle, onPress }: ChatSupportCardProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createChatSupportCardStyles(theme.colors), [theme.colors]);
  const gradientColors = useMemo(
    () => [colorsConstants.linearGradient.start, colorsConstants.linearGradient.end] as const,
    [theme.colors.chatSupportCardGradientEnd, theme.colors.chatSupportCardGradientStart],
  );

  return (
    <Pressable accessibilityRole='button' onPress={onPress} testID='chats-support-card'>
      <LinearGradient colors={gradientColors} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} style={styles.card}>
        <View style={styles.iconCircle}>
          <SvgXml
            xml={phonemode}
            style={styles.icon}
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
    </Pressable>
  );
});
