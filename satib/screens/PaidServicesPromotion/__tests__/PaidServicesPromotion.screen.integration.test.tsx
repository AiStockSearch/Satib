/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, waitFor } from '@testing-library/react-native';

import { PAID_SERVICES_FLOW_ROUTER } from '@/screens/PaidServices/flow/PaidServicesFlowRouter';

import { renderPaidServicesPromotionIntegration } from './fixtures/renderPaidServicesPromotionIntegration';

const mockGoBack = jest.fn();
const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  const React = require('react');
  return {
    ...actual,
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

describe('PaidServicesPromotion.screen integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('enables flow after top days selection and allows next navigation', async () => {
    const { getByTestId, queryByTestId } = renderPaidServicesPromotionIntegration();

    expect(getByTestId('paid-services-promotion-next').props.accessibilityState?.disabled).toBe(true);

    fireEvent.press(getByTestId('paid-services-promotion-switch-top'));
    fireEvent.press(getByTestId('paid-services-promotion-top-days-trigger'));
    expect(getByTestId('paid-services-promotion-top-days-modal')).toBeTruthy();

    fireEvent.press(getByTestId('paid-services-promotion-top-days-choice-7'));

    await waitFor(() => {
      expect(queryByTestId('paid-services-promotion-top-days-modal')).toBeNull();
    });

    await waitFor(() => {
      expect(getByTestId('paid-services-promotion-next').props.accessibilityState?.disabled).toBe(false);
    });

    fireEvent.press(getByTestId('paid-services-promotion-next'));
    expect(mockNavigate).toHaveBeenCalledWith(PAID_SERVICES_FLOW_ROUTER.PromotionAdSelect);
  });

  it('resets to fallback top-days value when top service is toggled off after selection', async () => {
    const { getByTestId, queryByTestId } = renderPaidServicesPromotionIntegration();

    fireEvent.press(getByTestId('paid-services-promotion-switch-top'));

    fireEvent.press(getByTestId('paid-services-promotion-top-days-trigger'));
    fireEvent.press(getByTestId('paid-services-promotion-top-days-choice-7'));

    await waitFor(() => {
      expect(getByTestId('paid-services-promotion-next').props.accessibilityState?.disabled).toBe(false);
    });

    fireEvent.press(getByTestId('paid-services-promotion-switch-top'));

    await waitFor(() => {
      expect(queryByTestId('paid-services-promotion-top-days-trigger')).toBeNull();
    });

    fireEvent.press(getByTestId('paid-services-promotion-switch-top'));

    await waitFor(() => {
      expect(getByTestId('paid-services-promotion-next').props.accessibilityState?.disabled).toBe(true);
    });

    fireEvent.press(getByTestId('paid-services-promotion-next'));
    expect(mockNavigate).not.toHaveBeenCalled();

    fireEvent.press(getByTestId('paid-services-promotion-top-days-trigger'));
    fireEvent.press(getByTestId('paid-services-promotion-top-days-choice-7'));
    await waitFor(() => {
      expect(getByTestId('paid-services-promotion-next').props.accessibilityState?.disabled).toBe(false);
    });
  });
});
