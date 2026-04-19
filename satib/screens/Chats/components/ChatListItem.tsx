import { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { ChatListRowMetaRight } from '@/components/Molecules/ChatListRowMetaRight/ChatListRowMetaRight';

import { SymbolView } from 'expo-symbols';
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
      backgroundColor: colorsConstants.footerLink.background,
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
    avatarLetter: {
      color: colorsConstants.mainColor.text,
    },
    center: {
      flex: 1,
      minWidth: 0,
      paddingVertical:vs(6)
    },
    metaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: s(8),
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
      fontSize: s(12),
      lineHeight: s(12),
      letterSpacing: -0.3,
      marginRight: s(34),
      marginBottom: vs(2),
    },
    product: {
      color: colorsConstants.footerLink.text,
      fontSize: s(14),
      lineHeight: s(14),
      // letterSpacing: -0.8,
      marginRight: s(34),
    },
    preview: {
      marginTop: vs(6),
      fontSize: s(14),
      lineHeight: s(14),
      letterSpacing: -0.9,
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
