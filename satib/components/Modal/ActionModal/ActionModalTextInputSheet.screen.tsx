import { View } from 'react-native';

import { AppTextField } from '@/components/Molecules/AppTextField/AppTextField';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { ModalAppHeader } from '@/components/Molecules/Modal';
import { ModalWrapper } from '@/wrapper/Modal';

import { createActionModalTextInputSheetStyles } from './ActionModalTextInputSheet.styles';
import type { ActionModalTextInputSheetScreenProps } from './ActionModalTextInputSheet.types';

export function ActionModalTextInputSheetScreen({
  visible,
  title,
  closeLabel,
  label,
  placeholder,
  value,
  onChangeText,
  primaryLabel,
  secondaryLabel,
  onPrimaryPress,
  onSecondaryPress,
  testIDPrefix,
  keyboardType,
  inputStatus,
  inputErrorText,
}: ActionModalTextInputSheetScreenProps) {
  const styles = createActionModalTextInputSheetStyles()

  return (
    <ModalWrapper
      visible={visible}
      bottomSheet
      flattenBottomCorners
      onClose={onSecondaryPress}
      backgroundColor="transparent"
    >
        <ModalAppHeader
          title={title}
          closeLabel={closeLabel}
          onClose={onSecondaryPress}
          testIDPrefix={testIDPrefix}
        />
      <View style={styles.card} testID={`${testIDPrefix}-card`}>
        <AppTextField
          label={label}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          testID={testIDPrefix}
          autoFocus={visible}
          selectTextOnFocus={false}
          status={inputStatus}
          errorText={inputErrorText}
          inputProps={{ keyboardType,multiline:true }}
        />
        <View style={styles.actions}>
          <View style={styles.actionButton}>
            <CtaButton
              variant="successSolid"
              label={primaryLabel}
              onPress={onPrimaryPress}
              size="s"
              testID={`${testIDPrefix}-apply`}
            />
          </View>
          <View style={styles.actionButton}>
            <CtaButton
              label={secondaryLabel}
              onPress={onSecondaryPress}
              size="s"
              variant="dangerSubtle"
              testID={`${testIDPrefix}-cancel`}
            />
          </View>
        </View>
      </View>
    </ModalWrapper>
  );
}

