/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render, screen } from '@testing-library/react-native';

import { APP_ROUTER } from '@/constants/ROUTER';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { PAID_SERVICES_FLOW_ROUTER } from '@/screens/PaidServices/flow/PaidServicesFlowRouter';
import { createInitialPaidServicesFlowState } from '@/screens/PaidServices/flow/paidServicesFlowInitialState';
import type { PaidServicesFlowAction, PaidServicesFlowState } from '@/screens/PaidServices/flow/paidServicesFlowTypes';

import { PaidServicesPromotionScreen } from '../PaidServicesPromotion.connected';

let capturedProps: import('../types').PaidServicesPromotionViewProps | undefined;

jest.mock('../PaidServicesPromotion.screen', () => ({
  PaidServicesPromotionView: (props: import('../types').PaidServicesPromotionViewProps) => {
    capturedProps = props;
    const { PaidServicesPromotionPreview } = require('@/components/Organisms/PaidServicesPromotionPreview');
    const { AppRestyleProvider } = require('@/theme');
    const { View } = require('react-native');
    return (
      <AppRestyleProvider forcedScheme='light'>
        <View>
          <PaidServicesPromotionPreview
            previewMode={props.previewMode}
            previewVm={props.previewVm}
            listingCore={props.previewListing}
            labels={{ urgentBadge: props.copy.previewUrgentBadgeLabel }}
          />
        </View>
      </AppRestyleProvider>
    );
  },
}));

const mockGoBack = jest.fn();
const mockNavigate = jest.fn();
const mockDispatch = jest.fn<void, [PaidServicesFlowAction]>();
let mockFlowState: PaidServicesFlowState = createInitialPaidServicesFlowState();

jest.mock('@/screens/PaidServices/flow/PaidServicesFlowContext', () => ({
  usePaidServicesFlow: () => ({
    state: mockFlowState,
    dispatch: mockDispatch,
  }),
}));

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
      <PaidServicesPromotionScreen />
    </LinguiProvider>,
  );
}

function buildFlowState(patch?: Partial<PaidServicesFlowState>): PaidServicesFlowState {
  const base = createInitialPaidServicesFlowState();
  return {
    ...base,
    ...patch,
    packages: { ...base.packages, ...(patch?.packages ?? {}) },
    placement: { ...base.placement, ...(patch?.placement ?? {}) },
    promotion: {
      ...base.promotion,
      ...(patch?.promotion ?? {}),
      services: { ...base.promotion.services, ...(patch?.promotion?.services ?? {}) },
      top: { ...base.promotion.top, ...(patch?.promotion?.top ?? {}) },
    },
    flowFlags: { ...base.flowFlags, ...(patch?.flowFlags ?? {}) },
  };
}

describe('PaidServicesPromotion.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
    mockFlowState = createInitialPaidServicesFlowState();
  });

  it('passes applied calculator vm from packages and promotion draft', () => {
    renderPromotion();

    expect(screen.getByTestId('paid-services-promotion-preview-host')).toBeTruthy();
    expect(capturedProps?.copy.previewSectionTitle).toBeTruthy();
    expect(capturedProps?.previewMode).toBe('mobile');
    expect(capturedProps?.previewVm).toEqual(
      expect.objectContaining({
        showUrgentBadge: false,
        pricePresentation: 'plain',
        cardFrame: 'default',
      }),
    );
    expect(capturedProps?.copy.previewGrowthFooterMessage).toBeTruthy();

    expect(capturedProps?.appliedCalculatorRows?.length).toBeGreaterThan(0);
    expect(capturedProps?.appliedCalculatorRows?.[0]?.rowKey).toBe('adsCount');
    expect(capturedProps?.copy.topDaysLabel).toBe('Количество дней');
    expect(capturedProps?.copy.appliedPerDayLabel).toBe('Сумма продвижения за 1 день');
    expect(capturedProps?.appliedPerDayValue).toMatch(/сум/u);
    expect(capturedProps?.copy.appliedTotalLabel).toBe('Итого');
    expect(capturedProps?.appliedTotalValue).toMatch(/сум/u);
  });

  it('keeps next guarded for top without days and dispatches selected top days', () => {
    renderPromotion();

    expect(capturedProps?.serviceRows?.[0]?.description).toBeTruthy();
    expect(capturedProps?.copy.topTierHintMessage).toBeTruthy();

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

    const promotionSetCalls = mockDispatch.mock.calls
      .map(([action]) => action)
      .filter((action) => action.type === 'promotion/set');

    expect(promotionSetCalls).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          payload: expect.objectContaining({
            services: expect.objectContaining({ top: true }),
            top: expect.objectContaining({ enabled: true, days: 7 }),
          }),
        }),
      ]),
    );

    act(() => {
      capturedProps?.onPressNext();
    });

    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('does not navigate when promotion step is not ready', () => {
    mockFlowState = buildFlowState({
      promotion: {
        services: {
          top: false,
          priceHighlight: false,
          colorHighlight: false,
          urgent: false,
          reels: false,
          autoRenew: false,
        },
        top: { enabled: false },
      },
    });

    renderPromotion();

    act(() => {
      capturedProps?.onPressNext();
    });

    expect(capturedProps?.canProceed).toBe(false);
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('navigates when promotion step is ready', () => {
    mockFlowState = buildFlowState({
      promotion: {
        services: {
          top: false,
          priceHighlight: false,
          colorHighlight: false,
          urgent: true,
          reels: false,
          autoRenew: false,
        },
        top: { enabled: false },
      },
    });

    renderPromotion();

    act(() => {
      capturedProps?.onPressNext();
    });

    expect(capturedProps?.canProceed).toBe(true);
    expect(mockNavigate).toHaveBeenCalledWith(PAID_SERVICES_FLOW_ROUTER.PromotionAdSelect);
  });

  it('dispatches promotion/set with selected top days in top-days flow', () => {
    renderPromotion();

    act(() => {
      capturedProps?.onToggleService('top', true);
    });
    act(() => {
      capturedProps?.onOpenTopDaysModal();
    });
    act(() => {
      capturedProps?.onPickTopDays(7);
    });

    const promotionSetCalls = mockDispatch.mock.calls
      .map(([action]) => action)
      .filter((action) => action.type === 'promotion/set');

    expect(promotionSetCalls).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          payload: expect.objectContaining({
            services: expect.objectContaining({ top: true }),
            top: expect.objectContaining({ enabled: true, days: 7 }),
          }),
        }),
      ]),
    );
  });

  it('navigates to Advertisement list on header back', () => {
    renderPromotion();
    act(() => {
      capturedProps?.onPressBack();
    });
    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.Advertisement);
    expect(mockGoBack).not.toHaveBeenCalled();
  });

  it('dispatches promotion/set when preview channel changes', () => {
    renderPromotion();

    act(() => {
      capturedProps?.onChangePreviewMode('desktop');
    });

    expect(mockDispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'promotion/set',
        payload: expect.objectContaining({
          previewChannel: 'desktop',
        }),
      }),
    );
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
