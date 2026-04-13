/* eslint-disable lingui/no-unlocalized-strings */
import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { PaidServicesPromotionServiceRow } from './PaidServicesPromotionServiceRow';

jest.mock('react-native-reanimated', () => {
  const { View } = require('react-native');
  return {
    __esModule: true,
    default: { View },
    useSharedValue: (v: number) => ({ value: v }),
    withTiming: (v: number) => v,
    interpolateColor: (_v: number, _r: number[], colors: string[]) => colors[0],
    useAnimatedStyle: (factory: () => object) => factory(),
  };
});

jest.mock('@shopify/restyle', () => {
  const actual = jest.requireActual('@shopify/restyle');
  return {
    ...actual,
    useTheme: () => ({
      colors: {
        promotionWashTop: '#E8EEF5',
        promotionWashPrice: '#E8F5EC',
        promotionWashColor: '#F3E8FF',
        promotionWashUrgent: '#FFF0E5',
        promotionWashReels: '#E8F0FF',
        promotionWashAutorenew: '#EEF5E8',
        promotionIconTop: '#2B6CB0',
        promotionIconPrice: '#2F855A',
        promotionIconHighlight: '#6B46C1',
        promotionIconUrgent: '#C05621',
        promotionIconReels: '#2B6CB0',
        promotionIconAutorenew: '#276749',
        borderSubtle: '#CBD5E0',
        foregroundContrasting: '#FFFFFF',
        foregroundSubdued: '#718096',
        foregroundRegular: '#1A202C',
        ctaSuccessBg: '#38A169',
        ctaSuccessLabel: '#FFFFFF',
      },
    }),
  };
});

describe('PaidServicesPromotionServiceRow', () => {
  it('renders description and badge, toggles switch calls onToggle with true', () => {
    const onToggle = jest.fn();
    const description = 'Описание услуги Reels для теста';

    const { getByText, getByTestId } = render(
      <LinguiProvider>
        <PaidServicesPromotionServiceRow
          row={{
            key: 'reels',
            title: 'Показы в Reels',
            description,
            badgeLabel: 'Новинка',
            enabled: false,
          }}
          onToggle={onToggle}
        />
      </LinguiProvider>,
    );

    expect(getByText(description)).toBeTruthy();
    expect(getByTestId('paid-services-promotion-badge-reels')).toBeTruthy();

    fireEvent.press(getByTestId('paid-services-promotion-switch-reels'));

    expect(onToggle).toHaveBeenCalledWith(true);
  });
});
