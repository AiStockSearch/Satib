import React, { memo, useMemo } from 'react';
import { KeyboardAvoidingView, Pressable, TextInput, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';

import type { AppRestyleTheme } from '@/theme';
import { vs } from '@/utils/scale';

import { createChatDialogComposerStyles } from './ChatDialogComposer.styles';

export type ChatDialogComposerProps = {
  draftMessage: string;
  onChangeDraftMessage: (text: string) => void;
  onPressSend: () => void;
  onInputFocus: () => void;
  attachmentActionsEnabled?: boolean;
  onPressAttachImage?: () => void;
  onPressAttachFile?: () => void;
};

export const ChatDialogComposer = memo(function ChatDialogComposer({
  draftMessage,
  onChangeDraftMessage,
  onPressSend,
  onInputFocus,
  // attachmentActionsEnabled = false,
  // onPressAttachImage,
  // onPressAttachFile,
}: ChatDialogComposerProps) {
  const theme = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createChatDialogComposerStyles(theme.colors), [theme.colors]);
  const composerBottomPad = Math.max(insets.bottom, vs(10)) + vs(8);
  const sendTint = theme.colors.chatDialogSendIconTint;

  return (
    <KeyboardAvoidingView
      style={styles.composerKeyboardWrap}
      behavior='padding'
      keyboardVerticalOffset={insets.bottom * 2 + vs(20)}
    >
      <View style={[styles.inputBarWrap, { paddingBottom: composerBottomPad }]}>
        <View style={styles.inputBar}>
          {/* <Pressable
            accessibilityRole='button'
            accessibilityState={{ disabled: !attachmentActionsEnabled }}
            disabled={!attachmentActionsEnabled}
            style={styles.attachBtn}
            testID='chat-attach-image'
            onPress={() => {
              if (attachmentActionsEnabled) onPressAttachImage?.();
            }}
          >
            <SymbolView name='photo' size={18} tintColor={sendTint} />
          </Pressable>
          <Pressable
            accessibilityRole='button'
            accessibilityState={{ disabled: !attachmentActionsEnabled }}
            disabled={!attachmentActionsEnabled}
            style={styles.attachBtn}
            testID='chat-attach-file'
            onPress={() => {
              if (attachmentActionsEnabled) onPressAttachFile?.();
            }}
          >
            <SymbolView name='doc' size={18} tintColor={sendTint} />
          </Pressable> */}
          <TextInput
            testID='chat-input'
            value={draftMessage}
            onChangeText={onChangeDraftMessage}
            placeholder='Написать сообщение...'
            placeholderTextColor={theme.colors.chatDialogInputPlaceholder}
            style={styles.input}
            multiline
            onFocus={onInputFocus}
            textAlignVertical='top'
            returnKeyType='default'
            blurOnSubmit={false}
          />
          <Pressable style={styles.sendBtn} accessibilityRole='button' testID='chat-send' onPress={onPressSend}>
            <SymbolView name='paperplane.fill' size={18} tintColor={sendTint} />
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
});
