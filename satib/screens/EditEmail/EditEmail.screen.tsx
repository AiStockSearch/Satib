import { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppTextField } from '@/components/Molecules/AppTextField';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { colors as colorsConstants } from '@/constants/Colors';
import { s, vs } from '@/utils/scale';
import { AppHeader } from '@/wrapper/AppHeader';
import type { EditEmailViewProps } from './EditEmail.types';
  
export const EditEmailView = memo(function EditEmailView({
  title,
  onPressBack,
  emailLabel,
  emailValue,
  emailPlaceholder,
  onChangeEmail,
  emailEditable,
  emailStatus,
  emailErrorText,
  saveLabel,
  onPressSave,
  saveDisabled,
  saveLoading,
}: EditEmailViewProps) {
  const themedStyles = useMemo(
    () =>
      StyleSheet.create({
        screen: {
          backgroundColor: colorsConstants.mainColor.background,
        },
      }),
    [colorsConstants.mainColor.background],
  );

  return (
    <View style={[styles.screen, themedStyles.screen]}>
      <AppHeader
        backgroundColor={colorsConstants.mainColor.background}
        actionGlyphTint={colorsConstants.mainColor.text}
        title={title} canGoBack onPressBack={onPressBack} />

      <View style={styles.content} testID='edit-email-form'>
        <AppTextField
          testID="edit-email"
          label={emailLabel}
          value={emailValue}
          onChangeText={onChangeEmail}
          placeholder={emailPlaceholder}
          editable={emailEditable}
          status={emailStatus}
          errorText={emailErrorText}
          inputProps={{
            autoCorrect: false,
            autoCapitalize: 'none',
            keyboardType: 'email-address',
          }}
        />

        <CtaButton
          testID='edit-email-save'
          label={saveLabel}
          onPress={onPressSave}
          variant='primarySolid'
          size='m'
          disabled={saveDisabled}
          loading={saveLoading}
        />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingHorizontal: s(16),
    paddingTop: vs(16),
    gap: vs(12),
  },
});

