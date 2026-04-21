/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, renderHook } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme';
import { adsApi } from '@/api/ads';

import { getAllowedPaymentMethodsForSurface, useAdvertisementActions } from '../useAdvertisementActions';

const mockUseModalVisible = jest.fn();

jest.mock('@/wrapper/Modal/action.modal', () => ({
  useModalVisible: () => mockUseModalVisible(),
}));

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

function setupModalMocks() {
  const activePromotions = { show: jest.fn(), hide: jest.fn(), visible: false };
  const listingActions = { show: jest.fn(), hide: jest.fn(), visible: false };
  const deactivate = { show: jest.fn(), hide: jest.fn(), visible: false };
  const statuses = { show: jest.fn(), hide: jest.fn(), visible: false };
  const payment = { show: jest.fn(), hide: jest.fn(), visible: false };
  const paymentRedirect = { show: jest.fn(), hide: jest.fn(), visible: false };
  const autoRenewSuccess = { show: jest.fn(), hide: jest.fn(), visible: false };
  const autoRenewFail = { show: jest.fn(), hide: jest.fn(), visible: false };

  // React 19 / renderHook can render more than once; keep the sequence stable across extra renders.
  const seq = [activePromotions, listingActions, deactivate, statuses, payment, paymentRedirect, autoRenewSuccess, autoRenewFail];
  let i = 0;
  mockUseModalVisible.mockImplementation(() => seq[i++ % seq.length]);

  return { activePromotions, listingActions, deactivate, statuses, payment, paymentRedirect, autoRenewSuccess, autoRenewFail };
}

function hookWrapper({ children }: { children: React.ReactNode }) {
  return <AppRestyleProvider forcedScheme='light'>{children}</AppRestyleProvider>;
}

describe('useAdvertisementActions', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockPromoteAd.mockResolvedValue({ status: 'ok' });
  });

  it('opens delete/listing/status modals from handlers', () => {
    const refs = setupModalMocks();
    const { result } = renderHook(() => useAdvertisementActions(), { wrapper: hookWrapper });

    act(() => {
      result.current.onPressDelete('ad-1');
      result.current.onPressMore('ad-1');
      result.current.onPressHeaderStatus();
    });

    expect(refs.deactivate.show).toHaveBeenCalledTimes(1);
    expect(refs.listingActions.show).toHaveBeenCalledTimes(1);
    expect(refs.statuses.show).toHaveBeenCalledTimes(1);
  });

  it('routes listing action to promotions flow', () => {
    const refs = setupModalMocks();
    const { result } = renderHook(() => useAdvertisementActions(), { wrapper: hookWrapper });

    act(() => {
      result.current.onSelectListingAction('promotions');
    });

    expect(refs.listingActions.hide).toHaveBeenCalledTimes(1);
    expect(refs.activePromotions.show).toHaveBeenCalledTimes(1);
    expect(refs.deactivate.show).not.toHaveBeenCalled();
  });

  it('routes listing action to deactivate flow and confirm closes modal', () => {
    const refs = setupModalMocks();
    const { result } = renderHook(() => useAdvertisementActions(), { wrapper: hookWrapper });

    act(() => {
      result.current.onSelectListingAction('deactivate');
    });

    expect(refs.listingActions.hide).toHaveBeenCalledTimes(1);
    expect(refs.deactivate.show).toHaveBeenCalledTimes(1);
  });

  it('hides status modal on status selection', () => {
    const refs = setupModalMocks();
    const { result } = renderHook(() => useAdvertisementActions(), { wrapper: hookWrapper });

    act(() => {
      result.current.onSelectStatusListItem('active');
    });

    expect(refs.statuses.hide).toHaveBeenCalledTimes(1);
  });

  it('only closes listing actions for non-special action', () => {
    const refs = setupModalMocks();
    const { result } = renderHook(() => useAdvertisementActions(), { wrapper: hookWrapper });

    act(() => {
      result.current.onSelectListingAction('edit');
    });

    expect(refs.listingActions.hide).toHaveBeenCalledTimes(1);
    expect(refs.activePromotions.show).not.toHaveBeenCalled();
    expect(refs.deactivate.show).not.toHaveBeenCalled();
  });

  it('allows wallet and payme methods for My Ads surface', async () => {
    const refs = setupModalMocks();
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
      expect.objectContaining({ description: expect.stringContaining('пока не поддерживается') })
    );

    await act(async () => {
      await result.current.onPayAdvertise?.({ methodId: 'wallet', bonusEnabled: false, payAmount: 100 } as any);
    });
    expect(mockPromoteAd).toHaveBeenLastCalledWith(
      'ad-1',
      expect.objectContaining({ method: 'INTERNAL' })
    );

    mockPromoteAd.mockClear();
    mockPromoteAd.mockResolvedValueOnce({ redirectUrl: 'https://example.com/payme' });
    await act(async () => {
      await result.current.onPayAdvertise?.({ methodId: 'payme', bonusEnabled: false, payAmount: 100 } as any);
    });
    expect(mockPromoteAd).toHaveBeenCalledWith(
      'ad-1',
      expect.objectContaining({ method: 'PAYME' })
    );
    expect(refs.paymentRedirect.show).toHaveBeenCalledTimes(1);
    expect(result.current.paymentRedirectUrl).toBe('https://example.com/payme');
    expect(result.current.paymentRedirectModalVisible).toBe(false);
    expect(refs.payment.hide).toHaveBeenCalledTimes(3);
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
