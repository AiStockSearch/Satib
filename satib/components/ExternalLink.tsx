import * as WebBrowser from 'expo-web-browser';
import React, { useMemo } from 'react';
import { Platform, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@shopify/restyle';
import type { ImageSourcePropType } from 'react-native';

import { AppImage } from '@/components/Molecules/AppImage';
import { useExternalBrowserFlow } from '@/hooks/useExternalBrowserFlow';
import type { AppRestyleTheme } from '@/theme';
import { ms, s } from '@/utils/scale';

type Props = React.PropsWithChildren<{
  href: string;
  style?: React.ComponentProps<typeof Pressable>['style'];
  testID?: string;
}>;

export function ExternalLink({ href, style, children, testID }: Props) {
  const { openExternalUrls } = useExternalBrowserFlow({
    onReturn: () => undefined,
    onFailure: () => undefined,
  });

  return (
    <Pressable
      accessibilityRole='link'
      style={style}
      testID={testID}
      onPress={async () => {
        if (Platform.OS === 'web') {
          await openExternalUrls([href]);
          return;
        }

        await WebBrowser.openBrowserAsync(href);
      }}
    >
      {children}
    </Pressable>
  );
}

function createSocialIconStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    socialIconCircle: {
      width: s(44),
      height: s(44),
      borderRadius: ms(16),
      overflow: 'hidden',
      backgroundColor: colors.legalFooterSocialIconBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    socialTelegramOverlay: {
      position: 'absolute',
      width: '56%',
      height: '54%',
      left: '25%',
      top: '18%',
      resizeMode: 'contain',
    },
  });
}

export const ComponentPressableSocialIcon = ({
  href,
  icon,
  overlayIcon,
  testID,
}: {
  href: string;
  icon: ImageSourcePropType;
  overlayIcon?: ImageSourcePropType;
  testID: string;
}) => {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createSocialIconStyles(theme.colors), [theme.colors]);

  return (
    <ExternalLink href={href} style={styles.socialIconCircle} testID={testID}>
      <AppImage
        source={icon}
        containerStyle={styles.socialIconCircle}
        imageStyle={styles.socialIconCircle}
        contentFit='cover'
      />
      {overlayIcon ? (
        <AppImage
          source={overlayIcon}
          containerStyle={styles.socialTelegramOverlay}
          imageStyle={styles.socialTelegramOverlay}
          contentFit='cover'
        />
      ) : null}
    </ExternalLink>
  );
};
