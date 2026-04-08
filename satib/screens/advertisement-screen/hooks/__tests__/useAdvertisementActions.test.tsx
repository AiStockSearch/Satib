/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, renderHook } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme';
import { adsApi } from '@/api/ads';

import { useAdvertisementActions } from '../useAdvertisementActions';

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
  const autoRenewSuccess = { show: jest.fn(), hide: jest.fn(), visible: false };
  const autoRenewFail = { show: jest.fn(), hide: jest.fn(), visible: false };

  // React 19 / renderHook can render more than once; keep the sequence stable across extra renders.
  const seq = [activePromotions, listingActions, deactivate, statuses, payment, autoRenewSuccess, autoRenewFail];
  let i = 0;
  mockUseModalVisible.mockImplementation(() => seq[i++ % seq.length]);

  return { activePromotions, listingActions, deactivate, statuses, payment, autoRenewSuccess, autoRenewFail };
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

  it('allows only wallet method for promote and blocks external methods', async () => {
    const refs = setupModalMocks();
    const onOpenInDevelopment = jest.fn();
    const { result } = renderHook(() => useAdvertisementActions({ onOpenInDevelopment }), { wrapper: hookWrapper });

    act(() => {
      result.current.onPressAdvertise('ad-1');
    });

    await act(async () => {
      await result.current.onPayAdvertise?.({ methodId: 'click', bonusEnabled: false, payAmount: 100 } as any);
    });
    expect(mockPromoteAd).not.toHaveBeenCalled();
    expect(onOpenInDevelopment).toHaveBeenCalledWith(
      expect.objectContaining({ description: expect.stringContaining('только оплата из кошелька') })
    );

    await act(async () => {
      await result.current.onPayAdvertise?.({ methodId: 'wallet', bonusEnabled: false, payAmount: 100 } as any);
    });
    expect(mockPromoteAd).toHaveBeenLastCalledWith(
      'ad-1',
      expect.objectContaining({ method: 'INTERNAL' })
    );

    mockPromoteAd.mockClear();
    await act(async () => {
      await result.current.onPayAdvertise?.({ methodId: 'paynet', bonusEnabled: false, payAmount: 100 } as any);
    });
    expect(mockPromoteAd).not.toHaveBeenCalled();
    expect(refs.payment.hide).toHaveBeenCalled();
    expect(onOpenInDevelopment).toHaveBeenCalledWith(
      expect.objectContaining({ description: expect.stringContaining('только оплата из кошелька') })
    );
  });
});
