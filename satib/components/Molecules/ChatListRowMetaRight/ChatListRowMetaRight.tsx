import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';
import { SvgXml } from 'react-native-svg';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import type { ChatListRowMetaRightProps } from './ChatListRowMetaRight.types';

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    root: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: vs(6),
      minWidth: s(20),
      position: 'absolute',
      right: -15,
      bottom: 25,
      flexDirection: 'row',
    },
    badge: {
      minWidth: s(18),
      height: s(18),
      borderRadius: s(9),
      backgroundColor: colors.ctaSuccessBg,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: s(4),
    },
    badgeText: {
      color: colors.chatUnreadBadgeText,
      fontSize: 11,
      lineHeight: 12,
    },
  });
}

const pinFill=`<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_5911_12284)">
<path d="M14.0131 5.19669L10.8419 2.0271C10.6175 1.79496 10.3186 1.64911 9.99757 1.61509C9.67651 1.58106 9.3537 1.66102 9.08564 1.84096C8.92759 1.95336 8.79597 2.09887 8.69995 2.26737C8.60393 2.43586 8.54581 2.62327 8.52967 2.81653C8.51352 3.00979 8.53973 3.20424 8.60646 3.38633C8.67319 3.56842 8.77884 3.73377 8.91604 3.87083L9.23177 4.18603C9.31221 4.26697 9.35737 4.37645 9.35737 4.49056C9.35737 4.60468 9.31221 4.71416 9.23177 4.79509L8.11177 5.91509C8.01348 6.01295 7.89153 6.08369 7.75778 6.12042C7.62403 6.15715 7.48305 6.15862 7.34857 6.12469L6.91124 6.01269C6.4069 5.88104 5.88295 5.84148 5.36457 5.89589C5.0239 5.93132 4.70046 6.06341 4.43238 6.27659C4.1643 6.48977 3.96275 6.77515 3.8515 7.09909C3.72965 7.43394 3.70592 7.79661 3.78311 8.14447C3.8603 8.49234 4.0352 8.81094 4.28724 9.06282L5.21844 10.0271L1.75657 13.49C1.70563 13.5392 1.665 13.5981 1.63705 13.6631C1.6091 13.7282 1.59439 13.7982 1.59377 13.869C1.59315 13.9398 1.60665 14.01 1.63347 14.0756C1.66028 14.1411 1.69988 14.2007 1.74996 14.2508C1.80004 14.3008 1.85958 14.3404 1.92513 14.3673C1.99067 14.3941 2.0609 14.4076 2.13172 14.4069C2.20253 14.4063 2.27252 14.3916 2.33759 14.3637C2.40265 14.3357 2.46151 14.2951 2.5107 14.2441L5.95977 10.7951L6.62644 11.4852C7.07838 11.9647 7.70174 12.2458 8.3603 12.2671C8.57321 12.2673 8.7846 12.2313 8.98537 12.1604C9.29177 12.0547 9.56094 11.8624 9.76029 11.6068C9.95964 11.3512 10.0806 11.0433 10.1086 10.7204C10.1625 10.2068 10.1239 9.68761 9.99444 9.18762L9.88137 8.64042C9.84967 8.50696 9.85262 8.36761 9.88996 8.23561C9.9273 8.10362 9.99778 7.98337 10.0947 7.88629L11.2088 6.77376C11.2955 6.69426 11.4076 6.64814 11.5251 6.64363C11.5767 6.64352 11.6278 6.6537 11.6754 6.67357C11.723 6.69344 11.7662 6.72261 11.8024 6.75936L12.0723 7.02922C12.2955 7.26756 12.5964 7.41855 12.9209 7.4551C13.2454 7.49166 13.5723 7.41139 13.843 7.22869C14.0011 7.11634 14.1327 6.97085 14.2288 6.80238C14.3249 6.63391 14.383 6.44651 14.3992 6.25325C14.4154 6.05999 14.3893 5.86552 14.3226 5.68341C14.2559 5.5013 14.1503 5.33592 14.0131 5.19883V5.19669Z" fill="#969DA3"/>
</g>
<defs>
<clipPath id="clip0_5911_12284">
<rect width="12.8" height="12.8" fill="white" transform="translate(1.59961 1.59961)"/>
</clipPath>
</defs>
</svg>
`

export const ChatListRowMetaRight = memo(function ChatListRowMetaRight({
  unreadCount,
  isPinned,
  testID,
}: ChatListRowMetaRightProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);
  return (
    <View style={styles.root} testID={testID}>
      {unreadCount ? (
        <View style={[styles.badge,{right:10,bottom:0}]}>
          <Typography variant='caption' weight='semibold' style={styles.badgeText}>
            {unreadCount}
          </Typography>
        </View>
      ) : null}
      {isPinned ? (
        <View style={[styles.badge,{backgroundColor: 'transparent',right:15}]}>
        <SvgXml xml={pinFill} />
        </View>
      ) : null}
    </View>
  );
});
