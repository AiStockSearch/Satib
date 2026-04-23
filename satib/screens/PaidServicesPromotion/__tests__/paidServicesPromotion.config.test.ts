import { buildAppliedCalculatorRowsVm, createPaidServicesPromotionPresenter } from '../PaidServicesPromotion.config';

describe('buildAppliedCalculatorRowsVm', () => {
  it('maps known number rows and service rows with provided labels', () => {
    const rows = [
      { kind: 'number', field: 'adsCount', value: 2 },
      { kind: 'number', field: 'boostsCount', value: 3 },
      { kind: 'toggle', field: 'urgent', on: true },
    ] as const;

    const vm = buildAppliedCalculatorRowsVm(rows as never, {
      formatNumber: (value: number) => String(value),
      numberRowLabelByField: {
        adsCount: 'Ads',
        boostsCount: 'Boosts',
      },
      numberRowFallbackLabel: 'Top days',
      serviceLabelByField: {
        urgent: 'Urgent',
        reels: 'Reels',
        priceHighlight: 'Price',
        colorHighlight: 'Color',
        autoRenew: 'Auto',
      },
      serviceFallbackLabel: 'Auto',
    });

    expect(vm).toEqual([
      { rowKey: 'adsCount', label: 'Ads', variant: { type: 'text', value: '2' } },
      { rowKey: 'boostsCount', label: 'Boosts', variant: { type: 'text', value: '3' } },
      { rowKey: 'service-urgent', label: 'Urgent', variant: { type: 'check' } },
    ]);
  });
});

describe('createPaidServicesPromotionPresenter day labels', () => {
  const createPresenter = () =>
    createPaidServicesPromotionPresenter({
      i18n: {
        _: (x: string) => x,
        number: (n: number) => String(n),
        locale: 'ru',
      } as never,
      topDaysSelectLabel: 'Выбрать',
      topDayCostCaptionLabel: 'Стоимость 1-го дня',
      formatSomLabel: (value: number) => `${value} сум`,
      dayWordForms: {
        one: 'день',
        few: 'дня',
        many: 'дней',
        other: 'дня',
      },
      serviceMetaByKey: {
        top: { title: 'Top', description: 'Top desc' },
        priceHighlight: { title: 'Price', description: 'Price desc' },
        colorHighlight: { title: 'Color', description: 'Color desc' },
        urgent: { title: 'Urgent', description: 'Urgent desc' },
        reels: { title: 'Reels', description: 'Reels desc' },
        autoRenew: { title: 'Auto', description: 'Auto desc' },
      },
    });

  it.each([
    [1, '1 день'],
    [2, '2 дня'],
    [5, '5 дней'],
    [11, '11 дней'],
    [21, '21 день'],
    [24, '24 дня'],
  ])('formats %i days correctly', (days, expected) => {
    const presenter = createPresenter();
    expect(presenter.buildTopDaysValueLabel(days)).toBe(expected);
  });

  it('returns fallback label when top days is undefined', () => {
    const presenter = createPresenter();
    expect(presenter.buildTopDaysValueLabel(undefined)).toBe('Выбрать');
  });

  it('builds top days modal options with localized day labels', () => {
    const presenter = createPresenter();
    const options = presenter.buildTopDaysModalOptions();
    expect(options.find((x) => x.days === 3)?.durationLabel).toBe('3 дня');
    expect(options.find((x) => x.days === 5)?.durationLabel).toBe('5 дней');
  });

  it('buildServiceRows omits reels service row (CL-PUX-A7)', () => {
    const presenter = createPresenter();
    const rows = presenter.buildServiceRows({
      top: true,
      priceHighlight: false,
      colorHighlight: false,
      urgent: false,
      reels: true,
      autoRenew: false,
    });
    expect(rows.some((r) => r.key === 'reels')).toBe(false);
    expect(rows.some((r) => r.key === 'top')).toBe(true);
  });
});
