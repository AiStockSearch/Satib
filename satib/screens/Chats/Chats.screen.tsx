import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/metrics';
import { AppEmptyState } from '@/components/Molecules/AppEmptyState';
import { AppTextField } from '@/components/Molecules/AppTextField';
import { colors as colorsConstants } from '@/constants/Colors';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { AppHeader } from '@/wrapper/AppHeader';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';
import { memo, useCallback, useMemo } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import type { ChatItemModel, ChatsViewProps } from './Chats.types';
import { ChatListItem } from './components/ChatListItem';
import { ChatSupportCard } from './components/ChatSupportCard';
import { emptyMessage } from './emptyMessage';
  

function createChatsHubStyles(colors: AppRestyleTheme['colors'], listFooterHeight: number, screenBg: string) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: screenBg,
    },
    filterRow: {
      flexDirection: 'row',
      width: '100%',
      height: vs(42),
      justifyContent: 'space-between',
      paddingHorizontal: s(16),
      marginTop: vs(8),
      marginBottom: vs(10),
      gap: s(8),
    },
    filterLeft: {
      flex: 1,
      minHeight: vs(42),
      borderRadius: 10,
      backgroundColor: colors.chatsHubFilterSurface,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: s(12),
    },
    filterText: {
      color: colorsConstants.footerLink.text,
    },
    searchBtn: {
      width: s(42),
      height: s(42),
      borderRadius: 10,
      backgroundColor: colorsConstants.mainColor.background,
      borderColor: colorsConstants.footerLink.background,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    content: {
      paddingHorizontal: s(16),
      paddingBottom: vs(12),
      flexGrow: 1,
    },
    sectionGap: {
      height: vs(8),
    },
    itemGap: {
      height: vs(6),
    },
    listFooter: { height: listFooterHeight },
    emptyWrap: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    emptyState: {
      marginTop: vs(8),
    },
  });
}

export const ChatsView = memo(function ChatsView({
  screenBg,
  title,
  filterLabel,
  supportTitle,
  supportSubtitle,
  emptyState,
  chats,
  onPressBack,
  onPressChat,
  onPressFilter,
  onPressSearch,
  onPressSupport,
  notificationUnreadCount,
  notificationsAccessibilityLabel,
  onPressNotifications,
}: ChatsViewProps) {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const listFooterHeight = TAB_BAR_HEIGHT + vs(20);
  const styles = useMemo(
    () => createChatsHubStyles(theme.colors, listFooterHeight, screenBg),
    [theme.colors, listFooterHeight, screenBg],
  );
  const chromeIcon = colorsConstants.mainColor.text;
  const renderItem = useCallback(
    ({ item }: { item: ChatItemModel }) => <ChatListItem item={item} onPress={() => onPressChat(item)} />,
    [onPressChat],
  );

  const ItemSeparator = useCallback(() => <View style={styles.itemGap} />, [styles.itemGap]);

  const ListHeader = useMemo(
    () => (
      <View>
        <ChatSupportCard title={supportTitle} subtitle={supportSubtitle} onPress={onPressSupport} />
        <View style={styles.sectionGap} />
      </View>
    ),
    [onPressSupport, styles.sectionGap, supportSubtitle, supportTitle]
  );

  const ListEmptyComponent = useCallback(
    () => (
      <View style={styles.emptyWrap}>
        <AppEmptyState
          testID='chats-empty-state'
          title={emptyState.title}
          subtitle={emptyState.subtitle}
          illustration={<SvgXml xml={emptyMessage} width={160} height={160} />}
          containerStyle={styles.emptyState}
        />
      </View>
    ),
    [emptyState.subtitle, emptyState.title, styles.emptyState, styles.emptyWrap]
  );

  return (
    <>
      <AppHeader
        title={title}
        canGoBack
        backgroundColor={colorsConstants.mainColor.background}
        actionGlyphTint={colorsConstants.mainColor.text}
        onPressBack={onPressBack}
        rightActions={[
          {
            key: 'chats-notifications',
            testID: 'chats-notifications-button',
            accessibilityLabel: notificationsAccessibilityLabel,
            icon: { ios: 'bell', android: 'notifications', web: 'notifications' } as const,
            onPress: onPressNotifications,
            badge: notificationUnreadCount > 0 ? 'dot' : undefined,
          },
        ]}
      />

      <View style={styles.filterRow}>
        <View style={{flex:1}}>
        <AppTextField
          mode='picker'
          testID='chats-filter'
          value={filterLabel}
          onChangeText={() => null}
          inputRowStyle={{
            flex:1,
            backgroundColor:colorsConstants.mainColor.background,
            borderColor:colorsConstants.footerLink.background,
            borderWidth: 1,
          }}
          onPress={onPressFilter}
          />
          </View>
        <Pressable accessibilityRole='button' onPress={onPressSearch} style={styles.searchBtn} testID='chats-search'>
          <SymbolView name='magnifyingglass' size={18} tintColor={chromeIcon} />
        </Pressable>
      </View>

      <FlatList
        data={chats}
        extraData={i18n.locale}
        keyExtractor={(x) => x.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps='handled'
        contentContainerStyle={styles.content}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={ListEmptyComponent}
        ItemSeparatorComponent={ItemSeparator}
        ListFooterComponent={<View style={styles.listFooter} />}
      />
    </>

  );
});
