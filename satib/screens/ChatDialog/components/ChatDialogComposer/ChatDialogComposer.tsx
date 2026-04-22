import { useTheme } from '@shopify/restyle';
import { memo, useMemo } from 'react';
import { KeyboardAvoidingView, Pressable, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { AppRestyleTheme } from '@/theme';
import { vs } from '@/utils/scale';

import { SvgXml } from 'react-native-svg';
import { createChatDialogComposerStyles } from './ChatDialogComposer.styles';

export type ChatDialogComposerProps = {
  draftMessage: string;
  composerStatusHint?: string | null;
  placeholder: string;
  onChangeDraftMessage: (text: string) => void;
  onPressSend: () => void;
  onInputFocus: () => void;
  attachmentActionsEnabled?: boolean;
  onPressAttachImage?: () => void;
  onPressAttachFile?: () => void;
};

const svg = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12.8141 12.1959L5.2821 13.4519C5.19551 13.4663 5.11425 13.5033 5.04649 13.5591C4.97873 13.615 4.92686 13.6876 4.8961 13.7699L2.2991 20.7269C2.0511 21.3669 2.7201 21.9769 3.3341 21.6699L21.3341 12.6699C21.4588 12.6076 21.5636 12.5119 21.6369 12.3933C21.7102 12.2748 21.7491 12.1382 21.7491 11.9989C21.7491 11.8595 21.7102 11.7229 21.6369 11.6044C21.5636 11.4859 21.4588 11.3901 21.3341 11.3279L3.3341 2.32786C2.7201 2.02086 2.0511 2.63186 2.2991 3.27086L4.8971 10.2279C4.92772 10.3103 4.97952 10.3832 5.04729 10.4392C5.11506 10.4952 5.1964 10.5323 5.2831 10.5469L12.8151 11.8019C12.8615 11.81 12.9035 11.8342 12.9337 11.8702C12.964 11.9063 12.9806 11.9518 12.9806 11.9989C12.9806 12.0459 12.964 12.0915 12.9337 12.1275C12.9035 12.1635 12.8615 12.1877 12.8151 12.1959H12.8141Z" fill="currentColor"/>
</svg>
`
export const SendBtn = ({ onPressSend, draftMessage }: {
  draftMessage: string,
  onPressSend: () => void
}) => {
  const insets = useSafeAreaInsets()
  const theme = useTheme<AppRestyleTheme>();
  const composerBottomPad = Math.max(insets.bottom, vs(10)) + vs(8);

  const styles = useMemo(
    () => createChatDialogComposerStyles(theme.colors, composerBottomPad),
    [theme.colors, composerBottomPad]
  );
  return (
    <Pressable
      style={[
        styles.sendBtn,
        draftMessage.length < 1 && { opacity: 0.5 }
      ]}
      accessibilityRole='button'
      testID='chat-send'
      onPress={onPressSend}
      disabled={draftMessage.length < 1}
    >
      <SvgXml
        xml={svg}
        color={'#4CB1F3'}
        width={20}
        height={20}
      />
    </Pressable>
  )
}

export const ChatDialogComposer = memo(function ChatDialogComposer({
  draftMessage,
  composerStatusHint,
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

  return (
    <KeyboardAvoidingView
      style={styles.composerKeyboardWrap}
      behavior='padding'
      keyboardVerticalOffset={insets.bottom * 2 + vs(20)}
    >
      {composerStatusHint ? (
        <View style={styles.statusHint} accessibilityLiveRegion='polite'>
          <Text style={[styles.statusHintText, { color: theme.colors.chatDialogMetaTime }]}>{composerStatusHint}</Text>
        </View>
      ) : null}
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
          <SendBtn
            draftMessage={draftMessage}
            onPressSend={onPressSend}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
});
