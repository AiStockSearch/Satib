/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { createInitialPaidServicesFlowState } from '@/screens/PaidServices/flow/paidServicesFlowInitialState';
import { PaidServicesFlowProvider } from '@/screens/PaidServices/flow/PaidServicesFlowContext';
import { PAID_SERVICES_FLOW_ROUTER } from '@/screens/PaidServices/flow/PaidServicesFlowRouter';

import { PaidServicesPromotionAdSelectScreen } from './PaidServicesPromotionAdSelect.connected';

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

function renderAdSelect() {
  return render(
    <LinguiProvider>
      <PaidServicesFlowProvider>
        <PaidServicesPromotionAdSelectScreen />
      </PaidServicesFlowProvider>
    </LinguiProvider>,
  );
}

describe('PaidServicesPromotionAdSelect.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders draft summary from flow context', () => {
    const { getByTestId } = renderAdSelect();

    expect(getByTestId('paid-services-ad-select-draft')).toHaveTextContent(
      JSON.stringify(createInitialPaidServicesFlowState().promotion),
    );
  });

  it('navigates to success mock route when secondary button pressed', () => {
    const { getByTestId } = renderAdSelect();

    fireEvent.press(getByTestId('paid-services-ad-select-mock-success'));
    expect(mockNavigate).toHaveBeenCalledWith(PAID_SERVICES_FLOW_ROUTER.Success);
  });

  it('calls goBack when header back pressed', () => {
    const { getByLabelText } = renderAdSelect();

    fireEvent.press(getByLabelText('Назад'));
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });
});
