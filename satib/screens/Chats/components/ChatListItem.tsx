import { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { ChatListRowMetaRight } from '@/components/Molecules/ChatListRowMetaRight/ChatListRowMetaRight';

import { Typography } from '@/components/Typography';
import { AppImage } from '@/components/Molecules/AppImage';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';

import type { ChatItemModel } from '../Chats.types';

type ChatListItemProps = {
  item: ChatItemModel;
  onPress?: () => void;
};

function createChatListItemStyles() {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      paddingHorizontal: s(10),
      paddingVertical: vs(10),
      gap: s(8),
      minHeight: vs(54),
      backgroundColor: colorsConstants.mainColor.background,
    },
    thumbWrap: {
      width: s(45),
      height: s(45),
      borderRadius: 8,
      overflow: 'hidden',
      backgroundColor: colorsConstants.footerLink.background,
    },
    thumb: {
      width: '100%',
      height: '100%',
    },
    center: {
      flex: 1,
      minWidth: 0,
    },
    metaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: s(8),
      position: 'absolute',
      bottom: -10,
      right: 10,
    },
    title: {
      color: colorsConstants.mainColor.text,
      flex: 1,
      fontSize: vs(14),
      lineHeight: vs(14),
    },
    time: {
      color: colorsConstants.mainColor.text,
      fontSize: vs(10),
      lineHeight: vs(10),
    },
    companionName: {
      color: colorsConstants.mainColor.text,
      fontSize: s(14),
      lineHeight: s(16),
      letterSpacing: -0.3,
      marginRight: s(34),
      marginBottom: vs(2),
    },
    product: {
      color: colorsConstants.mainColor.text,
      fontSize: s(14),
      lineHeight: s(16),
      marginRight: s(34),
    },
    preview: {
      fontSize: s(14),
      lineHeight: s(16),
      letterSpacing: -0.9,
      marginTop: vs(6),
      color: colorsConstants.footerLink.text,
    },
    avatarWrap: {
      width: s(42),
      height: s(42),
      alignItems: 'center',
      justifyContent: 'center',
    },
    timeWrap: {
      position: 'absolute',
      right: 10,
      top: 15,
    },
  });
}

export const ChatListItem = memo(function ChatListItem({ item, onPress }: ChatListItemProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createChatListItemStyles(), [theme.colors]);

  return (
    <Pressable style={styles.row} testID={`chat-item-${item.id}`} accessibilityRole='button' onPress={onPress}>
      <View style={styles.avatarWrap}>
        <View style={styles.thumbWrap}>
          <AppImage
            source={item.productThumbUri ? { uri: item.productThumbUri } : undefined}
            containerStyle={styles.thumb}
            imageStyle={styles.thumb}
            contentFit='cover'
          />
        </View>
      </View>
      <View style={styles.timeWrap}>
        <Typography  weight='regular' style={styles.time}>
          {item.timeText}
        </Typography>
      </View>
      <View style={styles.center}>
        <Typography weight='bold' style={styles.companionName} numberOfLines={1}>
          {item.title}
        </Typography>
        <Typography weight='medium' style={styles.product} numberOfLines={1}>
          {item.productText}
        </Typography>
        <Typography weight='regular' style={styles.preview} numberOfLines={2}>
          {item.previewText}
        </Typography>
      </View>
        <View style={styles.metaRow}>
          <ChatListRowMetaRight
            unreadCount={item.unreadCount}
            isPinned={item.isPinned}
            testID={`chat-item-${item.id}-meta`}
          />
        </View>
    </Pressable>
  );
});
