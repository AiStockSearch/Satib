/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { PAID_SERVICES_FLOW_ROUTER } from '@/screens/PaidServices/flow/PaidServicesFlowRouter';

import { PaidServicesPromotionScreen } from './PaidServicesPromotion.connected';

let capturedProps: import('./types').PaidServicesPromotionViewProps | undefined;

jest.mock('./PaidServicesPromotion.screen', () => ({
  PaidServicesPromotionView: (props: import('./types').PaidServicesPromotionViewProps) => {
    capturedProps = props;
    return null;
  },
}));

const mockGoBack = jest.fn();
const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    goBack: mockGoBack,
    navigate: mockNavigate,
  }),
  useRoute: () => ({
    key: 'PaidServicesPromotion-test',
    name: 'PaidServicesPromotion',
    params: { packageId: 'pkg-1' },
  }),
}));

jest.mock('@shopify/restyle', () => {
  const actual = jest.requireActual('@shopify/restyle');
  return {
    ...actual,
    useTheme: () => ({
      colors: {
        settingsScreenCanvas: '#f5f5f5',
      },
    }),
  };
});

describe('PaidServicesPromotion.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('keeps next disabled for top without days, then enables after choosing 7 and navigates with draft', () => {
    render(
      <LinguiProvider>
        <PaidServicesPromotionScreen />
      </LinguiProvider>,
    );

    expect(capturedProps?.canProceed).toBe(false);

    act(() => {
      capturedProps?.onToggleService('top', true);
    });

    expect(capturedProps?.isTopDaysModalVisible).toBe(true);
    expect(capturedProps?.canProceed).toBe(false);

    act(() => {
      capturedProps?.onSelectTopDaysChoice(7);
    });
    act(() => {
      capturedProps?.onConfirmTopDays();
    });

    expect(capturedProps?.canProceed).toBe(true);

    act(() => {
      capturedProps?.onPressNext();
    });

    expect(mockNavigate).toHaveBeenCalledWith(PAID_SERVICES_FLOW_ROUTER.PromotionAdSelect, {
      packageId: 'pkg-1',
      promotionDraft: expect.objectContaining({
        services: expect.objectContaining({ top: true }),
        top: expect.objectContaining({ enabled: true, days: 7 }),
        previewChannel: 'mobile',
      }),
    });
  });
});
