import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { AppRestyleProvider } from '@/theme';

import { PAID_SERVICES_PROMOTION_PREVIEW_MOCK_LISTING } from '../../domain/paidServicesPromotionPreviewMock';
import { PaidServicesPromotionPreviewHost } from './PaidServicesPromotionPreviewHost';

const baseVm = { showUrgentBadge: false, pricePresentation: 'plain' as const, cardFrame: 'default' as const };

describe('PaidServicesPromotionPreviewHost', () => {
  it('renders desktop preview when mode is desktop', () => {
    render(
      <AppRestyleProvider forcedScheme='light'>
        <PaidServicesPromotionPreviewHost
          mode='desktop'
          vm={baseVm}
          listing={PAID_SERVICES_PROMOTION_PREVIEW_MOCK_LISTING}
          urgentBadgeLabel='Срочно'
        />
      </AppRestyleProvider>,
    );

    expect(screen.getByTestId('paid-services-promotion-preview-host')).toBeTruthy();
    expect(screen.getByTestId('paid-services-promotion-preview-desktop')).toBeTruthy();
  });

  it('renders mobile preview when mode is mobile', () => {
    render(
      <AppRestyleProvider forcedScheme='light'>
        <PaidServicesPromotionPreviewHost
          mode='mobile'
          vm={baseVm}
          listing={PAID_SERVICES_PROMOTION_PREVIEW_MOCK_LISTING}
          urgentBadgeLabel='Срочно'
        />
      </AppRestyleProvider>,
    );

    expect(screen.getByTestId('paid-services-promotion-preview-mobile')).toBeTruthy();
  });

  it('renders reels preview when mode is reels', () => {
    render(
      <AppRestyleProvider forcedScheme='light'>
        <PaidServicesPromotionPreviewHost
          mode='reels'
          vm={baseVm}
          listing={PAID_SERVICES_PROMOTION_PREVIEW_MOCK_LISTING}
          urgentBadgeLabel='Срочно'
        />
      </AppRestyleProvider>,
    );

    expect(screen.getByTestId('paid-services-promotion-preview-reels')).toBeTruthy();
  });
});
