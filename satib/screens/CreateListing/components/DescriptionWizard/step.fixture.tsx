/* eslint-disable lingui/no-unlocalized-strings */
import { useTheme } from '@shopify/restyle';
import React, { useMemo, useState } from 'react';

import type { AppRestyleTheme } from '@/theme';

import { DescriptionWizardView } from './screen';
import { createDescriptionWizardStyles } from './styles';

const copy = {
  placeholder: 'Опишите товар…',
  minLengthHint: 'Минимум 20 символов',
  countText: (n: number) => `${n}/2000`,
};

export default {
  Empty: () => {
    const theme = useTheme<AppRestyleTheme>();
    const styles = useMemo(() => createDescriptionWizardStyles(theme.colors), [theme.colors]);
    const [value, setValue] = useState('');

    return (
      <DescriptionWizardView
        description={value}
        minLen={20}
        copy={copy}
        styles={styles}
        placeholderTextColor={theme.colors.foregroundSubdued}
        onChangeText={setValue}
      />
    );
  },

  Short: () => {
    const theme = useTheme<AppRestyleTheme>();
    const styles = useMemo(() => createDescriptionWizardStyles(theme.colors), [theme.colors]);
    const [value, setValue] = useState('Почти новый.');

    return (
      <DescriptionWizardView
        description={value}
        minLen={20}
        copy={copy}
        styles={styles}
        placeholderTextColor={theme.colors.foregroundSubdued}
        onChangeText={setValue}
      />
    );
  },

  Long: () => {
    const theme = useTheme<AppRestyleTheme>();
    const styles = useMemo(() => createDescriptionWizardStyles(theme.colors), [theme.colors]);
    const [value, setValue] = useState(
      'Куплено месяц назад, без дефектов. В комплекте коробка и чек. Причина продажи — не подошёл размер.',
    );

    return (
      <DescriptionWizardView
        description={value}
        minLen={20}
        copy={copy}
        styles={styles}
        placeholderTextColor={theme.colors.foregroundSubdued}
        onChangeText={setValue}
      />
    );
  },

  VeryLong: () => {
    const theme = useTheme<AppRestyleTheme>();
    const styles = useMemo(() => createDescriptionWizardStyles(theme.colors), [theme.colors]);
    const [value, setValue] = useState(
      Array.from({ length: 12 })
        .map(() => 'Подробное описание товара. ')
        .join('')
        .trim(),
    );

    return (
      <DescriptionWizardView
        description={value}
        minLen={20}
        copy={copy}
        styles={styles}
        placeholderTextColor={theme.colors.foregroundSubdued}
        onChangeText={setValue}
      />
    );
  },

  WhitespaceOnly: () => {
    const theme = useTheme<AppRestyleTheme>();
    const styles = useMemo(() => createDescriptionWizardStyles(theme.colors), [theme.colors]);
    const [value, setValue] = useState('           ');

    return (
      <DescriptionWizardView
        description={value}
        minLen={20}
        copy={copy}
        styles={styles}
        placeholderTextColor={theme.colors.foregroundSubdued}
        onChangeText={setValue}
      />
    );
  },
};
