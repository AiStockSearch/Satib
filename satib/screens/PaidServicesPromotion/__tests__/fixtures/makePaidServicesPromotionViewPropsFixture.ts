import { PAID_SERVICES_PROMOTION_PREVIEW_MOCK_LISTING } from '@/screens/PaidServicesPromotion/domain/paidServicesPromotionPreviewMock';

import type { PaidServicesPromotionViewProps } from '../../types';

const noop = () => undefined;

export function makePaidServicesPromotionViewPropsFixture(
  patch: Partial<PaidServicesPromotionViewProps> = {},
): PaidServicesPromotionViewProps {
  const copy = {
    title: 'Продвижение',
    step1Subtitle: 'Шаг 1',
    servicesTitle: 'Услуги',
    appliedServicesTitle: 'Примененные услуги',
    previewSectionTitle: 'Предпросмотр',
    previewUrgentBadgeLabel: 'Срочно',
    previewGrowthFooterMessage: 'Ожидаемый рост просмотров',
    previewModeDesktopA11y: 'Desktop',
    previewModeMobileA11y: 'Mobile',
    previewModeReelsA11y: 'Reels',
    topDaysLabel: 'Количество дней',
    topTierHintMessage: 'Выберите дни',
    topDaysModalTitle: 'Дни в топе',
    topDaysModalCloseLabel: 'Закрыть',
    nextLabel: 'Далее',
    appliedPerDayLabel: 'Сумма продвижения за 1 день',
    appliedTotalLabel: 'Итого',
  };

  return {
    copy,
    customStyles: {
      screen: { backgroundColor: '#ffffff' },
      previewCard: {},
      previewSectionTitle: {},
      scrollContent: {},
      footer: {},
    },
    stateModel: { status: 'content' },
    previewMode: 'mobile',
    onChangePreviewMode: noop,
    previewVm: {
      showUrgentBadge: false,
      pricePresentation: 'plain',
      cardFrame: 'default',
    },
    previewListing: PAID_SERVICES_PROMOTION_PREVIEW_MOCK_LISTING,
    topDaysValueLabel: 'Не выбрано',
    canProceed: true,
    serviceRows: [],
    appliedCalculatorRows: [],
    appliedPerDayValue: '0 сум',
    appliedTotalValue: '0 сум',
    topDaysModalOptions: [
      { days: 3, durationLabel: '3 дня', costCaptionLabel: 'Стоимость 1-го дня', priceLabel: '700 сум' },
      { days: 7, durationLabel: '7 дней', costCaptionLabel: 'Стоимость 1-го дня', priceLabel: '500 сум' },
    ],
    selectedTopDays: undefined,
    isTopDaysModalVisible: false,
    onPressBack: noop,
    onToggleService: noop,
    onOpenTopDaysModal: noop,
    onPickTopDays: noop,
    onCloseTopDaysModal: noop,
    onPressNext: noop,
    ...patch,
  };
}
