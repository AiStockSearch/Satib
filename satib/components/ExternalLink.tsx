import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import React from 'react';
import { Image, Platform, Pressable } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import { useExternalBrowserFlow } from '@/hooks/useExternalBrowserFlow';

import { styles } from './AppBottomTabs/AppBottomTabs.styles';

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
  return (
    <ExternalLink href={href} style={styles.socialIconCircle} testID={testID}>
      <Image source={icon} style={styles.socialIconCircle} />
      {overlayIcon ? (
        <Image source={overlayIcon} style={styles.socialTelegramOverlay} />
      ) : null}
    </ExternalLink>
  );
};



