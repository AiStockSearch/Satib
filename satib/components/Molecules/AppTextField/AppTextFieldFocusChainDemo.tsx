import React, { useCallback, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { vs } from '@/utils/scale';

import { AppTextField } from './AppTextField';
import { useTextFieldFocusChain } from './useTextFieldFocusChain';

type FieldId = 'firstName' | 'lastName' | 'middleName';

export function AppTextFieldFocusChainDemo({
  testID = 'focus-chain',
  autoFocusFirst = false,
  onSubmit,
}: {
  testID?: string;
  autoFocusFirst?: boolean;
  onSubmit?: () => void;
}) {
  const [values, setValues] = useState<Record<FieldId, string>>({
    firstName: '',
    lastName: '',
    middleName: '',
  });

  const chain = useTextFieldFocusChain<FieldId>(['firstName', 'lastName', 'middleName'] as const);

  const setField = useCallback((id: FieldId, text: string) => {
    setValues((prev) => ({ ...prev, [id]: text }));
  }, []);

  const handlers = useMemo(() => {
    return {
      firstName: {
        onChangeText: (t: string) => setField('firstName', t),
        onSubmitEditing: () => chain.focusNext('firstName'),
      },
      lastName: {
        onChangeText: (t: string) => setField('lastName', t),
        onSubmitEditing: () => chain.focusNext('lastName'),
      },
      middleName: {
        onChangeText: (t: string) => setField('middleName', t),
        onSubmitEditing: () => onSubmit?.(),
      },
    } as const;
  }, [chain, onSubmit, setField]);

  return (
    <View style={styles.wrap} testID={testID}>
      <AppTextField
        ref={chain.setRef('firstName')}
        label='Имя'
        value={values.firstName}
        onChangeText={handlers.firstName.onChangeText}
        autoFocus={autoFocusFirst}
        onSubmitEditing={handlers.firstName.onSubmitEditing}
        inputProps={{ returnKeyType: chain.getNextReturnKeyType('firstName'), blurOnSubmit: false }}
        testID={`${testID}.first`}
      />

      <AppTextField
        ref={chain.setRef('lastName')}
        label='Фамилия'
        value={values.lastName}
        onChangeText={handlers.lastName.onChangeText}
        onSubmitEditing={handlers.lastName.onSubmitEditing}
        inputProps={{ returnKeyType: chain.getNextReturnKeyType('lastName'), blurOnSubmit: false }}
        testID={`${testID}.last`}
      />

      <AppTextField
        ref={chain.setRef('middleName')}
        label='Отчество'
        value={values.middleName}
        onChangeText={handlers.middleName.onChangeText}
        onSubmitEditing={handlers.middleName.onSubmitEditing}
        inputProps={{ returnKeyType: chain.getNextReturnKeyType('middleName') }}
        testID={`${testID}.middle`}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: vs(16),
  },
});

