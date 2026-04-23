import { renderHook } from '@testing-library/react-native';

import { usePaidServicesPromotionConfig } from '../usePaidServicesPromotionConfig';

const makeI18n = (locale: string) =>
  ({
    _: (x: string) => x,
    number: (n: number) => String(n),
    locale,
  }) as never;

const dayWordForms = {
  one: 'день',
  few: 'дня',
  many: 'дней',
  other: 'дня',
};
const topDaysSelectLabel = 'Выбрать';
const topDayCostCaptionLabel = 'Стоимость 1-го дня';
const formatSomLabel = (value: number) => `${value} сум`;

const baseServiceMeta = {
  top: { title: 'Top', description: 'Top desc' },
  priceHighlight: { title: 'Price', description: 'Price desc' },
  colorHighlight: { title: 'Color', description: 'Color desc' },
  urgent: { title: 'Urgent', description: 'Urgent desc' },
  reels: { title: 'Reels', description: 'Reels desc' },
  autoRenew: { title: 'Auto', description: 'Auto desc' },
} as const;

describe('usePaidServicesPromotionConfig', () => {
  it('updates topDaysValueLabel when topDays changes', () => {
    const { result, rerender } = renderHook(
      ({ topDays }) =>
        usePaidServicesPromotionConfig({
          services: {
            top: true,
            priceHighlight: false,
            colorHighlight: false,
            urgent: true,
            reels: false,
            autoRenew: true,
          },
          topDays,
          i18n: makeI18n('ru'),
          serviceMetaByKey: baseServiceMeta,
          dayWordForms,
          topDaysSelectLabel,
          topDayCostCaptionLabel,
          formatSomLabel,
        }),
      { initialProps: { topDays: 1 as number | undefined } },
    );

    expect(result.current.topDaysValueLabel).toBe('1 день');

    rerender({ topDays: 5 });
    expect(result.current.topDaysValueLabel).toBe('5 дней');
  });

  it('updates service rows when service meta changes', () => {
    const { result, rerender } = renderHook(
      ({ serviceMetaByKey }) =>
        usePaidServicesPromotionConfig({
          services: {
            top: true,
            priceHighlight: false,
            colorHighlight: false,
            urgent: true,
            reels: false,
            autoRenew: true,
          },
          topDays: 3,
          i18n: makeI18n('ru'),
          serviceMetaByKey,
          dayWordForms,
          topDaysSelectLabel,
          topDayCostCaptionLabel,
          formatSomLabel,
        }),
      { initialProps: { serviceMetaByKey: baseServiceMeta } },
    );

    expect(result.current.serviceRows.find((x) => x.key === 'urgent')?.title).toBe('Urgent');

    rerender({
      serviceMetaByKey: {
        ...baseServiceMeta,
        urgent: { ...baseServiceMeta.urgent, title: 'Urgent NEW' },
      },
    });

    expect(result.current.serviceRows.find((x) => x.key === 'urgent')?.title).toBe('Urgent NEW');
  });

  it('does not expose reels in service rows', () => {
    const { result } = renderHook(() =>
      usePaidServicesPromotionConfig({
        services: {
          top: true,
          priceHighlight: false,
          colorHighlight: false,
          urgent: false,
          reels: true,
          autoRenew: false,
        },
        topDays: 3,
        i18n: makeI18n('ru'),
        serviceMetaByKey: baseServiceMeta,
        dayWordForms,
        topDaysSelectLabel,
        topDayCostCaptionLabel,
        formatSomLabel,
      }),
    );
    expect(result.current.serviceRows.some((r) => r.key === 'reels')).toBe(false);
  });

  it('keeps memoized arrays stable when inputs are unchanged', () => {
    const stableServices = {
      top: true,
      priceHighlight: false,
      colorHighlight: false,
      urgent: true,
      reels: false,
      autoRenew: true,
    };
    const stableI18n = makeI18n('ru');

    const { result, rerender } = renderHook(
      ({ services, i18n }) =>
        usePaidServicesPromotionConfig({
          services,
          topDays: 3,
          i18n,
          serviceMetaByKey: baseServiceMeta,
          dayWordForms,
          topDaysSelectLabel,
          topDayCostCaptionLabel,
          formatSomLabel,
        }),
      { initialProps: { services: stableServices, i18n: stableI18n } },
    );

    const initialRowsRef = result.current.serviceRows;
    const initialOptionsRef = result.current.topDaysModalOptions;

    rerender({ services: stableServices, i18n: stableI18n });

    expect(result.current.serviceRows).toBe(initialRowsRef);
    expect(result.current.topDaysModalOptions).toBe(initialOptionsRef);
  });
});
