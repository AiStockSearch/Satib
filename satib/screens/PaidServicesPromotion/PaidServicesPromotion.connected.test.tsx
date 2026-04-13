/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { PaidServicesFlowProvider } from '@/screens/PaidServices/flow/PaidServicesFlowContext';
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

jest.mock('@react-navigation/native', () => {
  const React = require('react');
  return {
    useNavigation: () => ({
      goBack: mockGoBack,
      navigate: mockNavigate,
    }),
    useFocusEffect: (cb: () => void | (() => void)) => {
      React.useEffect(() => {
        const cleanup = cb();
        return typeof cleanup === 'function' ? cleanup : undefined;
      }, [cb]);
    },
  };
});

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

function renderPromotion() {
  return render(
    <LinguiProvider>
      <PaidServicesFlowProvider>
        <PaidServicesPromotionScreen />
      </PaidServicesFlowProvider>
    </LinguiProvider>,
  );
}

describe('PaidServicesPromotion.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('passes applied calculator vm from packages and promotion draft', () => {
    renderPromotion();

    expect(capturedProps?.previewSectionTitle).toBeTruthy();
    expect(capturedProps?.previewMode).toBe('mobile');
    expect(capturedProps?.previewVm).toEqual(
      expect.objectContaining({
        showUrgentBadge: false,
        pricePresentation: 'plain',
        cardFrame: 'default',
      }),
    );
    expect(capturedProps?.previewGrowthFooterMessage).toBeTruthy();

    expect(capturedProps?.appliedCalculatorRows?.length).toBeGreaterThan(0);
    expect(capturedProps?.appliedCalculatorRows?.[0]?.rowKey).toBe('adsCount');
    expect(capturedProps?.appliedPerDayLabel).toBeTruthy();
    expect(capturedProps?.appliedPerDayValue).toMatch(/сум/u);
    expect(capturedProps?.appliedTotalLabel).toBeTruthy();
    expect(capturedProps?.appliedTotalValue).toMatch(/сум/u);
  });

  it('keeps next disabled for top without days, then enables after choosing 7 and navigates', () => {
    renderPromotion();

    expect(capturedProps?.serviceRows?.[0]?.description).toBeTruthy();
    expect(capturedProps?.topTierHintMessage).toBeTruthy();

    expect(capturedProps?.canProceed).toBe(false);

    act(() => {
      capturedProps?.onToggleService('top', true);
    });

    expect(capturedProps?.isTopDaysModalVisible).toBe(false);
    expect(capturedProps?.canProceed).toBe(false);

    act(() => {
      capturedProps?.onOpenTopDaysModal();
    });

    expect(capturedProps?.isTopDaysModalVisible).toBe(true);

    act(() => {
      capturedProps?.onPickTopDays(7);
    });

    expect(capturedProps?.canProceed).toBe(true);

    act(() => {
      capturedProps?.onPressNext();
    });

    expect(mockNavigate).toHaveBeenCalledWith(PAID_SERVICES_FLOW_ROUTER.PromotionAdSelect);
  });

  it('updates preview channel when onChangePreviewMode is called', () => {
    renderPromotion();

    act(() => {
      capturedProps?.onChangePreviewMode('desktop');
    });

    expect(capturedProps?.previewMode).toBe('desktop');
  });

  it('closes top days modal without picking and leaves draft days unchanged', () => {
    renderPromotion();

    act(() => {
      capturedProps?.onToggleService('top', true);
    });
    act(() => {
      capturedProps?.onOpenTopDaysModal();
    });
    expect(capturedProps?.isTopDaysModalVisible).toBe(true);

    act(() => {
      capturedProps?.onCloseTopDaysModal();
    });

    expect(capturedProps?.isTopDaysModalVisible).toBe(false);
    expect(capturedProps?.canProceed).toBe(false);
    expect(capturedProps?.selectedTopDays).toBeUndefined();
  });
});
