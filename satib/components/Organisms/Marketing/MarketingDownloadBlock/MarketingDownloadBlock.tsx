import React, { memo } from 'react';
import { ImageBackground, Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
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
  return (
    <ImageBackground source={MARKETING_DOWNLOAD_BG} style={styles.root}>
      <View style={styles.content}>
        <Typography variant='heading2' weight='bold' style={styles.title}>
          {title}
        </Typography>
        <Typography variant='caption' style={styles.subtitle}>
          {subtitle}
        </Typography>

        <View style={styles.buttons}>
          <Pressable accessibilityRole='button' onPress={onPressAppStore} style={styles.storeButton}>
            <SvgXml xml={MARKETING_DOWNLOAD_STORE_ICONS[0]} width={s(20)} height={s(24)} />
            <Typography variant='button' weight='semibold'>
              {appStoreLabel}
            </Typography>
          </Pressable>
          <Pressable accessibilityRole='button' onPress={onPressGooglePlay} style={styles.storeButton}>
            <SvgXml xml={MARKETING_DOWNLOAD_STORE_ICONS[1]} width={s(23)} height={s(24)} />
            <Typography variant='button' weight='semibold'>
              {googlePlayLabel}
            </Typography>
          </Pressable>
        </View>
      </View>
    </ImageBackground>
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
    backgroundColor: '#CFE9FF',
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
    color: '#636970',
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
    backgroundColor: 'rgba(255,255,255,0.65)',
    borderRadius: ms(12),
    paddingHorizontal: s(14),
    minWidth: s(130),
    maxWidth: s(200),
    // textAlign: 'left',
    height: vs(40),
    justifyContent: 'space-between',
  },
});

