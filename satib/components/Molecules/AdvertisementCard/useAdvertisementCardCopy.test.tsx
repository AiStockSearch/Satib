import React from 'react';
import { renderHook } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { useAdvertisementCardCopy } from './useAdvertisementCardCopy';

function wrapper({ children }: React.PropsWithChildren) {
  return <LinguiProvider>{children}</LinguiProvider>;
}

describe('useAdvertisementCardCopy', () => {
  it('returns non-empty copy fields under LinguiProvider', () => {
    const { result } = renderHook(() => useAdvertisementCardCopy(), { wrapper });
    expect(result.current.moderationBadge.length).toBeGreaterThan(0);
    expect(result.current.advertiseCta.length).toBeGreaterThan(0);
    expect(result.current.editCta.length).toBeGreaterThan(0);
    expect(result.current.moreMenuA11yLabel.length).toBeGreaterThan(0);
  });
});
