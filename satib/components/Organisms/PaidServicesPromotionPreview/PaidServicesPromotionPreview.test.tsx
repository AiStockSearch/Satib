import { render, screen } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme';

import { PaidServicesPromotionPreview } from './index';
import { PREVIEW_LISTING_MOCK } from './model/preview.model';
import fixtures from './PaidServicesPromotionPreview.fixture';

const baseProps = {
  previewVm: {
    showUrgentBadge: false,
    pricePresentation: 'plain' as const,
    cardFrame: 'default' as const,
  },
  listingCore: PREVIEW_LISTING_MOCK,
  labels: { urgentBadge: 'Срочно' },
};

function renderWithTheme(previewMode: 'desktop' | 'mobile' | 'reels') {
  return render(
    <AppRestyleProvider forcedScheme='light'>
      <PaidServicesPromotionPreview {...baseProps} previewMode={previewMode} />
    </AppRestyleProvider>,
  );
}

describe('PaidServicesPromotionPreview public API', () => {
  it('exports organism entry component', () => {
    expect(PaidServicesPromotionPreview).toBeTruthy();
  });

  it('exposes all required cosmos fixture states', () => {
    expect(fixtures.DesktopDefault).toBeTruthy();
    expect(fixtures.MobileDefault).toBeTruthy();
    expect(fixtures.ReelsDefault).toBeTruthy();
    expect(fixtures.LongTextStress).toBeTruthy();
    expect(fixtures.NoBadgeOrMinimalData).toBeTruthy();
  });

  it('renders desktop branch', () => {
    renderWithTheme('desktop');

    expect(screen.getByTestId('paid-services-promotion-preview-host')).toBeTruthy();
    expect(screen.getByTestId('paid-services-promotion-preview-desktop')).toBeTruthy();
  });

  it('renders mobile and reels branches with rerender', () => {
    const { rerender } = renderWithTheme('mobile');

    expect(screen.getByTestId('paid-services-promotion-preview-mobile')).toBeTruthy();

    rerender(
      <AppRestyleProvider forcedScheme='light'>
        <PaidServicesPromotionPreview {...baseProps} previewMode='reels' />
      </AppRestyleProvider>,
    );
    expect(screen.getByTestId('paid-services-promotion-preview-reels')).toBeTruthy();
  });
});
