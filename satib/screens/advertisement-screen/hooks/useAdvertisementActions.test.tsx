/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, renderHook } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme';

import { useAdvertisementActions } from './useAdvertisementActions';

const mockUseModalVisible = jest.fn();

jest.mock('@/wrapper/Modal/action.modal', () => ({
  useModalVisible: () => mockUseModalVisible(),
}));

function setupModalMocks() {
  const activePromotions = { show: jest.fn(), hide: jest.fn(), visible: false };
  const listingActions = { show: jest.fn(), hide: jest.fn(), visible: false };
  const deactivate = { show: jest.fn(), hide: jest.fn(), visible: false };
  const statuses = { show: jest.fn(), hide: jest.fn(), visible: false };
  const payment = { show: jest.fn(), hide: jest.fn(), visible: false };
  const autoRenewSuccess = { show: jest.fn(), hide: jest.fn(), visible: false };
  const autoRenewFail = { show: jest.fn(), hide: jest.fn(), visible: false };

  mockUseModalVisible
    .mockReturnValueOnce(activePromotions)
    .mockReturnValueOnce(listingActions)
    .mockReturnValueOnce(deactivate)
    .mockReturnValueOnce(statuses)
    .mockReturnValueOnce(payment)
    .mockReturnValueOnce(autoRenewSuccess)
    .mockReturnValueOnce(autoRenewFail);

  return { activePromotions, listingActions, deactivate, statuses, payment, autoRenewSuccess, autoRenewFail };
}

function hookWrapper({ children }: { children: React.ReactNode }) {
  return <AppRestyleProvider forcedScheme='light'>{children}</AppRestyleProvider>;
}

describe('useAdvertisementActions', () => {
  beforeEach(() => {
    jest.clearAllMocks();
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
      result.current.onConfirmDeactivate();
    });

    expect(refs.listingActions.hide).toHaveBeenCalledTimes(1);
    expect(refs.deactivate.show).toHaveBeenCalledTimes(1);
    expect(refs.deactivate.hide).toHaveBeenCalledTimes(1);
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
});
