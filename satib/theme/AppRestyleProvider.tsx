import { ThemeProvider } from '@shopify/restyle';
import React, { useMemo } from 'react';

import { useColorScheme } from '@/components/useColorScheme';

import { appRestyleThemeDark, appRestyleThemeLight, type AppRestyleTheme } from './restyleTheme';

export type { AppRestyleTheme };

type Props = {
  children: React.ReactNode;
  /** Для Cosmos / тестов: зафиксировать тему вместо `useColorScheme`. */
  forcedScheme?: 'light' | 'dark';
};

export function AppRestyleProvider({ children, forcedScheme }: Props) {
  const systemScheme = useColorScheme() ?? 'light';
  const scheme = forcedScheme ?? systemScheme;

  const theme = useMemo(
    () => (scheme === 'dark' ? appRestyleThemeDark : appRestyleThemeLight),
    [scheme]
  );

  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
