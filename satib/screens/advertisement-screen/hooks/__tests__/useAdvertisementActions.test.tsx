/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, renderHook } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme';
import { adsApi } from '@/api/ads';

import { getAllowedPaymentMethodsForSurface, useAdvertisementActions } from '../useAdvertisementActions';

jest.mock('@/api/ads', () => {
  const actual = jest.requireActual('@/api/ads');
  return {
    ...actual,
    adsApi: {
      promoteAd: jest.fn(),
      bumpFree: jest.fn(),
      archiveAd: jest.fn(),
      getMyAds: jest.fn(),
    },
  };
});

jest.mock('@/core/react/contexts/WalletContext', () => ({
  useWallet: () => ({
    walletBalance: 999_999,
    actions: { applyPromotionPayment: jest.fn() },
  }),
}));

const mockPromoteAd = adsApi.promoteAd as unknown as jest.Mock;

function hookWrapper({ children }: { children: React.ReactNode }) {
  return <AppRestyleProvider forcedScheme='light'>{children}</AppRestyleProvider>;
}

describe('useAdvertisementActions', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockPromoteAd.mockResolvedValue({ status: 'ok' });
  });

  it('opens delete, listing-actions, and status modals from handlers (one surface at a time)', () => {
    const { result: deleteHook } = renderHook(() => useAdvertisementActions(), { wrapper: hookWrapper });
    act(() => {
      deleteHook.current.onPressDelete('ad-1');
    });
    expect(deleteHook.current.deactivateModalVisible).toBe(true);

    const { result: moreHook } = renderHook(() => useAdvertisementActions(), { wrapper: hookWrapper });
    act(() => {
      moreHook.current.onPressMore('ad-1');
    });
    expect(moreHook.current.listingActionsModalVisible).toBe(true);

    const { result: statusHook } = renderHook(() => useAdvertisementActions(), { wrapper: hookWrapper });
    act(() => {
      statusHook.current.onPressHeaderStatus();
    });
    expect(statusHook.current.statusListModalVisible).toBe(true);
  });

  it('routes listing action to promotions flow', () => {
    const { result } = renderHook(() => useAdvertisementActions(), { wrapper: hookWrapper });

    act(() => {
      result.current.onSelectListingAction('promotions');
    });

    expect(result.current.listingActionsModalVisible).toBe(false);
    expect(result.current.activePromotionsModalVisible).toBe(true);
    expect(result.current.deactivateModalVisible).toBe(false);
  });

  it('routes listing action to deactivate flow and confirm closes modal', () => {
    const { result } = renderHook(() => useAdvertisementActions(), { wrapper: hookWrapper });

    act(() => {
      result.current.onSelectListingAction('deactivate');
    });

    expect(result.current.listingActionsModalVisible).toBe(false);
    expect(result.current.deactivateModalVisible).toBe(true);
  });

  it('hides status modal on status selection', () => {
    const { result } = renderHook(() => useAdvertisementActions(), { wrapper: hookWrapper });

    act(() => {
      result.current.onSelectStatusListItem('active');
    });

    expect(result.current.statusListModalVisible).toBe(false);
  });

  it('only closes listing actions for non-special action', () => {
    const { result } = renderHook(() => useAdvertisementActions(), { wrapper: hookWrapper });

    act(() => {
      result.current.onSelectListingAction('edit');
    });

    expect(result.current.listingActionsModalVisible).toBe(false);
    expect(result.current.activePromotionsModalVisible).toBe(false);
    expect(result.current.deactivateModalVisible).toBe(false);
  });

  it('allows wallet and payme methods for My Ads surface', async () => {
    const onOpenInDevelopment = jest.fn();
    const { result } = renderHook(() => useAdvertisementActions({ onOpenInDevelopment }), { wrapper: hookWrapper });
    expect(result.current.paymentMethodModalMethods?.map((method) => method.id)).toEqual(['wallet', 'payme']);

    act(() => {
      result.current.onPressAdvertise('ad-1');
    });

    await act(async () => {
      await result.current.onPayAdvertise?.({ methodId: 'click', bonusEnabled: false, payAmount: 100 } as any);
    });
    expect(mockPromoteAd).not.toHaveBeenCalled();
    expect(onOpenInDevelopment).toHaveBeenCalledWith(
      expect.objectContaining({ description: expect.stringContaining('пока не поддерживается') }),
    );

    await act(async () => {
      await result.current.onPayAdvertise?.({ methodId: 'wallet', bonusEnabled: false, payAmount: 100 } as any);
    });
    expect(mockPromoteAd).toHaveBeenLastCalledWith(
      'ad-1',
      expect.objectContaining({ method: 'INTERNAL' }),
    );

    mockPromoteAd.mockClear();
    mockPromoteAd.mockResolvedValueOnce({ redirectUrl: 'https://example.com/payme' });
    await act(async () => {
      await result.current.onPayAdvertise?.({ methodId: 'payme', bonusEnabled: false, payAmount: 100 } as any);
    });
    expect(mockPromoteAd).toHaveBeenCalledWith(
      'ad-1',
      expect.objectContaining({ method: 'PAYME' }),
    );
    expect(result.current.paymentRedirectUrl).toBe('https://example.com/payme');
    expect(result.current.paymentRedirectModalVisible).toBe(true);
    expect(result.current.paymentMethodModalVisible).toBe(false);
  });

  it('filters methods for my-ads surface resolver', () => {
    const methods = [
      { id: 'wallet', title: 'Wallet' },
      { id: 'payme', title: 'Payme' },
      { id: 'click', title: 'Click' },
    ];
    expect(getAllowedPaymentMethodsForSurface('my-ads', methods).map((x) => x.id)).toEqual(['wallet', 'payme']);
  });
});
