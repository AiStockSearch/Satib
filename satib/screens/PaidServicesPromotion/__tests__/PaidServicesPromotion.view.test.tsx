/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';

import { PaidServicesPromotionView } from '../PaidServicesPromotion.screen';
import { makePaidServicesPromotionViewPropsFixture } from '../fixtures/makePaidServicesPromotionViewPropsFixture';

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({
      goBack: jest.fn(),
      navigate: jest.fn(),
    }),
  };
});

function renderView(
  patch: Partial<Parameters<typeof makePaidServicesPromotionViewPropsFixture>[0]> = {},
) {
  const props = makePaidServicesPromotionViewPropsFixture(patch);

  return render(
    <LinguiProvider>
      <AppRestyleProvider forcedScheme='light'>
        <PaidServicesPromotionView {...props} />
      </AppRestyleProvider>
    </LinguiProvider>,
  );
}

describe('PaidServicesPromotionView', () => {
  it('disables next CTA when canProceed=false', () => {
    renderView({ canProceed: false });

    expect(screen.getByTestId('paid-services-promotion-next').props.accessibilityState?.disabled).toBe(true);
  });

  it('calls onPressNext when next CTA is pressed', () => {
    const onPressNext = jest.fn();
    renderView({ onPressNext });

    fireEvent.press(screen.getByTestId('paid-services-promotion-next'));

    expect(onPressNext).toHaveBeenCalledTimes(1);
  });

  it('calls onOpenTopDaysModal from top days trigger when top service is enabled', () => {
    const onOpenTopDaysModal = jest.fn();

    renderView({
      onOpenTopDaysModal,
      serviceRows: [
        {
          key: 'top',
          title: 'Поднятие в топ',
          description: 'Показывать объявление вверху',
          enabled: true,
          priceLabel: '500 сум',
        },
      ],
    });

    fireEvent.press(screen.getByTestId('paid-services-promotion-top-days-trigger'));

    expect(onOpenTopDaysModal).toHaveBeenCalledTimes(1);
  });
});
