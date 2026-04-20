import { useMemo } from 'react';
import { ScrollView, TextInput, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { colorsInputStyles } from '@/constants/Colors';
import type { DescriptionWizardViewProps } from './types';

export function DescriptionWizardView(props: DescriptionWizardViewProps) {
  const { description, minLen, copy, styles, placeholderTextColor, onChangeText } = props;

  const trimmedLen = useMemo(() => description.trim().length, [description]);
  const showMinHint = trimmedLen > 0 && trimmedLen < minLen;
  const countText = useMemo(() => copy.countText(description.length), [copy, description.length]);

  return (
    <ScrollView contentContainerStyle={styles.root} testID="listing-wizard-step4-root">
      {/* Alias testID для консистентных e2e/smoke тестов (step-<index>-root). */}
      <View testID="listing-wizard-step-4-root" />
      <View style={colorsInputStyles.fieldWrap} testID="listing-wizard-step4-field">
        <TextInput
          value={description}
          onChangeText={onChangeText}
          placeholder={copy.placeholder}
          placeholderTextColor={placeholderTextColor}
          multiline
          style={colorsInputStyles.input}
          testID="listing-wizard-step4-input"
          accessibilityLabel={copy.placeholder}
        />
      </View>

      <View style={styles.helperRow} testID="listing-wizard-step4-helper-row">
        <Typography style={styles.helperText} testID="listing-wizard-step4-min-hint">
          {showMinHint ? copy.minLengthHint : ' '}
        </Typography>
        <Typography style={styles.counterText} testID="listing-wizard-step4-count">
          {countText}
        </Typography>
      </View>
    </ScrollView>
  );
}

