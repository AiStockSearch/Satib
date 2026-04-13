/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { PAID_SERVICES_FLOW_ROUTER } from '@/screens/PaidServices/flow/PaidServicesFlowRouter';
import type { PromotionDraft } from '@/screens/PaidServices/domain/promotionDraft';

import { PaidServicesPromotionAdSelectScreen } from './PaidServicesPromotionAdSelect.connected';

const mockGoBack = jest.fn();
const mockNavigate = jest.fn();

const promotionDraft: PromotionDraft = {
  services: {
    top: true,
    priceHighlight: false,
    colorHighlight: false,
    urgent: false,
    reels: false,
    autoRenew: false,
  },
  top: { enabled: false },
  previewChannel: 'mobile',
};

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    goBack: mockGoBack,
    navigate: mockNavigate,
  }),
  useRoute: () => ({
    key: 'PaidServicesPromotionAdSelect-test',
    name: 'PaidServicesPromotionAdSelect',
    params: { packageId: 'pkg-test', promotionDraft },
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

describe('PaidServicesPromotionAdSelect.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders draft summary from route params', () => {
    const { getByTestId } = render(
      <LinguiProvider>
        <PaidServicesPromotionAdSelectScreen />
      </LinguiProvider>,
    );

    expect(getByTestId('paid-services-ad-select-draft')).toHaveTextContent(JSON.stringify(promotionDraft));
  });

  it('navigates to success mock route when secondary button pressed', () => {
    const { getByTestId } = render(
      <LinguiProvider>
        <PaidServicesPromotionAdSelectScreen />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('paid-services-ad-select-mock-success'));
    expect(mockNavigate).toHaveBeenCalledWith(PAID_SERVICES_FLOW_ROUTER.Success);
  });

  it('calls goBack when header back pressed', () => {
    const { getByLabelText } = render(
      <LinguiProvider>
        <PaidServicesPromotionAdSelectScreen />
      </LinguiProvider>,
    );

    fireEvent.press(getByLabelText('Назад'));
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });
});
