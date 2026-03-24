import React, { type ReactElement } from 'react';
import { render, type RenderOptions } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme';

export type RenderWithRestyleOptions = Omit<RenderOptions, 'wrapper'> & {
  /** Для детерминированных снапшотов / RNTL по умолчанию `light`. */
  forcedScheme?: 'light' | 'dark';
};

/**
 * RNTL-обёртка: монтирует дерево под `AppRestyleProvider`, чтобы `useTheme<AppRestyleTheme>()` был валиден.
 */
export function renderWithRestyle(ui: ReactElement, options: RenderWithRestyleOptions = {}) {
  const { forcedScheme = 'light', ...renderOptions } = options;

  function Wrapper({ children }: { children: React.ReactNode }) {
    return <AppRestyleProvider forcedScheme={forcedScheme}>{children}</AppRestyleProvider>;
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions });
}
