import React, { memo, useCallback, useMemo } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';

import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';
import { ActionModal } from '@/components/Modal/ActionModal';
import { SearchableListModal } from '@/components/Modal/SearchableListModal';
import { StatusModal } from '@/components/Modal/StatusModal';
import type { AppStackParamList } from '@/navigation/types';
import { useModalVisible } from '@/wrapper/Modal/action.modal';

import { ChatDialogView } from './ChatDialog.screen';
import type { ChatDialogMessageModel, ChatDialogViewProps } from './ChatDialog.types';

type AppNavigation = NativeStackNavigationProp<AppStackParamList>;
type ChatDialogRoute = RouteProp<AppStackParamList, 'ChatDialog'>;

const messagesMock: ChatDialogMessageModel[] = [
  {
    id: '1',
    text: 'Здравствуйте! А какая модель колонки?',
    timeText: '18:12',
    isMine: false,
  },
  {
    id: '2',
    text: 'Добрый день!',
    timeText: '18:16',
    isMine: true,
  },
  {
    id: '3',
    text: 'JBL PartyBox 310, обладают мощным звуком и хорошей функциональностью.',
    timeText: '18:16',
    isMine: true,
  },
];

export const ChatDialogScreen = memo(function ChatDialogScreen() {
  const navigation = useNavigation<AppNavigation>();
  const route = useRoute<ChatDialogRoute>();
  const theme = useTheme<AppRestyleTheme>();
  const { visible: menuVisible, show: showMenu, hide: hideMenu } = useModalVisible();
  const { visible: blockConfirmVisible, show: showBlockConfirm, hide: hideBlockConfirm } = useModalVisible();
  const { visible: blockedVisible, show: showBlockedSuccess, hide: hideBlockedSuccess } = useModalVisible();
  const { visible: deleteChatVisible, show: showDeleteChat, hide: hideDeleteChat } = useModalVisible();

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate('Chats');
  }, [navigation]);

  const onPressMenu = useCallback(() => {
    showMenu();
  }, [showMenu]);

  const onMenuSelect = useCallback((selectedIds: string[]) => {
    const selected = selectedIds[0];
    hideMenu();
    if (selected === 'block-user') {
      showBlockConfirm();
      return;
    }
    if (selected === 'delete-chat') {
      showDeleteChat();
    }
  }, [hideMenu, showBlockConfirm, showDeleteChat]);

  const viewProps = useMemo<ChatDialogViewProps>(
    () => ({
      screenBg: theme.colors.chatDialogScreenCanvas,
      title: route.params?.title ?? 'Чат',
      messages: messagesMock,
      onPressBack,
      onPressMenu,
    }),
    [onPressBack, onPressMenu, route.params?.title, theme.colors.chatDialogScreenCanvas]
  );

  return (
    <>
      <ChatDialogView {...viewProps} />
      <SearchableListModal
        visible={menuVisible}
        title='Действия с чатом'
        closeLabel='Закрыть'
        mode='single'
        searchEnabled={false}
        items={[
          { id: 'block-user', label: 'Заблокировать пользователя' },
          { id: 'delete-chat', label: 'Удалить чат' },
        ]}
        onClose={hideMenu}
        onChangeSelection={onMenuSelect}
      />
      <ActionModal
        visible={blockConfirmVisible}
        title='Заблокировать пользователя?'
        description='После блокировки вы больше не сможете получать сообщения от этого пользователя'
        primaryLabel='Заблокировать'
        secondaryLabel='Отмена'
        onPrimaryPress={() => {
          hideBlockConfirm();
          showBlockedSuccess();
        }}
        onSecondaryPress={hideBlockConfirm}
        testIDPrefix='chat-block-user-modal'
      />
      <StatusModal
        visible={blockedVisible}
        title='Пользователь заблокирован'
        description='Вы всегда можете разблокировать его в настройках чата'
        buttonLabel='Готово'
        onClose={hideBlockedSuccess}
        testIDPrefix='chat-block-user-success-modal'
      />
      <ActionModal
        visible={deleteChatVisible}
        title='Удалить чат?'
        description='После удаления вы не сможете восстановить переписку'
        primaryLabel='Удалить'
        secondaryLabel='Отмена'
        onPrimaryPress={() => {
          hideDeleteChat();
          onPressBack();
        }}
        onSecondaryPress={hideDeleteChat}
        testIDPrefix='chat-delete-modal'
      />
    </>
  );
});

