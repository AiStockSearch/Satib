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
    const styles = useMemo(
      () =>
        createDescriptionWizardStyles({
          backgroundCanvas: theme.colors.backgroundSurface,
          figmaTextTertiary: theme.colors.figmaTextTertiary,
          figmaTextSecondary: theme.colors.figmaTextSecondary,
        }),
      [theme.colors.backgroundSurface, theme.colors.figmaTextSecondary, theme.colors.figmaTextTertiary],
    );
    const [value, setValue] = useState('');

    return (
      <DescriptionWizardView
        description={value}
        minLen={20}
        copy={copy}
        styles={styles}
        placeholderTextColor={theme.colors.figmaTextTertiary}
        onChangeText={setValue}
      />
    );
  },

  Short: () => {
    const theme = useTheme<AppRestyleTheme>();
    const styles = useMemo(
      () =>
        createDescriptionWizardStyles({
          backgroundCanvas: theme.colors.backgroundSurface,
          figmaTextTertiary: theme.colors.figmaTextTertiary,
          figmaTextSecondary: theme.colors.figmaTextSecondary,
        }),
      [theme.colors.backgroundSurface, theme.colors.figmaTextSecondary, theme.colors.figmaTextTertiary],
    );
    const [value, setValue] = useState('Почти новый.');

    return (
      <DescriptionWizardView
        description={value}
        minLen={20}
        copy={copy}
        styles={styles}
        placeholderTextColor={theme.colors.figmaTextTertiary}
        onChangeText={setValue}
      />
    );
  },

  Long: () => {
    const theme = useTheme<AppRestyleTheme>();
    const styles = useMemo(
      () =>
        createDescriptionWizardStyles({
          backgroundCanvas: theme.colors.backgroundSurface,
          figmaTextTertiary: theme.colors.figmaTextTertiary,
          figmaTextSecondary: theme.colors.figmaTextSecondary,
        }),
      [theme.colors.backgroundSurface, theme.colors.figmaTextSecondary, theme.colors.figmaTextTertiary],
    );
    const [value, setValue] = useState(
      'Куплено месяц назад, без дефектов. В комплекте коробка и чек. Причина продажи — не подошёл размер.',
    );

    return (
      <DescriptionWizardView
        description={value}
        minLen={20}
        copy={copy}
        styles={styles}
        placeholderTextColor={theme.colors.figmaTextTertiary}
        onChangeText={setValue}
      />
    );
  },

  VeryLong: () => {
    const theme = useTheme<AppRestyleTheme>();
    const styles = useMemo(
      () =>
        createDescriptionWizardStyles({
          backgroundCanvas: theme.colors.backgroundSurface,
          figmaTextTertiary: theme.colors.figmaTextTertiary,
          figmaTextSecondary: theme.colors.figmaTextSecondary,
        }),
      [theme.colors.backgroundSurface, theme.colors.figmaTextSecondary, theme.colors.figmaTextTertiary],
    );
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
        placeholderTextColor={theme.colors.figmaTextTertiary}
        onChangeText={setValue}
      />
    );
  },

  WhitespaceOnly: () => {
    const theme = useTheme<AppRestyleTheme>();
    const styles = useMemo(
      () =>
        createDescriptionWizardStyles({
          backgroundCanvas: theme.colors.backgroundSurface,
          figmaTextTertiary: theme.colors.figmaTextTertiary,
          figmaTextSecondary: theme.colors.figmaTextSecondary,
        }),
      [theme.colors.backgroundSurface, theme.colors.figmaTextSecondary, theme.colors.figmaTextTertiary],
    );
    const [value, setValue] = useState('           ');

    return (
      <DescriptionWizardView
        description={value}
        minLen={20}
        copy={copy}
        styles={styles}
        placeholderTextColor={theme.colors.figmaTextTertiary}
        onChangeText={setValue}
      />
    );
  },
};
