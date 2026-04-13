import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { AppRestyleProvider } from '@/theme';

import { PAID_SERVICES_PROMOTION_PREVIEW_MOCK_LISTING } from '../../domain/paidServicesPromotionPreviewMock';
import { PaidServicesPromotionPreviewHost } from './PaidServicesPromotionPreviewHost';

describe('PaidServicesPromotionPreviewHost', () => {
  it('renders desktop preview when mode is desktop', () => {
    render(
      <AppRestyleProvider forcedScheme='light'>
        <PaidServicesPromotionPreviewHost
          mode='desktop'
          vm={{ showUrgentBadge: false, pricePresentation: 'plain', cardFrame: 'default' }}
          listing={PAID_SERVICES_PROMOTION_PREVIEW_MOCK_LISTING}
          urgentBadgeLabel='Срочно'
        />
      </AppRestyleProvider>,
    );

    expect(screen.getByTestId('paid-services-promotion-preview-host')).toBeTruthy();
    expect(screen.getByTestId('paid-services-promotion-preview-desktop')).toBeTruthy();
  });
});
