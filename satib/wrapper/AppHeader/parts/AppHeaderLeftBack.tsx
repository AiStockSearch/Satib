import React, { memo } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';

import { ms, s } from '@/utils/scale';
import { SvgXml } from 'react-native-svg';
import { APP_HEADER_ICON_BUTTON_SIZE } from '../AppHeader.constants';

export type AppHeaderLeftBackProps = {
  canGoBack: boolean;
  onPressBack?: () => void;
  backButtonTestID?: string;
  backAccessibilityLabel: string;
  chevronTint: string;
  elevateOnListing: boolean;
  backgroundColor: string;
  buttonBorderColor: string;
  borderWidth: number;
};
export function buildBackChevronXml(strokeColor: string) {
  return `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11.3174 14.9405L6.42738 10.0505C5.84988 9.47305 5.84988 8.52805 6.42738 7.95055L11.3174 3.06055" stroke="${strokeColor}" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
}

export const AppHeaderLeftBack = memo(function AppHeaderLeftBack({
  canGoBack,
  onPressBack,
  backButtonTestID,
  backAccessibilityLabel,
  chevronTint,
  elevateOnListing,
  backgroundColor,
  buttonBorderColor,
  borderWidth
}: AppHeaderLeftBackProps) {
  return (
    <View style={[styles.left, elevateOnListing && styles.sideOnTop]}>
      {canGoBack ? (
        <Pressable
          accessibilityRole='button'
          accessibilityLabel={backAccessibilityLabel}
          testID={backButtonTestID}
          onPress={onPressBack}
          hitSlop={ms(10)}
          style={[
            styles.iconButton,
            { backgroundColor,
              borderWidth,
              borderColor: buttonBorderColor,

            },
          ]}
        >
            <SvgXml xml={buildBackChevronXml(chevronTint)} />
        </Pressable>
      ) : (
        <View style={styles.leftPlaceholder} />
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  left: {
    // width: s(64),
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  leftPlaceholder: {
    width: s(36),
    height: s(36),
  },
  sideOnTop: {
    zIndex: 2,
  },
  iconButton: {
    width: APP_HEADER_ICON_BUTTON_SIZE,
    height: APP_HEADER_ICON_BUTTON_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: ms(12),
    backgroundColor: '#fff',
  },
  listingBackElevated: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.12,
      shadowRadius: 3,
    },
    android: {
      elevation: 3,
    },
    default: {},
  }),
});
