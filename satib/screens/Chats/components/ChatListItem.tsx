import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { ChatListRowMetaRight } from '@/components/Molecules/ChatListRowMetaRight/ChatListRowMetaRight';

import { SymbolView } from 'expo-symbols';
import { Typography } from '@/components/Typography';
import { AppImage } from '@/components/Molecules/AppImage';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import type { ChatItemModel } from '../Chats.types';

type ChatListItemProps = {
  item: ChatItemModel;
  onPress?: () => void;
};

function createChatListItemStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      paddingHorizontal: s(8),
      paddingVertical: vs(4),
      gap: s(8),
      flex: 1,
      minHeight: vs(54),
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
    avatarBgDefault: {
      backgroundColor: colors.chatAvatarSupportBg,
    },
    avatarBgPerson: {
      backgroundColor: colors.chatAvatarPersonBg,
    },
    avatarBgFemale: {
      backgroundColor: colors.chatAvatarFemaleBg,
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
    metaRow: {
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
      color: colors.figmaTextPrimary,
      fontSize: s(10),
      lineHeight: vs(10),
    },
    companionName: {
      color: colors.chatListTitle,
      fontSize: s(12),
      lineHeight: vs(12),
      letterSpacing: -0.3,
      marginRight: s(34),
      marginBottom: vs(2),
    },
    product: {
      color: colors.figmaTextSecondary,
      fontSize: s(12),
      lineHeight: vs(12),
      letterSpacing: -0.3,
      marginRight: s(34),
      textTransform: 'uppercase',
    },
    preview: {
      marginTop: vs(6),
      fontSize: s(12),
      lineHeight: vs(12),
      letterSpacing: -0.5,
      color: colors.modalSearchPlaceholder,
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
      bottom: 10,
    },
  });
}

export const ChatListItem = memo(function ChatListItem({ item, onPress }: ChatListItemProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createChatListItemStyles(theme.colors), [theme.colors]);

  const avatarBgStyle =
    item.avatarVariant === 'person'
      ? styles.avatarBgPerson
      : item.avatarVariant === 'female'
        ? styles.avatarBgFemale
        : styles.avatarBgDefault;

  const personGlyphTint = theme.colors.chatAvatarGlyphMuted;
  const femaleGlyphTint = theme.colors.chatAvatarGlyphAccent;

  return (
    <Pressable style={styles.row} testID={`chat-item-${item.id}`} accessibilityRole='button' onPress={onPress}>
      <View style={styles.avatarWrap}>
        {item.productThumbUri ? (
          <View style={styles.thumbWrap}>
            <AppImage
              source={{ uri: item.productThumbUri }}
              containerStyle={styles.thumb}
              imageStyle={styles.thumb}
              contentFit='cover'
            />
          </View>
        ) : (
          <View style={[styles.avatar, avatarBgStyle]}>
            {item.avatarVariant === 'person' ? (
              <SymbolView
                name={{ ios: 'person.crop.circle', android: 'person', web: 'person' }}
                size={18}
                tintColor={personGlyphTint}
              />
            ) : item.avatarVariant === 'female' ? (
              <SymbolView
                name={{ ios: 'person.crop.circle.fill', android: 'person', web: 'person' }}
                size={18}
                tintColor={femaleGlyphTint}
              />
            ) : item.avatarLetter ? (
              <Typography variant='caption' weight='semibold' style={styles.avatarLetter}>
                {item.avatarLetter}
              </Typography>
            ) : (
              <SymbolView name={{ ios: 'person', android: 'person', web: 'person' }} size={18} tintColor={personGlyphTint} />
            )}
          </View>
        )}
      </View>
      <View style={styles.timeWrap}>
        <Typography variant='caption' weight='regular' style={styles.time}>
          {item.timeText}
        </Typography>
      </View>
      <View style={styles.center}>
        <View style={styles.metaRow}>
          <ChatListRowMetaRight
            unreadCount={item.unreadCount}
            isPinned={item.isPinned}
            testID={`chat-item-${item.id}-meta`}
          />
        </View>
        <Typography weight='regular' style={styles.companionName} numberOfLines={1}>
          {item.title}
        </Typography>
        <Typography weight='bold' style={styles.product} numberOfLines={1}>
          {item.productText}
        </Typography>
        <Typography weight='regular' style={styles.preview} numberOfLines={2}>
          {item.previewText}
        </Typography>
      </View>
    </Pressable>
  );
});
