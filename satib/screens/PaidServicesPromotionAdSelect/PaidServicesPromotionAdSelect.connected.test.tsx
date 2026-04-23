/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, waitFor } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { PAID_SERVICES_FLOW_ROUTER } from '@/screens/PaidServices/flow/PaidServicesFlowRouter';
import { createInitialPaidServicesFlowState } from '@/screens/PaidServices/flow/paidServicesFlowInitialState';

import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';

import { PaidServicesPromotionAdSelectScreen } from './PaidServicesPromotionAdSelect.connected';

const mockPromoteAd = jest.fn(async () => ({}));
const mockPromoteGroup = jest.fn(async () => ({}));

jest.mock('@/api/ads', () => ({
  adsApi: {
    promoteAd: (...args: unknown[]) => mockPromoteAd(...args),
    promoteGroup: (...args: unknown[]) => mockPromoteGroup(...args),
  },
}));

jest.mock('@/api/users', () => ({
  invalidateUserBalanceQueries: jest.fn(),
}));

jest.mock('@/components/Molecules/BriefHintToast/briefHintToast', () => ({
  showBriefHintToast: jest.fn(),
}));

jest.mock('@/hooks/useExternalBrowserFlow', () => ({
  useExternalBrowserFlow: () => ({
    startWaiting: jest.fn(),
    failFlow: jest.fn(),
    openExternalUrls: jest.fn(async () => true),
    stopWaiting: jest.fn(),
  }),
}));

const mockApplyPromotionPayment = jest.fn();

jest.mock('@/core/react/contexts/WalletContext', () => ({
  useWallet: () => ({
    walletBalance: 10_000_000,
    bonusBalance: 300,
    topUpAmount: 3000,
    topUpCurrency: 'UZS',
    selectedMethodId: 'wallet',
    estimatedTopUpBonus: 0,
    isBalanceError: false,
    isBalancePending: false,
    actions: {
      setTopUpAmountFromInput: jest.fn(),
      setTopUpAmount: jest.fn(),
      setSelectedMethodId: jest.fn(),
      setTopUpCurrency: jest.fn(),
      applyTopUpPayment: jest.fn(),
      applyPromotionPayment: mockApplyPromotionPayment,
      refreshServerBalances: jest.fn(),
    },
  }),
}));

jest.mock('@/components/Modal/PaymentMethodModal', () => {
  const ReactLocal = require('react');
  const { Pressable } = require('react-native');
  return {
    PaymentMethodModal: (props: any) =>
      props.visible
        ? ReactLocal.createElement(Pressable, {
            testID: 'paid-services-promotion-payment-confirm',
            onPress: () =>
              props.onSubmit?.({
                methodId: 'wallet',
                bonusEnabled: false,
                payAmount: props.payAmount,
              }),
          })
        : null,
  };
});

const mockGoBack = jest.fn();
const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    goBack: mockGoBack,
    navigate: mockNavigate,
  }),
  useFocusEffect: (callback: () => void | (() => void)) => {
    callback();
  },
}));

jest.mock('@shopify/restyle', () => {
  const actual = jest.requireActual('@shopify/restyle');
  return {
    ...actual,
    useTheme: () => ({
      colors: {
        settingsScreenCanvas: '#f5f5f5',
        foregroundSubdued: '#666',
      },
    }),
  };
});

const mockUseAdvertisementMyAdsPagination = jest.fn();

jest.mock('@/screens/advertisement-screen/hooks/useAdvertisementMyAdsPagination', () => ({
  useAdvertisementMyAdsPagination: (args: unknown) => mockUseAdvertisementMyAdsPagination(args),
}));

const mockDispatch = jest.fn();
let mockState = createInitialPaidServicesFlowState();

jest.mock('@/screens/PaidServices/flow/PaidServicesFlowContext', () => ({
  usePaidServicesFlow: () => ({ state: mockState, dispatch: mockDispatch }),
}));

type VmPageItem = {
  id: string;
  selectable: boolean;
  checked: boolean;
  status: string;
  title: string;
};

// We mock View to assert connected contract (testIDs) without touching the real screen file.
jest.mock('./PaidServicesPromotionAdSelect.screen', () => {
  const ReactLocal = require('react');
  const RN = require('react-native');
  const { View, Pressable, Text } = RN;

  return {
    PaidServicesPromotionAdSelectView: (props: any) => {
      const items: VmPageItem[] = Array.isArray(props.pageItems) ? props.pageItems : [];
      return ReactLocal.createElement(
        View,
        null,
        ReactLocal.createElement(Pressable, {
          testID: 'paid-services-ad-select-promotion-terms-checkbox',
          accessibilityState: { checked: props.checkoutTermsAccepted },
          onPress: props.onToggleCheckoutTerms,
        }),
        ReactLocal.createElement(Pressable, {
          testID: 'paid-services-ad-select-proceed-pay',
          accessibilityState: { disabled: !props.canProceedToPayment },
          onPress: props.onPressProceedToPayment,
        }),
        ReactLocal.createElement(Pressable, {
          testID: 'paid-services-ad-select-select-all',
          onPress: props.onToggleAllOnPage,
        }),
        ReactLocal.createElement(
          Text,
          { testID: 'paid-services-ad-select-selected-count' },
          String(items.filter((x) => x.checked).length),
        ),
        ...items.map((item) =>
          ReactLocal.createElement(
            Pressable,
            {
              key: item.id,
              testID: `paid-services-ad-select-checkbox-${item.id}`,
              accessibilityState: { disabled: !item.selectable },
              onPress: () => props.onToggleItem(item.id),
            },
            ReactLocal.createElement(Text, null, item.title),
          ),
        ),
      );
    },
  };
});

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
});

function renderScreen() {
  return render(
    <QueryClientProvider client={queryClient}>
      <LinguiProvider>
        <PaidServicesPromotionAdSelectScreen />
      </LinguiProvider>
    </QueryClientProvider>,
  );
}

describe('PaidServicesPromotionAdSelect.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockApplyPromotionPayment.mockClear();
    mockPromoteAd.mockResolvedValue({});
    mockPromoteGroup.mockResolvedValue({});
    mockState = createInitialPaidServicesFlowState();
    mockUseAdvertisementMyAdsPagination.mockReturnValue({
      loadedItems: [
        { id: 'ad-active-1', status: 'active', title: 'Active ad' },
        { id: 'ad-advertised-1', status: 'advertised', title: 'Advertised ad' },
        { id: 'ad-moderation-1', status: 'moderation', title: 'Moderation ad' },
        { id: 'ad-withdrawn-1', status: 'withdrawn', title: 'Withdrawn ad' },
      ],
      reload: jest.fn(),
      isOverlayLoading: false,
      isListLoading: false,
      overlayErrorText: null,
      errorText: null,
    });
  });

  it('disables proceed to payment when nothing selected', () => {
    const { getByTestId } = renderScreen();
    expect(getByTestId('paid-services-ad-select-proceed-pay').props.accessibilityState.disabled).toBe(true);
  });

  it('renders selectable/disabled checkbox states by status', () => {
    const { getByTestId } = renderScreen();
    expect(getByTestId('paid-services-ad-select-checkbox-ad-advertised-1').props.accessibilityState.disabled).toBe(false);
    expect(getByTestId('paid-services-ad-select-checkbox-ad-active-1').props.accessibilityState.disabled).toBe(false);
    expect(getByTestId('paid-services-ad-select-checkbox-ad-moderation-1').props.accessibilityState.disabled).toBe(true);
  });

  it('shows toast when moderation row is pressed', () => {
    const { getByTestId } = renderScreen();
    fireEvent.press(getByTestId('paid-services-ad-select-checkbox-ad-moderation-1'));
    expect(showBriefHintToast).toHaveBeenCalled();
    expect(mockDispatch).not.toHaveBeenCalled();
  });

  it('dispatches promotionAdSelection/set when selectable checkbox pressed', () => {
    const { getByTestId } = renderScreen();
    fireEvent.press(getByTestId('paid-services-ad-select-checkbox-ad-moderation-1'));
    expect(mockDispatch).not.toHaveBeenCalled();

    fireEvent.press(getByTestId('paid-services-ad-select-checkbox-ad-active-1'));
    expect(mockDispatch).toHaveBeenCalledTimes(1);
    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'promotionAdSelection/set',
      payload: { selectedAdIds: ['ad-active-1'], singleSelectedAdId: null },
    });
  });

  it('navigates on continue only when canContinue=true', async () => {
    mockState = {
      ...mockState,
      promotion: {
        services: {
          top: true,
          priceHighlight: false,
          colorHighlight: false,
          urgent: false,
          reels: false,
          autoRenew: false,
        },
        top: { enabled: true, days: 7 },
        previewChannel: 'mobile',
      },
      promotionAdSelection: {
        ...mockState.promotionAdSelection,
        selectedAdIds: ['ad-advertised-1'],
        checkoutTermsAccepted: true,
      },
    };
    const { getByTestId } = renderScreen();
    expect(getByTestId('paid-services-ad-select-proceed-pay').props.accessibilityState.disabled).toBe(false);
    fireEvent.press(getByTestId('paid-services-ad-select-proceed-pay'));
    fireEvent.press(getByTestId('paid-services-promotion-payment-confirm'));
    await waitFor(() => {
      expect(mockPromoteAd).toHaveBeenCalled();
    });
    expect(mockPromoteGroup).not.toHaveBeenCalled();
    expect(mockApplyPromotionPayment).toHaveBeenCalled();
    expect(mockNavigate).toHaveBeenCalledWith(PAID_SERVICES_FLOW_ROUTER.Success);
  });

  it('calls promoteGroup when multiple ads selected', async () => {
    mockState = {
      ...mockState,
      promotion: {
        services: {
          top: true,
          priceHighlight: false,
          colorHighlight: false,
          urgent: false,
          reels: false,
          autoRenew: false,
        },
        top: { enabled: true, days: 3 },
        previewChannel: 'mobile',
      },
      promotionAdSelection: {
        ...mockState.promotionAdSelection,
        selectedAdIds: ['ad-advertised-1', 'ad-active-1'],
        checkoutTermsAccepted: true,
      },
    };
    const { getByTestId } = renderScreen();
    fireEvent.press(getByTestId('paid-services-ad-select-proceed-pay'));
    fireEvent.press(getByTestId('paid-services-promotion-payment-confirm'));
    await waitFor(() => {
      expect(mockPromoteGroup).toHaveBeenCalled();
    });
    expect(mockPromoteAd).not.toHaveBeenCalled();
    expect(mockApplyPromotionPayment).toHaveBeenCalled();
    expect(mockNavigate).toHaveBeenCalledWith(PAID_SERVICES_FLOW_ROUTER.Success);
  });

  it('select-all affects selectable items only on CURRENT page', () => {
    mockUseAdvertisementMyAdsPagination.mockReturnValueOnce({
      loadedItems: [
        { id: 'p1-advertised', status: 'advertised', title: 'p1 advertised' },
        { id: 'p1-moderation', status: 'moderation', title: 'p1 moderation' },
        { id: 'p1-active', status: 'active', title: 'p1 active' },
        { id: 'p2-moderation', status: 'moderation', title: 'p2 moderation' },
        { id: 'p2-active', status: 'active', title: 'p2 active' },
        { id: 'p2-advertised', status: 'advertised', title: 'p2 advertised' },
      ],
      reload: jest.fn(),
      isOverlayLoading: false,
      isListLoading: false,
      overlayErrorText: null,
      errorText: null,
    });

    mockState = {
      ...mockState,
      promotionAdSelection: {
        ...mockState.promotionAdSelection,
        selectedAdIds: ['p1-advertised'],
        pageState: { ...mockState.promotionAdSelection.pageState, page: 2, pageSize: 3 },
      },
    };

    const { getByTestId } = renderScreen();

    fireEvent.press(getByTestId('paid-services-ad-select-select-all'));
    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'promotionAdSelection/set',
      payload: {
        selectedAdIds: ['p1-advertised', 'p2-active', 'p2-advertised'],
        singleSelectedAdId: null,
      },
    });
  });
});
