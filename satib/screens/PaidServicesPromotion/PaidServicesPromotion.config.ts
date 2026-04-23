import type { I18n } from '@lingui/core';

import { buildAppliedCalculatorModel } from '@/screens/PaidServices/domain/paidServicesAppliedCalculator';
import {
  PAID_SERVICES_TOP_DAY_OPTIONS,
  type PromotionDraft,
} from '@/screens/PaidServices/domain/promotionDraft';

import type {
  PaidServicesAppliedCalculatorRowVm,
  PaidServicesPromotionServiceRowVm,
  PaidServicesTopDaysModalOptionVm,
  PromotionServiceKey,
} from './types';

type AppliedCalcRow = ReturnType<typeof buildAppliedCalculatorModel>['rows'][number];

type AppliedCalculatorRowsDeps = {
  formatNumber: (value: number) => string;
  numberRowLabelByField: Record<Exclude<NumberAppliedCalcRow['field'], 'topDays'>, string>;
  numberRowFallbackLabel: string;
  serviceLabelByField: Record<ServiceAppliedCalcRow['field'], string>;
  serviceFallbackLabel: string;
};

type NumberAppliedCalcRow = Extract<AppliedCalcRow, { kind: 'number' }>;
type ServiceAppliedCalcRow = Exclude<AppliedCalcRow, { kind: 'number' }>;

type NumberRowField = NumberAppliedCalcRow['field'];
type NumberRowKnownField = Exclude<NumberRowField, 'topDays'>;
export type ServiceAppliedCalcField = ServiceAppliedCalcRow['field'];

type DayWordForms = Partial<Record<Intl.LDMLPluralRule, string>> & {
  other: string;
};

type NumberRowHandler = (
  row: NumberAppliedCalcRow,
  deps: AppliedCalculatorRowsDeps,
) => PaidServicesAppliedCalculatorRowVm;

const NUMBER_ROW_HANDLERS: Record<NumberRowKnownField, NumberRowHandler> = {
  adsCount: (row, deps) => ({
    rowKey: 'adsCount',
    label: deps.numberRowLabelByField.adsCount ?? deps.numberRowFallbackLabel,
    variant: { type: 'text', value: deps.formatNumber(row.value) },
  }),
  boostsCount: (row, deps) => ({
    rowKey: 'boostsCount',
    label: deps.numberRowLabelByField.boostsCount ?? deps.numberRowFallbackLabel,
    variant: { type: 'text', value: deps.formatNumber(row.value) },
  }),
};

const NUMBER_ROW_FALLBACK_HANDLER: NumberRowHandler = (row, deps) => ({
  rowKey: 'topDays',
  label: deps.numberRowFallbackLabel,
  variant: { type: 'text', value: String(row.value) },
});

function isKnownNumberRowField(field: NumberRowField): field is NumberRowKnownField {
  return field === 'adsCount' || field === 'boostsCount';
}

type PromotionServiceMeta = {
  title: string;
  priceLabel?: string;
  description: string;
  badgeLabel?: string;
};

export type PromotionServiceMetaByKey = Record<PromotionServiceKey, PromotionServiceMeta>;

type PromotionPresenterDeps = {
  i18n: I18n;
  serviceMetaByKey: PromotionServiceMetaByKey;
  dayWordForms: DayWordForms;
  topDaysSelectLabel: string;
  topDayCostCaptionLabel: string;
  formatSomLabel: (value: number) => string;
};

function getFallbackPluralCategory(value: number): Intl.LDMLPluralRule {
  const absValue = Math.abs(value);
  const mod10 = absValue % 10;
  const mod100 = absValue % 100;

  // Slavic-style fallback keeps Russian/Uzbek Cyrillic forms usable when Intl.PluralRules is missing.
  if (mod10 === 1 && mod100 !== 11) {
    return 'one';
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return 'few';
  }
  if (mod10 === 0 || (mod10 >= 5 && mod10 <= 9) || (mod100 >= 11 && mod100 <= 14)) {
    return 'many';
  }
  return 'other';
}

function selectPluralCategory(value: number, locale: string): Intl.LDMLPluralRule {
  const hasPluralRules = typeof Intl !== 'undefined' && typeof Intl.PluralRules === 'function';
  if (!hasPluralRules) {
    return getFallbackPluralCategory(value);
  }

  try {
    return new Intl.PluralRules(locale).select(value);
  } catch {
    return getFallbackPluralCategory(value);
  }
}

function formatDayCountLabel(days: number, i18n: I18n, dayWordForms: DayWordForms): string {
  const pluralCategory = selectPluralCategory(days, i18n.locale);
  const dayWord = dayWordForms[pluralCategory] ?? dayWordForms.other;
  return `${i18n.number(days)} ${dayWord}`;
}

function mapNumberRowToVm(
  row: NumberAppliedCalcRow,
  deps: AppliedCalculatorRowsDeps,
): PaidServicesAppliedCalculatorRowVm {
  const handler = isKnownNumberRowField(row.field)
    ? NUMBER_ROW_HANDLERS[row.field]
    : NUMBER_ROW_FALLBACK_HANDLER;
  return handler(row, deps);
}

function mapServiceRowToVm(
  row: ServiceAppliedCalcRow,
  deps: AppliedCalculatorRowsDeps,
): PaidServicesAppliedCalculatorRowVm {
  return {
    rowKey: `service-${row.field}`,
    label: deps.serviceLabelByField[row.field] ?? deps.serviceFallbackLabel,
    variant: row.on ? { type: 'check' } : { type: 'text', value: '' },
  };
}

export function buildAppliedCalculatorRowsVm(
  rows: AppliedCalcRow[],
  deps: AppliedCalculatorRowsDeps,
): PaidServicesAppliedCalculatorRowVm[] {
  return rows.map((row) =>
    row.kind === 'number' ? mapNumberRowToVm(row, deps) : mapServiceRowToVm(row, deps),
  );
}

export function buildPromotionDraftByServiceToggle(
  prev: PromotionDraft,
  key: PromotionServiceKey,
  enabled: boolean,
): PromotionDraft {
  if (key === 'top') {
    if (!enabled) {
      return {
        ...prev,
        services: { ...prev.services, top: false },
        top: { enabled: false },
      };
    }

    return {
      ...prev,
      services: { ...prev.services, top: true },
      top: { ...prev.top, enabled: true },
    };
  }

  return {
    ...prev,
    services: { ...prev.services, [key]: enabled },
  };
}

export function createPaidServicesPromotionPresenter(deps: PromotionPresenterDeps) {
  const {
    i18n,
    serviceMetaByKey,
    dayWordForms,
    topDaysSelectLabel,
    topDayCostCaptionLabel,
    formatSomLabel,
  } = deps;

  return {
    buildServiceRows(services: PromotionDraft['services']): PaidServicesPromotionServiceRowVm[] {
      return (Object.entries(serviceMetaByKey) as Array<
        [PromotionServiceKey, PromotionServiceMeta]
      >)
        .filter(([key]) => key !== 'reels')
        .map(([key, meta]) => ({
          key,
          title: meta.title,
          priceLabel: meta.priceLabel,
          description: meta.description,
          badgeLabel: meta.badgeLabel,
          enabled: services[key],
        }));
    },

    buildTopDaysValueLabel(topDays: PromotionDraft['top']['days']): string {
      if (typeof topDays === 'number') {
        return formatDayCountLabel(topDays, i18n, dayWordForms);
      }
      return topDaysSelectLabel;
    },

    buildTopDaysModalOptions(): PaidServicesTopDaysModalOptionVm[] {
      const costCaptionLabel = topDayCostCaptionLabel;
      return PAID_SERVICES_TOP_DAY_OPTIONS.map((opt) => ({
        days: opt.days,
        durationLabel: formatDayCountLabel(opt.days, i18n, dayWordForms),
        costCaptionLabel,
        priceLabel: formatSomLabel(opt.firstDayPriceSom),
      }));
    },
  };
}
