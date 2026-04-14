/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { PAID_SERVICES_FLOW_ROUTER } from '@/screens/PaidServices/flow/PaidServicesFlowRouter';
import { createInitialPaidServicesFlowState } from '@/screens/PaidServices/flow/paidServicesFlowInitialState';

import {
  PaidServicesPromotionAdSelectScreen,
} from './PaidServicesPromotionAdSelect.connected';

const mockGoBack = jest.fn();
const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    goBack: mockGoBack,
    navigate: mockNavigate,
  }),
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
          testID: 'paid-services-ad-select-continue',
          accessibilityState: { disabled: !props.canContinue },
          onPress: props.onPressContinue,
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

function renderScreen() {
  return render(
    <LinguiProvider>
      <PaidServicesPromotionAdSelectScreen />
    </LinguiProvider>,
  );
}

describe('PaidServicesPromotionAdSelect.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockState = createInitialPaidServicesFlowState();
    mockUseAdvertisementMyAdsPagination.mockReturnValue({
      loadedItems: [
        { id: 'ad-active-1', status: 'active', title: 'Active ad' },
        { id: 'ad-advertised-1', status: 'advertised', title: 'Advertised ad' },
        { id: 'ad-moderation-1', status: 'moderation', title: 'Moderation ad' },
        { id: 'ad-withdrawn-1', status: 'withdrawn', title: 'Withdrawn ad' },
      ],
    });
  });

  it('disables continue button when nothing selected', () => {
    const { getByTestId } = renderScreen();
    expect(getByTestId('paid-services-ad-select-continue').props.accessibilityState.disabled).toBe(true);
  });

  it('renders selectable/disabled checkbox states by status', () => {
    const { getByTestId } = renderScreen();
    expect(getByTestId('paid-services-ad-select-checkbox-ad-advertised-1').props.accessibilityState.disabled).toBe(false);
    expect(getByTestId('paid-services-ad-select-checkbox-ad-moderation-1').props.accessibilityState.disabled).toBe(false);
    expect(getByTestId('paid-services-ad-select-checkbox-ad-active-1').props.accessibilityState.disabled).toBe(true);
  });

  it('dispatches promotionAdSelection/set when selectable checkbox pressed', () => {
    const { getByTestId } = renderScreen();
    fireEvent.press(getByTestId('paid-services-ad-select-checkbox-ad-active-1'));
    expect(mockDispatch).toHaveBeenCalledTimes(0);

    fireEvent.press(getByTestId('paid-services-ad-select-checkbox-ad-advertised-1'));
    expect(mockDispatch).toHaveBeenCalledTimes(1);
    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'promotionAdSelection/set',
      payload: { selectedAdIds: ['ad-advertised-1'], singleSelectedAdId: null },
    });
  });

  it('navigates on continue only when canContinue=true', () => {
    mockState = {
      ...mockState,
      promotionAdSelection: {
        ...mockState.promotionAdSelection,
        selectedAdIds: ['ad-advertised-1'],
      },
    };
    const { getByTestId } = renderScreen();
    expect(getByTestId('paid-services-ad-select-continue').props.accessibilityState.disabled).toBe(false);
    fireEvent.press(getByTestId('paid-services-ad-select-continue'));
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
        selectedAdIds: ['p1-advertised', 'p2-moderation', 'p2-advertised'],
        singleSelectedAdId: null,
      },
    });
  });
});
