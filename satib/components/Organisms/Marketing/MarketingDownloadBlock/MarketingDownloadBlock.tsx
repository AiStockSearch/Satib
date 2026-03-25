import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { AppImageBackground } from '@/components/Molecules/AppImage';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { SvgXml } from 'react-native-svg';
import {
  MARKETING_DOWNLOAD_BG,
  MARKETING_DOWNLOAD_STORE_ICONS,
} from './MarketingDownloadBlock.assets';

export type MarketingDownloadBlockProps = {
  title: string;
  subtitle: string;
  appStoreLabel: string;
  googlePlayLabel: string;
  onPressAppStore: () => void;
  onPressGooglePlay: () => void;
};

export const MarketingDownloadBlock = memo(function MarketingDownloadBlock({
  title,
  subtitle,
  appStoreLabel,
  googlePlayLabel,
  onPressAppStore,
  onPressGooglePlay,
}: MarketingDownloadBlockProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  return (
    <AppImageBackground
      source={MARKETING_DOWNLOAD_BG}
      style={[styles.root, { backgroundColor: colors.marketingDownloadSurface }]}
      contentFit='cover'
    >
      <View style={styles.content}>
        <Typography variant='heading2' weight='bold' style={styles.title}>
          {title}
        </Typography>
        <Typography variant='caption' style={[styles.subtitle, { color: colors.marketingDownloadSubtitle }]}>
          {subtitle}
        </Typography>

        <View style={styles.buttons}>
          <Pressable
            accessibilityRole='button'
            onPress={onPressAppStore}
            style={[styles.storeButton, { backgroundColor: colors.marketingDownloadStoreBg }]}
          >
            <SvgXml xml={MARKETING_DOWNLOAD_STORE_ICONS[0]} width={s(20)} height={s(24)} />
            <Typography variant='button' weight='semibold'>
              {appStoreLabel}
            </Typography>
          </Pressable>
          <Pressable
            accessibilityRole='button'
            onPress={onPressGooglePlay}
            style={[styles.storeButton, { backgroundColor: colors.marketingDownloadStoreBg }]}
          >
            <SvgXml xml={MARKETING_DOWNLOAD_STORE_ICONS[1]} width={s(23)} height={s(24)} />
            <Typography variant='button' weight='semibold'>
              {googlePlayLabel}
            </Typography>
          </Pressable>
        </View>
      </View>
    </AppImageBackground>
  );
});

const styles = StyleSheet.create({
  root: {
    marginTop: vs(52),
    borderRadius: ms(16),
    marginHorizontal: s(16),
    paddingTop: vs(35),
    paddingBottom: vs(125),
    paddingHorizontal: s(16),
    overflow: 'hidden',
    minHeight: vs(400),
    marginBottom: vs(52),
  },
  content: {
    width: s(273),
    alignSelf: 'center',
  },
  title: {
    marginTop: vs(6),
    fontSize: ms(18),
    lineHeight: vs(20),
    letterSpacing: 0.6,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: vs(14),
    opacity: 0.72,
    lineHeight: vs(16),
    fontSize: ms(14),
    letterSpacing: 0.6,
    textAlign: 'center',
  },
  buttons: {
    marginTop: vs(14),
    gap: vs(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  storeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(10),
    borderRadius: ms(12),
    paddingHorizontal: s(14),
    minWidth: s(130),
    maxWidth: s(200),
    // textAlign: 'left',
    height: vs(40),
    justifyContent: 'space-between',
  },
});

