import React, { memo } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useTheme } from '@shopify/restyle';
import type { AppRestyleTheme } from '@/theme';
import type { ChatStackParamList } from '@/navigation/types';
import { SearchableListModal } from '@/components/Modal/SearchableListModal';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { ChatsView } from './Chats.screen';
import { useChatsCopy } from './hooks/useChatsCopy';
import { useChatsController } from './hooks/useChatsController';
import { colors as colorsConstants } from '@/constants/Colors';
const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export const ChatsScreen = memo(function ChatsScreen() {
  const theme = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<NativeStackNavigationProp<ChatStackParamList>>();
  const copy = useChatsCopy();

  const { viewProps, filterModal, searchModal, isInitialLoading } = useChatsController({
    navigation,
    copy,
    screenBg: colorsConstants.mainColor.background,
  });

  if (isInitialLoading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size='large' color={theme.colors.foregroundRegular} />
      </View>
    );
  }

  return (
    <>
      <ChatsView {...viewProps} />
      <SearchableListModal
        visible={filterModal.visible}
        title={filterModal.title}
        closeLabel={filterModal.closeLabel}
        searchEnabled={false}
        mode='single'
        items={filterModal.items}
        selectedIds={filterModal.selectedIds}
        onClose={filterModal.onClose}
        onChangeSelection={filterModal.onChangeSelection}
      />
      <SearchableListModal
        visible={searchModal.visible}
        title={searchModal.title}
        closeLabel={searchModal.closeLabel}
        submitLabel={searchModal.submitLabel}
        searchEnabled
        searchValue={searchModal.searchValue}
        onSearchChange={searchModal.onSearchChange}
        mode='single'
        items={searchModal.items}
        selectedIds={[]}
        onClose={searchModal.onClose}
        onSubmitSelection={searchModal.onSubmitSelection}
        loading={searchModal.loading}
        errorText={searchModal.errorText}
        hasMore={false}
      />
    </>
  );
});

