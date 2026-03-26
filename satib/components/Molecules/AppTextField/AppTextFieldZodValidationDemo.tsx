import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { z } from 'zod';

import { vs } from '@/utils/scale';

import { AppTextField } from './AppTextField';
import { useZodTextFieldForm } from './useZodTextFieldForm';

type Values = {
  firstName: string;
  lastName: string;
  email: string;
};

export function AppTextFieldZodValidationDemo({ testID = 'zod-demo' }: { testID?: string }) {
  const schema = useMemo(() => {
    return z.object({
      firstName: z.string().trim().min(1, 'Обязательное поле для заполнения'),
      lastName: z.string().trim().min(1, 'Обязательное поле для заполнения'),
      email: z.string().trim().email('Введите корректный email'),
    }) satisfies z.ZodType<Values>;
  }, []);

  const form = useZodTextFieldForm<Values>({
    initialValues: { firstName: '', lastName: '', email: '' },
    schema,
    errorMode: 'onBlur',
  });

  return (
    <View style={styles.wrap} testID={testID}>
      <AppTextField
        {...form.getTextFieldProps('firstName', {
          label: 'Имя',
          placeholder: 'Ваше имя',
          testID: `${testID}.firstName`,
        })}
        inputProps={{ returnKeyType: 'next', blurOnSubmit: false }}
      />

      <AppTextField
        {...form.getTextFieldProps('lastName', {
          label: 'Фамилия',
          placeholder: 'Ваша фамилия',
          testID: `${testID}.lastName`,
        })}
        inputProps={{ returnKeyType: 'next', blurOnSubmit: false }}
      />

      <AppTextField
        {...form.getTextFieldProps('email', {
          label: 'Email',
          placeholder: 'user@example.com',
          testID: `${testID}.email`,
        })}
        inputProps={{ keyboardType: 'email-address', returnKeyType: 'done' }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: vs(16),
    padding: 16,
  },
});

