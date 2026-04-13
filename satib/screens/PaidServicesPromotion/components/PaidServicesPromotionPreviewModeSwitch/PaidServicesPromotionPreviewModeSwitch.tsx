import { memo, useMemo } from 'react';
import { Pressable, View } from 'react-native';

import type { PromotionPreviewChannel } from '@/screens/PaidServicesPromotion/domain/paidServicesPromotionPreview.types';
import { useTheme, type AppRestyleTheme } from '@/theme';

import {
  PreviewModeDesktopGlyph,
  PreviewModeMobileGlyph,
  PreviewModeReelsGlyph,
} from './previewModeGlyphs';
import { createPaidServicesPromotionPreviewModeSwitchStyles } from './PaidServicesPromotionPreviewModeSwitch.styles';

export type PaidServicesPromotionPreviewModeSwitchProps = {
  value: PromotionPreviewChannel;
  onChange: (next: PromotionPreviewChannel) => void;
  desktopAccessibilityLabel: string;
  mobileAccessibilityLabel: string;
  reelsAccessibilityLabel: string;
};

export const PaidServicesPromotionPreviewModeSwitch = memo(
  function PaidServicesPromotionPreviewModeSwitch({
    value,
    onChange,
    desktopAccessibilityLabel,
    mobileAccessibilityLabel,
    reelsAccessibilityLabel,
  }: PaidServicesPromotionPreviewModeSwitchProps) {
    const theme = useTheme<AppRestyleTheme>();

    const styles = useMemo(
      () =>
        createPaidServicesPromotionPreviewModeSwitchStyles({
          activeBorderColor: theme.colors.highlightPrimary,
          inactiveBorderColor: theme.colors.borderSubtle,
          backgroundSurface: theme.colors.backgroundSurface,
        }),
      [theme.colors],
    );

    const desktopActive = value === 'desktop';
    const mobileActive = value === 'mobile';
    const reelsActive = value === 'reels';

    const desktopIconColor = desktopActive
      ? theme.colors.highlightPrimary
      : theme.colors.foregroundSubdued;
    const mobileIconColor = mobileActive
      ? theme.colors.highlightPrimary
      : theme.colors.foregroundSubdued;
    const reelsIconColor = reelsActive
      ? theme.colors.highlightPrimary
      : theme.colors.foregroundSubdued;

    return (
      <View style={styles.root} testID='paid-services-promotion-preview-mode-switch'>
        <Pressable
          accessibilityRole='button'
          accessibilityLabel={desktopAccessibilityLabel}
          accessibilityState={{ selected: desktopActive }}
          testID='paid-services-promotion-preview-mode-desktop'
          onPress={() => onChange('desktop')}
          style={[styles.button, desktopActive ? styles.buttonActive : styles.buttonInactive]}
        >
          <PreviewModeDesktopGlyph color={desktopIconColor} />
        </Pressable>
        <Pressable
          accessibilityRole='button'
          accessibilityLabel={mobileAccessibilityLabel}
          accessibilityState={{ selected: mobileActive }}
          testID='paid-services-promotion-preview-mode-mobile'
          onPress={() => onChange('mobile')}
          style={[styles.button, mobileActive ? styles.buttonActive : styles.buttonInactive]}
        >
          <PreviewModeMobileGlyph color={mobileIconColor} />
        </Pressable>
        <Pressable
          accessibilityRole='button'
          accessibilityLabel={reelsAccessibilityLabel}
          accessibilityState={{ selected: reelsActive }}
          testID='paid-services-promotion-preview-mode-reels'
          onPress={() => onChange('reels')}
          style={[styles.button, reelsActive ? styles.buttonActive : styles.buttonInactive]}
        >
          <PreviewModeReelsGlyph color={reelsIconColor} />
        </Pressable>
      </View>
    );
  },
);
