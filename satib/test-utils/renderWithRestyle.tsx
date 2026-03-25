import React, { type ReactElement } from 'react';
import { render, type RenderOptions } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme';
import { SafeAreaProvider } from 'react-native-safe-area-context';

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
    return (
      <SafeAreaProvider initialMetrics={{ frame: { x: 0, y: 0, width: 390, height: 844 }, insets: { top: 0, left: 0, right: 0, bottom: 0 } }}>
        <AppRestyleProvider forcedScheme={forcedScheme}>{children}</AppRestyleProvider>
      </SafeAreaProvider>
    );
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions });
}
