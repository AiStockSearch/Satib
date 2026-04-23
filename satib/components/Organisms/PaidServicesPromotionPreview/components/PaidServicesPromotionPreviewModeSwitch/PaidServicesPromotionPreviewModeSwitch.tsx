import { memo, useMemo } from 'react';
import { Pressable, View } from 'react-native';

import { useTheme, type AppRestyleTheme } from '@/theme';
import type { PromotionPreviewMode } from '../../model/preview.model';
import { SvgXml } from 'react-native-svg';
import { createPaidServicesPromotionPreviewModeSwitchStyles } from './PaidServicesPromotionPreviewModeSwitch.styles';
import { s } from '@/utils/scale';

const svgPad=`<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_6845_14932)">
<path fill-rule="evenodd" clip-rule="evenodd" d="M0.416016 3.75C0.416016 2.36929 1.5353 1.25 2.91602 1.25H17.0827C18.4634 1.25 19.5827 2.36929 19.5827 3.75V12.9167C19.5827 14.2974 18.4634 15.4167 17.0827 15.4167H2.91602C1.5353 15.4167 0.416016 14.2974 0.416016 12.9167V3.75ZM2.91602 2.91667C2.45578 2.91667 2.08268 3.28976 2.08268 3.75V12.9167C2.08268 13.3769 2.45578 13.75 2.91602 13.75H17.0827C17.5429 13.75 17.916 13.3769 17.916 12.9167V3.75C17.916 3.28976 17.5429 2.91667 17.0827 2.91667H2.91602Z" fill="#232325"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M2.91602 1.25C1.5353 1.25 0.416016 2.36929 0.416016 3.75V11.6667C0.416016 12.1269 0.789112 12.5 1.24935 12.5H18.7493C19.2096 12.5 19.5827 12.1269 19.5827 11.6667V3.75C19.5827 2.36929 18.4634 1.25 17.0827 1.25H2.91602Z" fill="#232325"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M15 18.7507H5V17.084H15V18.7507Z" fill="#232325"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M18.75 12.5007H1.25V10.834H18.75V12.5007Z" fill="#232325"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M6.66602 14.5833C6.66602 14.1231 7.03911 13.75 7.49935 13.75H12.4993C12.9596 13.75 13.3327 14.1231 13.3327 14.5833V17.9167C13.3327 18.3769 12.9596 18.75 12.4993 18.75H7.49935C7.03911 18.75 6.66602 18.3769 6.66602 17.9167V14.5833ZM8.33268 15.4167V17.0833H11.666V15.4167H8.33268Z" fill="#232325"/>
</g>
<defs>
<clipPath id="clip0_6845_14932">
<rect width="20" height="20" fill="white"/>
</clipPath>
</defs>
</svg>
`
const svgMobile=`
<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M4.16602 3.33398C4.16602 1.95327 5.2853 0.833984 6.66602 0.833984H13.3327C14.7134 0.833984 15.8327 1.95327 15.8327 3.33398V16.6673C15.8327 18.048 14.7134 19.1673 13.3327 19.1673H6.66602C5.2853 19.1673 4.16602 18.048 4.16602 16.6673V3.33398ZM8.74935 16.6673H11.2493V15.0006H8.74935V16.6673Z" fill="#232325"/>
</svg>

`
const svgReels=`
<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14.998 0.865234V1.69857V6.24023H18.3314H19.1647V5.44857C19.1647 3.07357 17.3314 1.07357 14.998 0.865234Z" fill="#232325"/>
<path d="M15.0016 7.07617H14.1683H10.4183H9.58496H5.83496H5.00163H1.66829H0.834961V14.5345C0.834961 17.0762 2.91829 19.1595 5.45996 19.1595H14.5433C17.085 19.1595 19.1683 17.0762 19.1683 14.5345V7.07617H18.335H15.0016ZM7.91829 9.99284C7.91829 9.82617 8.04329 9.70117 8.12663 9.65951C8.20996 9.61784 8.33496 9.57617 8.45996 9.57617C8.58496 9.57617 8.70996 9.61784 8.83496 9.65951L13.085 12.3678C13.21 12.4512 13.2933 12.5762 13.2933 12.7012C13.2933 12.8262 13.21 12.9512 13.085 13.0345L8.83496 15.7428C8.58496 15.9095 8.2933 15.8678 8.12663 15.7428C8.04329 15.7012 7.91829 15.5762 7.91829 15.4095V9.99284Z" fill="#232325"/>
<path d="M14.167 1.65951V0.826172H10.417V1.65951V6.24284H14.167V1.65951Z" fill="#232325"/>
<path d="M9.58301 1.65951V0.826172H5.83301V1.65951V6.24284H9.58301V1.65951Z" fill="#232325"/>
<path d="M5.00163 6.24023V1.69857V0.865234C2.66829 1.07357 0.834961 3.07357 0.834961 5.44857V6.24023H1.66829H5.00163Z" fill="#232325"/>
</svg>

`

export type PaidServicesPromotionPreviewModeSwitchProps = {
  value: PromotionPreviewMode;
  onChange: (next: PromotionPreviewMode) => void;
  desktopAccessibilityLabel: string;
  mobileAccessibilityLabel: string;
  /** Показывать третью кнопку Reels (по умолчанию скрыто — CL-PUX-A7). */
  showReelsOption?: boolean;
  reelsAccessibilityLabel?: string;
};

export const PaidServicesPromotionPreviewModeSwitch = memo(
  function PaidServicesPromotionPreviewModeSwitch({
    value,
    onChange,
    desktopAccessibilityLabel,
    mobileAccessibilityLabel,
    showReelsOption = false,
    reelsAccessibilityLabel = '',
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
          <SvgXml xml={svgPad} width={s(20)} height={s(20)} color={desktopIconColor} />
        </Pressable>
        <Pressable
          accessibilityRole='button'
          accessibilityLabel={mobileAccessibilityLabel}
          accessibilityState={{ selected: mobileActive }}
          testID='paid-services-promotion-preview-mode-mobile'
          onPress={() => onChange('mobile')}
          style={[styles.button, mobileActive ? styles.buttonActive : styles.buttonInactive]}
        >
          <SvgXml xml={svgMobile} width={s(20)} height={s(20)} color={mobileIconColor} />
        </Pressable>
        {showReelsOption ? (
          <Pressable
            accessibilityRole='button'
            accessibilityLabel={reelsAccessibilityLabel}
            accessibilityState={{ selected: reelsActive }}
            testID='paid-services-promotion-preview-mode-reels'
            onPress={() => onChange('reels')}
            style={[styles.button, reelsActive ? styles.buttonActive : styles.buttonInactive]}
          >
            <SvgXml xml={svgReels} width={s(20)} height={s(20)} color={reelsIconColor} />
          </Pressable>
        ) : null}
      </View>
    );
  },
);
