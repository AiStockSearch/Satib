/* eslint-disable lingui/no-unlocalized-strings */
import React, { useState } from 'react';
import { View } from 'react-native';

import { ChatDialogComposer } from './ChatDialogComposer';

function ComposerEmpty() {
  const [draft, setDraft] = useState('');
  return (
    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
      <ChatDialogComposer
        draftMessage={draft}
        placeholder='Написать сообщение...'
        onChangeDraftMessage={setDraft}
        onPressSend={() => undefined}
        onInputFocus={() => undefined}
      />
    </View>
  );
}

function ComposerWithText() {
  const [draft, setDraft] = useState('Текст сообщения');
  return (
    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
      <ChatDialogComposer
        draftMessage={draft}
        placeholder='Написать сообщение...'
        onChangeDraftMessage={setDraft}
        onPressSend={() => undefined}
        attachmentActionsEnabled
        onPressAttachImage={() => undefined}
        onPressAttachFile={() => undefined}
        onInputFocus={() => undefined}
      />
    </View>
  );
}

export default {
  Empty: () => <ComposerEmpty />,
  WithDraftAttachmentsOn: () => <ComposerWithText />,
};
