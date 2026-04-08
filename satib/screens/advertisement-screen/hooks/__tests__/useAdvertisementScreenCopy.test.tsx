import React from 'react';
import { renderHook } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { useAdvertisementScreenCopy } from '../useAdvertisementScreenCopy';

function wrapper({ children }: React.PropsWithChildren) {
  return <LinguiProvider>{children}</LinguiProvider>;
}

describe('useAdvertisementScreenCopy', () => {
  it('returns localized chrome strings for the advertisement screen', () => {
    const { result } = renderHook(() => useAdvertisementScreenCopy(), { wrapper });

    expect(result.current.headerTitle).toBe('Мои объявления');
    expect(result.current.listItemActionsCopy.advertiseActive).toBe('Рекламировать');
    expect(result.current.myAdsEmptyStateCopy.loadingTitle).toBe('Загрузка…');
    expect(result.current.modalsChromeCopy.activePromotionsTitle).toBe('Активные продвижения');
  });
});
