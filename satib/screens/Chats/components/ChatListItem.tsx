import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { AppImage } from '@/components/Molecules/AppImage';

import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import type { ChatItemModel } from '../Chats.types';

const PRODUCT_THUMB = require('@/assets/images/downloadImage.png');

type ChatListItemProps = {
  item: ChatItemModel;
  onPress?: () => void;
};

function createChatListItemStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: s(8),
      paddingVertical: vs(8),
      gap: s(8),
      backgroundColor: colors.chatListRowBg,
      borderRadius: 10,
    },
    avatar: {
      width: s(34),
      height: s(34),
      borderRadius: s(17),
      alignItems: 'center',
      justifyContent: 'center',
    },
    thumbWrap: {
      width: s(38),
      height: s(38),
      borderRadius: 8,
      overflow: 'hidden',
      backgroundColor: colors.chatThumbPlaceholderBg,
    },
    thumb: {
      width: '100%',
      height: '100%',
    },
    avatarLetter: {
      color: colors.chatAvatarLetterOnBrand,
    },
    center: {
      flex: 1,
      minWidth: 0,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: s(8),
    },
    title: {
      color: colors.chatListTitle,
      flex: 1,
    },
    time: {
      color: colors.chatListTime,
    },
    product: {
      marginTop: vs(2),
      color: colors.chatListProduct,
    },
    preview: {
      marginTop: vs(1),
      color: colors.chatListPreview,
    },
    right: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: vs(6),
      minWidth: s(20),
    },
    badge: {
      minWidth: s(18),
      height: s(18),
      borderRadius: s(9),
      backgroundColor: colors.chatUnreadBadgeBg,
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

export const ChatListItem = memo(function ChatListItem({ item, onPress }: ChatListItemProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createChatListItemStyles(theme.colors), [theme.colors]);

  const avatarBg =
    item.avatarVariant === 'person'
      ? theme.colors.chatAvatarPersonBg
      : item.avatarVariant === 'female'
        ? theme.colors.chatAvatarFemaleBg
        : theme.colors.chatAvatarSupportBg;

  const personGlyphTint = theme.colors.chatAvatarGlyphMuted;
  const femaleGlyphTint = theme.colors.chatAvatarGlyphAccent;

  return (
    <Pressable style={styles.row} testID={`chat-item-${item.id}`} accessibilityRole='button' onPress={onPress}>
      <View style={[styles.avatar, { backgroundColor: avatarBg }]}>
        {item.avatarVariant === 'person' ? (
          <SymbolView name={'person.crop.circle' as any} size={18} tintColor={personGlyphTint} />
        ) : item.avatarVariant === 'female' ? (
          <SymbolView name={'person.crop.circle.fill' as any} size={18} tintColor={femaleGlyphTint} />
        ) : item.avatarLetter ? (
          <Typography variant='caption' weight='semibold' style={styles.avatarLetter}>
            {item.avatarLetter}
          </Typography>
        ) : (
          <SymbolView name={'person' as any} size={18} tintColor={personGlyphTint} />
        )}
      </View>

      {item.hasProductThumb !== false ? (
        <View style={styles.thumbWrap}>
          <AppImage source={PRODUCT_THUMB} containerStyle={styles.thumb} imageStyle={styles.thumb} contentFit='cover' />
        </View>
      ) : null}

      <View style={styles.center}>
        <View style={styles.titleRow}>
          <Typography variant='caption' weight='semibold' style={styles.title} numberOfLines={1}>
            {item.title}
          </Typography>
          <Typography variant='caption' weight='regular' style={styles.time}>
            {item.timeText}
          </Typography>
        </View>

        <Typography variant='caption' weight='medium' style={styles.product} numberOfLines={1}>
          {item.productText}
        </Typography>
        <Typography variant='caption' weight='regular' style={styles.preview} numberOfLines={1}>
          {item.previewText}
        </Typography>
      </View>

      <View style={styles.right}>
        {item.isRead ? (
          <SymbolView name={'checkmark.circle.fill' as any} size={14} tintColor={theme.colors.chatReadReceiptTint} />
        ) : null}
        {item.unreadCount ? (
          <View style={styles.badge}>
            <Typography variant='caption' weight='semibold' style={styles.badgeText}>
              {item.unreadCount}
            </Typography>
          </View>
        ) : null}
        {item.isPinned ? (
          <SymbolView name={'pin.fill' as any} size={14} tintColor={theme.colors.chatPinTint} />
        ) : null}
      </View>
    </Pressable>
  );
});
