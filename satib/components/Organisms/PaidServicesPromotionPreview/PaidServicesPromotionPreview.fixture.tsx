import { PREVIEW_LISTING_MOCK } from './model/preview.model';

import { PaidServicesPromotionPreview } from './index';

const baseProps = {
  previewVm: {
    showUrgentBadge: true,
    pricePresentation: 'plain' as const,
    cardFrame: 'default' as const,
  },
  listingCore: PREVIEW_LISTING_MOCK,
  labels: { urgentBadge: 'Срочно' },
};

export default {
  DesktopDefault: () => <PaidServicesPromotionPreview {...baseProps} previewMode='desktop' />,
  MobileDefault: () => <PaidServicesPromotionPreview {...baseProps} previewMode='mobile' />,
  ReelsDefault: () => <PaidServicesPromotionPreview {...baseProps} previewMode='reels' />,
  LongTextStress: () => (
    <PaidServicesPromotionPreview
      {...baseProps}
      previewMode='desktop'
      listingCore={
        {
          ...PREVIEW_LISTING_MOCK,
          title: 'Очень длинный заголовок объявления для стресс-проверки верстки превью в organism',
          priceLabel: '9 999 999 сум',
          reelsDescription:
            'Очень длинное описание для проверки устойчивости layout в reels-ветке и корректного переноса строки',
        }
      }
    />
  ),
  NoBadgeOrMinimalData: () => (
    <PaidServicesPromotionPreview
      {...baseProps}
      previewMode='mobile'
      previewVm={
        {
          showUrgentBadge: false,
          pricePresentation: 'plain' as const,
          cardFrame: 'default' as const,
        }
      }
      labels={{ urgentBadge: '' }}
      listingCore={
        {
          ...PREVIEW_LISTING_MOCK,
          title: '',
          priceLabel: '',
          reelsDescription: '',
        }
      }
    />
  ),
};
