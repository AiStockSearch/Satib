import React, { memo } from 'react';
import { t } from '@lingui/macro';
import { ActionModal } from '@/components/Modal/ActionModal';
import { SearchableListModal } from '@/components/Modal/SearchableListModal';
import { StatusModal } from '@/components/Modal/StatusModal';

import { ChatDialogView } from './ChatDialog.screen';
import { useChatDialogController } from './hooks/useChatDialogController';

export const ChatDialogScreen = memo(function ChatDialogScreen() {
  const {
    i18n,
    menuVisible,
    hideMenu,
    chatMenuItems,
    onMenuSelect,
    searchVisible,
    hideSearch,
    searchModalItems,
    messagesSearch,
    setMessagesSearch,
    onSearchSubmitSelection,
    blockConfirmVisible,
    hideBlockConfirm,
    blockedVisible,
    hideBlockedSuccess,
    sendErrorVisible,
    sendErrorTitle,
    sendErrorPrimaryLabel,
    sendErrorSecondaryLabel,
    sendErrorDescription,
    hideSendError,
    onSendErrorSecondaryPress,
    deleteChatVisible,
    hideDeleteChat,
    blockMutationPending,
    onBlockConfirmPrimaryPress,
    onBlockedSecondaryPress,
    archiveChatMutationPending,
    onDeleteConfirmPrimaryPress,
    viewProps,
  } = useChatDialogController();

  return (
    <>
      <ChatDialogView {...viewProps} />
      <SearchableListModal
        visible={menuVisible}
        title={i18n._(t`Действия с чатом`)}
        closeLabel={i18n._(t`Закрыть`)}
        mode='single'
        searchEnabled={false}
        items={chatMenuItems}
        onClose={hideMenu}
        onChangeSelection={onMenuSelect}
      />
      <SearchableListModal
        visible={searchVisible}
        title={i18n._(t`Поиск по сообщениям`)}
        closeLabel={i18n._(t`Закрыть`)}
        submitLabel={i18n._(t`Применить`)}
        mode='single'
        searchEnabled
        items={searchModalItems}
        selectedIds={[]}
        searchValue={messagesSearch}
        onSearchChange={setMessagesSearch}
        onClose={hideSearch}
        optionTestIDPrefix='chat-dialog-msg-search'
        onSubmitSelection={onSearchSubmitSelection}
      />
      <ActionModal
        visible={blockConfirmVisible}
        title={i18n._(t`Заблокировать пользователя?`)}
        description={i18n._(
          t`После блокировки вы больше не сможете получать сообщения от этого пользователя`
        )}
        primaryLabel={i18n._(t`Заблокировать`)}
        secondaryLabel={i18n._(t`Отмена`)}
        primaryLoading={blockMutationPending}
        onPrimaryPress={onBlockConfirmPrimaryPress}
        onSecondaryPress={hideBlockConfirm}
        testIDPrefix='chat-block-user-modal'
      />
      <StatusModal
        visible={blockedVisible}
        title={i18n._(t`Пользователь заблокирован`)}
        description={i18n._(t`Вы всегда можете разблокировать его в настройках чата`)}
        buttonLabel={i18n._(t`Готово`)}
        secondaryButtonLabel={i18n._(t`В архив`)}
        onSecondaryPress={onBlockedSecondaryPress}
        onClose={hideBlockedSuccess}
        testIDPrefix='chat-block-user-success-modal'
      />
      <StatusModal
        visible={sendErrorVisible}
        title={sendErrorTitle}
        description={sendErrorDescription}
        buttonLabel={sendErrorPrimaryLabel}
        secondaryButtonLabel={sendErrorSecondaryLabel}
        onSecondaryPress={onSendErrorSecondaryPress}
        onClose={hideSendError}
        iconType='error'
        testIDPrefix='chat-send-error-modal'
      />
      <ActionModal
        visible={deleteChatVisible}
        title={i18n._(t`Удалить чат?`)}
        description={i18n._(t`Чат будет скрыт (архив). Восстановление — через список чатов, если поддерживает сервер.`)}
        primaryLabel={i18n._(t`Удалить`)}
        secondaryLabel={i18n._(t`Отмена`)}
        primaryLoading={archiveChatMutationPending}
        onPrimaryPress={onDeleteConfirmPrimaryPress}
        onSecondaryPress={hideDeleteChat}
        testIDPrefix='chat-delete-modal'
      />
    </>
  );
});

