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
  placeholder: string;
  onChangeDraftMessage: (text: string) => void;
  onPressSend: () => void;
  onInputFocus: () => void;
  attachmentActionsEnabled?: boolean;
  onPressAttachImage?: () => void;
  onPressAttachFile?: () => void;
};

export const ChatDialogComposer = memo(function ChatDialogComposer({
  draftMessage,
  placeholder,
  onChangeDraftMessage,
  onPressSend,
  onInputFocus,
}: ChatDialogComposerProps) {
  const theme = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const composerBottomPad = Math.max(insets.bottom, vs(10)) + vs(8);
  const styles = useMemo(
    () => createChatDialogComposerStyles(theme.colors, composerBottomPad),
    [theme.colors, composerBottomPad]
  );
  const sendTint = theme.colors.chatDialogSendIconTint;

  return (
    <KeyboardAvoidingView
      style={styles.composerKeyboardWrap}
      behavior='padding'
      keyboardVerticalOffset={insets.bottom * 2 + vs(20)}
    >
      <View style={styles.inputBarWrap}>
        <View style={styles.inputBar}>
          <TextInput
            testID='chat-input'
            value={draftMessage}
            onChangeText={onChangeDraftMessage}
            placeholder={placeholder}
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
