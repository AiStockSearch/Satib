import React from 'react';
import { act, renderHook } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { i18n } from '@/i18n/i18nInstance';

import { useHomeCustomText } from '../useHomeCustomText';

describe('useHomeCustomText', () => {
  const wrapper = ({ children }: { children: React.ReactNode }) => <LinguiProvider>{children}</LinguiProvider>;

  afterEach(() => {
    act(() => {
      i18n.activate('ru');
    });
  });

  it('updates memoized vmCopy when Lingui locale changes', () => {
    act(() => {
      i18n.activate('ru');
    });
    const { result, rerender } = renderHook(() => useHomeCustomText(), { wrapper });
    expect(result.current.vmCopy.title).toBe('Главная');

    act(() => {
      i18n.activate('en');
    });
    rerender();
    expect(result.current.vmCopy.title).toBe('Home');
  });
});
