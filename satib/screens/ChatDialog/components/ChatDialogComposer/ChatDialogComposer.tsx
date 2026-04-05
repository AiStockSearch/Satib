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
  attachmentActionsEnabled?: boolean;
  onPressAttachImage?: () => void;
  onPressAttachFile?: () => void;
  onInputFocus: () => void;
};

export const ChatDialogComposer = memo(function ChatDialogComposer({
  draftMessage,
  onChangeDraftMessage,
  onPressSend,
  attachmentActionsEnabled = false,
  onPressAttachImage,
  onPressAttachFile,
  onInputFocus,
}: ChatDialogComposerProps) {
  const theme = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createChatDialogComposerStyles(theme.colors), [theme.colors]);
  const composerBottomPad = Math.max(insets.bottom, vs(10)) + vs(8);
  const sendTint = theme.colors.chatDialogSendIconTint;
  const attachTint = theme.colors.chatDialogToolbarIcon;
  const attachDisabled = !attachmentActionsEnabled;

  return (
    <KeyboardAvoidingView
      style={styles.composerKeyboardWrap}
      behavior='padding'
      keyboardVerticalOffset={insets.bottom * 2 + vs(20)}
    >
      <View style={[styles.inputBarWrap, { paddingBottom: composerBottomPad }]}>
        <View style={styles.inputBar}>
          <Pressable
            style={styles.attachBtn}
            accessibilityRole='button'
            accessibilityState={{ disabled: attachDisabled }}
            testID='chat-attach-image'
            disabled={attachDisabled}
            onPress={() => onPressAttachImage?.()}
          >
            <SymbolView name='photo' size={18} tintColor={attachTint} />
          </Pressable>
          <Pressable
            style={styles.attachBtn}
            accessibilityRole='button'
            accessibilityState={{ disabled: attachDisabled }}
            testID='chat-attach-file'
            disabled={attachDisabled}
            onPress={() => onPressAttachFile?.()}
          >
            <SymbolView name='doc' size={18} tintColor={attachTint} />
          </Pressable>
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
