import React, { useMemo } from 'react';
import { ScrollView, View } from 'react-native';

import { AppTextField } from '@/components/Molecules/AppTextField';
import { PhoneField } from '@/components/Molecules/PhoneField';
import { getPhoneCountry } from '@/utils/phone';
import { colorsInputStyles } from '@/constants/Colors';

import type { ContactsWizardProps } from './types';
import type { ContactsWizardStyles } from './styles';

export function ContactsWizardView(props: ContactsWizardProps & { styles: ContactsWizardStyles }) {
  const {
    name,
    email,
    phoneCountryId,
    phoneDigits,
    onChangeName,
    onChangeEmail,
    copy,
    testIDPrefix = 'listing-wizard-step6',
    styles,
  } = props;

  const country = useMemo(() => getPhoneCountry(phoneCountryId as any), [phoneCountryId]);

  return (
    <ScrollView
      contentContainerStyle={styles.root}
      testID={`${testIDPrefix}-root`}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
    >
      {/* Alias testID для консистентных e2e/smoke тестов (step-<index>-root). */}
      <View testID="listing-wizard-step-6-root" />

      <View style={styles.fields}>
        <AppTextField
          testID={`${testIDPrefix}.name`}
          inputTestID={`${testIDPrefix}.name.input`}
          label={copy.nameLabel}
          value={name}
          inputStyle={colorsInputStyles.input}
          placeholder={copy.namePlaceholder}
          onChangeText={onChangeName}
          inputProps={{ autoCapitalize: 'words', returnKeyType: 'next' }}
        />

        <AppTextField
          testID={`${testIDPrefix}.email`}
          inputTestID={`${testIDPrefix}.email.input`}
          label={copy.emailLabel}
          value={email}
          inputStyle={colorsInputStyles.input}
          placeholder={copy.emailPlaceholder}
          onChangeText={onChangeEmail}
          inputProps={{ autoCapitalize: 'none', keyboardType: 'email-address', returnKeyType: 'next' }}
        />

        <PhoneField
          label={copy.phoneLabel}
          country={country}
          digits={phoneDigits}
          inputStyle={colorsInputStyles.input}
          onChangeDigits={() => undefined}
          editable={false}
          testIDPrefix={`${testIDPrefix}.phone`}
        />
      </View>
    </ScrollView>
  );
}

